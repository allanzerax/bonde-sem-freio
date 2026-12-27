// Regras e física da Treta na Estrada, sem nada de tela. Cada boneco são 7 bolinhas ligadas por juntas:
// acordado, forças o mantêm em pé; desmaiado, sobra só o peso. Eixos: x = sentido da estrada, y = altura, z = lado.
export const PASSO = 1 / 120, VEL = 17, G = 15, META = 3;
export const TETO = 2.6, CAB = 1.95, BAU = { x0: -5.2, x1: 3.2, z: 1.6 }, CABINE = { x0: 3.35, x1: 5.2, z: 1.4 };
export const Q = 0, P = 1, C = 2, ME = 3, MD = 4, PE = 5, PD = 6; // quadril, peito, cabeça, mãos, pés
const RAIO = [.22, .24, .27, .1, .1, .1, .1], PESO = [2, 2, 1.2, .35, .35, .5, .5];
const OSSOS = [[Q, P, .38, 1], [P, C, .4, 1], [Q, C, .78, .25], [P, ME, .62, 1, 1], [P, MD, .62, 1, 1], [Q, PE, .62, 1, 1], [Q, PD, .62, 1, 1]]; // último: 1 = corda (só limita o máximo)
const clamp = (v, a, b) => v < a ? a : v > b ? b : v, hip = Math.hypot;

export class Jogo {
  constructor(quem, on = () => {}, rnd = Math.random) {
    this.on = on; this.rnd = rnd; this.t = 0; this.resto = 0; this.rodada = 0; this.fase = 'abre'; this.ate = 0; this.placa = null; this.campeao = null;
    this.cam = [0, 1].map(i => ({ i, x: 0, z: i ? 2.15 : -2.15, vx: 0, vz: 0, f: i * 2.4 }));
    this.b = quem.map((q, i) => ({ i, bot: !!q.bot, pts: 0, c: { x: 0, z: 0, agarra: 0 }, soco: 0, pulo: 0, vivo: false, p: [...Array(7)].map(() => ({ x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, ox: 0, oy: 0, oz: 0, chao: 0 })) })); this.comeca();
  }
  // ---------- rodada ----------
  comeca() {
    this.rodada++; this.fase = 'abre'; this.ate = this.t + 2.6; this.ini = this.ate; this.placa = null; this.proxPlaca = this.ate + 11; const n = this.b.length, giro = this.rnd() * n | 0;
    this.cam.forEach((c, i) => { c.x = 0; c.z = i ? 2.15 : -2.15; c.vx = c.vz = 0; });
    this.b.forEach((b, k) => { const s = (k + giro) % n, l = s % 2, fila = s >> 1, ne = Math.ceil((n - l) / 2), x = ne < 2 ? -.8 : -3.6 + fila * 5.6 / (ne - 1), c = this.cam[l]; this._poe(b, x, TETO, c.z); b.rumo = l ? Math.PI : 0; });
    this.on('rodada', { n: this.rodada });
  }
  _poe(b, x, y, z) { const A = [[0, .66], [0, 1.04], [0, 1.44], [.3, .75], [-.3, .75], [.13, .1], [-.13, .1]]; b.p.forEach((p, i) => { p.x = x + A[i][0]; p.y = y + A[i][1]; p.z = z; p.vx = p.vy = p.vz = 0; p.chao = 0; }); Object.assign(b, { vivo: true, fora: 0, dano: 0, apaga: 0, tonto: 0, kos: 0, firme: 1, rumo: 0, passo: 0, apoio: null, semChao: 0, golpe: null, mao: 0, pega: [null, null], canso: 0, solta: 0, cd: 0, lev: 0, ultimo: null, soco: 0, pulo: 0, tb: 0, plano: null }); }
  passo(dt) { this.resto += dt; let n = 0; while (this.resto >= PASSO && n++ < 14) { this.resto -= PASSO; this._um(PASSO); } if (n >= 14) this.resto = 0; }
  vivos() { return this.b.filter(b => b.vivo); }
  _um(dt) {
    this.t += dt; const luta = this.fase === 'luta';
    if (this.fase === 'abre' && this.t >= this.ate) { this.fase = 'luta'; this.on('luta', {}); }
    if (this.fase === 'ponto' && this.t >= this.ate) { if (this.campeao !== null) { this.fase = 'fim'; this.on('fim', { quem: this.campeao }); } else return this.comeca(); }
    // caminhões: balançam para os lados e se afastam mais com o tempo, para a rodada não empacar
    const T = this.t - this.ini, abre = this.fase === 'abre' ? 0 : clamp(T / 6, 0, 1), aperto = clamp((T - 35) / 30, 0, 1); for (const c of this.cam) { const s = c.i ? 1 : -1, ax = abre * 1.5 * Math.sin(T * .37 + c.i * 2.2) - abre * 1.5 * Math.sin(c.i * 2.2) * Math.exp(-T * .3), az = s * (2.15 + abre * (.32 * Math.sin(T * .53) + .12 * Math.sin(T * 1.9 + c.i) + aperto * .35)); const vx = clamp((ax - c.x) * 4, -2, 2), vz = clamp((az - c.z) * 4, -2, 2); c.vx = vx; c.vz = vz; c.x += vx * dt; c.z += vz * dt; }
    this._placas(dt); for (const b of this.b) { if (b.bot && b.vivo) this._pensa(b, dt); this._forcas(b, dt); }
    for (const b of this.b) for (const p of b.p) { p.ox = p.x; p.oy = p.y; p.oz = p.z; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; p.chao = 0; }
    for (let k = 0; k < 5; k++) { for (const b of this.b) { this._ossos(b); this._pegas(b); } if (k % 2 === 0) this._corpos(); for (const b of this.b) this._caixas(b); }
    for (const b of this.b) for (const p of b.p) { let vx = (p.x - p.ox) / dt, vy = (p.y - p.oy) / dt, vz = (p.z - p.oz) / dt; const v = hip(vx, vy, vz); if (v > 24) { const k = 24 / v; vx *= k; vy *= k; vz *= k; }
      if (p.chao) { const c = p.chao === 3 ? { vx: -VEL, vz: 0 } : this.cam[p.chao - 1], k = Math.exp(-(p.chao === 3 ? 5 : b.apaga > 0 || !b.vivo ? 5 : 3) * dt); vx = c.vx + (vx - c.vx) * k; vz = c.vz + (vz - c.vz) * k; } p.vx = vx; p.vy = vy; p.vz = vz; }
    for (const b of this.b) { if (b.vivo && b.p[Q].y < .75) this._cai(b); else if (!b.vivo) b.fora += dt; }
    if (luta) { const v = this.vivos(); if (v.length <= 1 && this.b.length > 1) { if (this.acaba === undefined) this.acaba = this.t + .7; if (this.t >= this.acaba || !v.length) { this.acaba = undefined; const g = v[0]; this.fase = 'ponto'; this.ate = this.t + 3.2; if (g) { g.pts++; if (g.pts >= META) this.campeao = g.i; } this.on('ponto', { quem: g ? g.i : null, fim: this.campeao !== null }); } } }
  }
  _cai(b) { b.vivo = false; b.fora = 0; b.pega = [null, null]; const o = b.ultimo && this.t - b.ultimo.t < 6 ? b.ultimo.i : null; if (this.fase === 'luta') this.on('caiu', { quem: b.i, por: o }); }
  // ---------- forças ----------
  _chao(x, z, y, raio = .1) { let m = null; for (const c of this.cam) for (const [B, h] of [[BAU, TETO], [CABINE, CAB]]) if (x > c.x + B.x0 - raio && x < c.x + B.x1 + raio && Math.abs(z - c.z) < B.z + raio && h <= y + .05 && (!m || h > m.h)) m = { h, c, B }; return m; }
  _forcas(b, dt) {
    const p = b.p, q = p[Q], pe = p[P], ca = p[C]; b.apaga = Math.max(0, b.apaga - dt); b.tonto = Math.max(0, b.tonto - dt); b.dano = Math.max(0, b.dano - 4 * dt); b.semChao = Math.max(0, b.semChao - dt); b.cd = Math.max(0, b.cd - dt); b.canso = Math.max(0, b.canso - dt); if (b.preso > 0) b.preso -= dt;
    const alvo = !b.vivo || b.apaga > 0 ? 0 : b.tonto > 0 ? .3 : 1; b.firme += (alvo - b.firme) * (1 - Math.exp(-(alvo > b.firme ? 3.2 : 26) * dt)); const f = b.firme, erg = b.erguido ? .3 : 1; b.erguido = false;
    for (const x of p) x.vy -= G * erg * dt; if (f < .02) { this._larga(b, false); b.golpe = null; b.soco = b.pulo = 0; b.apoio = null; return; }
    const luta = this.fase === 'luta' || this.fase === 'ponto', c = b.c; let mx = luta ? c.x : 0, mz = luta ? c.z : 0; const mm = hip(mx, mz); if (mm > 1) { mx /= mm; mz /= mm; } const ch = this._chao(q.x, q.z, q.y - .1), alt = ch ? q.y - ch.h : 9, ap = ch && alt < .86 && b.semChao <= 0 ? ch : null; b.apoio = ap; const base = ap ? ap.c : b.base || this.cam[0]; if (ap) { b.base = ap.c; b.tar = this.t; }
    const seg = b.pega.some(g => g && g.b), pen = b.pega.some(g => g && g.c), vel = (seg ? 2.9 : 4.1) * (b.tonto > 0 ? .4 : 1), wx = base.vx + mx * vel, wz = base.vz + mz * vel, K = (ap ? 13 : 3.2) * f;
    // direção do corpo
    if (mm > .15) { const a = Math.atan2(mx, mz), d = Math.atan2(Math.sin(a - b.rumo), Math.cos(a - b.rumo)); b.rumo += d * (1 - Math.exp(-(seg ? 6 : 12) * f * dt)); } const fx = Math.sin(b.rumo), fz = Math.cos(b.rumo), lx = fz, lz = -fx; // l = lado esquerdo do boneco
    if (pen && !ap) { for (const x of [q, pe, ca]) { x.vx += (mx * 5 - (x.vx - base.vx) * 1.5) * dt; x.vz += (mz * 5 - (x.vz - base.vz) * 1.5) * dt; x.vy += G * .35 * dt; } } else for (const [x, k] of [[q, 1], [pe, 1], [ca, .7], [p[PE], .4], [p[PD], .4]]) { const e = 1 - Math.exp(-K * k * dt); if (ap || mm > .1) { x.vx += (wx - x.vx) * e; x.vz += (wz - x.vz) * e; } }
    const sup = ap ? 1 : 0, freq = b.passo; if (sup) { q.vy += (G * erg + (.64 - alt) * 300 * f - q.vy * 20 * f) * dt; }
    // peito e cabeça procuram ficar em cima do quadril, com folga: é daí que vem o molejo
    const vq = hip(q.vx - base.vx, q.vz - base.vz), inc = clamp(vq * .03, 0, .14), bal = Math.sin(this.t * 3.1 + b.i) * .025; const mola = (x, tx, ty, tz, k, d, g = 1) => { const F = f * f; x.vx += ((tx - x.x) * k - (x.vx - q.vx) * d) * F * dt; x.vy += ((ty - x.y) * k - (x.vy - q.vy) * d + G * erg * g) * F * dt; x.vz += ((tz - x.z) * k - (x.vz - q.vz) * d) * F * dt; };
    mola(pe, q.x + mx * inc + lx * bal, q.y + .38, q.z + mz * inc + lz * bal, sup ? 230 : 90, 13, sup); mola(ca, pe.x + mx * inc * .4, pe.y + .4, pe.z + mz * inc * .4, sup ? 105 : 50, 6.5, sup);
    // pés
    b.passo += (vq * 3.6 + .01) * dt * (sup ? 1 : 0); const anda = clamp(vq / 1.5, 0, 1); [[PE, 1, 0], [PD, -1, Math.PI]].forEach(([k, s, o]) => { const a = freq + o, F = Math.sin(a) * .24 * anda, h = Math.max(0, Math.cos(a)) * .17 * anda, ty = ap ? ap.h + .1 + h : q.y - .5; mola(p[k], q.x + lx * s * .14 + (mm > .1 ? mx : fx) * F, ty, q.z + lz * s * .14 + (mm > .1 ? mz : fz) * F, 420, 26); });
    // pulo: do chão, ou para subir quando está pendurado
    if (b.pulo > 0) { b.pulo -= dt; if ((ap || this.t - (b.tar || -9) < .1 && b.semChao <= 0) && luta) { for (const x of p) x.vy = Math.max(x.vy, 0) * .2 + (seg ? 4.3 : 5.7); b.semChao = .24; b.pulo = 0; b.tar = -9; this.on('pulo', { quem: b.i }); } else if (pen && b.canso <= 0) { const g = b.pega.find(x => x && x.c), dx = g.c.x + clamp(q.x - g.c.x, -4, 2.4) - q.x, dz = g.c.z - q.z, d = hip(dx, dz) || 1; this._larga(b, false); for (const x of p) { x.vy = 6.6; x.vx = g.c.vx + dx / d * 1.7; x.vz = g.c.vz + dz / d * 1.7; } b.semChao = .15; b.pulo = 0; b.cd = .5; this.on('sobe', { quem: b.i }); } }
    // soco: arma, estica, volta
    if (b.soco > 0) { b.soco -= dt; if (!b.golpe && b.cd <= 0 && !seg && !pen && luta && b.tonto <= 0) { b.mao ^= 1; b.golpe = { t: 0, m: b.mao, foi: false }; b.soco = 0; this._mira(b); this.on('gesto', { quem: b.i }); } }
    const g = b.golpe; if (g) { g.t += dt; if (g.t > .3) { b.golpe = null; b.cd = .08; } }
    const quer = luta && c.agarra && b.tonto <= 0 && b.cd <= 0; if (!quer && (seg || pen)) this._larga(b, true); if (quer && !b.pega[0] && !b.pega[1] || quer && (b.pega[0] ? !b.pega[1] : true)) this._agarra(b);
    const bd = quer && !ap && !seg && !pen && b.canso <= 0 && b.semChao <= 0 && q.vy < 1.5 ? this._borda(b) : null; if (bd) { const dx = bd.x - pe.x, dz = bd.z - pe.z, d = hip(dx, dz) || 1; for (const x of p) { x.vx += (dx / d * 20 - (x.vx - base.vx) * 5) * dt; x.vz += (dz / d * 20 - (x.vz - base.vz) * 5) * dt; } if (d > .15) b.rumo = Math.atan2(dx, dz); }
    const carga = b.pega.find(x => x && x.b), mole = carga && (carga.b.apaga > 0 || carga.b.firme < .35); b.lev += ((mole ? 1 : 0) - b.lev) * (1 - Math.exp(-5 * dt)); if (mole) carga.b.erguido = true;
    for (const [k, s] of [[ME, 1], [MD, -1]]) { const x = p[k], pg = b.pega[k - ME]; if (pg && pg.c) continue; let tx, ty, tz, kk = 120, d = 9; if (g && g.m === k - ME) { const a = g.t < .07 ? -.22 : g.t < .19 ? .95 : .3; tx = pe.x + fx * a + lx * s * .12; ty = pe.y + (g.t < .07 ? .02 : .12); tz = pe.z + fz * a + lz * s * .12; kk = g.t < .19 ? 2300 : 300; d = g.t < .19 ? 38 : 18; } else if (bd) { tx = bd.x + lx * s * .16; ty = bd.y; tz = bd.z + lz * s * .16; kk = 900; d = 30; } else if (quer || pg) { const L = b.lev; tx = pe.x + fx * (.56 - .4 * L) + lx * s * .17; ty = pe.y + .02 + .72 * L; tz = pe.z + fz * (.56 - .4 * L) + lz * s * .17; kk = 520; d = 24; } else { const an = Math.sin(freq + (s > 0 ? Math.PI : 0)) * .2 * anda, ar = sup ? 0 : .3; tx = pe.x + lx * s * (.34 + ar * .5) + fx * (.12 + an); ty = pe.y - .26 + ar * 1.2; tz = pe.z + lz * s * (.34 + ar * .5) + fz * (.12 + an); } mola(x, tx, ty, tz, kk, d); }
    if (g && !g.foi && g.t > .07 && g.t < .2) this._acerta(b, g, fx, fz);
  }
  _mira(b) { let best = 1.75, r = null; const p = b.p[P]; for (const o of this.b) if (o !== b && o.vivo) { const dx = o.p[P].x - p.x, dz = o.p[P].z - p.z, d = hip(dx, dz), a = Math.atan2(dx, dz), df = Math.abs(Math.atan2(Math.sin(a - b.rumo), Math.cos(a - b.rumo))); if (d < best && df < 1.15 && Math.abs(o.p[P].y - p.y) < .9) { best = d; r = a; } } if (r !== null) b.rumo = r; } // vira de leve para quem está na frente
  _acerta(b, g, fx, fz) {
    const m = b.p[ME + g.m]; for (const o of this.b) { if (o === b || !o.vivo) continue; for (const k of [C, P, Q]) { const x = o.p[k]; if (hip(x.x - m.x, x.y - m.y, x.z - m.z) > RAIO[k] + .2) continue; g.foi = true; const cab = k === C, forca = cab ? 1.15 : 1;
      for (let i = 0; i < 7; i++) { const w = i === k ? 1.5 : i < 3 ? 1 : .5; o.p[i].vx += fx * 4.1 * forca * w; o.p[i].vz += fz * 4.1 * forca * w; o.p[i].vy += 1.3 * w; } o.tonto = Math.max(o.tonto, .34); o.dano += (cab ? 27 : 20) * (.85 + this.rnd() * .3); o.ultimo = { i: b.i, t: this.t }; this._larga(o, false); const ko = o.apaga <= 0 && o.dano >= 100; if (ko) this._apaga(o, 2.3 + Math.min(1.5, o.kos * .4)); this.on('soco', { de: b.i, quem: o.i, ko, cab, x: m.x, y: m.y, z: m.z }); return; } } }
  _apaga(o, s) { o.apaga = Math.max(o.apaga, s); o.kos++; o.dano = 45; this._larga(o, false); }
  // ---------- agarrar ----------
  // ponto da beirada mais perto de quem está caindo
  _borda(b) { const p = b.p[P]; let best = 1.55, r = null; for (const c of this.cam) for (const [B, h] of [[BAU, TETO], [CABINE, CAB]]) { if (p.y > h + .75 || p.y < h - 1.1) continue; const x = clamp(p.x, c.x + B.x0, c.x + B.x1), z = clamp(p.z, c.z - B.z, c.z + B.z), d = hip(x - p.x, h - p.y, z - p.z); if (d < best) { best = d; r = { x, y: h - .08, z }; } } return r; }
  _agarra(b) {
    for (const s of [0, 1]) { if (b.pega[s]) continue; const m = b.p[ME + s], out = b.pega[1 - s]; let best = .24, r = null;
      for (const o of this.b) if (o !== b && o.vivo && !(o.preso > 0) && !(out && (out.c || out.b !== o))) for (let k = 0; k < 7; k++) { const x = o.p[k], d = hip(x.x - m.x, x.y - m.y, x.z - m.z) - RAIO[k]; if (d < best) { best = d; r = { b: o, k, d: RAIO[k] + .08, t: this.t }; } }
      if (!r && !(out && out.b) && !b.apoio && b.canso <= 0) for (const c of this.cam) for (const [B, h] of [[BAU, TETO], [CABINE, CAB]]) { const x = clamp(m.x, c.x + B.x0, c.x + B.x1), z = clamp(m.z, c.z - B.z, c.z + B.z), y = clamp(m.y, h - .75, h), d = hip(x - m.x, y - m.y, z - m.z); if (d < .34 && b.p[P].y < h + .6) r = { c, x: x - c.x, y: Math.max(y, h - .12), z: z - c.z, t: this.t }; }
      if (r) { b.pega[s] = r; if (r.b) { if (!out) { r.b.solta = 0; this.on('agarrou', { quem: b.i, em: r.b.i }); } } else if (!out) this.on('pendurou', { quem: b.i }); } }
  }
  _larga(b, joga) { const g = b.pega.find(x => x && x.b), pen = b.pega.find(x => x && x.c); if (!g && !pen) return; b.pega = [null, null]; if (pen) { b.cd = Math.max(b.cd, .15); return; } b.cd = Math.max(b.cd, .3); const o = g.b; o.preso = .5; if (!joga) return; const fx = Math.sin(b.rumo), fz = Math.cos(b.rumo), F = 2.4 + 4.4 * b.lev, up = .8 + 2.6 * b.lev; for (const x of o.p) { x.vx += fx * F; x.vz += fz * F; x.vy += up; } o.ultimo = { i: b.i, t: this.t }; o.tonto = Math.max(o.tonto, .3); if (b.lev > .5) this.on('jogou', { quem: b.i, em: o.i }); b.lev = 0; }
  _pegas(b) {
    for (const s of [0, 1]) { const g = b.pega[s]; if (!g) continue; const m = b.p[ME + s];
      if (g.c) { if (this.t - g.t > 4.5) { this._larga(b, false); b.canso = 1.2; return; } m.x = g.c.x + g.x; m.y = g.y; m.z = g.c.z + g.z; continue; }
      const o = g.b, x = o.p[g.k]; if (!o.vivo || this.t - g.t > (o.apaga > 0 ? 5 : 2.6)) { this._larga(b, false); return; } o.ultimo = { i: b.i, t: this.t }; const dx = x.x - m.x, dy = x.y - m.y, dz = x.z - m.z, d = hip(dx, dy, dz) || 1e-5; if (d > 1.5) { this._larga(b, false); return; } if (d <= g.d) continue; const wa = 1 / (PESO[ME] + 1.6), wb = 1 / (PESO[g.k] * (o.erguido ? .4 : 1)), k = (d - g.d) / d / (wa + wb); m.x += dx * k * wa; m.y += dy * k * wa; m.z += dz * k * wa; x.x -= dx * k * wb; x.y -= dy * k * wb; x.z -= dz * k * wb; } }
  // ---------- juntas e colisões ----------
  _ossos(b) { for (const [i, j, L, r, corda] of OSSOS) { const a = b.p[i], c = b.p[j], dx = c.x - a.x, dy = c.y - a.y, dz = c.z - a.z, d = hip(dx, dy, dz) || 1e-5; if (corda && d < L) continue; const wa = 1 / PESO[i], wc = 1 / PESO[j], k = (d - L) / d * r / (wa + wc); a.x += dx * k * wa; a.y += dy * k * wa; a.z += dz * k * wa; c.x -= dx * k * wc; c.y -= dy * k * wc; c.z -= dz * k * wc; } }
  _corpos() { const B = this.b; for (let i = 0; i < B.length; i++) for (let j = i + 1; j < B.length; j++) { const a = B[i], c = B[j]; if (Math.abs(a.p[P].x - c.p[P].x) > 2 || Math.abs(a.p[P].z - c.p[P].z) > 2) continue; const lig = a.pega.some(g => g && g.b === c) || c.pega.some(g => g && g.b === a); for (let u = 0; u < 3; u++) for (let v = 0; v < 3; v++) { const x = a.p[u], y = c.p[v], R = (RAIO[u] + RAIO[v]) * (lig ? .8 : 1), dx = y.x - x.x, dy = y.y - x.y, dz = y.z - x.z, d = hip(dx, dy, dz) || 1e-5; if (d >= R) continue; const k = (R - d) / d * .4; x.x -= dx * k; x.y -= dy * k; x.z -= dz * k; y.x += dx * k; y.y += dy * k; y.z += dz * k; } } }
  _caixas(b) { b.p.forEach((p, i) => { const r = RAIO[i]; if (p.y < r) { p.y = r; p.chao = 3; } for (const c of this.cam) for (const [B, h] of [[BAU, TETO], [CABINE, CAB]]) { const x0 = c.x + B.x0, x1 = c.x + B.x1, z0 = c.z - B.z, z1 = c.z + B.z; if (p.y > h + r || p.x < x0 - r || p.x > x1 + r || p.z < z0 - r || p.z > z1 + r) continue; const nx = clamp(p.x, x0, x1), ny = Math.min(p.y, h), nz = clamp(p.z, z0, z1), dx = p.x - nx, dy = p.y - ny, dz = p.z - nz, d = hip(dx, dy, dz);
    if (d > 1e-6) { if (d < r) { const k = (r - d) / d; p.x += dx * k; p.y += dy * k; p.z += dz * k; if (dy / d > .6) p.chao = c.i + 1; } } else { const m = [[h - p.y, 1], [p.x - x0, 2], [x1 - p.x, 3], [p.z - z0, 4], [z1 - p.z, 5]].sort((a, b) => a[0] - b[0])[0]; if (m[1] === 1) { p.y = h + r; p.chao = c.i + 1; } else if (m[1] === 2) p.x = x0 - r; else if (m[1] === 3) p.x = x1 + r; else if (m[1] === 4) p.z = z0 - r; else p.z = z1 + r; } } }); }
  // ---------- placas da estrada: varrem quem estiver em pé em um dos caminhões ----------
  _placas(dt) { const s = this.placa; if (!s) { if (this.fase === 'luta' && this.t > this.proxPlaca) { const n = [0, 0]; for (const b of this.vivos()) n[b.p[Q].z > 0 ? 1 : 0]++; const l = n[0] === n[1] ? this.rnd() * 2 | 0 : this.rnd() < .7 ? (n[1] > n[0] ? 1 : 0) : (n[1] > n[0] ? 0 : 1); this.placa = { l, x: VEL * 4.2, foi: {} }; this.on('placa', { l, em: 4.2 }); } return; }
    const x0 = s.x; s.x -= VEL * dt; const cz = this.cam[s.l].z; for (const b of this.b) if (b.vivo && !s.foi[b.i]) for (const k of [C, P, Q]) { const p = b.p[k]; if (p.x <= x0 + .2 && p.x >= s.x - .2 && Math.abs(p.z - cz) < 1.95 && p.y > TETO + .72 && p.y < TETO + 2) { s.foi[b.i] = 1; this._larga(b, false); for (const q of b.p) { q.vx = -8.5; q.vy = 3.2; } this._apaga(b, 1.5); this.on('placada', { quem: b.i, x: p.x, y: p.y, z: p.z }); break; } }
    if (s.x < -45) { this.placa = null; const T = this.t - this.ini; this.proxPlaca = this.t + (T > 40 ? 1.5 : 6 + this.rnd() * 5); } }
  // ---------- computador ----------
  _pensa(b, dt) {
    const c = b.c, q = b.p[Q]; if (this.fase !== 'luta') { c.x = c.z = 0; c.agarra = 0; return; } b.tb -= dt; const ch = b.apoio, pend = b.pega.some(g => g && g.c); if (!ch && b.apaga <= 0 && !pend && b.semChao <= 0 && q.y < TETO + .5) { c.agarra = 1; const cm = Math.abs(q.z - this.cam[0].z) < Math.abs(q.z - this.cam[1].z) ? this.cam[0] : this.cam[1]; c.x = clamp(cm.x - 1 - q.x, -1, 1); c.z = clamp(cm.z - q.z, -1, 1); return; } if (pend) { if (b.tb <= 0) { b.pulo = .15; b.tb = .5; } return; }
    if (!(b.pens > this.t)) { b.pens = this.t + 1.4 + this.rnd() * 1.4; b.vai = this.rnd() < .4 ? 1 : 0; } // decide de tempos em tempos se atravessa
    let o = null, best = 99; for (const x of this.b) if (x !== b && x.vivo) { const d = hip(x.p[Q].x - q.x, x.p[Q].z - q.z) + (x.apaga > 0 ? -.6 : 0) + (b.plano === x.i ? -1.2 : 0); if (d < best) { best = d; o = x; } } if (!o || !ch) return; b.plano = o.i; const cam = ch.c, out = this.cam[1 - cam.i], ox = o.p[Q].x, oz = o.p[Q].z, dx = ox - q.x, dz = oz - q.z, d = hip(dx, dz) || 1, meu = Math.abs(oz - cam.z) < 1.9; let mx = dx / d, mz = dz / d; const carrega = b.pega.find(g => g && g.b), s = this.placa, foge = s && s.l === cam.i && s.x < 32 && s.x > -6, sLat = Math.sign(out.z - cam.z);
    if (carrega) { const lado = Math.abs(q.z - cam.z) > .05 ? Math.sign(q.z - cam.z) : -sLat; mx = 0; mz = lado; c.agarra = Math.abs(q.z - cam.z) > 1.05 && this.t - carrega.t > .5 ? 0 : 1; }
    else { c.agarra = 0; if (foge || !meu && b.vai > 0 && (!s || s.l === cam.i || s.x < -6)) { const vao = Math.abs(q.z - cam.z) * Math.sign((q.z - cam.z) * sLat || 1); mz = sLat; mx = clamp(cam.x - 1 - q.x, -.3, .3); if ((q.z - cam.z) * sLat > 1.15) { b.pulo = .1; } } else if (!meu) { mx = clamp(cam.x - 1 - q.x, -1, 1); mz = clamp(cam.z - q.z, -1, 1); }
      else { if (d < .95) { mx *= .1; mz *= .1; } if (b.tb <= 0 && d < 1.05) { b.tb = .5 + this.rnd() * .9; if (o.apaga > 0 && this.rnd() < .8) c.agarra = 1; else if (this.rnd() < .85) b.soco = .1; } if (o.apaga > 0 && d < .95) { c.agarra = 1; b.rumo = Math.atan2(dx, dz); }
        const m = .55; if (q.z + mz * .3 > cam.z + BAU.z - m && mz > 0 || q.z + mz * .3 < cam.z - BAU.z + m && mz < 0) mz *= .1; if (q.x > cam.x + BAU.x1 - m && mx > 0 && ch.h === TETO || q.x < cam.x + BAU.x0 + m && mx < 0) mx *= .1; } }
    if (ch.h === CAB) { mx = -1; mz = clamp(cam.z - q.z, -.3, .3); if (q.x < cam.x + CABINE.x0 + .5) b.pulo = .1; } c.x = mx; c.z = mz;
  }
}
