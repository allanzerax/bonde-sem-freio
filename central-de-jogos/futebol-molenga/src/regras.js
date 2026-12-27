// Regras do Futebol Molenga. O corpo dos bonecos vem da Treta na Estrada; aqui entram campo, bola, times e robôs.
// Eixos: x = comprimento (time 0 ataca para +x), y = altura, z = largura.
import { Jogo as Briga, PASSO, Q, P, C, ME, MD, PE, PD } from '../../treta-na-estrada/src/regras.js';
export { Q, P, C, PE, PD };
export const CAMPO = { x: 10.5, z: 6.4 }, GOL = { z: 2.3, y: 2.35, f: 1.7 }, RB = .52, TEMPO = 150;
const RAIO = [.22, .24, .27, .1, .1, .1, .1], clamp = (v, a, b) => v < a ? a : v > b ? b : v, hip = Math.hypot, GB = 11;
export class Jogo extends Briga {
  constructor(quem, on = () => {}, rnd = Math.random) { const g = []; let pronto = false; super(quem, (e, d) => { if (pronto) on(e, d); else g.push([e, d]); }, rnd); this.b.forEach((b, i) => { b.time = quem[i].time; b.gols = 0; }); this.on = on; pronto = true; this.gols = [0, 0]; this.relogio = TEMPO; this.ouro = false; this.vence = null; this.comeca(); }
  // ---------- saída de bola ----------
  comeca() {
    if (!this.gols) return; this.fase = 'abre'; this.ate = this.t + 2.6; this.cam = [{ i: 0, x: 0, z: 0, vx: 0, vz: 0 }]; this.bola = { x: 0, y: RB + .9, z: 0, vx: 0, vy: 0, vz: 0, ox: 0, oy: 0, oz: 0, de: null, antes: null, gx: 0, gz: 0 };
    const V = [[[4.2, 0]], [[3, 0], [7.8, 0]], [[3, -1.8], [3, 1.8], [8, 0]], [[2.8, -1.5], [2.8, 1.5], [5.6, 0], [8.4, 0]], [[2.8, -2], [2.8, 2], [5.4, -1.7], [5.4, 1.7], [8.5, 0]]]; for (const t of [0, 1]) { const T = this.b.filter(b => b.time === t).sort((a, b) => a.bot - b.bot); T.forEach((b, k) => { const p = (V[T.length - 1] || V[4])[k % 5], s = t ? 1 : -1; this._poe(b, p[0] * s, 0, p[1]); b.rumo = -s * Math.PI / 2; b.gol = T.length > 1 && k === T.length - 1 && b.bot; b.chute = null; b.erro = 0; }); } this.on('saida', { ouro: this.ouro });
  }
  vivos() { return this.b; }
  _um(dt) {
    this.t += dt; if (this.fase === 'abre' && this.t >= this.ate) { this.fase = 'luta'; this.on('apito', {}); }
    if (this.fase === 'ponto' && this.t >= this.ate) { if (this.vence !== null) { this.fase = 'fim'; this.on('fim', { time: this.vence }); } else return this.comeca(); }
    if (this.fase === 'luta' && !this.ouro) { const a = Math.ceil(this.relogio); this.relogio = Math.max(0, this.relogio - dt); const n = Math.ceil(this.relogio); if (n !== a && n <= 10 && n > 0) this.on('conta', { n }); if (this.relogio <= 0) { if (this.gols[0] === this.gols[1]) { this.ouro = true; this.on('ouro', {}); } else { this.vence = this.gols[0] > this.gols[1] ? 0 : 1; this.ult = this.vence; this.fase = 'ponto'; this.ate = this.t + 2.4; this.on('tempo', { time: this.vence }); } } }
    for (const b of this.b) { if (b.bot) this._pensa(b, dt); this._chuta(b, dt); this._forcas(b, dt); this._perna(b, dt); }
    for (const b of this.b) for (const p of b.p) { p.ox = p.x; p.oy = p.y; p.oz = p.z; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; p.chao = 0; }
    for (let k = 0; k < 5; k++) { for (const b of this.b) { this._ossos(b); this._pegas(b); } if (k % 2 === 0) this._corpos(); for (const b of this.b) this._caixas(b); }
    for (const b of this.b) for (const p of b.p) { let vx = (p.x - p.ox) / dt, vy = (p.y - p.oy) / dt, vz = (p.z - p.oz) / dt; const v = hip(vx, vy, vz); if (v > 24) { const k = 24 / v; vx *= k; vy *= k; vz *= k; } if (p.chao) { const k = Math.exp(-(b.apaga > 0 ? 5 : 3) * dt); vx *= k; vz *= k; } p.vx = vx; p.vy = vy; p.vz = vz; }
    this._bola(dt);
  }
  // ---------- campo ----------
  _chao(x, z, y) { return y > -.6 ? { h: 0, c: this.cam[0], B: null } : null; }
  _borda() { return null; }
  _placas() {}
  _caixas(b) { b.p.forEach((p, i) => { const r = RAIO[i]; if (p.y < r) { p.y = r; p.chao = 1; } const s = p.x > 0 ? 1 : -1; if (Math.abs(p.x) > CAMPO.x - r) { if (Math.abs(p.z) < GOL.z && p.y < GOL.y) { if (Math.abs(p.x) > CAMPO.x) p.z = clamp(p.z, -GOL.z + r, GOL.z - r); if (Math.abs(p.x) > CAMPO.x + GOL.f - r) p.x = s * (CAMPO.x + GOL.f - r); } else if (Math.abs(p.x) > CAMPO.x + .3) { p.z = clamp(p.z, -GOL.z + r, GOL.z - r); p.y = Math.min(p.y, GOL.y - .01); } else p.x = s * (CAMPO.x - r); } p.z = clamp(p.z, -CAMPO.z + r, CAMPO.z - r); }); }
  // só briga com o outro time
  _rivais(b, f) { const t = this.b; this.b = t.filter(o => o === b || o.time !== b.time); try { return f(); } finally { this.b = t; } }
  _mira(b) { this._rivais(b, () => super._mira(b)); }
  _acerta(b, g, x, z) { this._rivais(b, () => super._acerta(b, g, x, z)); }
  _agarra(b) { const c = b.canso; b.canso = 1; this._rivais(b, () => super._agarra(b)); b.canso = c; } // canso=1: aqui não há beirada para se pendurar
  // ---------- chute: o mesmo botão do soco, quando a bola está perto ----------
  _chuta(b, dt) {
    if (b.chute) { b.chute.t += dt; if (b.chute.t > .3) b.chute = null; } if (!(b.soco > 0) || this.fase !== 'luta' || b.apaga > 0 || b.tonto > 0 || b.firme < .5 || b.chute || b.pega.some(g => g)) return;
    const o = this.bola, q = b.p[Q], dx = o.x - q.x, dz = o.z - q.z, d = hip(dx, dz); if (d > RB + .82 || o.y > 2.3) return; const m = hip(b.c.x, b.c.z); let ax = m > .2 ? b.c.x / m : Math.sin(b.rumo), az = m > .2 ? b.c.z / m : Math.cos(b.rumo);
    const gx = (b.time ? -1 : 1) * CAMPO.x - o.x, gz = clamp(o.z, -1.2, 1.2) - o.z, gd = hip(gx, gz) || 1, al = ax * gx / gd + az * gz / gd; if (al > .75) { ax = ax * .45 + gx / gd * .55; az = az * .45 + gz / gd * .55; const n = hip(ax, az) || 1; ax /= n; az /= n; } // ajuda de leve quem já mira no gol
    const e = b.erro || 0, c = Math.cos(e), s = Math.sin(e), fx = ax * c - az * s, fz = ax * s + az * c, alto = o.y > 1.05, vai = clamp(q.vx * fx + q.vz * fz, 0, 4), F = (alto ? 12.6 : 10.4) + vai * .75; o.vx = fx * F; o.vz = fz * F; o.vy = alto ? 1.2 : 3.1; b.soco = 0; b.cd = .3; b.chute = { t: 0, fx, fz }; b.rumo = Math.atan2(fx, fz); this._toca(b, true); this.on('chute', { quem: b.i, f: F / 15, x: o.x, y: o.y, z: o.z });
  }
  _perna(b, dt) { const c = b.chute; if (!c || b.firme < .5) return; const p = b.p[PD]; if (c.t < .15) { p.vx += (c.fx * 9 - p.vx) * .5; p.vz += (c.fz * 9 - p.vz) * .5; p.vy += (3.4 - p.vy) * .4; } }
  _toca(b, chute) { const o = this.bola; if (o.de !== b.i) { o.antes = o.de; o.de = b.i; } o.t = this.t; if (chute) o.ch = this.t; }
  // ---------- bola ----------
  _bola(dt) {
    const o = this.bola; if (this.fase === 'abre') { o.y = RB + .5 + Math.max(0, this.ate - this.t - .3) * 1.1; o.vx = o.vy = o.vz = 0; return; }
    o.vy -= GB * dt; o.x += o.vx * dt; o.y += o.vy * dt; o.z += o.vz * dt; const s = o.x > 0 ? 1 : -1, bate = v => { if (v > 2.2) this.on('quica', { f: clamp(v / 12, 0, 1), x: o.x, y: o.y, z: o.z }); };
    if (o.y < RB) { o.y = RB; if (o.vy < 0) { bate(-o.vy); o.vy = o.vy < -1.2 ? -o.vy * .62 : 0; } const k = Math.exp(-.75 * dt); o.vx *= k; o.vz *= k; }
    if (Math.abs(o.z) > CAMPO.z - RB) { bate(Math.abs(o.vz)); o.z = Math.sign(o.z) * (CAMPO.z - RB); o.vz = -Math.sign(o.z) * Math.max(1.2, Math.abs(o.vz) * .72); }
    const ax = Math.abs(o.x), dentro = Math.abs(o.z) < GOL.z && o.y < GOL.y; if (o.x * s > CAMPO.x - RB) {
      if (ax > CAMPO.x + .05 || dentro) { // passando pela boca ou já na rede; traves e travessão devolvem
        if (ax < CAMPO.x + RB) for (const [pz, py] of [[GOL.z, null], [-GOL.z, null], [null, GOL.y]]) { const dx = o.x - s * CAMPO.x, d2 = pz !== null ? o.z - pz : o.y - py, d = hip(dx, d2); if (d < RB + .07 && d > 1e-4) { const nx = dx / d, n2 = d2 / d, v = o.vx * nx + (pz !== null ? o.vz : o.vy) * n2; o.x += nx * (RB + .07 - d); if (pz !== null) o.z += n2 * (RB + .07 - d); else o.y += n2 * (RB + .07 - d); if (v < 0) { o.vx -= 1.7 * v * nx; if (pz !== null) o.vz -= 1.7 * v * n2; else o.vy -= 1.7 * v * n2; if (v < -3) this.on('trave', { x: o.x, y: o.y, z: o.z }); } } }
        if (ax > CAMPO.x + RB * .7) { if (Math.abs(o.z) > GOL.z - RB) { o.z = Math.sign(o.z) * (GOL.z - RB); o.vz *= -.2; } if (o.y > GOL.y - RB) { o.y = GOL.y - RB; o.vy = Math.min(0, o.vy); } if (ax > CAMPO.x + GOL.f - RB) { o.x = s * (CAMPO.x + GOL.f - RB); o.vx *= -.12; o.vz *= .5; } }
        if (ax > CAMPO.x + RB * .55 && this.fase === 'luta') this._gol(s > 0 ? 0 : 1);
      } else { bate(Math.abs(o.vx)); o.x = s * (CAMPO.x - RB); o.vx = -s * Math.max(1.2, Math.abs(o.vx) * .72); } }
    for (const b of this.b) for (let k = 0; k < 7; k++) { if (k === ME || k === MD) continue; const p = b.p[k], dx = o.x - p.x, dy = o.y - p.y, dz = o.z - p.z, d = hip(dx, dy, dz) || 1e-5, R = RB + RAIO[k] + .02; if (d >= R) continue; const nx = dx / d, ny = dy / d, nz = dz / d, v = (o.vx - p.vx) * nx + (o.vy - p.vy) * ny + (o.vz - p.vz) * nz; o.x += nx * (R - d); o.y = Math.max(RB, o.y + ny * (R - d)); o.z += nz * (R - d); if (v >= 0) continue; const meu = o.de === b.i && this.t - (o.ch || -9) < .35;
      if (!meu && !(this.b[o.de] && this.b[o.de].time === b.time) && v < -8.6 && b.apaga <= 0 && k < 3) { for (const x of b.p) { x.vx += o.vx * .42; x.vz += o.vz * .42; x.vy += 2.2; } this._larga(b, false); this._apaga(b, 1.1); b.dano = 20; this.on('bolada', { quem: b.i, de: o.de, x: o.x, y: o.y, z: o.z }); } // chute forte derruba
      const j = -v * (k === C ? 1.55 : 1.3); o.vx += nx * j; o.vy += ny * j * .8; o.vz += nz * j; if (b.firme > .3) this._toca(b, false); if (k < 3) { p.vx -= nx * j * .12; p.vz -= nz * j * .12; } if (-v > 3) this.on('quica', { f: clamp(-v / 12, 0, 1), x: o.x, y: o.y, z: o.z }); }
    const v = hip(o.vx, o.vy, o.vz); if (v > 17) { const k = 17 / v; o.vx *= k; o.vy *= k; o.vz *= k; } o.gx += o.vz / RB * dt; o.gz -= o.vx / RB * dt;
    // bola presa em um bolo de gente: sobe sozinha
    if (this.fase === 'luta') { o.par = v < 1 ? (o.par || 0) + dt : 0; if (o.par > 5) { o.par = 0; o.vy = 7; o.vx = -Math.sign(o.x) * 2.5; o.vz = -Math.sign(o.z) * 2; this.on('solta', {}); } }
  }
  _gol(t) { this.gols[t]++; this.ult = t; const a = this.b[this.bola.de], c = a && a.time !== t ? this.b[this.bola.antes] : null, contra = !!a && a.time !== t && !(c && c.time === t && this.t - this.bola.t < 1.2), autor = contra || !a ? null : a.time === t ? a.i : c.i; if (autor !== null) this.b[autor].gols++; this.fase = 'ponto'; this.ate = this.t + 3.4; if (this.ouro) this.vence = t; this.on('gol', { time: t, quem: autor, contra: contra ? a.i : null, fim: this.vence !== null }); }
  // ---------- robôs: um vai na bola, um guarda o gol, os outros se espalham ----------
  _pensa(b, dt) {
    const c = b.c, q = b.p[Q], o = this.bola; if (this.fase !== 'luta') { c.x = c.z = 0; c.agarra = 0; return; } if (b.apaga > 0) return; b.tb -= dt; const s = b.time ? -1 : 1, T = this.b.filter(x => x.time === b.time && x.apaga <= 0), pr = x => hip(x.p[Q].x - o.x, x.p[Q].z - o.z) + (x.p[Q].x * s > o.x * s ? 1.6 : 0) + (x.gol ? 1.5 : 0) - (this.vez && this.vez[x.time] === x.i ? 1.1 : 0), robos = T.filter(x => x.bot), meu = [...robos].sort((x, y) => pr(x) - pr(y))[0] === b, px = o.x + o.vx * .28, pz = o.z + o.vz * .28; let tx, tz, freia = .5;
    if (meu) (this.vez = this.vez || [])[b.time] = b.i;
    const db = hip(o.x - q.x, o.z - q.z), perto = db < (b.gol ? 2.4 : 1.7) && (o.x - q.x) * s > -.2; if (b.gol && !(db < 2.6 && (meu || perto))) { tx = -s * (CAMPO.x - .9); tz = clamp(pz * .45, -GOL.z + .5, GOL.z - .5); }
    else if (meu || perto) { const gx = s * CAMPO.x - px, gz = -pz, g = hip(gx, gz) || 1, ux = gx / g, uz = gz / g, rx = q.x - px, rz = q.z - pz, al = -(rx * ux + rz * uz) / (hip(rx, rz) || 1); if (al > .72) { tx = px + ux * .4; tz = pz + uz * .4; freia = .1; } else { const l = Math.sign(rx * -uz + rz * ux) || 1, k = al < -.1 ? 1.25 : .5; tx = px - ux * 1.15 - uz * l * k; tz = pz - uz * 1.15 + ux * l * k; } const d = hip(o.x - q.x, o.z - q.z); if (d < RB + .75 && b.tb <= 0 && o.y < 2 && (al > .55 || Math.abs(q.x) > CAMPO.x - 2 && q.x * s < 0)) { b.erro = (this.rnd() - .5) * .75; b.soco = .1; b.tb = .35 + this.rnd() * .5; } }
    else { const k = robos.filter(x => !x.gol).indexOf(b), l = (k % 2 ? 1 : -1) * (b.i % 2 ? 1 : -1); tx = clamp(k % 2 ? o.x + s * 3.2 : o.x - s * 3.4, -CAMPO.x + 2.4, CAMPO.x - 2.2); tz = clamp(o.z > 0 ? -2.6 - k * .5 : 2.6 + k * .5, -CAMPO.z + 1, CAMPO.z - 1); } // longe do atacante: um cobre, outro espera na frente
    if (b.tb <= 0 && (!meu || db > 1.7)) { for (const x of this.b) if (x.time !== b.time && x.apaga <= 0 && hip(x.p[Q].x - q.x, x.p[Q].z - q.z) < 1.15) { b.rumo = Math.atan2(x.p[Q].x - q.x, x.p[Q].z - q.z); if (this.rnd() < .6) b.soco = .1; b.tb = .7 + this.rnd() * 1.1; break; } }
    const dx = tx - q.x, dz = tz - q.z, d = hip(dx, dz) || 1, m = clamp(d / freia, 0, 1) * .92; c.x = dx / d * m; c.z = dz / d * m; c.agarra = 0; if (d < .15) c.x = c.z = 0; if (meu && o.y > 1.7 && hip(o.x - q.x, o.z - q.z) < 1 && this.rnd() < .01) b.pulo = .1;
  }
}
