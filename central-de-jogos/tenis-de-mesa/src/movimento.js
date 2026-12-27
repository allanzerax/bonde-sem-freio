// Lê o balanço do celular. A direção sai da orientação no referencial do mundo, então vale para qualquer jeito de segurar.
const RAD = Math.PI / 180, clamp = (v, a, b) => v < a ? a : v > b ? b : v;
export const semMovimento = () => typeof DeviceOrientationEvent === 'undefined' || typeof DeviceMotionEvent === 'undefined' ? 'Este celular não informa o movimento.' : !window.isSecureContext ? 'O movimento só funciona no endereço https.' : '';
export async function pedeMovimento() { // dentro de um toque (exigência do iPhone)
  const w = semMovimento(); if (w) return w;
  try { for (const E of [DeviceMotionEvent, DeviceOrientationEvent]) if (typeof E.requestPermission === 'function' && await E.requestPermission() !== 'granted') return 'O celular negou o movimento. Dá para jogar deslizando o dedo.'; } catch (e) { return 'Toque de novo para liberar o movimento.'; }
  return '';
}
// matriz celular -> mundo (x leste, y norte, z cima)
function matriz(e) { const a = (e.alpha || 0) * RAD, b = e.beta * RAD, g = e.gamma * RAD, ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b), cg = Math.cos(g), sg = Math.sin(g);
  return [ca * cg - sa * sb * sg, -cb * sa, ca * sg + cg * sa * sb, cg * sa + ca * sb * sg, ca * cb, sa * sg - ca * cg * sb, -cb * sg, sb, cb * cg]; }
// Um golpe de verdade tem recuo, batida e volta. Cada trecho em um sentido vira um aviso, dado logo depois do pico de velocidade;
// quem separa recuo de batida é o jogo, que sabe onde a bola está.
const LIGA = 170, MIN = 250, SOLTA = 80, RETO = 17; // graus/s para começar, para valer e para acabar; m/s² de um golpe reto, sem giro
export function criaMovimento(golpe, pose) {
  let ant = null, tA = 0, w = [0, 0, 0], giro = 0, forca = 0, seg = null, rumo = null, tP = 0, vistos = 0, reto = 0, tG = -999;
  function orient(e) {
    if (e.beta === null || e.beta === undefined) return; vistos++; const m = matriz(e), t = performance.now();
    if (ant && t > tA) { const dt = Math.max(.006, (t - tA) / 1000), d = [0, 0, 0]; // giro = parte antissimétrica de M2·M1ᵀ
      for (const [k, i, j] of [[0, 2, 1], [1, 0, 2], [2, 1, 0]]) { let p = 0, q = 0; for (let c = 0; c < 3; c++) { p += m[i * 3 + c] * ant[j * 3 + c]; q += m[j * 3 + c] * ant[i * 3 + c]; } d[k] = (p - q) / 2; }
      if (dt < .2) { w = w.map((v, k) => v + (d[k] / dt / RAD - v) * .8); trecho(t, dt, m); } else { w = [0, 0, 0]; seg = null; } }
    ant = m; tA = t;
    // pose: para onde a ponta do celular aponta e quanto ele está virado; o centro se ajusta devagar, só com a mão calma
    const h = Math.atan2(m[1], m[4]); if (rumo === null) rumo = h; const dh = Math.atan2(Math.sin(h - rumo), Math.cos(h - rumo)); if (Math.hypot(...w) < 90 && Math.abs(m[7]) < .93) rumo += dh * .02; if (t - tP > 24) { tP = t; pose([clamp(dh, -1.5, 1.5), clamp(Math.asin(clamp(m[7], -1, 1)), -1.5, 1.5), clamp(Math.atan2(-m[6], m[8] || 1e-6), -3.1, 3.1)]); }
  }
  function motion(e) {
    vistos++; const r = e.rotationRate, a = e.acceleration, t = performance.now(); if (r && r.alpha !== null) giro = Math.hypot(r.alpha || 0, r.beta || 0, r.gamma || 0); // só o tamanho: a ordem dos eixos muda entre aparelhos
    if (a && a.x !== null) { forca = Math.hypot(a.x || 0, a.y || 0, a.z || 0); if (seg) seg.f = Math.max(seg.f, forca); }
    reto = forca > RETO && Math.max(giro, Math.hypot(...w)) < LIGA ? reto + 1 : 0; if (reto === 3 && t - tG > 300) { tG = t; golpe({ p: clamp((forca - 10) / 26, .15, 1), lado: 0, sobe: 0, idade: 0 }); } // empurrão reto
  }
  function manda(t) { const s = seg; s.foi = true; tG = t; const g = Math.hypot(...s.w) || 1, V = Math.hypot(...s.v) || 1; golpe({ p: clamp((s.pico - 230) / 640, 0, 1) * .8 + clamp(s.f / 45, 0, 1) * .2, lado: Math.abs(s.w[2]) / g > .28 ? Math.sign(s.w[2]) : 0, sobe: clamp(s.v[2] / V, -1, 1), idade: t - s.t }); }
  function trecho(t, dt, m) {
    const v = Math.hypot(...w); if (seg && w[0] * seg.w[0] + w[1] * seg.w[1] + w[2] * seg.w[2] < 0 && v > 60) { if (!seg.foi && seg.pico > MIN) manda(t); seg = null; } // inverteu o sentido: outro movimento
    if (!seg) { if (v < LIGA) return; seg = { w: [0, 0, 0], v: [0, 0, 0], pico: 0, t, f: forca, foi: false }; }
    const y = [m[1], m[4], m[7]], k = v * dt; for (let i = 0; i < 3; i++) { const a = (i + 1) % 3, b = (i + 2) % 3; seg.w[i] += w[i] * k; seg.v[i] += (w[a] * y[b] - w[b] * y[a]) * k; }
    if (v > seg.pico) { seg.pico = v; seg.t = t; } if (!seg.foi && seg.pico > MIN && (v < seg.pico * .9 || t - seg.t > 40)) manda(t); if (v < SOLTA) seg = null;
  }
  return { liga() { window.addEventListener('deviceorientation', orient); window.addEventListener('devicemotion', motion); }, get vivo() { return vistos > 3; } };
}
