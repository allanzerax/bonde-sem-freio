// Interface da TV: lobby, HUD por janela, minimapa e resultado. Só escreve no DOM quando o valor muda.
import { TRACKS, ITEMS, CHARS, PCOLORS } from '../shared/constants.js';
import { drawPortrait, drawItemIcon } from '../shared/portraits.js';

const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html !== undefined) e.innerHTML = html; return e; };
const esc = s => String(s === undefined || s === null ? '' : s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const charOf = id => CHARS.find(c => c.id === id) || CHARS[0];
const fmt = t => { if (t === null || t === undefined || !isFinite(t)) return '--'; const m = Math.floor(t / 60), s = t - m * 60; return m + ':' + (s < 10 ? '0' : '') + s.toFixed(1).replace('.', ','); };
const PLC = ['#ffcf26', '#e6ecf5', '#ff9d57'];
const LEVEL = ['#19e0d2', '#ffcf26', '#ff4fb0'];
const INK = '#2a1243';

const cache = {};
function art(kind, id, size) { // desenho em cache; devolve canvas novo copiado
  const k = kind + id + size; let src = cache[k];
  if (!src) { src = cache[k] = document.createElement('canvas'); src.width = src.height = size; const g = src.getContext('2d'); try { (kind === 'p' ? drawPortrait : drawItemIcon)(g, id, size); } catch (e) { console.warn('desenho', id, e); } }
  return src;
}
function cv(kind, id, size) { const c = document.createElement('canvas'); c.width = c.height = size; if (id) c.getContext('2d').drawImage(art(kind, id, size), 0, 0); return c; }

function logoSVG() {
  // O logo é um carrinho de rolimã descendo: tábua com o nome e dois rolamentos de aço.
  const bearing = (x, y, r) => { let b = ''; for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; b += `<circle cx="${(Math.cos(a) * r * .66).toFixed(1)}" cy="${(Math.sin(a) * r * .66).toFixed(1)}" r="${(r * .17).toFixed(1)}" fill="#fff" stroke="${INK}" stroke-width="4"/>`; }
    return `<g transform="translate(${x} ${y})"><circle r="${r + 7}" fill="${INK}"/><circle r="${r}" fill="#b9c6d8"/><circle r="${r * .86}" fill="#6f7f98"/><g class="wh">${b}</g><circle r="${r * .43}" fill="#d9e2ee" stroke="${INK}" stroke-width="6"/><circle r="${r * .17}" fill="${INK}"/></g>`; };
  const word = (t, x, y, s, f, len) => `<text x="${x}" y="${y}" font-family="Lilita" font-size="${s}" textLength="${len}" lengthAdjust="spacingAndGlyphs" fill="${INK}" stroke="${INK}" stroke-width="40" stroke-linejoin="round" transform="translate(0 12)">${t}</text><text x="${x}" y="${y}" font-family="Lilita" font-size="${s}" textLength="${len}" lengthAdjust="spacingAndGlyphs" fill="${f}" stroke="${INK}" stroke-width="22" stroke-linejoin="round" paint-order="stroke">${t}</text>`;
  return `<svg viewBox="0 0 1000 476"><g class="cart"><g transform="translate(26 6) rotate(9)">
  <path d="M-8 318 L836 318 L872 350 L836 384 L-8 384 Z" fill="${INK}" stroke="${INK}" stroke-width="16" stroke-linejoin="round"/>
  <path d="M-8 318 L836 318 L872 350 L836 384 L-8 384 Z" fill="#e39a4a"/><path d="M-8 318 L836 318 L854 334 L-8 334 Z" fill="#ffc479"/>
  <path d="M40 358 h190 M300 362 h250 M610 356 h150" stroke="#b46d28" stroke-width="6" stroke-linecap="round"/>
  <g fill="${INK}"><circle cx="24" cy="346" r="7"/><circle cx="804" cy="350" r="7"/></g>
  ${word('LADEIRA', 26, 168, 196, '#ffcf26', 690)}${word('ABAIXO', 140, 312, 172, '#ff4b3e', 610)}
  <path d="M790 316 q-8 -84 52 -100" fill="none" stroke="${INK}" stroke-width="22" stroke-linecap="round"/><path d="M790 316 q-8 -84 52 -100" fill="none" stroke="#12b8b0" stroke-width="9" stroke-linecap="round"/>
  ${bearing(120, 396, 50)}${bearing(716, 396, 50)}</g></g></svg>`;
}
const R = (n, f) => { let s = ''; for (let i = 0; i < n; i++) s += f(i); return s; };
const THUMB = {
  orla: `<rect width="276" height="175" fill="#56cdf2"/><circle cx="222" cy="34" r="19" fill="#ffe066"/><path d="M0 78h276v60H0z" fill="#1494cf"/><path d="M0 92q20 -8 40 0t40 0 40 0 40 0 40 0 40 0 40 0" stroke="#fff" stroke-width="3" fill="none" opacity=".7"/><path d="M0 138V52Q46 18 104 62L160 138z" fill="#2c9e57"/>${R(9, i => `<rect x="${8 + (i % 4) * 27 + (i > 3 ? 10 : 0)}" y="${66 + Math.floor(i / 4) * 25}" width="23" height="21" fill="${['#ff5a4d', '#ffcf26', '#ff7fb8', '#fff4d9', '#19c2b8'][i % 5]}" stroke="#2a1243" stroke-width="2.5"/><rect x="${15 + (i % 4) * 27 + (i > 3 ? 10 : 0)}" y="${72 + Math.floor(i / 4) * 25}" width="8" height="8" fill="#2a1243"/>`)}<path d="M100 175Q150 112 276 118V175z" fill="#5b5470"/><path d="M150 160Q190 134 262 134" stroke="#fff" stroke-width="4" stroke-dasharray="14 10" fill="none"/>`,
  arraial: `<rect width="276" height="175" fill="#ff8d3a"/><rect width="276" height="60" fill="#e5447a"/><rect y="52" width="276" height="34" fill="#ff6a4d"/><circle cx="138" cy="104" r="34" fill="#ffe28c"/><path d="M0 110q70 -26 140 0t136 0v65H0z" fill="#7a3b1e"/><path d="M0 14Q70 44 138 18T276 14" stroke="#2a1243" stroke-width="3" fill="none"/>${R(10, i => { const x = 12 + i * 27, y = 24 + Math.sin(i * .7) * 7; return `<path d="M${x} ${y}h18v24l-9 -8 -9 8z" fill="${['#ffcf26', '#19c2b8', '#fff', '#ff4b3e', '#3ddc6b'][i % 5]}"/>`; })}<path d="M46 134l14 -34 6 14 10 -22 12 42z" fill="#ffcf26"/><path d="M54 134l9 -18 5 8 6 -12 7 22z" fill="#ff4b3e"/><path d="M40 136h54" stroke="#3b1a0c" stroke-width="7" stroke-linecap="round"/><g transform="translate(206 86)"><path d="M0 -36Q27 -30 25 -5L11 20H-11L-25 -5Q-27 -30 0 -36z" fill="#19c2b8" stroke="#2a1243" stroke-width="3"/><path d="M0 -36Q9 -20 6 20H-6Q-9 -20 0 -36z" fill="#ffcf26"/></g>`,
  mata: `<rect width="276" height="175" fill="#0c2c45"/><circle cx="60" cy="34" r="16" fill="#d6fff1"/>${R(7, i => `<path d="M${i * 44 - 6} 150V${54 + (i % 3) * 12}" stroke="#0a1b2c" stroke-width="13"/><path d="M${i * 44 - 40} ${70 + (i % 3) * 12}q34 -48 68 0q-34 -14 -68 0z" fill="${i % 2 ? '#0f6b57' : '#118a63'}"/>`)}<path d="M0 142q70 -18 138 0t138 0v33H0z" fill="#0a5148"/>${R(5, i => `<g transform="translate(${26 + i * 56} ${140 - (i % 2) * 14})"><path d="M-4 0h8v-16h-8z" fill="#d6fff1"/><path d="M-18 -14Q0 -44 18 -14z" fill="${['#ff4fb0', '#19e0d2', '#ffcf26'][i % 3]}"/></g>`)}${R(16, i => `<circle cx="${(i * 67) % 270}" cy="${20 + (i * 41) % 100}" r="${2 + i % 2}" fill="#c9ff6b"/>`)}`,
  marginal: `<rect width="276" height="175" fill="#1d1145"/>${R(8, i => `<rect x="${i * 36 - 4}" y="${26 + (i * 37) % 48}" width="32" height="130" fill="${i % 2 ? '#34206e' : '#281a58'}"/>${R(6, j => `<rect x="${i * 36 + 2 + (j % 2) * 12}" y="${88 + Math.floor(j / 2) * 13}" width="7" height="7" fill="${(i + j) % 3 ? '#ffcf26' : '#ff4fb0'}"/>`)}`)}<rect x="30" y="40" width="62" height="26" rx="5" fill="#1d1145" stroke="#19e0d2" stroke-width="4"/><path d="M42 53h38" stroke="#19e0d2" stroke-width="5"/><circle cx="196" cy="52" r="17" fill="none" stroke="#ff4fb0" stroke-width="5"/><path d="M0 122Q138 96 276 122V138Q138 112 0 138z" fill="#6c5a98"/><path d="M0 175V148Q138 122 276 148V175z" fill="#120a30"/><path d="M30 160q100 -20 216 -4" stroke="#b14dff" stroke-width="5" fill="none"/>${R(14, i => `<path d="M${(i * 53) % 276} ${(i * 31) % 120}l-6 18" stroke="#a9c8ff" stroke-width="2" opacity=".6"/>`)}`,
};
let LINES = '';
{ // raios de velocidade com centro livre
  for (let i = 0; i < 46; i++) { const a = i / 46 * Math.PI * 2 + Math.sin(i * 7) * .05, r = 300 + ((i * 97) % 110), w = .008 + ((i * 53) % 10) / 900, p = (q, d) => `${(500 + Math.cos(q) * d).toFixed(0)} ${(500 + Math.sin(q) * d).toFixed(0)}`; LINES += `M${p(a, r)}L${p(a - w, 760)}L${p(a + w, 760)}Z`; }
  LINES = `<svg viewBox="0 0 1000 1000" preserveAspectRatio="none"><path d="${LINES}" fill="#fff"/></svg>`;
}

export function createUI(root) {
  const H = {}, emit = (e, d) => (H[e] || []).forEach(f => f(d));
  const Lb = el('div', 'scr lobby'), Rc = el('div', 'scr race'), Rs = el('div', 'scr res');
  root.appendChild(Rc); root.appendChild(Lb); root.appendChild(Rs);
  let rem = 10, W = 1920, Hh = 1080, screen = null, focus = [], fi = 0;
  function resize() { W = window.innerWidth; Hh = window.innerHeight; rem = Math.min(W / 192, Hh / 108); document.documentElement.style.fontSize = rem + 'px'; if (R0) layoutRace(); }
  function show(s) { if (screen === s) return; screen = s; Lb.classList.toggle('on', s === 'lobby'); Rc.classList.toggle('on', s === 'race'); Rs.classList.toggle('on', s === 'results'); }

  /* foco por controle remoto */
  function setFocus(i) { if (!focus.length) return; if (focus[fi]) focus[fi].classList.remove('foc'); fi = i; focus[fi].classList.add('foc'); }
  function focusables(list, i) { focus.forEach(f => f.classList.remove('foc')); focus = list; fi = 0; setFocus(i); }
  function move(dx, dy) {
    const c = b => { const r = b.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }, a = c(focus[fi]); let best = 1e9, bi = -1;
    focus.forEach((f, i) => { if (i === fi) return; const b = c(f), x = b[0] - a[0], y = b[1] - a[1], al = x * dx + y * dy, of = Math.abs(x * dy) + Math.abs(y * dx); if (al > 4) { const s = al + of * 2; if (s < best) { best = s; bi = i; } } });
    if (bi >= 0) { setFocus(bi); emit('click'); }
  }
  const activate = b => { emit('click'); b._go(); };
  function clickable(b, go) { b._go = go; b.addEventListener('click', () => { const i = focus.indexOf(b); if (i >= 0) setFocus(i); activate(b); }); return b; }
  window.addEventListener('keydown', e => {
    if ((screen !== 'lobby' && screen !== 'results') || !focus.length) return;
    const k = e.key || '', c = e.keyCode;
    if (k === 'ArrowLeft' || c === 37) move(-1, 0); else if (k === 'ArrowRight' || c === 39) move(1, 0); else if (k === 'ArrowUp' || c === 38) move(0, -1); else if (k === 'ArrowDown' || c === 40) move(0, 1);
    else if ((k === 'Enter' || c === 13) && !e.repeat) activate(focus[fi]); else return;
    e.preventDefault();
  });

  /* ---------- lobby ---------- */
  let lb = null;
  function buildLobby() {
    Lb.innerHTML = ''; lb = { sig: {}, tr: {}, pc: [] };
    Lb.appendChild(el('div', 'logo', logoSVG()));
    const en = el('div', 'entry', '<h2>Aponte a câmera do celular</h2>'); lb.qr = el('div', 'qr'); lb.or = el('div', 'or', 'ou digite no celular'); lb.url = el('div', 'url'); lb.code = el('div', 'code');
    [lb.qr, lb.or, lb.url, lb.code].forEach(x => en.appendChild(x)); Lb.appendChild(en);
    const tk = el('div', 'trk'); TRACKS.forEach(t => { const c = clickable(el('div', 'tc', `<svg viewBox="0 0 276 175" preserveAspectRatio="xMidYMid slice">${THUMB[t.id] || ''}</svg><div class="nm">${esc(t.name)}</div>`), () => emit('track', t.id)); lb.tr[t.id] = c; tk.appendChild(c); }); Lb.appendChild(tk);
    const bt = el('div', 'btns'); lb.start = clickable(el('div', 'btn', 'Começar'), () => { if (!lb.start.classList.contains('off')) emit('start'); }); lb.solo = clickable(el('div', 'btn alt meio', 'Jogar só'), () => emit('solo')); lb.menu = clickable(el('div', 'btn alt meio', 'Outros jogos'), () => { location.href = '/'; }); bt.appendChild(lb.start); bt.appendChild(lb.solo); bt.appendChild(lb.menu); Lb.appendChild(bt);
    const ps = el('div', 'pls'); for (let i = 0; i < 8; i++) { const p = el('div', 'pc'); lb.pc.push(p); ps.appendChild(p); } Lb.appendChild(ps);
  }
  const once = (o, k, v, fn) => { if (o[k] !== v) { o[k] = v; fn(v); } };
  function lobby(st) {
    if (!lb) buildLobby(); const first = screen !== 'lobby' , s = lb.sig, had = lb.had; lb.had = (st.players || []).length; show('lobby'); R0 = null;
    once(s, 'qr', st.qr || '', v => { lb.qr.innerHTML = /^data:|^https?:/.test(v) ? `<img src="${v}">` : v; });
    once(s, 'url', (st.urls && st.urls[0]) || '', v => { lb.url.textContent = v.replace(/^https?:\/\//, '').replace(/[?#].*$/, '').replace(/\/$/, ''); lb.or.style.visibility = v ? '' : 'hidden'; });
    once(s, 'code', st.code || '', v => { lb.code.innerHTML = String(v).split('').map(c => `<b>${esc(c)}</b>`).join(''); });
    once(s, 'track', st.track, v => { for (const k in lb.tr) lb.tr[k].classList.toggle('sel', k === v); });
    const pl = st.players || [], rd = pl.filter(p => p.ready).length;
    once(s, 'btn', pl.length + '/' + rd, () => { lb.start.classList.toggle('off', !pl.length); lb.start.textContent = !pl.length ? 'Esperando jogadores' : 'Começar'; lb.start.style.fontSize = pl.length ? '' : '3.6rem'; });
    for (let i = 0; i < 8; i++) { const p = pl[i], box = lb.pc[i];
      once(s, 'id' + i, p ? 'p' + p.pid : i === pl.length ? 'next' : '', v => { box.className = 'pc'; if (p) { void box.offsetWidth; box.className = 'pc in'; } box.innerHTML = p ? '' : v === 'next' ? '<div class="e">Entre<br>agora</div>' : ''; s['b' + i] = null; });
      if (p) once(s, 'b' + i, [p.name, p.char, p.ready, p.color].join('|'), () => { box.innerHTML = `<div class="bg" style="background:${p.color || PCOLORS[i]}"></div>`; if (p.char) box.appendChild(cv('p', p.char, 256)); box.insertAdjacentHTML('beforeend', `<div class="n">${esc(p.name)}</div><div class="c">${p.char ? esc(charOf(p.char).name) : 'escolhendo…'}</div>${p.ready ? '<div class="ok">Pronto</div>' : ''}`); });
    }
    if (first) focusables(TRACKS.map(t => lb.tr[t.id]).concat([lb.start, lb.solo, lb.menu]), pl.length ? TRACKS.length : TRACKS.length + 1); else if (!had && pl.length && fi === TRACKS.length + 1) setFocus(TRACKS.length);
  }

  /* ---------- corrida ---------- */
  let R0 = null, V = {}, mm = null, ctn = null, rollT = 0;
  function race(d) {
    show('race'); focusables([], 0); Rc.innerHTML = ''; V = {}; R0 = d;
    d.views.forEach(v => {
      const r = el('div', 'v'), o = { v, el: r, s: {}, laps: d.laps }; const add = (k, c, h) => { o[k] = el('div', c, h); r.appendChild(o[k]); };
      add('dk', 'dk', '<b>Faltou luz!</b>'); add('sl', 'sl', LINES); if (d.views.length > 1) add('bd', 'bd');
      add('pl', 'pl'); if (d.views.length > 1) add('who', 'who', `<s style="background:${v.color}"></s><b>${esc(v.name)}</b>`);
      add('it', 'it'); o.ic = cv('i', null, 192); o.it.appendChild(o.ic); o.us = el('u', '', '<b></b>'); o.us.style.display = 'none'; o.it.appendChild(o.us);
      add('lp', 'lp', '<span>VOLTA</span><b></b>'); add('tm', 'tm'); add('dr', 'dr', LEVEL.map(c => `<p><q style="background:${c}"></q></p>`).join('')); add('wr', 'wr', '<b>Contramão</b>'); add('ts', 'ts'); add('fl', 'fl'); add('dn', 'dn');
      Rc.appendChild(r); V[v.pid] = o;
    });
    const box = el('div', 'mm'), c = document.createElement('canvas'); box.appendChild(c); Rc.appendChild(box); mm = { box, c };
    ctn = el('div', 'ct'); Rc.appendChild(ctn); layoutRace();
  }
  function layoutRace() {
    const vs = R0.views, n = vs.length;
    for (const k in V) { const o = V[k], v = o.v, st = o.el.style, w = v.w * W, h = v.h * Hh; st.left = v.x * 100 + '%'; st.top = v.y * 100 + '%'; st.width = v.w * 100 + '%'; st.height = v.h * 100 + '%';
      st.fontSize = Math.min(w / (n > 4 ? 72 : 138), h / (n > 4 ? 66 : 78), rem) + 'px'; // piso de legibilidade
      o.el.classList.toggle('r', n > 1 && v.x + v.w / 2 > .5 + 1e-3); o.tm.style.display = n > 4 ? 'none' : ''; }
    // minimapa: quadrante vazio, borda (1 ou empilhado) ou centro
    let sz = 25 * rem, x, y, free = null; const cols = Math.round(1 / vs[0].w), rows = Math.round(1 / vs[0].h);
    if (n > 1 && cols * rows > n) { for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) { const cx = (i + .5) / cols, cy = (j + .5) / rows; if (!vs.some(v => cx > v.x && cx < v.x + v.w && cy > v.y && cy < v.y + v.h)) free = [cx, cy]; } }
    if (free) { sz = Math.min(W / cols, Hh / rows) * .82; x = free[0] * W - sz / 2; y = free[1] * Hh - sz / 2; }
    else if (n === 1) { x = W - sz - 4 * rem; y = Hh - sz - 4 * rem; }
    else if (cols === 1) { sz = 23 * rem; x = W - sz - 3 * rem; y = Hh / 2 - sz / 2; }
    else if (rows === 1) { x = W / 2 - sz / 2; y = Hh - sz - 3 * rem; }
    else { sz = 19 * rem; x = W / 2 - sz / 2; y = Hh / 2 - sz / 2; }
    const s = mm.box.style; s.left = x + 'px'; s.top = y + 'px'; s.width = s.height = sz + 'px';
    const S = R0.track && R0.track.samples; if (!S) return; const px = mm.px = Math.round(sz); mm.c.width = mm.c.height = px;
    let a = 1e9, b = -1e9, c = 1e9, d = -1e9; for (const p of S) { a = Math.min(a, p.x); b = Math.max(b, p.x); c = Math.min(c, p.z); d = Math.max(d, p.z); }
    const k = px * .78 / Math.max(b - a, d - c); mm.f = (X, Z) => [px / 2 + (X - (a + b) / 2) * k, px / 2 + (Z - (c + d) / 2) * k];
    const bg = mm.bg = document.createElement('canvas'); bg.width = bg.height = px; const g = bg.getContext('2d');
    g.fillStyle = 'rgba(42,18,67,.6)'; const rr = px * .14; g.beginPath(); g.moveTo(rr, 0); g.arcTo(px, 0, px, px, rr); g.arcTo(px, px, 0, px, rr); g.arcTo(0, px, 0, 0, rr); g.arcTo(0, 0, px, 0, rr); g.fill();
    g.lineJoin = 'round'; const line = (lw, col) => { g.beginPath(); S.forEach((p, i) => { const q = mm.f(p.x, p.z); i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]); }); g.closePath(); g.lineWidth = lw; g.strokeStyle = col; g.stroke(); };
    line(px * .062, INK); line(px * .036, '#fff'); const p = S[0], q = mm.f(p.x, p.z); g.save(); g.translate(q[0], q[1]); g.rotate(-p.heading); g.fillStyle = '#ff4b3e'; g.fillRect(-px * .04, -px * .011, px * .08, px * .022); g.restore();
    mm.g = mm.c.getContext('2d'); mm.g.drawImage(bg, 0, 0); mm.t = 0;
  }
  function minimap(rs) {
    if (!mm || !mm.g) return; const now = performance.now(); if (now - mm.t < 80) return; mm.t = now;
    const g = mm.g, px = mm.px; g.clearRect(0, 0, px, px); g.drawImage(mm.bg, 0, 0);
    for (let k = 0; k < 2; k++) for (const r of rs) { if (!!r.human !== !!k) continue; const q = mm.f(r.x, r.z); g.beginPath(); g.arc(q[0], q[1], px * (k ? .045 : .027), 0, 7); g.fillStyle = r.color; g.fill(); g.lineWidth = px * (k ? .016 : .01); g.strokeStyle = k ? '#fff' : INK; g.stroke(); }
  }
  const icon = (o, id) => { const g = o.ic.getContext('2d'); g.clearRect(0, 0, 192, 192); if (id) g.drawImage(art('i', id, 192), 0, 0); };
  const IT = Object.keys(ITEMS);
  function hud(pid, h) {
    const o = V[pid]; if (!o) return; const s = o.s;
    once(s, 'place', h.place, v => { o.pl.innerHTML = v + '<i>º</i>'; o.pl.style.color = PLC[v - 1] || '#fff'; o.pl.className = 'pl'; void o.pl.offsetWidth; o.pl.className = 'pl pop'; });
    once(s, 'lap', Math.max(1, Math.min(h.lap || 1, h.laps || o.laps)), v => { o.lp.lastChild.innerHTML = v + '<em> / ' + (h.laps || o.laps) + '</em>'; });
    if (R0.views.length <= 4) once(s, 'time', h.time === undefined ? '' : fmt(Math.floor(h.time * (R0.views.length > 1 ? 1 : 10)) / (R0.views.length > 1 ? 1 : 10)).replace(R0.views.length > 1 ? /,\d$/ : /$^/, ''), v => { o.tm.textContent = v; });
    if (h.roll) { const now = performance.now(); once(s, 'item', '*', () => { o.it.className = 'it rl'; o.us.style.display = 'none'; }); if (!o.rt || now - o.rt > 110) { o.rt = now; icon(o, IT[rollT++ % IT.length]); } }
    else { once(s, 'item', h.item || '', v => { icon(o, v); o.it.className = 'it' + (v ? ' full' : ''); if (v) { void o.it.offsetWidth; o.it.className = 'it full pop'; } s.uses = -1; }); once(s, 'uses', h.item ? h.uses || 1 : 0, v => { o.us.style.display = v > 1 ? '' : 'none'; o.us.firstChild.textContent = v; }); }
    once(s, 'level', h.level || 0, v => { o.dr.className = 'dr' + (v ? ' on' : ''); for (let i = 0; i < 3; i++) o.dr.children[i].className = i < v ? 'f' : ''; });
    once(s, 'wrong', !!h.wrong && !h.done, v => { o.wr.className = 'wr' + (v ? ' on' : ''); });
    once(s, 'boost', Math.round(Math.min(1, h.boost || 0) * 4) / 4 || (h.speedN > 1.12 ? .25 : 0), v => { o.sl.style.opacity = v * .6; o.sl.className = 'sl' + (v ? ' on' : ''); });
    once(s, 'dark', !!h.dark, v => { o.dk.style.opacity = v ? 1 : 0; });
    once(s, 'done', !!h.done, v => { o.dn.innerHTML = v ? '<b>Chegou!</b>' : ''; });
  }
  function count(n) { if (!ctn) return; ctn.innerHTML = n === null || n === undefined ? '' : n > 0 ? `<div class="sg"><b>${n}</b></div>` : '<div class="go">Desce!</div>'; }
  function toast(pid, text, kind) { const o = V[pid]; if (!o) return; clearTimeout(o.tt); o.ts.className = 'ts ' + (kind || ''); o.ts.innerHTML = `<b>${esc(text)}</b>`; o.tt = setTimeout(() => { o.ts.innerHTML = ''; }, 1750); }
  function final(pid) { const o = V[pid]; if (!o) return; o.fl.innerHTML = '<b>Última volta!</b>'; setTimeout(() => { o.fl.innerHTML = ''; }, 2450); }

  /* ---------- resultado ---------- */
  function results(d) {
    show('results'); R0 = null; Rs.innerHTML = ''; const L = d.list.slice().sort((a, b) => a.place - b.place), tid = d.track && (d.track.id || d.track), tr = TRACKS.find(t => t.id === tid);
    Rs.appendChild(el('h1', '', L[0] ? esc(L[0].name) + ' venceu!' : 'Resultado')); if (tr) Rs.appendChild(el('h3', '', esc(tr.name)));
    const pod = el('div', 'pod'), H3 = [34, 24, 17], X = [31.5, 1, 62], de = [.9, .5, .15];
    L.slice(0, 3).forEach((r, i) => { const p = el('div', 'pd'); p.style.left = X[i] + 'rem'; p.style.animationDelay = de[i] + 's'; p.appendChild(cv('p', r.char, 384)); p.appendChild(el('div', 'bx', `<b>${i + 1}º</b><span>${esc(r.name)}</span>`)); p.lastChild.style.cssText = `height:${H3[i]}rem;background:${PLC[i]}`; pod.appendChild(p); }); Rs.appendChild(pod);
    const tb = el('div', 'tb'); L.forEach((r, i) => { const w = el('div', 'rw' + (r.human ? ' h' : ''), `<div class="p">${r.place}º</div>`); w.style.animationDelay = .25 + i * .07 + 's'; w.appendChild(cv('p', r.char, 128)); w.insertAdjacentHTML('beforeend', `<div class="st" style="background:${r.human ? r.color || PCOLORS[0] : 'transparent'}"></div><div class="nn">${esc(r.name)}</div><div class="ti">${fmt(r.time)}</div><div class="pt">${r.points === undefined ? '' : r.points + (r.points === 1 ? ' pt' : ' pts')}</div>`); tb.appendChild(w); }); Rs.appendChild(tb);
    const rb = el('div', 'rb'), a = clickable(el('div', 'btn', 'Correr de novo'), () => emit('again')), b = clickable(el('div', 'btn alt', 'Trocar pista'), () => emit('lobby')); b.style.cssText = 'font-size:3.4rem;line-height:7rem'; rb.appendChild(a); rb.appendChild(b); Rs.appendChild(rb); focusables([a, b], 0);
  }
  window.addEventListener('resize', resize); resize();
  return { lobby, race, hud, minimap, count, toast, final, results, hideAll() { show(null); focusables([], 0); }, on(e, f) { (H[e] = H[e] || []).push(f); } };
}
