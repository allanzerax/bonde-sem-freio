// Kit de modelagem: junta primitivas em UMA geometria com cor e brilho por vértice.
import { BufferGeometry, BufferAttribute, SphereGeometry, CylinderGeometry, TorusGeometry, TubeGeometry, LatheGeometry, BoxGeometry,
  CatmullRomCurve3, Vector3, Vector2, Matrix4, Euler, Quaternion, Color, MeshPhongMaterial, MeshBasicMaterial } from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

const cc = {}; const col = h => cc[h] || (cc[h] = new Color(h));
const V = a => new Vector3(a[0], a[1], a[2]);
const UP = new Vector3(0, 1, 0), FW = new Vector3(0, 0, 1);

export class Part {
  constructor(q = 2) { this.q = q; this.list = []; this.k = [.38, .52, .66][q]; }
  n(x, min = 4) { return Math.max(min, Math.round(x * this.k)); }
  // c: '#hex' ou função(x,y,z locais)->'#hex'. o: {p,r,s,q(quaternion),g(brilho)}
  add(geo, c, o = {}) {
    const cnt = geo.attributes.position.count, P = geo.attributes.position, colr = new Float32Array(cnt * 3), gl = new Float32Array(cnt).fill(o.g === undefined ? .35 : o.g);
    const fn = typeof c === 'function' ? c : null, base = fn ? null : col(c);
    for (let i = 0; i < cnt; i++) { const k = fn ? col(fn(P.getX(i), P.getY(i), P.getZ(i))) : base; colr[i*3] = k.r; colr[i*3+1] = k.g; colr[i*3+2] = k.b; }
    const s = o.s === undefined ? [1,1,1] : typeof o.s === 'number' ? [o.s,o.s,o.s] : o.s;
    const quat = o.q || new Quaternion().setFromEuler(new Euler(...(o.r || [0,0,0])));
    geo.applyMatrix4(new Matrix4().compose(V(o.p || [0,0,0]), quat, V(s)));
    const g = new BufferGeometry();
    g.setAttribute('position', geo.attributes.position); g.setAttribute('normal', geo.attributes.normal);
    g.setAttribute('color', new BufferAttribute(colr, 3)); g.setAttribute('gloss', new BufferAttribute(gl, 1));
    if (geo.index) g.setIndex(Array.from(geo.index.array)); else g.setIndex(Array.from({ length: cnt }, (_, i) => i));
    this.list.push(g); return this;
  }
  sph(c, p, r, o = {}) {
    const R = typeof r === 'number' ? [r,r,r] : r, m = Math.max(...R);
    const sg = o.seg || (m > .28 ? [28,19] : m > .15 ? [18,12] : m > .06 ? [11,7] : [8,5]);
    return this.add(new SphereGeometry(1, this.n(sg[0], 5), this.n(sg[1], 4), o.ph || 0, o.pl || Math.PI*2, o.th || 0, o.tl || Math.PI), c, { ...o, p, s: R });
  }
  box(c, p, d, o = {}) {
    const rad = Math.min(o.rad === undefined ? .03 : o.rad, Math.min(...d) * .49);
    const g = rad < .021 || (this.q === 0 && rad < .1) || (this.q === 1 && rad < .035) ? new BoxGeometry(...d) : new RoundedBoxGeometry(d[0], d[1], d[2], Math.min(this.q || 1, o.rs || 1), rad);
    return this.add(g, c, { ...o, p });
  }
  cyl(c, p, r1, r2, h, o = {}) { return this.add(new CylinderGeometry(r1, r2, h, this.n(o.seg || (Math.max(r1,r2) > .15 ? 18 : 9), 5), 1, !!o.open), c, { ...o, p }); }
  tor(c, p, R, r, o = {}) { return this.add(new TorusGeometry(R, r, this.n(o.sr || 6, 3), this.n(o.seg || 18, 7), o.arc || Math.PI*2), c, { ...o, p }); }
  // cápsula cônica entre a e b
  limb(c, a, b, r1, r2, o = {}) {
    const A = V(a), B = V(b), d = B.clone().sub(A), L = d.length(), q = new Quaternion().setFromUnitVectors(UP, d.normalize()), pr = [], m = this.n(3, 2);
    for (let i = 0; i <= m; i++) { const t = -Math.PI/2 + i/m*Math.PI/2; pr.push(new Vector2(Math.max(.0001, Math.cos(t)*r1), Math.sin(t)*r1)); }
    for (let i = 0; i <= m; i++) { const t = i/m*Math.PI/2; pr.push(new Vector2(Math.max(.0001, Math.cos(t)*r2), L + Math.sin(t)*r2)); }
    return this.add(new LatheGeometry(pr, this.n(o.seg || (Math.max(r1,r2) > .12 ? 14 : 8), 5)), c, { ...o, p: a, q });
  }
  lathe(c, pts, o = {}) { return this.add(new LatheGeometry(pts.map(p => new Vector2(p[0], p[1])), this.n(o.seg || 18, 6)), c, o); }
  tube(c, pts, r, o = {}) {
    const cv = new CatmullRomCurve3(pts.map(V)), sg = this.n(o.seg || pts.length * 4, 3), rs = this.n(o.rs || 6, 3), g = new TubeGeometry(cv, sg, r, rs);
    if (o.taper) { const P = g.attributes.position; for (let i = 0; i <= sg; i++) { const m = cv.getPointAt(i/sg), k = o.taper(i/sg); for (let j = 0; j <= rs; j++) { const x = i*(rs+1)+j; P.setXYZ(x, m.x+(P.getX(x)-m.x)*k, m.y+(P.getY(x)-m.y)*k, m.z+(P.getZ(x)-m.z)*k); } } }
    return this.add(g, c, o);
  }
  // pinta achatada sobre um elipsoide (centro ce, raios R) na direção d
  spot(c, ce, R, d, w, h = w, o = {}) {
    const D = V(d).normalize(), k = 1 / Math.sqrt((D.x/R[0])**2 + (D.y/R[1])**2 + (D.z/R[2])**2), P = D.clone().multiplyScalar(k);
    const N = new Vector3(P.x/R[0]**2, P.y/R[1]**2, P.z/R[2]**2).normalize(), q = new Quaternion().setFromUnitVectors(FW, N);
    if (o.roll) q.multiply(new Quaternion().setFromAxisAngle(FW, o.roll));
    P.add(V(ce));
    if (o.ring) return this.tor(c, [P.x,P.y,P.z], w, w*.36, { q, seg: 7, sr: 3, s: [1, h/w, .5], g: o.g, arc: o.arc });
    return this.sph(c, [P.x,P.y,P.z], [w, h, o.t || .014], { q, seg: [8,5], g: o.g });
  }
  build() {
    const g = this.list.length ? mergeGeometries(this.list) : new BufferGeometry(); this.list.forEach(x => x.dispose()); this.list = [];
    if (g.attributes.position) g.computeBoundingSphere(); return g;
  }
}
// Vinil: phong + brilho por vértice + luz de contorno. Efeitos por uniforms.
// Modo leve (TV): mesma cara, com a luz calculada por vértice em vez de por pixel.
const LUZ = { uSky: { value: new Color() }, uGnd: { value: new Color() }, uSun: { value: new Color() }, uDir: { value: new Vector3(0, 1, 0) } }; let lite = false;
export function setLite(v) { lite = v; }
export function setLight(E, dir) { const k = 1 / Math.PI; LUZ.uSky.value.set(E.sky).multiplyScalar(E.hemi * k); LUZ.uGnd.value.set(E.ground).multiplyScalar(E.hemi * k); LUZ.uSun.value.set(E.sun).multiplyScalar(E.sunI * k); LUZ.uDir.value.copy(dir).normalize(); }
function vinylLite() {
  const m = new MeshBasicMaterial({ vertexColors: true });
  const u = m.userData.u = { uRim: { value: .32 }, uT: { value: 0 }, uInv: { value: 0 }, uDark: { value: 0 }, uFlash: { value: 0 } };
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, u, LUZ);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float gloss; varying vec3 vLz; varying vec4 vEx; uniform vec3 uSky,uGnd,uSun,uDir; uniform float uRim;')
      .replace('#include <project_vertex>', `#include <project_vertex>
        vec3 nW=normalize(mat3(modelMatrix)*normal), vW=normalize(cameraPosition-(modelMatrix*vec4(transformed,1.)).xyz); float nv=max(dot(nW,vW),0.), up=nW.y*.5+.5;
        float rm=(1.-nv)*(1.-nv)*(1.-nv); float sp=pow(max(dot(nW,normalize(vW+uDir)),0.),40.)*gloss;
        vLz=(mix(uGnd,uSky,up)+uSun*max(dot(nW,uDir),0.))*mix(.80,1.06,up); vEx=vec4(uSun*sp*1.1+vec3(rm*uRim*.3*(.45+.55*clamp(nW.y+.4,0.,1.))),rm); vLz+=rm*uRim*.7*(.45+.55*clamp(nW.y+.4,0.,1.));`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vLz; varying vec4 vEx; uniform float uT,uInv,uDark,uFlash;')
      .replace('#include <opaque_fragment>', `outgoingLight=diffuseColor.rgb*vLz+vEx.rgb;
        if(uInv>.01){ vec3 rb=.5+.5*cos(uT*7.+gl_FragCoord.y*.02+vec3(0.,2.1,4.2)); outgoingLight=mix(outgoingLight,outgoingLight*.55+rb*(.35+vEx.a),uInv); }
        outgoingLight*=1.-uDark*.72; outgoingLight+=uFlash;
        #include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => 'vinylL'; return m;
}
export function vinyl(opts = {}) {
  if (lite) return vinylLite();
  const m = new MeshPhongMaterial({ vertexColors: true, shininess: 48, specular: 0xffffff, ...opts });
  const u = m.userData.u = { uRim: { value: .32 }, uT: { value: 0 }, uInv: { value: 0 }, uDark: { value: 0 }, uFlash: { value: 0 } };
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float gloss; varying float vGl; varying float vUp;')
      .replace('#include <project_vertex>', '#include <project_vertex>\nvGl=gloss; vUp=normalize(mat3(modelMatrix)*objectNormal).y;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vGl; varying float vUp; uniform float uRim,uT,uInv,uDark,uFlash;')
      .replace('#include <specularmap_fragment>', 'float specularStrength=vGl;')
      .replace('#include <opaque_fragment>', `float rm=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
        outgoingLight*=mix(.80,1.06,vUp*.5+.5);
        outgoingLight+=rm*uRim*(.45+.55*clamp(vUp+.4,0.,1.))*(diffuseColor.rgb*.7+.3);
        vec3 rb=.5+.5*cos(uT*7.+vViewPosition.y*3.+vViewPosition.x*2.+vec3(0.,2.1,4.2));
        outgoingLight=mix(outgoingLight,outgoingLight*.55+rb*(.35+rm),uInv);
        outgoingLight*=1.-uDark*.72; outgoingLight+=uFlash;
        #include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => 'vinyl1';
  return m;
}
