// Partículas, rastros, ondas de choque, sombras e pós-processamento.
import * as THREE from 'three';
const rnd = (a, b) => a + Math.random() * (b - a);
// atlas 4x2: 0 fumaça 1 faísca 2 estrela 3 anel 4 confete 5 folha 6 gota 7 brilho
function atlas() {
  const c = document.createElement('canvas'); c.width = 512; c.height = 256; const g = c.getContext('2d');
  const cell = (i, f) => { g.save(); g.translate((i % 4) * 128 + 64, (i >> 2) * 128 + 64); g.fillStyle = g.strokeStyle = '#fff'; f(); g.restore(); };
  const rad = (r, stops) => { const q = g.createRadialGradient(0, 0, 0, 0, 0, r); stops.forEach(([o, a]) => q.addColorStop(o, `rgba(255,255,255,${a})`)); g.fillStyle = q; g.beginPath(); g.arc(0, 0, r, 0, 7); g.fill(); };
  cell(0, () => { for (const [x, y, r] of [[0,0,34],[-20,10,24],[20,8,26],[4,-20,26],[-12,-14,22]]) { g.save(); g.translate(x, y); rad(r, [[0,.75],[.65,.6],[1,0]]); g.restore(); } });
  cell(1, () => { g.scale(.32, 1); rad(58, [[0,1],[.35,.95],[1,0]]); });
  cell(2, () => { g.lineJoin = 'round'; g.lineWidth = 10; g.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 22 : 48, a = i * Math.PI / 5 - Math.PI / 2; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); } g.closePath(); g.fill(); g.stroke(); });
  cell(3, () => { g.lineWidth = 9; g.beginPath(); g.arc(0, 0, 46, 0, 7); g.stroke(); });
  cell(4, () => { g.rotate(.4); g.fillRect(-34, -20, 68, 40); });
  cell(5, () => { g.beginPath(); g.moveTo(0, -52); g.quadraticCurveTo(38, 0, 0, 52); g.quadraticCurveTo(-38, 0, 0, -52); g.fill(); });
  cell(6, () => { g.beginPath(); g.moveTo(0, -50); g.quadraticCurveTo(30, 10, 0, 40); g.quadraticCurveTo(-30, 10, 0, -50); g.fill(); });
  cell(7, () => rad(60, [[0,1],[.18,.7],[.5,.18],[1,0]]));
  const t = new THREE.CanvasTexture(c); t.flipY = false; return t;
}
const VS = `attribute vec4 aCol; attribute vec3 aDat; uniform float uH; varying vec4 vC; varying float vT; varying float vR;
#include <fog_pars_vertex>
void main(){ vC=aCol; vT=aDat.y; vR=aDat.z; vec4 mvPosition=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*mvPosition;
 gl_PointSize=min(aDat.x*uH*projectionMatrix[1][1]*.5/max(.4,-mvPosition.z),uH*.6);
 vC.a*=smoothstep(.5,2.5,-mvPosition.z);
 #include <fog_vertex>
}`;
const FS = `uniform sampler2D map; varying vec4 vC; varying float vT; varying float vR;
void main(){ vec2 p=gl_PointCoord-.5; float c=cos(vR),s=sin(vR); p=vec2(c*p.x-s*p.y,s*p.x+c*p.y)+.5; if(p.x<0.||p.y<0.||p.x>1.||p.y>1.)discard;
 float t=floor(vT+.5); vec2 uv=(vec2(mod(t,4.),floor(t/4.))+p*.98+.01)*vec2(.25,.5); float a=texture2D(map,uv).a*vC.a; if(a<.01)discard; gl_FragColor=vec4(vC.rgb,a);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`;
class Particles {
  constructor(max, add, map) {
    this.max = max; this.i = 0; this.live = 0; const g = this.geo = new THREE.BufferGeometry();
    this.pos = new Float32Array(max * 3).fill(-9999); this.col = new Float32Array(max * 4); this.dat = new Float32Array(max * 3);
    this.vel = new Float32Array(max * 3); this.p = new Float32Array(max * 8); // vida, vidaMax, tam0, tam1, grav, arrasto, giro, alfa
    const at = (n, a, s) => { const b = new THREE.BufferAttribute(a, s); b.setUsage(THREE.DynamicDrawUsage); g.setAttribute(n, b); };
    at('position', this.pos, 3); at('aCol', this.col, 4); at('aDat', this.dat, 3);
    this.mat = new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: FS, uniforms: { map: { value: map }, uH: { value: 720 } }, transparent: true, depthWrite: false, blending: add ? THREE.AdditiveBlending : THREE.NormalBlending });
    this.obj = new THREE.Points(g, this.mat); this.obj.frustumCulled = false; this.obj.renderOrder = add ? 12 : 11;
  }
  emit(x, y, z, vx, vy, vz, c, life, s0, s1, type, { grav = 0, drag = 0, spin = 0, a = 1 } = {}) {
    this.live++; const i = this.i = (this.i + 1) % this.max, j = i * 3, k = i * 8, q = i * 4;
    this.pos[j] = x; this.pos[j+1] = y; this.pos[j+2] = z; this.vel[j] = vx; this.vel[j+1] = vy; this.vel[j+2] = vz;
    this.col[q] = c.r; this.col[q+1] = c.g; this.col[q+2] = c.b; this.col[q+3] = a; this.dat[j] = s0; this.dat[j+1] = type; this.dat[j+2] = Math.random() * 6.28;
    this.p.set([life, life, s0, s1, grav, drag, spin, a], k);
  }
  update(dt) {
    const { p, pos, vel, col, dat } = this; if (!this.live) { this.obj.visible = false; return; } this.obj.visible = true; let n = 0;
    for (let i = 0; i < this.max; i++) { const k = i * 8; if (p[k] <= 0) continue; n++; const j = i * 3; p[k] -= dt;
      if (p[k] <= 0) { pos[j+1] = -9999; col[i*4+3] = 0; continue; }
      const t = 1 - p[k] / p[k+1], d = Math.exp(-p[k+5] * dt); vel[j] *= d; vel[j+1] = vel[j+1] * d - p[k+4] * dt; vel[j+2] *= d;
      pos[j] += vel[j] * dt; pos[j+1] += vel[j+1] * dt; pos[j+2] += vel[j+2] * dt;
      dat[j] = p[k+2] + (p[k+3] - p[k+2]) * Math.sqrt(t); dat[j+2] += p[k+6] * dt; col[i*4+3] = p[k+7] * (t < .1 ? t * 10 : 1 - (t - .1) / .9); }
    this.live = n; for (const a in this.geo.attributes) this.geo.attributes[a].needsUpdate = true;
  }
}
const C = h => new THREE.Color(h);
export const LEVEL_COL = [C('#ffffff'), C('#19e0d2'), C('#ffcf26'), C('#ff4fb0')];
const CONF = ['#ff3d4f','#ffd02e','#2f9bff','#3ddc6b','#ff7fd0'].map(C), DUST = C('#d9c7a6'), WHITE = C('#ffffff'), FIRE = [C('#fff2a8'), C('#ffb02e'), C('#ff5a1f')], SMOKE = C('#e8eef5'), STAR = C('#ffe14a');
export class FX {
  constructor(scene, nRacers, quality) {
    this.q = quality; this.scene = scene; this.group = new THREE.Group(); scene.add(this.group); const map = atlas(); this.map = map;
    this.k = [0.45, 0.8, 1][quality];
    this.soft = new Particles([350, 700, 1100][quality], false, map); this.glow = new Particles([350, 700, 1100][quality], true, map);
    this.group.add(this.soft.obj, this.glow.obj);
    // sombras de contato
    const sc = document.createElement('canvas'); sc.width = sc.height = 64; const g = sc.getContext('2d'), gr = g.createRadialGradient(32, 32, 4, 32, 32, 32); gr.addColorStop(0, 'rgba(0,0,0,.62)'); gr.addColorStop(.55, 'rgba(0,0,0,.42)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
    this.sh = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(sc), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }), nRacers); this.sh.frustumCulled = false; this.sh.renderOrder = 3; this.group.add(this.sh);
    // marcas de derrapagem: anel de quads
    this.SK = [120, 260, 420][quality]; this.si = 0; this.sp = new Float32Array(this.SK * 12).fill(-9999); this.sc = new Float32Array(this.SK * 16);
    const sg = this.sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.BufferAttribute(this.sp, 3)); sg.setAttribute('color', new THREE.BufferAttribute(this.sc, 4));
    const ix = []; for (let i = 0; i < this.SK; i++) ix.push(i*4, i*4+2, i*4+1, i*4+1, i*4+2, i*4+3); sg.setIndex(ix);
    this.skid = new THREE.Mesh(sg, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 })); this.skid.frustumCulled = false; this.skid.renderOrder = 2; this.group.add(this.skid);
    this.last = new Map();
    // ondas de choque
    this.rings = []; for (let i = 0; i < 6; i++) { const m = new THREE.Mesh(new THREE.RingGeometry(.86, 1, 40).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending })); m.visible = false; m.userData = { t: 1, r: 1, d: 1 }; this.rings.push(m); this.group.add(m); }
    // linhas de velocidade: triângulos finos nas bordas (antes era um SVG de tela cheia por cima do 3D)
    const N = 34, lp = new Float32Array(N * 9), lg = new THREE.BufferGeometry(); for (let i = 0; i < N; i++) for (let v = 0; v < 3; v++) lp.set([(i + Math.random() * .6) / N * 6.283, v, Math.random() * 0 + i * .37], i * 9 + v * 3); lg.setAttribute('position', new THREE.BufferAttribute(lp, 3));
    this.lines = new THREE.Mesh(lg, new THREE.ShaderMaterial({ transparent: true, depthTest: false, depthWrite: false, side: THREE.DoubleSide, uniforms: { uI: { value: 0 }, uT: { value: 0 }, uA: { value: 1.7 } },
      vertexShader: 'uniform float uT,uA; varying float a; void main(){ float k=fract(sin(position.z*91.7+floor(uT*14.+position.z)*7.3)*437.5), an=position.x+k*.16; float tip=step(position.y,.5); float r=tip>.5?.74+k*.34:1.75; float w=(position.y-1.5)*2.*(1.-tip)*(.012+.014*k); vec2 d=vec2(cos(an),sin(an)), q=d*r+vec2(-d.y,d.x)*w; a=1.-tip; if(uA<1.)q.y*=1.; gl_Position=vec4(q,0.,1.); }',
      fragmentShader: 'uniform float uI; varying float a; void main(){ gl_FragColor=vec4(1.,1.,1.,a*uI); }' })); this.lines.frustumCulled = false; this.lines.renderOrder = 30; this.group.add(this.lines);
    this.M = new THREE.Matrix4(); this.Q = new THREE.Quaternion(); this.E = new THREE.Euler(0, 0, 0, 'YXZ'); this.P = new THREE.Vector3(); this.S = new THREE.Vector3();
  }
  ring(x, y, z, r, color, d = .6) { const m = this.rings.find(m => !m.visible) || this.rings[0]; m.visible = true; m.position.set(x, y + .3, z); m.material.color.set(color); Object.assign(m.userData, { t: 0, r, d }); }
  n(c) { return Math.max(1, Math.round(c * this.k)); }
  burst(x, y, z, n, col, { v = 7, up = 5, type = 1, life = .6, size = .5, grav = 14, add = true, to = 0.05, spin = 0, drag = 1.5 } = {}) {
    const P = add ? this.glow : this.soft; for (let i = this.n(n); i--;) { const a = rnd(0, 6.28), s = rnd(.3, 1) * v; P.emit(x, y, z, Math.cos(a) * s, rnd(.2, 1) * up, Math.sin(a) * s, Array.isArray(col) ? col[Math.random() * col.length | 0] : col, life * rnd(.6, 1.2), size * rnd(.7, 1.3), to, type, { grav, spin: spin * rnd(-1, 1), drag }); }
  }
  puff(x, y, z, n, col = SMOKE, size = 1.2, v = 3) { for (let i = this.n(n); i--;) { const a = rnd(0, 6.28); this.soft.emit(x, y + .2, z, Math.cos(a) * v * rnd(.4, 1), rnd(.5, 2), Math.sin(a) * v * rnd(.4, 1), col, rnd(.4, .8), size * .4, size * 1.8, 0, { drag: 3, spin: rnd(-2, 2), a: .6 }); } }
  event(t, r, d) {
    if (t === 'hit') { this.burst(r.x, r.y + 1, r.z, 14, STAR, { type: 2, size: .75, to: .2, v: 6, up: 8, add: false, life: .9, spin: 6 }); this.puff(r.x, r.y, r.z, 8); this.ring(r.x, r.y, r.z, 4, '#ffe14a', .4); }
    else if (t === 'mini') this.burst(r.x - Math.sin(r.h), r.y + .3, r.z - Math.cos(r.h), 12, LEVEL_COL[d], { v: 5, up: 5, size: .5 });
    else if (t === 'boost') { this.burst(r.x - Math.sin(r.h) * 1.2, r.y + .5, r.z - Math.cos(r.h) * 1.2, 12, FIRE, { v: 6, up: 3, type: 7, size: 1 }); this.ring(r.x, r.y, r.z, 3, '#ffb02e', .35); }
    else if (t === 'box') { this.burst(d.x, d.y, d.z, 18, CONF, { type: 4, v: 6, up: 8, size: .42, to: .3, add: false, life: 1, spin: 9 }); this.burst(d.x, d.y, d.z, 3, WHITE, { type: 7, v: 1, size: 3, life: .3, grav: 0 }); }
    else if (t === 'land') { this.puff(r.x, r.y, r.z, d ? 12 : 5, DUST, 1.3, 4); }
    else if (t === 'wall') this.burst(r.x, r.y + .5, r.z, 10, FIRE, { v: 7, up: 5, size: .45 });
    else if (t === 'bump') this.burst((r.x + d.x) / 2, r.y + .8, (r.z + d.z) / 2, 6, STAR, { type: 2, v: 4, up: 4, size: .5, add: false, life: .45 });
    else if (t === 'smash') { const J = d.type === 'jaca', K = d.type === 'coco'; this.burst(d.x, d.y + .6, d.z, 14, J ? [C('#ffd84a'), C('#8fae3a')] : K ? [C('#7a4a25'), C('#fff8ea')] : [C('#35b6ff'), C('#ffffff')], { type: J ? 6 : 4, add: false, v: 6, up: 7, size: .5, to: .2, spin: 8, life: .8 }); this.puff(d.x, d.y, d.z, 4); }
    else if (t === 'use') { if (d === 'pamonha') { for (let i = 0; i < 3; i++) this.ring(r.x, r.y + i * .5, r.z, 22 - i * 5, ['#ffe14a', '#ffb02e', '#fff'][i], .7 + i * .12); } else if (d === 'apagao') this.ring(r.x, r.y, r.z, 30, '#7d6bff', .8); else if (d === 'frevo') this.burst(r.x, r.y + 1, r.z, 30, CONF, { type: 4, add: false, v: 9, up: 10, size: .5, to: .3, life: 1.3, spin: 9 }); else if (d === 'guarda') this.ring(r.x, r.y, r.z, 3, '#7fe8ff', .5); }
    else if (t === 'shieldbreak') this.burst(r.x, r.y + 1, r.z, 16, C('#9ff0ff'), { type: 4, v: 7, up: 6, size: .4, spin: 8 });
    else if (t === 'finish') { for (let i = 0; i < 3; i++) this.burst(r.x + rnd(-3, 3), r.y + 3, r.z + rnd(-3, 3), 26, CONF, { type: 4, add: false, v: 8, up: 11, size: .5, to: .35, grav: 9, life: 2, spin: 8 }); }
    else if (t === 'trick') this.burst(r.x, r.y + 1, r.z, 10, STAR, { type: 2, v: 4, up: 4, size: .55, grav: 0 });
  }
  racers(list, dt, dust) {
    list.forEach((r, i) => {
      const sx = Math.sin(r.h), cx = Math.cos(r.h), hgt = Math.max(0, r.y - r.ground), sc = Math.max(.35, 1 - hgt * .14);
      this.E.set(-Math.atan(r.pitch || 0) * Math.cos(r.h - (r.th || r.h)), r.h, 0); this.Q.setFromEuler(this.E); this.P.set(r.x, r.ground + .06, r.z); this.S.set(2.5 * sc, 1, 3.3 * sc); this.M.compose(this.P, this.Q, this.S); this.sh.setMatrixAt(i, this.M);
      const bx = r.x - sx * .95, bz = r.z - cx * .95, em = p => Math.random() < p * dt * this.k;
      const wheels = [[bx + cx * .75, bz - sx * .75], [bx - cx * .75, bz + sx * .75]];
      if (r.drift && !r.air) { const c = LEVEL_COL[r.level];
        for (const [x, z] of wheels) { if (em(60)) this.glow.emit(x, r.y + .12, z, rnd(-3, 3) - sx * 4, rnd(2, 6), rnd(-3, 3) - cx * 4, r.level ? c : FIRE[0], rnd(.2, .45), r.level ? .55 : .3, .05, 1, { grav: 14 }); if (r.level && em(30)) this.glow.emit(x, r.y + .2, z, 0, .5, 0, c, .16, 1.5, .8, 7); if (em(16)) this.soft.emit(x, r.y + .2, z, rnd(-1, 1), rnd(.6, 1.6), rnd(-1, 1), SMOKE, .6, .5, 1.9, 0, { a: .4, drag: 2 }); }
        this._skid(r, wheels, .42);
      } else this.last.delete(r);
      if (r.boostT > 0) { if (em(80)) { const w = wheels[Math.random() * 2 | 0]; this.glow.emit(w[0], r.y + .4, w[1], -sx * 6 + rnd(-1, 1), rnd(0, 1.5), -cx * 6 + rnd(-1, 1), FIRE[Math.random() * 3 | 0], rnd(.18, .4), 1.3, .1, 7); } }
      if (r.off && Math.abs(r.v) > 5 && em(34)) this.soft.emit(bx, r.y + .2, bz, rnd(-2, 2), rnd(1, 3), rnd(-2, 2), dust || DUST, .7, .6, 2.2, 0, { a: .55, drag: 2 });
      if (r.frevo > 0) { if (em(50)) this.glow.emit(r.x + rnd(-1, 1), r.y + rnd(.3, 2.2), r.z + rnd(-1, 1), 0, 1, 0, CONF[Math.random() * 5 | 0], .6, .7, .1, 2, { spin: 4 }); }
      if (r.spinT > 0 && em(20)) this.glow.emit(r.x + rnd(-1, 1), r.y + 2.2, r.z + rnd(-1, 1), 0, .8, 0, STAR, .5, .5, .1, 2, { spin: 6 });
    });
    this.sh.instanceMatrix.needsUpdate = true;
  }
  _skid(r, w, a) {
    const L = this.last.get(r); if (L && Math.hypot(L[0][0] - w[0][0], L[0][1] - w[0][1]) < .9) return;
    if (L && Math.hypot(L[0][0] - w[0][0], L[0][1] - w[0][1]) < 4) for (let s = 0; s < 2; s++) {
      const [x0, z0] = L[s], [x1, z1] = w[s], d = Math.hypot(x1 - x0, z1 - z0) || 1, nx = -(z1 - z0) / d * .13, nz = (x1 - x0) / d * .13, i = this.si = (this.si + 1) % this.SK;
      this.sp.set([x0 + nx, L.y, z0 + nz, x0 - nx, L.y, z0 - nz, x1 + nx, r.y + .05, z1 + nz, x1 - nx, r.y + .05, z1 - nz], i * 12);
      for (let v = 0; v < 4; v++) this.sc.set([.05, .045, .06, a], i * 16 + v * 4);
      this.skDirty = true;
    }
    const c = w.map(p => p.slice()); c.y = r.y + .05; this.last.set(r, c);
  }
  update(dt) {
    this.soft.update(dt); this.glow.update(dt);
    if (this.skDirty) { this.skDirty = false; this.sg.attributes.position.needsUpdate = true; this.sg.attributes.color.needsUpdate = true; }
    for (const m of this.rings) if (m.visible) { const u = m.userData; u.t += dt / u.d; if (u.t >= 1) { m.visible = false; continue; } const e = 1 - (1 - u.t) ** 3; m.scale.setScalar(.5 + u.r * e); m.material.opacity = (1 - u.t) * .9; }
  }
  setLines(v, t, asp) { this.lines.visible = v > .02; const u = this.lines.material.uniforms; u.uI.value = v; u.uT.value = t; u.uA.value = asp; }
  setHeight(h) { this.soft.mat.uniforms.uH.value = h; this.glow.mat.uniforms.uH.value = h; }
  dispose() { this.scene.remove(this.group); this.group.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) { if (o.material.map) o.material.map.dispose(); o.material.dispose(); } }); this.map.dispose(); }
}
// Bloom leve próprio (só na qualidade alta)
export class Post {
  constructor(renderer) {
    this.r = renderer; this.scene = new THREE.Scene(); this.cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); this.quad.frustumCulled = false; this.scene.add(this.quad);
    const o = { type: THREE.HalfFloatType, depthBuffer: false }; this.main = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 4 }); this.a = new THREE.WebGLRenderTarget(4, 4, o); this.b = new THREE.WebGLRenderTarget(4, 4, o);
    const vs = 'varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }', mk = (fs, u) => new THREE.ShaderMaterial({ vertexShader: vs, fragmentShader: fs, uniforms: u, depthTest: false, depthWrite: false });
    this.bright = mk('uniform sampler2D t; varying vec2 v; void main(){ vec3 c=min(texture2D(t,v).rgb,vec3(6.)); float l=max(c.r,max(c.g,c.b)); gl_FragColor=vec4(c*smoothstep(.95,1.7,l),1.); }', { t: { value: null } }); this.bright.toneMapped = false;
    this.blur = mk('uniform sampler2D t; uniform vec2 d; varying vec2 v; void main(){ vec3 c=texture2D(t,v).rgb*.227; c+=(texture2D(t,v+d*1.385).rgb+texture2D(t,v-d*1.385).rgb)*.316; c+=(texture2D(t,v+d*3.231).rgb+texture2D(t,v-d*3.231).rgb)*.07; gl_FragColor=vec4(c,1.); }', { t: { value: null }, d: { value: new THREE.Vector2() } }); this.blur.toneMapped = false;
    this.comp = mk('uniform sampler2D t; uniform sampler2D b; varying vec2 v; void main(){ vec3 c=texture2D(t,v).rgb+texture2D(b,v).rgb*.4; float l=dot(c,vec3(.2126,.7152,.0722)); c=max(mix(vec3(l),c,1.2),0.); c*=1.-.22*pow(length(v-.5)*1.35,3.); gl_FragColor=vec4(c,1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}', { t: { value: null }, b: { value: null } });
  }
  size(w, h) { this.main.setSize(w, h); this.w = Math.max(2, w >> 2); this.h = Math.max(2, h >> 2); this.a.setSize(this.w, this.h); this.b.setSize(this.w, this.h); }
  _pass(m, to) { this.quad.material = m; this.r.setRenderTarget(to); this.r.render(this.scene, this.cam); }
  finish() {
    const r = this.r; this.bright.uniforms.t.value = this.main.texture; this._pass(this.bright, this.a);
    for (const k of [1, 2.2]) { this.blur.uniforms.t.value = this.a.texture; this.blur.uniforms.d.value.set(k / this.w, 0); this._pass(this.blur, this.b); this.blur.uniforms.t.value = this.b.texture; this.blur.uniforms.d.value.set(0, k / this.h); this._pass(this.blur, this.a); }
    this.comp.uniforms.t.value = this.main.texture; this.comp.uniforms.b.value = this.a.texture; this._pass(this.comp, null);
  }
}
