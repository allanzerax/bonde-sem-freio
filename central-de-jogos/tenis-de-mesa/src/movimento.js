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
const LIGA = 230, SOLTA = 120, ACEL = 13; // graus/s para começar e terminar um golpe; m/s² para golpes retos
export function criaMovimento(golpe, pose) {
  let ant = null, tA = 0, w = [0, 0, 0], giro = 0, forca = 0, st = 0, t0 = 0, pico = 0, soma = [0, 0], fim = 0, rumo = null, tP = 0, vistos = 0;
  function orient(e) {
    if (e.beta === null || e.beta === undefined) return; vistos++; const m = matriz(e), t = performance.now();
    if (ant && t > tA) { const dt = Math.max(.004, (t - tA) / 1000), d = [0, 0, 0]; // giro = parte antissimétrica de M2·M1ᵀ
      for (const [k, i, j] of [[0, 2, 1], [1, 0, 2], [2, 1, 0]]) { let p = 0, q = 0; for (let c = 0; c < 3; c++) { p += m[i * 3 + c] * ant[j * 3 + c]; q += m[j * 3 + c] * ant[i * 3 + c]; } d[k] = (p - q) / 2; }
      const f = Math.min(1, dt / .012); if (dt < .2) w = w.map((v, k) => v + (d[k] / dt / RAD - v) * f); else w = [0, 0, 0]; }
    ant = m; tA = t; avalia(t, m);
    // pose para o boneco: para onde a ponta do celular aponta, com o centro se ajustando sozinho
    const h = Math.atan2(m[1], m[4]); if (rumo === null) rumo = h; let dh = Math.atan2(Math.sin(h - rumo), Math.cos(h - rumo)); rumo += dh * .012; if (t - tP > 40) { tP = t; pose([clamp(dh, -1.2, 1.2), clamp(Math.asin(clamp(m[7], -1, 1)), -1.2, 1.2), clamp(Math.atan2(-m[6], m[8] || 1e-6), -1.6, 1.6)]); }
  }
  function motion(e) {
    vistos++; const r = e.rotationRate, a = e.acceleration; if (r && r.alpha !== null) giro = Math.hypot(r.alpha || 0, r.beta || 0, r.gamma || 0); // só o tamanho: a ordem dos eixos muda entre aparelhos
    if (a && a.x !== null) forca = Math.hypot(a.x || 0, a.y || 0, a.z || 0); avalia(performance.now(), ant);
  }
  function avalia(t, m) {
    const g = Math.max(giro, Math.hypot(...w)), F = Math.max(g / 1000, forca / 38);
    if (st === 0) { if (t > fim && (g > LIGA || forca > ACEL && g > 90)) { st = 1; t0 = t; pico = 0; soma = [0, 0]; } else return; }
    if (st === 1) { pico = Math.max(pico, F); if (m) { const y = [m[1], m[4], m[7]]; // ponta do celular; velocidade da ponta = giro × ponta
        const vz = w[0] * y[1] - w[1] * y[0], vh = Math.hypot(w[1] * y[2] - w[2] * y[1], w[2] * y[0] - w[0] * y[2]); soma[0] += w[2]; soma[1] += vz / (Math.hypot(vz, vh) + 40); soma.n = (soma.n || 0) + 1; }
      if (t - t0 >= 55) { st = 2; golpe({ p: clamp((pico - .22) / .75, 0, 1), lado: soma[0] >= 0 ? 1 : -1, sobe: clamp(soma[1] / (soma.n || 1), -1, 1), idade: t - t0 }); } }
    else if (g < SOLTA && forca < 8 || t - t0 > 700) { st = 0; fim = t + 90; }
  }
  return { liga() { window.addEventListener('deviceorientation', orient); window.addEventListener('devicemotion', motion); }, get vivo() { return vistos > 3; } };
}
