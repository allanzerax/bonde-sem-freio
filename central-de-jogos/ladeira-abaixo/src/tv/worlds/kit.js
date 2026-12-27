// Kit de construção de cenários: tudo vira poucas malhas mescladas, divididas em blocos ao longo da pista.
import * as THREE from 'three';
import { SHOULDER } from '../track.js';
import { granula } from '../hd.js';
import { REFL, REFLETE, NUVENS } from '../visual.js';

export function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const lerp = (a, b, k) => a + (b - a) * k, clamp = (v, a, b) => v < a ? a : v > b ? b : v;
export const smooth = (a, b, v) => { v = clamp((v - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };
function hash2(x, y) { let h = Math.imul(x, 374761393) + Math.imul(y, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; }
export function noise(x, y) { const i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j, a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v); return lerp(lerp(hash2(i, j), hash2(i + 1, j), a), lerp(hash2(i, j + 1), hash2(i + 1, j + 1), a), b); }

const cc = new Map();
export const C = h => { if (h && h.isColor) return h; let c = cc.get(h); if (!c) cc.set(h, c = new THREE.Color(h)); return c; };
export const mix = (a, b, k) => new THREE.Color().copy(C(a)).lerp(C(b), k);

function tpl(g) { g.computeBoundingBox(); const p = g.attributes.position.array, n = g.attributes.normal.array, b = g.boundingBox; const cnt = p.length / 3;
  let ix = g.index ? Array.from(g.index.array) : Array.from({ length: cnt }, (_, i) => i);
  return { p, n, uv: g.attributes.uv && g.attributes.uv.array, ix, cnt, y0: b.min.y, yh: Math.max(1e-6, b.max.y - b.min.y) }; }
const flat = g => { const f = g.index ? g.toNonIndexed() : g; f.computeVertexNormals(); return f; };
const domeSmooth = (r, d) => { const g = new THREE.IcosahedronGeometry(r, d); g.setAttribute('normal', new THREE.BufferAttribute(g.attributes.position.array.slice(), 3)); return g; };
// moldes unitários com base em y=0 (exceto bolas, centradas)
export const T = {
  box: tpl(new THREE.BoxGeometry(1, 1, 1).translate(0, .5, 0)),
  cyl: tpl(new THREE.CylinderGeometry(1, 1, 1, 8).translate(0, .5, 0)),
  cyl6: tpl(new THREE.CylinderGeometry(1, 1, 1, 6, 1, true).translate(0, .5, 0)),
  trunk: tpl(new THREE.CylinderGeometry(.6, 1, 1, 6, 1, true).translate(0, .5, 0)),
  cone: tpl(new THREE.ConeGeometry(1, 1, 8).translate(0, .5, 0)),
  cone4: tpl(flat(new THREE.ConeGeometry(Math.SQRT1_2, 1, 4, 1).rotateY(Math.PI / 4).translate(0, .5, 0))),
  ball: tpl(domeSmooth(1, 1)), ball0: tpl(domeSmooth(1, 0)), rock: tpl(flat(new THREE.IcosahedronGeometry(1, 0))),
  dome: tpl(new THREE.SphereGeometry(1, 9, 3, 0, Math.PI * 2, 0, Math.PI / 2)),
  disc: tpl(new THREE.CircleGeometry(1, 14).rotateX(-Math.PI / 2)),
  quad: tpl(new THREE.PlaneGeometry(1, 1)),
  tri: tpl((() => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-.5, 1, 0, 0, 0, 0, .5, 1, 0], 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute([0, 0, 1, 0, 0, 1, 0, 0, 1], 3)); return g; })()),
  prism: tpl(flat((() => { const s = new THREE.Shape(); s.moveTo(-.5, 0); s.lineTo(.5, 0); s.lineTo(0, 1); s.closePath(); return new THREE.ExtrudeGeometry(s, { depth: 1, bevelEnabled: false }).translate(0, 0, -.5); })())),
  // folha curva comprida (+Z), usada em palmeiras, bananeiras e samambaias
  leaf: tpl((() => { const g = new THREE.PlaneGeometry(1, 1, 2, 4).rotateX(-Math.PI / 2).translate(0, 0, .5); const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const z = p.getZ(i), x = p.getX(i); p.setX(i, x * Math.sin(Math.PI * Math.pow(z * .94 + .05, .7))); p.setY(i, .35 * Math.sin(z * 2.2) - 1.0 * z * z * z * .75 - Math.abs(x) * .28); } g.computeVertexNormals(); return g; })()),
};

// modo caprichado: moldes mais finos e caixas com quina arredondada em medida real
const FINO = new Map([[T.ball, tpl(domeSmooth(1, 3))], [T.ball0, tpl(domeSmooth(1, 2))], [T.cyl, tpl(new THREE.CylinderGeometry(1, 1, 1, 18).translate(0, .5, 0))], [T.cyl6, tpl(new THREE.CylinderGeometry(1, 1, 1, 12, 1, true).translate(0, .5, 0))], [T.trunk, tpl(new THREE.CylinderGeometry(.6, 1, 1, 12, 1, true).translate(0, .5, 0))], [T.cone, tpl(new THREE.ConeGeometry(1, 1, 18).translate(0, .5, 0))], [T.dome, tpl(new THREE.SphereGeometry(1, 18, 7, 0, Math.PI * 2, 0, Math.PI / 2))]]), CH = new Map();
const COPA = (() => { const g = new THREE.IcosahedronGeometry(1, 5), p = g.attributes.position, f = (x, y, z) => Math.abs(Math.sin(x * 5.1 + y * 2.3) * Math.sin(y * 5.7 + z * 2.9) * Math.sin(z * 5.3 + x * 3.1)); const h = (x, y, z) => .93 + .2 * Math.pow(f(x, y, z), .6), n = [], v = new THREE.Vector3(), a = new THREE.Vector3(), b = new THREE.Vector3(), up = new THREE.Vector3(.31, .77, .55); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).normalize(); const P = w => { const l = w.length(); w.divideScalar(l); return w.multiplyScalar(h(w.x, w.y, w.z)); }; a.crossVectors(v, up).normalize(); b.crossVectors(v, a); const e = .04, c = P(v.clone()), q = P(v.clone().addScaledVector(a, e)).sub(c), r = P(v.clone().addScaledVector(b, e)).sub(c), m = q.cross(r).normalize(); if (m.dot(v) < 0) m.negate(); p.setXYZ(i, c.x, c.y, c.z); n.push(m.x, m.y, m.z); } g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); return tpl(g); })();
function chanfro(sx, sy, sz) {
  const q = v => Math.round(v * 20) / 20, key = q(sx) + ',' + q(sy) + ',' + q(sz); let t = CH.get(key); if (t) return t; const S = [sx, sy, sz], r = Math.min(.14, Math.min(...S) * .28), p = [], n = [], ix = [];
  for (let a = 0; a < 3; a++) for (const s of [-1, 1]) { const u = (a + 1) % 3, v = (a + 2) % 3, b = p.length / 3, cu = [-1, -1, 1, 1], ku = [0, 1, 1, 0]; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const P = [0, 0, 0], N = [0, 0, 0], A = [-1, -1, 1, 1], eu = i === 0 || i === 3, ev = j === 0 || j === 3; P[a] = s * S[a] / 2; P[u] = A[i] * (S[u] / 2 - (eu ? 0 : r)); P[v] = A[j] * (S[v] / 2 - (ev ? 0 : r)); if (eu || ev) { const c = P.map((w, k) => clamp(w, -S[k] / 2 + r, S[k] / 2 - r)), d = P.map((w, k) => w - c[k]), l = Math.hypot(...d); for (let k = 0; k < 3; k++) { N[k] = d[k] / l; P[k] = c[k] + N[k] * r; } } else N[a] = s; p.push(P[0] / sx, P[1] / sy + .5, P[2] / sz); n.push(N[0] * sx, N[1] * sy, N[2] * sz); }
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) { const k = b + i * 4 + j; s > 0 ? ix.push(k, k + 4, k + 1, k + 1, k + 4, k + 5) : ix.push(k, k + 1, k + 4, k + 1, k + 5, k + 4); } }
  t = { p, n, ix, cnt: p.length / 3, y0: 0, yh: 1 }; CH.set(key, t); return t;
}
class Bucket {
  constructor(uv) { this.p = []; this.n = []; this.c = []; this.w = []; this.i = []; this.uv = uv ? [] : null; }
  geo() { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3)); g.setAttribute('sway', new THREE.Float32BufferAttribute(this.w, 1)); if (this.uv) g.setAttribute('uv', new THREE.Float32BufferAttribute(this.uv, 2)); g.setIndex(this.i); g.computeBoundingSphere(); g.boundingSphere.radius += 1.5; return g; }
}
const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), P = new THREE.Vector3(), SC = new THREE.Vector3();

export class Kit {
  constructor(track, quality, seed, K = 12) {
    this.track = track; this.q = quality; this.r = rng(seed); this.group = new THREE.Group(); this.time = { value: 0 };
    this.K = K; this.b = {}; this.cur = -1; this.disp = []; this.tick = []; this.occ = [];
    this.den = [.38, .7, 1][quality] || 1;
    const time = this.time;
    const sway = (m, glow) => { m.onBeforeCompile = s => { s.uniforms.uT = time;
      s.vertexShader = 'attribute float sway; uniform float uT; varying float vPul;\n' + s.vertexShader.replace('#include <begin_vertex>', glow
        ? '#include <begin_vertex>\n vPul = 1.0 - sway * (0.5 + 0.5 * sin(uT * 5.0 + position.x * 0.7 + position.z * 0.9 + position.y*.4));'
        : `#include <begin_vertex>\n vPul=1.0; if (sway > 0.0) { transformed.x += sin(uT * 1.7 + position.x * 0.13 + position.z * 0.2) * sway; transformed.z += cos(uT * 1.3 + position.x * 0.17) * sway * 0.7; }
           else if (sway < 0.0) { transformed.y += abs(sin(uT * (4.5 + floor(-sway) * .37) + floor(-sway) * 1.7)) * fract(-sway) ; }`);
      s.fragmentShader = 'varying float vPul;\n' + s.fragmentShader.replace('#include <normal_fragment_begin>', 'vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal; float faceDirection = 1.0;').replace('#include <color_fragment>', '#include <color_fragment>\n diffuseColor.rgb *= vPul;'); }; m.customProgramCacheKey = () => glow ? 'g' : 's'; return this.own(m); };
    this.mat = { solid: quality === 2 ? granula(sway(new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: .72, envMapIntensity: .55 }), false), .16, 1.7, 's', { rel: .45, rug: .5 }) : sway(new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }), false), glow: sway(new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide }), true) };
  }
  own(o) { this.disp.push(o); return o; }
  // bloco pelo trecho de pista mais próximo
  near(x, z) { let b = 1e18, k = 0; const S = this.track.samples; for (let i = 0; i < S.length; i += 2) { const d = (S[i].x - x) ** 2 + (S[i].z - z) ** 2; if (d < b) { b = d; k = i; } } return [Math.sqrt(b), S[k]]; }
  chunkOf(s) { return Math.floor((((s % 1) + 1) % 1) * this.K) % this.K; }
  at(x, z) { this.cur = this.chunkOf(this.near(x, z)[1].s); return this; }
  bucket(name) { const k = name + '|' + (name === 'sign' && this.cur !== 'far' && this.cur !== 'x' ? this.cur / 3 | 0 : this.cur); return this.b[k] || (this.b[k] = new Bucket(name === 'sign' || name === 'win')); }
  free(x, z, r) { if (this.near(x, z)[0] < 15.5 + r) return false; for (const o of this.occ) if ((o[0] - x) ** 2 + (o[1] - z) ** 2 < (o[2] + r) ** 2) return false; return true; }
  claim(x, z, r) { if (!this.free(x, z, r)) return false; this.occ.push([x, z, r]); return true; }
  // adiciona molde. o: {rx,ry,rz, top (cor do topo), glow, sway, uv:[u0,v0,u1,v1]}
  add(t, x, y, z, sx, sy, sz, color, o = {}) {
    if (this.q === 2 && !o.uv) { if (t === T.box && Math.min(sx, sy, sz) > .1) t = chanfro(sx, sy, sz); else t = (t === T.ball || t === T.ball0) && sx > .8 ? COPA : FINO.get(t) || t; }
    Q.setFromEuler(E.set(o.rx || 0, o.ry || 0, o.rz || 0, 'YXZ')); M.compose(P.set(x, y, z), Q, SC.set(sx, sy, sz));
    if (this.root) M.premultiply(this.root);
    const b = this.bucket(o.bk || (o.uv) ? o.bk || 'sign' : o.glow ? 'glow' : 'solid'), base = b.p.length / 3, e = M.elements, c0 = C(color), c1 = o.top ? C(o.top) : c0, w = o.sway || 0;
    const ix = 1 / sx, iy = 1 / sy, iz = 1 / sz;
    for (let i = 0; i < t.cnt; i++) {
      const a = t.p[i * 3], bb = t.p[i * 3 + 1], c = t.p[i * 3 + 2];
      b.p.push(e[0] * a + e[4] * bb + e[8] * c + e[12], e[1] * a + e[5] * bb + e[9] * c + e[13], e[2] * a + e[6] * bb + e[10] * c + e[14]);
      const u = t.n[i * 3] * ix * ix, v = t.n[i * 3 + 1] * iy * iy, q = t.n[i * 3 + 2] * iz * iz; let nx = e[0] * u + e[4] * v + e[8] * q, ny = e[1] * u + e[5] * v + e[9] * q, nz = e[2] * u + e[6] * v + e[10] * q; const l = Math.hypot(nx, ny, nz) || 1;
      b.n.push(nx / l, ny / l, nz / l);
      const k = (bb - t.y0) / t.yh; b.c.push(lerp(c0.r, c1.r, k), lerp(c0.g, c1.g, k), lerp(c0.b, c1.b, k));
      b.w.push(o.swayTip ? o.swayTip * (t === T.leaf ? c : k) : w);
      if (o.uv) b.uv.push(lerp(o.uv[0], o.uv[2], t.uv[i * 2]), lerp(o.uv[1], o.uv[3], t.uv[i * 2 + 1]));
    }
    for (const k of t.ix) b.i.push(base + k);
    return this;
  }
  // referencial local: tudo que for adicionado dentro de fn é relativo a (x,y,z) girado ry
  put(x, y, z, ry, fn, scale = 1) { this.at(x, z); const old = this.root; this.root = new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, ry, 0)), new THREE.Vector3(scale, scale, scale)); fn(this); this.root = old; return this; }
  box(x, y, z, w, h, d, c, o) { return this.add(T.box, x, y, z, w, h, d, c, o); }
  cyl(x, y, z, r, h, c, o) { return this.add(T.cyl, x, y, z, r, h, r, c, o); }
  ball(x, y, z, r, c, o) { return this.add(this.q ? T.ball : T.ball0, x, y, z, r, r, r, c, o); }
  sign(x, y, z, w, h, cell, o = {}) { return this.add(T.quad, x, y, z, w, h, 1, o.color || '#fff', { ...o, uv: this.atlas.uv[cell] }); }
  tube(x0, y0, z0, x1, y1, z1, r, c, o = {}) { const dx = x1 - x0, dy = y1 - y0, dz = z1 - z0, l = Math.hypot(dx, dy, dz); const t = Object.assign({}, o, { ry: Math.atan2(dx, dz), rx: Math.acos(clamp(dy / l, -1, 1)) }); return this.add(T.cyl6, x0, y0, z0, r, l, r, c, t); }
  // faixa livre: lista de seções [ [x,y,z,cor], ... ] costuradas ao longo da pista
  // ---------- atlas de placas ----------
  makeAtlas(cells, bg) { // cells: {nome: fn(ctx,w,h)} — células 256x128
    const cv = document.createElement('canvas'), cols = 4, keys = Object.keys(cells), rows = Math.max(1, Math.ceil(keys.length / cols)), H = rows <= 2 ? 256 : rows <= 4 ? 512 : 1024; cv.width = 1024; cv.height = H; const g = cv.getContext('2d'); const uv = {};
    keys.forEach((k, i) => { const x = i % cols * 256, y = (i / cols | 0) * 128; g.save(); g.beginPath(); g.rect(x, y, 256, 128); g.clip(); g.translate(x, y); g.textAlign = 'center'; g.textBaseline = 'middle'; cells[k](g, 256, 128); g.restore(); const e = 1.5; uv[k] = [(x + e) / 1024, 1 - (y + 128 - e) / H, (x + 256 - e) / 1024, 1 - (y + e) / H]; });
    const t = this.own(new THREE.CanvasTexture(cv)); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = this.q ? 4 : 2; this.atlas = { uv, t };
    this.mat.sign = this.own(new THREE.MeshBasicMaterial({ map: t, vertexColors: true, side: THREE.DoubleSide, alphaTest: .35 }));
  }
  // ---------- pista ----------
  // o: {tex:canvas, texLen, curb:[a,b], shoulder:cor, shoulder2, wall:fn(kit,sample) | {a,b,h}, road(s,lat)->Color mult, lift}
  road(o) {
    if (this.q < 2) o.poca = 0; this.molhado = !!o.poca;
    const T0 = this.track, n = T0.n, K = this.K, tex = this.own(new THREE.CanvasTexture(o.tex)); tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = this.q ? 8 : 4;
    const mat = this.own(this.q === 2 ? granula(new THREE.MeshStandardMaterial({ map: tex, vertexColors: true, roughness: o.poca ? .6 : .74, envMapIntensity: o.poca ? .8 : .55 }), .3, 3.1, o.poca ? 'rp' : 'r', { rel: .9, rug: .8, poca: o.poca }) : new THREE.MeshLambertMaterial({ map: tex, vertexColors: true })); this.roadMat = mat; if (o.emissive) { mat.emissive = C(o.emissive); mat.emissiveMap = tex; }
    const L = [-1, -.6, -.2, .2, .6, 1], reps = Math.round(T0.length / o.texLen), white = C('#fff');
    for (let k = 0; k < K; k++) {
      const a = Math.ceil(k * n / K), b = Math.ceil((k + 1) * n / K), p = [], c = [], uv = [], ix = [], nn = [];
      for (let i = a; i <= b; i++) { const S = T0.samples[i % n]; for (const l of L) { const lat = l * S.hw; p.push(S.x + S.rx * lat, S.y + .02, S.z + S.rz * lat); const co = o.color ? o.color(S.s, lat, S) : white; c.push(co.r, co.g, co.b); uv.push((l + 1) / 2, i / n * reps); nn.push(-S.slope * S.tx, 1, -S.slope * S.tz); } }
      const w = L.length; for (let r = 0; r < b - a; r++) for (let j = 0; j < w - 1; j++) { const q = r * w + j; ix.push(q, q + 1, q + w, q + 1, q + w + 1, q + w); }
      const g = this.own(new THREE.BufferGeometry()); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nn, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(ix);
      const m = new THREE.Mesh(g, mat); m.receiveShadow = true; m.matrixAutoUpdate = false; this.group.add(m);
    }
    // zebra + acostamento + saia
    const sh = C(o.shoulder), sh2 = C(o.shoulder2 || o.shoulder), sk = C(o.skirt || o.shoulder2 || o.shoulder);
    for (const sd of [-1, 1]) for (let i = 0; i < n; i++) {
      const A = T0.samples[i], B = T0.samples[(i + 1) % n]; this.cur = this.chunkOf(A.s);
      const turn = Math.abs(A.curv) > 1 / 90 || o.curbAlways, cb = C(o.curb[(i >> 0) & 1]), pat = o.shoulderPat ? o.shoulderPat(i, sd) : null, u = pat || (i & 1 ? sh : mix(sh, sh2, .25));
      const st = (l0, h0, l1, h1, col, col1 = col) => this.strip(A, B, sd, l0, h0, l1, h1, col, col1);
      const cw = turn ? .9 : .35;
      st(0, .02, 0, turn ? .1 : .05, cb); st(0, turn ? .1 : .05, cw, turn ? .1 : .05, turn ? cb : C(o.line || '#fff'));
      if (Array.isArray(u)) { const m = (SHOULDER - cw) / u.length; u.forEach((c, j) => st(cw + j * m, .04, cw + (j + 1) * m, .04, C(c))); } else st(cw, .04, SHOULDER + .35, .0, u, sh2);
      const dep = o.skirtTo ? Math.max(1.2, A.y - o.skirtTo(A)) : 2.6; st(SHOULDER + .3, .04, SHOULDER + (o.skirtTo ? .35 : 1.4), -dep, sk, C(o.skirt2 || sk));
    }
  }
  strip(A, B, sd, l0, h0, l1, h1, c0, c1, bk = 'solid') {
    const b = this.bucket(bk), base = b.p.length / 3, pt = (S, l, h, c) => { const t = sd * (S.hw + l); b.p.push(S.x + S.rx * t, S.y + h, S.z + S.rz * t); b.c.push(c.r, c.g, c.b); b.w.push(0); };
    pt(A, l0, h0, c0); pt(A, l1, h1, c1); pt(B, l1, h1, c1); pt(B, l0, h0, c0);
    const dl = l1 - l0, dh = h1 - h0, l = Math.hypot(dl, dh) || 1; let na = -dh / l, nu = dl / l; if (nu < 0) { na = -na; nu = -nu; } if (nu < .001) { na = -Math.sign(dh || 1); } 
    for (let i = 0; i < 4; i++) b.n.push(A.rx * sd * na, nu, A.rz * sd * na);
    if (sd > 0) b.i.push(base, base + 1, base + 2, base, base + 2, base + 3); else b.i.push(base, base + 2, base + 1, base, base + 3, base + 2);
  }
  // percorre a pista a cada `every` metros. fn(sample, sd, idx, x, z, ry) com ry virado PARA a pista
  along(every, lat, fn, s0 = 0, s1 = 1) { const n = Math.max(1, Math.round(this.track.length * (s1 - s0) / every)); for (let i = 0; i < n; i++) { const s = s0 + (s1 - s0) * (i + .5) / n; for (const sd of [-1, 1]) { const S = this.track.at(s); const q = this.track.at(s, sd * (S.hw + lat)); q.s = s; fn(q, sd, i, q.x, q.z, Math.atan2(-q.rx * sd, -q.rz * sd)); } } }
  wallStrip(h, thick, colFn, l = SHOULDER + .4) { const n = this.track.n; for (const sd of [-1, 1]) for (let i = 0; i < n; i++) { const A = this.track.samples[i], B = this.track.samples[(i + 1) % n], c = colFn(i, sd); if (!c) continue; this.cur = this.chunkOf(A.s); const c0 = C(Array.isArray(c) ? c[0] : c), c1 = C(Array.isArray(c) ? c[1] : c); this.strip(A, B, sd, l, -.1, l, h, c0, c1); this.strip(A, B, sd, l, h, l + thick, h, c1, c1); this.strip(A, B, sd, l + thick, h, l + thick, -.8, c1, c0); } }
  // filete luminoso no topo da mureta
  led(h, colFn, l = SHOULDER + .36, t = .16) { const S = this.track.samples, n = S.length; for (const sd of [-1, 1]) for (let i = 0; i < n; i++) { const A = S[i], B = S[(i + 1) % n], c = C(colFn(i, sd)); this.cur = this.chunkOf(A.s); this.strip(A, B, sd, l, h - t, l, h, c, c, 'glow'); this.strip(A, B, sd, l, h, l + t, h, c, c, 'glow'); } }
  // soma de luzes coloridas falsas: L = [{x,z,c:Color,r,i}]
  lightAt(L, x, z, out) { for (const l of L) { const d = ((l.x - x) ** 2 + (l.z - z) ** 2) / (l.r * l.r); if (d < 5) { const e = Math.exp(-d) * l.i; out.r += l.c.r * e; out.g += l.c.g * e; out.b += l.c.b * e; } } return out; }
  rain(n, col, a = .35) { const p = [], e = [], r = this.r; for (let i = 0; i < n; i++) { const x = r() * 44, y = r() * 26, z = r() * 44; p.push(x, y, z, x, y, z); e.push(0, 1); } const g = this.own(new THREE.BufferGeometry()); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('e', new THREE.Float32BufferAttribute(e, 1));
    const m = new THREE.LineSegments(g, this.own(new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uT: this.time, c: { value: C(col) }, a: { value: a } }, vertexShader: 'attribute float e; uniform float uT; varying float v; void main(){ vec3 b=vec3(44.,26.,44.); vec3 o=cameraPosition-b*.5; vec3 p=o+mod(position+vec3(uT*3.,-uT*34.,0.)-o,b); p+=e*vec3(-.09,1.15,0.); v=1.-e; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }', fragmentShader: 'uniform vec3 c; uniform float a; varying float v; void main(){ gl_FragColor=vec4(c,a*(.25+v*.75)); }' }))); m.frustumCulled = false; this.group.add(m); }
  // reflexo molhado: riscos aditivos deitados no asfalto, esticados na direção da câmera. L=[{x,y,z,c,w,len,i}]
  wet(L) { const p = [], q = [], c = [], w = [], ix = []; L.forEach((l, i) => { for (const [a, b] of [[-1, 0], [1, 0], [1, 1], [-1, 1]]) { p.push(l.x, l.y, l.z); q.push(a, b); c.push(l.c.r * l.i, l.c.g * l.i, l.c.b * l.i); w.push(l.w, l.len); } const b = i * 4; ix.push(b, b + 1, b + 2, b, b + 2, b + 3); }); const g = this.own(new THREE.BufferGeometry()); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('q', new THREE.Float32BufferAttribute(q, 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); g.setAttribute('w', new THREE.Float32BufferAttribute(w, 2)); g.setIndex(ix);
    const m = new THREE.Mesh(g, this.own(new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { uT: this.time }, vertexShader: 'attribute vec2 q,w; attribute vec3 color; varying vec2 vQ; varying vec3 vC,vP; void main(){ vec2 d=cameraPosition.xz-position.xz; float l=length(d); d/=max(l,.01); vec3 p=position; p.xz+=d*(q.y*min(w.y,l*.75))+vec2(-d.y,d.x)*q.x*w.x; vQ=q; vC=color*smoothstep(150.,60.,l)*smoothstep(4.,14.,l); vP=p; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }',
      fragmentShader: 'uniform float uT; varying vec2 vQ; varying vec3 vC,vP; void main(){ float x=1.-abs(vQ.x); float n=.62+.38*sin(vP.z*2.1+sin(vP.x*1.7)*2.+uT*2.)*sin(vP.x*1.9+vP.z*.6-uT); float a=x*x*smoothstep(0.,.12,vQ.y)*pow(1.-vQ.y,1.3)*n; gl_FragColor=vec4(vC*a,1.); }' }))); m.frustumCulled = false; m.renderOrder = 2; this.group.add(m); }
  // partículas no ar em volta da câmera (poeira, brasa, maresia). vel = metros por segundo
  poeira(n, col, tam, vel, { add = false, a = .5, pisca = 0 } = {}) { if (!this.q) return; n = Math.round(n * this.den); const p = [], s = [], r = rng(91); for (let i = 0; i < n; i++) { p.push(r() * 36, r() * 13, r() * 36); s.push(r(), r()); } const g = this.own(new THREE.BufferGeometry()); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('sd', new THREE.Float32BufferAttribute(s, 2));
    const m = new THREE.Points(g, this.own(new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: add ? THREE.AdditiveBlending : THREE.NormalBlending, uniforms: { uT: this.time, c: { value: C(col).clone().multiplyScalar(add ? 2.2 : 1) }, v: { value: new THREE.Vector3(...vel) }, k: { value: new THREE.Vector3(tam, a, pisca) } }, vertexShader: 'attribute vec2 sd; uniform float uT; uniform vec3 v,k; varying float o; void main(){ vec3 b=vec3(36.,13.,36.), e=cameraPosition-b*vec3(.5,.32,.5); vec3 q=position+v*uT*(.6+sd.x*.8)+vec3(sin(uT*(.5+sd.y)+sd.x*40.),sin(uT*.7+sd.y*30.)*.5,cos(uT*(.4+sd.x)+sd.y*50.))*.8; q=e+mod(q-e,b); vec4 m=viewMatrix*vec4(q,1.); float z=-m.z; o=k.y*smoothstep(.8,3.,z)*smoothstep(19.,9.,z)*mix(1.,.35+.65*sin(uT*(3.+sd.x*5.)+sd.y*20.),k.z); gl_Position=projectionMatrix*m; gl_PointSize=clamp(k.x*(.5+sd.y)/max(z,.1),1.,14.); }', fragmentShader: 'uniform vec3 c; varying float o; void main(){ float d=length(gl_PointCoord-.5)*2.; gl_FragColor=vec4(c,o*smoothstep(1.,.15,d)); }' }))); m.frustumCulled = false; m.renderOrder = 60; this.group.add(m); }
  // facho de luz dos postes: cone aditivo que some nas bordas. L=[[x,y,z,cor,raio]] com y = altura da lâmpada
  fachos(L, a = .16) { if (!this.q) return; const p = [], n = [], c = [], h = [], ix = [], N = 14; for (const [x, y, z, col, R] of L) { const b = p.length / 3, q = C(col); for (let i = 0; i <= N; i++) { const t = i / N * 6.2832, u = Math.cos(t), w = Math.sin(t); p.push(x + u * .3, y, z + w * .3, x + u * R, y - 9.2, z + w * R); n.push(u, .2, w, u, .2, w); c.push(q.r, q.g, q.b, q.r, q.g, q.b); h.push(0, 1); if (i < N) { const k = b + i * 2; ix.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); } } } const g = this.own(new THREE.BufferGeometry()); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); g.setAttribute('h', new THREE.Float32BufferAttribute(h, 1)); g.setIndex(ix);
    const m = new THREE.Mesh(g, this.own(new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { a: { value: a } }, vertexShader: 'attribute vec3 color; attribute float h; varying vec3 vC,vN,vV; varying float vH; void main(){ vC=color; vH=h; vN=normal; vV=cameraPosition-position; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }', fragmentShader: 'uniform float a; varying vec3 vC,vN,vV; varying float vH; void main(){ vec3 V=vV; V.y=0.; float f=abs(dot(normalize(vN.xz),normalize(V.xz))); float l=length(vV); gl_FragColor=vec4(vC,a*pow(f,2.2)*pow(1.-vH,1.4)*smoothstep(3.,12.,l)*smoothstep(170.,60.,l)); }' }))); m.frustumCulled = false; m.renderOrder = 3; this.group.add(m); }
  // pontos luminosos flutuantes (vaga-lumes). P=[[x,y,z],...]
  flies(P, col, size = 90) { const g = this.own(new THREE.BufferGeometry()), sd = []; P.forEach(() => sd.push(this.r(), this.r(), this.r())); g.setAttribute('position', new THREE.Float32BufferAttribute(P.flat(), 3)); g.setAttribute('sd', new THREE.Float32BufferAttribute(sd, 3));
    const m = new THREE.Points(g, this.own(new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uT: this.time, c: { value: C(col) }, z: { value: size } }, vertexShader: 'attribute vec3 sd; uniform float uT,z; varying float a; void main(){ vec3 p=position+vec3(sin(uT*(.3+sd.x*.5)+sd.y*20.)*2.5,sin(uT*(.5+sd.y)+sd.z*9.)*1.1,cos(uT*(.3+sd.z*.5)+sd.x*20.)*2.5); a=pow(.5+.5*sin(uT*(1.+sd.x*2.)+sd.z*30.),2.); vec4 m=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*m; gl_PointSize=clamp(z*(.6+sd.y)/-m.z,1.5,16.); }', fragmentShader: 'uniform vec3 c; varying float a; void main(){ float d=length(gl_PointCoord-.5)*2.; float k=max(0.,1.-d); gl_FragColor=vec4(mix(c,vec3(1.),k*k*.7)*k*k*a*1.6,1.); }' }))); m.frustumCulled = false; this.group.add(m); }
  // ---------- terreno ----------
  terrain(base, color, { size = 620, cell = 9, cx = 0, cz = 0, blend = 34 } = {}) {
    if (!this.q) cell *= 1.35; const N = Math.round(size / cell); cell = size / N; const S = this.track.samples, H = new Float32Array((N + 1) ** 2), D = new Float32Array(H.length), x0 = cx - size / 2, z0 = cz - size / 2;
    for (let j = 0; j <= N; j++) for (let i = 0; i <= N; i++) { const x = x0 + i * cell, z = z0 + j * cell; let w = 0, y = 0, dm = 1e18, hw = 9; for (let k = 0; k < S.length; k += 2) { const d = (S[k].x - x) ** 2 + (S[k].z - z) ** 2; if (d < dm) { dm = d; hw = S[k].hw; } const q = 1 / (d * d * d + 1); w += q; y += q * S[k].y; } dm = Math.sqrt(dm); D[j * (N + 1) + i] = dm; const e = hw + SHOULDER + cell * 1.2; H[j * (N + 1) + i] = lerp(y / w - .75, base(x, z, y / w, dm), smooth(e, e + blend, dm)); }
    this.ground = (x, z) => { const u = clamp((x - x0) / cell, 0, N - .001), v = clamp((z - z0) / cell, 0, N - .001), i = u | 0, j = v | 0, a = u - i, b = v - j, k = j * (N + 1) + i, h = H; return a + b < 1 ? h[k] + (h[k + 1] - h[k]) * a + (h[k + N + 1] - h[k]) * b : h[k + N + 2] + (h[k + N + 1] - h[k + N + 2]) * (1 - a) + (h[k + 1] - h[k + N + 2]) * (1 - b); };
    const p = [], c = [], ix = []; for (let j = 0; j <= N; j++) for (let i = 0; i <= N; i++) { const k = j * (N + 1) + i, x = x0 + i * cell, z = z0 + j * cell; p.push(x, H[k], z); const co = color(x, z, H[k], D[k], noise(x * .05, z * .05), hash2(i, j)); c.push(co.r, co.g, co.b); if (i < N && j < N) ix.push(k, k + N + 1, k + 1, k + 1, k + N + 1, k + N + 2); }
    const g = this.own(new THREE.BufferGeometry()); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); g.setIndex(ix); g.computeVertexNormals();
    const m = new THREE.Mesh(g, this.own(this.q === 2 ? granula(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .95, envMapIntensity: .5 }), .42, 1.1, 't', { rel: 1.1, rug: .4 }) : new THREE.MeshLambertMaterial({ vertexColors: true }))); m.receiveShadow = true; this.group.add(m); this.terrainMesh = m;
  }
  // ---------- céu ----------
  sky(stops, { sun, sunColor, sunSize = 40, halo = .6, stars = 0, moon, nuv, disco = 1 } = {}) {
    this.solC = C(sunColor || '#fff'); this.nuv = nuv; const cl = this.q === 2 && nuv; // stops: [[altura -1..1, cor]...]
    const R = 760, st = stops.map(s => [s[0], C(s[1])]);
    const u = { uSun: { value: (sun || new THREE.Vector3(0, 1, 0)).clone().normalize() }, uSC: { value: C(sunColor || '#fff') }, uHalo: { value: halo }, uCos: { value: Math.cos(sunSize / 1000) }, uT: this.time, nl: { value: C(nuv ? nuv.luz : '#fff') }, ns: { value: C(nuv ? nuv.som : '#888') } };
    const g = this.own(new THREE.SphereGeometry(R, 24, 24)), p = g.attributes.position, c = []; for (let i = 0; i < p.count; i++) { const h = p.getY(i) / R; let k = 0; while (k < st.length - 2 && h > st[k + 1][0]) k++; const co = st[k][1].clone().lerp(st[k + 1][1], clamp((h - st[k][0]) / (st[k + 1][0] - st[k][0]), 0, 1)); c.push(co.r, co.g, co.b); } g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3));
    const m = new THREE.Mesh(g, this.own(new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, depthTest: false, uniforms: u, vertexShader: 'attribute vec3 color; varying vec3 vC; varying vec3 vD; void main(){ vC=color; vD=position; vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.); gl_Position=p.xyww; }',
      fragmentShader: `varying vec3 vC; varying vec3 vD; uniform vec3 uSun,uSC,nl,ns; uniform float uHalo,uCos,uT; ${cl ? NUVENS : ''} void main(){ float d=max(dot(normalize(vD),uSun),0.); vec3 c=vC+uSC*(pow(d,10.)*.35+pow(d,90.)*.6)*uHalo; c=mix(c,uSC*${(this.q === 2 ? disco : 1).toFixed(2)},smoothstep(uCos-.0006,uCos+.0006,d)); ${cl ? `c=nuvens(c,normalize(vD),uSun,nl,ns,${nuv.q.toFixed(2)},uT);` : ''} gl_FragColor=vec4(c,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }` })));
    m.frustumCulled = false; m.renderOrder = 50; m.material.depthTest = true; m.material.depthFunc = THREE.LessEqualDepth; this.group.add(m); // por último: só pinta o que sobrou da tela
    if (stars) { const q = [], s = []; const r = rng(7); for (let i = 0; i < stars; i++) { const a = r() * 6.283, y = .06 + r() * .9, w = Math.sqrt(1 - y * y); q.push(Math.cos(a) * w * 700, y * 700, Math.sin(a) * w * 700); s.push(1 + r() * r() * 3); } const sg = this.own(new THREE.BufferGeometry()); sg.setAttribute('position', new THREE.Float32BufferAttribute(q, 3)); sg.setAttribute('sz', new THREE.Float32BufferAttribute(s, 1));
      const sm = new THREE.Points(sg, this.own(new THREE.ShaderMaterial({ transparent: true, depthWrite: false, depthTest: false, uniforms: { uT: this.time }, vertexShader: 'attribute float sz; uniform float uT; varying float a; void main(){ a=.55+.45*sin(uT*2.+position.x); gl_Position=(projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.)).xyww; gl_PointSize=sz; }', fragmentShader: 'varying float a; void main(){ gl_FragColor=vec4(1.,.97,.88,a); }' }))); sm.frustumCulled = false; sm.renderOrder = -9; sm.material.depthTest = true; this.group.add(sm); }
  }
  // camada distante (montanhas, nuvens): uma malha só, sem neblina
  far(fn) { const save = this.cur, old = this.root; this.root = null; this.cur = 'far'; fn(this); this.cur = save; this.root = old; }
  // ---------- água ----------
  water(x, z, w, d, y, { deep, shallow, foam, shore, seg = 40, amp = .5, glow = 0, espelho = 0 }) {
    const es = espelho && this.q === 2; if (es) this.agua = { y, caixa: new THREE.Box3(new THREE.Vector3(x - w / 2, y - 1, z - d / 2), new THREE.Vector3(x + w / 2, y + 1, z + d / 2)) };
    const s = this.q === 2 ? seg : seg >> 1, g = this.own(new THREE.PlaneGeometry(w, d, s, s).rotateX(-Math.PI / 2));
    const m = new THREE.Mesh(g, this.own(new THREE.ShaderMaterial({ fog: true, transparent: false, uniforms: { ...THREE.UniformsUtils.clone(THREE.UniformsLib.fog), uD: { value: C(deep) }, uS: { value: C(shallow) }, uF: { value: C(foam) }, uShore: { value: shore === undefined ? 1e5 : shore }, uA: { value: amp }, uG: { value: glow }, uT: { value: 0 }, uRT: REFL.tex, uRM: REFL.m, uRon: REFL.on },
      vertexShader: `uniform float uT,uA; varying vec3 vW; varying float vH;
      #include <fog_pars_vertex>
      void main(){ vec3 p=(modelMatrix*vec4(position,1.)).xyz; float h=sin(p.x*.09+uT*1.1)*.5+sin(p.z*.13+uT*1.5+p.x*.04)*.5; p.y+=h*uA; vH=h; vW=p; vec4 mvPosition=viewMatrix*vec4(p,1.); gl_Position=projectionMatrix*mvPosition;
      #include <fog_vertex>
      }`,
      fragmentShader: `uniform vec3 uD,uS,uF; uniform float uT,uShore,uG; varying vec3 vW; varying float vH; ${es ? REFLETE : ''}
      #include <fog_pars_fragment>
      void main(){ vec2 q=vW.xz; float n=sin(q.x*.55+sin(q.y*.42+uT)*1.6+uT*.6)*sin(q.y*.61+sin(q.x*.37-uT*.8)*1.7); float n2=sin(q.x*1.3+uT*1.2+sin(q.y*.9)*2.)*sin(q.y*1.15-uT); float k=clamp(vH*.35+.45+n*.12,0.,1.); float sh=uShore-q.y; /* distância da areia (praia em z=uShore) */
      float near=uShore>9e4?0.:exp(-max(sh,0.)*.045); vec3 c=mix(uD,uS,clamp(k*.55+near*.75,0.,1.)); vec3 V=normalize(cameraPosition-vW); float sp=smoothstep(.80,.97,n*.6+n2*.5)*(1.-near*.5); c+=uF*sp*(.35+uG);
      if(uShore<9e4){ float w=sh+sin(q.x*.16+uT*.5)*2.2+sin(q.x*.41)*.8; float b=fract((w+uT*2.2)/17.); float f=smoothstep(.86,.94,b)*(1.-smoothstep(.96,1.,b))*smoothstep(60.,6.,w)*step(.0,w); f=max(f,smoothstep(3.4+sin(uT*.8)*1.4,1.,w)); c=mix(c,uF,clamp(f*(.75+.25*n2),0.,1.)); }
      float fV=pow(1.-abs(V.y),3.); c=mix(c,uS*1.15,pow(1.-abs(V.y),5.)*.45); ${es ? 'vec2 on=vec2(cos(q.x*.55+sin(q.y*.42+uT)*1.6+uT*.6),cos(q.y*.61+sin(q.x*.37-uT*.8)*1.7))+.5*vec2(cos(q.x*1.3+uT*1.2),sin(q.y*1.15-uT)); c=mix(c,reflexo(vW,on*vec2(.012,.03)),uRon*clamp(.1+fV*.75,0.,.8)); c+=uF*sp*.25;' : ''} gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
      #include <fog_fragment>
      }` })));
    m.material.uniforms.uT = this.time; m.position.set(x, y, z); this.group.add(m); return m;
  }
  // ---------- setas de turbo e rampas ----------
  // s = início da peça; ela avança `len` metros
  pads(colA, colB, rampA, rampB) {
    const t = this.track, p = [], uv = [], ix = [], cl = []; const quad = (s0, len, lat, w, yf, kind) => { const seg = 4, b0 = p.length / 3; for (let i = 0; i <= seg; i++) { const k = i / seg, s = s0 + len * k / t.length; for (const e of [-.5, .5]) { const q = t.at(s, lat + e * w); p.push(q.x, q.y + yf(k), q.z); uv.push(e + .5, k * len / 3.5); cl.push(kind); } if (i < seg) { const b = b0 + i * 2; ix.push(b, b + 1, b + 2, b + 1, b + 3, b + 2); } } };
    for (const b of t.boosts) { quad(b.s, b.len, b.lat, b.w, () => .1, 0); for (const e of [-1, 1]) { this.cur = this.chunkOf(b.s); for (let i = 0; i < 4; i++) { const q = t.at(b.s + b.len * (i + .5) / 4 / t.length, b.lat + e * (b.w / 2 + .14)); this.add(T.box, q.x, q.y - .05, q.z, .28, .24, b.len / 4 + .05, colB, { glow: 1, ry: q.heading, sway: .4 }); } } }
    for (const r of t.ramps) { quad(r.s, r.len, r.lat, r.w, k => r.h * k + .06, 1); this.cur = this.chunkOf(r.s);
      const A = t.at(r.s, r.lat), seg = 4; for (const e of [-1, 1]) for (let i = 0; i < seg; i++) { const s0 = r.s + r.len * i / seg / t.length, s1 = r.s + r.len * (i + 1) / seg / t.length, a = t.at(s0, r.lat + e * r.w / 2), b = t.at(s1, r.lat + e * r.w / 2); this.face([a.x, a.y, a.z], [b.x, b.y, b.z], [b.x, b.y + r.h * (i + 1) / seg + .05, b.z], [a.x, a.y + r.h * i / seg + .05, a.z], i & 1 ? rampA : rampB); }
      const l = t.at(r.s + r.len / t.length, r.lat - r.w / 2), q = t.at(r.s + r.len / t.length, r.lat + r.w / 2); this.face([l.x, l.y, l.z], [q.x, q.y, q.z], [q.x, q.y + r.h + .05, q.z], [l.x, l.y + r.h + .05, l.z], mix(rampA, '#000', .5)); }
    const g = this.own(new THREE.BufferGeometry()); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute('kind', new THREE.Float32BufferAttribute(cl, 1)); g.setIndex(ix);
    const v = h => ({ value: C(h) }); const m = new THREE.Mesh(g, this.own(new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: { uT: this.time, a: v(colA), b: v(colB), c: v(rampA), d: v(rampB) }, vertexShader: 'attribute float kind; varying float vK; varying vec2 vU; void main(){ vU=uv; vK=kind; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
      fragmentShader: `uniform float uT; uniform vec3 a,b,c,d; varying vec2 vU; varying float vK; void main(){ float e=abs(vU.x-.5)*2.; float t=fract(vU.y+e*.45*(vK>.5?1.6:1.)-uT*(vK>.5?.6:2.4)); float s=smoothstep(.42,.47,t)*(1.-smoothstep(.93,.98,t)); vec3 q=vK>.5?mix(d,c,s):mix(a,b,s*(.75+.25*sin(uT*9.))); if(vK<.5) q=mix(q,b,smoothstep(.88,.92,e)); gl_FragColor=vec4(q,1.);
      #include <colorspace_fragment>
      }` }))); m.frustumCulled = false; this.group.add(m);
  }
  face(a, b, c, d, col) { const k = this.bucket('solid'), i = k.p.length / 3, q = C(col); k.p.push(...a, ...b, ...c, ...d); const n = new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]).cross(new THREE.Vector3(d[0] - a[0], d[1] - a[1], d[2] - a[2])).normalize(); for (let j = 0; j < 4; j++) { k.n.push(n.x, Math.max(.2, n.y), n.z); k.c.push(q.r, q.g, q.b); k.w.push(0); } k.i.push(i, i + 1, i + 2, i, i + 2, i + 3); }
  // xadrez da largada
  startLine(a = '#fff', b = '#16161d') { const t = this.track, S = t.samples[0], n = 14, w = S.hw * 2 / n; this.cur = 0; for (let r = 0; r < 3; r++) for (let i = 0; i < n; i++) { const f = (l, d) => { const q = t.at(d / t.length, l); return [q.x, q.y + .045, q.z]; }; const l = -S.hw + i * w, d = -1.8 + r * 1.2; this.face(f(l, d), f(l + w, d), f(l + w, d + 1.2), f(l, d + 1.2), (i + r) & 1 ? a : b); }
    for (let i = 0; i < 8; i++) { const q = t.at(-(6 + i * 4) / t.length, i & 1 ? 3 : -3); this.add(T.box, q.x, q.y + .0, q.z, 2.2, .05, .18, a, { ry: q.heading }); for (const e of [-1, 1]) this.add(T.box, q.x + Math.cos(q.heading) * 1.1 * e - Math.sin(q.heading) * .6, q.y, q.z - Math.sin(q.heading) * 1.1 * e - Math.cos(q.heading) * .6, .18, .05, 1.2, a, { ry: q.heading }); } }
  // placas de seta no lado de fora das curvas fechadas
  arrows(cell, post, { min = 1 / 42, h = 1.5, glowBack } = {}) { const t = this.track; let last = -99; for (let i = 0; i < t.n; i++) { const S = t.samples[i]; if (Math.abs(S.curv) < min || i - last < 5) continue; last = i; const sd = S.curv > 0 ? -1 : 1, q = t.at(S.s, sd * (S.hw + SHOULDER + 1.1)); // fora da curva
      const ry = S.heading + Math.PI + sd * .5; this.put(q.x, q.y, q.z, ry, k => { k.box(0, -.8, -.12, .2, h + 1, .2, post); k.box(0, h - .1, -.09, 3.2, 1.7, .12, glowBack || post); k.sign(0, h + .75, 0, S.curv > 0 ? 3 : -3, 1.5, cell); }); } }
  // plateia pulando
  fan(x, y, z, ry, cols, skin) { const r = this.r, id = 1 + (r() * 7 | 0), w = -(id + .12 + r() * .3), c = cols[r() * cols.length | 0]; this.put(x, y, z, ry, k => { const o = { sway: w }; k.add(T.cyl6, 0, 0, 0, .28, .9, .24, mix(c, '#000', .35), { ...o, top: c }); k.add(T.ball0, 0, 1.18, 0, .27, .29, .27, skin[r() * skin.length | 0], o); if (r() < .6) k.add(T.dome, 0, 1.24, 0, .3, .28, .3, cols[r() * cols.length | 0], o); const up = r() < .6 ? 1.0 : -.2; for (const e of [-1, 1]) k.box(e * .34, up > 0 ? .75 : .3, 0, .12, .55, .12, c, o); }); }
  // fecha as malhas
  build({ farFog = false } = {}) {
    for (const k in this.b) { const [name, ch] = k.split('|'); const g = this.own(this.b[k].geo()); let mat = this.mat[name]; if (ch === 'far') { const o = mat; mat = this.own(name === 'glow' ? new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide, fog: farFog }) : this.q === 2 ? new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, fog: farFog, roughness: 1, envMapIntensity: 1.15 }) : new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide, fog: farFog })); if (name === 'sign') mat = o; if (name === 'win') { mat = this.own(o.clone()); mat.fog = false; } }
      const m = new THREE.Mesh(g, mat); m.name = k; m.matrixAutoUpdate = false; m.castShadow = name === 'solid' && ch !== 'far'; m.receiveShadow = m.castShadow; this.group.add(m); }
    this.b = {};
  }
  // modo leve: sol e céu são fixos, então a luz vai para a cor dos vértices e o pixel fica barato
  bake(hemi, sun) {
    const L = sun.position.clone().normalize(), hs = hemi.color.clone().multiplyScalar(hemi.intensity / Math.PI), hg = hemi.groundColor.clone().multiplyScalar(hemi.intensity / Math.PI), sc = sun.color.clone().multiplyScalar(sun.intensity / Math.PI), done = new Map(), basic = new Map();
    this.group.traverse(o => {
      if (!o.isMesh || o.isInstancedMesh || !o.material.isMeshLambertMaterial) return; const g = o.geometry, n = g.attributes.normal, c = g.attributes.color, m = o.material; if (!n || !c) return;
      if (!done.has(g)) { done.set(g, 1); const a = new Float32Array(c.count * 3); for (let i = 0; i < c.count; i++) { const h = n.getY(i) * .5 + .5, d = Math.max(0, n.getX(i) * L.x + n.getY(i) * L.y + n.getZ(i) * L.z); a[i * 3] = c.getX(i) * (hg.r + (hs.r - hg.r) * h + sc.r * d); a[i * 3 + 1] = c.getY(i) * (hg.g + (hs.g - hg.g) * h + sc.g * d); a[i * 3 + 2] = c.getZ(i) * (hg.b + (hs.b - hg.b) * h + sc.b * d); } g.setAttribute('color', new THREE.BufferAttribute(a, 3)); }
      if (m.emissiveMap) return this.glowBase(o, m); if (!basic.has(m)) { const b = this.own(new THREE.MeshBasicMaterial({ map: m.map, vertexColors: true, side: m.side, fog: m.fog, transparent: m.transparent, opacity: m.opacity, alphaTest: m.alphaTest, polygonOffset: m.polygonOffset, polygonOffsetFactor: m.polygonOffsetFactor, polygonOffsetUnits: m.polygonOffsetUnits })); if (m === this.mat.solid) { b.onBeforeCompile = m.onBeforeCompile; b.customProgramCacheKey = () => 'sb'; } basic.set(m, b); } o.material = basic.get(m);
    });
  }
  glowBase(o, m) { // emissivo + luz = mapa * (cor assada + emissivo)
    const c = o.geometry.attributes.color, e = m.emissive, k = m.emissiveIntensity; if (!o.geometry.userData.em) { o.geometry.userData.em = 1; for (let i = 0; i < c.count; i++) c.setXYZ(i, c.getX(i) + e.r * k, c.getY(i) + e.g * k, c.getZ(i) + e.b * k); }
    o.material = this.own(new THREE.MeshBasicMaterial({ map: m.map, vertexColors: true, side: m.side, fog: m.fog }));
  }
  // instâncias animadas. fn(i, t, obj) ajusta obj (Object3D)
  inst(geo, mat, n, fn, every = 1) { const m = new THREE.InstancedMesh(this.own(geo), this.own(mat), n), o = new THREE.Object3D(); m.frustumCulled = false; const up = t => { for (let i = 0; i < n; i++) { fn(i, t, o); o.updateMatrix(); m.setMatrixAt(i, o.matrix); } m.instanceMatrix.needsUpdate = true; }; up(0); let f = 0; this.tick.push(t => { if (f++ % every === 0) up(t); }); this.group.add(m); return m; }
  // geometria avulsa com as mesmas ferramentas (para instanciar)
  loose(fn) { const b = this.b, c = this.cur, r = this.root; this.b = {}; this.cur = 'x'; this.root = null; fn(this); const g = this.b['solid|x'] || this.b['glow|x']; this.b = b; this.cur = c; this.root = r; return g.geo(); }
  world(o) { const { fog, background, envLight, sunDir, minimapColor, cor, luz = {} } = o; const E = envLight;
    const hemi = new THREE.HemisphereLight(E.sky, E.ground, E.hemi), sun = new THREE.DirectionalLight(E.sun, E.sunI); sun.position.copy(sunDir).multiplyScalar(200); this.group.add(hemi, sun, sun.target);
    if (!this.q) this.bake(hemi, sun);
    const self = this; return { agua: this.agua, molhado: this.molhado, nuv: this.nuv, cor, sol: { cor: (this.solC || C('#fff')).clone(), vol: luz.vol || 0, esp: luz.esp || 0 }, group: this.group, fog, background, envLight, sunDir, minimapColor, sun, ground: this.ground, update(dt, t) { self.time.value = t; for (const f of self.tick) f(t); }, dispose() { self.group.parent && self.group.parent.remove(self.group); self.disp.forEach(d => d.dispose()); self.group.traverse(q => q.isInstancedMesh && q.dispose()); } }; }
}
// textura de pista: fn(ctx, W, H) — W = largura da pista, H = comprimento
export function roadTex(fn, W = 512, H = 512) { const c = document.createElement('canvas'); c.width = W; c.height = H; fn(c.getContext('2d'), W, H, rng(3)); return c; }
export function roundRect(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
export const neonText = (txt, col, o = {}) => (g, w, h) => { g.fillStyle = o.bg || '#0b0818'; g.fillRect(0, 0, w, h); if (o.border !== 0) { g.strokeStyle = o.border || col; g.lineWidth = 6; g.shadowColor = o.border || col; g.shadowBlur = 14; g.strokeRect(11, 11, w - 22, h - 22); } const L = txt.split('|'); g.shadowColor = col; g.shadowBlur = o.blur === undefined ? 18 : o.blur; g.fillStyle = col; L.forEach((l, i) => { let s = o.size || (L.length > 1 ? 44 : 60); const y = h / 2 + (i - (L.length - 1) / 2) * s * 1.04; do { g.font = `${s}px Lilita, "Lilita One", "Arial Black", sans-serif`; s -= 2; } while (g.measureText(l).width > w - 38 && s > 12); g.fillText(l, w / 2, y); if (o.blur === undefined) { g.shadowBlur = 0; g.fillStyle = 'rgba(255,255,255,.72)'; g.fillText(l, w / 2, y); g.shadowBlur = 18; g.fillStyle = (o.cols || [col])[(i + 1) % (o.cols || [col]).length]; } }); g.shadowBlur = 0; };
export const board = (txt, bg, fg, border) => neonText(txt, fg, { bg, border: border || fg, blur: 0 });
export const chevron = (bg, fg) => (g, w, h) => { g.fillStyle = bg; g.fillRect(0, 0, w, h); g.fillStyle = fg; for (let i = 0; i < 3; i++) { const x = 22 + i * 76; g.beginPath(); g.moveTo(x, 16); g.lineTo(x + 30, 16); g.lineTo(x + 66, h / 2); g.lineTo(x + 30, h - 16); g.lineTo(x, h - 16); g.lineTo(x + 36, h / 2); g.fill(); } };
