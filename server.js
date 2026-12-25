'use strict';
/* Bonde Sem Freio: servidor sem dependências (só Node 16+).
   TV e celulares recebem o estado por SSE e mandam jogadas por POST. */
const http = require('http'), fs = require('fs'), path = require('path'), os = require('os'), crypto = require('crypto');
const BARALHO = require('./cartas');
const PORT = +process.env.PORT || 3000;
const FAST = +process.env.VELOCIDADE || 1; // só para testes: divide todos os tempos
const PUB = path.join(__dirname, 'public');
const rooms = new Map();
const TIPOS = ['i', 'c', 'm'];
const MAX = 12, MIN = 3;

const id = n => crypto.randomBytes(n || 6).toString('hex');
const rnd = a => a[crypto.randomInt(a.length)];
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = crypto.randomInt(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const other = t => (t === 'A' ? 'B' : 'A');
const clean = (s, n) => String(s == null ? '' : s).replace(/[\u0000-\u001f\u200b-\u200f\u202a-\u202e]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n);

/* ---------- salas e cartas ---------- */
function newRoom() {
  let code; do { code = Array.from({ length: 4 }, () => rnd([...'ABCDEFGHJKLMNPQRSTUVWXYZ'])).join(''); } while (rooms.has(code));
  const r = { code, key: id(12), cfg: { modo: 'voto', rodadas: 5, pesado: false, ritmo: 'normal' }, players: new Map(), tvs: new Set(), phase: 'lobby', round: 0, step: 0, tracks: { A: [], B: [] }, subs: [], votes: new Map(), touched: Date.now(), mortos: 0, conductor: null, lastCond: null };
  rooms.set(code, r); return r;
}
function buildDecks(r) {
  r.deck = {}; r.trash = { i: [], c: [], m: [] };
  for (const t of TIPOS) {
    r.deck[t] = shuffle(BARALHO[t].map((q, n) => ({ q, n })).filter(x => r.cfg.pesado || !x.q[2]).map(({ q, n }) => ({ id: t + n, tp: t, t: q[0], s: q[1] })));
  }
}
function draw(r, t) {
  if (!r.deck[t].length) { r.deck[t] = shuffle(r.trash[t]); r.trash[t] = []; }
  return r.deck[t].pop();
}
function fill(r, p) { for (const t of TIPOS) while (p.hand[t].length < 3) { const k = draw(r, t); if (!k) break; p.hand[t].push(k); } }
const live = r => [...r.players.values()].filter(p => p.on);
const vip = r => (live(r)[0] || {}).id;
const active = r => [...r.players.values()].filter(p => p.id !== r.conductor);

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

/* ---------- fases ---------- */
function start(r) {
  buildDecks(r); r.round = 0; r.mortos = 0; r.lastCond = null;
  for (const p of r.players.values()) { p.score = 0; p.hand = { i: [], c: [], m: [] }; p.wild = 2; p.elected = 0; fill(r, p); }
  nextRound(r);
}
function split(r, list) { // divide em dois grupos equilibrados
  shuffle(list).forEach((p, i) => { p.side = i % 2 ? 'B' : 'A'; });
}
function nextRound(r) {
  for (const t of ['A', 'B']) for (const x of r.tracks[t]) for (const k of [x.card, ...x.mods]) if (!k.custom) r.trash[k.tp].push(k);
  if (r.round >= r.cfg.rodadas) return final(r);
  r.round++; r.step = 0; r.result = null; r.reveal = null; r.crash = null; r.conductor = null;
  r.tracks = { A: [], B: [] };
  if (r.cfg.modo === 'condutor') {
    const l = live(r).length ? live(r) : [...r.players.values()];
    const min = Math.min(...l.map(p => p.drove || 0)), cand = l.filter(p => (p.drove || 0) === min);
    const c = cand[0]; c.drove = (c.drove || 0) + 1; r.conductor = c.id;
    split(r, active(r).filter(p => p.on)); active(r).filter(p => !p.on).forEach(p => { p.side = rnd(['A', 'B']); });
  }
  for (const t of ['A', 'B']) r.tracks[t].push({ id: id(4), card: draw(r, 'i'), mods: [], by: null });
  for (const p of r.players.values()) p.gain = [];
  r.phase = 'intro'; setTimer(r, 9, toPick);
}
function toPick(r) {
  r.phase = 'pick'; r.subs = []; r.reveal = null;
  if (r.cfg.modo === 'voto') { split(r, live(r)); [...r.players.values()].filter(p => !p.on).forEach(p => { p.side = rnd(['A', 'B']); }); }
  for (const p of r.players.values()) { p.swapped = false; fill(r, p); }
  setTimer(r, r.step === 2 ? 60 : 50, closePick, true);
}
// trilho onde a carta do grupo cai: no modo condutor, culpado vai para o rival
const dest = (r, g) => (r.step === 1 && r.cfg.modo === 'condutor' ? other(g) : g);
const targets = (r, g) => (r.cfg.modo === 'condutor' ? [...r.tracks.A, ...r.tracks.B] : r.tracks[g]);
function closePick(r) {
  for (const g of ['A', 'B']) if (!r.subs.some(s => s.g === g)) r.subs.push({ id: id(4), pid: null, g, card: draw(r, TIPOS[r.step]), alvo: r.step === 2 ? rnd(targets(r, g)).id : null });
  shuffle(r.subs); r.votes = new Map();
  if (![...r.players.values()].some(p => p.on && Object.keys(ballot(r, p)).length)) return toReveal(r);
  r.phase = 'vote'; setTimer(r, 40, toReveal, true);
}
function ballot(r, p) { // em quais grupos a pessoa ainda pode votar, e em que cartas
  const out = {}; if (p.id === r.conductor) return out;
  for (const g of ['A', 'B']) {
    if (r.cfg.modo === 'condutor' && p.side !== g) continue;
    const op = r.subs.filter(s => s.g === g && s.pid !== p.id);
    if (op.length > 1) out[g] = op.map(s => s.id);
    else if (op.length === 1 && r.subs.filter(s => s.g === g).length > 1 && r.cfg.modo === 'condutor' && active(r).filter(q => q.side === g).length > 2) out[g] = op.map(s => s.id);
  }
  return out;
}
function tally(list) { // [chave] -> {win, n, tie}
  const m = {}; list.forEach(k => { m[k] = (m[k] || 0) + 1; }); return m;
}
function toReveal(r) {
  r.reveal = {};
  for (const g of ['A', 'B']) {
    const op = r.subs.filter(s => s.g === g), m = tally([...r.votes.values()].map(v => v[g]).filter(Boolean));
    const top = Math.max(0, ...op.map(s => m[s.id] || 0)), best = op.filter(s => (m[s.id] || 0) === top), w = rnd(best);
    const t = dest(r, g), p = r.players.get(w.pid);
    if (r.step < 2) { r.tracks[t].push({ id: id(4), card: w.card, mods: [], by: w.pid }); }
    else { const alvo = [...r.tracks.A, ...r.tracks.B].find(x => x.id === w.alvo); if (alvo) alvo.mods.push(w.card); }
    if (p) { p.elected++; give(r, p, r.cfg.modo === 'voto' ? 2 : 1, 'Sua carta foi eleita'); }
    r.reveal[g] = { card: w.card, votos: top, total: Object.values(m).reduce((a, b) => a + b, 0), empate: best.length > 1 && op.length > 1, trilho: t, alvo: w.alvo ? nomeAlvo(r, w.alvo) : null };
  }
  for (const s of r.subs) if (!s.card.custom && s.card !== r.reveal[s.g].card) r.trash[s.card.tp].push(s.card);
  r.phase = 'reveal'; setTimer(r, 8, x => { if (x.step < 2) { x.step++; toPick(x); } else toDebate(x); });
}
const nomeAlvo = (r, a) => { const x = [...r.tracks.A, ...r.tracks.B].find(q => q.id === a); return x ? x.card.t : ''; };
function give(r, p, n, why) { p.score += n; p.gain.push({ n, why }); }
function toDebate(r) { r.phase = 'debate'; r.votes = new Map(); setTimer(r, 90, toDecide, true); }
function toDecide(r) { r.phase = 'decide'; r.votes = new Map(); setTimer(r, 30, toCrash, true); }
function toCrash(r) {
  const vs = [...r.votes.values()], m = tally(vs), a = m.A || 0, b = m.B || 0;
  const hit = a === b ? rnd(['A', 'B']) : a > b ? 'A' : 'B', safe = other(hit);
  r.crash = { hit, a, b, empate: a === b, modo: r.cfg.modo }; r.mortos += r.tracks[hit].length;
  if (r.cfg.modo === 'voto') {
    for (const [pid, v] of r.votes) { const p = r.players.get(pid); if (p && v === hit && a !== b) give(r, p, 1, 'Votou com a maioria'); }
    for (const t of ['A', 'B']) for (const x of r.tracks[t]) {
      const p = r.players.get(x.by); if (!p) continue;
      if (x.card.tp === 'i' && t === safe) give(r, p, 1, 'Seu inocente se salvou');
      if (x.card.tp === 'c' && t === hit) give(r, p, 1, 'Seu culpado foi atropelado');
    }
  } else {
    for (const p of active(r)) if (p.side === safe) give(r, p, 2, 'Seu trilho se salvou');
    const c = r.players.get(r.conductor); if (c) give(r, c, 1, 'Conduziu o bonde');
  }
  r.phase = 'crash'; setTimer(r, 15, nextRound);
}
function final(r) { r.phase = 'final'; r.fn = null; r.paused = false; r.end = 0; clearTimeout(r.timer); }
function lobby(r) { clearTimeout(r.timer); r.fn = null; r.end = 0; r.paused = false; r.phase = 'lobby'; r.round = 0; r.conductor = null; r.tracks = { A: [], B: [] }; for (const p of [...r.players.values()]) { p.drove = 0; if (!p.on) r.players.delete(p.id); } }

/* falta esta pessoa agir nesta fase? */
function pending(r, p) {
  if (r.phase === 'pick') return p.id !== r.conductor && !r.subs.some(s => s.pid === p.id);
  if (r.phase === 'vote') { const v = r.votes.get(p.id) || {}; return Object.keys(ballot(r, p)).some(g => !v[g]); }
  if (r.phase === 'decide') return !r.votes.has(p.id) && (r.cfg.modo === 'voto' || p.id === r.conductor);
  return false;
}
function check(r) {
  if (!['pick', 'vote', 'decide'].includes(r.phase) || r.paused || r.closing || !r.fn) return;
  const l = live(r); if (!l.length || l.some(p => pending(r, p))) return;
  if (r.phase === 'decide' && !r.votes.size) return; // condutor caiu: espera o relógio
  r.closing = true; clearTimeout(r.timer); const f = r.fn;
  r.end = Date.now() + 900; r.timer = setTimeout(() => step(r, f), 900 / FAST);
}

/* ---------- o que cada tela enxerga ---------- */
const cardView = k => ({ id: k.id, tp: k.tp, t: k.t, s: k.s });
function view(r, p) {
  const anon = r.cfg.modo === 'voto', fim = r.phase === 'final';
  const v = {
    code: r.code, tv: r.tvs.size > 0, phase: r.phase, round: r.round, step: r.step, cfg: r.cfg, vip: vip(r), min: MIN, paused: !!r.paused,
    left: r.fn ? (r.paused ? r.left : Math.max(0, r.end - Date.now())) : 0, total: r.total || 0, conductor: r.conductor, mortos: r.mortos,
    players: [...r.players.values()].map(q => ({ id: q.id, name: q.name, av: q.av, on: q.on, wait: pending(r, q), side: anon || r.phase === 'lobby' ? null : q.side, score: fim ? q.score : null, elected: fim ? q.elected : null })),
    tracks: {}, crash: r.phase === 'crash' ? r.crash : null, reveal: r.phase === 'reveal' ? r.reveal : null
  };
  for (const t of ['A', 'B']) v.tracks[t] = r.tracks[t].map(x => ({ id: x.id, card: cardView(x.card), mods: x.mods.map(cardView) }));
  // No modo condutor cada time vê só as próprias cartas no celular; a TV mostra todas.
  if (r.phase === 'vote') v.cands = r.subs.filter(s => !p || anon || p.side === s.g).map(s => ({ id: s.id, g: s.g, trilho: dest(r, s.g), card: cardView(s.card), alvo: s.alvo ? nomeAlvo(r, s.alvo) : null }));
  if (p) {
    v.me = { id: p.id, name: p.name, av: p.av, score: p.score, side: p.side, wild: p.wild, swapped: p.swapped, gain: p.gain, wait: pending(r, p), cond: p.id === r.conductor };
    if (r.phase === 'pick' && !v.me.cond) { v.me.hand = p.hand[TIPOS[r.step]].map(cardView); v.me.dest = dest(r, p.side); v.me.targets = r.step === 2 ? targets(r, p.side).map(x => x.id) : null; const s = r.subs.find(q => q.pid === p.id); v.me.played = s ? cardView(s.card) : null; }
    if (r.phase === 'vote') { v.me.ballot = ballot(r, p); v.me.votes = r.votes.get(p.id) || {}; }
    if (r.phase === 'decide') v.me.vote = r.votes.get(p.id) || null;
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
    if (['voto', 'condutor'].includes(b.modo)) r.cfg.modo = b.modo;
    if ([3, 5, 8].includes(b.rodadas)) r.cfg.rodadas = b.rodadas;
    if (typeof b.pesado === 'boolean') r.cfg.pesado = b.pesado;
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
    const p = { id: id(4), token: id(12), name, av, on: true, conns: new Set(), score: 0, hand: { i: [], c: [], m: [] }, wild: 2, gain: [], elected: 0, side: null };
    if (r.phase !== 'lobby' && r.phase !== 'final') {
      const n = g => active(r).filter(q => q.on && q.side === g).length; p.side = n('A') <= n('B') ? 'A' : 'B'; fill(r, p);
      p.drove = Math.max(0, ...[...r.players.values()].map(q => q.drove || 0));
    }
    r.players.set(p.id, p); push(r); return { token: p.token, code: r.code };
  },
  tv(b) { const r = getRoom(b); if (b.key !== r.key) throw new Err('Chave inválida.'); control(r, b); push(r); },
  lider(b) { const { r, p } = who(b); if (vip(r) !== p.id) throw new Err('Só o líder da sala pode.'); control(r, b); push(r); },
  trocar(b) {
    const { r, p } = who(b); if (r.phase !== 'pick' || p.swapped || !pending(r, p)) return;
    const t = TIPOS[r.step], old = p.hand[t]; p.hand[t] = []; p.swapped = true;
    const nova = []; for (let i = 0; i < 3; i++) { const k = draw(r, t); if (k) nova.push(k); }
    while (nova.length < 3 && old.length) nova.push(old.pop());
    p.hand[t] = nova; r.trash[t].push(...old); push(r);
  },
  jogar(b) {
    const { r, p } = who(b); if (r.phase !== 'pick' || r.closing || !pending(r, p)) throw new Err('O tempo dessa escolha acabou.');
    const t = TIPOS[r.step]; let card, alvo = null;
    if (t === 'm') { alvo = String(b.alvo); if (!targets(r, p.side).some(x => x.id === alvo)) throw new Err('Escolha em quem colocar.'); }
    if (b.texto != null) {
      const s = clean(b.texto, 80); if (s.length < 3) throw new Err('Escreva a carta.'); if (p.wild < 1) throw new Err('Suas cartas em branco acabaram.');
      p.wild--; card = { id: 'x' + id(3), tp: t, t: s, s: t === 'm' ? 'interroga' : 'obj:interroga', custom: 1 };
    } else {
      const i = p.hand[t].findIndex(k => k.id === b.card); if (i < 0) throw new Err('Carta não encontrada.');
      card = p.hand[t].splice(i, 1)[0];
    }
    r.subs.push({ id: id(4), pid: p.id, g: p.side, card, alvo }); check(r); push(r);
  },
  votar(b) {
    const { r, p } = who(b); if (r.phase !== 'vote' || r.closing) throw new Err('A votação acabou.');
    const bl = ballot(r, p); if (!bl[b.g] || !bl[b.g].includes(b.id)) throw new Err('Voto inválido.');
    const v = r.votes.get(p.id) || {}; v[b.g] = b.id; r.votes.set(p.id, v); check(r); push(r);
  },
  decidir(b) {
    const { r, p } = who(b); if (r.phase !== 'decide' || r.closing || !['A', 'B'].includes(b.t)) throw new Err('A votação acabou.');
    if (r.cfg.modo === 'condutor' && p.id !== r.conductor) throw new Err('Só quem conduz decide.');
    r.votes.set(p.id, b.t); check(r); push(r);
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
const MIME = { html: 'text/html; charset=utf-8', js: 'text/javascript; charset=utf-8', css: 'text/css; charset=utf-8', woff2: 'font/woff2' };
const FILES = new Set(fs.readdirSync(PUB));
function file(res, name) {
  fs.readFile(path.join(PUB, name), (e, d) => { if (e) { res.writeHead(404); return res.end(); } res.writeHead(200, { 'Content-Type': MIME[name.split('.').pop()] || 'application/octet-stream', 'Cache-Control': name.endsWith('woff2') ? 'max-age=604800' : 'no-cache', 'X-Content-Type-Options': 'nosniff' }); res.end(d); });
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
  if (req.method === 'GET') {
    if (pn === '/' || pn === '/tv') return file(res, 'tv.html');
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
setInterval(() => { for (const r of rooms.values()) { r.tvs.forEach(s => s.write(':\n\n')); r.players.forEach(p => p.conns.forEach(s => s.write(':\n\n'))); } }, 15000).unref();
setInterval(() => { for (const r of rooms.values()) if (!r.tvs.size && !live(r).length && Date.now() - r.touched > 3600e3) { clearTimeout(r.timer); rooms.delete(r.code); } }, 300e3).unref();
server.on('error', e => { console.error(e.code === 'EADDRINUSE' ? '\n  A porta ' + PORT + ' já está em uso. O jogo talvez já esteja aberto em outra janela.\n' : e); process.exit(1); });
server.listen(PORT, () => {
  const ip = lanIPs()[0];
  console.log('\n  BONDE SEM FREIO está rodando!\n\n  Neste computador:   http://localhost:' + PORT + (ip ? '\n  No navegador da TV: http://' + ip + ':' + PORT : '') + '\n\n  TV e celulares precisam estar no mesmo Wi-Fi. Para encerrar: Ctrl+C\n');
});
