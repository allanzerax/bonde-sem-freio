// Celular: entrar, escolher personagem e virar controle (direcional + bater, agarrar e pular; os nomes mudam quando a pessoa vira gigante).
import { createLink, read, write } from '../../ladeira-abaixo/src/phone/link.js';
import { CHARS, retrato } from '../../ladeira-abaixo/src/shared/constants.js';
const app = document.getElementById('app'); app.innerHTML = '<div class="net"></div><div id="pg"></div>'; const [aviso, pg] = app.children, TIT = '<h1><b>Gigante!</b></h1>';
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]), $ = q => pg.querySelector(q);
let sala = ((location.pathname.match(/\/j\/([A-Za-z]{4})/) || [])[1] || read('gi_sala') || '').toUpperCase(), nome = read('la_nome') || '', pid = null, st = null, tela = '', sig = '', online = true, tv = true, luz = null; const c = { k: 'c', n: 0, x: 0, y: 0, a: 0, s: 0, p: 0 };
const link = createLink({
  joined(m) { pid = m.pid; sala = m.room; nome = m.name; write('la_nome', nome); write('gi_sala', sala); sig = ''; if (!st) pg.innerHTML = `<div class="pg">${TIT}</div>`; },
  err(m) { st = null; pid = null; tela = ''; write('gi_sala', ''); entrar(m.msg); }, online(v) { online = v; rede(); }, tv(v) { tv = v; rede(); },
  msg(d) { if (d.k === 'state') { st = d; desenha(); } else if (d.k === 'fx') fx(d); },
});
const rede = () => { aviso.textContent = pid === null ? '' : !online ? 'Sem conexão. Tentando de novo…' : !tv ? 'Esperando o computador voltar…' : ''; };
async function acorda() { if (luz || document.hidden || !navigator.wakeLock) return; try { luz = await navigator.wakeLock.request('screen'); luz.addEventListener('release', () => { luz = null; }); } catch (e) { /* sem suporte */ } }
document.addEventListener('visibilitychange', () => { acorda(); solta(); }); document.addEventListener('touchend', acorda);
function entrar(msg = '') {
  tela = 'entrar'; rede(); pg.innerHTML = `<form class="pg">${TIT}<label>Seu nome</label><input id="nm" maxlength="12" autocomplete="off" value="${esc(nome)}"><label>Código que aparece na tela</label><input id="cd" class="cod" maxlength="4" autocomplete="off" autocapitalize="characters" value="${esc(sala)}"><button class="big">Entrar</button><p class="msg">${esc(msg)}</p></form>`;
  $('form').addEventListener('submit', e => { e.preventDefault(); const a = $('#nm').value.trim(), k = $('#cd').value.trim().toUpperCase(); if (!a) return void ($('.msg').textContent = 'Escreva seu nome.'); if (!/^[A-Z]{4}$/.test(k)) return void ($('.msg').textContent = 'O código tem 4 letras.'); document.activeElement.blur(); nome = a; $('.msg').textContent = 'Entrando…'; link.join(k, a); });
}
function desenha() {
  if (!st) return; const eu = st.you || {}; if (st.fase === 'jogo' && eu.joga) return controle(eu); const s = JSON.stringify(st); if (s === sig && tela === 'sala') return; sig = s; tela = 'sala'; solta();
  const x = CHARS.find(q => q.id === eu.char) || CHARS[0], usados = {}; (st.gente || []).forEach(p => { if (p.pid !== pid) usados[p.char] = 1; }); const y = window.scrollY;
  pg.innerHTML = `<div class="pg"><div class="eu"><img src="${retrato(x.id)}" alt=""><div><h2>${esc(x.name)}</h2><div>${st.fase === 'jogo' ? 'Partida rolando. Você entra na próxima.' : esc(x.desc)}</div></div></div>
    <div class="gr">${CHARS.map(q => `<button data-c="${q.id}" class="${q.id === x.id ? 'on' : ''}" ${usados[q.id] ? 'disabled' : ''}><img src="${retrato(q.id, 1)}" alt="${esc(q.name)}"></button>`).join('')}</div>
    ${st.fase === 'jogo' ? '' : '<button class="big ok" id="vai">Começar o jogo</button>'}<div class="dica"><b>Toda rodada alguém vira gigante.</b> Se for você, jogue todo mundo do prédio. Gire o direcional rápido para rodopiar com os braços; depois você fica tonto e o controle inverte. Se não for, batam juntos: cada pancada empurra o gigante para a beirada. Cada um tem duas vidas. Caindo? Segure o agarrar para se pendurar e aperte pular para subir.</div><button class="lnk" id="sair">Sair da sala</button></div>`;
  pg.querySelectorAll('[data-c]').forEach(b => b.addEventListener('click', () => link.send({ k: 'char', id: b.dataset.c }))); const on = (q, f) => { const e = $(q); if (e) e.addEventListener('click', f); }; on('#vai', () => link.send({ k: 'comecar' })); on('#sair', () => { link.leave(); st = null; pid = null; write('gi_sala', ''); entrar(); }); window.scrollTo(0, y);
}
// ---------- controle ----------
let foi_ = 0; const manda = () => { if (tela !== 'joga') return; foi_ = performance.now(); c.n++; link.input(c); }, ja = () => { if (performance.now() - foi_ > 12) manda(); }; // o dedo mexeu: vai na hora
  const solta = () => { c.x = c.y = c.a = 0; };
// Android: esconde a barra do navegador e trava o giro. O iPhone não permite isso a uma página.
let tentou = false; function cheia() { const d = document.documentElement; if (tentou || document.fullscreenElement || !d.requestFullscreen) return; tentou = true; Promise.resolve(d.requestFullscreen({ navigationUI: 'hide' })).then(() => screen.orientation && screen.orientation.lock && screen.orientation.lock('portrait')).catch(() => {}); }
document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement) tentou = false; });
function controle(eu) {
  if (tela !== 'joga') {
    tela = 'joga'; acorda(); window.scrollTo(0, 0); solta(); pg.innerHTML = `<div class="ct" style="--c:${eu.cor}"><div class="cx"><b>${esc(nome)}</b><span class="pt"></span></div><div class="an"><i></i><u></u></div><div class="bt b-s" data-b="s"></div><div class="bt b-a" data-b="a"></div><div class="bt b-p" data-b="p"></div><div class="ms"></div></div>`;
    // o controle é sempre deitado: com o celular em pé, a tela inteira é desenhada girada e o dedo é convertido
    const ct = $('.ct'), an = $('.an'), pino = $('.an u'), aro = $('.an i'); let dedo = null, ox = 0, oy = 0, pe = false, R = 58, alt = 390; const loc = e => pe ? [e.clientY, innerWidth - e.clientX] : [e.clientX, e.clientY], poe = (x, y) => { aro.style.transform = `translate(${ox}px,${oy}px)`; pino.style.transform = `translate(${ox + x}px,${oy + y}px)`; };
    const neutro = () => { dedo = null; c.x = c.y = 0; an.classList.remove('on'); ox = an.offsetWidth * .46; oy = alt * .6; poe(0, 0); manda(); };
    const medidas = () => { if (tela !== 'joga' || !ct.isConnected) return; const era = pe; pe = innerHeight > innerWidth; alt = pe ? innerWidth : innerHeight; const u = Math.max(.6, Math.min(1.15, alt / 390)); R = 58 * u; ct.classList.toggle('pe', pe); ct.style.width = (pe ? innerHeight : innerWidth) + 'px'; ct.style.height = alt + 'px'; ct.style.setProperty('--u', u + 'px'); ct.style.setProperty('--w', innerWidth + 'px'); if (dedo === null || era !== pe) neutro(); }; medidas(); // a barra do navegador sumiu: o dedo continua valendo
    addEventListener('resize', medidas);
    an.addEventListener('pointerdown', e => { e.preventDefault(); dedo = e.pointerId; try { an.setPointerCapture(dedo); } catch (x) { /* ok */ } [ox, oy] = loc(e); an.classList.add('on'); poe(0, 0); });
    an.addEventListener('pointermove', e => { if (e.pointerId !== dedo) return; const l = loc(e); let x = l[0] - ox, y = l[1] - oy; const d = Math.hypot(x, y) || 1; if (d > R) { ox += x * (1 - R / d); oy += y * (1 - R / d); x *= R / d; y *= R / d; } const f = Math.min(1, d / R), z = f < .12 ? 0 : Math.min(1, .25 + (f - .12) / .5); c.x = +(x / Math.min(d, R) * z).toFixed(2); c.y = +(y / Math.min(d, R) * z).toFixed(2); poe(x, y); ja(); }); for (const t of ['pointerup', 'pointercancel', 'lostpointercapture']) an.addEventListener(t, e => { if (e.pointerId === dedo) neutro(); });
    ct.addEventListener('pointerup', cheia);
    pg.querySelectorAll('.bt').forEach(b => { const k = b.dataset.b, on = new Set(); b.addEventListener('pointerdown', e => { e.preventDefault(); try { b.setPointerCapture(e.pointerId); } catch (x) { /* ok */ } on.add(e.pointerId); b.classList.add('on'); if (k === 'a') { c.a = 1; c.g = (c.g | 0) + 1; } else c[k]++; if (navigator.vibrate) navigator.vibrate(8); manda(); }); for (const t of ['pointerup', 'pointercancel', 'lostpointercapture']) b.addEventListener(t, e => { on.delete(e.pointerId); if (on.size) return; b.classList.remove('on'); if (k === 'a' && c.a) { c.a = 0; manda(); } }); });
    for (const t of ['touchstart', 'touchmove']) $('.ct').addEventListener(t, e => { if (e.cancelable) e.preventDefault(); }, { passive: false });
  }
  const L = { gigante: ['Tapão', 'Agarrar<small>toque: pega e joga</small>', 'Pisão'], pequeno: ['Soco', 'Agarrar<small>segure</small>', 'Pular'], preso: ['Soltar!<small>aperte rápido</small>', '', 'Soltar!'], fora: ['Galinha!<small>no gigante</small>', '', ''] }[eu.papel] || ['', '', ''], ct = $('.ct'); ct.classList.toggle('zz', eu.giro === 2); if (ct.dataset.p !== eu.papel) { ct.dataset.p = eu.papel; ['s', 'a', 'p'].forEach((k, i) => { const b = $('.b-' + k); b.innerHTML = L[i]; b.classList.toggle('some', !L[i]); }); }
  // recarga: o botão enche de novo, para a pessoa saber quando dá
  for (const k of ['p', 'a']) { const b = $('.b-' + k), r = eu.rec ? eu.rec[k] : 0, fim = Date.now() + r * 1000; if (r > .15) { if (Math.abs(fim - (b._fim || 0)) > 250) { b._fim = fim; b.classList.remove('re'); void b.offsetWidth; b.style.setProperty('--r', r + 's'); b.classList.add('re'); } } else { b._fim = 0; b.classList.remove('re'); } }
  $('.pt').textContent = (eu.papel === 'gigante' ? ['Rodopio carregando', 'Girando', 'Tonto', 'Rodopio pronto'][eu.giro] + '  ' : '♥'.repeat(eu.vidas) + '♡'.repeat(Math.max(0, 2 - eu.vidas)) + '  ') + eu.pts + (eu.pts === 1 ? ' ponto' : ' pontos'); const m = $('.ms'); m.textContent = st.msg || '';
}
setInterval(manda, 33);
function fx(d) { if (tela !== 'joga') return; const e = $('.ct'), m = { apanhou: 30, ko: [120, 40, 160], bateu: 14, venceu: [60, 50, 60, 50, 200], pegaram: 60 }[d.t]; if (navigator.vibrate && m) try { navigator.vibrate(m); } catch (x) { /* iPhone não vibra */ } if (d.t === 'apanhou' || d.t === 'ko') { e.classList.add('dor'); clearTimeout(fx.t); fx.t = setTimeout(() => e.classList.remove('dor'), d.t === 'ko' ? 700 : 130); } }
document.addEventListener('gesturestart', e => e.preventDefault()); document.addEventListener('contextmenu', e => e.preventDefault());
entrar(); if (nome && sala && read('gi_sala') === sala) link.join(sala, nome);
window.__cel = { c, get estado() { return { tela, pid, direto: link.direct }; } };
