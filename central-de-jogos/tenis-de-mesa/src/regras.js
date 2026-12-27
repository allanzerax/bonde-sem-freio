// Regras e física do tênis de mesa. Sem desenho: roda igual na tela e nos testes.
// Lado 0 fica em z > 0 e lado 1 em z < 0. "Direita" é sempre do ponto de vista de quem joga.
export const MESA = { W: 2, L: 3.6, H: .8, REDE: .17, R: .034 };
export const ALVO = 7, TETO = 9;
export const JANELA = { perfeita: .07, boa: .15, raspao: .24 }; // erro máximo de tempo, em segundos
export const NIVEIS = [{ nome: 'Treino', erro: .15, forca: .25 }, { nome: 'Normal', erro: .115, forca: .45 }, { nome: 'Fera', erro: .088, forca: .7 }];
const { W, L, H, REDE, R } = MESA, G = 9.8, PASSO = 1 / 240, CHAO = H + R;
const o_ = p => { p.avisou = false; p.cedo = null; };
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;

export class Jogo {
  // on(evento, dados); lados: [{ bot, nivel }, ...]
  constructor(lados, on = () => {}, rnd = Math.random) {
    this.on = on; this.rnd = rnd; this.t = 0; this.fase = 'abre'; this.ate = 3.2; this.resto = 0; this.sacador = rnd() < .5 ? 0 : 1; this.saques = 0; this.rali = 0; this.maior = 0; this.vencedor = -1;
    this.p = [0, 1].map(i => ({ i, s: i ? -1 : 1, bot: false, nivel: 1, ...lados[i], pts: 0, x: 0, z: (i ? -1 : 1) * (L / 2 + .55), vies: lados[i].bot ? 0 : .02, golpe: null, espera: null, cedo: null, ultimo: -9, plano: null, lado: 1 }));
    this.b = { x: 0, y: H + .3, z: 0, vx: 0, vy: 0, vz: 0, ax: 0, g: G, vivo: false, de: 0, para: 1, quiques: 0, perna: null, lob: false, top: 0, cortada: false, rede: false };
    this.alvo = null; // onde e quando o recebedor encontra a bola
  }
  passo(dt) { this.resto += dt; while (this.resto >= PASSO) { this.resto -= PASSO; this._tick(PASSO); } }
  _tick(dt) {
    this.t += dt; const b = this.b;
    if (this.fase === 'abre' && this.t > this.ate) this._saque();
    else if (this.fase === 'ponto' && this.t > this.ate) { if (this.vencedor >= 0) { this.fase = 'fim'; this.on('fim', { quem: this.vencedor }); } else this._saque(); }
    else if (this.fase === 'saque') { const p = this.p[this.sacador]; this._segura(p); if (p.bot && this.t > this.ate) this.bate(p.i, { p: .3 + this.rnd() * .4, lado: 1, sobe: 0 }); }
    if (b.vivo) this._voa(b, dt, true);
    this._anda(dt); for (const p of this.p) if (p.espera && this.t >= p.espera.ate) { const q = p.espera; p.espera = null; this.bate(p.i, { ...q.g, antes: this.t - q.quando }); }
    if (this.fase === 'rali' && this.alvo && !this.p[b.para].bot) { const p = this.p[b.para]; if (!p.avisou && this.t > this.alvo.t + p.vies + JANELA.raspao) { p.avisou = true; if (p.cedo && this.t - p.cedo.t < 1.1) this.on('vazio', { quem: p.i, cedo: true, e: p.cedo.e }); } }
    if (this.fase === 'rali' && this.alvo) { const p = this.p[b.para]; if (p.bot && p.plano !== null && this.t >= p.plano) { p.plano = null; const n = NIVEIS[p.nivel]; this.bate(p.i, { p: clamp(n.forca + (this.rnd() - .5) * .6, .1, 1), lado: p.lado, sobe: (this.rnd() - .4) * 1.3 }); } }
  }
  // ---------- saque: a bola sobe e desce na mão até alguém bater ----------
  _saque() { this.fase = 'saque'; this.t0 = this.t; this.ate = this.t + 1.1 + this.rnd() * .7; this.rali = 0; this.alvo = null; Object.assign(this.b, { vivo: false, quiques: 0, lob: false, cortada: false, rede: false, ax: 0, top: 0 }); for (const p of this.p) p.plano = p.espera = p.cedo = null; this._segura(this.p[this.sacador]); this.on('saque', { quem: this.sacador }); }
  _segura(p) { const b = this.b, k = ((this.t - this.t0) % 1.05) / 1.05; b.x = p.x + p.s * .2; b.z = p.s * (L / 2 + .14); b.y = H + .16 + 4 * k * (1 - k) * .62; b.vx = b.vz = 0; b.vy = (.5 - k) * 4; }
  // ---------- raquetada ----------
  // Movimento vindo da mão de uma pessoa: o celular avisa recuo, batida e volta. Aqui se decide qual deles é a batida.
  golpear(i, g) {
    const p = this.p[i], quando = this.t - (g.antes || 0), natural = p.lado * (p.canhoto ? -1 : 1); if (p.bot) return null; const saca = this.fase === 'saque' && i === this.sacador; if (!saca && (this.fase !== 'rali' || this.b.para !== i || !this.alvo)) return null; // volta da mão ou bola do outro
    const esperado = saca ? (p.canhoto ? -1 : 1) : natural; g = { p: clamp(+g.p || 0, 0, 1), lado: Math.sign(+g.lado || 0) || esperado, sobe: +g.sobe || 0 };
    if (p.espera) { const q = p.espera; p.espera = null; if (g.lado === q.g.lado && g.p < q.g.p) g = q.g; } // chegou o golpe de verdade depois do recuo
    else if (g.lado !== esperado && (saca || quando - this.alvo.t - p.vies < .02)) { const e = saca ? 0 : quando - this.alvo.t - p.vies; if (saca || e > -JANELA.raspao) { p.espera = { g, quando, ate: this.t + (saca ? .55 : .28) }; return 'recuo'; } }
    if (!saca) { const e = quando - this.alvo.t - p.vies; if (e < -JANELA.raspao) { p.cedo = { t: this.t, e }; return 'recuo'; } } // cedo assim é preparo: não gasta a jogada
    return this.bate(i, { ...g, antes: g.antes || this.t - quando });
  }
  // g: { p: força 0..1, lado: 1 da direita para a esquerda, -1 ao contrário, sobe: -1 cavada .. 1 de baixo para cima, antes: segundos de atraso da rede }
  bate(i, g) {
    const p = this.p[i], b = this.b, quando = this.t - (g.antes || 0);
    if (this.t - p.ultimo < .1) return null; p.espera = null; g = { p: clamp(+g.p || 0, 0, 1), lado: g.lado < 0 ? -1 : 1, sobe: clamp(+g.sobe || 0, -1, 1) };
    if (this.fase === 'saque' && i === this.sacador) { p.ultimo = this.t; return this._saca(p, g); }
    if (this.fase !== 'rali' || b.para !== i || !this.alvo) { p.ultimo = this.t; this._gesto(p, g, null); return null; }
    const cru = quando - this.alvo.t, e = cru - p.vies;
    if (cru < -.6) { p.ultimo = this.t; this._gesto(p, g, null); return null; } // balançou longe da bola: não conta
    p.ultimo = this.t; if (!p.bot && Math.abs(cru) < .32) p.vies = clamp(p.vies + (cru - p.vies) * .14, -.09, .13); // aprende o atraso da tela e o jeito de cada um
    if (Math.abs(e) > JANELA.raspao) { this._gesto(p, g, null); this.on('vazio', { quem: i, cedo: e < 0, e }); return 'vazio'; }
    if (b.quiques < 1 || Math.sign(b.z) !== p.s) { this._gesto(p, g, null); this.on('vazio', { quem: i, cedo: true, e }); return 'vazio'; }
    const a = Math.abs(e), q = a < JANELA.perfeita ? 'perfeita' : a < JANELA.boa ? 'boa' : 'raspao', cortada = b.lob && g.p > .5 && q !== 'raspao', o = this.p[1 - i];
    this.rali++; this.maior = Math.max(this.maior, this.rali);
    // direção: bater cedo puxa para o lado do movimento, tarde abre para o outro; no tempo certo, vai onde o outro não está
    let mira = e / JANELA.boa * g.lado; if (q === 'perfeita') mira = clamp(-Math.sign(o.x * p.s || this.rnd() - .5) * .62 + mira * .3, -1, 1); if (p.bot) mira = (this.rnd() - .5) * 1.8;
    const x = p.s * clamp(mira + (this.rnd() - .5) * .16, -1, 1) * W * .37, top = g.sobe > .35 ? g.sobe : g.sobe < -.35 ? g.sobe : 0;
    let v = 3 + g.p * 1.9 + Math.min(this.rali, 20) * .07, fundo = L * (.33 + g.p * .1), erro = '';
    if (q === 'perfeita') v *= 1.12; if (top < 0) { v *= .8; fundo = L * .24; }
    const lob = q === 'raspao'; if (lob) { v = 2.45; fundo = L * .33; const r = this.rnd(); if (g.p > .82 && r < .4) erro = 'fora'; else if (top < 0 && r < .4) erro = 'rede'; }
    if (cortada) { v = 7.6 + g.p * 1.6; fundo = L * .4; }
    if (erro === 'fora') fundo = L * .62; this._parte(p, { x, z: -p.s * fundo }, v, { top, curva: p.s * g.lado * -.9 * Math.abs(top), lob, erro }); b.cortada = cortada;
    this._gesto(p, g, { x: b.x, y: b.y, z: b.z }); this.on('batida', { quem: i, q, e, p: g.p, cortada, top, rali: this.rali }); return q;
  }
  _gesto(p, g, onde) { p.golpe = { t: this.t, ...g, onde }; }
  _saca(p, g) {
    const b = this.b, bom = b.y > H + .3 && b.y < H + .62; this.fase = 'rali'; this.rali = 1;
    const v = 3.1 + g.p * 1.6 + (bom ? .5 : 0), q1 = { x: b.x * .8, z: p.s * L * .3 }, q2 = { x: -b.x * .5 + (this.rnd() - .5) * W * .5, z: -p.s * L * .3 };
    o_(this.p[1 - p.i]); Object.assign(b, { vivo: true, de: p.i, para: 1 - p.i, quiques: -1, lob: false, cortada: false, rede: false, top: 0, ax: 0 }); this._mira(b, q1, v * 1.1, false);
    b.perna = { q: q2, v }; this._gesto(p, g, { x: b.x, y: b.y, z: b.z }); this.on('batida', { quem: p.i, saque: true, q: bom ? 'perfeita' : 'boa', p: g.p, e: 0, top: 0, rali: 1 }); this._preve(); return 'saque';
  }
  _parte(p, onde, v, o) { const b = this.b; this.p[1 - p.i].avisou = false; this.p[1 - p.i].cedo = null; b.de = p.i; b.para = 1 - p.i; b.quiques = 0; b.lob = !!o.lob; b.rede = false; b.top = o.top; b.ax = o.curva; b.g = G * (o.top > 0 ? 1 + .3 * o.top : 1 + .15 * o.top); b.perna = null; this._mira(b, onde, v, o.erro !== 'rede'); if (o.erro === 'rede') { b.vy = (H + REDE * .55 - b.y) / Math.max(.05, Math.abs(b.z / b.vz)) + b.g * Math.abs(b.z / b.vz) / 2; } this._preve(); }
  // velocidade para sair daqui e quicar em q; se for raspar a rede, faz um arco maior
  _mira(b, q, v, rede) {
    const dx = q.x - b.x, dz = q.z - b.z; let t = Math.hypot(dx, dz) / v;
    for (let n = 0; n < 60; n++) { b.vz = dz / t; b.vx = (dx - .5 * b.ax * t * t) / t; b.vy = (CHAO - b.y) / t + b.g * t / 2; if (!rede || b.z * q.z > 0) break; const k = -b.z / b.vz; if (b.y + b.vy * k - b.g * k * k / 2 > H + REDE + R + .035) break; t *= 1.04; }
  }
  // ---------- voo ----------
  _voa(b, dt, vale) {
    const z0 = b.z; b.x += b.vx * dt + .5 * b.ax * dt * dt; b.y += b.vy * dt - .5 * b.g * dt * dt; b.z += b.vz * dt; b.vx += b.ax * dt; b.vy -= b.g * dt;
    if (z0 * b.z <= 0 && z0 !== b.z && b.y < H + REDE + R && b.y > H - .05 && Math.abs(b.x) < W / 2 + .12) { b.z = z0 > 0 ? .03 : -.03; b.vz *= -.12; b.vx *= .3; b.vy = Math.min(b.vy, .4); b.rede = true; b.perna = null; if (vale) this.on('rede', {}); }
    if (b.y <= CHAO && b.vy < 0 && b.y > H - .12 && Math.abs(b.x) < W / 2 + R && Math.abs(b.z) < L / 2 + R) {
      b.y = CHAO; const lado = b.z > 0 ? 0 : 1; b.quiques++;
      if (b.perna) { const f = b.perna; b.perna = null; this._mira(b, f.q, f.v, true); }
      else { b.vy = clamp(-b.vy * (b.top > 0 ? .8 : .88), b.rede ? .5 : 1.75, b.lob ? 4.3 : 3.1); const k = b.top > 0 ? 1 + .16 * b.top : 1 + .32 * b.top; b.vz *= k; b.ax *= .6; b.g = G; }
      if (vale) { this.on('quique', { x: b.x, z: b.z, lado }); this._juiz(lado); }
    } else if (b.y < R && b.vy < 0) { b.y = R; b.vy *= -.6; b.vx *= .7; b.vz *= .7; b.ax = 0; if (vale) this._juiz(-1); }
  }
  _juiz(lado) {
    const b = this.b; if (this.fase !== 'rali') return;
    if (b.quiques === 0 && lado === b.de) return; // primeiro quique do saque, no próprio lado
    if (lado === b.para && b.quiques === 1 && !b.perna) return; // caiu do lado certo: agora é com o outro
    if (lado === -1 && b.quiques >= 1 || lado === b.para) {
      const p = this.p[b.para], q = p.espera; if (q) { p.espera = null; this.bate(p.i, { ...q.g, antes: this.t - q.quando }); if (b.de === p.i) return; } // havia um golpe em espera: ele vale antes de dar o ponto
      return this._ponto(b.de, 'passou');
    } this._ponto(b.para, b.rede ? 'rede' : 'fora');
  }
  _ponto(i, como) {
    const p = this.p[i], o = this.p[1 - i]; p.pts++; this.fase = 'ponto'; this.alvo = null; const fim = p.pts >= TETO || p.pts >= ALVO && p.pts - o.pts >= 2; if (fim) this.vencedor = i;
    if (++this.saques >= 2 || Math.min(p.pts, o.pts) >= ALVO - 1) { this.saques = 0; this.sacador = 1 - this.sacador; }
    this.ate = this.t + (fim ? 3.4 : 2.1); this.on('ponto', { quem: i, como, rali: this.rali, fim, cortada: this.b.cortada && como === 'passou', match: !fim && [0, 1].some(k => this.p[k].pts >= ALVO - 1 && this.p[k].pts > this.p[1 - k].pts) });
  }
  // simula a bola para saber onde e quando o recebedor a encontra
  _preve() {
    const v = this.b, f = { ...v }, s = this.p[v.para].s; let t = 0; this.alvo = null;
    for (let n = 0; n < 900; n++) { this._voa(f, PASSO, false); t += PASSO; if (f.y < H - .3 || f.quiques > 1) break; if (f.quiques === 1 && f.z * s > 0 && (f.z * s >= L / 2 + .2 || f.vy < 0 && f.y < H + .24)) { this.alvo = { t: this.t + t, x: f.x, y: f.y, z: f.z }; break; } }
    const p = this.p[v.para]; if (!this.alvo) { p.plano = null; return; }
    const dir = (this.alvo.x - p.x) * p.s; p.lado = dir * (p.canhoto ? -1 : 1) > -.12 ? 1 : -1; // direita ou revés
    if (p.bot) { const n = NIVEIS[p.nivel], pressa = Math.max(0, Math.hypot(v.vx, v.vz) - 4) * .14, longe = Math.max(0, Math.abs(dir) - .5) * .5, g = (this.rnd() + this.rnd() + this.rnd() - 1.5) / .5; p.plano = this.alvo.t + g * n.erro * (1 + pressa + longe) * 1.0; }
  }
  _anda(dt) { // o boneco vai sozinho até a bola
    for (const p of this.p) {
      let x = 0, z = p.s * (L / 2 + .55); const b = this.b, mao = (p.canhoto ? -1 : 1) * p.s;
      if (this.alvo && b.para === p.i) { x = this.alvo.x - mao * p.lado * .42; z = p.s * Math.max(L / 2 + .3, Math.abs(this.alvo.z) + .34); } else if (this.fase === 'rali') x = p.x * .55;
      const k = 1 - Math.exp(-(this.alvo && b.para === p.i ? 7 : 3) * dt); p.vx = (x - p.x) * k / dt; p.x += (x - p.x) * k; p.z += (z - p.z) * k;
    }
  }
}
