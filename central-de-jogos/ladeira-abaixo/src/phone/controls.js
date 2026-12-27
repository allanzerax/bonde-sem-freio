// Volante e botões. O palco fica sempre deitado: se a tela estiver em pé, ele é girado 90° por CSS
// (assim funciona até com a rotação do aparelho travada).
import { ITEMS, retrato } from '../shared/constants.js';
import { drawItemIcon } from '../shared/portraits.js';
import { read, write } from './link.js';
const R = 72;            // px de dedo para esterçar tudo
const GIRO = 105;         // graus que o volante roda no máximo
const ARC = 100;          // comprimento (pathLength) de cada metade do arco
const TILT = 0.42;       // sen do ângulo de inclinação para esterçar tudo (~25°)
const arrow = d => `<svg viewBox="0 0 30 44"><path d="${d < 0 ? 'M24 5 7 22l17 17' : 'M6 5l17 17L6 39'}" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const FX = { hit: ['#ff2d3d', [90, 40, 160]], boost: ['#ffc72c', [60]], item: ['#ffffff', [25]], mini: ['#ff8a1f', [40, 25, 60]], bump: ['', [30]], land: ['', [22]], go: ['#3fc65f', [140]], nitro: ['#00bfff', [120]], full: ['#ffc72c', [35, 40, 35, 40, 90]], finish: ['#ffc72c', [80, 60, 80, 60, 220]], final: ['#ff3fa4', [60, 60, 60]] };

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
    <div class="steer"><div class="rail">
      <svg class="arc" viewBox="0 0 300 300"><g fill="none" stroke-width="15" stroke-linecap="round"><path d="M150 13A137 137 0 0 0 26 92" stroke="rgba(0,0,0,.32)"/><path d="M150 13A137 137 0 0 1 274 92" stroke="rgba(0,0,0,.32)"/><path class="al" pathLength="100" d="M150 13A137 137 0 0 0 26 92"/><path class="ar" pathLength="100" d="M150 13A137 137 0 0 1 274 92"/></g><path d="M150 1l9 23h-18z" fill="#fff"/></svg>
      ${arrow(-1)}${arrow(1)}
      <div class="knob"><svg viewBox="0 0 240 240"><circle cx="120" cy="126" r="101" fill="none" stroke="rgba(0,0,0,.35)" stroke-width="30"/><circle cx="120" cy="120" r="101" fill="none" stroke="#fff" stroke-width="35"/><circle cx="120" cy="120" r="101" fill="none" stroke="#2b2145" stroke-width="25"/><circle cx="120" cy="120" r="106" fill="none" stroke="#6a5a9c" stroke-width="5" opacity=".9"/>
        <g stroke="#fff" stroke-width="33" stroke-linecap="round"><path d="M24 120h192M120 120v96"/></g><g class="spk" stroke-width="22" stroke-linecap="round"><path d="M24 120h192M120 120v96"/></g>
        <g class="grp" fill="none" stroke-width="29"><path d="M22 95A101 101 0 0 0 22 145M218 95A101 101 0 0 1 218 145"/></g><g stroke="rgba(0,0,0,.28)" stroke-width="3"><path d="M6 104l30 5M4 120h31M6 136l30-5M234 104l-30 5M236 120h-31M234 136l-30-5"/></g>
        <rect x="109" y="5" width="22" height="28" rx="6" fill="#ffc72c" stroke="#1a1033" stroke-width="4"/><circle cx="120" cy="120" r="50" fill="#fff"/><circle class="hub" cx="120" cy="120" r="43"/></svg><img alt=""></div></div><div class="how"></div></div>
    <div class="top f"><div class="pl"></div><div class="lp"></div></div>
    <button class="tilt"></button>
    <div class="pad it"><canvas width="192" height="192"></canvas><span class="no">Item</span><span class="us hide"></span></div>
    <div class="pad br">Freio</div>
    <div class="pad dr"><svg viewBox="0 0 60 44"><path d="M4 38C20 40 28 26 24 6M30 40C46 40 54 26 50 6" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/></svg>Derrapar</div>
    <div class="pad ac"><svg viewBox="0 0 60 44"><path d="M8 40 30 22l22 18M8 22 30 4l22 18" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></svg>Acelerar</div>
    <div class="pad ni"><i></i><span>Nitro</span></div>
    <div class="flash"></div><div class="cd f hide"><span></span><small>Olhe a tela: segure ACELERAR e pare o ponteiro no verde</small></div>
    <div class="over done hide"><div class="p f"></div><h2>Chegou!</h2><div>Olhe a tela: o resultado sai já.</div></div>
    <div class="over turn hide"><svg viewBox="0 0 92 92"><rect x="24" y="6" width="44" height="80" rx="10" fill="#ffc72c" stroke="#fff" stroke-width="5"/><circle cx="46" cy="75" r="4" fill="#1a1033"/></svg><div><h2>Vire o celular</h2>Segure com as duas mãos.</div></div>
  </div>`;
  const $ = s => root.querySelector(s), race = $('.race'), knob = $('.knob'), rail = $('.rail'), steerEl = $('.steer'), how = $('.how');
  const elP = $('.pl'), elL = $('.lp'), elT = $('.tilt'), it = $('.it'), dr = $('.dr'), br = $('.br'), ac = $('.ac'), ni = $('.ni'), flash = $('.flash'), cd = $('.cd'), done = $('.done'), turn = $('.turn');
  const face = $('.knob img'), arcL = $('.al'), arcR = $('.ar'); let who = '';
  const icon = $('.it canvas'), ictx = icon.getContext('2d'), no = $('.no'), us = $('.us'), ids = Object.keys(ITEMS);
  const I = { s: 0, d: 0, b: 0, i: 0, a: 0, x: 0 };
  let n = Date.now() % 1e9, active = false, rot = false, last = 0, tilt = false, sPid = null, ox = 0, back = 0, timer = 0, rollT = 0, hud = {}, turnT = 0;

  const push = () => { last = performance.now(); link.input({ k: 'in', s: Math.round(I.s * 1000) / 1000, d: I.d, b: I.b, a: I.a, x: I.x, i: I.i, n: ++n }); };
  const paint = () => { knob.style.transform = `rotate(${I.s * GIRO}deg)`; arcL.style.strokeDashoffset = ARC * (1 - Math.max(0, -I.s)) + .5; arcR.style.strokeDashoffset = ARC * (1 - Math.max(0, I.s)) + .5; rail.className = 'rail' + (I.s < -.1 ? ' le' : I.s > .1 ? ' ri' : ''); };
  function setSteer(v, force) { v = Math.max(-1, Math.min(1, v)); if (v === I.s) return; I.s = v; paint(); if (force || performance.now() - last > 9) push(); }
  function layout() {
    const w = window.innerWidth, h = window.innerHeight; rot = h > w;
    const root = document.documentElement.style; root.setProperty('--sw', Math.max(w, h) + 'px'); root.setProperty('--sh', Math.min(w, h) + 'px');
    root.setProperty('--u', Math.min(w, h, Math.max(w, h) * .385) + 'px'); // tamanho dos botões: nunca invade o volante
    race.classList.toggle('rot', rot);
    paint();
    clearTimeout(turnT); turn.classList.toggle('hide', !(rot && active));
    if (rot && active) turnT = setTimeout(() => turn.classList.add('hide'), 1900); // só avisa: com a rotação travada o jogo segue girado
  }
  // eixo "para a direita do palco" em coordenadas da tela
  const ax = e => rot ? e.clientY : e.clientX;
  const down = (el, fn) => el.addEventListener('pointerdown', e => { e.preventDefault(); try { el.setPointerCapture(e.pointerId); } catch (x) {} fn(e); });
  const up = (el, fn) => ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(t => el.addEventListener(t, fn));

  down(steerEl, e => { if (tilt || sPid !== null) return; sPid = e.pointerId; cancelAnimationFrame(back); ox = ax(e) - Math.sign(I.s) * (Math.pow(Math.abs(I.s), 1 / 1.2) * .95 + (I.s ? .05 : 0)) * R; rail.classList.add('on'); how.textContent = ''; });
  steerEl.addEventListener('pointermove', e => {
    if (e.pointerId !== sPid) return;
    const x = ax(e); let d = x - ox;
    if (d > R) { ox = x - R; d = R; } else if (d < -R) { ox = x + R; d = -R; } // origem acompanha: inverter é imediato
    const v = d / R; const m = Math.max(0, Math.abs(v) - .05) / .95; setSteer(Math.sign(v) * Math.pow(m, 1.2)); // fino no centro, cheio na ponta
  });
  up(steerEl, e => {
    if (e.pointerId !== sPid) return; sPid = null; rail.classList.remove('on');
    let t = performance.now(); // retorno suave ao centro
    const f = now => { const v = I.s * Math.exp(-(now - t) / 45); t = now; if (Math.abs(v) < .03) return setSteer(0, true); setSteer(v); back = requestAnimationFrame(f); };
    back = requestAnimationFrame(f);
  });
  // pedais: o mesmo dedo pode escorregar entre acelerar, derrapar e freio sem soltar o carro
  const PED = [[ac, 'a'], [dr, 'd'], [br, 'b']], dedos = new Map();
  function pedais() {
    const k = [...dedos.values()], a = k.includes('a') || k.includes('d') ? 1 : 0, d = k.includes('d') ? 1 : 0, b = k.includes('b') ? 1 : 0;
    ac.classList.toggle('dn', !!a); dr.classList.toggle('dn', !!d); br.classList.toggle('dn', !!b); if (a) ac.classList.remove('dica');
    if (a !== I.a || d !== I.d || b !== I.b) { I.a = a; I.d = d; I.b = b; push(); }
  }
  for (const [el, key] of PED) {
    down(el, e => { dedos.set(e.pointerId, key); pedais(); });
    el.addEventListener('pointermove', e => { if (!dedos.has(e.pointerId)) return; const t = document.elementFromPoint(e.clientX, e.clientY), q = t && PED.find(p => p[0].contains(t)); if (q && dedos.get(e.pointerId) !== q[1]) { dedos.set(e.pointerId, q[1]); pedais(); } });
    up(el, e => { if (dedos.delete(e.pointerId)) pedais(); });
  }
  down(ni, () => { I.x++; push(); ni.classList.add('dn'); }); up(ni, () => ni.classList.remove('dn'));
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
    race.classList.toggle('tl', tilt); how.textContent = tilt ? 'Incline o celular como um volante' : 'Deslize o dedo para virar';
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
    if (h.level !== o.level) race.setAttribute('data-l', h.level | 0);
    if (h.level !== o.level) dr.className = `pad dr l${h.level | 0}${I.d ? ' dn' : ''}`;
    if (h.roll !== o.roll || h.item !== o.item) {
      clearInterval(rollT); rollT = 0;
      if (h.roll) { let k = Math.floor(Math.random() * ids.length); const f = () => drawItem(ids[k = (k + 1) % ids.length]); f(); rollT = setInterval(f, 85); } else drawItem(h.item);
      it.classList.toggle('has', !!h.item && !h.roll); icon.classList.toggle('hide', !h.item && !h.roll); no.classList.toggle('hide', !!(h.item || h.roll));
    }
    if (h.uses !== o.uses || h.roll !== o.roll || h.item !== o.item) { us.textContent = h.uses; us.classList.toggle('hide', !(h.item && !h.roll && h.uses > 1)); }
    if (h.nt !== o.nt) ni.style.setProperty('--n', h.nt || 0);
    if (h.nt !== o.nt || h.on !== o.on) { ni.classList.toggle('ok', h.nt >= 1 && !h.on); ni.classList.toggle('on', !!h.on); }
    if (h.cd !== o.cd) { cd.classList.toggle('hide', !(h.cd >= 0 && h.cd !== null && h.cd !== undefined) || (h.cd === 0 && o.cd > 0)); cd.firstChild.textContent = h.cd || ''; }
    if (h.done !== o.done) { done.classList.toggle('hide', !h.done); }
    if (h.done) done.firstChild.textContent = `${+h.place || ''}º`;
  }
  function fx(type) {
    const f = FX[type]; if (!f) return;
    if (navigator.vibrate) { try { navigator.vibrate(f[1]); } catch (e) {} }
    if (f[0]) { flash.style.background = f[0]; flash.classList.remove('go'); void flash.offsetWidth; flash.classList.add('go'); }
  }
  window.addEventListener('resize', () => { layout(); setTimeout(layout, 250); });
  document.addEventListener('visibilitychange', () => { if (document.hidden) { dedos.clear(); pedais(); I.s = 0; sPid = null; paint(); push(); } });
  return {
    show(on, color, char) {
      race.style.setProperty('--pc', color || '#ff5a4e');
      if (char && char !== who) { who = char; face.src = retrato(char, true); }
      if (on === active) return; active = on; race.classList.toggle('hide', !on);
      clearInterval(timer); clearInterval(rollT);
      if (on) { hud = {}; setHud({ place: 0, lap: 0, laps: 3, item: null, roll: false, level: 0, uses: 0, cd: null, nt: 0, on: false, done: false }); ac.classList.add('dica'); I.s = I.d = I.b = I.a = 0; dedos.clear(); pedais(); layout(); showTilt(); push(); timer = setInterval(() => { if (performance.now() - last > 28) push(); }, 33); }
    },
    hud: setHud, fx, setTilt, get tilt() { return tilt; }, state: I,
  };
}
