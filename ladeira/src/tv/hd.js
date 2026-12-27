// Modo caprichado (computador): modelos esculpidos, luz de ambiente, sombras reais e materiais físicos.
import * as THREE from 'three';
import { mapaGrao, REFL, REFLETE, NUVENS, sombraSuave } from './visual.js';
export const ALFA = { value: 1 }; // transparência gravada pelos karts (ver render em main.js)
const M = {}, clamp = (x, a, b) => x < a ? a : x > b ? b : x, ef = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt));
export const hdReady = id => !!(M[id] || M[id + '-leve']);
export async function loadHD(id) {
  if (M[id]) return; const b = await (await fetch('/ladeira/modelos/' + id + '.bin')).arrayBuffer(), L = new DataView(b).getUint32(0, true), H = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, L))), G = {}; let o = 4 + L;
  for (const [n, v, t] of H) {
    const P = new Int16Array(b.slice(o, o += v * 8)), N = new Int8Array(b.slice(o, o += v * 4)), C = new Uint8Array(b.slice(o, o += v * 4)), F = new Uint8Array(b.slice(o, o += v * 4)), I = new Uint32Array(b.slice(o, o += t * 12)), p = new Float32Array(v * 3);
    for (let i = 0; i < v; i++) for (let k = 0; k < 3; k++) p[i * 3 + k] = P[i * 4 + k] / 8000;
    const mk = ix => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.BufferAttribute(N, 4, true)); g.setAttribute('cor', new THREE.BufferAttribute(C, 4, true)); g.setAttribute('fin', new THREE.BufferAttribute(F, 4, true)); g.setIndex(new THREE.BufferAttribute(ix, 1)); g.computeBoundingSphere(); g.userData.keep = true; return g; };
    if (n === 'rf' || n === 'rt') for (const s of [1, -1]) { const q = []; for (let i = 0; i < I.length; i += 3) if (p[I[i] * 3] * s > 0) q.push(I[i], I[i + 1], I[i + 2]); G[n + (s > 0 ? 'L' : 'R')] = mk(new Uint32Array(q)); }
    else G[n] = mk(I);
  }
  M[id] = G;
}
function material(cape) {
  const m = new THREE.MeshPhysicalMaterial({ roughness: .5, metalness: 0, clearcoat: 1, clearcoatRoughness: .1, envMapIntensity: 1, side: THREE.FrontSide });
  const u = m.userData.u = { uT: { value: 0 }, uV: { value: 0 }, uInv: { value: 0 }, uDark: { value: 0 }, uFlash: { value: 0 }, uCor: { value: new THREE.Color(0, 0, 0) }, uTom: { value: 0 }, uAlfa: ALFA };
  m.onBeforeCompile = s => { Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 cor,fin; varying vec4 vC,vF; varying vec3 vO; uniform float uT,uV;').replace('#include <begin_vertex>', `#include <begin_vertex>
      vC=cor; vF=fin; vO=position;` + (cape ? 'float k=max(0.,-position.z); transformed.y+=(sin(uT*11.-k*9.+position.x*3.)*.075+sin(uT*17.-k*14.)*.025)*k*(.35+uV) - (1.-uV)*k*.1; transformed.x+=sin(uT*7.-k*6.)*.07*k;' : ''));
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec4 vC,vF; varying vec3 vO; uniform float uT,uInv,uDark,uFlash,uTom,uAlfa; uniform vec3 uCor;').replace('#include <color_fragment>', 'vec3 cB=pow(vC.rgb,vec3(2.2)); float vd=smoothstep(.02,.1,cB.g-max(cB.r,cB.b))*uTom; diffuseColor.rgb=mix(cB,uCor*min(1.6,cB.g*4.2),vd); float ao=vC.a;')
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=vF.x;').replace('#include <metalnessmap_fragment>', 'float metalnessFactor=vF.y;')
      .replace('#include <lights_physical_fragment>', '#include <lights_physical_fragment>\nmaterial.clearcoat*=(1.-step(.35,vF.x))*(1.-vF.y);')
      .replace('#include <aomap_fragment>', `reflectedLight.indirectDiffuse*=ao; reflectedLight.indirectSpecular*=ao*ao; clearcoatSpecularIndirect*=ao; reflectedLight.directDiffuse*=mix(.55,1.,ao);
        if(vF.x>.985) totalEmissiveRadiance+=diffuseColor.rgb*.9;
        float fr=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.); reflectedLight.indirectDiffuse+=vF.w*ao*diffuseColor.rgb*vec3(.34,.12,.07)*(.35+fr)+vF.z*fr*.22*diffuseColor.rgb*ao;`)
      .replace('#include <opaque_fragment>', `if(uInv>.01){ vec3 rb=.5+.5*cos(uT*7.+vViewPosition.y*3.+vec3(0.,2.1,4.2)); outgoingLight=mix(outgoingLight,outgoingLight*.55+rb*(.35+fr),uInv); } outgoingLight*=1.-uDark*.72; outgoingLight+=uFlash;
        #include <opaque_fragment>
        gl_FragColor.a=uAlfa; /* 0 com acabamento: kart fica fora do desfoque. Sem acabamento tem de ser 1, senão o kart sai transparente na tela */`); };
  m.customProgramCacheKey = () => 'hd' + (cape ? 1 : 0); return m;
}
class Mola { constructor(k, c) { this.k = k; this.c = c; this.x = this.v = 0; } passo(a, dt) { this.v += ((a - this.x) * this.k - this.v * this.c) * dt; this.x += this.v * dt; return this.x; } }
let chao, chaoM; const vazio = new THREE.BufferGeometry(); vazio.userData.keep = true; vazio.setAttribute('position', new THREE.BufferAttribute(new Float32Array(9), 3)); // piloto sem olho ou piscada (visor, óculos)
// cor: tinge só as partes verdes do modelo, para diferenciar os pilotos
export function createHD(id, cor) {
  const V = id === 'marmita', G = M[id] || M[id + '-leve'], G2 = M[id] && M[id + '-leve'], mat = material(false), cap = material(true), partes = [], group = new THREE.Group(), body = new THREE.Group(), chassi = new THREE.Group(); group.add(body); body.add(chassi);
  const mk = (n, par, at, mt = mat) => { const o = new THREE.Mesh(G[n] || vazio, mt); o.castShadow = o.receiveShadow = true; o.position.set(...at); par.add(o); if (G2 && G[n] && G2[n]) partes.push([o, G[n], G2[n]]); return o; }; let perto = true;
  if (cor && V) for (const m of [mat, cap]) { m.userData.u.uCor.value.set(cor); m.userData.u.uTom.value = 1; }
  const ch = new THREE.Mesh(chao || (chao = new THREE.PlaneGeometry(2.5, 3.5).rotateX(-Math.PI / 2)), chaoM || (chaoM = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, vertexShader: 'varying vec2 v; void main(){ v=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: 'varying vec2 v; void main(){ vec2 q=abs(v); float a=smoothstep(1.,.35,length(pow(q,vec2(2.4)))); gl_FragColor=vec4(.02,.03,.07,a*.62); }' }))); chao.userData.keep = true; ch.position.y = .035; ch.renderOrder = 1; group.add(ch); // contato com o chão
  mk('carro', chassi, [0, 0, 0]); const tor = mk('tor', chassi, [0, .52, -.22]), rel = (x, y, z) => [x, y - .52, z + .22];
  const vol = new THREE.Group(); vol.position.set(0, .76, .34); vol.rotation.x = -.95; chassi.add(vol); const vg = new THREE.Group(); vol.add(vg); const v0 = mk('vol', vg, [0, 0, 0]); v0.rotation.x = .95;
  const head = mk('head', tor, rel(0, 1.03, -.2)), olho = mk('olho', head, [0, 0, 0]), pisca = mk('pisca', head, [0, 0, 0]), aL = mk('aL', tor, rel(.215, .9, -.2)), aR = mk('aR', tor, rel(-.215, .9, -.2)), capa = G.capa && mk('capa', tor, rel(0, .98, -.34), cap); if (capa) capa.frustumCulled = false; const [fy, fz, ry, fx] = V ? [.24, .76, .31, .62] : [.28, .66, .33, .61];
  const W = [['rfL', fy, fz, fx], ['rfR', fy, fz, -fx], ['rtL', ry, -.7, 0], ['rtR', ry, -.7, 0]].map(([n, y, z, x]) => { const p = new THREE.Group(); p.position.set(x, y, z); body.add(p); const o = mk(n, p, [0, 0, 0]), g = new THREE.Group(); p.add(g); g.add(o); o.position.x = -x; return { p, g, r: y, f: n[1] === 'f' }; });
  const roll = new Mola(120, 12), pitch = new Mola(140, 13), yaw = new Mola(90, 14), corpo = new Mola(70, 9), susp = new Mola(260, 16), bra = new Mola(120, 14);
  let t = Math.random() * 9, wh = 0, blink = 2, lsp = 0, lvy = 0, inv = 0, dark = 0, flash = 0, thr = 0;
  function update(dt, st) {
    dt = Math.min(dt || 0, .05); if (dt <= 0) return; t += dt; const sN = clamp(st.speedN || 0, 0, 1.4), spin = st.spin > 0 && st.spin < 1 ? st.spin : 0, dr = Math.sign(st.drift || 0), win = st.finished && st.place <= 3, lose = st.finished && st.place > 3;
    if (st.event === 'land') susp.v -= 3.2; if (st.event === 'hop') susp.v += 2.2; if (st.event === 'hit') { flash = .5; susp.v -= 3; } if (st.event === 'boost') pitch.v -= 2.4; if (st.event === 'throw') thr = .45; thr = Math.max(0, thr - dt); flash = Math.max(0, flash - dt * 3);
    const acc = clamp((st.speed - lsp) / dt, -40, 40); lsp = st.speed; const n = Math.ceil(dt / .012), h = dt / n;
    for (let i = 0; i < n; i++) { roll.passo(st.steer * .06 * sN - dr * .07, h); pitch.passo(-acc * .0035 - st.boost * .1 + (st.air ? clamp(-st.vy * .03, -.3, .3) : 0), h); yaw.passo(-dr * (.32 + .1 * st.steer * dr) - st.steer * .08 * sN, h); corpo.passo(st.steer * .2 * (.4 + sN * .6) + dr * .16, h); susp.passo(st.air ? .06 : 0, h); bra.passo(win ? 1 : 0, h); }
    const es = spin ? 1 - Math.pow(1 - spin, 2.2) : 0, hop = spin ? Math.sin(Math.min(1, spin * 1.25) * Math.PI) : 0, sa = clamp(st.steer * .42 - dr * .45, -.55, .55);
    body.rotation.set(pitch.x * .5 + hop * .25, yaw.x + es * Math.PI * 4, 0); ch.visible = !st.air && hop < .1; body.position.y = hop * .7 + (win && !st.speed ? Math.abs(Math.sin(t * 6)) * .06 : 0);
    chassi.rotation.set(pitch.x * .5, 0, roll.x); chassi.position.y = clamp(susp.x, -.07, .1) + Math.sin(t * 43) * .0035 * sN; // só a carroceria balança; as rodas ficam no chão
    wh = (wh + st.speed * dt) % 6283; for (const w of W) { w.g.rotation.x = wh / w.r; if (w.f) w.p.rotation.y = -sa; }
    vg.rotation.y = sa * 1.5; tor.rotation.set(-pitch.x * .5 + st.boost * .06 + (lose ? .18 : 0), -corpo.x * .12, corpo.x * .38); tor.scale.y = 1 + Math.sin(t * 2.4) * .006;
    head.rotation.set(pitch.x * -.3 + (lose ? .4 : win ? -.15 : 0) + Math.sin(t * 1.7) * .015, -corpo.x * 1.1 + Math.sin(t * .8) * .06 * (1 - Math.min(1, sN)), -corpo.x * .5 + (win ? Math.sin(t * 6) * .12 : 0) + (spin ? Math.sin(t * 26) * .2 : 0));
    const a = bra.x, tw = thr > 0 ? Math.sin((1 - thr / .45) * Math.PI) : 0; aL.rotation.set(-a * 1.9 - sa * .16 - (spin ? 1.2 : 0), -sa * .12, -a * .3); aR.rotation.set(-a * 1.9 + sa * .16 - (spin ? 1.2 : 0) - tw * 2.2, -sa * .12, a * .3);
    blink -= dt; if (blink < -.12) blink = 1.6 + Math.random() * 3.4; pisca.visible = blink < 0 || lose || !!spin; olho.visible = !pisca.visible;
    inv = ef(inv, st.invincible ? 1 : 0, 8, dt); dark = ef(dark, st.dark ? 1 : 0, 6, dt); for (const m of [mat, cap]) { const u = m.userData.u; u.uT.value = t; u.uV.value = Math.min(1, sN); u.uInv.value = inv * .75; u.uDark.value = dark; u.uFlash.value = flash; }
  }
  update(.016, { speed: 0, speedN: 0, steer: 0, drift: 0, boost: 0, vy: 0 });
  return { group, body, update, detail(v, D) { const p = D === undefined || D < 11; if (p !== perto) { perto = p; for (const q of partes) q[0].geometry = p ? q[1] : q[2]; } }, dispose() { mat.dispose(); cap.dispose(); group.removeFromParent(); } };
}
// ---------- cenário ----------
export function hdStage(renderer, scene, world, sombra = true) {
  sombraSuave(); const N = world.nuv || { q: 0, luz: '#fff', som: '#999' };
  const E = world.envLight, S = new THREE.Scene(), v = c => ({ value: new THREE.Color(c) }), d = world.sunDir.clone().normalize();
  S.add(new THREE.Mesh(new THREE.SphereGeometry(50, 32, 24), new THREE.ShaderMaterial({ side: THREE.BackSide, uniforms: { a: v(E.sky), b: v(E.ground), c: v(E.sun), d: { value: d }, nl: v(N.luz), ns: v(N.som) }, vertexShader: 'varying vec3 p; void main(){ p=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: NUVENS + 'uniform vec3 a,b,c,d,nl,ns; varying vec3 p; void main(){ vec3 n=normalize(p); float s=max(dot(n,d),0.); vec3 k=mix(b*.55,mix(vec3(1.),a,.6)*1.05,smoothstep(-.12,.08,n.y)); k=mix(k,a*a*.75,smoothstep(.1,.95,n.y)); k=nuvens(k,n,d,nl,ns,'+N.q.toFixed(2)+',0.); k+=c*(pow(s,6.)*.9+pow(s,60.)*9.); gl_FragColor=vec4(k,1.); }' })));
  scene.traverse(o => { if (o.isMesh && o.name === 'solid|far') o.material.envMapIntensity = .62; });
  const g = new THREE.PMREMGenerator(renderer), env = g.fromScene(S, .01); scene.environment = env.texture; g.dispose();
  if (!sombra) { renderer.shadowMap.enabled = false; world.sun.castShadow = false; return { sombra, follow() {}, dispose() { env.dispose(); } }; }
  const sun = world.sun; sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -34, right: 34, top: 34, bottom: -34, near: 120, far: 290 }); sun.shadow.camera.updateProjectionMatrix(); sun.shadow.bias = -.00012; sun.shadow.normalBias = .02; sun.shadow.radius = 2.5;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const c = new THREE.Vector3(), X = new THREE.Vector3(), Y = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0), f = new THREE.Vector3(); X.crossVectors(up, d).normalize(); Y.crossVectors(d, X); const px = 68 / 2048;
  return { sombra, follow(cam) { cam.getWorldDirection(f); f.y = 0; f.normalize(); c.copy(cam.position).addScaledVector(f, 24); const a = Math.round(c.dot(X) / px) * px - c.dot(X), b = Math.round(c.dot(Y) / px) * px - c.dot(Y); c.addScaledVector(X, a).addScaledVector(Y, b); sun.target.position.copy(c); sun.position.copy(c).addScaledVector(d, 200); sun.updateMatrixWorld(); sun.target.updateMatrixWorld(); }, dispose() { env.dispose(); } };
}
// superfície do cenário: cor manchada, relevo (normal) e rugosidade saem do mesmo mapa de ruído, aplicado por posição no mundo.
// o.rel = força do relevo, o.rug = variação de brilho, o.poca = asfalto molhado com reflexo planar
export function granula(m, forca, escala, key, o = {}) { const { rel = .5, rug = .5, poca = 0 } = o, old = m.onBeforeCompile, E = (escala / 8).toFixed(4); m.onBeforeCompile = (s, r) => { if (old) old.call(m, s, r); s.uniforms.uGr = { value: mapaGrao() }; if (poca) { s.uniforms.uRT = REFL.tex; s.uniforms.uRM = REFL.m; s.uniforms.uRon = REFL.on; }
  s.vertexShader = 'varying vec3 vWp;\n' + s.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\nvWp=(modelMatrix*vec4(transformed,1.)).xyz;');
  s.fragmentShader = 'varying vec3 vWp; uniform sampler2D uGr;\n' + (poca ? REFLETE : '') + '\n' + s.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
    float dW=length(vViewPosition), fa=exp(-dW*.018); vec3 dA=dFdx(vWp), dB=dFdy(vWp), aN=abs(normalize(cross(dA,dB))), tA=vec3(1.,0.,0.), tB=vec3(0.,0.,1.); vec2 uG=vWp.xz, gA=dA.xz, gB=dB.xz;
    if(aN.y<.6){ tB=vec3(0.,1.,0.); if(aN.x>aN.z){ tA=vec3(0.,0.,1.); uG=vWp.zy; gA=dA.zy; gB=dB.zy; } else { uG=vWp.xy; gA=dA.xy; gB=dB.xy; } }
    vec4 g1=textureGrad(uGr,uG*${E},gA*${E},gB*${E}), g2=textureGrad(uGr,uG.yx*${E}*4.7,gA.yx*${E}*4.7,gB.yx*${E}*4.7), g3=texture2D(uGr,vWp.xz*.019);
    diffuseColor.rgb*=1.+${forca.toFixed(2)}*((g1.b-.5)*fa+(g2.b-.5)*.8*exp(-dW*.07)+(g3.b-.5)*.7); vec2 rB=((g1.rg-.5)+(g2.rg-.5).yx*exp(-dW*.05))*${rel.toFixed(2)}*fa;
    ${poca ? 'float pc=smoothstep(.42,.62,g3.b*.75+g1.b*.25); diffuseColor.rgb*=1.-pc*.38; rB*=1.-pc*.85;' : ''}`)
    .replace('#include <roughnessmap_fragment>', `float roughnessFactor=clamp(roughness+((g1.a-.5)*.6+(g2.a-.5)*.5)*${rug.toFixed(2)},.05,1.);${poca ? ' roughnessFactor=mix(roughnessFactor*.75,.07,pc);' : ''}`)
    .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\nnormal=normalize(normal+mat3(viewMatrix)*(tA*rB.x+tB*rB.y));')
    .replace('#include <opaque_fragment>', (poca ? 'float fR=pow(1.-clamp(dot(normalize(vViewPosition),normal),0.,1.),3.); outgoingLight=mix(outgoingLight,reflexo(vWp,rB*.35),uRon*mix(.1,1.,pc)*(.14+.7*fR));' : '') + '\n#include <opaque_fragment>'); };
  m.customProgramCacheKey = () => 'gr' + key; return m; }
