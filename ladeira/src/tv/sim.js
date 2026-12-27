// Simulação da corrida (sem desenho nem som). Emite eventos por onEvent(tipo, corredor, dados).
import { CHARS } from '../shared/constants.js';
import { SHOULDER } from './track.js';
const G = 30, R = 1.15, wrap = a => Math.atan2(Math.sin(a), Math.cos(a)), clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const damp = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt)), rnd = (a, b) => a + Math.random() * (b - a);
export const DRIFT_T = [0.75, 1.7, 3.0], DRIFT_BOOST = [0, 0.7, 1.25, 2.0];
export const NITRO = { enche: 5.2, sozinho: 60, dura: 2.6 }; // carga de derrapagem para encher; segundos para encher só andando; duração
// conta-giros da largada: segurar sobe, soltar desce; no verde quando sai o "Desce!" = turbo. Quem tem mais arrancada tem verde maior
export const GIRO = { sobe: 0.72, desce: 0.85 }, verde = ace => { const w = 0.08 + 0.032 * ace; return [0.74 - w / 2, 0.74 + w / 2]; };
export const ABERTURA = 6.5; // segundos de câmera antes do 3, 2, 1 (o acelerador já responde)
const SOLTO = 6.5; // m/s perdidos por segundo sem acelerar (do máximo até parar leva uns 4 s)
// peso de cada item por faixa: líder, meio, fundo
const ODDS = {
  jaca:[34,12,2], coco:[24,20,6], guarda:[26,14,4], cafe:[14,20,14], chinelo:[0,20,18],
  termica:[0,8,24], pamonha:[2,8,8], apagao:[0,3,10], frevo:[0,2,16],
};
export class Race {
  constructor(track, entrants, { laps = 3, onEvent = () => {}, skill = 0.6, demo = false } = {}) {
    this.track = track; this.laps = laps; this.on = onEvent; this.skill = skill; this.demo = demo;
    this.time = 0; this.phase = 'grid'; this.clock = 0; this.ents = []; this.nextId = 1; this.finishers = 0; this.over = false;
    this.racers = entrants.map((e, k) => {
      const c = CHARS.find(c => c.id === e.char) || CHARS[0], st = c.stats;
      const row = Math.floor(k / 2), s = -(7 + row * 6 + (k % 2) * 3) / track.length, lat = (k % 2 ? 1 : -1) * Math.min(3.4, track.at(s).hw * 0.45);
      const p = track.at(s, lat);
      return { ...e, k, st, x: p.x, y: p.y, z: p.z, h: p.heading, dir: p.heading, v: 0, vy: 0, air: false, ground: p.y, slope: 0, roll: 0,
        top: 24.6 + st.vel * 0.55, acc: 8 + st.ace * 2.1, turn: 1.2 + st.cur * 0.06, mass: 0.7 + st.peso * 0.14,
        in: { s: 0, d: 0, b: 0, i: 0, a: 0, x: 0 }, pd: 0, pi: 0, px: 0, nitro: 0, nitroT: 0, rev: 0, green: verde(st.ace), idle: 0, steer: 0, drift: 0, charge: 0, level: 0, boostT: 0, spinT: 0, safeT: 0,
        shield: 0, frevo: 0, dark: 0, item: null, uses: 0, rollT: 0, prog: s, best: s, idx: -1, s: ((s % 1) + 1) % 1, lat, hw: 8, lap: 1, place: k + 1,
        done: false, time: 0, wrongT: 0, off: false, event: null, trick: false, wallT: 0, landT: 0, kx: 0, kz: 0,
        ai: { lat: rnd(-3, 3), t: 0, use: 0, drift: 0, sk: rnd(-0.05, 0.05) } };
    });
    this.boxes = [];
    for (const s of track.boxes) { const hw = track.at(s).hw, n = hw > 8 ? 6 : 5;
      for (let j = 0; j < n; j++) { const p = track.at(s, (j - (n - 1) / 2) * (hw * 1.6 / (n - 1))); this.boxes.push({ x: p.x, y: p.y + 1.0, z: p.z, on: true, t: 0 }); } }
  }
  start(abre = ABERTURA) { this.phase = 'count'; this.clock = -abre; this.cd = 4; }
  step(dt) {
    dt = Math.min(dt, 0.1); const n = Math.max(1, Math.ceil(dt / 0.0175));
    for (const r of this.racers) r.event = null;
    for (let i = 0; i < n; i++) this._step(dt / n);
  }
  _step(dt) {
    this.clock += dt;
    if (this.phase === 'count') {
      const c = Math.max(0, 3 - Math.floor(this.clock));
      if (this.clock >= 0 && c !== this.cd) { this.cd = c; this.on('count', null, c);
        if (c === 0) { this.phase = 'race'; for (const r of this.racers) this._launch(r); } }
    }
    const go = this.phase === 'race';
    if (go) this.time += dt;
    for (const r of this.racers) {
      if (!r.pid || r.done || this.demo) this._ai(r, dt);
      this._move(r, dt, go);
    }
    this._bump(dt);
    if (go) { this._entities(dt); this._boxes(dt); this._places(); }
  }
  _launch(r) {
    if (!r.pid) { if (Math.random() < 0.45) this._boost(r, 0.8); return; }
    if (r.rev >= r.green[0] && r.rev <= r.green[1]) { this._boost(r, 1.4); this.on('startboost', r); }
  }
  _carga(r, q) { if (r.nitro >= 1 || r.nitroT > 0 || r.done) return; r.nitro = Math.min(1, r.nitro + q); if (r.nitro >= 1) this.on('nitrofull', r); }
  _boost(r, t) { r.boostT = Math.max(r.boostT, t); r.event = 'boost'; this.on('boost', r, t); }
  _spin(r, force) {
    if (!force && (r.safeT > 0 || r.frevo > 0)) return false;
    if (!force && r.shield > 0) { r.shield = 0; r.safeT = 0.8; this.on('shieldbreak', r); return false; }
    r.spinT = 0.0001; r.drift = 0; r.charge = 0; r.level = 0; r.boostT = 0; r.safeT = 2.6; r.event = 'hit'; if (!r.air) { r.vy = 5; r.air = true; }
    this.on('hit', r); return true;
  }
  _groundAt(r, p) {
    let y = p.y; r.onRamp = null;
    for (const q of this.track.ramps) {
      let d = (p.s - q.s); d -= Math.round(d); d *= this.track.length;
      if (d >= 0 && d <= q.len && Math.abs(p.lat - (q.lat || 0)) <= q.w / 2) { y += q.h * d / q.len; r.onRamp = q; }
    }
    return y;
  }
  _move(r, dt, go) {
    const I = r.in, T = this.track;
    const dPress = I.d && !r.pd; const dRel = !I.d && r.pd; r.pd = I.d;
    r.nitroT = Math.max(0, r.nitroT - dt);
    r.boostT = Math.max(0, r.boostT - dt); r.safeT = Math.max(0, r.safeT - dt); r.shield = Math.max(0, r.shield - dt);
    if (r.frevo > 0) { r.frevo -= dt; if (r.frevo <= 0) { r.frevo = 0; this.on('frevoend', r); } }
    r.dark = Math.max(0, r.dark - dt); r.landT = Math.max(0, r.landT - dt); r.wallT = Math.max(0, r.wallT - dt);
    if (r.rollT > 0) { r.rollT -= dt; if (r.rollT <= 0) { r.item = this._pick(r); r.uses = r.item === 'termica' ? 3 : 1; r.ai.use = rnd(0.8, 5); this.on('itemready', r); } }
    if (I.i !== r.pi) { r.pi = I.i; if (go && r.item && !r.spinT && !r.done) this._use(r); }
    if (I.x !== r.px) { r.px = I.x; if (go && r.nitro >= 1 && !r.spinT && !r.done) { r.nitro = 0; r.nitroT = NITRO.dura; this._boost(r, NITRO.dura); this.on('nitro', r); } }
    if (!go) { r.rev = clamp(r.rev + (I.a ? GIRO.sobe : -GIRO.desce) * dt, 0, 1); r.steer = damp(r.steer, I.s, 10, dt); return; }
    r.steer = damp(r.steer, clamp(I.s, -1, 1), 16, dt);
    const spin = r.spinT > 0; if (spin) { r.spinT += dt / 1.15; if (r.spinT >= 1) r.spinT = 0; }
    if (r.v > 5 && !spin) this._carga(r, dt / NITRO.sozinho); // enche devagar só de andar, igual para todos
    // velocidade
    const boost = r.boostT > 0, fast = r.frevo > 0, gas = I.a || I.d || boost || r.done; // derrapar já conta como acelerar
    r.idle = gas || I.b ? 0 : r.idle + dt;
    let top = r.top * (1 - r.slope * 0.7) * (r.done ? 0.8 : 1) * (r.mul || 1);
    if (fast) top *= 1.24; if (boost) top *= 1.36; if (r.dark > 0) top *= 0.84;
    if (r.off && !boost && !fast) top *= 0.62;
    if (!gas) top = 0; if (I.b) top = -5; if (spin) top = 3;
    const a = spin ? 26 : r.v > top ? (I.b ? 34 : !gas ? (r.off ? 14 : SOLTO) : r.off ? 26 : 13) : boost ? 52 : r.acc * (r.v < 10 ? 1.5 : 1) * clamp(1.15 - r.v / Math.max(1, top) * 0.6, 0.4, 1.2);
    r.v += clamp(top - r.v, -a * dt, a * dt);
    // pulinho e derrapagem
    if (dPress && !spin) {
      if (!r.air) { r.vy = 4.6; r.air = true; r.hop = true; r.event = 'hop'; this.on('hop', r); }
      else if (!r.hop && !r.trick) { r.trick = true; r.event = 'cheer'; this.on('trick', r); }
    }
    if (I.d && !r.drift && !r.air && !spin && r.v > 12 && Math.abs(r.steer) > 0.22) { r.drift = Math.sign(r.steer); r.charge = 0; r.level = 0; }
    if (r.drift) {
      const q = dt * (0.72 + 0.55 * clamp(r.steer * r.drift, -0.4, 1)); r.charge += q;
      this._carga(r, q / NITRO.enche);
      const l = r.charge > DRIFT_T[2] ? 3 : r.charge > DRIFT_T[1] ? 2 : r.charge > DRIFT_T[0] ? 1 : 0;
      if (l > r.level) this.on('mini', r, l); r.level = l;
      if (!I.d || dRel || r.v < 9) { if (r.level && r.v >= 9) this._boost(r, DRIFT_BOOST[r.level]); r.drift = 0; r.charge = 0; r.level = 0; }
    }
    // direção
    const grip = r.air && !r.hop ? 0.35 : 1, sf = clamp(r.v / 9, -0.6, 1);
    let rate = r.drift ? r.drift * (r.turn * 0.98 + r.steer * r.drift * 0.72) : r.steer * r.turn * (1.1 - 0.12 * clamp(r.v / 30, 0, 1.3));
    if (!gas && !I.b) rate *= 1.14; // soltar o acelerador fecha mais a curva
    if (spin) rate *= 0.2;
    r.h = wrap(r.h - rate * grip * sf * dt);
    r.dir = r.dir + wrap(r.h - r.dir) * (1 - Math.exp(-(r.drift ? 5.2 : 11) * dt));
    r.kx *= Math.exp(-5 * dt); r.kz *= Math.exp(-5 * dt);
    r.x += (Math.sin(r.dir) * r.v + r.kx) * dt; r.z += (Math.cos(r.dir) * r.v + r.kz) * dt;
    // pista
    const wasRamp = r.onRamp, p = T.project(r.x, r.z, r.idx), lim = p.hw + SHOULDER - 1.1;
    if (Math.abs(p.lat) > lim) {
      const side = Math.sign(p.lat), c = T.at(p.s, side * lim); r.x = c.x; r.z = c.z; p.lat = side * lim;
      // componente contra a mureta (+ = para fora)
      const out = Math.sin(r.dir - p.heading) * -side, hit = out * r.v;
      if (hit > 0) {
        if (hit > 5 && r.wallT <= 0) { r.wallT = 0.5; this.on('wall', r, hit); }
        r.v *= 1 - clamp(out * 0.55, 0, 0.6) * (r.wallT > 0.45 ? 1 : 3 * dt);
        const along = Math.cos(r.dir - p.heading) >= 0 ? p.heading : p.heading + Math.PI, inward = along + side * 0.06;
        r.dir = wrap(r.dir + wrap(inward - r.dir) * (1 - Math.exp(-14 * dt))); r.h = wrap(r.h + wrap(inward - r.h) * (1 - Math.exp(-7 * dt)));
        if (hit > 5) { r.drift = 0; r.charge = 0; r.level = 0; }
      }
    }
    let ds = p.s - r.s; ds -= Math.round(ds); r.prog += ds; r.s = p.s; r.idx = p.i; r.lat = p.lat; r.hw = p.hw; r.th = p.heading; r.curv = p.curv;
    r.off = !r.air && Math.abs(p.lat) > p.hw + 0.3;
    const cosT = Math.cos(r.h - p.heading); r.slope = p.slope * cosT;
    const g = this._groundAt(r, p), fwd = Math.cos(r.dir - p.heading);
    if (!r.air) {
      if (wasRamp && !r.onRamp && fwd > 0.4 && r.v > 9) { r.air = true; r.hop = false; r.trick = false; r.vy = clamp(r.v * wasRamp.h / wasRamp.len * 0.9 + 3.5, 5, 13); this.on('jump', r); }
      else { r.y = g; r.vy = 0; }
    }
    if (r.air) {
      r.vy -= G * dt; r.y += r.vy * dt;
      if (r.y <= g) { const hard = r.vy < -7; r.y = g; r.air = false; if (!r.hop) { r.landT = 0.3; r.event = 'land'; this.on('land', r, hard); if (r.trick) this._boost(r, 0.9); } r.vy = 0; r.hop = false; r.trick = false; }
    }
    r.ground = g; r.pitch = r.onRamp ? Math.atan(r.onRamp.h / r.onRamp.len) + p.slope : p.slope;
    // faixas de turbo
    if (!r.air) for (const b of T.boosts) { let d = p.s - b.s; d -= Math.round(d); d *= T.length; if (d >= -0.5 && d <= b.len && Math.abs(p.lat - (b.lat || 0)) <= b.w / 2 + 0.5 && r.boostT < 0.6) this._boost(r, 1.05); }
    // contramão, voltas
    r.wrongT = cosT < -0.35 && r.v > 4 ? r.wrongT + dt : 0;
    const lap = clamp(Math.floor(r.prog) + 1, 1, this.laps);
    if (lap > r.lap) { r.lap = lap; this.on(lap === this.laps ? 'finallap' : 'lap', r, lap); }
    if (!r.done && r.prog >= this.laps) { r.done = true; r.time = this.time; this.finishers++; r.finish = this.finishers; r.place = r.finish; r.item = null; r.rollT = 0; r.event = r.finish <= 3 ? 'cheer' : 'sad'; this.on('finish', r, r.finish); }
  }
  _pick(r) {
    const f = this.racers.length > 1 ? (r.place - 1) / (this.racers.length - 1) : 0; let sum = 0; const w = [];
    for (const id in ODDS) { const o = ODDS[id], v = r.place === 1 ? o[0] : f < 0.5 ? o[0] + (o[1] - o[0]) * f * 2 : o[1] + (o[2] - o[1]) * (f - 0.5) * 2; w.push([id, v]); sum += v; }
    let q = Math.random() * sum; for (const [id, v] of w) if ((q -= v) <= 0) return id; return 'cafe';
  }
  _use(r) {
    const id = r.item; if (--r.uses <= 0) r.item = null; r.event = 'throw'; r.ai.use = rnd(0.8, 4);
    const f = { x: Math.sin(r.h), z: Math.cos(r.h) };
    if (id === 'cafe' || id === 'termica') this._boost(r, 1.35);
    else if (id === 'chinelo') { let t = null; for (const q of this.racers) if (!q.done && q.place < r.place && (!t || q.place > t.place)) t = q; this._add('chinelo', r, r.x + f.x * 2, r.z + f.z * 2, { target: t, h: r.h, v: Math.max(40, r.v + 12), life: 9 }); }
    else if (id === 'coco') this._add('coco', r, r.x + f.x * 2.4, r.z + f.z * 2.4, { h: r.h, v: Math.max(38, r.v + 14), life: 8, n: 5 });
    else if (id === 'jaca') this._add('jaca', r, r.x - f.x * 2.6, r.z - f.z * 2.6, { h: r.h, v: 0, life: 60, arm: 0.5 });
    else if (id === 'guarda') r.shield = 12;
    else if (id === 'frevo') { r.frevo = 7; r.dark = 0; }
    else if (id === 'pamonha') { for (const q of this.racers) if (q !== r && !q.done && Math.hypot(q.x - r.x, q.z - r.z) < 22) if (this._spin(q)) this.on('scored', r, q); }
    else if (id === 'apagao') { for (const q of this.racers) if (q !== r && !q.done && q.place < r.place && q.frevo <= 0) { if (q.shield > 0) { q.shield = 0; this.on('shieldbreak', q); } else { q.dark = 5; if (q.item) { q.item = null; } } } }
    this.on('use', r, id);
  }
  _add(type, owner, x, z, o) {
    const p = this.track.project(x, z, owner.idx), lim = p.hw + SHOULDER - 0.8; if (Math.abs(p.lat) > lim) { const c = this.track.at(p.s, Math.sign(p.lat) * lim); x = c.x; z = c.z; }
    this.ents.push({ id: this.nextId++, type, owner, x, z, y: p.y, idx: p.i, s: p.s, age: 0, dead: false, ...o });
  }
  _entities(dt) {
    const T = this.track;
    for (const e of this.ents) {
      e.age += dt; e.life -= dt; if (e.life <= 0) { e.dead = true; this.on('fizzle', null, e); continue; }
      if (e.type === 'chinelo') {
        let want; const t = e.target;
        if (t && !t.done && Math.hypot(t.x - e.x, t.z - e.z) < 26) want = Math.atan2(t.x - e.x, t.z - e.z);
        else { const q = T.at(e.s + 12 / T.length); want = Math.atan2(q.x - e.x, q.z - e.z); }
        e.h = wrap(e.h + clamp(wrap(want - e.h), -5 * dt, 5 * dt));
      }
      if (e.v) {
        e.x += Math.sin(e.h) * e.v * dt; e.z += Math.cos(e.h) * e.v * dt;
        const p = T.project(e.x, e.z, e.idx), lim = p.hw + SHOULDER - 0.7; e.idx = p.i; e.s = p.s; e.y = p.y;
        if (Math.abs(p.lat) > lim) {
          const sd = Math.sign(p.lat), c = T.at(p.s, sd * lim); e.x = c.x; e.z = c.z;
          if (e.type === 'coco') { if (Math.sin(e.h - p.heading) * -sd > 0) { e.h = wrap(2 * p.heading - e.h); this.on('bounce', null, e); if (--e.n <= 0) { e.dead = true; this.on('smash', null, e); } } }
        }
      }
      if (e.dead) continue;
      for (const r of this.racers) {
        if (r.done || (r === e.owner && e.age < (e.arm || 0.6)) || r.y - e.y > 1.8) continue;
        if (Math.hypot(r.x - e.x, r.z - e.z) < R + (e.type === 'jaca' ? 0.7 : 0.6)) {
          e.dead = true; this.on('smash', r, e); if (this._spin(r) && e.owner !== r) this.on('scored', e.owner, r); break;
        }
      }
      if (!e.dead && e.v) for (const q of this.ents) if (q !== e && !q.dead && Math.hypot(q.x - e.x, q.z - e.z) < 1.4) { e.dead = q.dead = true; this.on('smash', null, e); this.on('smash', null, q); break; }
    }
    if (this.ents.some(e => e.dead)) this.ents = this.ents.filter(e => !e.dead);
  }
  _boxes(dt) {
    for (const b of this.boxes) {
      if (!b.on) { b.t -= dt; if (b.t <= 0) b.on = true; continue; }
      for (const r of this.racers) if (!r.done && Math.abs(r.x - b.x) < 1.9 && Math.abs(r.z - b.z) < 1.9 && Math.abs(r.y - b.y) < 3) {
        b.on = false; b.t = 3.5; this.on('box', r, b); if (!r.item && r.rollT <= 0) r.rollT = 1.5; break;
      }
    }
  }
  _bump() {
    const L = this.racers;
    for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) {
      const a = L[i], b = L[j], dx = b.x - a.x, dz = b.z - a.z, d = Math.hypot(dx, dz);
      if (d >= 2 * R || Math.abs(a.y - b.y) > 1.6) continue;
      const nx = d > 0.01 ? dx / d : 1, nz = d > 0.01 ? dz / d : 0, tot = a.mass + b.mass, o = 2 * R - d;
      a.x -= nx * o * b.mass / tot; a.z -= nz * o * b.mass / tot; b.x += nx * o * a.mass / tot; b.z += nz * o * a.mass / tot;
      if (a.frevo > 0 && b.frevo <= 0) { if (this._spin(b)) this.on('scored', a, b); continue; } if (b.frevo > 0 && a.frevo <= 0) { if (this._spin(a)) this.on('scored', b, a); continue; }
      const rel = (Math.sin(a.dir) * a.v + a.kx - Math.sin(b.dir) * b.v - b.kx) * nx + (Math.cos(a.dir) * a.v + a.kz - Math.cos(b.dir) * b.v - b.kz) * nz;
      if (rel > 0) { const imp = rel * 0.9 + 1.5; a.kx -= nx * imp * b.mass / tot; a.kz -= nz * imp * b.mass / tot; b.kx += nx * imp * a.mass / tot; b.kz += nz * imp * a.mass / tot; if (rel > 1.5) this.on('bump', a, b); }
    }
  }
  _places() {
    const L = this.racers.slice().sort((a, b) => a.done && b.done ? a.finish - b.finish : a.done ? -1 : b.done ? 1 : b.prog - a.prog);
    L.forEach((r, i) => { r.place = i + 1; }); this.order = L;
  }
  _ai(r, dt) {
    const A = r.ai, T = this.track, I = r.in; I.a = 1; if (this.phase !== 'race') { I.s = 0; I.d = 0; return; }
    A.t -= dt; if (A.t <= 0) { A.t = rnd(1.2, 3.2); A.lat = rnd(-0.55, 0.55) * r.hw; A.wob = rnd(-0.12, 0.12) * (1 - this.skill);
      // sem item: mira num isopor à frente
      if (!r.item && r.rollT <= 0) for (const s of T.boxes) { let d = s - r.s; d -= Math.floor(d); if (d * T.length < 60) A.lat = (Math.floor(rnd(0, 5)) - 2) * r.hw * 0.4; } }
    const look = 9 + Math.max(0, r.v) * 0.42, q0 = T.at(r.s + look / T.length);
    let lat = clamp(A.lat + clamp(q0.curv * 90, -1, 1) * r.hw * 0.4, -r.hw * 0.75, r.hw * 0.75);
    for (const e of this.ents) if (e.type === 'jaca') { let d = e.s - r.s; d -= Math.round(d); d *= T.length; if (d > 0 && d < 24) { const el = T.project(e.x, e.z, e.idx).lat; if (Math.abs(el - r.lat) < 2.4) lat = el + (r.lat >= el ? 3.4 : -3.4); } }
    const q = T.at(r.s + look / T.length, lat), want = Math.atan2(q.x - r.x, q.z - r.z), err = wrap(r.h - want);
    I.s = clamp(err * 2.6 + (A.wob || 0), -1, 1); I.b = 0;
    if (!r.drift) { I.d = Math.abs(q0.curv) > 0.022 && Math.abs(err) > 0.2 && r.v > 18 && !r.off && Math.random() < dt * (3 + this.skill * 4) ? 1 : (I.d && r.hop ? 1 : 0); if (I.d) A.drift = rnd(0.9, 2.3); }
    else { A.drift -= dt; I.d = A.drift > 0 && err * r.drift > -0.22 ? 1 : 0; }
    // elástico em relação ao melhor humano
    let ref = null; for (const h of this.racers) if (h.pid && !h.done && (!ref || h.prog > ref.prog)) ref = h;
    const gap = ref ? (r.prog - ref.prog) * T.length : 0;
    r.mul = r.pid ? 0.95 : clamp(0.93 + this.skill * 0.07 + A.sk - clamp(gap, -120, 120) * 0.0009, 0.82, 1.08);
    if (r.nitro >= 1 && !r.done && !r.drift && !r.boostT && !r.off && Math.abs(q0.curv) < 0.012 && Math.random() < dt * 0.8) I.x++;
    if (r.item && !r.done) { A.use -= dt; if (A.use <= 0) {
      const id = r.item; let ok = true;
      if (id === 'coco') { ok = this.racers.some(o => { if (o === r) return false; const dx = o.x - r.x, dz = o.z - r.z, d = Math.hypot(dx, dz); return d < 45 && Math.abs(wrap(Math.atan2(dx, dz) - r.h)) < 0.12; }); }
      else if (id === 'pamonha') ok = this.racers.some(o => o !== r && Math.hypot(o.x - r.x, o.z - r.z) < 18);
      else if (id === 'cafe' || id === 'termica') ok = Math.abs(r.curv) < 0.02 && !r.boostT;
      else if (id === 'chinelo' || id === 'apagao') ok = r.place > 1;
      if (ok || A.use < -7) I.i++; } }
  }
}
