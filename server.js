'use strict';
/* Bonde Sem Freio: servidor sem dependências (só Node 16+).
   TV e celulares recebem o estado por SSE e mandam jogadas por POST. */
const http = require('http'), fs = require('fs'), path = require('path'), os = require('os'), crypto = require('crypto');
const BARALHO = require('./cartas');
const ladeira = require('./ladeira/dist/server'); // corrida de rolimã, tudo sob /ladeira
const PORT = +process.env.PORT || 3000;
const FAST = +process.env.VELOCIDADE || 1; // só para testes: divide todos os tempos
const PUB = path.join(__dirname, 'public');
const rooms = new Map();
const TIPOS = ['i', 'c', 'm'];
const NIVEIS = ['familia', 'semfiltro', 'absurdo'];
const MAX = 12, MIN = 3;

const id = n => crypto.randomBytes(n || 6).toString('hex');
const rnd = a => a[crypto.randomInt(a.length)];
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = crypto.randomInt(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const other = t => (t === 'A' ? 'B' : 'A');
const clean = (s, n) => String(s == null ? '' : s).replace(/[\u0000-\u001f\u200b-\u200f\u202a-\u202e]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n);

/* ---------- salas e cartas ---------- */
function newRoom() {
  let code; do { code = Array.from({ length: 4 }, () => rnd([...'ABCDEFGHJKLMNPQRSTUVWXYZ'])).join(''); } while (rooms.has(code));
  const r = { code, key: id(12), cfg: { voltas: 2, nivel: 'familia', ritmo: 'normal' }, players: new Map(), tvs: new Set(), phase: 'lobby', round: 0, rounds: 0, donos: {}, poremes: {}, tracks: { A: [], B: [] }, votes: new Map(), touched: Date.now(), mortos: 0, conductor: null };
  rooms.set(code, r); return r;
}
/* No absurdo, alterna carta leve e carta pesada: toda mão sai meio a meio. */
function mistura(r, l) {
  shuffle(l); if (r.cfg.nivel !== 'absurdo') return l;
  const p = l.filter(k => k.nv === 2), v = l.filter(k => k.nv !== 2), out = [];
  while (p.length || v.length) { if (v.length) out.push(v.pop()); if (p.length) out.push(p.pop()); }
  return out.reverse(); // draw() tira do fim: as alternadas saem primeiro
}
function buildDecks(r) {
  const nv = NIVEIS.indexOf(r.cfg.nivel);
  r.deck = {}; r.trash = { i: [], c: [], m: [] };
  for (const t of TIPOS) {
    r.deck[t] = mistura(r, BARALHO[t].map((q, n) => ({ q, n })).filter(x => (x.q[2] || 0) <= nv && (nv < 2 || !BARALHO.crianca.test(x.q[0]))).map(({ q, n }) => ({ id: t + n, tp: t, t: q[0], s: q[1], nv: q[2] || 0 })));
  }
}
function draw(r, t) {
  if (!r.deck[t].length) { r.deck[t] = mistura(r, r.trash[t]); r.trash[t] = []; }
  return r.deck[t].pop();
}
const live = r => [...r.players.values()].filter(p => p.on);
const vip = r => (live(r)[0] || {}).id;
const MAO = { i: 4, c: 3, m: 3 };
const papel = (r, p) => (['lobby', 'final'].includes(r.phase) ? null : p.id === r.conductor ? 'condutor' : p.id === r.donos.A || p.id === r.donos.B ? 'disputa' : 'plateia');
const lado = (r, p) => (p.id === r.donos.A ? 'A' : p.id === r.donos.B ? 'B' : null);

/* ---------- tempo ---------- */
const RITMO = { calmo: 1.6, normal: 1, rapido: .65 };
function setTimer(r, secs, fn, scale) {
  clearTimeout(r.timer);
  const ms = secs * 1000 * (scale ? RITMO[r.cfg.ritmo] : 1) / FAST;
  r.fn = fn; r.total = ms; r.end = Date.now() + ms; r.paused = false; r.closing = false;
  r.timer = setTimeout(() => step(r, fn), ms);
}
function step(r, fn) { clearTimeout(r.timer); r.fn = null; r.closing = false; fn(r); push(r); }
function pause(r) {
  if (!r.fn) return;
  if (r.paused) { r.paused = false; r.end = Date.now() + r.left; const f = r.fn; r.timer = setTimeout(() => step(r, f), r.left); }
  else { r.left = Math.max(500, r.end - Date.now()); r.paused = true; clearTimeout(r.timer); }
}

/* ---------- fases: intro > monta > mostra > porem > cola > decide > crash ---------- */
function start(r) {
  buildDecks(r); r.round = 0; r.mortos = 0;
  for (const p of r.players.values()) { p.score = 0; p.wild = 2; p.hand = { i: [], c: [], m: [] }; }
  r.fila = []; r.voltas = r.cfg.voltas;
  nextRound(r);
}
/* Escala justa: numa volta, cada pessoa conduz 1 vez e compete 2. A ordem muda a cada volta. */
function novaVolta(r) {
  const l = live(r).length >= 3 ? live(r) : [...r.players.values()], o = shuffle(l.map(p => p.id));
  r.fila = o.map((c, i) => [c, o[(i + 1) % o.length], o[(i + 2) % o.length]]); r.voltas--;
}
function recolhe(r) { // carta usada vai para o descarte; a que sobrou na mão volta para o fundo do baralho
  for (const t of ['A', 'B']) for (const x of r.tracks[t]) for (const k of [x.card, ...x.mods]) if (!k.custom) r.trash[k.tp].push(k);
  for (const p of r.players.values()) for (const t of TIPOS) { r.deck[t].unshift(...p.hand[t].filter(k => !k.custom)); p.hand[t] = p.hand[t].filter(k => k.custom); }
}
function nextRound(r) {
  recolhe(r); r.tracks = { A: [], B: [] };
  if (!r.fila.length) { if (!r.voltas) return final(r); novaVolta(r); }
  r.round++; r.reveal = null; r.crash = null; r.votes = new Map(); r.poremes = {};
  const trio = r.fila.shift(); r.rounds = r.round + r.fila.length + r.voltas * live(r).length;
  trio.forEach((q, n) => { // quem caiu é substituído por alguém conectado, se houver
    if ((r.players.get(q) || {}).on) return;
    const s = live(r).filter(p => !trio.includes(p.id)); if (s.length) trio[n] = rnd(s).id;
  });
  r.conductor = trio[0]; const dupla = trio.slice(1).map(q => r.players.get(q));
  shuffle(dupla); r.donos = { A: dupla[0].id, B: dupla[1].id };
  for (const p of r.players.values()) { p.gain = []; p.montou = null; p.trocou = {}; }
  for (const p of dupla) { for (const t of TIPOS) while (p.hand[t].filter(k => !k.custom).length < MAO[t]) p.hand[t].push(draw(r, t)); }
  r.phase = 'intro'; setTimer(r, 8, x => { x.phase = 'monta'; setTimer(x, 90, toMostra, true); });
}
const dono = (r, t) => r.players.get(r.donos[t]);
const tira = (p, t, k) => { const i = p.hand[t].findIndex(q => q.id === k); return i < 0 ? null : p.hand[t].splice(i, 1)[0]; };
const poe = (r, t, card) => r.tracks[t].push({ id: id(4), card, mods: [] });
function toMostra(r) { // quem não montou a tempo leva cartas da própria mão, no sorteio
  for (const t of ['A', 'B']) { const p = dono(r, t); if (!p.montou) p.montou = { i: shuffle(p.hand.i.slice()).slice(0, 2).map(k => k.id), c: rnd(p.hand.c).id }; }
  for (const t of ['A', 'B']) for (const k of dono(r, t).montou.i) poe(r, t, tira(dono(r, t), 'i', k));
  for (const t of ['A', 'B']) { const q = dono(r, other(t)); poe(r, t, tira(q, 'c', q.montou.c)); }
  r.phase = 'mostra'; setTimer(r, 12, x => { x.phase = 'porem'; setTimer(x, 50, toCola, true); });
}
const todos = r => [...r.tracks.A, ...r.tracks.B];
function toCola(r) {
  r.reveal = [];
  for (const t of ['A', 'B']) {
    const p = dono(r, t), j = r.poremes[p.id] || { k: rnd(p.hand.m).id, alvo: rnd(todos(r)).id };
    const card = tira(p, 'm', j.k), x = todos(r).find(q => q.id === j.alvo); x.mods.push(card);
    r.reveal.push({ card: cardView(card), alvo: x.card.t, trilho: r.tracks.A.includes(x) ? 'A' : 'B' });
  }
  shuffle(r.reveal); // a ordem não pode entregar quem jogou
  r.phase = 'cola'; setTimer(r, 9, x => { x.phase = 'decide'; x.votes = new Map(); setTimer(x, 90, toCrash, true); });
}
function give(p, n, why) { p.score += n; p.gain.push({ n, why }); }
function toCrash(r) {
  const v = r.votes.get(r.conductor), hit = v || rnd(['A', 'B']), n = { A: 0, B: 0 };
  give(dono(r, other(hit)), 2, 'Seu trilho se salvou');
  for (const [pid, t] of r.votes) if (pid !== r.conductor) { n[t]++; const p = r.players.get(pid); if (p && t === hit) give(p, 1, 'Acertou o palpite'); }
  r.crash = { hit, travou: !v, donos: { ...r.donos }, palpites: n }; r.mortos += r.tracks[hit].length;
  r.phase = 'crash'; setTimer(r, 15, nextRound);
}
function final(r) { r.phase = 'final'; r.donos = {}; r.conductor = null; r.fn = null; r.paused = false; r.end = 0; clearTimeout(r.timer); }
function lobby(r) { clearTimeout(r.timer); r.fn = null; r.end = 0; r.paused = false; r.phase = 'lobby'; r.round = 0; r.conductor = null; r.donos = {}; r.tracks = { A: [], B: [] }; for (const p of [...r.players.values()]) if (!p.on) r.players.delete(p.id); }

/* falta esta pessoa agir nesta fase? */
function pending(r, p) {
  const k = papel(r, p);
  if (r.phase === 'monta') return k === 'disputa' && !p.montou;
  if (r.phase === 'porem') return k === 'disputa' && !r.poremes[p.id];
  if (r.phase === 'decide') return k !== 'disputa' && !r.votes.has(p.id);
  return false;
}
function check(r) {
  if (!['monta', 'porem', 'decide'].includes(r.phase) || r.paused || r.closing || !r.fn) return;
  const l = live(r); if (!l.length) return;
  const f = r.fn, fecha = ms => { clearTimeout(r.timer); r.end = Date.now() + ms; r.timer = setTimeout(() => step(r, f), ms); };
  if (r.phase === 'decide') {
    if (!r.votes.has(r.conductor)) return; // só o condutor (ou o relógio) encerra
    if (l.some(p => pending(r, p))) { if (r.end - Date.now() > 8000 / FAST) fecha(8000 / FAST); return; } // plateia ganha 8 s
  } else if ([r.donos.A, r.donos.B].some(i => pending(r, r.players.get(i)))) return; // quem caiu pode voltar até o relógio zerar
  r.closing = true; fecha(900 / FAST);
}

/* ---------- o que cada tela enxerga: dono de trilho só aparece na batida ---------- */
const cardView = k => ({ id: k.id, tp: k.tp, t: k.t, s: k.s });
function view(r, p) {
  const v = {
    code: r.code, tv: r.tvs.size > 0, phase: r.phase, round: r.round, rounds: r.rounds || 0, cfg: r.cfg, vip: vip(r), min: MIN, paused: !!r.paused,
    left: r.fn ? (r.paused ? r.left : Math.max(0, r.end - Date.now())) : 0, conductor: r.conductor, mortos: r.mortos,
    players: [...r.players.values()].map(q => ({ id: q.id, name: q.name, av: q.av, on: q.on, wait: pending(r, q), papel: papel(r, q), score: q.score })),
    tracks: {}, crash: r.phase === 'crash' ? r.crash : null, reveal: r.phase === 'cola' ? r.reveal : null
  };
  for (const t of ['A', 'B']) v.tracks[t] = r.tracks[t].map(x => ({ id: x.id, card: cardView(x.card), mods: x.mods.map(cardView) }));
  if (p) {
    const k = papel(r, p);
    v.me = { id: p.id, name: p.name, av: p.av, score: p.score, papel: k, side: lado(r, p), wild: p.wild, trocou: p.trocou, gain: p.gain, wait: pending(r, p), vote: r.votes.get(p.id) || null };
    if (k === 'disputa' && r.phase === 'monta') { v.me.hand = { i: p.hand.i.map(cardView), c: p.hand.c.map(cardView) }; v.me.montou = p.montou; }
    if (k === 'disputa' && r.phase === 'porem') { v.me.hand = { m: p.hand.m.map(cardView) }; v.me.porem = r.poremes[p.id] || null; }
  }
  return v;
}
function send(res, o) { try { res.write('data: ' + JSON.stringify(o) + '\n\n'); } catch (e) { /* conexão já caiu */ } }
function push(r) {
  r.touched = Date.now();
  if (r.tvs.size) { const v = view(r); r.tvs.forEach(s => send(s, v)); }
  for (const p of r.players.values()) if (p.conns.size) { const v = view(r, p); p.conns.forEach(s => send(s, v)); }
}

/* ---------- ações ---------- */
class Err extends Error {}
function control(r, b) { // comandos do líder ou da TV
  if (b.op === 'cfg' && r.phase === 'lobby') {
    if ([1, 2, 3].includes(b.voltas)) r.cfg.voltas = b.voltas;
    if (NIVEIS.includes(b.nivel)) r.cfg.nivel = b.nivel;
    if (RITMO[b.ritmo]) r.cfg.ritmo = b.ritmo;
  } else if (b.op === 'start' && r.phase === 'lobby') {
    if (live(r).length < MIN) throw new Err('Precisa de pelo menos ' + MIN + ' pessoas.'); start(r);
  } else if (b.op === 'skip' && r.fn && b.phase === r.phase) step(r, r.fn);
  else if (b.op === 'pause') pause(r);
  else if (b.op === 'lobby') lobby(r);
  else if (b.op === 'kick') {
    const q = r.players.get(b.pid);
    if (q) { q.conns.forEach(s => { send(s, { gone: 1 }); s.end(); }); q.conns.clear(); q.on = false; if (r.phase === 'lobby') r.players.delete(q.id); else { q.token = id(12); } }
  }
}
const api = {
  criar() { if (rooms.size > 800) throw new Err('Servidor cheio.'); const r = newRoom(); return { code: r.code, key: r.key }; },
  entrar(b) {
    const r = getRoom(b); const name = clean(b.name, 14); if (!name) throw new Err('Escreva seu nome.');
    const av = Math.abs(parseInt(b.av, 10) || 0) % 100000;
    if ([...r.players.values()].some(p => p.on && p.name.toLowerCase() === name.toLowerCase())) throw new Err('Já tem alguém com esse nome.');
    if (live(r).length >= MAX) throw new Err('Sala cheia (' + MAX + ' pessoas).');
    const p = { id: id(4), token: id(12), name, av, on: true, conns: new Set(), score: 0, hand: { i: [], c: [], m: [] }, wild: 2, gain: [], trocou: {}, montou: null };
    if (r.phase !== 'lobby' && r.phase !== 'final') { // entra na plateia e ganha uma rodada como condutor
      r.fila.push([p.id, ...shuffle(live(r).map(q => q.id)).slice(0, 2)]); r.rounds++;
    }
    r.players.set(p.id, p); push(r); return { token: p.token, code: r.code };
  },
  tv(b) { const r = getRoom(b); if (b.key !== r.key) throw new Err('Chave inválida.'); control(r, b); push(r); },
  lider(b) { const { r, p } = who(b); if (vip(r) !== p.id) throw new Err('Só o líder da sala pode.'); control(r, b); push(r); },
  trocar(b) {
    const { r, p } = who(b), t = b.tipo, ok = r.phase === 'monta' ? ['i', 'c'] : r.phase === 'porem' ? ['m'] : [];
    if (!ok.includes(t) || p.trocou[t] || !p.hand[t].length || !pending(r, p)) return;
    const old = p.hand[t].filter(k => !k.custom), nova = p.hand[t].filter(k => k.custom); p.trocou[t] = 1;
    for (let i = 0; i < MAO[t]; i++) nova.push(draw(r, t) || old.pop());
    p.hand[t] = nova; r.trash[t].push(...old); push(r);
  },
  escrever(b) { // carta em branco: entra na mão, junto das outras
    const { r, p } = who(b), t = b.tipo, ok = r.phase === 'monta' ? ['i', 'c'] : r.phase === 'porem' ? ['m'] : [];
    if (!ok.includes(t) || !pending(r, p)) throw new Err('O tempo dessa escolha acabou.');
    const s = clean(b.texto, 80); if (s.length < 3) throw new Err('Escreva a carta.'); if (p.wild < 1) throw new Err('Suas cartas em branco acabaram.');
    p.wild--; const card = { id: 'x' + id(3), tp: t, t: s, s: t === 'm' ? 'interroga' : 'obj:interroga', custom: 1 };
    p.hand[t].unshift(card); push(r); return { id: card.id };
  },
  montar(b) {
    const { r, p } = who(b); if (r.phase !== 'monta' || r.closing || !pending(r, p)) throw new Err('O tempo de montar acabou.');
    const i = Array.isArray(b.i) ? [...new Set(b.i)] : [], tem = (t, k) => p.hand[t].some(q => q.id === k);
    if (i.length !== 2 || !i.every(k => tem('i', k)) || !tem('c', b.c)) throw new Err('Escolha 2 inocentes e 1 culpado.');
    p.montou = { i, c: b.c }; check(r); push(r);
  },
  colar(b) {
    const { r, p } = who(b); if (r.phase !== 'porem' || r.closing || !pending(r, p)) throw new Err('O tempo do porém acabou.');
    if (!p.hand.m.some(q => q.id === b.k) || !todos(r).some(x => x.id === b.alvo)) throw new Err('Escolha a carta e em quem ela cola.');
    r.poremes[p.id] = { k: b.k, alvo: b.alvo }; check(r); push(r);
  },
  decidir(b) {
    const { r, p } = who(b); if (r.phase !== 'decide' || r.closing || !['A', 'B'].includes(b.t)) throw new Err('A decisão já foi tomada.');
    if (papel(r, p) === 'disputa') throw new Err('Quem montou trilho não vota.');
    if (r.votes.has(p.id)) return; r.votes.set(p.id, b.t); check(r); push(r);
  },
  sair(b) { const { r, p } = who(b); p.on = false; p.conns.forEach(s => s.end()); p.conns.clear(); p.token = id(12); if (r.phase === 'lobby') r.players.delete(p.id); check(r); push(r); }
};
function getRoom(b) { const r = rooms.get(String(b.code || '').toUpperCase()); if (!r) throw new Err('Sala não encontrada. Confira o código.'); return r; }
function who(b) { const r = getRoom(b), p = [...r.players.values()].find(q => q.token === b.token); if (!p) throw new Err('Você saiu da sala. Entre de novo.'); return { r, p }; }

/* ---------- rede ---------- */
function lanIPs() {
  const out = [];
  for (const [n, l] of Object.entries(os.networkInterfaces())) for (const a of l || []) {
    if ((a.family === 'IPv4' || a.family === 4) && !a.internal && !a.address.startsWith('169.254')) {
      let w = a.address.startsWith('192.168.') ? 0 : a.address.startsWith('10.') ? 1 : 2;
      if (/veth|docker|br-|vmnet|virtual|vbox|wsl|hyper|tailscale|utun|zt/i.test(n) || a.address.startsWith('192.168.56.')) w += 5;
      out.push([w, a.address]);
    }
  }
  return out.sort((a, b) => a[0] - b[0]).map(x => x[1]);
}
function bases(req) {
  const host = req.headers.host || 'localhost:' + PORT, proto = String(req.headers['x-forwarded-proto'] || 'http').split(',')[0];
  if (/^(localhost|127\.|\[::1\])/.test(host)) { const l = lanIPs().map(i => 'http://' + i + ':' + PORT); return l.length ? l : ['http://' + host]; }
  return [proto + '://' + host];
}
const MIME = { html: 'text/html; charset=utf-8', js: 'text/javascript; charset=utf-8', css: 'text/css; charset=utf-8', woff2: 'font/woff2', png: 'image/png', jpg: 'image/jpeg' };
const FILES = new Set(fs.readdirSync(PUB));
function file(res, name) {
  fs.readFile(path.join(PUB, name), (e, d) => { if (e) { res.writeHead(404); return res.end(); } res.writeHead(200, { 'Content-Type': MIME[name.split('.').pop()] || 'application/octet-stream', 'Cache-Control': /(woff2|png)$/.test(name) ? 'max-age=604800' : 'no-cache', 'X-Content-Type-Options': 'nosniff' }); res.end(d); });
}
function events(req, res, u) {
  const r = rooms.get(String(u.searchParams.get('c') || '').toUpperCase()), t = u.searchParams.get('t'), k = u.searchParams.get('k');
  const p = r && t ? [...r.players.values()].find(q => q.token === t) : null;
  res.writeHead(200, { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache, no-transform', Connection: 'keep-alive', 'X-Accel-Buffering': 'no' });
  if (!r || (!p && k !== r.key)) { send(res, { gone: 1 }); return res.end(); }
  res.write('retry: 1500\n\n');
  const set = p ? p.conns : r.tvs; set.add(res);
  if (p) { p.on = true; clearTimeout(p.off); push(r); } else push(r);
  req.on('close', () => {
    set.delete(res); if (!p) return push(r); if (p.conns.size) return;
    clearTimeout(p.off); p.off = setTimeout(() => { if (!p.conns.size && r.players.has(p.id)) { p.on = false; if (r.phase === 'lobby') r.players.delete(p.id); check(r); push(r); } }, r.phase === 'lobby' ? 45000 : 12000);
  });
}
const server = http.createServer((req, res) => {
  let u; try { u = new URL(req.url, 'http://x'); } catch (e) { res.writeHead(400); return res.end(); }
  const pn = u.pathname;
  if (pn === '/ladeira' || pn.startsWith('/ladeira/')) return ladeira.handle(req, res);
  if (req.method === 'GET') {
    if (pn === '/') return file(res, 'menu.html');
    if (pn === '/bonde' || pn === '/tv') return file(res, 'tv.html');
    if (pn === '/events') return events(req, res, u);
    if (pn === '/info') { res.writeHead(200, { 'Content-Type': 'application/json' }); return res.end(JSON.stringify({ bases: bases(req) })); }
    if (pn === '/j' || /^\/[A-Za-z]{4}$/.test(pn)) return file(res, 'celular.html');
    if (FILES.has(pn.slice(1))) return file(res, pn.slice(1));
    res.writeHead(404); return res.end('Não encontrado');
  }
  const fn = pn.startsWith('/api/') && Object.prototype.hasOwnProperty.call(api, pn.slice(5)) ? api[pn.slice(5)] : null;
  if (req.method !== 'POST' || !fn) { res.writeHead(404); return res.end(); }
  let body = ''; req.setEncoding('utf8');
  req.on('data', d => { body += d; if (body.length > 4000) req.destroy(); });
  req.on('end', () => {
    let out, st = 200;
    try { const b = JSON.parse(body || '{}'); if (!b || typeof b !== 'object') throw new Err('Pedido inválido.'); out = fn(b) || { ok: 1 }; }
    catch (e) { st = 400; out = { erro: e instanceof Err ? e.message : 'Algo deu errado.' }; if (!(e instanceof Err) && !(e instanceof SyntaxError)) console.error(e); }
    res.writeHead(st, { 'Content-Type': 'application/json' }); res.end(JSON.stringify(out));
  });
});
server.on('upgrade', ladeira.upgrade);
setInterval(() => { for (const r of rooms.values()) { r.tvs.forEach(s => s.write(':\n\n')); r.players.forEach(p => p.conns.forEach(s => s.write(':\n\n'))); } }, 15000).unref();
setInterval(() => { for (const r of rooms.values()) if (!r.tvs.size && !live(r).length && Date.now() - r.touched > 3600e3) { clearTimeout(r.timer); rooms.delete(r.code); } }, 300e3).unref();
server.on('error', e => { console.error(e.code === 'EADDRINUSE' ? '\n  A porta ' + PORT + ' já está em uso. O jogo talvez já esteja aberto em outra janela.\n' : e); process.exit(1); });
server.listen(PORT, () => {
  const ip = lanIPs()[0];
  console.log('\n  BONDE SEM FREIO está rodando!\n\n  Neste computador:   http://localhost:' + PORT + (ip ? '\n  No navegador da TV: http://' + ip + ':' + PORT : '') + '\n\n  TV e celulares precisam estar no mesmo Wi-Fi. Para encerrar: Ctrl+C\n');
});
