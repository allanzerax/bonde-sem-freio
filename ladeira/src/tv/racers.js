import { Group, Mesh, Object3D, Color, SphereGeometry, PlaneGeometry, CanvasTexture, MeshBasicMaterial, ShaderMaterial, DoubleSide, SRGBColorSpace } from 'three';
import { vinyl } from './racers/kit.js';
export { setLite, setLight } from './racers/kit.js';
import { DEFS, wheels, steerPart, arm, eyes } from './racers/chars.js';
import { createHD, hdReady } from './hd.js';
import { buildItem, buildBox } from './racers/items.js';

import { CHARS, EM_3D } from '../shared/constants.js';

const VELHOS = Object.keys(DEFS), cache = {}; // piloto ainda sem modelo próprio usa um dos antigos
function model(id, q) {
  const key = id + q; if (cache[key]) return cache[key];
  const d = (DEFS[id] || DEFS[VELHOS[CHARS.findIndex(c => c.id === id) % VELHOS.length]])(q), ey = d.olhos || eyes(q, d.eyes), G = {};
  for (const k of ['kart','tor','head','s1','s2']) G[k] = d[k].build();
  G.fw = wheels(q, .63, d.hub).build(); G.rw = wheels(q, .7, d.hub).build(); G.steer = (d.eixo ? d.eixo() : steerPart(q, d.grip)).build();
  G.armL = (d.espelho ? d.espelho(1) : arm(q, 1, d.arm)).build(); G.armR = (d.espelho ? d.espelho(-1) : arm(q, -1, d.arm)).build(); if (d.capo) G.capo = d.capo.build();
  for (const k in ey) G['e_' + k] = ey[k].build();
  return cache[key] = { d, G };
}
let itemMat; const iMat = () => itemMat || (itemMat = vinyl({ shininess: 60 }));
const itemGeo = {};
const clamp = (x, a, b) => x < a ? a : x > b ? b : x;
class Spring { constructor(k, c) { this.k = k; this.c = c; this.x = 0; this.v = 0; } step(t, dt) { this.v += ((t - this.x)*this.k - this.v*this.c)*dt; this.x += this.v*dt; return this.x; } }

export function createRacer(charId, { quality = 2, color } = {}) {
  const hd = EM_3D.includes(charId) ? charId : EM_3D[Math.max(0, CHARS.findIndex(c => c.id === charId)) % EM_3D.length]; if (hdReady(hd)) return createHD(hd, color); // sem modelo próprio ainda: empresta um pronto
  const { d, G } = model(charId, quality), mat = vinyl(), U = mat.userData.u;
  const group = new Group(), body = new Group(), mesh = (g, par, at) => { const m = new Mesh(g, mat); m.castShadow = quality > 1; if (at) m.position.set(...at); par.add(m); return m; };
  group.add(body); group.name = 'racer-' + charId;
  const kart = mesh(G.kart, body), steer = mesh(G.steer, body, [0,.3,.78]), fw = mesh(G.fw, steer, [0,-.1,0]), rw = mesh(G.rw, body, [0,.2,-.72]);
  const tor = mesh(G.tor, body, d.seat), head = mesh(G.head, tor, d.neck), par = { head, tor, kart: body };
  const s1 = mesh(G.s1, par[d.s1In], d.s1At), s2 = mesh(G.s2, par[d.s2In], d.s2At);
  const aL = mesh(G.armL, tor, [d.sh[0], d.sh[1], d.sh[2]]), aR = mesh(G.armR, tor, [-d.sh[0], d.sh[1], d.sh[2]]);
  const eye = mesh(G.e_open, head, [0, d.eyes.y, d.eyes.z]); eye.castShadow = false;
  const capo = d.capo ? mesh(G.capo, tor, d.capoAt) : null; if (d.faixa) tor.add(faixa(d.faixa)); let mala = 0, solto = 0, murcha = 0;
  let held = null, heldId = null;
  const roll = new Spring(130, 13), pitch = new Spring(150, 13), yaw = new Spring(90, 14), sq = new Spring(320, 15), hy = new Spring(110, 15), look = new Spring(60, 12);
  const a1x = new Spring(130, 7), a1z = new Spring(130, 7), a2x = new Spring(90, 6), a2z = new Spring(90, 6), arms = new Spring(130, 16), sadS = new Spring(40, 12);
  let t = Math.random()*10, blink = 1 + Math.random()*3, wh = 0, thr = 0, cheer = 0, sad = 0, happy = 0, lastSp = 0, lastVy = 0, inv = 0, dark = 0, flash = 0, ph = Math.random()*6;
  const N = { speed: 0, speedN: 0, steer: 0, drift: 0, driftLevel: 0, boost: 0, vy: 0, spin: 0 };

  function update(dt, st0) {
    dt = Math.min(dt || 0, .05); if (dt <= 0) return; const st = Object.assign({}, N, st0); t += dt;
    const sN = clamp(st.speedN, 0, 1.4), spin = st.spin > 0 && st.spin < 1 ? st.spin : 0;
    const ev = st.event;
    if (ev === 'hop') { sq.v += 3.2; a1x.v -= 6; } if (ev === 'land') { sq.v -= 5 ; a1x.v += 9; a2x.v += 7; pitch.v += 1; }
    if (ev === 'boost') { pitch.v -= 3.4; sq.v -= 2; happy = 1; a1x.v += 10; a2x.v += 8; }
    if (ev === 'hit') { sq.v -= 5; flash = .5; } if (ev === 'throw') thr = .45; if (ev === 'cheer') cheer = 1.8; if (ev === 'sad') sad = 1.8;
    thr = Math.max(0, thr - dt); cheer = Math.max(0, cheer - dt); sad = Math.max(0, sad - dt); happy = Math.max(0, happy - dt); flash = Math.max(0, flash - dt*3);
    const win = cheer > 0 || (st.finished && st.place <= 3), lose = !win && (sad > 0 || (st.finished && st.place > 3));
    // passos fixos p/ molas estáveis em TV lenta
    const steps = Math.ceil(dt / .012), h = dt / steps, acc = clamp((st.speed - lastSp) / dt, -40, 40), dvy = clamp((st.vy - lastVy) / dt, -80, 80); lastSp = st.speed; lastVy = st.vy;
    const dr = Math.sign(st.drift), rT = st.steer*.07*sN - (dr ? dr*.1 : 0), pT = -acc*.004 - st.boost*.13 + (st.air ? clamp(-st.vy*.03, -.32, .32) : 0), yT = -dr*(.34 + .12*st.steer*dr) - st.steer*.09*sN;
    const up = win ? 1 : st.air ? .55 : 0;
    for (let i = 0; i < steps; i++) {
      roll.step(rT, h); pitch.step(pT, h); yaw.step(yT, h); hy.step(st.steer*.34*(.4+sN*.6) + dr*.3, h); look.step(lose ? .55 : st.boost*-.12, h); arms.step(up, h); sadS.step(lose ? 1 : 0, h);
      sq.step(st.boost*-.06, h); a1x.step(clamp(acc*.03 - sN*.35 - st.boost*.6 - dvy*.004 - st.vy*.05, -1.4, 1.2), h); a1z.step(-roll.v*.18 - hy.v*.12 + st.steer*.35*sN, h);
      a2x.step(clamp(acc*.03 - st.vy*.06 + sN*.12, -1.2, 1.2), h); a2z.step(hy.v*.15 + st.steer*.5*sN + dr*.4, h);
    }
    // vibração do rolimã no asfalto
    ph += dt*(6 + 34*sN); const rat = st.air ? 0 : sN*.009, brea = Math.sin(t*2.4);
    const S = clamp(1 + sq.x*.6, .6, 1.4), W = 1/Math.sqrt(S), es = spin ? 1 - Math.pow(1 - spin, 2.2) : 0, hop = spin ? Math.sin(Math.min(1, spin*1.25)*Math.PI) : 0;
    body.scale.set(W*(1-st.boost*.03), S*(spin ? 1 + Math.sin(spin*Math.PI*6)*.07*(1-spin) : 1), W*(1+st.boost*.07));
    body.position.y = Math.abs(Math.sin(ph))*rat + hop*.75 + (dr ? Math.abs(Math.sin(t*22))*.012*(1+st.driftLevel) : 0) + (win && !st.speed ? Math.abs(Math.sin(t*6.5))*.13 : 0);
    body.rotation.set(pitch.x + Math.sin(ph*.7)*rat*.7 + hop*.3, yaw.x + es*Math.PI*4, roll.x + Math.sin(ph*.53)*rat*1.2 + (spin ? Math.sin(spin*Math.PI*5)*.22*(1-spin) : 0));
    // rodinhas
    wh = (wh + st.speed*dt/.2) % 6283.185; rw.rotation.x = fw.rotation.x = wh; const sa = clamp(st.steer*.42 - dr*.5, -.6, .6); steer.rotation.y = -sa;
    // tronco e cabeça
    const bn = Math.sin(t*(3+sN*9)*(.6+.4*d.bob))*.012*(1+sN);
    tor.rotation.set(-pitch.x*.6 + st.boost*.14 + sadS.x*.22 + (st.air ? -.1 : 0), -hy.x*.18, hy.x*.62 - roll.x*.5 + (win ? Math.sin(t*6.5)*.13 : 0)); tor.scale.y = 1 + brea*.014 + bn; tor.position.y = d.seat[1] + (st.air ? .05 : 0) + (win ? Math.abs(Math.sin(t*6.5))*.05 : 0);
    head.rotation.set(look.x + pitch.x*-.35 + (win ? -.18 : 0) + Math.sin(t*1.7)*.02, -hy.x*.75 + Math.sin(t*.9)*.05*(1-Math.min(1,sN)) + (lose ? Math.sin(t*3.2)*.2 : 0), -hy.x*.3 + (win ? Math.sin(t*6.5+.6)*.16 : 0) + (spin ? Math.sin(t*26)*.16 : 0)); head.position.y = d.neck[1] + bn;
    // braços
    const wv = Math.sin(t*13), flail = spin ? 1 : 0, tw = thr > 0 ? Math.sin((1 - thr/.45)*Math.PI) : 0, A = arms.x;
    aL.rotation.set(-A*1.75 - sa*.12 + (win ? wv*.22 : 0) - flail*(1.5 + wv*.6) + sadS.x*.12, -sa*.2, -A*.35 - flail*.6);
    aR.rotation.set(-A*(st.air && !win ? .5 : 1.75) + sa*.12 - (win ? wv*.22 : 0) - flail*(1.5 - wv*.6) - tw*2.3 + sadS.x*.12, -sa*.2 - tw*.3, A*.35 + flail*.6 + tw*.25);
    // secundárias
    const k1 = d.sec.s1, k2 = d.sec.s2, cl = x => clamp(x, -1.1, 1.1);
    s1.rotation.set(cl(a1x.x*k1[0]*.55), 0, cl(a1z.x*k1[1]));
    if (d.beak) s1.rotation.x = d.beak*(clamp(Math.abs(a1x.x)*.16, 0, .22) + (win ? .28 + wv*.16 : 0) + (spin || st.air ? .42 : 0) + st.boost*.25 + (thr ? .3 : 0));
    else s1.position.y = d.s1At[1] + clamp((-dvy*.0009 + Math.abs(sq.v)*.012)*k1[2], 0, .1) + (spin ? hop*.16*k1[2] : 0);
    if (d.hat && win) { s1.position.y += .06 + wv*.04; s1.rotation.z += wv*.12; }
    s2.rotation.set(cl(a2x.x*k2[0]*.6), cl(a2z.x*k2[1]*.7), cl(-a2z.x*k2[2]*.5)); if (d.s2In === 'kart') s2.position.y = d.s2At[1] + Math.sin(t*9)*.008*(1+sN) + clamp(Math.abs(sq.v)*.02, 0, .12) + hop*.2;
    if (d.wag) s2.rotation.z += Math.sin(t*(win ? 26 : 9 + 8*happy))*(lose ? .05 : .42 + (win ? .25 : 0)); if (d.tail) { s2.rotation.z += Math.sin(t*2.1)*.22; s2.rotation.x += Math.sin(t*1.6)*.1; }
    if (d.carro) carro(dt, st, spin, win, lose, sN, dr);
    // olhos
    blink -= dt; if (blink < -.11) blink = 1.4 + Math.random()*3.6;
    const g = spin || st.event === 'hit' ? 'x' : win || happy > .3 ? 'happy' : blink < 0 || lose ? 'closed' : d.carro && dr ? 'wink' : 'open'; if (eye.geometry !== G['e_'+g]) eye.geometry = G['e_'+g];
    const big = st.dark || st.air ? 1.14 : 1; eye.scale.set(big, big, 1); 
    // item na garupa
    if (heldId !== (st.item || null)) { if (held) { body.remove(held); held = null; } heldId = st.item || null; if (heldId && quality > 0) { held = createItemModel(heldId); held.scale.setScalar(.01); body.add(held); } }
    if (held) { const s = held.scale.x + (.5 - held.scale.x)*Math.min(1, dt*10); held.scale.setScalar(s); held.position.set(-.62, 1.2 + Math.sin(t*3)*.05, -.72); held.rotation.y = t*1.6; }
    inv += ((st.invincible ? 1 : 0) - inv)*Math.min(1, dt*8); dark += ((st.dark ? 1 : 0) - dark)*Math.min(1, dt*6); U.uT.value = t; U.uInv.value = inv*.75; U.uDark.value = dark; U.uFlash.value = flash;
  }
  function carro(dt, st, spin, win, lose, sN, dr) { // lataria no lugar do corpo: mala, capô, para-choque e suspensão
    const e = (a, b, k) => a + (b - a) * (1 - Math.exp(-k * dt)), pulo = win ? Math.abs(Math.sin(t*6.5)) : 0;
    mala = e(mala, st.boost > .05 ? 1 : win ? .55 + pulo*.4 : 0, st.boost > .05 ? 16 : 7); solto = e(solto, spin ? 1 : 0, spin ? 14 : 2.2); murcha = e(murcha, lose ? 1 : 0, 4);
    const grave = mala > .2 ? Math.sin(t*38)*.012*mala : 0;
    tor.rotation.set(-pitch.x*.35 + (win ? Math.sin(t*6.5)*.07 : 0) + murcha*.03, -hy.x*.06, roll.x*.9 + (win ? Math.sin(t*3.25)*.09 : 0) + dr*.05); tor.position.y = d.seat[1] + pulo*.13 + (st.air ? .07 : 0) - murcha*.075 + grave; tor.scale.set(1 + murcha*.03 - sq.x*.1, 1 - murcha*.13 + sq.x*.35 + Math.sin(t*2.4)*.006, 1);
    head.position.set(...d.neck); head.rotation.set(0, 0, 0); s1.position.set(...d.s1At); s1.rotation.set(mala*1.75 + grave*3, 0, 0);
    capo.rotation.x = -(solto*(.75 + Math.sin(t*30)*.12*spin) + (st.air ? .1 : 0) + Math.max(0, Math.sin(t*31))*.012*sN); s2.position.set(...d.s2At); s2.rotation.set(0, 0, -solto*.42 + Math.sin(t*17)*.07*solto + Math.sin(t*29)*.006*sN);
    aL.rotation.set(0, 0, Math.sin(t*27)*.03*sN + (win ? pulo*.5 : 0) - murcha*.5 - sq.x); aR.rotation.set(0, 0, -Math.sin(t*25)*.03*sN - (win ? pulo*.5 : 0) + murcha*.5 + sq.x);
  }
  update(.016, N);
  const small = [eye, aL, aR, s2, steer]; let det = true;
  const detail = v => { if (v !== det) { det = v; for (const o of small) o.visible = v; } }; // longe da câmera, some o que não dá para ver
  return { group, body, update, detail, dispose() { mat.dispose(); group.removeFromParent(); } };
}

const texF = {};
function faixa(o) { // adesivo do vidro de trás
  if (!texF[o.txt]) { const c = document.createElement('canvas'); c.width = 512; c.height = 96; const g = c.getContext('2d'); g.fillStyle = '#1d1a28'; g.fillRect(0, 0, 512, 96); g.fillStyle = '#19c9b4'; g.fillRect(0, 0, 512, 7); g.fillRect(0, 89, 512, 7); g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '46px Lilita, "Arial Black", sans-serif'; g.fillText(o.txt, 256, 51, 480); const x = texF[o.txt] = new CanvasTexture(c); x.colorSpace = SRGBColorSpace; x.anisotropy = 4; }
  const m = new Mesh(new PlaneGeometry(o.w, o.h), new MeshBasicMaterial({ map: texF[o.txt] })); m.rotation.set(-o.rx, Math.PI, 0, 'YXZ'); m.position.set(...o.at); return m;
}
export function createItemModel(id, quality = 2) {
  const g = itemGeo[id+quality] || (itemGeo[id+quality] = buildItem(id, quality)), o = new Object3D(), m = new Mesh(g, iMat()); m.castShadow = true; o.add(m); o.name = 'item-' + id;
  o.userData.update = t => {
    if (id === 'chinelo') { m.rotation.x = t*13; m.rotation.z = Math.sin(t*5)*.25; } else if (id === 'coco') m.rotation.x = t*11;
    else if (id === 'jaca') { const b = 1 + Math.sin(t*4)*.05; m.scale.set(1/b, b, 1/b); } else if (id === 'pamonha') { const b = 1 + Math.abs(Math.sin(t*9))*.1; m.scale.set(b,b,b); }
    else if (id === 'frevo' || id === 'guarda') { m.rotation.y = t*3; m.rotation.z = Math.sin(t*4)*.18; } else { m.rotation.y = t*1.5; m.position.y = Math.sin(t*3)*.05; }
  };
  return o;
}
export function createItemBox(quality = 2) {
  const G = itemGeo['box'+quality] || (itemGeo['box'+quality] = buildBox(quality)), o = new Object3D(), a = new Mesh(G.base, iMat()), l = new Mesh(G.lid, iMat()), off = Math.random()*6; a.castShadow = true; o.add(a); a.add(l); l.position.set(0,.3,-.36); o.name = 'itembox';
  o.userData.update = t => { t += off; a.rotation.set(Math.sin(t*1.7)*.1, t*1.35, Math.cos(t*1.3)*.1); a.position.y = .95 + Math.sin(t*2.3)*.1; const p = Math.max(0, Math.sin(t*2.3)); l.rotation.x = -.18 - p*p*.4; };
  o.userData.update(0); return o;
}
let bubGeo;
export function createBubble() { // cúpula de guarda-sol: gomos translúcidos com brilho nas bordas
  bubGeo = bubGeo || new SphereGeometry(1.75, 32, 20);
  const m = new ShaderMaterial({ transparent: true, depthWrite: false, side: DoubleSide, uniforms: { t: { value: 0 }, a: { value: new Color('#ff5a4a') }, b: { value: new Color('#ffe23d') } },
    vertexShader: 'varying vec3 n,v,p; void main(){ p=normalize(position); n=normalize(normalMatrix*normal); vec4 q=modelViewMatrix*vec4(position,1.); v=normalize(-q.xyz); gl_Position=projectionMatrix*q; }',
    fragmentShader: `uniform float t; uniform vec3 a,b; varying vec3 n,v,p; void main(){ float f=pow(1.-abs(dot(n,v)),2.2); float s=step(0.,sin(atan(p.z,p.x)*5.+t*1.5)); float top=smoothstep(-.1,.75,p.y);
      float w=.5+.5*sin(p.y*9.-t*5.); vec3 c=mix(a,b,s); c=mix(c,vec3(1.),f*.6); gl_FragColor=vec4(c, f*.75+top*.34+w*.05); }` });
  const o = new Mesh(bubGeo, m); o.position.y = .95; o.scale.y = .92; o.renderOrder = 5; const w = new Object3D(); w.add(o);
  w.userData.update = t => { m.uniforms.t.value = t; const k = 1 + Math.sin(t*6)*.02; o.scale.set(k, .92/k, k); }; w.userData.dispose = () => m.dispose(); return w;
}
