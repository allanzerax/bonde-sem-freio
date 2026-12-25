// Volante e botões. O palco fica sempre deitado: se a tela estiver em pé, ele é girado 90° por CSS
// (assim funciona até com a rotação do aparelho travada).
import { ITEMS } from '../shared/constants.js';
import { drawItemIcon } from '../shared/portraits.js';
import { read, write } from './link.js';
const R = 64;            // px de dedo para esterçar tudo
const TILT = 0.42;       // sen do ângulo de inclinação para esterçar tudo (~25°)
const arrow = d => `<svg viewBox="0 0 30 44"><path d="${d < 0 ? 'M24 5 7 22l17 17' : 'M6 5l17 17L6 39'}" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const FX = { hit: ['#ff2d3d', [90, 40, 160]], boost: ['#ffcf33', [60]], item: ['#ffffff', [25]], mini: ['#ff8a1f', [40, 25, 60]], bump: ['', [30]], land: ['', [22]], go: ['#3fc65f', [140]], finish: ['#ffcf33', [80, 60, 80, 60, 220]], final: ['#ff3fa4', [60, 60, 60]] };

export const tiltWhy = () => typeof DeviceOrientationEvent === 'undefined' ? 'Este celular não informa a inclinação.' : !window.isSecureContext ? 'Inclinar só funciona no endereço https. Nesta rede, use o toque.' : '';
export async function askTilt() { // precisa ser chamado dentro de um toque (iOS)
  const why = tiltWhy(); if (why) return why;
  if (typeof DeviceOrientationEvent.requestPermission === 'function') {
    try { if (await DeviceOrientationEvent.requestPermission() !== 'granted') return 'O celular negou o acesso ao movimento. Use o toque.'; } catch (e) { return 'Toque em Inclinar de novo para liberar o movimento.'; }
  }
  return '';
}

export function createControls(root, link) {
  root.innerHTML = `<div class="race hide"><div class="bg"></div>
    <div class="steer"><div class="rail">${arrow(-1)}${arrow(1)}<div class="knob"></div></div><div class="how"></div></div>
    <div class="top f"><div class="pl"></div><div class="lp"></div></div>
    <button class="tilt"></button>
    <div class="pad it"><canvas width="192" height="192"></canvas><span class="no">Item</span><span class="us hide"></span></div>
    <div class="pad br">Freio</div>
    <div class="pad dr"><svg viewBox="0 0 60 44"><path d="M4 38C20 40 28 26 24 6M30 40C46 40 54 26 50 6" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/></svg>Derrapar</div>
    <div class="flash"></div><div class="cd f hide"><span></span><small>Segure DERRAPAR no 1 para sair com turbo</small></div>
    <div class="over done hide"><div class="p f"></div><h2>Chegou!</h2><div>Olhe a TV: o resultado sai já.</div></div>
    <div class="over turn hide"><svg viewBox="0 0 92 92"><rect x="24" y="6" width="44" height="80" rx="10" fill="#ffcf33" stroke="#fff" stroke-width="5"/><circle cx="46" cy="75" r="4" fill="#2b1b3d"/></svg><h2>Vire o celular</h2><div>Segure deitado, com as duas mãos.</div></div>
  </div>`;
  const $ = s => root.querySelector(s), race = $('.race'), knob = $('.knob'), rail = $('.rail'), steerEl = $('.steer'), how = $('.how');
  const elP = $('.pl'), elL = $('.lp'), elT = $('.tilt'), it = $('.it'), dr = $('.dr'), br = $('.br'), flash = $('.flash'), cd = $('.cd'), done = $('.done'), turn = $('.turn');
  const icon = $('.it canvas'), ictx = icon.getContext('2d'), no = $('.no'), us = $('.us'), ids = Object.keys(ITEMS);
  const I = { s: 0, d: 0, b: 0, i: 0 };
  let n = Date.now() % 1e9, active = false, rot = false, span = 60, last = 0, tilt = false, sPid = null, ox = 0, back = 0, timer = 0, rollT = 0, hud = {}, turnT = 0;

  const push = () => { last = performance.now(); link.input({ k: 'in', s: Math.round(I.s * 1000) / 1000, d: I.d, b: I.b, i: I.i, n: ++n }); };
  const paint = () => { knob.style.transform = `translate3d(${I.s * span}px,0,0) rotate(${I.s * 75}deg)`; };
  function setSteer(v, force) { v = Math.max(-1, Math.min(1, v)); if (v === I.s) return; I.s = v; paint(); if (force || performance.now() - last > 9) push(); }
  function layout() {
    const w = window.innerWidth, h = window.innerHeight; rot = h > w;
    const root = document.documentElement.style; root.setProperty('--sw', Math.max(w, h) + 'px'); root.setProperty('--sh', Math.min(w, h) + 'px');
    root.setProperty('--u', Math.min(w, h, Math.max(w, h) * .385) + 'px'); // tamanho dos botões: nunca invade o volante
    race.classList.toggle('rot', rot);
    span = Math.max(20, rail.clientWidth / 2 - 52); paint();
    clearTimeout(turnT); turn.classList.toggle('hide', !(rot && active));
    if (rot && active) turnT = setTimeout(() => turn.classList.add('hide'), 1900); // só avisa: com a rotação travada o jogo segue girado
  }
  // eixo "para a direita do palco" em coordenadas da tela
  const ax = e => rot ? e.clientY : e.clientX;
  const down = (el, fn) => el.addEventListener('pointerdown', e => { e.preventDefault(); try { el.setPointerCapture(e.pointerId); } catch (x) {} fn(e); });
  const up = (el, fn) => ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(t => el.addEventListener(t, fn));

  down(steerEl, e => { if (tilt || sPid !== null) return; sPid = e.pointerId; cancelAnimationFrame(back); ox = ax(e) - I.s * R; how.textContent = ''; });
  steerEl.addEventListener('pointermove', e => {
    if (e.pointerId !== sPid) return;
    const x = ax(e); let d = x - ox;
    if (d > R) { ox = x - R; d = R; } else if (d < -R) { ox = x + R; d = -R; } // origem acompanha: inverter é imediato
    const v = d / R; setSteer(Math.abs(v) < .05 ? 0 : v);
  });
  up(steerEl, e => {
    if (e.pointerId !== sPid) return; sPid = null;
    let t = performance.now(); // retorno suave ao centro
    const f = now => { const v = I.s * Math.exp(-(now - t) / 45); t = now; if (Math.abs(v) < .03) return setSteer(0, true); setSteer(v); back = requestAnimationFrame(f); };
    back = requestAnimationFrame(f);
  });
  const hold = (el, key) => {
    let id = null;
    down(el, e => { id = e.pointerId; I[key] = 1; push(); el.classList.add('dn'); });
    up(el, e => { if (e.pointerId !== id) return; id = null; I[key] = 0; push(); el.classList.remove('dn'); });
  };
  hold(dr, 'd'); hold(br, 'b');
  down(it, () => { I.i++; push(); it.classList.add('dn'); }); up(it, () => it.classList.remove('dn'));
  root.addEventListener('contextmenu', e => e.preventDefault());
  ['touchstart', 'touchmove', 'gesturestart'].forEach(t => race.addEventListener(t, e => { if (e.cancelable && !(e.target.closest && e.target.closest('.tilt'))) e.preventDefault(); }, { passive: false }));

  function onTilt(e) {
    if (!active || !tilt || e.beta === null) return;
    const b = e.beta * Math.PI / 180, g = e.gamma * Math.PI / 180, ux = -Math.cos(b) * Math.sin(g), uy = Math.sin(b);
    let a = typeof window.orientation === 'number' ? window.orientation : (screen.orientation && screen.orientation.angle) || 0;
    if (rot) a = 90 + (a === 180 ? 180 : 0);
    a = ((a % 360) + 360) % 360;
    const left = a === 90 ? uy : a === 270 ? -uy : a === 180 ? ux : -ux; // quanto o "para cima" do mundo caiu para a esquerda do palco
    const v = left / TILT, m = Math.max(0, Math.abs(v) - .06) / .94;
    setSteer(Math.sign(v) * Math.min(1, m) ** 1.15);
  }
  window.addEventListener('deviceorientation', onTilt);
  function showTilt() {
    elT.textContent = tilt ? 'Usar toque' : 'Inclinar'; elT.classList.toggle('hide', !!tiltWhy());
    how.textContent = tilt ? 'Incline o celular como um volante' : 'Deslize o dedo para virar';
  }
  async function setTilt(v) {
    let why = ''; if (v) why = await askTilt();
    tilt = !!v && !why; sPid = null; write('la_tilt', tilt ? '1' : ''); setSteer(0, true); showTilt(); return why;
  }
  elT.addEventListener('click', async () => { const why = await setTilt(!tilt); if (why) how.textContent = why; });
  if (read('la_tilt') && !tiltWhy() && typeof DeviceOrientationEvent.requestPermission !== 'function') tilt = true;
  showTilt();

  function drawItem(id) { ictx.clearRect(0, 0, 192, 192); if (id && ITEMS[id]) drawItemIcon(ictx, id, 192); }
  function setHud(h) {
    const o = hud; hud = h;
    if (h.place !== o.place) { elP.innerHTML = h.place ? `${+h.place}<small>º</small>` : ''; elP.classList.toggle('a', h.place === 1); }
    if (h.lap !== o.lap || h.laps !== o.laps) elL.innerHTML = h.lap ? `<b>Volta</b>${Math.min(+h.lap, +h.laps || 3)} de ${+h.laps || 3}` : '';
    if (h.level !== o.level) dr.className = `pad dr l${h.level | 0}${I.d ? ' dn' : ''}`;
    if (h.roll !== o.roll || h.item !== o.item) {
      clearInterval(rollT); rollT = 0;
      if (h.roll) { let k = Math.floor(Math.random() * ids.length); const f = () => drawItem(ids[k = (k + 1) % ids.length]); f(); rollT = setInterval(f, 85); } else drawItem(h.item);
      it.classList.toggle('has', !!h.item && !h.roll); icon.classList.toggle('hide', !h.item && !h.roll); no.classList.toggle('hide', !!(h.item || h.roll));
    }
    if (h.uses !== o.uses || h.roll !== o.roll || h.item !== o.item) { us.textContent = h.uses; us.classList.toggle('hide', !(h.item && !h.roll && h.uses > 1)); }
    if (h.cd !== o.cd) { cd.classList.toggle('hide', !(h.cd > 0)); cd.firstChild.textContent = h.cd || ''; }
    if (h.done !== o.done) { done.classList.toggle('hide', !h.done); }
    if (h.done) done.firstChild.textContent = `${+h.place || ''}º`;
  }
  function fx(type) {
    const f = FX[type]; if (!f) return;
    if (navigator.vibrate) { try { navigator.vibrate(f[1]); } catch (e) {} }
    if (f[0]) { flash.style.background = f[0]; flash.classList.remove('go'); void flash.offsetWidth; flash.classList.add('go'); }
  }
  window.addEventListener('resize', () => { layout(); setTimeout(layout, 250); });
  document.addEventListener('visibilitychange', () => { if (document.hidden) { I.d = I.b = 0; I.s = 0; sPid = null; paint(); push(); } });
  return {
    show(on, color) {
      race.style.setProperty('--pc', color || '#ff5a4e');
      if (on === active) return; active = on; race.classList.toggle('hide', !on);
      clearInterval(timer); clearInterval(rollT);
      if (on) { hud = {}; setHud({ place: 0, lap: 0, laps: 3, item: null, roll: false, level: 0, uses: 0, cd: null, done: false }); I.s = I.d = I.b = 0; layout(); showTilt(); push(); timer = setInterval(() => { if (performance.now() - last > 28) push(); }, 33); }
    },
    hud: setHud, fx, setTilt, get tilt() { return tilt; }, state: I,
  };
}
