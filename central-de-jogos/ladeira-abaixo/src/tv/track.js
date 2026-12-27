// Geometria lógica da pista. Unidades em metros, Y para cima.
// Frente do carrinho = +Z local; heading h => frente (sin h, 0, cos h). DIREITA de quem dirige = (-cos h, 0, sin h).
import { CatmullRomCurve3, Vector3 } from 'three';
export const SHOULDER = 5; // acostamento (lento) além da pista; depois dele há mureta
export class Track {
  // def: { id, points:[[x,y,z,halfWidth?]...] (fechada), halfWidth, boosts:[{s,lat,w,len}], ramps:[{s,lat,w,len,h}], boxes:[s...] }  s em 0..1, lat em metros (+ = direita)
  constructor(def) {
    this.def = def; this.id = def.id;
    const pts = def.points.map(p => new Vector3(p[0], p[1], p[2]));
    const curve = new CatmullRomCurve3(pts, true, 'centripetal');
    curve.arcLengthDivisions = 2000;
    this.length = curve.getLength();
    const n = this.n = Math.round(this.length / 2);
    this.step = this.length / n;
    this.samples = [];
    for (let i = 0; i < n; i++) {
      const t = curve.getUtoTmapping(i / n), p = curve.getPoint(t), g = curve.getTangent(t);
      const l = Math.hypot(g.x, g.z), tx = g.x / l, tz = g.z / l;
      const f = t * pts.length, a = Math.floor(f) % pts.length, b = (a + 1) % pts.length, k = f - Math.floor(f), e = k*k*(3-2*k);
      const wa = def.points[a][3] || def.halfWidth, wb = def.points[b][3] || def.halfWidth;
      this.samples.push({ i, s: i / n, x: p.x, y: p.y, z: p.z, tx, tz, rx: -tz, rz: tx, slope: g.y / l, heading: Math.atan2(tx, tz), hw: wa + (wb - wa) * e, curv: 0 });
    }
    for (let i = 0; i < n; i++) { // curvatura rad/m, + = curva para a direita
      const a = this.samples[(i - 3 + n) % n], b = this.samples[(i + 3) % n];
      let d = a.heading - b.heading; d = Math.atan2(Math.sin(d), Math.cos(d));
      this.samples[i].curv = d / (6 * this.step);
    }
    this.boosts = def.boosts || []; this.ramps = def.ramps || []; this.boxes = def.boxes || [];
  }
  // amostra interpolada em s (0..1, aceita fora do intervalo)
  at(s, lat = 0) {
    const f = (((s % 1) + 1) % 1) * this.n, i = Math.floor(f) % this.n, k = f - Math.floor(f);
    const a = this.samples[i], b = this.samples[(i + 1) % this.n], m = (p, q) => p + (q - p) * k;
    const rx = m(a.rx, b.rx), rz = m(a.rz, b.rz);
    let dh = b.heading - a.heading; dh = Math.atan2(Math.sin(dh), Math.cos(dh));
    return { x: m(a.x, b.x) + rx * lat, y: m(a.y, b.y), z: m(a.z, b.z) + rz * lat, rx, rz, tx: m(a.tx, b.tx), tz: m(a.tz, b.tz),
      heading: a.heading + dh * k, hw: m(a.hw, b.hw), curv: m(a.curv, b.curv), slope: m(a.slope, b.slope) };
  }
  // projeta (x,z) na pista. hint = índice anterior (busca local) ou -1 (busca global)
  project(x, z, hint = -1) {
    const S = this.samples, n = this.n; let best = 1e18, bi = 0;
    if (hint < 0) { for (let i = 0; i < n; i++) { const d = (S[i].x-x)**2 + (S[i].z-z)**2; if (d < best) { best = d; bi = i; } } }
    else for (let j = -14; j <= 14; j++) { const i = (hint + j + n) % n, d = (S[i].x-x)**2 + (S[i].z-z)**2; if (d < best) { best = d; bi = i; } }
    const a = S[bi], along = (x - a.x) * a.tx + (z - a.z) * a.tz, s = (((bi + along / this.step) / n) % 1 + 1) % 1;
    const c = this.at(s);
    return { i: bi, s, lat: (x - c.x) * c.rx + (z - c.z) * c.rz, y: c.y, hw: c.hw, heading: c.heading, curv: c.curv, slope: c.slope };
  }
  distanceTo(x, z) { let b = 1e18; for (const p of this.samples) { const d = (p.x-x)**2 + (p.z-z)**2; if (d < b) b = d; } return Math.sqrt(b); }
}
