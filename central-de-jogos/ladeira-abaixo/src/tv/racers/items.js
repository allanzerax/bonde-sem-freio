// Itens: cada um vira UMA malha (~0.9 m), centrada na altura ~0.45
import { Part } from './kit.js';
const TAU = Math.PI*2, FREVO = ['#ff3d4f','#ffd02e','#2f9bff','#3ddc6b'];
function umbrella(p, cs, n, R, H, y) {
  for (let i = 0; i < n; i++) { p.sph(cs[i%cs.length], [0,y,0], [R,H,R], { ph: i/n*TAU, pl: TAU/n, th: 0, tl: Math.PI*.5, seg: [4,7], g: .5 }); const a = (i+.5)/n*TAU; p.sph('#ffffff', [-Math.cos(a)*R*.97,y,Math.sin(a)*R*.97], .03, { seg: [6,4] }); }
  p.sph('#7a3140', [0,y+.005,0], [R*.95,H*.86,R*.95], { tl: Math.PI*.5, seg: [16,6], g: 0 }); p.cyl('#7a3140', [0,y+.004,0], R*.96, R*.96, .012, { seg: 18 });
}
const I = {
  cafe(p) { // copo americano canelado
    p.lathe((x,y) => y < .36 ? '#5a2e16' : '#f3dcc0', [[0,0],[.19,0],[.2,.05],[.245,.4],[.255,.55],[.235,.55],[.22,.44],[0,.44]], { p: [0,.12,0], seg: 16, g: 1.6 });
    for (let i = 0; i < 10; i++) { const a = i/10*TAU; p.limb((x,y) => y < .3 ? '#7a4022' : '#ffeedd', [Math.cos(a)*.198,.17,Math.sin(a)*.198], [Math.cos(a)*.238,.5,Math.sin(a)*.238], .02, .016, { seg: 5, g: 1.6 }); }
    p.sph('#e9b98a', [0,.565,0], [.21,.03,.21], { g: .2 }); for (let i = 0; i < 3; i++) p.tube('#ffffff', [[(i-1)*.11,.64,0],[(i-1)*.11+.05,.74,0],[(i-1)*.11-.04,.84,0],[(i-1)*.11+.02,.93-(i%2)*-.06,0]], .025, { seg: 9, rs: 5, taper: t => Math.sin(t*3.1)+.15, g: 0 });
    p.lathe('#fff', [[0,0],[.3,.02],[.36,.07],[.33,.07],[.27,.045],[0,.04]], { p: [0,.06,0], seg: 20, g: 1 });
  },
  termica(p) {
    p.cyl((x,y) => Math.abs(y) < .06 ? '#ffd02e' : '#e0343f', [0,.4,0], .23, .25, .58, { seg: 20, g: 1.2 }); p.tor('#ffd02e', [0,.4,0], .243, .03, { r: [Math.PI/2,0,0], g: .8 }); p.tor('#fff', [0,.14,0], .25, .03, { r: [Math.PI/2,0,0] });
    p.sph('#d8dee6', [0,.69,0], [.23,.12,.23], { g: 1.6 }); p.cyl('#2b2f3a', [0,.84,0], .13, .16, .16, { seg: 14 }); p.sph('#2b2f3a', [0,.92,0], [.13,.05,.13]); p.tube('#2b2f3a', [[0,.66,-.2],[0,.62,-.43],[0,.3,-.43],[0,.24,-.23]], .04, { seg: 10 });
    p.limb('#d8dee6', [0,.77,.12], [0,.8,.28], .05, .035, { g: 1.6 }); for (let i = 0; i < 3; i++) p.sph('#fff', [(i-1)*.12,.53,.225], [.035,.05,.02]);
  },
  chinelo(p) {
    const sole = (c, y, k, h) => { p.sph(c, [0,y,.2], [.21*k,h,.27*k], { g: .2 }); p.sph(c, [0,y,-.2], [.16*k,h,.24*k], { g: .2 }); p.box(c, [0,y,0], [.29*k,h*1.7,.42], { rad: .04 }); };
    sole('#1f7fd6', .36, 1.04, .06); sole('#ffffff', .4, .99, .05); sole('#35c4ff', .435, .9, .045);
    for (const s of [-1,1]) p.tube('#ff3d4f', [[0,.47,.28],[s*.1,.57,.13],[s*.17,.44,-.06]], .034, { seg: 9 }); p.sph('#ffd02e', [0,.48,.28], .05);
  },
  coco(p) {
    p.sph((x,y,z) => Math.sin(y*22+x*9)*Math.sin(z*13) > .35 ? '#8c5a33' : '#6e4224', [0,.42,0], .38, { seg: [22,16], g: .15 }); for (const [x,y] of [[-.1,.5],[.1,.5],[0,.36]]) p.sph('#2f1a0e', [x,y,.365], [.05,.055,.03]);
    for (let i = 0; i < 9; i++) { const a = i*2.4, y = -.8 + i*.19, r = Math.sqrt(1-y*y); p.limb('#b98555', [Math.cos(a)*r*.36,.42+y*.36,-Math.abs(Math.sin(a))*r*.36], [Math.cos(a+.3)*r*.45,.42+y*.45+.03,-Math.abs(Math.sin(a+.3))*r*.44], .018, .005, { seg: 4 }); }
  },
  jaca(p) {
    p.sph('#a9b52e', [0,.38,0], [.37,.38,.34], { g: .2 }); const n = p.q > 1 ? 46 : 26; for (let i = 0; i < n; i++) { const y = 1 - (i+.5)/n*1.8, r = Math.sqrt(Math.max(0,1-y*y)), a = i*2.39996; p.limb(i%3 ? '#c3cf3c' : '#8f9c22', [Math.cos(a)*r*.35,.38+y*.36,Math.sin(a)*r*.32], [Math.cos(a)*r*.43,.38+y*.44,Math.sin(a)*r*.4], .05, .012, { seg: 5, g: .2 }); }
    p.sph('#ffc52e', [.0,.42,.3], [.15,.2,.1], { r: [0,0,.4], g: 1.4 }); for (const [x,y] of [[-.05,.48],[.06,.4],[-.02,.33]]) p.sph('#ff9f1a', [x,y,.38], [.05,.065,.04], { g: 1.4 });
    p.limb('#6b4a22', [0,.74,0], [.06,.9,0], .045, .035); p.sph('#ffc52e', [0,.03,.1], [.5,.035,.46], { g: 1.6 }); p.sph('#ffd65a', [.33,.03,.33], [.16,.03,.14], { g: 1.6 });
  },
  guarda(p) { p.cyl('#fdf6e4', [0,.45,0], .028, .028, .95, { seg: 7 }); umbrella(p, ['#ff5a4a','#ffe23d'], 10, .5, .3, .62); p.sph('#ff5a4a', [0,.94,0], .05); p.cyl('#e9d6a6', [0,.03,0], .1, .15, .07); },
  frevo(p) { p.cyl('#ffd02e', [0,.42,0], .024, .024, .8, { seg: 7, g: 1 }); umbrella(p, FREVO, 8, .44, .3, .56); p.sph('#ffd02e', [0,.88,0], .045, { g: 1.5 }); p.tor('#ffd02e', [.06,.04,0], .06, .024, { arc: Math.PI, r: [0,0,Math.PI], seg: 8, g: 1 }); for (let i = 0; i < 4; i++) p.tube(FREVO[i], [[0,.86,0],[Math.cos(i*1.57)*.14,.98,Math.sin(i*1.57)*.14],[Math.cos(i*1.57)*.27,.9,Math.sin(i*1.57)*.27]], .016, { seg: 5, rs: 4 }); },
  pamonha(p) { // corneta de alto-falante amarrada numa pamonha
    p.sph('#9fd04a', [0,.24,-.02], [.24,.2,.36], { g: .2 }); for (let i = 0; i < 5; i++) p.sph(i%2 ? '#c4e36a' : '#86ba35', [(i-2)*.09,.3-Math.abs(i-2)*.035,-.02], [.05,.13,.37]); p.tor('#f7efcf', [0,.24,-.02], .22, .028, { s: [1.1,.95,1], g: .1 }); p.sph('#ffd94a', [0,.24,.3], [.15,.13,.08]); for (const s of [-1,1]) p.sph('#86ba35', [s*.1,.27,-.42], [.09,.05,.12], { r: [0,s*.6,0] });
    p.lathe((x,y) => x > .28 ? '#ffd02e' : '#ff5a4a', [[.05,0],[.08,.12],[.15,.25],[.33,.4],[.36,.4],[.33,.43],[.13,.3],[0,.2]], { p: [0,.62,-.16], r: [Math.PI/2-.15,0,0], seg: 20, g: 1 }); p.cyl('#5a6270', [0,.61,-.21], .1, .1, .16, { r: [Math.PI/2-.15,0,0], seg: 12, g: 1 }); p.cyl('#5a6270', [0,.48,-.12], .035, .035, .16);
  },
  apagao(p) { // lâmpada queimada com raio
    p.sph('#3a3f55', [0,.56,0], [.29,.3,.29], { seg: [20,14], g: 2 }); p.cyl('#3a3f55', [0,.31,0], .2, .13, .14, { seg: 14, g: 1.8 }); for (let i = 0; i < 3; i++) p.tor('#c9ced8', [0,.22-i*.055,0], .115-i*.008, .032, { r: [Math.PI/2,0,0], seg: 12, sr: 4, g: 1.6 }); p.sph('#4a4f5c', [0,.06,0], [.06,.05,.06]);
    for (const z of [.29,-.29]) { p.box('#ffd02e', [.05,.66,z], [.09,.22,.05], { r: [0,0,-.5], rad: .012 }); p.box('#ffd02e', [0,.56,z], [.2,.065,.05], { r: [0,0,.12], rad: .012 }); p.box('#ffd02e', [-.05,.45,z], [.08,.22,.05], { r: [0,0,-.5], rad: .012 }); }
    p.sph('#8d95b8', [-.13,.7,.2], [.05,.075,.03], { r: [0,0,-.5] });
  },
};
export function buildItem(id, q) { const p = new Part(q); p.k = [.55,.75,1][q]; I[id](p); return p.build(); }
export function buildBox(q) { // isopor de feira; a tampa abre e deixa escapar o brilho
  const p = new Part(q), l = new Part(q), W = '#f8fbff';
  p.box(W, [0,0,0], [.96,.6,.76], { rad: .07, rs: 2, g: .2 }); const S = ['#ff3d4f','#ffd02e','#19b5e6','#3ddc6b','#ff7fd0'];
  for (let i = 0; i < 5; i++) for (const z of [-1,1]) p.box(S[i], [(i-2)*.17,-.02,z*.38], [.085,.5,.03], { rad: .012, g: .5 }); for (let i = 0; i < 3; i++) for (const x of [-1,1]) p.box(S[i+1], [x*.48,-.02,(i-1)*.2], [.03,.5,.1], { rad: .012, g: .5 });
  p.box('#ffe98a', [0,.29,0], [.8,.05,.6], { rad: .02, g: 2 }); for (const [x,z,c] of [[-.22,.05,'#ff7fd0'],[.05,.1,'#8ff0ff'],[.25,-.04,'#b6ff7a']]) p.sph(c, [x,.33,z], .1, { g: 1.6 });
  // estrela na frente e atrás
  for (const z of [.41,-.41]) { p.cyl('#fff', [0,-.02,z], .19, .19, .03, { r: [Math.PI/2,0,0], seg: 18 }); for (let i = 0; i < 5; i++) { const a = i/5*TAU + Math.PI/2; p.limb('#ff8a1f', [0,-.02,z*1.03], [Math.cos(a)*.13,-.02+Math.sin(a)*.13,z*1.03], .055, .012, { seg: 5 }); } }
  for (const s of [-1,1]) p.tube('#e9d6a6', [[s*.5,.16,-.14],[s*.6,.05,0],[s*.5,.16,.14]], .022, { seg: 7, rs: 5 });
  l.box('#2fa8f0', [0,.05,.36], [1.02,.13,.82], { rad: .05, rs: 2, g: .4 }); l.box(W, [0,.12,.36], [.7,.05,.5], { rad: .02 });
  return { base: p.build(), lid: l.build() };
}
