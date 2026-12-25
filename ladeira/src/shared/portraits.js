// Retratos e ícones vetoriais (canvas 2D, espaço lógico 100×100). Sem dependências.
const INK = '#2a1f33', TAU = Math.PI*2;
let c;
const shade = (h, k) => { const n = parseInt(h.slice(1), 16), f = v => Math.max(0, Math.min(255, Math.round(k < 0 ? v*(1+k) : v + (255-v)*k))); return `rgb(${f(n>>16)},${f(n>>8&255)},${f(n&255)})`; };
function fin(fill, lw, y0, y1) { // pinta com volume (claro em cima, escuro embaixo) e contorno
  if (fill) { if (fill[0] === '#' && y1 !== undefined) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, shade(fill, .2)); g.addColorStop(.45, fill); g.addColorStop(1, shade(fill, -.2)); c.fillStyle = g; } else c.fillStyle = fill; c.fill(); }
  if (lw) { c.lineWidth = lw; c.strokeStyle = INK; c.stroke(); }
}
function E(x, y, rx, ry, fill, lw = 2.4, rot = 0) { c.beginPath(); c.ellipse(x, y, rx, ry, rot, 0, TAU); fin(fill, lw, y-ry, y+ry); }
function F(x, y, rx, ry, fill, rot = 0) { c.beginPath(); c.ellipse(x, y, rx, ry, rot, 0, TAU); c.fillStyle = fill; c.fill(); }
function PA(d, fill, lw = 2.4, y0, y1) { const p = new Path2D(d); if (fill) { if (fill[0] === '#' && y1 !== undefined) { const g = c.createLinearGradient(0,y0,0,y1); g.addColorStop(0, shade(fill,.2)); g.addColorStop(.45, fill); g.addColorStop(1, shade(fill,-.2)); c.fillStyle = g; } else c.fillStyle = fill; c.fill(p); } if (lw) { c.lineWidth = lw; c.strokeStyle = INK; c.stroke(p); } return p; }
function L(d, col = INK, lw = 2.4) { c.lineWidth = lw; c.strokeStyle = col; c.stroke(new Path2D(d)); }
function clip(d, fn) { c.save(); c.clip(new Path2D(d)); fn(); c.restore(); }
function shine(x, y, rx, ry, rot = -.5, a = .45) { F(x, y, rx, ry, `rgba(255,255,255,${a})`, rot); }
function eye(x, y, r, iris, dx = 0, lid, lidC) {
  E(x, y, r*.86, r*1.1, '#ffffff', 2); F(x+dx, y+r*.05, r*.56, r*.76, iris); F(x+dx, y+r*.08, r*.36, r*.52, '#1c1622'); F(x+dx-r*.18, y-r*.26, r*.19, r*.22, '#fff'); F(x+dx+r*.2, y+r*.34, r*.1, r*.1, '#fff');
  if (lid) { c.save(); c.beginPath(); c.ellipse(x, y, r*.86, r*1.1, 0, 0, TAU); c.clip(); c.fillStyle = lidC; c.fillRect(x-r, y-r*1.2, r*2, r*2.4*lid); c.restore(); L(`M${x-r*.86} ${y-r*1.2+r*2.4*lid} L${x+r*.86} ${y-r*1.2+r*2.4*lid}`, INK, 2); c.beginPath(); c.ellipse(x, y, r*.86, r*1.1, 0, 0, TAU); fin(null, 2); }
}
function setup(ctx, size) { c = ctx; c.save(); c.scale(size/100, size/100); c.lineJoin = c.lineCap = 'round'; }

const P = {
  capi() {
    PA('M20 100 Q22 80 50 80 Q78 80 80 100 Z', '#b9794a', 2.4, 78, 104); for (let i = 0; i < 7; i++) E(29+i*7, 84+Math.sin(i/6*Math.PI)*6, 3.6, 3.6, '#fff8ea', 1.6);
    E(17, 47, 7, 8, '#8f5834', 2.4, -.4); E(83, 47, 7, 8, '#8f5834', 2.4, .4);
    PA('M16 50 Q14 26 50 26 Q86 26 84 50 L82 68 Q80 86 50 86 Q20 86 18 68 Z', '#b9794a', 2.6, 26, 90);
    PA('M29 60 Q30 50 50 50 Q70 50 71 60 L72 71 Q70 82 50 82 Q30 82 28 71 Z', '#8f5834', 2.2, 48, 88); F(41, 60, 3.2, 4.6, '#2e1a12', .15); F(59, 60, 3.2, 4.6, '#2e1a12', -.15);
    PA('M46 74 h8 v5 q-4 2 -8 0 Z', '#ffffff', 1.6); L('M37 71 Q43 77 50 73 Q57 77 63 71', INK, 2.2);
    F(23, 64, 4.5, 3, '#ff9a86'); F(77, 64, 4.5, 3, '#ff9a86'); eye(30, 49, 7, '#5a3620', 1, .47, '#a56a3f'); eye(70, 49, 7, '#5a3620', -1, .47, '#a56a3f');
    const cap = 'M14 38 Q12 6 50 6 Q88 6 86 38 Q50 28 14 38 Z'; PA(cap, '#fff4ea', 0); clip(cap, () => { for (const [a,b,d,e] of [[8,24,30,42],[33,44,45,55],[56,67,58,70]]) PA(`M${a} 42 Q${a+10} 14 ${d+10} 4 L${e} 4 Q${b+4} 16 ${b} 42 Z`, '#ff7fa8', 0); PA('M80 42 Q80 16 62 4 L74 4 Q96 18 94 42 Z', '#ff7fa8', 0); }); PA(cap, null, 2.6); shine(34, 15, 11, 4);
    for (let i = 0; i < 9; i++) { const x = 14+i*9; E(x, 38-Math.sin(i/8*Math.PI)*6, 6, 4.6, '#ff7fa8', 2); }
    for (let i = 0; i < 5; i++) { const a = i/5*TAU; E(75+Math.cos(a)*6, 24+Math.sin(a)*6, 4.6, 4.6, '#ffffff', 1.6); } E(75, 24, 4, 4, '#ffc83d', 1.6);
  },
  tuca() {
    PA('M24 100 Q24 82 48 82 Q72 82 74 100 Z', '#24222e', 2.4); PA('M28 88 Q47 98 68 87 L66 95 Q48 103 30 95 Z', '#ff4f5e', 2.2, 86, 100); PA('M44 94 l-6 8 h14 Z', '#e23a4c', 2);
    for (const [d, k] of [['M40 24 Q32 12 24 11 Q30 18 34 27 Z','#24222e'],['M44 22 Q40 6 34 2 Q36 14 38 24 Z','#ff4f5e'],['M48 21 Q50 8 46 1 Q43 10 42 22 Z','#24222e']]) PA(d, k, 2);
    E(42, 54, 32, 34, '#2b2937', 2.6); clip('M10 54 a32 34 0 1 0 64 0 a32 34 0 1 0 -64 0', () => F(48, 78, 27, 28, '#fff4d8')); c.beginPath(); c.ellipse(42, 54, 32, 34, 0, 0, TAU); fin(null, 2.6); shine(28, 32, 9, 5);
    E(25, 47, 11, 12.5, '#1fb6ff', 2); E(56, 46, 12.5, 13.5, '#1fb6ff', 2); eye(26, 47, 7.4, '#1b5fa8', 1.5); eye(57, 46, 8.6, '#1b5fa8', 1.5);
    PA('M38 68 Q58 84 82 78 Q86 84 74 87 Q48 90 36 74 Z', '#f4731a', 2.2, 68, 90); const b = 'M33 62 Q34 48 54 47 Q92 46 97 78 Q97 85 90 82 Q80 72 62 72 Q42 74 33 62 Z'; PA(b, '#ff8f1f', 0, 46, 82); clip(b, () => { PA('M33 58 Q50 44 84 56 L80 40 L30 40 Z', '#ffd23a', 0); PA('M84 50 Q78 64 82 90 L100 90 V44 Z', '#e8323c', 0); PA('M89 52 Q84 68 87 90 L102 90 V44 Z', '#2a2030', 0); }); PA(b, null, 2.6); shine(56, 53, 12, 3, .05, .6);
  },
  caramelo() {
    PA('M22 100 Q22 82 50 82 Q78 82 78 100 Z', '#e2a04f', 2.4, 80, 104); PA('M24 88 Q50 97 76 88 L74 95 Q50 103 26 95 Z', '#e8323c', 2.2, 86, 102); PA('M36 95 L64 95 L50 112 Z', '#e8323c', 2.2);
    PA('M42 22 Q38 12 42 8 Q46 12 47 19 Q48 8 53 4 Q55 12 54 20 Q58 13 63 13 Q61 20 58 25 Z', '#e2a04f', 2.2);
    E(50, 52, 34, 34, '#e2a04f', 2.6); clip('M16 52 a34 34 0 1 0 68 0 a34 34 0 1 0 -68 0', () => { F(69, 44, 15, 18, '#9c6230', .3); F(50, 28, 6, 16, '#f7dcae'); });
    PA('M24 26 Q4 24 5 52 Q6 72 17 70 Q26 66 26 46 Q28 34 24 26 Z', '#e2a04f', 2.6, 24, 74); PA('M76 26 Q96 24 95 52 Q94 72 83 70 Q74 66 74 46 Q72 34 76 26 Z', '#9c6230', 2.6, 24, 74);
    E(50, 69, 21, 16, '#f7dcae', 2.2); eye(35, 47, 9, '#6b3d1c', 1); eye(65, 47, 9, '#6b3d1c', -1); L('M28 33 Q34 29 40 32', '#7a4a22', 3); L('M60 32 Q66 29 72 33', '#4e2c14', 3);
    PA('M52 74 Q51 88 58 89 Q65 88 63 74 Z', '#ff7d92', 2, 74, 90); L('M57.500 77 v6', '#d94f68', 1.6); L('M50 66 V72 M37 71 Q42 79 50 72 Q58 79 65 71', INK, 2.4); PA('M41 60 Q42 55 50 55 Q58 55 59 60 Q57 67 50 68 Q43 67 41 60 Z', '#2b1d1a', 0); shine(47, 58, 3.6, 1.8, -.1, .8); shine(34, 27, 8, 3.6);
  },
  pintada() {
    PA('M22 100 Q22 82 50 82 Q78 82 78 100 Z', '#f7a823', 2.4, 80, 104); PA('M26 86 Q50 97 74 86 L73 94 Q50 104 27 94 Z', '#8a3df0', 2.2, 86, 102);
    for (const s of [-1,1]) { E(50+s*27, 21, 12, 12, '#f7a823', 2.6); F(50+s*27, 22, 6.5, 7, '#ff9fb0'); }
    E(50, 52, 36, 33, '#f7a823', 2.6); E(20, 64, 11, 10, '#f7a823', 0); E(80, 64, 11, 10, '#f7a823', 0);
    const ro = (x,y,r,a) => { F(x, y, r*.8, r*.7, '#c9701c'); c.beginPath(); c.arc(x, y, r, a, a+4.4); c.lineWidth = 2.5; c.strokeStyle = '#3a2118'; c.stroke(); }; ro(27,31,4.4,1); ro(73,31,4.4,3); ro(19,50,3.6,2); ro(81,50,3.6,0); ro(21,67,3.8,5); ro(79,67,3.8,2.6); for (const x of [-7,0,7]) F(50+x, 27-Math.abs(x)*-.25, 1.9, 4.4, '#3a2118', x*.03);
    F(36, 35, 6, 3.4, '#fff0cf', -.2); F(64, 35, 6, 3.4, '#fff0cf', .2); E(50, 77, 10, 7, '#fff0cf', 2); E(40.500, 69, 12, 9.5, '#fff0cf', 2.2); E(59.500, 69, 12, 9.5, '#fff0cf', 2.2); F(50, 67, 6, 7, '#fff0cf');
    for (const s of [-1,1]) { const x = 50+s*15; eye(x, 49, 9.5, '#2fae5e', -s, .34, '#b45cff'); L(`M${x+s*7} 43 l${s*7} -5 M${x+s*8} 47 l${s*8} -2 M${x+s*4} 40 l${s*4} -6`, INK, 2.4); for (const q of [[6,68],[10,71],[13,67]]) F(50+s*q[0], q[1], 1.1, 1.1, '#3a2118'); }
    PA('M43 60 Q50 56 57 60 Q55 67 50 68 Q45 67 43 60 Z', '#ff6f8e', 2); L('M50 68 V72 M43 74 Q47 78 50 73 Q53 78 57 74', INK, 2.2); c.beginPath(); c.arc(88, 33, 6, 0, TAU); c.lineWidth = 5; c.strokeStyle = INK; c.stroke(); c.lineWidth = 2.6; c.strokeStyle = '#ffd23a'; c.stroke();
  },
  neide() {
    PA('M16 100 Q18 84 50 84 Q82 84 84 100 Z', '#7a4fd0', 2.4, 82, 104); for (const [x,y] of [[26,95],[40,97],[60,97],[74,95]]) { F(x,y,3,3,'#fff'); F(x,y,1.3,1.3,'#ffd23a'); } PA('M32 85 Q50 96 68 85 Q66 92 50 95 Q34 92 32 85 Z', '#fff8ea', 2);
    E(50, 48, 37, 34, '#c9bfe0', 2.6); E(16, 60, 5, 8, '#e9ae86', 2.2); E(84, 60, 5, 8, '#e9ae86', 2.2); E(16, 71, 3.6, 3.6, '#3fd0ff', 1.8); E(84, 71, 3.6, 3.6, '#3fd0ff', 1.8);
    PA('M18 54 Q22 38 50 38 Q78 38 82 54 Q84 88 50 89 Q16 88 18 54 Z', '#e9ae86', 2.4, 36, 92); F(28, 73, 6, 4, '#f58f86'); F(72, 73, 6, 4, '#f58f86');
    for (const s of [-1,1]) { eye(50+s*15, 58, 8, '#4a78c9', -s, .24, '#d99a74'); c.beginPath(); c.arc(50+s*15, 58, 12, 0, TAU); fin(null, 5.4); c.lineWidth = 3; c.strokeStyle = '#2fd0b0'; c.stroke(); L(`M${50+s*8} 43 Q${50+s*15} 39 ${50+s*22} 43`, '#a99cc9', 3); } L('M47 57 h6', INK, 5); L('M47 57 h6', '#2fd0b0', 2.8);
    PA('M46 66 Q43 73 50 73 Q57 73 54 66', '#e9ae86', 0); L('M45.500 69 Q45 73 50 73 Q55 73 54.500 69', INK, 2); PA('M40 77 Q50 87 60 77 Q50 80 40 77 Z', '#a33a3a', 2);
    const R = (x,y,w,r,k) => { c.save(); c.translate(x,y); c.rotate(r); c.beginPath(); c.rect(-w/2,-6.5,w,13); fin('#ddd4f0', 2.2, -7, 7); L(`M${-w/4} -5 v10 M0 -5 v10 M${w/4} -5 v10`, '#a99cc9', 1.4); for (const s of [-1,1]) E(s*w/2, 0, 3.4, 8.4, k, 2.2); c.restore(); };
    R(16,37,18,-1.05,'#46c8ff'); R(84,37,18,1.05,'#46c8ff'); R(28,22,19,-.62,'#ff6fb5'); R(72,22,19,.62,'#ff6fb5'); R(50,29,26,0,'#ffb02e'); R(50,12,28,0,'#ff6fb5');
  },
  ze() {
    PA('M14 100 Q16 84 50 84 Q84 84 86 100 Z', '#ff9a1f', 2.4, 82, 104); PA('M40 84 L50 100 L60 84 Z', '#f2f0ea', 2); L('M26 90 V100 M74 90 V100', '#e8ffb0', 5);
    E(18, 62, 6, 9, '#9a5c38', 2.2); E(82, 62, 6, 9, '#9a5c38', 2.2); PA('M20 50 Q20 90 50 91 Q80 90 80 50 Q50 34 20 50 Z', '#9a5c38', 2.4, 40, 94);
    PA('M20 56 Q20 74 27 80 Q30 72 27 58 Z M80 56 Q80 74 73 80 Q70 72 73 58 Z', '#2a1a14', 0); PA('M39 84 Q50 78 61 84 Q60 97 50 97 Q40 97 39 84 Z', '#2a1a14', 0);
    eye(36, 59, 8.6, '#3a2010', 1); eye(64, 59, 8.6, '#3a2010', -1); L('M27 47 Q35 43 43 47', '#2a1a14', 4); L('M57 45 Q65 41 73 47', '#2a1a14', 4); E(50, 67, 5.6, 5, '#9a5c38', 0); L('M45 68 Q50 73 55 68', INK, 2); PA('M36 74 Q50 78 64 74 Q61 85 50 85 Q39 85 36 74 Z', '#ffffff', 2.2);
    const h = 'M12 48 Q8 6 50 6 Q92 6 88 48 Q70 38 50 38 Q30 38 12 48 Z'; PA(h, '#ff3d4f', 0, 4, 52); clip(h, () => { c.fillStyle = '#fff'; c.fillRect(40, 0, 20, 50); }); PA(h, null, 2.8); shine(28, 16, 9, 4.5); L('M14 50 Q18 72 32 86 M86 50 Q82 72 68 86', '#2b2f3a', 2.6);
    PA('M22 24 Q50 17 78 24 Q82 32 77 38 Q64 40 56 34 Q50 31 44 34 Q36 40 23 38 Q18 32 22 24 Z', '#2b2f3a', 2.2); PA('M26 26 Q38 23 46 24 Q46 32 36 35 Q24 36 26 26 Z M74 26 Q62 23 54 24 Q54 32 64 35 Q76 36 74 26 Z', '#6ff0ff', 1.6); shine(33, 28, 5, 1.8, -.2, .8); shine(61, 27, 5, 1.8, .1, .8);
  },
  juca() {
    PA('M12 100 Q14 82 50 82 Q86 82 88 100 Z', '#3fb457', 2.4, 80, 104); for (let i = 0; i < 9; i++) E(20+i*7.5, 86+Math.sin(i/8*Math.PI)*9, 5.4, 5.4, ['#ffd23a','#ff5fa0','#ffffff','#ff8a1f'][i%4], 1.8);
    E(50, 42, 33, 27, '#3fb457', 2.6); E(31, 25, 14, 15, '#3fb457', 2.6); E(69, 25, 14, 15, '#3fb457', 2.6); F(50, 24, 13, 9, '#3fb457');
    for (const y of [17,27]) PA(`M45 ${y+6} L50 ${y-4} L55 ${y+6} Z`, '#237a3d', 1.8);
    PA('M20 62 Q20 87 50 87 Q80 87 80 62 Z', '#e6f0a0', 2.4, 60, 90); PA('M26 64 Q50 78 74 64 L70 76 Q50 84 30 76 Z', '#a83248', 0); F(50, 77, 12, 5, '#ff7d92');
    PA('M14 58 Q14 42 32 43 Q50 48 68 43 Q86 42 86 58 Q86 71 72 69 Q50 64 28 69 Q14 71 14 58 Z', '#45bd5e', 2.6, 40, 74); for (const x of [22,31,40,60,69,78]) PA(`M${x-3.4} ${68-Math.abs(x-50)*-.02} l3.400 7.500 l3.400 -7.500 Z`, '#ffffff', 1.7);
    F(37, 50, 3, 2.3, '#1d4a2a', .3); F(63, 50, 3, 2.3, '#1d4a2a', -.3); F(18, 52, 0, 0, '#000'); F(23, 58, 4, 3, 'rgba(180,255,170,.5)'); F(77, 58, 4, 3, 'rgba(180,255,170,.5)');
    eye(32, 26, 9.4, '#e0a010', 2, .4, '#2f9447'); eye(68, 26, 9.4, '#e0a010', -2, .4, '#2f9447'); shine(24, 14, 5, 2.4);
  },
  beto() {
    PA('M16 100 Q18 84 48 84 Q80 84 82 100 Z', '#fbfbf6', 2.4, 82, 106); PA('M40 85 L48 100 L56 85 Z', '#e8424f', 2); L('M34 85 L43 100 M62 85 L53 100', INK, 2); E(70, 92, 4.6, 4.6, '#e8323c', 1.8); F(70, 91, 2, 1.6, '#ff8a90');
    E(46, 56, 32, 32, '#f58ab5', 2.6); clip('M14 56 a32 32 0 1 0 64 0 a32 32 0 1 0 -64 0', () => F(50, 86, 27, 16, '#ffd6e4')); c.beginPath(); c.ellipse(46, 56, 32, 32, 0, 0, TAU); fin(null, 2.6);
    PA('M42 74 Q62 84 86 78 Q92 82 84 85 Q58 91 42 80 Z', '#ffd6e4', 2.2, 72, 90); PA('M40 68 Q46 56 62 60 Q82 66 93 71 Q98 76 91 79 Q66 82 46 77 Q39 75 40 68 Z', '#f796bd', 2.4, 56, 84); shine(66, 65.500, 10, 2, .22, .6); L('M36 72 Q32 70 30 66', INK, 2.4); F(29, 74, 5.500, 3.400, '#ff5f96');
    eye(33, 53, 8.4, '#2a6fd0', 1.6, .36, '#e2719f'); eye(62, 52, 8.4, '#2a6fd0', 1.6, .36, '#e2719f'); L('M23 41 Q31 36 40 41', '#7a2748', 3.2); L('M55 39 Q63 34 71 40', '#7a2748', 3.2);
    PA('M20 32 Q18 8 32 7 Q46 12 60 6 Q76 8 74 31 Z', '#fbfbf6', 2.6, 2, 40); PA('M19.500 23 Q46 31 74.500 22 L74 32 Q46 40 20 33 Z', '#1d2a4f', 2); PA('M3 32 Q24 38 46 37 Q74 37 92 28 Q98 33 88 38 Q66 47 44 46 Q18 46 5 38 Q0 34 3 32 Z', '#fbfbf6', 2.6, 28, 50); PA('M69 27 Q78 14 80 9 Q84 20 76 29 Z', '#ff5fa0', 2);
  },
};
export function drawPortrait(ctx, id, size) { setup(ctx, size); P[id] && P[id](); c.restore(); }

function brolly(cs, x, y, r, h) {
  const n = cs.length, tp = [x, y-h], pts = []; for (let i = 0; i <= n; i++) pts.push(x - r + 2*r*(.5 - .5*Math.cos(i/n*Math.PI)));
  for (let i = 0; i < n; i++) { const a = pts[i], b = pts[i+1], ca = x+(a-x)*.93, cb = x+(b-x)*.93, m = (a+b)/2; PA(`M${tp[0]} ${tp[1]} C${ca} ${tp[1]+h*.12} ${a} ${y-h*.4} ${a} ${y} Q${m} ${y-6} ${b} ${y} C${b} ${y-h*.4} ${cb} ${tp[1]+h*.12} ${tp[0]} ${tp[1]} Z`, cs[i], 2.2, y-h, y+8); }
}
const I = {
  cafe() {
    E(50, 84, 36, 9, '#ffffff', 2.8); PA('M26 36 L32 78 Q34 86 50 86 Q66 86 68 78 L74 36 Z', '#f6e2cb', 0); PA('M27.500 46 L32 78 Q34 86 50 86 Q66 86 68 78 L72.500 46 Z', '#7a4022', 0, 40, 92); F(50, 46, 22.5, 5, '#d9a06e'); L('M36 52 L39 80 M45 53 L46 83 M55 53 L54 83 M64 52 L61 80', 'rgba(255,236,215,.55)', 2.6); PA('M26 36 L32 78 Q34 86 50 86 Q66 86 68 78 L74 36', null, 3); E(50, 36, 24, 5.5, null, 3);
    for (const x of [38,50,62]) { const d = `M${x} 29 q-7 -6 0 -12 q6 -5 1 -11`; L(d, INK, 6.4); L(d, '#ffffff', 3.4); }
  },
  termica() {
    L('M28 34 Q8 34 10 56 Q12 76 28 74', INK, 9); L('M28 34 Q8 34 10 56 Q12 76 28 74', '#4a5060', 4.4); PA('M28 38 H76 V84 Q76 94 52 94 Q28 94 28 84 Z', '#e0343f', 3, 30, 100); PA('M28 58 Q52 64 76 58 V69 Q52 75 28 69 Z', '#ffd02e', 2.4); PA('M28 38 Q30 26 52 26 L78 26 L90 22 L86 32 L76 38 Q52 44 28 38 Z', '#dfe5ec', 3, 20, 46); PA('M38 26 L40 10 Q52 5 64 10 L66 26 Q52 31 38 26 Z', '#2b2f3a', 2.8); shine(37, 50, 3, 6, .05, .6); shine(37, 80, 3, 5, .05, .5); shine(47, 14, 4, 1.8, 0, .4);
    c.font = '900 17px sans-serif'; c.textAlign = 'center'; c.lineWidth = 4; c.strokeStyle = INK; c.strokeText('×3', 57, 89); c.fillStyle = '#fff'; c.fillText('×3', 57, 89);
  },
  chinelo() {
    c.translate(50,50); c.rotate(.6); c.translate(-50,-50); const s = 'M50 6 C72 6 78 28 72 48 C68 62 70 72 67 82 C63 97 37 97 33 82 C30 72 32 62 28 48 C22 28 28 6 50 6 Z';
    c.save(); c.translate(4,4); PA(s, '#1f7fd6', 3); c.restore(); PA(s, '#35c4ff', 3, 0, 110); L('M38 78 Q50 84 62 78 M37 71 Q50 77 63 71', 'rgba(255,255,255,.55)', 2.4); for (const d of ['M50 24 Q34 34 31 58','M50 24 Q66 34 69 58']) { L(d, INK, 11.5); L(d, '#ff3d4f', 7); } E(50, 23, 5.4, 5.4, '#ffd02e', 2.4); shine(38, 17, 5, 2.6);
  },
  coco() {
    E(50, 53, 38, 37, '#7a4a28', 3); clip('M12 53 a38 37 0 1 0 76 0 a38 37 0 1 0 -76 0', () => { L('M10 40 Q30 20 60 14 M8 58 Q20 34 52 24 M12 74 Q18 52 34 42 M92 44 Q84 28 68 20 M94 60 Q90 44 78 34 M30 92 Q22 82 22 72 M72 92 Q84 82 86 68', '#a87443', 2.6); }); for (const [x,y] of [[41,50],[60,50],[50,65]]) { F(x, y, 6, 7, '#2f1a0e'); shine(x-1.6, y-2.4, 1.6, 1.8, 0, .5); }
    L('M50 16 Q46 8 38 7 M52 16 Q54 7 60 5 M55 17 Q62 11 69 12', '#5a3418', 3); shine(32, 32, 9, 5);
  },
  jaca() {
    PA('M6 84 Q8 74 26 77 Q50 72 74 77 Q95 74 94 85 Q92 95 70 92 Q50 98 30 93 Q8 95 6 84 Z', '#ffc52e', 2.8, 72, 100); L('M50 14 Q50 6 58 3', INK, 9); L('M50 14 Q50 6 58 3', '#7d5a2c', 4.6); let d = ''; for (let i = 0; i < 44; i++) { const a = i/44*TAU, r = i%2 ? 1 : 1.13; d += (i ? 'L' : 'M') + (50+Math.cos(a)*33*r).toFixed(1) + ' ' + (48+Math.sin(a)*35*r).toFixed(1); } PA(d+'Z', '#a9b52e', 2.8, 10, 90);
    for (let y = 0; y < 6; y++) for (let x = 0; x < 6; x++) { const X = 22+x*11+(y%2)*5.5, Y = 24+y*10; if (((X-50)/28)**2+((Y-48)/30)**2 < 1) PA(`M${X-3.6} ${Y+3} L${X} ${Y-3.6} L${X+3.6} ${Y+3} Z`, '#d3dc55', 1.2); } PA('M40 40 Q56 30 66 48 Q70 66 56 71 Q42 70 38 56 Q36 46 40 40 Z', '#ffdf6b', 2.4); for (const [x,y] of [[48,46],[58,50],[49,59],[58,63]]) E(x, y, 5, 6, '#ff9f1a', 1.6);
  },
  guarda() { L('M50 40 V92', INK, 8); L('M50 40 V92', '#fdf6e4', 4); E(50, 91, 17, 5, '#e9d6a6', 2.6); brolly(['#ff5a4a','#ffe23d','#ff5a4a','#ffe23d','#ff5a4a'], 50, 56, 43, 44); E(50, 11, 4.4, 4.4, '#ffe23d', 2.2); shine(33, 28, 7, 3.6, -.8); },
  frevo() { c.translate(50,50); c.rotate(.28); c.translate(-50,-50); L('M50 40 V84 Q50 94 59 92 Q64 90 62 84', INK, 8); L('M50 40 V84 Q50 94 59 92 Q64 90 62 84', '#ffd02e', 4); brolly(['#3ddc6b','#ff3d4f','#ffd02e','#2f9bff','#ff3d4f'], 50, 60, 38, 40); for (const [d,k] of [['M50 18 Q38 4 26 14','#ff7fd0'],['M50 18 Q62 2 74 13','#2f9bff'],['M50 18 Q48 8 53 3','#3ddc6b']]) { L(d, INK, 5.6); L(d, k, 3); } E(50, 19, 4, 4, '#ffd02e', 2); shine(36, 33, 6, 3, -.8); },
  pamonha() {
    PA('M8 72 Q16 54 42 56 Q70 54 78 70 Q72 92 44 92 Q16 92 8 72 Z', '#9fd04a', 2.8, 52, 96); L('M12 72 Q40 60 74 68 M12 78 Q40 70 74 76 M20 86 Q42 80 66 84', '#6f9c2a', 2.4); PA('M38 56 Q46 74 40 92 L48 92 Q54 74 46 56 Z', '#f7efcf', 2.2); PA('M8 72 L0 62 Q2 80 8 84 Z', '#86ba35', 2.4); PA('M30 44 L46 36 L66 10 Q80 16 82 44 Q80 56 74 58 L48 52 L34 54 Z', '#ff5a4a', 3, 8, 62); E(74, 34, 8.5, 25, '#ffd02e', 3, -.12); E(74, 34, 4.6, 17, '#7a2a20', 0, -.12); PA('M30 42 L22 45 L25 57 L34 55 Z', '#5a6270', 2.6); for (const d of ['M87 24 Q92 32 89 42','M93 16 Q101 31 96 49']) L(d, INK, 3.4);
  },
  apagao() {
    for (const s of [-1,1]) L(`M${50+s*40} 20 l${s*6} -5 M${50+s*43} 40 h${s*6} M${50+s*39} 60 l${s*6} 5`, INK, 3.4); PA('M36 72 Q35 62 26 54 Q14 42 20 25 Q28 6 50 6 Q72 6 80 25 Q86 42 74 54 Q65 62 64 72 Z', '#3d4560', 3, 0, 84); PA('M36 72 H64 V84 Q62 94 50 95 Q38 94 36 84 Z', '#c9ced8', 2.8, 70, 98); L('M36 78 H64 M37 85 H63', INK, 2.2); PA('M54 16 L36 42 H48 L43 64 L65 34 H52 L60 16 Z', '#ffd02e', 2.8); shine(31, 24, 4, 8, .5, .5);
  },
};
export function drawItemIcon(ctx, id, size) { setup(ctx, size); I[id] && I[id](); c.restore(); }
