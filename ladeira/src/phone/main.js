import { CHARS, TRACKS, PCOLORS } from '../shared/constants.js';
import { drawPortrait } from '../shared/portraits.js';
import { createLink, read, write } from './link.js';
import { createControls, tiltWhy } from './controls.js';

const app = document.getElementById('app');
app.innerHTML = `<div id="pg"></div><div id="ct"></div><div class="net hide"></div>`;
const pg = app.children[0], netEl = app.children[2];
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const color = c => /^#[0-9a-f]{3,8}$/i.test(c) ? c : '#ff5a4e';
let screen_ = '', st = null, pid = null, sig = '', online = true, tvOn = true, note = '';
const urlCode = ((location.pathname.match(/^\/ladeira\/j\/([A-Za-z]{4})/) || [])[1] || '').toUpperCase();
let room = urlCode, name = read('la_nome') || '', tiltMsg = '';

/* ---------- aparelho ---------- */
let lock = null;
const awake = async () => { try { if (navigator.wakeLock && !document.hidden && (!lock || lock.released)) lock = await navigator.wakeLock.request('screen'); } catch (e) {} };
document.addEventListener('visibilitychange', () => { if (st) awake(); });
function full() {
  awake();
  const el = document.documentElement, f = el.requestFullscreen || el.webkitRequestFullscreen;
  if (!f || document.fullscreenElement || document.webkitFullscreenElement || !matchMedia('(pointer:coarse)').matches) return;
  try { const p = f.call(el, { navigationUI: 'hide' }); if (p && p.then) p.then(orient, () => {}); } catch (e) {}
}
function orient() { // deita a tela só na corrida (Android em tela cheia); no iPhone o palco gira por CSS
  const o = window.screen.orientation; if (!o || !o.lock) return;
  try { if (screen_ === 'race') o.lock('landscape').catch(() => {}); else o.unlock(); } catch (e) {}
}
document.addEventListener('gesturestart', e => e.preventDefault());

/* ---------- ligação ---------- */
const link = createLink({
  joined(m) { pid = m.pid; room = m.room; name = m.name; write('la_nome', name); write('la_sala', room); if (!st) { screen_ = 'wait'; page('Entrando na garagem…'); } },
  err(m) { st = null; pid = null; write('la_sala', ''); ctl.show(false); if (m.code === 'sala' || m.code === 'fim') { if (room !== urlCode) room = ''; } entry(m.msg); },
  online(v) { online = v; status(); }, tv(v) { tvOn = v; status(); },
  msg(d) {
    if (d.k === 'state') { st = d; render(); }
    else if (d.k === 'hud') { if (screen_ === 'race') ctl.hud(d); }
    else if (d.k === 'fx') { if (screen_ === 'race') ctl.fx(d.type); }
  },
});
const ctl = createControls(app.children[1], link);
function status() { const t = !online ? 'Sem conexão. Tentando de novo…' : !tvOn ? 'Esperando a TV voltar…' : ''; netEl.textContent = t; netEl.classList.toggle('hide', !t || screen_ === 'entry'); }
const wrap = (cls, html) => { pg.innerHTML = `<div class="page ${cls}"><div class="awn"></div><div class="in">${html}</div></div>`; };
const LOGO = '<h1 class="logo">Ladeira <b>Abaixo</b></h1>';
const page = t => wrap('join', `${LOGO}<h2 style="text-align:center;font-size:26px">${esc(t)}</h2>`);
const on = (s, fn) => { const e = pg.querySelector(s); if (e) e.addEventListener('click', fn); };
function paintAll() { const k = Math.min(3, window.devicePixelRatio || 1); pg.querySelectorAll('canvas[data-c]').forEach(c => { const s = Math.round(+c.dataset.s * k); c.width = c.height = s; drawPortrait(c.getContext('2d'), c.dataset.c, s); }); }

/* ---------- entrar ---------- */
function entry(msg = '') {
  screen_ = 'entry'; sig = ''; status(); document.body.style.overflow = '';
  wrap('join', `${LOGO}<form><label class="lab" for="nm">Seu nome</label><input class="inp" id="nm" maxlength="12" autocomplete="off" autocapitalize="words" enterkeyhint="go" value="${esc(name)}" placeholder="Como te chamam?">
    <label class="lab" for="cd">Código que aparece na TV</label><input class="inp code" id="cd" maxlength="4" autocomplete="off" autocapitalize="characters" autocorrect="off" spellcheck="false" value="${esc(room)}">
    <button class="big">Entrar</button><p class="msg" role="status">${esc(msg)}</p></form>`);
  const f = pg.querySelector('form'), say = t => { pg.querySelector('.msg').textContent = t; };
  f.addEventListener('submit', e => {
    e.preventDefault();
    const nm = f.querySelector('#nm').value.trim(), cd = f.querySelector('#cd').value.trim().toUpperCase();
    if (!nm) { say('Escreva seu nome.'); return f.querySelector('#nm').focus(); }
    if (!/^[A-Z]{4}$/.test(cd)) { say('O código tem 4 letras.'); return f.querySelector('#cd').focus(); }
    if (document.activeElement) document.activeElement.blur();
    name = nm; room = cd; full(); say('Entrando…'); link.join(cd, nm);
  });
}

/* ---------- telas vindas da TV ---------- */
function render() {
  const you = st.you || {}, pc = color(you.color || PCOLORS[pid - 1] || PCOLORS[0]);
  awake();
  const next = st.phase === 'race' && you.spectator ? 'spec' : st.phase, changed = next !== screen_; screen_ = next;
  if (changed) { sig = ''; orient(); window.scrollTo(0, 0); }
  status();
  const racing = next === 'race';
  if (racing) pg.innerHTML = '';
  document.body.style.overflow = racing ? 'hidden' : '';
  document.querySelector('meta[name=theme-color]').content = racing ? '#2b1b3d' : '#ffcf33';
  ctl.show(racing, pc, you.char);
  if (racing) return;
  const s = JSON.stringify([st, tiltMsg, ctl.tilt]); if (s === sig) return; sig = s;
  const y = window.scrollY;
  if (next === 'lobby') lobby(you, pc); else if (next === 'results') results(you, pc); else if (next === 'spec') page('Corrida em andamento. Você entra na próxima!'); else page('Já vai começar…');
  paintAll(); if (!changed) window.scrollTo(0, y);
}
const leaveBtn = '<button class="lnk" id="sair">Sair da sala</button>';
const bindLeave = () => on('#sair', () => { link.leave(); st = null; pid = null; write('la_sala', ''); entry(); });

function lobby(you, pc) {
  const c = CHARS.find(x => x.id === you.char) || CHARS[0], tr = TRACKS.find(t => t.id === st.track) || TRACKS[0];
  const ps = st.players || [], ok = ps.filter(p => p.ready).length, taken = {}; ps.forEach(p => { if (p.pid !== you.pid && p.char) taken[p.char] = p.name; });
  const bar = (l, v) => `<span>${l}</span><i style="--v:${+v}"></i>`;
  wrap('lob', `<div><div class="hero" style="--pc:${pc}"><canvas data-c="${c.id}" data-s="122"></canvas><div><h2>${esc(c.name)}</h2><p>${esc(c.desc)}</p>
    <div class="st">${bar('Velocidade', c.stats.vel)}${bar('Arrancada', c.stats.ace)}${bar('Curva', c.stats.cur)}${bar('Peso', c.stats.peso)}</div></div></div>
    <div class="chars" style="--pc:${pc}">${CHARS.map(x => `<button data-ch="${x.id}" aria-label="${esc(x.name)}" class="${x.id === c.id ? 'sel' : taken[x.id] ? 'tk' : ''}"><canvas data-c="${x.id}" data-s="76"></canvas>${taken[x.id] ? `<em>${esc(taken[x.id])}</em>` : ''}</button>`).join('')}</div></div>
    <div>${you.leader ? `<h2 class="sec">Escolha a pista</h2><div class="trk">${TRACKS.map(t => `<button data-tr="${t.id}" style="--tc:${t.color}" class="${t.id === tr.id ? 'sel' : ''}">${esc(t.name)}</button>`).join('')}</div>` : `<p class="now" style="--tc:${tr.color}">Pista: ${esc(tr.name)}</p>`}
    <h2 class="sec">Como você quer virar</h2><div class="seg"><button id="tq" class="${ctl.tilt ? '' : 'sel'}">Toque</button><button id="ti" class="${ctl.tilt ? 'sel' : ''}">Inclinar</button></div>
    <p class="hint" role="status">${esc(tiltMsg || (ctl.tilt ? 'Segure deitado e gire como um volante.' : 'Deslize o polegar esquerdo.'))}</p>
    <div class="acts"><button class="big ${you.ready ? 'on' : ''}" id="pr">${you.ready ? 'Pronto!' : 'Estou pronto'}${you.ready ? '<small>Toque para mudar de ideia</small>' : ''}</button>
    ${you.leader ? `<button class="big go" id="go">Largar!<small>${ok} de ${ps.length} ${ps.length === 1 ? 'pessoa pronta' : 'prontos'}</small></button>` : ''}</div>${leaveBtn}</div>`);
  pg.querySelectorAll('[data-ch]').forEach(b => b.addEventListener('click', () => { link.send({ k: 'char', id: b.dataset.ch }); st.you.char = b.dataset.ch; render(); }));
  pg.querySelectorAll('[data-tr]').forEach(b => b.addEventListener('click', () => { link.send({ k: 'track', id: b.dataset.tr }); st.track = b.dataset.tr; render(); }));
  on('#pr', () => { full(); const v = !you.ready; link.send({ k: 'ready', v }); st.you.ready = v; const me = ps.find(p => p.pid === you.pid); if (me) me.ready = v; render(); });
  on('#go', () => { full(); link.send({ k: 'start' }); });
  on('#tq', () => { tiltMsg = ''; ctl.setTilt(false).then(render); });
  on('#ti', () => { tiltMsg = tiltWhy(); if (tiltMsg) return render(); ctl.setTilt(true).then(w => { tiltMsg = w; if (st) render(); }); });
  bindLeave();
}
const time = t => { if (typeof t !== 'number' || !isFinite(t) || t <= 0) return ''; const c = Math.round(t * 100); return `${Math.floor(c / 6000)}:${('0' + (c % 6000 / 100).toFixed(2)).slice(-5)}`; }; // segundos
function results(you, pc) {
  const list = st.results || [], me = list.find(r => r.pid === you.pid && r.pid != null), pl = me && me.place;
  const line = !pl ? 'Fim da corrida' : pl === 1 ? 'Ladeira conquistada!' : pl <= 3 ? 'Subiu no pódio!' : pl <= 6 ? 'Dá para buscar na próxima.' : 'O freio era opcional.';
  const lead = (st.players || []).find(p => p.leader);
  wrap('', `<div class="fin">${pl ? `<div class="p f">${+pl}º</div>` : ''}<h2>${line}</h2></div>
    <ol class="res" style="--pc:${pc}">${list.map(r => `<li class="${r === me ? 'me' : ''}"><span class="f">${+r.place}</span><canvas data-c="${esc(r.char)}" data-s="38"></canvas><span>${esc(r.name)}</span><span class="t">${time(r.time)}</span></li>`).join('')}</ol>
    <div class="acts">${you.leader ? '<button class="big on" id="ag">De novo!</button><button class="big go" id="lb">Trocar pista ou piloto</button>' : `<h2 style="text-align:center;font-size:22px">${lead ? esc(lead.name) + ' escolhe a próxima corrida.' : 'Quem lidera a sala escolhe a próxima corrida.'}</h2>`}</div>${leaveBtn}`);
  on('#ag', () => { full(); link.send({ k: 'again' }); }); on('#lb', () => link.send({ k: 'lobby' })); bindLeave();
}
window.addEventListener('resize', () => { if (screen_ === 'race') orient(); });

// recarregou no meio do jogo? volta direto para a mesma vaga
if (name && read('la_sala') && (!urlCode || read('la_sala') === urlCode)) { room = read('la_sala'); screen_ = 'wait'; page('Voltando para a sala…'); link.join(room, name); }
else entry();
window.__la = { link, ctl };
