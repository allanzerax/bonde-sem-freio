// Personagem do kart em pé: usa tronco, cabeça e braços esculpidos; pernas, quadril e raquete são feitos aqui.
import * as THREE from 'three';
import { ALFA, MODELOS, material, vazio, Mola } from '../../ladeira-abaixo/src/tv/hd.js';
const V = (x, y, z) => new THREE.Vector3(x, y, z), UP = V(0, 1, 0), clamp = (v, a, b) => v < a ? a : v > b ? b : v, suave = x => { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); };
const ESC = 1.06, QUADRIL = .66, cache = {};
function preparo(id) { // tira as pernas sentadas do tronco e mede cores e mão
  if (cache[id]) return cache[id]; const G = MODELOS[id] || MODELOS[id + '-leve'], g = G.tor, P = g.attributes.position.array, C = g.attributes.cor.array, I = g.index.array, fica = [], cor = f => { const s = {}; let best = null; for (let i = 0; i < P.length / 3; i++) if (f(P[i * 3 + 1], P[i * 3 + 2])) { const k = [0, 1, 2].map(j => C[i * 4 + j] >> 4).join(); const q = s[k] || (s[k] = [0, 0, 0, 0]); q[0]++; for (let j = 0; j < 3; j++) q[j + 1] += C[i * 4 + j]; if (!best || q[0] > best[0]) best = q; } return best ? new THREE.Color().setRGB(best[1] / best[0] / 255, best[2] / best[0] / 255, best[3] / best[0] / 255, THREE.SRGBColorSpace) : new THREE.Color('#2a2440'); };
  for (let i = 0; i < I.length; i += 3) { const y = (P[I[i] * 3 + 1] + P[I[i + 1] * 3 + 1] + P[I[i + 2] * 3 + 1]) / 3, z = (P[I[i] * 3 + 2] + P[I[i + 1] * 3 + 2] + P[I[i + 2] * 3 + 2]) / 3; if (!(z > .12 && y < .17) && y > -.14) fica.push(I[i], I[i + 1], I[i + 2]); }
  const tor = g.clone(); tor.setIndex(fica); tor.userData.keep = true; const mao = n => { const q = G[n].attributes.position.array, m = V(0, 0, 0); let k = 0; for (let i = 0; i < q.length; i += 3) if (q[i + 2] > .46) { m.x += q[i]; m.y += q[i + 1]; m.z += q[i + 2]; k++; } return m.multiplyScalar(1 / Math.max(1, k)); };
  return cache[id] = { G, tor, calca: cor((y, z) => z > .16 && z < .42 && y < .17), bota: cor((y, z) => z > .56 && y < .17), mL: mao('aL'), mR: mao('aR') };
}
export function raquete(cor) {
  const g = new THREE.Group(), M = (c, r = .5) => new THREE.MeshStandardMaterial({ color: c, roughness: r }), add = (geo, m, y, z = 0) => { const o = new THREE.Mesh(geo, m); o.position.set(0, y, z); o.castShadow = true; g.add(o); return o; };
  const disco = e => new THREE.CylinderGeometry(.118, .118, e, 40).rotateX(Math.PI / 2).scale(1, 1.08, 1); add(disco(.014), M('#d9a566'), .185); add(disco(.007).scale(.96, .96, 1), M(cor, .62), .187, .010); add(disco(.007).scale(.96, .96, 1), M('#17121f', .62), .187, -.010);
  add(new THREE.CapsuleGeometry(.019, .1, 4, 12), M('#c98b4a'), .02); return g;
}
export function criaBoneco(id, lado, cor, canhoto) {
  const D = preparo(id), G = D.G, mat = material(false), cap = material(true), grupo = new THREE.Group(), corpo = new THREE.Group(); grupo.add(corpo); corpo.scale.setScalar(ESC); grupo.rotation.y = lado ? 0 : Math.PI;
  const mk = (g, par, at, m = mat) => { const o = new THREE.Mesh(g || vazio, m); o.castShadow = o.receiveShadow = true; o.position.set(...at); par.add(o); return o; };
  const tor = mk(D.tor, corpo, [0, QUADRIL, 0]), head = mk(G.head, tor, [0, .51, .02]), olho = mk(G.olho, head, [0, 0, 0]), pisca = mk(G.pisca, head, [0, 0, 0]); if (G.capa) { const c = mk(G.capa, tor, [0, .46, -.12], cap); c.frustumCulled = false; }
  const m = canhoto ? 1 : -1, ombro = V(m * .215, .38, .02), braco = mk(canhoto ? G.aL : G.aR, tor, ombro.toArray()), livre = mk(canhoto ? G.aR : G.aL, tor, [-m * .215, .38, .02]), h0 = (canhoto ? D.mL : D.mR).clone(), h0n = h0.clone().normalize(), alc = h0.length();
  const pano = new THREE.MeshStandardMaterial({ color: D.calca, roughness: .75 }), couro = new THREE.MeshStandardMaterial({ color: D.bota, roughness: .5 }), so = [pano, couro];
  const quad = mk(new THREE.SphereGeometry(1, 28, 20), corpo, [0, QUADRIL - .03, 0], pano); quad.scale.set(.225, .16, .19); const cos = mk(new THREE.TorusGeometry(.2, .036, 12, 40).rotateX(Math.PI / 2).scale(1, 1, .84), tor, [0, .035, 0], couro);
  const tubo = r => new THREE.CapsuleGeometry(r, 1, 6, 16), pernas = [1, -1].map(s => ({ s, a: mk(tubo(.082), corpo, [0, 0, 0], pano), b: mk(tubo(.07), corpo, [0, 0, 0], pano), p: mk(new THREE.SphereGeometry(1, 24, 16), corpo, [0, 0, 0], couro) }));
  for (const p of pernas) { p.a.geometry.userData.r = .082; p.b.geometry.userData.r = .07; p.p.scale.set(.088, .062, .15); }
  const liga = (o, a, b) => { const d = b.clone().sub(a), L = d.length(); o.position.copy(a).addScaledVector(d, .5); o.quaternion.setFromUnitVectors(UP, d.normalize()); o.scale.set(1, L / (1 + 2 * o.geometry.userData.r) * 1.16, 1); };
  const raq = raquete(cor); corpo.add(raq); const mao = V(m * .32, .9, .5), lam = V(m * .3, .9, .3), vira = new Mola(120, 14), incl = new Mola(110, 13); let t = Math.random() * 9, fase = 0, blink = 2, vel = 0;
  const quer = V(0, 0, 0), lq = V(0, 0, 0), X = V(0, 0, 0), Y = V(0, 0, 0), Z = V(0, 0, 0), B = new THREE.Matrix4(), q = new THREE.Quaternion(), inv = new THREE.Matrix4();
  const local = p => X.set(p.x, p.y, p.z).sub(grupo.position).applyAxisAngle(UP, -grupo.rotation.y).multiplyScalar(1 / ESC).clone();
  function update(dt, p, j, extra = {}) {
    dt = Math.min(dt, .05); t += dt; grupo.position.set(p.x, 0, p.z); const lx = -(p.vx || 0) * p.s; vel += (lx - vel) * (1 - Math.exp(-12 * dt)); fase += vel * dt * 7; const anda = clamp(Math.abs(vel) / 1.2, 0, 1);
    const g = p.golpe, tau = g ? j.t - g.t : 9, falta = j.alvo && j.b.para === p.i ? j.alvo.t - j.t : 9, lado = g && tau < .45 ? g.lado * (canhoto ? -1 : 1) : p.lado, dir = lado > 0; // dir = golpe de direita (forehand)
    // onde a mão quer estar (referencial do corpo)
    let k = 16; quer.set(m * .34, .86, .46); lq.set(m * .25, .9, .32); const ps = extra.pose, vivo = ps && !extra.festa; if (vivo) { const cy = Math.cos(ps[1]), a = -ps[0] * 1.15; quer.set(m * .3 + Math.sin(a) * .42, .9 + Math.sin(ps[1]) * .26, .42 + (Math.cos(a) - 1) * .3); lq.set(Math.sin(a) * cy, Math.sin(ps[1]) + .12, Math.cos(a) * cy); k = 34; }
    if (!vivo && falta < .42 && tau > .3) { const w = suave((.42 - falta) / .22); quer.lerp(dir ? V(m * .66, .8, .02) : V(-m * .12, .86, .32), w); lq.lerp(dir ? V(m * .9, .25, -.35) : V(-m * .9, .3, .1), w); k = 20; }
    let tw = vivo ? clamp(-ps[0] * -m * .55, -1, 1) : falta < .42 && tau > .3 ? suave((.42 - falta) / .22) * (dir ? 1 : -1) : 0;
    if (tau < .5) { const c = g.onde ? local(g.onde) : V(dir ? m * .42 : -m * .18, .95, .62), lc = V(dir ? m * .85 : -m * .85, .45, .2).normalize(); c.addScaledVector(lc, -.185);
      const a = suave(tau / .05), f = suave((tau - .05) / .13), r = suave((tau - .24) / .24), sb = clamp(g.sobe, -1, 1) * .3; const fi = dir ? V(-m * .22, 1.12 + sb, .42) : V(m * .62, 1.05 + sb, .36), fl = dir ? V(-m * .6, .75, .15) : V(m * .9, .5, .1);
      if (r < 1) { const sg = vivo ? suave((tau - .1) / .12) : r, h = c.clone().lerp(fi, f).lerp(quer, sg); quer.copy(h); lq.copy(lc.clone().lerp(fl, f).lerp(lq.clone(), sg)); k = tau < .06 ? 70 : 34; } tw = (dir ? 1 : -1) * (1 - f * 2.1) * (1 - r); }
    const festa = extra.festa || 0; if (festa > 0) { quer.set(m * .42, 1.42 + Math.sin(t * 9) * .07, .12); lq.set(m * .15, 1, 0); tw = 0; k = 12; } else if (festa < 0) { quer.set(m * .3, .55, .3); lq.set(m * .2, -.7, .4); k = 8; }
    mao.lerp(quer, 1 - Math.exp(-k * dt)); lam.lerp(lq, 1 - Math.exp(-k * dt)); vira.passo(tw * m * -.55, dt); incl.passo(clamp(vel * .16, -.25, .25), dt);
    const pulo = festa > 0 ? Math.abs(Math.sin(t * 6.5)) * .22 : 0, ging = Math.sin(t * 5.2) * .014 * (1 - anda), baixo = .035 + anda * .03 + (falta < .5 ? .03 : 0); corpo.position.y = pulo;
    tor.position.set(0, QUADRIL - baixo + ging, 0); tor.rotation.set((festa < 0 ? .32 : .16) - (festa > 0 ? .2 : 0), vira.x, incl.x * -.6); quad.position.set(0, QUADRIL - .03 - baixo + ging, 0);
    // braço da raquete: a peça esculpida gira no ombro até a mão chegar no lugar
    tor.updateMatrix(); inv.copy(tor.matrix).invert(); const a = mao.clone().applyMatrix4(inv).sub(ombro), L = a.length(), e = clamp(L / alc, .8, 1.45); braco.quaternion.setFromUnitVectors(h0n, a.normalize()); braco.scale.setScalar(1).multiplyScalar(e > 1 ? 1 + (e - 1) * .9 : e);
    const real = a.multiplyScalar(alc * braco.scale.x).add(ombro).applyMatrix4(tor.matrix); Y.copy(lam).normalize(); Z.set(0, clamp((g && tau < .4 ? -g.sobe : 0) * .5, -.5, .5), 1); X.crossVectors(Y, Z); if (X.lengthSq() < .02) X.set(1, 0, 0); X.normalize(); Z.crossVectors(X, Y); if (vivo && tau > .2) { X.applyAxisAngle(Y, -ps[2]); Z.applyAxisAngle(Y, -ps[2]); } B.makeBasis(X, Y, Z); raq.quaternion.slerp(q.setFromRotationMatrix(B), 1 - Math.exp(-k * 1.4 * dt)); raq.position.copy(real);
    livre.rotation.set(festa > 0 ? -1.9 + Math.sin(t * 9 + 1) * .15 : festa < 0 ? .7 : .12 + Math.sin(t * 5.2) * .03, 0, festa > 0 ? m * -.25 : m * -.12 + vira.x * .3);
    // cabeça acompanha a bola
    const o = local(j.b); if (!festa) { head.rotation.y += (clamp(Math.atan2(o.x, Math.max(.3, o.z)) - vira.x, -.75, .75) - head.rotation.y) * (1 - Math.exp(-14 * dt)); head.rotation.x += (clamp((1.25 - o.y) * .35, -.3, .25) - .1 - head.rotation.x) * (1 - Math.exp(-10 * dt)); } else { head.rotation.y *= .9; head.rotation.x += ((festa < 0 ? .4 : -.2) - head.rotation.x) * .1; }
    for (const p2 of pernas) { const f = fase + (p2.s > 0 ? 0 : Math.PI), px = p2.s * (.155 + .02 * anda) + Math.sin(f) * .13 * anda, py = Math.max(0, Math.cos(f)) * .1 * anda, A = V(p2.s * .105, tor.position.y - .06, 0), P = V(px, .1 + py, .03 - .02 * p2.s * m), d = A.distanceTo(P), K = A.clone().lerp(P, .5); K.z += Math.sqrt(Math.max(.0025, .29 * .29 - d * d / 4)); K.x += p2.s * .02; liga(p2.a, A, K); liga(p2.b, K, P); p2.p.position.set(P.x, P.y - .045, P.z + .06); p2.p.rotation.y = p2.s * .22; }
    blink -= dt; if (blink < -.12) blink = 1.6 + Math.random() * 3.4; pisca.visible = blink < 0 || festa < 0; olho.visible = !pisca.visible; for (const u of [mat, cap]) u.userData.u.uT.value = t;
  }
  // translúcido: primeiro grava só a profundidade, depois pinta uma camada; assim não aparecem as peças de dentro
  const pele = []; corpo.traverse(o => { if (o.isMesh && o.parent !== raq) pele.push(o); }); const fundo = new THREE.MeshBasicMaterial({ colorWrite: false }), pre = pele.map(o => { const c = new THREE.Mesh(o.geometry, fundo); c.renderOrder = 1; c.visible = false; o.add(c); return c; }), hds = [mat, cap]; for (const u of hds) u.userData.u.uAlfa = { value: 1 }; let ultimoV = 1;
  function vidro(v) { for (const u of hds) u.userData.u.uAlfa.value = v < 1 ? v : ALFA.value; if (v === ultimoV) return; const t = v < 1; if (t !== ultimoV < 1) { for (const u of [...hds, ...so]) { u.transparent = t; u.needsUpdate = true; } pre.forEach(c => { c.visible = t; }); pele.forEach(o => { o.renderOrder = t ? 2 : 0; }); } so.forEach(u => { u.opacity = v; }); ultimoV = v; }
  return { grupo, update, raq, vidro, dispose() { mat.dispose(); cap.dispose(); so.forEach(x => x.dispose()); fundo.dispose(); grupo.removeFromParent(); } };
}
