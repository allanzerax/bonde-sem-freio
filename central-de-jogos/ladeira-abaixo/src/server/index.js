// Servidor do Ladeira Abaixo: arquivos estáticos + salas por WebSocket.
// Roda dentro da Central de Jogos (server.js da raiz), tudo sob /ladeira. Só repassa mensagens. Quem simula a corrida é a página da TV.
import fs from 'fs';
import os from 'os';
import path from 'path';
import zlib from 'zlib';
import crypto from 'crypto';
import { WebSocketServer } from 'ws';
import QRCode from 'qrcode';

const ROOT = fs.existsSync(path.join(__dirname, '..', 'public')) ? path.join(__dirname, '..') : path.join(__dirname, '..', '..');
const MAX_PLAYERS = 8, MAX_ROOMS = 500;
const GRACE_PHONE = +process.env.GRACE_PHONE || 25000; // celular que caiu guarda a vaga
const GRACE_TV = +process.env.GRACE_TV || 180000;      // TV que caiu guarda a sala
const BASE = '/ladeira', port = +process.env.PORT || 3000;

/* ---------- HTTP ---------- */
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml',
  '.png': 'image/png', '.mp3': 'audio/mpeg', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.json': 'application/json', '.webmanifest': 'application/manifest+json' };
const GZ = new Set(['.bin', '.html', '.js', '.css', '.svg', '.json', '.webmanifest']);
const cache = new Map();

function load(file) {
  let st; try { st = fs.statSync(file); } catch (e) { return null; }
  if (!st.isFile()) return null;
  const c = cache.get(file);
  if (c && c.m === st.mtimeMs && c.size === st.size) return c;
  const body = fs.readFileSync(file), ext = path.extname(file).toLowerCase();
  const e = { m: st.mtimeMs, size: st.size, body, type: MIME[ext] || 'application/octet-stream', gz: GZ.has(ext) ? zlib.gzipSync(body, { level: 9 }) : null,
    etag: '"' + crypto.createHash('sha1').update(body).digest('hex').slice(0, 16) + '"', long: ext === '.woff2' || ext === '.mp3' };
  cache.set(file, e);
  return e;
}
function resolveUrl(p) {
  if (p === '/') return path.join(ROOT, 'public', 'tv.html');
  if (p === '/teste') return path.join(ROOT, 'public', 'teste.html');
  if (/^\/j(\/[A-Za-z]{0,8})?\/?$/.test(p)) return path.join(ROOT, 'public', 'celular.html');
  if (p.includes('\0') || /(^|\/)\./.test(p)) return null;
  if (p === '/dist/server.js' || p === '/server.js') return null;
  const inside = (base, rel) => { const f = path.resolve(base, '.' + rel); return f.startsWith(base + path.sep) && fs.existsSync(f) ? f : null; };
  const pub = path.join(ROOT, 'public'), dist = path.join(ROOT, 'dist');
  if (p.startsWith('/dist/')) return inside(dist, p.slice(5));
  return inside(pub, p) || inside(dist, p);
}
export function handle(req, res) {
  const end = (code, txt) => { res.writeHead(code, { 'Content-Type': 'text/plain; charset=utf-8' }); res.end(txt); };
  if (req.method !== 'GET' && req.method !== 'HEAD') return end(405, 'Método não aceito');
  let p; try { p = decodeURIComponent(req.url.split('?')[0]); } catch (e) { return end(400, 'Endereço inválido'); }
  if (p !== BASE && !p.startsWith(BASE + '/')) return end(404, 'Não achei essa página');
  p = p.slice(BASE.length) || '/';
  if (p === '/saude') return end(200, 'ok');
  const file = resolveUrl(p), f = file && load(file);
  if (!f) return end(404, 'Não achei essa página');
  const h = { 'Content-Type': f.type, ETag: f.etag, 'Cache-Control': f.long ? 'public, max-age=31536000' : 'no-cache', 'X-Content-Type-Options': 'nosniff', Vary: 'Accept-Encoding' };
  if (req.headers['if-none-match'] === f.etag) { res.writeHead(304, h); return res.end(); }
  let body = f.body;
  if (f.gz && /\bgzip\b/.test(req.headers['accept-encoding'] || '')) { body = f.gz; h['Content-Encoding'] = 'gzip'; }
  h['Content-Length'] = body.length;
  res.writeHead(200, h);
  res.end(req.method === 'HEAD' ? undefined : body);
}

/* ---------- Endereços ---------- */
function lanIPs() {
  const out = [], bad = /^(docker|br-|veth|vmnet|vbox|virtual|vethernet|tailscale|utun|zt|wsl)/i;
  for (const [name, list] of Object.entries(os.networkInterfaces())) for (const a of list || []) {
    if ((a.family !== 'IPv4' && a.family !== 4) || a.internal || a.address.startsWith('169.254.')) continue;
    const ip = a.address;
    let r = ip.startsWith('192.168.') ? 0 : ip.startsWith('10.') ? 1 : /^172\.(1[6-9]|2\d|3[01])\./.test(ip) ? 2 : 3;
    if (bad.test(name) || ip.startsWith('192.168.56.')) r += 10;
    out.push([r, ip]);
  }
  return out.sort((a, b) => a[0] - b[0]).map(x => x[1]);
}
function baseUrls(req) {
  if (process.env.RENDER_EXTERNAL_URL) return [process.env.RENDER_EXTERNAL_URL.replace(/\/$/, '')];
  const first = v => String(v || '').split(',')[0].trim();
  let host = first(req.headers['x-forwarded-host']) || first(req.headers.host);
  if (!/^[\w.\-:[\]]+$/.test(host)) host = '';
  const proto = first(req.headers['x-forwarded-proto']) === 'https' ? 'https' : 'http';
  const lan = lanIPs().map(ip => `http://${ip}:${port}`);
  if (host && !/^(localhost|127\.|\[::1\]|0\.0\.0\.0)/i.test(host)) return [...new Set([`${proto}://${host}`, ...(proto === 'http' ? lan : [])])];
  return lan.length ? lan : [`http://localhost:${port}`];
}

/* ---------- Salas ---------- */
const rooms = new Map();
const ABC = 'ACDEFGHJKLMNPRTUVXYZ'; // sem B/8, I/1, O/0/Q, S/5, W
function newCode() {
  for (;;) { let c = ''; for (let i = 0; i < 4; i++) c += ABC[crypto.randomInt(ABC.length)]; if (!rooms.has(c)) return c; }
}
const send = (ws, o) => { if (ws && ws.readyState === 1 && ws.bufferedAmount < 262144) ws.send(typeof o === 'string' ? o : JSON.stringify(o)); };
const cleanName = s => (Array.from(String(s || '').replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u2028-\u202e\u2066-\u2069<>]/g, '').replace(/\s+/g, ' ').trim()).slice(0, 12).join('')) || 'Piloto';

async function host(ws, req, m) {
  if (ws.room) return;
  const want = String(m.code || '').toUpperCase(), secret = String(m.secret || '').slice(0, 64), ok = /^[A-Z]{4}$/.test(want) && secret.length >= 16;
  let r = ok ? rooms.get(want) : null;
  if (r && r.secret !== secret) r = null;
  if (!r) {
    if (rooms.size >= MAX_ROOMS) { send(ws, { t: 'err', msg: 'Servidor cheio. Tente daqui a pouco.' }); return ws.close(); }
    // servidor reiniciou: a TV recupera o próprio código se estiver livre
    const code = ok && !rooms.has(want) ? want : newCode();
    r = { code, secret: ok && code === want ? secret : crypto.randomBytes(16).toString('hex'), tv: null, players: new Map(), timer: null };
    rooms.set(code, r);
  }
  clearTimeout(r.timer);
  if (r.tv && r.tv !== ws) { r.tv.room = null; r.tv.close(4000, 'outra TV'); }
  r.tv = ws; ws.room = r; ws.role = 'tv';
  const urls = baseUrls(req).map(b => `${b}${BASE}/j/${r.code}`);
  const qrs = await Promise.all(urls.slice(0, 4).map(u => QRCode.toString(u, { type: 'svg', margin: 1, errorCorrectionLevel: 'M' })));
  if (r.tv !== ws) return;
  send(ws, { t: 'room', code: r.code, secret: r.secret, urls, qr: qrs[0], qrs });
  for (const p of r.players.values()) { send(ws, { t: 'pjoin', pid: p.pid, name: p.name, re: true, on: !!p.ws }); send(p.ws, { t: 'tv', on: true }); }
}
function join(ws, m) {
  if (ws.room) return;
  const r = rooms.get(String(m.room || '').toUpperCase());
  if (!r) return send(ws, { t: 'err', code: 'sala', msg: 'Não achei essa sala. Confira o código na TV.' });
  const token = String(m.token || '');
  if (!/^[\w-]{8,64}$/.test(token)) return send(ws, { t: 'err', code: 'token', msg: 'Não deu para entrar. Recarregue a página.' });
  let p = [...r.players.values()].find(x => x.token === token);
  const re = !!p;
  if (p) {
    clearTimeout(p.timer);
    if (p.ws && p.ws !== ws) { p.ws.room = null; send(p.ws, { t: 'err', code: 'outra', msg: 'Você abriu o jogo em outra aba.' }); p.ws.close(4001); }
    if (m.name) p.name = cleanName(m.name);
  } else {
    let pid = 1; while (r.players.has(pid)) pid++;
    if (pid > MAX_PLAYERS) return send(ws, { t: 'err', code: 'cheia', msg: 'A sala já tem 8 pessoas.' });
    p = { pid, token, name: cleanName(m.name), ws: null, timer: null };
    r.players.set(pid, p);
  }
  p.ws = ws; ws.room = r; ws.role = 'p'; ws.player = p;
  send(ws, { t: 'joined', pid: p.pid, name: p.name, room: r.code, tv: !!r.tv });
  send(r.tv, { t: 'pjoin', pid: p.pid, name: p.name, re, on: true });
}
function drop(r, p) {
  clearTimeout(p.timer);
  if (r.players.get(p.pid) !== p) return;
  r.players.delete(p.pid);
  send(r.tv, { t: 'pleave', pid: p.pid });
}
function closed(ws) {
  const r = ws.room; if (!r) return; ws.room = null;
  if (ws.role === 'tv' && r.tv === ws) {
    r.tv = null;
    for (const p of r.players.values()) send(p.ws, { t: 'tv', on: false });
    r.timer = setTimeout(() => {
      rooms.delete(r.code);
      for (const p of r.players.values()) { clearTimeout(p.timer); if (p.ws) { p.ws.room = null; send(p.ws, { t: 'err', code: 'fim', msg: 'A TV saiu e a sala fechou.' }); p.ws.close(4002); } }
    }, GRACE_TV);
  } else if (ws.role === 'p' && ws.player.ws === ws) {
    const p = ws.player; p.ws = null;
    send(r.tv, { t: 'pconn', pid: p.pid, on: false });
    p.timer = setTimeout(() => drop(r, p), GRACE_PHONE);
  }
}

const wss = new WebSocketServer({ noServer: true, maxPayload: 32 * 1024, perMessageDeflate: false });
export function upgrade(req, socket, head) {
  if (req.url.split('?')[0] !== BASE + '/ws') return socket.destroy();
  wss.handleUpgrade(req, socket, head, ws => wss.emit('connection', ws, req));
}
wss.on('connection', (ws, req) => {
  if (req.socket.setNoDelay) req.socket.setNoDelay(true);
  ws.alive = true; ws.budget = 300; ws.stamp = Date.now();
  ws.on('pong', () => { ws.alive = true; });
  ws.on('error', () => {});
  ws.on('close', () => closed(ws));
  ws.on('message', (raw, bin) => {
    if (bin) return;
    ws.alive = true;
    const rate = ws.role === 'tv' ? 3000 : 200, now = Date.now();
    ws.budget = Math.min(rate * 1.5, ws.budget + (now - ws.stamp) / 1000 * rate); ws.stamp = now;
    if (ws.budget < 1) return; // excesso: descarta (o próximo comando corrige)
    ws.budget--;
    let m; try { m = JSON.parse(raw.toString()); } catch (e) { return; }
    if (!m || typeof m !== 'object') return;
    const r = ws.room;
    if (m.t === 'm' && r) {
      if (ws.role === 'p') send(r.tv, { t: 'm', pid: ws.player.pid, d: m.d });
      else if (r.tv === ws) {
        const s = JSON.stringify({ t: 'm', d: m.d });
        if (m.pid == null) for (const p of r.players.values()) send(p.ws, s);
        else { const p = r.players.get(m.pid); if (p) send(p.ws, s); }
      }
    } else if (m.t === 'ping') send(ws, { t: 'pong', c: m.c });
    else if (m.t === 'host') host(ws, req, m).catch(e => console.error('sala:', e.message));
    else if (m.t === 'join') join(ws, m);
    else if (m.t === 'leave' && ws.role === 'p' && r) { ws.room = null; ws.player.ws = null; drop(r, ws.player); ws.close(); }
    else if (m.t === 'kick' && ws.role === 'tv' && r) {
      const p = r.players.get(m.pid);
      if (p) { const w = p.ws; p.ws = null; drop(r, p); if (w) { w.room = null; send(w, { t: 'err', code: 'fora', msg: 'Você saiu da sala.' }); w.close(4003); } }
    }
  });
});
setInterval(() => { for (const ws of wss.clients) { if (!ws.alive) { ws.terminate(); continue; } ws.alive = false; ws.ping(); } }, 10000).unref();
