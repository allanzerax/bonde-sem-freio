// LADEIRA DA ORLA — manhã de sol, casario no morro, calçadão e mar.
import * as THREE from 'three';
import { Kit, T, C, mix, smooth, noise, roadTex, board, chevron } from './kit.js';
import { SHOULDER } from '../track.js';
import { SKIN, palm, tree, bush, house, gantry, stand, hillRing, cloud } from './props.js';
const POP = ['#ff5c7a', '#ffd23f', '#2fb8ff', '#3fd07a', '#ff8a2f', '#b57bff', '#fff6e6'];
const WALL = ['#ff7f6b', '#ffc24a', '#4fc3e8', '#7fd98a', '#ff9ec4', '#f7e3b8', '#b99cff', '#ff9a4a', '#5ad1c0', '#f26d8d'];
export default function (track, q) {
  const k = new Kit(track, q, 11), r = k.r, sun = new THREE.Vector3(.45, .62, -.55).normalize();
  k.makeAtlas({
    largada: board('LADEIRA|DA ORLA', '#ff4f6d', '#fff', '#ffd23f'), seta: chevron('#ffd23f', '#e0304f'),
    coco: board('COCO GELADO|DO SEU TIÃO', '#1fa35b', '#fff', '#c8ff8a'), acai: board('AÇAÍ ATÔMICO', '#6a1fa0', '#ffe14a', '#ff7fd0'), pastel: board('PASTEL|DE VENTO', '#ffcf33', '#c22a1a', '#c22a1a'), mate: board('MATE & BISCOITO', '#ff7a2f', '#fff', '#ffe9b8'),
    freio: board('FREIO?|QUE FREIO?', '#1b4fa8', '#fff', '#8fd0ff'), rolima: board('OFICINA DO|ROLIMÃ TORTO', '#23303f', '#ffd23f', '#ff4f6d'), pousada: board('POUSADA|VISTA PRO MURO', '#0c9aa8', '#fff', '#fff'), chinelo: board('CHINELARIA|PÉ DIREITO', '#ff4f9a', '#fff', '#ffe14a'),
  });
  // calçadão com ondas-triângulo próprias (padrão "escama de peixe" amarelo/turquesa)
  const tex = roadTex((g, W, H, R) => { g.fillStyle = '#5f6673'; g.fillRect(0, 0, W, H); for (let i = 0; i < 5200; i++) { const v = 78 + R() * 46 | 0; g.fillStyle = `rgba(${v},${v + 6},${v + 18},.5)`; g.fillRect(R() * W, R() * H, 2 + R() * 3, 2 + R() * 3); } g.fillStyle = 'rgba(40,44,58,.16)'; for (const x of [.24, .42, .58, .76]) g.fillRect(W * x - 22, 0, 44, H); g.fillStyle = '#ffe07a'; for (const y of [0, .5]) g.fillRect(W / 2 - 6, H * y, 12, H * .27); g.fillStyle = '#fff'; g.fillRect(12, 0, 9, H); g.fillRect(W - 21, 0, 9, H); });
  const S2 = track.samples, sand = C('#f8dfa0'), beach = (i, sd) => S2[i].z < 14 && sd < 0 && S2[i].y < 5;
  const A = ['#fff3d6', '#19a9b8', '#ffc93f'];
  k.road({ tex, texLen: 14, curb: ['#ff4560', '#ffffff'], shoulder: '#e9d3ad', shoulder2: '#cfae82', skirt: '#c79a6e',
    shoulderPat: (i, sd) => { if (S2[i].y > 5.5) return null; const w = [0, 1, 2, 3, 2, 1][i % 6]; return [0, 1, 2, 3, 4, 5].map(j => A[Math.floor(((j + w) % 6) / 2)]); } });
  k.wallStrip(.95, .5, (i, sd) => beach(i, sd) ? ((i >> 1) % 4 === 3 ? null : ['#eef6f8', '#ffffff']) : [mix(WALL[(i / 9 | 0) % 10], '#7a4a5a', .25), WALL[(i / 9 | 0) % 10]]);
  const base = (x, z, y) => { const land = smooth(-14, 40, z), hill = 26 * smooth(20, 170, z) + noise(x * .018 + 5, z * .018) * 26 * smooth(40, 150, z) + 22 * smooth(170, 280, Math.abs(x)) * land; const sea = 2.6 - 5.6 * smooth(-14, -52, z) - 6 * smooth(-60, -120, z); return z < -10 ? sea : 2.2 + hill; };
  const g1 = C('#4fae4a'), g2 = C('#a5d957'), g3 = C('#c99a62');
  k.terrain(base, (x, z, y, d, n, h) => z < -9 ? mix('#ffe9b4', '#e8c07c', h * .35 + smooth(-40, -52, z) * .6) : mix(mix(g1, g2, n), g3, Math.max(smooth(.72, .8, n) * .5, d < 24 ? .25 : 0) + h * .08), { size: 560, cell: 8.5, cz: 50 });
  k.water(0, -330, 1500, 580, -.15, { deep: '#0a6fc2', shallow: '#38d6d2', foam: '#ffffff', shore: -44, amp: .35, espelho: 1 });
  k.sky([[-1, '#bfeaf5'], [-.02, '#d8f4f4'], [.08, '#9fe0f7'], [.35, '#3fb2f2'], [1, '#1673d6']], { sun, sunColor: '#fff3c4', sunSize: 55, halo: .7, disco: 4, nuv: { q: .5, luz: '#ffffff', som: '#a9c6de' } });
  k.far(k => { hillRing(k, 13, 420, 60, 150, '#5fae9a', '#8fd0b8'); for (const [x, z, a, h] of [[-250, -330, 46, 88], [-190, -370, 34, 52], [260, -400, 60, 70], [330, -330, 36, 118]]) { k.add(T.ball, x, -8, z, a, h, a * .9, '#3f9a78', { top: '#9adf9a' }); }
    for (let i = 0; i < 11; i++) { const a = r() * 6.283, d = 520 + r() * 100; cloud(k, Math.cos(a) * d, 110 + r() * 130, Math.sin(a) * d, 50 + r() * 45, '#cfeaf7', '#ffffff'); }
    for (const [x, z, c] of [[-120, -190, '#ff4f6d'], [70, -230, '#ffd23f'], [190, -170, '#fff'], [-20, -290, '#3fd07a']]) { k.box(x, -.6, z, 9, 1.8, 3, '#fff', { top: c }); k.add(T.prism, x + .4, 1.4, z, 7, 12, .15, c, { top: '#fff' }); k.box(x, 0, z, .2, 14, .2, '#8a5a35'); } });
  k.pads('#0f2f7a', '#39e8ff', '#ffd23f', '#ff4560'); k.startLine(); k.arrows('seta', '#fff6e6');
  gantry(k, { post: '#19a9b8', post2: '#fff3d6', cell: 'largada', lamp: '#ffe14a', deco: (k, w) => { for (let i = 0; i < 16; i++) k.add(T.tri, (i - 7.5) * w / 8, 7.7, .4, 1.2, 1, 1, POP[i % 6], { swayTip: .0, sway: .08 }); } });
  stand(k, .028, 1, 26, POP, SKIN); stand(k, .965, 1, 26, POP, SKIN);
  // casario: três fileiras subindo o morro
  const street = (every, lat, prob, s0, s1) => k.along(every, lat, (S, sd, i, x, z, ry) => { if (r() > prob * (.35 + .65 * k.den)) return; const w = 6 + r() * 2.6, d = 5.5 + r() * 2, f = 1 + (r() * 2.6 | 0); if (z < 14 || !k.claim(x, z, 4.6)) return; const y = lat < 12 ? S.y - .1 : lat > 20 ? k.ground(x, z) : Math.max(k.ground(x, z), S.y - 4); if (Math.abs(k.ground(x, z) - k.ground(x + 5, z)) + Math.abs(k.ground(x, z) - k.ground(x, z - 5)) > 7) return;
    k.put(x, y, z, ry + (r() - .5) * .14, k => { house(k, w, d, f, WALL[r() * 10 | 0], { roof: r() < .5 ? 'laje' : 'telha', roofC: r() < .7 ? '#dd6034' : '#c24a3a', door: POP[r() * 6 | 0], trim: '#fff8ea', near: lat < 20 }); if (lat < 12 && f > 1 && r() < .4) { const n = ['pastel', 'acai', 'rolima', 'pousada', 'chinelo', 'mate'][r() * 6 | 0]; k.sign(0, 3.1, d / 2 + .2, 4.6, 2, n); k.add(T.box, 0, 1.95, d / 2 + .9, w * .8, .12, 1.7, POP[r() * 6 | 0], { rx: .3 }); } }); }, s0, s1);
  street(9.6, SHOULDER + 5.2, .92, .10, .80); street(10.5, SHOULDER + 14.5, .85, .1, .82); street(12, SHOULDER + 25, .8, .1, .82); street(13, SHOULDER + 37, .7, 0, 1); street(14, SHOULDER + 50, .6, 0, 1);
  // orla
  k.along(15, SHOULDER + 3.2, (S, sd, i, x, z) => { if (S.y < 5.5 && z < 20 && k.claim(x, z, 1)) palm(k, x, Math.min(S.y, k.ground(x, z) + .3), z, 7.5 + r() * 2.5); }, 0, 1);
  const kiosk = (s, cell, c) => { const S = track.at(s), p = track.at(s, -(S.hw + SHOULDER + 7)); if (!k.claim(p.x, p.z, 1)) return; k.put(p.x, S.y - .6, p.z, Math.atan2(p.rx, p.rz), k => { k.box(0, -4, 0, 6.4, 4.2, 5, '#b98a5a'); k.box(0, .2, -.6, 5, 1.2, 3, c, { top: '#fff' }); for (const a of [-1, 1]) for (const b of [-1, 1]) k.box(a * 2.6, .2, b * 1.8, .18, 3.1, .18, '#8a5a35'); for (let i = 0; i < 8; i++) k.box((i - 3.5) * .85, 3.2, 0, .85, .22, 5.6, i & 1 ? '#fff' : c); k.sign(0, 4.5, 2.6, 5.4, 2.1, cell); k.box(0, 3.5, 2.5, 5.7, 2, .12, '#fff'); for (let i = 0; i < 4; i++) k.ball(-1.6 + i, 1.7, -.2, .36, '#3aa648'); }); };
  kiosk(.055, 'coco', '#1fa35b'); kiosk(.09, 'acai', '#8a3fd0'); kiosk(.925, 'mate', '#ff7a2f'); kiosk(.985, 'pastel', '#ffcf33');
  for (let i = 0; i < 120 * k.den; i++) { const x = -190 + r() * 400, z = -25 - r() * 17; if (!k.claim(x, z, 2)) continue; const c = POP[r() * 6 | 0], y = k.ground(x, z); k.put(x, y, z, r() * 6, k => { k.box(0, -.3, 0, .1, 2.9, .1, '#fff'); k.add(T.cone, 0, 2.1, 0, 1.8, .8, 1.8, c, { top: '#fff' }); if (q) { k.box(1.2, .15, .4, .8, .12, 1.9, POP[r() * 6 | 0]); k.fan(0, 0, 0, 0, POP, SKIN); } }); }
  for (const [s, sd, cell] of [[.17, -1, 'freio'], [.45, 1, 'rolima'], [.58, -1, 'pousada'], [.76, 1, 'chinelo']]) { const S = track.at(s), p = track.at(s, sd * (S.hw + SHOULDER + 6)); k.put(p.x, p.y, p.z, S.heading + Math.PI - sd * -.5, k => { for (const e of [-1, 1]) k.box(e * 2.6, -4, -.15, .3, 7.4, .3, '#8a5a35'); k.box(0, 3, -.12, 7.4, 3.7, .14, '#fff'); k.sign(0, 4.85, 0, 7, 3.4, cell); }); }
  for (let i = 0; i < 260 * k.den; i++) { const x = -230 + r() * 470, z = 22 + r() * 250; if (k.claim(x, z, 2.4)) (r() < .75 ? tree(k, x, k.ground(x, z), z, 1 + r() * .7, '#1f8a45', r() < .16 ? '#ff7fc0' : '#8fdc55') : palm(k, x, k.ground(x, z), z, 7)); }
  k.along(6, SHOULDER + 2, (S, sd, i, x, z) => { if (S.y > 5 && r() < .55 && k.free(x, z, -1.5)) bush(k, x, S.y - .1, z, .75, '#1f8a45', r() < .5 ? '#ff6fae' : '#a5e05a'); });
  // varais de lâmpada/bandeira cruzando a ladeira (a 9 m)
  for (const s of [.2, .24, .385, .52, .66, .71]) { const S = track.at(s), w = S.hw + SHOULDER + 1.2, a = track.at(s, -w), b = track.at(s, w); k.at(S.x, S.z); for (const p of [a, b]) k.box(p.x, p.y - 2, p.z, .3, 13, .3, '#fff3d6'); const n = 18; for (let i = 0; i < n; i++) { const u = (i + .5) / n, y = S.y + 10.9 - 1.7 * 4 * u * (1 - u), x = a.x + (b.x - a.x) * u, z = a.z + (b.z - a.z) * u; k.add(T.tri, x, y - 1.05, z, 1.1, 1.05, 1, POP[i % 6], { ry: S.heading, sway: .12 }); } for (let i = 0; i < 8; i++) { const f = u => [a.x + (b.x - a.x) * u, S.y + 10.9 - 6.8 * u * (1 - u), a.z + (b.z - a.z) * u]; k.tube(...f(i / 8), ...f((i + 1) / 8), .04, '#5a4a55'); } }
  k.build();
  // pipas
  const kite = k.loose(k => { k.add(T.cone4, 0, 0, 0, 2.2, 1.5, .12, '#fff'); k.add(T.cone4, 0, 0, 0, 2.2, 1.9, .12, '#ffffff', { rx: Math.PI }); for (let i = 0; i < 6; i++) k.box(Math.sin(i) * .2, -2.4 - i * .55, 0, .35, .3, .05, i & 1 ? '#fff' : '#ffb0b0'); });
  const kp = Array.from({ length: [6, 12, 18][q] }, () => [-160 + r() * 320, 34 + r() * 26, 10 + r() * 150, r() * 6]);
  const ki = k.inst(kite, new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }), kp.length, (i, t, o) => { const p = kp[i]; o.position.set(p[0] + Math.sin(t * .5 + p[3]) * 8, p[1] + Math.sin(t * .9 + p[3] * 2) * 3, p[2] + Math.cos(t * .4 + p[3]) * 6); o.rotation.set(.35, p[3] + Math.sin(t) * .3, Math.sin(t * 1.4 + p[3]) * .5); o.scale.setScalar(1.25); }); kp.forEach((_, i) => ki.setColorAt(i, C(POP[i % 6])));
  // gaivotas
  const wing = k.loose(k => { for (const e of [-1, 1]) k.add(T.tri, e * .8, 0, 0, .8, 1.7, 1, '#fff', { rz: -e * 1.5, rx: 0, ry: 0 }); k.add(T.ball0, 0, 0, 0, .25, .2, .6, '#fff'); });
  const gp = Array.from({ length: [4, 8, 12][q] }, () => [r() * 300 - 150, 16 + r() * 12, -40 - r() * 60, r() * 6]);
  k.inst(wing, new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }), gp.length, (i, t, o) => { const p = gp[i], a = t * .35 + p[3]; o.position.set(p[0] + Math.cos(a) * 26, p[1] + Math.sin(t + i) * 1.4, p[2] + Math.sin(a) * 18); o.rotation.set(0, -a, .4); o.scale.set(1, 1 + Math.sin(t * 7 + i) * .6, 1); });
  k.poeira(150, '#ffffff', 26, [1.6, .1, .5], { a: .5 });
  return k.world({ cor: { con: 1.06, sat: 1.18, som: [.93, .99, 1.09], luz: [1.04, 1.01, .95] }, luz: { vol: .22, esp: .3 }, fog: new THREE.Fog('#c4ecf4', 160, 620), background: C('#9fe0f7').clone(), envLight: { sky: '#cfeeff', ground: '#d9b98a', hemi: 1.55, sun: '#fff0cf', sunI: 2.3 }, sunDir: sun, minimapColor: '#19b5e6' });
}
