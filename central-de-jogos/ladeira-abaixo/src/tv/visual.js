// Acabamento de imagem do modo caprichado: mapa de relevo/rugosidade, sombra que amacia com a distância, reflexo planar,
// nuvens, oclusão de ambiente, luz volumétrica, espalhamento no ar, desfoque de movimento e correção de cor.
import * as THREE from 'three';
const C3 = c => new THREE.Color(c);

// ---------- mapa de ruído que se repete: rg = relevo (normal), b = manchas, a = rugosidade ----------
let mapa;
export function mapaGrao() {
  if (mapa) return mapa; const N = 256, H = new Float32Array(N * N), G = new Float32Array(N * N), h = (x, y, s) => { let a = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(s, 1442695041); a = Math.imul(a ^ (a >>> 13), 1274126177); return ((a ^ (a >>> 16)) >>> 0) / 4294967296; };
  const oit = (out, f, k, s) => { for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const u = x / N * f, v = y / N * f, i = u | 0, j = v | 0, a = u - i, b = v - j, p = a * a * (3 - 2 * a), q = b * b * (3 - 2 * b), w = (m, n) => h((i + m) % f, (j + n) % f, s); out[y * N + x] += k * ((w(0, 0) * (1 - p) + w(1, 0) * p) * (1 - q) + (w(0, 1) * (1 - p) + w(1, 1) * p) * q - .5); } };
  oit(H, 8, .55, 1); oit(H, 16, .4, 2); oit(H, 32, .28, 3); oit(H, 64, .2, 4); oit(H, 128, .12, 5); oit(G, 8, .8, 6); oit(G, 32, .5, 7); oit(G, 128, .4, 8);
  const D = new Uint8Array(N * N * 4), c = v => Math.max(0, Math.min(255, Math.round((v * .5 + .5) * 255))), at = (x, y) => H[((y + N) % N) * N + (x + N) % N];
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const o = (y * N + x) * 4; D[o] = c((at(x - 1, y) - at(x + 1, y)) * 2.6); D[o + 1] = c((at(x, y - 1) - at(x, y + 1)) * 2.6); D[o + 2] = c(H[y * N + x] * 1.7); D[o + 3] = c(G[y * N + x] * 1.5); }
  mapa = new THREE.DataTexture(D, N, N, THREE.RGBAFormat); mapa.wrapS = mapa.wrapT = THREE.RepeatWrapping; mapa.magFilter = THREE.LinearFilter; mapa.minFilter = THREE.LinearMipmapLinearFilter; mapa.generateMipmaps = true; mapa.anisotropy = 4; mapa.needsUpdate = true; return mapa;
}
// ---------- reflexo planar: a cena espelhada num plano horizontal, em resolução baixa ----------
const preto = new THREE.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1); preto.needsUpdate = true;
export const REFL = { tex: { value: preto }, m: { value: new THREE.Matrix4() }, on: { value: 0 } };
const vc = new THREE.PerspectiveCamera(), pl = new THREE.Plane(), v4 = new THREE.Vector4(), q4 = new THREE.Vector4(), va = new THREE.Vector3(), vb = new THREE.Vector3(), UP = new THREE.Vector3(0, 1, 0), fru = new THREE.Frustum(), mm = new THREE.Matrix4(); let rtR;
export const REFLETE = `uniform sampler2D uRT; uniform mat4 uRM; uniform float uRon; vec3 reflexo(vec3 p, vec2 d){ vec4 q=uRM*vec4(p,1.); return min(texture2D(uRT,clamp(q.xy/q.w+d,.002,.998)).rgb,vec3(4.)); }`;
export function semReflexo() { REFL.on.value = 0; REFL.tex.value = preto; }
export function reflexo(renderer, scene, cam, y, w, h, caixa) {
  REFL.on.value = 0; REFL.tex.value = preto; cam.getWorldPosition(va); if (va.y < y + .1) return false;
  if (caixa) { fru.setFromProjectionMatrix(mm.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse)); if (!fru.intersectsBox(caixa)) return false; }
  if (!rtR) rtR = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType }); w = Math.max(64, w | 0); h = Math.max(64, h | 0); if (rtR.width !== w || rtR.height !== h) rtR.setSize(w, h);
  cam.getWorldDirection(vb); vc.up.set(0, 1, 0).transformDirection(cam.matrixWorld); vc.up.y *= -1; vc.position.set(va.x, 2 * y - va.y, va.z); vc.lookAt(va.x + vb.x, 2 * y - va.y - vb.y, va.z + vb.z); vc.near = cam.near; vc.far = cam.far; vc.updateMatrixWorld(); vc.projectionMatrix.copy(cam.projectionMatrix);
  REFL.m.value.set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1).multiply(vc.projectionMatrix).multiply(vc.matrixWorldInverse);
  pl.setFromNormalAndCoplanarPoint(UP, va.set(0, y + .06, 0)).applyMatrix4(vc.matrixWorldInverse); const e = vc.projectionMatrix.elements; v4.set(pl.normal.x, pl.normal.y, pl.normal.z, pl.constant); q4.set((Math.sign(v4.x) + e[8]) / e[0], (Math.sign(v4.y) + e[9]) / e[5], -1, (1 + e[10]) / e[14]); v4.multiplyScalar(2 / v4.dot(q4)); e[2] = v4.x; e[6] = v4.y; e[10] = v4.z + 1; e[14] = v4.w; vc.projectionMatrixInverse.copy(vc.projectionMatrix).invert();
  const au = renderer.shadowMap.autoUpdate; renderer.shadowMap.autoUpdate = false; renderer.setRenderTarget(rtR); renderer.setScissorTest(false); renderer.clear(); renderer.render(scene, vc); renderer.shadowMap.autoUpdate = au;
  REFL.tex.value = rtR.texture; REFL.on.value = 1; return true;
}
// ---------- nuvens ----------
export const NUVENS = `float hC(vec2 p){ p=fract(p*vec2(.1031,.1030)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x*7.13); }
float nC(vec2 x){ vec2 i=floor(x),f=fract(x); f=f*f*(3.-2.*f); return mix(mix(hC(i),hC(i+vec2(1,0)),f.x),mix(hC(i+vec2(0,1)),hC(i+vec2(1,1)),f.x),f.y); }
float fC(vec2 p){ float a=.5,s=0.; for(int i=0;i<5;i++){ s+=a*nC(p); p=mat2(1.6,1.2,-1.2,1.6)*p+7.3; a*=.5; } return s; }
vec3 nuvens(vec3 c, vec3 d, vec3 sol, vec3 luz, vec3 som, float qtd, float t){ if(d.y<.015||qtd<=0.) return c; vec2 q=d.xz/(d.y+.16)*1.25+vec2(t*.006,t*.003); float w=fC(q*.8+3.); float f=fC(q+w*.9); float lim=.72-qtd*.34; float m=smoothstep(lim,lim+.22,f)*smoothstep(.015,.2,d.y);
  float f2=fC(q+w*.9+normalize(sol.xz+.001)*.22); float cl=clamp(.62+(f-f2)*3.2,0.,1.); float g=max(dot(d,sol),0.); vec3 k=mix(som,luz,cl)+luz*(pow(g,18.)*(1.-m*.6)*1.4); return mix(c,k,m*.88); }`;

// ---------- sombra: longe do objeto ela abre, perto do contato fica nítida ----------
let sombraOk = false;
export function sombraSuave() {
  if (sombraOk) return; sombraOk = true; const k = 'shadowmap_pars_fragment'; THREE.ShaderChunk[k] = THREE.ShaderChunk[k].replace('#if defined( SHADOWMAP_TYPE_PCF )', `#if defined( SHADOWMAP_TYPE_PCF_SOFT )
    vec2 tx=vec2(1.)/shadowMapSize; float gi=6.2831*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))), bl=0., nb=0.;
    for(int i=0;i<6;i++){ float fi=float(i)+.5, a=fi*2.39996+gi; float z=unpackRGBAToDepth(texture2D(shadowMap,shadowCoord.xy+vec2(cos(a),sin(a))*sqrt(fi/6.)*7.*tx)); if(z<shadowCoord.z-.0009){ bl+=z; nb+=1.; } }
    if(nb>.5){ float R=clamp((shadowCoord.z-bl/nb)*150.,1.1,8.), cz=shadowCoord.z-R*.00016; shadow=0.; for(int i=0;i<12;i++){ float fi=float(i)+.5, a=fi*2.39996+gi; shadow+=texture2DCompare(shadowMap,shadowCoord.xy+vec2(cos(a),sin(a))*sqrt(fi/12.)*R*tx,cz); } shadow/=12.; }
    #elif defined( SHADOWMAP_TYPE_PCF )`);
}

// ---------- pós-processamento ----------
const VS = 'uniform vec4 rc; varying vec2 v,g; void main(){ v=uv; g=rc.xy+uv*rc.zw; gl_Position=vec4(position.xy,0.,1.); }';
const LZ = 'uniform vec2 nf; float vz(float d){ return nf.x*nf.y/(nf.y-d*(nf.y-nf.x)); }';
export class Post {
  constructor(renderer) {
    this.r = renderer; this.nivel = 2; this.scene = new THREE.Scene(); this.cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); this.quad.frustumCulled = false; this.scene.add(this.quad);
    const o = { type: THREE.HalfFloatType, depthBuffer: false }, R = (p = o) => new THREE.WebGLRenderTarget(4, 4, p);
    this.main = R({ type: THREE.HalfFloatType, samples: 4 }); const dt = this.main.depthTexture = new THREE.DepthTexture(4, 4, THREE.UnsignedIntType); dt.minFilter = dt.magFilter = THREE.NearestFilter;
    this.a = R(); this.b = R(); this.ao = R({ depthBuffer: false }); this.ao2 = R({ depthBuffer: false }); this.rz = R(); this.branco = new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1); this.branco.needsUpdate = true;
    const rc = this.rc = { value: new THREE.Vector4(0, 0, 1, 1) }, nf = { value: new THREE.Vector2(.3, 1700) }, D = { value: dt }, T = () => ({ value: null }), V2 = () => ({ value: new THREE.Vector2() });
    const mk = (fs, u) => { const m = new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: 'varying vec2 v,g; uniform vec4 rc;\n' + fs, uniforms: { rc, ...u }, depthTest: false, depthWrite: false }); m.toneMapped = false; return m; };
    this.bright = mk('uniform sampler2D t; void main(){ vec3 c=min(texture2D(t,g).rgb,vec3(6.)); float l=max(c.r,max(c.g,c.b)); gl_FragColor=vec4(c*smoothstep(.95,1.7,l),1.); }', { t: T() });
    this.blur = mk('uniform sampler2D t; uniform vec2 d; void main(){ vec3 c=texture2D(t,g).rgb*.227; c+=(texture2D(t,g+d*1.385).rgb+texture2D(t,g-d*1.385).rgb)*.316; c+=(texture2D(t,g+d*3.231).rgb+texture2D(t,g-d*3.231).rgb)*.07; gl_FragColor=vec4(c,1.); }', { t: T(), d: V2() });
    // oclusão: 10 amostras em espiral num raio de 80 cm
    this.oc = mk(`uniform sampler2D dp; uniform vec2 tn,px; ${LZ}
      vec2 cen(vec2 u){ return ((floor((rc.xy+u*rc.zw)/px+.01)+.5)*px-rc.xy)/rc.zw; } /* centro do pixel: sem isso o arredondamento desenha listras */
      vec3 P(vec2 u){ u=cen(u); float z=vz(texture2D(dp,rc.xy+u*rc.zw).r); return vec3((u*2.-1.)*tn*z,-z); }
      void main(){ vec2 v0=cen(v); vec3 p=P(v0); if(-p.z>90.){ gl_FragColor=vec4(1.); return; } vec2 e=px/rc.zw; vec3 r=P(v0+vec2(e.x,0.))-p, l=p-P(v0-vec2(e.x,0.)), u=P(v0+vec2(0.,e.y))-p, b=p-P(v0-vec2(0.,e.y)); vec3 n=normalize(cross(abs(r.z)<abs(l.z)?r:l,abs(u.z)<abs(b.z)?u:b));
      float gi=6.2831*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))), s=0.; vec2 R=min(.8/(-p.z*tn)*.5,vec2(.12)); for(int i=0;i<10;i++){ float f=(float(i)+.5)/10., a=f*19.+gi; vec3 q=P(clamp(v+vec2(cos(a),sin(a))*R*f,.001,.999))-p; float d2=dot(q,q); s+=max(dot(q,n)-.02+p.z*.0012-.16*sqrt(d2),0.)/(d2+.02)*step(d2,1.6); }
      gl_FragColor=vec4(vec3(mix(clamp(1.-s*.18,0.,1.),1.,smoothstep(45.,90.,-p.z))),1.); }`, { dp: D, tn: V2(), px: V2(), nf });
    this.ocb = mk(`uniform sampler2D t,dp; uniform vec2 px; ${LZ} void main(){ float z=vz(texture2D(dp,g).r), s=0., w=0.; for(int y=-1;y<=2;y++) for(int x=-1;x<=2;x++){ vec2 q=g+(vec2(float(x),float(y))-.5)*px; float k=exp(-abs(vz(texture2D(dp,q).r)-z)*(14./(1.+z*.35))); s+=texture2D(t,q).r*k; w+=k; } gl_FragColor=vec4(vec3(w>.001?s/w:texture2D(t,g).r),1.); }`, { t: T(), dp: D, px: V2(), nf });
    // luz volumétrica: anda do pixel até o sol somando céu visível; o que estiver na frente faz a faixa de sombra
    this.raio = mk(`uniform sampler2D dp; uniform vec2 sol; uniform float asp; void main(){ vec2 d=(sol-v); float L=length(d*vec2(asp,1.)); d*=min(1.,.75/max(L,.001))/20.; float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))), s=0.; for(int i=0;i<20;i++){ vec2 q=v+d*(float(i)+j); if(q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.) s+=step(.99999,texture2D(dp,rc.xy+q*rc.zw).r)*(1.-float(i)*.03); else s+=.35; } s/=14.; gl_FragColor=vec4(vec3(s*s*exp(-L*1.5)),1.); }`, { dp: D, sol: V2(), asp: { value: 1 } });
    this.comp = mk(`uniform sampler2D t,b,dp,ao,rz; uniform mat4 pv; uniform vec3 olho,ex,ey,ez,sd,sc,som,luz; uniform float mb,cr,vol,esp,con,sat,uT; ${LZ}
      void main(){ float d=texture2D(dp,g).r, z=vz(d); vec4 c0=texture2D(t,g); vec3 c=c0.rgb; vec2 n=v*2.-1.; vec3 dir=ez+ex*n.x+ey*n.y;
      if(mb>0.&&c0.a>.02){ vec4 q=pv*vec4(olho+dir*z,1.); vec2 vel=(v-(q.xy/q.w*.5+.5))*mb*c0.a; float l=length(vel); vel*=min(1.,.028/max(l,1e-5)); if(l>.0007){ float w=1., j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5; for(int i=0;i<7;i++){ vec2 u=clamp(v+vel*((float(i)+j)/6.-.5),.001,.999); vec4 s=texture2D(t,rc.xy+u*rc.zw); c+=s.rgb*s.a; w+=s.a; } c/=w; } }
      float r2=dot(n,n); vec2 ca=n*r2*cr*rc.zw; c.r+=texture2D(t,g-ca).r-c0.r; c.b+=texture2D(t,g+ca).b-c0.b; c=max(c,0.);
      float lu=dot(c,vec3(.2126,.7152,.0722)); c*=mix(1.,texture2D(ao,g).r,.85*(1.-smoothstep(.8,2.2,lu)));
      vec3 dn=normalize(dir); float fa=max(dot(dn,sd),0.); float ar=d>.99999?0.:1.-exp(-z*.0045); c=mix(c,sc,ar*pow(fa,5.)*esp); /* sol espalhado no ar */
      c+=sc*texture2D(rz,g).r*vol; c+=texture2D(b,g).rgb*.42;
      lu=dot(c,vec3(.2126,.7152,.0722)); c=max(mix(vec3(lu),c,sat),0.); c=.2*pow(c/.2,vec3(con)); c*=mix(som,luz,smoothstep(.02,.75,lu)); c*=1.-.2*pow(length(v-.5)*1.35,3.);
      gl_FragColor=vec4(c,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      gl_FragColor.rgb+=(fract(52.9829189*fract(dot(gl_FragCoord.xy+uT,vec2(.06711056,.00583715))))-.5)*.012; }`,
    { t: T(), b: T(), dp: D, ao: T(), rz: T(), nf, pv: { value: new THREE.Matrix4() }, olho: { value: new THREE.Vector3() }, ex: { value: new THREE.Vector3() }, ey: { value: new THREE.Vector3() }, ez: { value: new THREE.Vector3() }, sd: { value: new THREE.Vector3(0, 1, 0) }, sc: { value: C3('#fff') }, som: { value: new THREE.Vector3(1, 1, 1) }, luz: { value: new THREE.Vector3(1, 1, 1) }, mb: { value: 0 }, cr: { value: 0 }, vol: { value: 0 }, esp: { value: 0 }, con: { value: 1 }, sat: { value: 1.2 }, uT: { value: 0 } }); this.comp.toneMapped = true;
  }
  size(w, h) { this.main.setSize(w, h); this.W = w; this.H = h; this.w = Math.max(2, w >> 2); this.h = Math.max(2, h >> 2); for (const t of [this.a, this.b, this.rz]) t.setSize(this.w, this.h); this.w2 = Math.max(2, w >> 1); this.h2 = Math.max(2, h >> 1); this.ao.setSize(this.w2, this.h2); this.ao2.setSize(this.w2, this.h2); }
  _pass(m, to, rect) { const r = this.r; this.quad.material = m; r.setScissorTest(false); if (rect) { const w = to ? to.width : this.W, h = to ? to.height : this.H, x = Math.round(rect[0] * w), y = Math.round(rect[1] * h), x2 = Math.round((rect[0] + rect[2]) * w), y2 = Math.round((rect[1] + rect[3]) * h); if (to) to.viewport.set(x, y, x2 - x, y2 - y); r.setRenderTarget(to); if (!to) r.setViewport(x, y, x2 - x, y2 - y); this.rc.value.set(...rect); } else { if (to) to.viewport.set(0, 0, to.width, to.height); r.setRenderTarget(to); if (!to) r.setViewport(0, 0, this.W, this.H); this.rc.value.set(0, 0, 1, 1); } r.render(this.scene, this.cam); }
  _borra(t, L) { const u = this.blur.uniforms; for (const k of L) { u.t.value = t.texture; u.d.value.set(k / this.w, 0); this._pass(this.blur, this.b); u.t.value = this.b.texture; u.d.value.set(0, k / this.h); this._pass(this.blur, t); } }
  finish(cams, world, dt = 1 / 60, tempo = 0) {
    const cheio = this.nivel > 1, G = world.cor || {}, sol = world.sol || { cor: C3('#fff'), vol: 0, esp: 0 }, sd = world.sunDir.clone().normalize(), t = this.main.texture, c = this.comp.uniforms;
    this.bright.uniforms.t.value = t; this._pass(this.bright, this.a); this._borra(this.a, [1, 2.2]);
    const V = cams.map(k => { const [x, y, w, h] = k.px; return { k, R: [x / this.W, y / this.H, w / this.W, h / this.H], tx: Math.tan(k.cam.fov * Math.PI / 360) * k.cam.aspect, ty: Math.tan(k.cam.fov * Math.PI / 360) }; });
    if (cheio) { const o = this.oc.uniforms; for (const q of V) { o.tn.value.set(q.tx, q.ty); o.px.value.set(1 / this.W, 1 / this.H); this._pass(this.oc, this.ao, q.R); } this.ocb.uniforms.t.value = this.ao.texture; this.ocb.uniforms.px.value.set(1 / this.w2, 1 / this.h2); this._pass(this.ocb, this.ao2); }
    let raios = false; const p = this._p || (this._p = new THREE.Vector3());
    if (sol.vol > 0) for (const q of V) { p.copy(sd).multiplyScalar(500).add(q.k.cam.position); q.fr = Math.max(0, q.k.cam.getWorldDirection(new THREE.Vector3()).dot(sd)); if (q.fr > .12) { p.project(q.k.cam); this.raio.uniforms.sol.value.set(p.x * .5 + .5, p.y * .5 + .5); this.raio.uniforms.asp.value = q.k.cam.aspect; this._pass(this.raio, this.rz, q.R); raios = true; } }
    if (raios) this._borra(this.rz, [.8]);
    c.t.value = t; c.b.value = this.a.texture; c.ao.value = cheio ? this.ao2.texture : this.branco; c.rz.value = this.rz.texture; c.sd.value.copy(sd); c.sc.value.copy(sol.cor); c.esp.value = sol.esp; c.con.value = G.con || 1; c.sat.value = G.sat || 1.2; c.som.value.set(...(G.som || [1, 1, 1])); c.luz.value.set(...(G.luz || [1, 1, 1])); c.uT.value = tempo * 60 % 64 | 0;
    for (const q of V) { const cam = q.k.cam, e = cam.matrixWorld.elements, vp = new THREE.Matrix4().multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse); c.olho.value.set(e[12], e[13], e[14]); c.ex.value.set(e[0], e[1], e[2]).multiplyScalar(q.tx); c.ey.value.set(e[4], e[5], e[6]).multiplyScalar(q.ty); c.ez.value.set(-e[8], -e[9], -e[10]);
      const an = q.k.pv, salto = !an || q.k.pp.distanceTo(cam.position) > 4 || q.k.pd.dot(c.ez.value) < .97; c.mb.value = cheio && !salto && !q.k.show ? Math.min(1, .3 / 60 / Math.max(dt, .004)) : 0; if (an) c.pv.value.copy(an); q.k.pv = vp; (q.k.pp || (q.k.pp = new THREE.Vector3())).copy(cam.position); (q.k.pd || (q.k.pd = new THREE.Vector3())).copy(c.ez.value);
      c.cr.value = .0007 + (q.k.ln || 0) * .006; c.vol.value = raios && q.fr > .12 ? sol.vol * Math.min(1, (q.fr - .12) * 3) : 0; this._pass(this.comp, null, V.length > 1 ? q.R : undefined); }
  }
}
