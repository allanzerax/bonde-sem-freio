// JURANDIR TURBO: hatch quadradinho dos anos 80, rebaixado, em cima de quatro rolimãs. Faróis = olhos.
import { BoxGeometry } from 'three';
import { Part } from './kit.js';
const RX = '#6a35c9', RX2 = '#4f239e', VA = '#19c9b4', CR = '#e4ebf3', PT = '#1d1a28', VD = '#22304a', PORTA = '#f0dfb4', OURO = '#ffc22e';
// caixa com o topo menor: b = [larg, z0, z1] embaixo, t = [larg, z0, z1] em cima
function trap(y0, y1, b, t) { const g = new BoxGeometry(1, 1, 1), P = g.attributes.position; for (let i = 0; i < P.count; i++) { const s = P.getY(i) > 0 ? t : b; P.setXYZ(i, P.getX(i) * s[0], P.getY(i) > 0 ? y1 : y0, P.getZ(i) > 0 ? s[2] : s[1]); } g.computeVertexNormals(); return g; }
const EX = .385, EY = .3, EZ = 1.09;
function olhos(q) { // pivô: centro da cara
  const mk = fn => { const p = new Part(q); for (const s of [-1, 1]) fn(p, s); return p; }, D = '#1b1626';
  const base = (p, s) => p.box('#fffdf2', [s * EX, 0, 0], [.31, .29, .07], { rad: .07, rs: 2, g: 1 });
  const palp = (p, s, h) => p.box(RX2, [s * EX, .16 - h / 2, .035], [.35, h, .1], { rad: .03, g: .8, r: [0, 0, s * -.07] });
  const aberto = (p, s) => { base(p, s); p.sph('#d98a1a', [s * (EX - .025), -.03, .035], [.085, .1, .03], { g: .8, seg: [12, 8] }); p.sph(D, [s * (EX - .025), -.03, .052], [.054, .07, .025], { g: 1, seg: [10, 7] }); p.sph('#ffffff', [s * EX + .02, .01, .075], [.026, .03, .012], { seg: [6, 4] }); palp(p, s, .13); };
  const fecha = (p, s) => { p.box(RX2, [s * EX, 0, .01], [.34, .31, .09], { rad: .06, rs: 2, g: .8 }); p.box(D, [s * EX, -.07, .06], [.27, .03, .02], { rad: .01 }); };
  return { open: mk(aberto), closed: mk(fecha), wink: mk((p, s) => s > 0 ? aberto(p, s) : fecha(p, s)),
    happy: mk((p, s) => { base(p, s); p.tor(D, [s * EX, -.06, .045], .09, .024, { arc: Math.PI, seg: 10, sr: 4 }); palp(p, s, .07); }),
    x: mk((p, s) => { base(p, s); for (const k of [-1, 1]) p.box(D, [s * EX, 0, .05], [.24, .045, .03], { r: [0, 0, k * .8], rad: .01 }); }) };
}
export function jurandir(q) {
  const N = () => new Part(q), k = N(), t = N(), h = N(), mala = N(), par = N(), capo = N();
  // estrado e calços: as rodas foram vendidas
  for (let i = 0; i < 3; i++) k.box(['#c98d52', '#d9a368', '#b67a42'][i], [(i - 1) * .34, .33, 0], [.322, .075, 2.06], { rad: .025, g: .15 });
  for (const z of [-.72, .1]) k.box('#8a5a30', [0, .26, z], [1.12, .08, .18]);
  // lataria baixa
  t.box((x, y) => y < -.1 ? RX2 : RX, [0, .25, .0], [1.26, .44, 2.12], { rad: .07, rs: 2, g: 1.1 });
  t.box(VA, [0, .17, 0], [1.29, .055, 2.04], { rad: .02, g: .9 });
  for (const s of [-1, 1]) {
    for (const z of [-.68, .7]) { t.cyl(PT, [s * .6, .06, z], .25, .25, .1, { r: [0, 0, Math.PI / 2], seg: 16, g: .1 }); t.box('#d98d55', [s * .6, .0, z], [.1, .13, .24], { rad: .015, g: .05 }); }
    t.box(s > 0 ? PORTA : RX, [s * .625, .29, -.02], [.035, .33, .72], { rad: .015, g: s > 0 ? .15 : 1 }); t.box(CR, [s * .65, .38, -.27], [.03, .035, .12], { rad: .01, g: 1.4 });
    t.box(VA, [s * .652, .17, -.02], [.02, .05, .7], { rad: .008 });
  }
  t.box('#c9a878', [.648, .2, .16], [.01, .1, .22], { rad: .004, g: .05 }); // massa plástica na porta trocada
  // cabine
  t.add(trap(.46, .86, [1.14, -.88, .42], [.9, -.7, .12]), VD, { g: 1.6 });
  t.box(RX, [0, .885, -.29], [.95, .06, .86], { rad: .028, g: 1.1 }); t.box(VA, [0, .92, -.29], [.18, .012, .8], { rad: .004, g: .8 }); t.box(VA, [0, .915, -.29], [.05, .02, .82], { rad: .004 });
  for (const s of [-1, 1]) { t.limb(RX, [s * .56, .47, .41], [s * .44, .87, .11], .035, .03, { g: 1 }); t.limb(RX, [s * .56, .47, -.86], [s * .44, .87, -.68], .055, .05, { g: 1 }); t.limb(RX, [s * .575, .47, -.28], [s * .455, .87, -.28], .032, .028, { g: 1 }); }
  t.add(trap(.765, .845, [.93, .185, .2], [.88, .128, .143]), VA, { g: .8 }); // faixa do para-brisa
  // caixas de som (aparecem quando a mala abre)
  t.box(PT, [0, .33, -1.045], [1.02, .36, .06], { rad: .02 }); for (const s of [-1, 1]) { t.cyl(CR, [s * .27, .33, -1.08], .155, .155, .02, { r: [Math.PI / 2, 0, 0], seg: 18, g: 1.3 }); t.cyl(PT, [s * .27, .33, -1.09], .13, .13, .02, { r: [Math.PI / 2, 0, 0], seg: 18 }); t.sph(VA, [s * .27, .33, -1.095], [.055, .055, .035], { g: 1 }); }
  for (const s of [-1, 1]) { t.box('#ff4a4a', [s * .56, .34, -1.06], [.1, .22, .05], { rad: .02, g: 1.2 }); t.box('#ffb52e', [s * .56, .25, -1.065], [.09, .05, .05], { rad: .01, g: 1 }); }
  t.box(CR, [0, .1, -1.1], [1.2, .12, .1], { rad: .04, g: 1.5 }); for (const x of [-.42, -.3]) t.cyl(CR, [x, .0, -1.12], .05, .05, .2, { r: [Math.PI / 2, 0, 0], seg: 10, g: 1.5 });
  // antena com bolinha de crochê
  t.limb('#454055', [-.4, .9, .06], [-.46, 1.32, -.16], .012, .008, { seg: 5 }); t.sph('#ff8a3d', [-.46, 1.34, -.17], .06, { g: .05 });
  // cara: molduras, bigode, sorriso de grade com dente de ouro
  t.box(RX2, [0, .29, 1.03], [1.2, .36, .08], { rad: .04, g: .9 });
  for (const s of [-1, 1]) t.box(CR, [s * EX, EY, 1.055], [.38, .36, .05], { rad: .08, rs: 2, g: 1.5 });
  t.box('#2a1230', [0, .2, 1.07], [.33, .17, .03], { rad: .05, rs: 2, g: .3 }); for (let i = 0; i < 5; i++) t.box(i === 3 ? OURO : '#fffaf0', [(i - 2) * .058, .225, 1.088], [.05, .085, .02], { rad: .01, g: i === 3 ? 1.6 : 1 });
  t.tor(CR, [0, .27, 1.085], .185, .018, { r: [0, 0, Math.PI], arc: Math.PI, seg: 14, sr: 5, s: [1, .92, 1], g: 1.5 });
  for (const s of [-1, 1]) t.limb(VA, [s * .015, .365, 1.1], [s * .16, .335, 1.09], .038, .014, { g: .9 });
  // capô: pivô perto do para-brisa
  capo.box(RX, [0, .02, .31], [1.12, .055, .62], { rad: .026, g: 1.2 }); capo.box(VA, [0, .046, .31], [.18, .012, .6], { rad: .004 }); capo.box(PT, [0, .08, .3], [.34, .07, .24], { rad: .025, g: .6 }); capo.box(VA, [0, .085, .42], [.26, .03, .02], { rad: .006, g: 1 });
  t.box('#3b3548', [0, .455, .73], [1.0, .03, .55], { rad: .01 }); for (const s of [-1, 1]) t.cyl(CR, [s * .22, .48, .72], .08, .08, .05, { seg: 10, g: 1.4 });
  // mala: pivô na dobradiça de cima
  mala.box(RX, [0, -.2, -.03], [1.02, .4, .05], { rad: .022, g: 1.1 }); mala.box(VA, [0, -.31, -.057], [1.0, .05, .01], { rad: .003 }); mala.box('#f6f4ea', [0, -.2, -.06], [.36, .13, .015], { rad: .005, g: .3 }); mala.box(PT, [0, -.2, -.069], [.26, .05, .008], { rad: .002 });
  // para-choque dianteiro: pivô no lado direito
  par.box(CR, [.6, 0, 0], [1.24, .13, .12], { rad: .05, rs: 2, g: 1.5 }); par.box(PT, [.6, 0, .062], [1.12, .035, .012], { rad: .004 }); for (const x of [.22, .98]) par.sph('#ffe58a', [x, -.0, .07], [.055, .045, .03], { g: 1.2 });
  return { carro: true, seat: [0, .4, 0], neck: [0, EY, EZ], hub: VA, kart: k, tor: t, head: h.sph(CR, [0, .075, .02], [.03, .022, .02], { g: 1.4 }), s1: mala, s1At: [0, .5, -1.075], s1In: 'tor', s2: par, s2At: [-.6, .06, 1.08], s2In: 'tor',
    capo, capoAt: [0, .475, .42], olhos: olhos(q), sh: [.66, .52, .36], eyes: { y: 0, z: 0 }, bob: .3, sec: { s1: [0, 0, 0], s2: [0, 0, 0] },
    espelho: s => new Part(q).limb(RX2, [0, 0, 0], [s * .1, .04, 0], .025, .022).box(RX, [s * .16, .06, 0], [.15, .12, .08], { rad: .03, g: 1.1 }).box('#bfe9f5', [s * .16, .06, -.043], [.11, .08, .008], { rad: .003, g: 1.6 }),
    eixo: () => new Part(q).box('#8a5a30', [0, .02, 0], [1.12, .1, .18], { rad: .03 }).cyl('#79838f', [0, .08, 0], .05, .06, .08, { g: 1 }),
    faixa: { at: [0, .69, -.807], rx: -.42, w: .82, h: .15, txt: 'FOI DEUS QUE ME DEU' } };
}
