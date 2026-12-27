// Os 8 personagens. Cada função devolve peças (Part) em torno de pivôs.
// Espaços: kart = raiz; tor = quadril (seat); head = pescoço (neck, relativo ao quadril); s1/s2 = peças com balanço.
import { Part } from './kit.js';
import { jurandir } from './jurandir.js';
const W1 = '#c98d52', W2 = '#b67a42', W3 = '#d9a368', WD = '#8a5a30', ROPE = '#e9d6a6', STEEL = '#cfd8e2', DK = '#2b2530';

export function wheels(q, x, hub) { // par no mesmo eixo X: gira como uma malha só
  const p = new Part(q), R = [0, 0, Math.PI/2];
  for (const s of [-1, 1]) {
    p.cyl('#aeb9c6', [s*x,0,0], .2, .2, .13, { r: R, seg: 18, g: 1 });
    p.tor(STEEL, [s*(x+.05),0,0], .17, .035, { r: [0,Math.PI/2,0], seg: 18, sr: 5, g: 1.4 });
    p.cyl('#4a5260', [s*(x+.058),0,0], .135, .135, .03, { r: R, seg: 14, g: .5 });
    for (let i = 0; i < 5; i++) { const a = i/5*Math.PI*2; p.sph('#f4f8ff', [s*(x+.075), Math.cos(a)*.1, Math.sin(a)*.1], .034, { g: 1.6, seg: [5,3] }); }
    p.cyl(hub, [s*(x+.08),0,0], .055, .055, .06, { r: R, seg: 8, g: .8 });
  }
  for (const s of [-1, 1]) { p.cyl('#59616e', [s*(x-.066),0,0], .15, .15, .012, { r: R, seg: 14, g: .4 }); for (let i = 0; i < 3; i++) { const a = i/3*Math.PI*2; p.box('#dfe6ee', [s*(x-.076), Math.cos(a)*.08, Math.sin(a)*.08], [.012,.1,.045], { r: [a,0,0], rad: 0, g: 1 }); } }
  p.cyl('#79838f', [0,0,0], .035, .035, x*2, { r: R, seg: 6, g: .8 });
  return p;
}
export function steerPart(q, c) { // eixo dianteiro + corda + pegador. pivô no eixo
  const p = new Part(q);
  p.box(WD, [0,.02,0], [1.12,.12,.2], { rad: .03 }); p.cyl('#79838f', [0,.1,0], .05, .06, .1, { g: 1 });
  p.cyl(c, [0,.58,-.27], .035, .035, .62, { r: [0,0,Math.PI/2], g: .5 });
  for (const s of [-1,1]) {
    p.tube(ROPE, [[s*.47,.06,0],[s*.42,.3,-.08],[s*.3,.58,-.27]], .024, { rs: 5, seg: 6, g: .05 });
    p.tor(ROPE, [s*.47,.05,0], .075, .025, { r: [0,Math.PI/2,0], seg: 8, sr: 4, g: .05 });
    p.sph('#fff3cf', [s*.32,.58,-.27], .055, { g: .4 });
  }
  return p;
}
function deck(p, cs = [W1, W3, W2], w = 1.02) {
  const bw = w / 3; for (let i = 0; i < 3; i++) p.box(cs[i], [(i-1)*bw, .33 + (i%2)*.008, i === 1 ? .04 : 0], [bw-.018, .075, 2.06 + (i === 1 ? .12 : 0)], { rad: .025, g: .15 });
  p.box(WD, [0,.25,-.72], [1.15,.1,.2]); p.box(WD, [0,.27,.1], [w,.06,.14]);
  for (const x of [-1,1]) for (const z of [-.72,.1]) p.sph('#dfe6ee', [x*bw, .378, z], .026, { g: 1.2 });
}
// braço: ombro na origem, mão no pegador
export function arm(q, s, o) {
  const p = new Part(q), e = [s*(o.el === undefined ? .13 : o.el),-.17,.24], h = o.hand || [-s*.02,-.05,.55];
  p.limb(o.up, [0,0,0], e, .1*o.w, .085*o.w, { g: o.g }); p.limb(o.low || o.up, e, h, .08*o.w, .07*o.w, { g: o.g });
  if (o.cuff) p.tor(o.cuff, [e[0]*.55+h[0]*.45, e[1]*.55+h[1]*.45, e[2]*.55+h[2]*.45], .078*o.w, .03, { r: [0,0,0], seg: 10, sr: 4 });
  p.sph(o.paw, h, [.095*o.w,.09*o.w,.1*o.w]);
  if (o.fing) for (let i = -1; i <= 1; i++) p.sph(o.fing, [h[0]+i*.05, h[1]+.035, h[2]+.065], .035);
  if (o.feath) for (let i = 0; i < 3; i++) p.sph(o.feath, [s*(.12-i*.02), -.24+i*.03, .1+i*.13], [.05,.12,.09], { r: [.5,0,s*.3] });
  return p;
}
// olhos: 4 expressões trocáveis. e = {x,y,z,r,yaw,iris,lid,lidC,lash}
export function eyes(q, e) {
  const mk = fn => { const p = new Part(q); for (const s of [-1,1]) fn(p, s); return p; }, yaw = s => s*(e.yaw || .25), D = '#221c28';
  const off = (s, dx, dy, dz) => { const a = yaw(s); return [s*e.x + dx*Math.cos(a) + dz*Math.sin(a), dy, -dx*Math.sin(a) + dz*Math.cos(a)]; };
  return {
    open: mk((p, s) => {
      const r = e.r, R = [0,yaw(s),0];
      p.sph('#ffffff', [s*e.x,0,0], [r*.86,r*1.12,r*.5], { r: R, seg: [14,10], g: .9 });
      p.sph(e.iris, off(s,-s*r*.12,-r*.02,r*.3), [r*.56,r*.74,r*.28], { r: R, seg: [12,8], g: .8 });
      p.sph(D, off(s,-s*r*.12,-r*.02,r*.42), [r*.38,r*.54,r*.2], { r: R, seg: [10,7], g: 1 });
      p.sph('#ffffff', off(s,r*.14,r*.3,r*.56), [r*.17,r*.2,r*.08], { r: R, seg: [7,5], g: .4 });
      p.sph('#ffffff', off(s,-r*.26,-r*.26,r*.56), [r*.08,r*.09,r*.06], { r: R, seg: [6,4], g: .4 });
      if (e.lid) p.sph(e.lidC, [s*e.x,0,0], [r*.95,r*1.22,r*.72], { r: [e.lidTilt || -.12,yaw(s),s*(e.lidRoll||0)], th: 0, tl: Math.PI*e.lid, seg: [14,6] });
      if (e.lash) for (let i = 0; i < 3; i++) p.limb(D, off(s,s*r*(.4+i*.22),r*(1-i*.24),r*.3), off(s,s*r*(.75+i*.36),r*(1.45-i*.3),r*.35), .018, .006, { seg: 5 });
    }),
    closed: mk((p, s) => p.tor(D, [s*e.x,e.r*.25,e.r*.34], e.r*.68, .02, { r: [0,yaw(s),Math.PI], arc: Math.PI, seg: 10, sr: 4 })),
    happy: mk((p, s) => p.tor(D, [s*e.x,-e.r*.3,e.r*.36], e.r*.72, .027, { r: [0,yaw(s),0], arc: Math.PI, seg: 10, sr: 4 })),
    x: mk((p, s) => { for (const k of [-1,1]) p.box(D, [s*e.x,0,e.r*.42], [e.r*1.9,.05,.045], { r: [0,yaw(s),k*.8], rad: .02 }); }),
  };
}
const P = q => new Part(q);
const smile = (p, c, y, z, w = .1, r = .016) => p.tor(c, [0,y,z], w, r, { r: [.25,0,Math.PI], arc: Math.PI, seg: 10, sr: 4 });

export const DEFS = {
  jurandir,
  // ---------- DONA CAPI ----------
  capi(q) {
    const F = '#b9794a', F2 = '#8f5834', k = P(q), t = P(q), h = P(q), a = P(q), b = P(q);
    deck(k);
    // banheira com borda e pezinhos dourados
    k.lathe((x,y) => y < .1 ? '#7fd3dc' : '#fdfbf6', [[.0,.0],[.34,.0],[.44,.06],[.5,.2],[.54,.4],[.6,.43],[.6,.48],[.52,.49],[.47,.42]], { p: [0,.4,-.12], s: [1,1,1.42], seg: 24, g: 1 });
    k.cyl('#a5ecf2', [0,.8,-.12], .49, .49, .02, { s: [1,1,1.42], seg: 20, g: 1.4 });
    for (const x of [-1,1]) for (const z of [-.6,.36]) k.sph('#ffc83d', [x*.33,.42,z], [.08,.07,.1], { g: 1.2 });
    k.tube('#ffc83d', [[0,.72,.72],[0,1.0,.72],[0,1.06,.6],[0,.98,.54]], .035, { g: 1.4, seg: 8 });
    for (const s of [-1,1]) k.sph(s < 0 ? '#ff5a5a' : '#4aa8ff', [s*.12,.93,.7], .05, { g: 1 });
    // patinho não: esponja e sabonete na borda
    k.box('#ffd84a', [.5,.93,-.35], [.17,.09,.25], { rad: .03, g: .05 }); k.box('#ff9fc6', [-.5,.92,-.3], [.13,.07,.2], { rad: .03, g: .7 });
    t.sph(F, [0,.24,0], [.38,.42,.34]); t.sph('#d29a68', [0,.2,.13], [.27,.33,.24]);
    for (let i = -3; i <= 3; i++) t.sph('#fffaf0', [Math.sin(i*.42)*.25, .47-Math.cos(i*.42)*.07, .05+Math.cos(i*.42)*.24], .042, { g: 1.5 });
    // cabeça: focinho comprido e quadradão
    h.sph(F, [0,.27,-.02], [.36,.34,.35]); h.box(F, [0,.2,.27], [.47,.36,.46], { rad: .15, rs: 2 });
    h.box(F2, [0,.23,.47], [.4,.25,.13], { rad: .06, rs: 2 });
    for (const s of [-1,1]) { h.sph('#3b2418', [s*.09,.29,.535], [.035,.05,.025]); h.sph('#ff9a86', [s*.25,.2,.2], [.03,.06,.07], { g: .1 }); }
    smile(h, '#4a2a1a', .15, .53, .08); h.box('#fff', [0,.07,.49], [.09,.07,.03], { rad: .012 });
    // touca de banho
    h.sph((x,y,z) => Math.sin(Math.atan2(x,z)*8) > 0 ? '#ff7fa8' : '#fff4ea', [0,.45,-.08], [.41,.25,.4], { tl: Math.PI*.6, r: [-.22,0,0], seg: [48,8], g: 1 });
    for (let i = 0; i < 14; i++) { const u = i/14*Math.PI*2, x = Math.sin(u)*.385, z = Math.cos(u)*.375; h.sph('#ff7fa8', [x,.4+z*.22,-.08+z], [.085,.05,.085], { g: .5 }); }
    for (let i = 0; i < 6; i++) { const u = i/6*Math.PI*2; h.sph('#fff', [.24+Math.cos(u)*.065,.5+Math.sin(u)*.065,.245], [.045,.045,.025], { r: [-.2,.5,0], g: .4 }); } h.sph('#ffc83d', [.245,.5,.265], [.045,.045,.03]);
    for (const s of [-1,1]) { a.sph(F2, [s*.33,.05,0], [.09,.1,.05], { r: [0,0,-s*.5] }); a.sph('#e0a37c', [s*.335,.05,.03], [.05,.06,.03], { r: [0,0,-s*.5] }); }
    const fo = [[.3,.02,.5,.13],[-.28,.04,.48,.15],[0,.02,.6,.12],[.42,.03,.1,.14],[-.42,.02,.15,.13],[.4,.05,-.35,.17],[-.4,.05,-.4,.16],[.15,.06,-.62,.18],[-.15,.03,-.64,.15],[-.05,.16,-.62,.1],[.3,.16,-.45,.09]];
    fo.forEach(f => b.sph('#ffffff', [f[0],f[1],f[2]], f[3], { seg: [10,7], g: 1.3 }));
    return { seat: [0,.6,-.2], neck: [0,.5,0], hub: '#22b8b4', grip: '#22b8b4', kart: k, tor: t, head: h, s1: a, s1At: [0,.36,-.04], s1In: 'head', s2: b, s2At: [0,.82,-.12], s2In: 'kart',
      arm: { up: F, paw: F2, w: 1.02, el: .02 }, sh: [.3,.36,.06], eyes: { x: .235, y: .37, z: .245, r: .085, yaw: .5, iris: '#5a3620', lid: .46, lidC: '#a56a3f' },
      sec: { s1: [.5,.3,.9], s2: [.25,.25,.5] }, bob: 1 };
  },
  // ---------- TUCA ----------
  tuca(q) {
    const B = '#24222e', k = P(q), t = P(q), h = P(q), a = P(q), b = P(q);
    deck(k, ['#d9a368','#e6b87c','#c98d52']);
    // caixote de feira ripado, cheio de fruta atrás
    for (const s of [-1,1]) for (let i = 0; i < 2; i++) k.box(i ? '#e6b87c' : '#d39a5c', [s*.47,.48+i*.19,-.25], [.05,.15,1.2], { rad: .015, g: .1 });
    for (let i = 0; i < 2; i++) { k.box(i ? '#e6b87c' : '#d39a5c', [0,.48+i*.19,-.87], [.98,.15,.05], { rad: .015, g: .1 }); k.box('#d39a5c', [0,.48+i*.15,.36], [.98,.13,.05], { rad: .015, g: .1 }); }
    for (const x of [-1,1]) for (const z of [-.83,.32]) k.box(WD, [x*.44,.56,z], [.07,.42,.07], { rad: .01 });
    k.box('#19a55a', [0,.62,-.905], [.5,.2,.02], { rad: .006 }); k.sph('#ffd02e', [0,.62,-.915], [.08,.08,.02]);
    const fr = [['#ff8a1f',.3,.68,-.7,.13],['#e8323c',-.32,.68,-.68,.12],['#ffd02e',.05,.7,-.74,.12],['#7ac943',-.13,.72,-.66,.11],['#ff8a1f',.2,.8,-.68,.1]];
    fr.forEach(f => k.sph(f[0], [f[1],f[2],f[3]], f[4], { seg: [12,8], g: .8 }));
    k.sph('#e8a62a', [-.36,.86,-.62], [.1,.15,.1], { seg: [10,7] }); for (let i = 0; i < 5; i++) k.limb('#3aa845', [-.36,.98,-.62], [-.36+Math.cos(i*1.26)*.12,1.13,-.62+Math.sin(i*1.26)*.12], .03, .006, { seg: 5 });
    t.sph((x,y,z) => z > .45 && y > -.35 ? '#fff4d8' : B, [0,.24,0], [.31,.38,.3]);
    t.tor('#ff4f5e', [0,.47,.01], .2, .06, { r: [Math.PI/2-.12,0,0], seg: 14 }); t.sph('#ff4f5e', [.08,.38,.25], [.06,.13,.04], { r: [.2,0,.3] }); t.sph('#e23a4c', [-.02,.37,.27], [.05,.11,.04], { r: [.2,0,-.3] });
    h.sph((x,y,z) => z > .3 && y < .25 ? '#fff4d8' : B, [0,.27,0], [.32,.33,.32], { seg: [26,18] });
    for (const s of [-1,1]) h.spot('#1fb6ff', [0,.27,0], [.32,.33,.32], [s*.62,.32,.75], .135, .14, { t: .03 });
    // bico superior: curva grande, laranja com ponta escura
    const bk = [[0,.27,.24],[0,.33,.5],[0,.31,.74],[0,.2,.93]];
    h.tube((x,y,z) => z > .82 ? '#2a2030' : z > .74 ? '#e8323c' : y > .37 ? '#ffd23a' : '#ff8f1f', bk, .165, { seg: 14, rs: 12, g: .9, taper: t => Math.sqrt(1 - Math.pow(t, 3.2)) * (1 - t*.22) + .01 });
    h.tor(B, [0,.27,.29], .155, .025, { seg: 14, sr: 4 });
    for (let i = 0; i < 4; i++) h.limb(i % 2 ? '#ff4f5e' : B, [0,.55,-.05-i*.04], [(i-1.5)*.09,.74-Math.abs(i-1.5)*.03,-.16-i*.045], .05, .018, { seg: 6 });
    a.tube((x,y,z) => z > .44 ? '#2a2030' : '#f4731a', [[0,0,0],[0,-.03,.24],[0,-.07,.5]], .1, { seg: 8, rs: 9, g: .8, taper: t => Math.sqrt(1 - Math.pow(t, 3)) * (1 - t*.3) + .01 }); a.sph('#e8323c', [0,.035,.2], [.06,.02,.18]);
    for (let i = -1; i <= 1; i++) b.sph(i ? B : '#33303f', [i*.1,.12,-.17], [.075,.28,.035], { r: [-.75,0,-i*.3] }); b.sph('#e8323c', [0,.0,-.04], [.12,.08,.09]);
    return { seat: [0,.55,-.12], neck: [0,.49,0], hub: '#ff8f1f', grip: '#19a55a', kart: k, tor: t, head: h, s1: a, s1At: [0,.17,.26], s1In: 'head', s2: b, s2At: [0,.12,-.24], s2In: 'tor',
      arm: { up: B, low: '#33303f', paw: '#33303f', w: .95, feath: B }, sh: [.27,.36,.02], eyes: { x: .2, y: .385, z: .285, r: .1, yaw: .62, iris: '#1b5fa8' }, sec: { s1: [1.3,.1,.1], s2: [.9,.6,.4] }, beak: 1, bob: 1.6 };
  },
  // ---------- CARAMELO ----------
  caramelo(q) {
    const F = '#e2a04f', L = '#f7dcae', D = '#9c6230', k = P(q), t = P(q), h = P(q), a = P(q), b = P(q);
    deck(k, ['#4fa3d9','#f4f1e6','#4fa3d9']);
    // tábuas pintadas gastas + frente em telhadinho de casinha
    for (const s of [-1,1]) k.box('#d8453e', [s*.2,.6,.78], [.46,.06,.5], { r: [0,0,-s*.62], rad: .02 }); k.box('#fff1d6', [0,.49,.74], [.52,.26,.36], { rad: .02 }); k.sph('#3a2620', [0,.49,.925], [.12,.12,.015]); k.box('#b2332f', [0,.735,.78], [.09,.06,.54], { rad: .02 });
    for (const s of [-1,1]) { k.box(W3, [s*.47,.5,-.35], [.06,.26,1.05], { rad: .02 }); }
    k.box(W1, [0,.56,-.86], [.98,.4,.06], { rad: .025 }); // encosto com osso
    k.limb('#fffdf2', [-.16,.6,-.905], [.16,.6,-.905], .045, .045, { g: .5 }); for (const s of [-1,1]) for (const u of [-1,1]) k.sph('#fffdf2', [s*.19,.6+u*.045,-.905], .062, { g: .5 });
    k.lathe('#e0453e', [[0,0],[.17,0],[.13,.12],[.11,.12],[.1,.05],[0,.05]], { p: [.3,.78,-.8], seg: 14, g: .8 }); k.sph('#8a5230', [.3,.86,-.8], [.1,.06,.1], { seg: [8,6] });
    t.sph(F, [0,.24,0], [.31,.39,.3]); t.sph(L, [0,.2,.1], [.22,.31,.23]);
    t.tor('#e8323c', [0,.46,.0], .21, .055, { r: [Math.PI/2-.1,0,0], seg: 14 });
    t.add((() => { const p = new Part(q); return p.sph('#e8323c', [0,0,0], [.17,.15,.03], { seg: [3,4] }).list[0]; })(), '#e8323c', { p: [0,.34,.29], r: [-.25,0,0] });
    for (const d of [[-.07,.36,.31],[.07,.36,.31],[0,.29,.325]]) t.sph('#fff', d, .018); t.sph('#ffc83d', [0,.4,.29], .04, { g: 1.4 });
    h.sph(F, [0,.27,0], [.35,.33,.33]); h.sph(L, [0,.17,.27], [.19,.145,.2], { g: .2 }); h.sph(L, [0,.42,.21], [.055,.15,.1]);
    h.sph('#2b1d1a', [0,.265,.455], [.075,.055,.05], { g: 1.4 }); h.box('#5a3524', [0,.17,.468], [.014,.09,.02], { rad: .005 });
    h.sph('#ff7d92', [.05,.075,.4], [.055,.1,.025], { r: [.25,0,.1], g: .7 }); for (const s of [-1,1]) { h.tor('#5a3524', [s*.06,.13,.455], .06, .012, { r: [.2,s*.25,Math.PI], arc: Math.PI, seg: 8, sr: 3 }); h.limb(D, [s*.13,.5,.255], [s*.22,.475,.225], .02, .016, { seg: 5 }); }
    h.spot(D, [0,.27,0], [.35,.33,.33], [.45,.3,.75], .13, .15, { t: .02 }); // mancha no olho
    for (let i = 0; i < 3; i++) h.limb(F, [0,.57,-.02-i*.03], [(i-1)*.07,.7-(i%2)*.0,-.04-i*.05], .045, .012, { seg: 5 });
    for (const s of [-1,1]) { const c = s > 0 ? D : F; a.sph(c, [s*.39,-.01,0], [.075,.19,.13], { r: [.1,0,s*.42] }); a.sph(c, [s*.32,.09,0], [.1,.07,.1]); }
    b.tube((x,y,z) => y > .3 ? L : F, [[0,0,0],[0,.1,-.14],[.02,.27,-.17],[.07,.38,-.08]], .066, { seg: 9, rs: 7, taper: t => 1.15 - t*.35 }); b.sph(L, [.07,.38,-.08], .055);
    return { seat: [0,.48,-.2], neck: [0,.5,0], hub: '#e8323c', grip: '#e8323c', kart: k, tor: t, head: h, s1: a, s1At: [0,.4,-.02], s1In: 'head', s2: b, s2At: [0,.1,-.27], s2In: 'tor',
      arm: { up: F, paw: L, w: .95, fing: L }, sh: [.26,.35,.04], eyes: { x: .15, y: .34, z: .272, r: .092, yaw: .32, iris: '#6b3d1c' }, sec: { s1: [1.1,.5,.8], s2: [.6,1,.6] }, wag: 1, bob: 1.3 };
  },
  // ---------- PINTADA ----------
  pintada(q) {
    const F = '#f7a823', L = '#fff0cf', D = '#3a2118', M = '#c9701c', k = P(q), t = P(q), h = P(q), a = P(q), b = P(q);
    deck(k, [W2, W1, W2]);
    // tronco escavado
    const bark = (x,y,z) => Math.sin(Math.atan2(y,x)*9) > .2 ? '#94603a' : '#b98050';
    k.add(new (halfLog(k))(), bark, { p: [0,.72,-.05], g: .08 });
    for (const [z,r] of [[.68,.45],[-.78,.45]]) { const f = z > 0 ? 1 : -1; k.sph('#e2b679', [0,.7,z], [r,.35,.03], { g: .1 }); k.tor('#b98549', [0,.68,z+f*.025], .2, .015, { s: [1,.8,1], seg: 14, sr: 3 }); k.tor('#b98549', [0,.68,z+f*.03], .1, .014, { s: [1,.8,1], seg: 10, sr: 3 }); }
    k.sph('#4fbf4a', [.41,.86,.3], [.1,.04,.16]); k.sph('#6fd65a', [-.4,.86,-.4], [.09,.035,.14]);
    for (const s of [-1,1]) { k.cyl('#9ccc3c', [s*.36,.62,-.92], .085, .075, .5, { r: [1.25,0,0], seg: 12, g: .6 }); k.tor('#6f9c26', [s*.36,.7,-1.14], .083, .022, { r: [-.32,0,0], seg: 12, sr: 4 }); k.sph('#33281e', [s*.36,.7,-1.15], [.065,.065,.02]); }
    k.sph('#e8323c', [.3,.9,.55], [.07,.05,.07]); k.cyl('#fff1d6', [.3,.85,.55], .025, .03, .1);
    const TR = [.31,.4,.29], HR = [.36,.33,.33];
    t.sph(F, [0,.24,0], TR); t.sph(L, [0,.2,.1], [.21,.32,.22]);
    const ros = (p, c, R, ds, w) => ds.forEach((d, i) => { p.spot(M, c, R, d, w*.8); p.spot(D, c, R, d, w, w*.9, { ring: 1, roll: i*1.7, arc: 5 }); });
    ros(t, [0,.24,0], TR, [[.9,.3,-.4],[-.9,.3,-.4],[.35,.45,-.9],[-.35,.45,-.9],[0,-.05,-1],[.6,-.15,-.8],[-.6,-.15,-.8],[1,-.2,.1],[-1,-.2,.1]], .065);
    t.tor('#8a3df0', [0,.46,.01], .21, .06, { r: [Math.PI/2-.1,0,0], seg: 14 }); t.sph('#8a3df0', [.2,.47,-.16], [.13,.05,.08], { r: [0,.5,.4] }); t.sph('#a566ff', [.22,.36,-.18], [.05,.13,.03], { r: [0,.5,.5] });
    h.sph(F, [0,.27,0], HR); for (const s of [-1,1]) { h.sph(L, [s*.085,.165,.27], [.125,.1,.13], { g: .2 }); h.sph(F, [s*.25,.15,.12], [.13,.13,.14]); for (let i = 0; i < 2; i++) h.sph(D, [s*(.1+i*.055),.18-i*.035,.392-i*.015], .013, { seg: [5,4] }); h.spot(L, [0,.27,0], HR, [s*.36,.62,.8], .07, .04); }
    h.sph(L, [0,.08,.21], [.12,.07,.12]); h.sph('#ff6f8e', [0,.245,.385], [.055,.04,.04], { g: 1.2 }); smile(h, '#5a2a1a', .125, .385, .05, .012); h.sph(F, [0,.31,.27], [.07,.1,.09]);
    ros(h, [0,.27,0], HR, [[0,.55,-.95],[.55,.35,-.9],[-.55,.35,-.9],[.3,-.05,-1],[-.3,-.05,-1],[.5,.95,-.1],[-.5,.95,-.1],[1,.1,-.25],[-1,.1,-.25]], .06);
    for (const d of [[0,1,.45],[.2,1,.6],[-.2,1,.6]]) h.spot(D, [0,.27,0], HR, d, .022, .05);
    for (const s of [-1,1]) { a.sph(F, [s*.24,.05,0], [.115,.12,.06], { r: [0,0,-s*.35] }); a.sph('#ff9fb0', [s*.24,.045,.035], [.065,.075,.035], { r: [0,0,-s*.35] }); a.sph(D, [s*.245,.06,-.035], [.085,.09,.035], { r: [0,0,-s*.35] }); a.sph(L, [s*.245,.06,-.06], [.035,.04,.02]); }
    a.tor('#ffd23a', [.34,-.03,.02], .065, .014, { seg: 12, sr: 4, r: [0,.4,0], g: 1.8 });
    b.tube((x,y,z) => { const l = Math.floor((y - z)*7.5); return l % 2 ? D : F; }, [[0,0,0],[.08,-.0,-.22],[.22,.14,-.34],[.24,.38,-.3],[.14,.54,-.32]], .06, { seg: 20, rs: 7 }); b.sph(D, [.13,.56,-.32], .075);
    return { seat: [0,.56,-.18], neck: [0,.5,0], hub: '#ffd23a', grip: '#8a3df0', kart: k, tor: t, head: h, s1: a, s1At: [0,.51,-.03], s1In: 'head', s2: b, s2At: [0,.24,-.26], s2In: 'tor',
      arm: { up: F, paw: L, w: 1, fing: L, cuff: '#ffd23a', el: -.01 }, sh: [.26,.35,.04], eyes: { x: .152, y: .335, z: .262, r: .09, yaw: .34, iris: '#2fae5e', lid: .34, lidC: '#b45cff', lidRoll: .22, lash: 1 }, sec: { s1: [.35,.2,.3], s2: [.7,.9,.5] }, tail: 1, bob: 1 };
  },
  // ---------- VÓ NEIDE ----------
  neide(q) {
    const S = '#e9ae86', H = '#c9bfe0', DR = '#7a4fd0', k = P(q), t = P(q), h = P(q), a = P(q), b = P(q);
    deck(k);
    // poltrona com capitonê, manta de crochê e pés palito
    const UPH = '#e0567c', UP2 = '#c23f66';
    k.box(UPH, [0,.5,-.2], [.86,.24,.82], { rad: .09, rs: 2, g: .1 }); k.box(UPH, [0,.82,-.66], [.92,.78,.24], { rad: .11, rs: 3, r: [-.16,0,0], g: .1 });
    for (const s of [-1,1]) { k.box(UPH, [s*.46,.62,-.2], [.2,.4,.84], { rad: .095, rs: 2, g: .1 }); k.cyl(UP2, [s*.46,.74,.225], .1, .1, .03, { r: [Math.PI/2,0,0], seg: 14 }); k.sph('#ffd98a', [s*.46,.74,.245], .035); }
    for (let i = 0; i < 7; i++) { const x = [-.28,0,.28,-.28,0,.28,0][i], y = [.98,.98,.98,.64,.64,.64,.81][i]; k.sph('#ffd98a', [x,y,-.785-(1-y)*-.16-.0], [.034,.034,.02], { r: [0,0,0] }); }
    k.sph('#fff8ea', [0,1.17,-.72], [.34,.05,.16], { g: .05 }); for (let i = -3; i <= 3; i++) k.sph('#fff8ea', [i*.1,1.08+Math.abs(i)*.004,-.87], [.055,.065,.02], { g: .05 });
    k.box('#5fc3b0', [0,.4,.56], [.7,.07,.5], { rad: .03 }); for (const s of [-1,1]) { k.sph('#ff9ecb', [s*.16,.49,.62], [.1,.085,.17]); k.sph('#fff', [s*.16,.56,.68], [.07,.04,.06]); k.limb(S, [s*.16,.52,.5], [s*.16,.62,.25], .06, .075); }
    t.sph(DR, [0,.2,0], [.34,.36,.31]); for (const d of [[.2,.5,.9],[-.35,.1,1],[.5,-.05,.9],[0,.0,1],[-.6,.5,.6],[.8,.4,.3],[-.9,0,.4],[.5,.4,-.9],[-.4,.3,-.9]]) { t.spot('#fff', [0,.2,0], [.34,.36,.31], d, .045); t.spot('#ffd23a', [0,.2,0], [.345,.365,.315], d, .02, .02, { t: .025 }); }
    t.tor('#fff8ea', [0,.45,.0], .2, .055, { r: [Math.PI/2-.1,0,0], seg: 14, g: .1 }); t.sph('#ffd23a', [0,.4,.24], .04, { g: 1.6 });
    h.sph(S, [0,.25,.03], [.31,.31,.3]); h.sph(S, [0,.2,.33], [.06,.055,.06]); for (const s of [-1,1]) { h.sph('#f58f86', [s*.18,.15,.25], [.07,.055,.04]); h.sph(S, [s*.31,.22,.03], [.05,.075,.05]); h.sph('#3fd0ff', [s*.33,.13,.04], .035, { g: 1.6 }); h.limb('#a99cc9', [s*.09,.43,.29], [s*.2,.42,.25], .018, .014, { seg: 5 }); }
    smile(h, '#a33a3a', .13, .315, .07, .02);
    // óculos
    for (const s of [-1,1]) { h.tor('#2fd0b0', [s*.128,.285,.35], .108, .02, { r: [0,s*.2,0], seg: 16, sr: 4, g: 1.2 }); h.limb('#2fd0b0', [s*.23,.3,.32], [s*.31,.3,.05], .014, .014, { seg: 4 }); } h.limb('#2fd0b0', [-.03,.3,.365], [.03,.3,.365], .015, .015, { seg: 4 });
    h.sph(H, [0,.34,-.06], [.345,.31,.31], { tl: Math.PI*.62, r: [-.35,0,0], g: .3 });
    // bobes (balançam)
    const RC = ['#ff6fb5','#ffb02e','#46c8ff'], roll = (x,y,z,rx,rz,i,w) => { const Q = { r: [rx,0,Math.PI/2+rz], seg: 11, g: .5 }; a.cyl(H, [x,y,z], .092, .092, w, Q); a.tor(RC[i], [x-Math.cos(rz)*w*.5,y-Math.sin(rz)*w*.5,z], .082, .026, { r: [0,Math.PI/2,rz], seg: 10, sr: 4 }); a.tor(RC[i], [x+Math.cos(rz)*w*.5,y+Math.sin(rz)*w*.5,z], .082, .026, { r: [0,Math.PI/2,rz], seg: 10, sr: 4 }); };
    roll(0,.17,.13,0,0,0,.26); roll(0,.235,-.04,0,0,1,.28); roll(0,.17,-.21,0,0,2,.27); roll(.24,.09,.05,0,-.9,2,.2); roll(-.24,.09,.05,0,.9,2,.2); roll(.23,.06,-.18,0,-.95,0,.2); roll(-.23,.06,-.18,0,.95,0,.2); roll(0,.03,-.32,0,0,1,.26);
    // novelo com agulhas atrás
    b.sph('#ffb02e', [0,.0,0], .15, { seg: [12,9], g: .05 }); for (let i = 0; i < 4; i++) b.tor('#e8921a', [0,0,0], .15, .012, { r: [i*.8,i*.6,0], seg: 14, sr: 3 });
    for (const s of [-1,1]) { b.limb('#8fd8ff', [-s*.1,-.02,.02], [s*.22,.27,-.02], .014, .014, { seg: 5, g: 1 }); b.sph('#ff6fb5', [s*.23,.28,-.02], .035); }
    return { seat: [0,.62,-.22], neck: [0,.48,0], hub: '#e0567c', grip: '#7a4fd0', kart: k, tor: t, head: h, s1: a, s1At: [0,.47,-.02], s1In: 'head', s2: b, s2At: [.3,.5,-.94], s2In: 'kart',
      arm: { up: DR, low: S, paw: S, w: .92, cuff: '#fff8ea' }, sh: [.28,.32,.04], eyes: { x: .125, y: .285, z: .285, r: .08, yaw: .2, iris: '#4a78c9', lid: .26, lidC: '#d99a74' }, sec: { s1: [.22,.2,.7], s2: [.5,.5,.5] }, bob: .9 };
  },
  // ---------- ZÉ MARMITA ----------
  ze(q) {
    const S = '#9a5c38', V = '#ff9a1f', SH = '#26406e', HL = '#ff3d4f', k = P(q), t = P(q), h = P(q), a = P(q), b = P(q);
    deck(k, ['#ffcf3d','#2b2f3a','#ffcf3d']);
    // engradado plástico + marmitas empilhadas na frente
    for (let i = 0; i < 3; i++) { for (const s of [-1,1]) k.box('#1fa3c9', [s*.45,.44+i*.12,-.22], [.05,.07,.9], { rad: .015, g: .7 }); k.box('#1fa3c9', [0,.44+i*.12,-.68], [.94,.07,.05], { rad: .015, g: .7 }); }
    for (const x of [-1,1]) for (const z of [-.67,.23]) k.box('#17809f', [x*.45,.56,z], [.08,.4,.08], { rad: .015, g: .7 });
    k.box('#17809f', [0,.44,-.22], [.8,.1,.8], { rad: .03 });
    for (let i = 0; i < 3; i++) { k.cyl('#dfe5ea', [0,.43+i*.1,.62], .2, .17, .085, { seg: 16, g: 1.5 }); k.tor('#f7fafc', [0,.475+i*.1,.62], .2, .017, { r: [Math.PI/2,0,0], seg: 16, sr: 4, g: 1.5 }); } k.box('#e8323c', [0,.72,.62], [.05,.03,.42], { rad: .01 });
    k.sph('#fff2b0', [0,.45,1.03], [.11,.09,.06], { g: 1.5 }); k.tor('#2b2f3a', [0,.45,1.03], .11, .025, { seg: 14, sr: 4 });
    for (const s of [-1,1]) { k.limb(SH, [s*.16,.6,.1], [s*.2,.56,.42], .1, .08); k.sph('#f4f4f4', [s*.2,.5,.48], [.085,.08,.14]); k.sph('#ff3d4f', [s*.2,.53,.42], [.07,.06,.07]); }
    t.sph('#f2f0ea', [0,.24,0], [.3,.38,.26]); t.sph((x,y) => Math.abs(y+.05) < .16 ? '#e8ffb0' : V, [0,.23,0], [.325,.35,.285], { seg: [22,18] }); t.box('#f2f0ea', [0,.32,.27], [.12,.3,.06], { rad: .02 });
    h.sph(S, [0,.25,.03], [.3,.31,.29]); h.sph(S, [0,.225,.33], [.055,.06,.06]); for (const s of [-1,1]) { h.sph(S, [s*.3,.21,.03], [.045,.07,.045]); h.limb('#2a1a14', [s*.07,.4,.305], [s*.2,.43,.26], .026, .018, { seg: 5 }); }
    h.sph('#2a1a14', [0,.02,.2], [.1,.075,.09], { g: .1 }); for (const s of [-1,1]) h.sph('#2a1a14', [s*.27,.12,.08], [.04,.12,.09], { g: .1 }); // cavanhaque e costeleta
    h.tor('#fff', [0,.165,.3], .085, .022, { r: [.2,0,Math.PI], arc: Math.PI, seg: 10, sr: 4 });
    // capacete aberto com faixa
    h.sph((x) => Math.abs(x) < .17 ? '#fff' : HL, [0,.32,-.02], [.375,.35,.37], { tl: Math.PI*.55, r: [-.3,0,0], seg: [26,12], g: 1.3 }); h.sph(HL, [0,.27,-.1], [.355,.33,.3], { g: 1.3 }); h.tor('#2b2f3a', [0,.325,-.03], .37, .024, { r: [Math.PI/2-.3,0,0], seg: 22, sr: 4 });
    for (const s of [-1,1]) h.limb('#2b2f3a', [s*.31,.2,.05], [s*.12,-.02,.16], .018, .018, { seg: 4 });
    // óculos de motoca que sobem e descem
    a.box('#2b2f3a', [0,0,0], [.5,.15,.09], { rad: .06, rs: 2, g: .8 }); for (const s of [-1,1]) a.sph('#6ff0ff', [s*.12,0,.04], [.095,.055,.025], { g: 2 });
    // mochila térmica
    const T = '#12b3a0'; b.box(T, [0,.12,-.02], [.66,.6,.4], { rad: .06, rs: 2, g: .3 }); b.box('#0c8f80', [0,.43,-.02], [.7,.1,.44], { rad: .04, g: .3 }); b.box('#e8ffb0', [0,-.08,-.225], [.62,.05,.02], { rad: .005, g: 1.5 });
    b.cyl('#fff', [0,.16,-.225], .15, .15, .02, { r: [Math.PI/2,0,0], seg: 18 }); for (const s of [-1,1]) b.limb('#ff3d4f', [s*.1,.27,-.24], [s*.055,.02+.16,-.24], .02, .02, { seg: 4 }); b.tor('#ff3d4f', [0,.15,-.24], .08, .02, { arc: Math.PI, r: [0,0,Math.PI], seg: 9, sr: 4 });
    return { seat: [0,.5,-.14], neck: [0,.5,0], hub: '#ffcf3d', grip: '#2b2f3a', kart: k, tor: t, head: h, s1: a, s1At: [0,.52,.27], s1In: 'head', s2: b, s2At: [0,.24,-.46], s2In: 'tor',
      arm: { up: '#f2f0ea', low: S, paw: '#2b2f3a', w: .95 }, sh: [.28,.36,.03], eyes: { x: .122, y: .3, z: .265, r: .083, yaw: .24, iris: '#3a2010' }, sec: { s1: [.3,.12,.1], s2: [.2,.18,.35] }, bob: 1.5 };
  },
  // ---------- JACARÉ JUCA ----------
  juca(q) {
    const G = '#3fb457', L = '#e6f0a0', D = '#237a3d', k = P(q), t = P(q), h = P(q), a = P(q), b = P(q);
    deck(k);
    // caixa de isopor cheia de gelo
    for (const s of [-1,1]) k.box('#f6fafc', [s*.45,.58,-.18], [.13,.42,1.16], { rad: .045, g: .1 }); k.box('#f6fafc', [0,.58,-.74], [1.0,.42,.13], { rad: .045, g: .1 }); k.box('#f6fafc', [0,.55,.38], [1.0,.36,.13], { rad: .045, g: .1 });
    for (const s of [-1,1]) k.box('#2f8fe0', [s*.455,.62,-.18], [.14,.09,1.18], { rad: .01, g: .3 }); k.box('#2f8fe0', [0,.62,-.74], [1.01,.09,.14], { rad: .01, g: .3 }); k.box('#ff5a4a', [0,.5,-.74], [1.01,.045,.142], { rad: .008 });
    const ice = [[.3,.76,-.55],[-.3,.77,-.5],[.27,.74,.2],[-.28,.75,.22],[.1,.78,-.6],[-.12,.8,-.62],[.33,.76,-.1],[-.33,.76,-.15]]; ice.forEach((c,i) => k.box(i%2 ? '#bdeeff' : '#e4fbff', c, [.17,.15,.17], { r: [i,i*2,i*.7], rad: .03, g: 1.8 }));
    k.sph('#4cc24f', [.34,.86,-.52], [.12,.13,.12], { g: .6 }); k.cyl('#f8f0dc', [.34,.99,-.52], .06, .07, .03); k.limb('#ff5a9e', [.34,.98,-.52], [.42,1.17,-.56], .015, .015, { seg: 5 });
    for (const s of [-1,1]) { k.limb(G, [s*.18,.7,.15], [s*.22,.62,.58], .1, .08); k.sph(G, [s*.22,.58,.68], [.1,.07,.17]); k.box('#ffd23a', [s*.22,.5,.68], [.2,.045,.38], { rad: .02 }); k.tor('#ff5a4a', [s*.22,.56,.72], .09, .018, { arc: Math.PI, seg: 8, sr: 4 }); }
    const TR = [.37,.4,.32]; t.sph(G, [0,.24,0], TR); t.sph(L, [0,.23,.1], [.26,.34,.25]); t.sph((x,y,z) => Math.sin(x*9)*Math.cos(z*8+y*5) > .45 ? '#ffd23a' : '#ff5a7a', [0,.1,0], [.4,.3,.355], { th: Math.PI*.5, tl: Math.PI*.5, seg: [24,8] }); t.tor('#fff', [0,.11,0], .37, .03, { r: [Math.PI/2,0,0], s: [1.03,.93,1], seg: 20, sr: 4 });
    for (let i = 0; i < 2; i++) t.sph(D, [0,.42-i*.16,-.27-i*.05], [.04,.08,.07]);
    h.sph(G, [0,.27,-.03], [.31,.29,.3]); h.box(G, [0,.2,.33], [.38,.17,.56], { rad: .08, rs: 3 }); h.sph(G, [0,.25,.56], [.17,.1,.12]);
    for (const s of [-1,1]) { h.sph(G, [s*.15,.45,.1], [.135,.135,.13]); h.sph('#1d4a2a', [s*.07,.325,.62], [.025,.02,.03]); for (let i = 0; i < 4; i++) h.sph('#fffdf0', [s*(.175-(i===3?.05:0)),.105,.25+i*.115], [.022,.045,.022], { seg: [5,4], g: .8 }); h.sph('#8fe08a', [s*.24,.2,.1], [.05,.06,.07]); }
    for (let i = 0; i < 3; i++) h.sph(D, [0,.52-i*.13,-.14-i*.085], [.04,.075,.075]);
    // colar de flores
    for (let i = 0; i < 12; i++) { const u = i/12*Math.PI*2; t.sph(['#ffd23a','#ff5fa0','#ffffff','#ff8a1f'][i%4], [Math.sin(u)*.27,.47-Math.cos(u)*.05,Math.cos(u)*.26], [.075,.06,.07], { g: .2, seg: [8,6] }); }
    a.box((x,y,z) => z > .4 ? '#f3f7a8' : L, [0,-.01,.24], [.33,.1,.54], { rad: .05, rs: 2 }); a.box('#ff7d92', [0,.045,.2], [.2,.03,.36], { rad: .014 }); for (const s of [-1,1]) for (let i = 0; i < 3; i++) a.sph('#fffdf0', [s*.14,.055,.2+i*.12], [.02,.04,.02], { seg: [5,4], g: .8 });
    b.tube(G, [[0,0,0],[.02,-.03,-.24],[.1,.04,-.46],[.24,.2,-.6]], .17, { seg: 12, rs: 9, taper: t => 1 - t*.9 }); [[0,.17,-.12],[.02,.14,-.26],[.07,.14,-.38],[.14,.18,-.49]].forEach((c,i) => b.sph(D, c, [.03,.075-i*.009,.065-i*.007]));
    return { seat: [0,.58,-.18], neck: [0,.5,0], hub: '#ff8a1f', grip: '#ff8a1f', kart: k, tor: t, head: h, s1: a, s1At: [0,.09,.08], s1In: 'head', s2: b, s2At: [0,.24,-.24], s2In: 'tor',
      arm: { up: G, paw: G, w: 1.15, fing: '#2f9447' }, sh: [.32,.36,.04], eyes: { x: .15, y: .475, z: .185, r: .092, yaw: .15, iris: '#e0a010', lid: .36, lidC: '#2f9447', lidRoll: -.12 }, sec: { s1: [1.1,.05,.1], s2: [.5,.6,.35] }, beak: .8, bob: .8 };
  },
  // ---------- BOTO BETO ----------
  beto(q) {
    const F = '#f58ab5', L = '#ffd6e4', SU = '#fbfbf6', D = '#d9628f', k = P(q), t = P(q), h = P(q), a = P(q), b = P(q);
    deck(k, [W2, W1, W2], .84);
    // canoa pintada
    k.add(new (canoe(k))(), (x,y,z) => y > .3 ? '#ffd23a' : y > .17 ? '#fff6e0' : '#1f7fd6', { p: [0,.35,-.03], g: .6 });
    for (const e of [-1,1]) { k.limb('#ff9d2e', [0,.56,e*1.06-.03], [0,1.02,e*1.13-.03], .05, .06, { g: .6 }); }
    k.sph('#c98d52', [0,.45,-.05], [.36,.05,.95], { g: .1 }); for (const z of [-.62,.42]) k.box(W3, [0,.7,z], [.8,.05,.16], { rad: .02 });
    for (const s of [-1,1]) { k.sph('#fff', [s*.36,.63,.83], [.03,.075,.075], { r: [0,s*-.62,0] }); k.sph('#16233f', [s*.375,.63,.85], [.025,.045,.045], { r: [0,s*-.62,0] }); }
    k.limb(W3, [-.44,.9,-.95], [-.5,.8,.3], .028, .028); k.sph('#e8323c', [-.43,.92,-1.08], [.035,.1,.18], { r: [.1,0,0] }); // remo
    t.sph((x,y,z) => z > .5 && Math.abs(x) < .28*(y+.8) ? '#e8424f' : SU, [0,.24,0], [.31,.4,.285], { seg: [26,16] }); for (const s of [-1,1]) t.sph('#e4e4e8', [s*.12,.36,.235], [.05,.17,.03], { r: [-.3,s*.35,s*.35] });
    t.sph('#e8323c', [.19,.38,.23], [.05,.05,.04]); t.sph('#ff6a74', [.19,.385,.26], [.028,.028,.02]); t.sph('#3aa845', [.2,.32,.235], [.02,.05,.02]);
    h.sph((x,y,z) => y < -.25 && z > 0 ? L : F, [0,.27,0], [.32,.33,.32], { seg: [24,16], g: .9 }); h.sph(F, [0,.36,.19], [.2,.18,.19], { g: .9 }); // melão
    h.limb(F, [0,.2,.25], [0,.215,.66], .115, .065, { s: [1.2,1,1], g: .9 }); h.limb(L, [0,.13,.22], [0,.155,.6], .09, .048, { s: [1.15,1,1], g: .9 });
    for (const s of [-1,1]) { h.tube('#8a2f55', [[s*.0,.17,.7],[s*.095,.172,.5],[s*.15,.19,.28],[s*.17,.24,.24]], .01, { seg: 8, rs: 4 }); h.sph('#ff5f96', [s*.215,.22,.2], [.05,.04,.04]); h.limb('#7a2748', [s*.1,.47,.29], [s*.21,.465,.23], .02, .013, { seg: 5 }); }
    // chapéu panamá
    a.lathe(SU, [[0,.25],[.13,.265],[.22,.24],[.245,.17],[.265,.02],[.42,.0],[.45,.02],[.43,-.02],[.25,-.03]], { seg: 24, s: [1,1,1.1], g: .1 }); a.cyl('#1d2a4f', [0,.055,0], .264, .272, .08, { s: [1,1,1.1], seg: 22, open: true }); a.sph('#e3e3dc', [0,.27,.0], [.05,.02,.16], { g: .05 }); a.sph('#ff5fa0', [-.27,.09,.05], [.02,.09,.05], { r: [.3,0,.3] });
    // nadadeira dorsal + cauda
    b.sph(F, [0,.2,-.02], [.045,.2,.13], { r: [-.5,0,0], g: .9 }); b.tube(F, [[0,-.16,.04],[0,-.12,-.2],[0,.02,-.38]], .12, { seg: 7, rs: 8, taper: t => 1 - t*.55, g: .9 }); for (const s of [-1,1]) b.sph(D, [s*.16,.07,-.45], [.19,.035,.1], { r: [.4,s*.45,s*.1], g: .9 });
    return { seat: [0,.54,-.18], neck: [0,.5,0], hub: '#1f7fd6', grip: '#ffd23a', kart: k, tor: t, head: h, s1: a, s1At: [0,.505,-.05], s1In: 'head', s2: b, s2At: [0,.28,-.27], s2In: 'tor',
      arm: { up: SU, paw: F, w: .95, el: .05, cuff: '#ffd23a' }, sh: [.27,.36,.03], eyes: { x: .205, y: .345, z: .235, r: .085, yaw: .5, iris: '#2a6fd0', lid: .36, lidC: '#e2719f', lidRoll: .1 }, sec: { s1: [.3,.22,.9], s2: [.35,.5,.3] }, hat: 1, bob: 1 };
  },
};
// geometrias especiais
import { BufferGeometry, BufferAttribute } from 'three';
function strip(nu, nv, f) { // grade u×v, dupla face
  const pos = [], idx = []; for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) pos.push(...f(i/nu, j/nv));
  const w = nv + 1; for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const a = i*w+j; idx.push(a, a+w, a+1, a+1, a+w, a+w+1); }
  const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
}
const halfLog = p => class { constructor() { // calha: casca fora, miolo dentro
  return strip(p.n(20), 2, (u, v) => { const o = u < .5, k = o ? u*2 : 2-u*2, a = Math.PI*(1.12 - k*1.24), r = o ? .47 : .4; return [Math.cos(a)*r*1.0, Math.sin(-a)*r*.82 + .1*0, (v-.5)*1.46]; }); } };
const canoe = p => class { constructor() {
  return strip(p.n(30), p.n(14), (u, v) => { const o = v < .5, k = o ? v*2 : 2-v*2, z = Math.sin((u-.5)*Math.PI), w = Math.pow(Math.max(0, 1 - Math.pow(Math.abs(z), 2.6)), .6)*.49 + .012, a = Math.PI*(1 - k), i = o ? 1 : .88, rise = Math.pow(Math.abs(z), 3)*.24;
    return [Math.cos(a)*w*i, .4 - Math.sin(a)*.38*i*(1-rise) + rise*(1-Math.sin(a)*.4) + (o ? 0 : .0), z*1.13]; }); } };
