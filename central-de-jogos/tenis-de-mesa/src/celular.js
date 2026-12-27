// Celular: entrar, escolher personagem e virar raquete.
import { createLink, read, write } from '../../ladeira-abaixo/src/phone/link.js';
import { CHARS, retrato } from '../../ladeira-abaixo/src/shared/constants.js';
import { criaMovimento, pedeMovimento, semMovimento } from './movimento.js';
const app = document.getElementById('app'); app.innerHTML = '<div class="net"></div><div id="pg"></div>'; const [aviso, pg] = app.children;
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]), $ = q => pg.querySelector(q);
let sala = ((location.pathname.match(/\/j\/([A-Za-z]{4})/) || [])[1] || read('me_sala') || '').toUpperCase(), nome = read('la_nome') || '', pid = null, st = null, tela = '', sig = '', online = true, tv = true, mexe = false, msgMov = '', n = 0, canhoto = read('me_canhoto') === '1', jogo = null, volta = 40, luz = null, poses = 0;
const link = createLink({
  joined(m) { pid = m.pid; sala = m.room; nome = m.name; write('la_nome', nome); write('me_sala', sala); sig = ''; if (!st) pg.innerHTML = '<div class="pg"><h1>Tênis de <b>mesa</b></h1></div>'; if (canhoto) link.send({ k: 'canhoto', v: 1 }); },
  err(m) { st = null; pid = null; tela = ''; write('me_sala', ''); entrar(m.msg); }, online(v) { online = v; rede(); }, tv(v) { tv = v; rede(); },
  msg(d) { if (d.k === 'state') { st = d; desenha(); } else if (d.k === 'hud') hud(d); else if (d.k === 'fx') { if (d.t === 'eco') volta += (Math.min(600, performance.now() - d.e) - volta) * .3; else fx(d); } },
});
const rede = () => { aviso.textContent = pid === null ? '' : !online ? 'Sem conexão. Tentando de novo…' : !tv ? 'Esperando o computador voltar…' : ''; };
async function acorda() { if (luz || document.hidden || !navigator.wakeLock) return; try { luz = await navigator.wakeLock.request('screen'); luz.addEventListener('release', () => { luz = null; }); } catch (e) { /* sem suporte */ } }
document.addEventListener('visibilitychange', acorda); document.addEventListener('touchend', acorda);
setInterval(() => { if (pid !== null) link.input({ k: 'ping', t: performance.now() }); }, 1500);
function entrar(msg = '') {
  tela = 'entrar'; rede(); pg.innerHTML = `<form class="pg"><h1>Tênis de <b>mesa</b></h1><label>Seu nome</label><input id="nm" maxlength="12" autocomplete="off" value="${esc(nome)}"><label>Código que aparece na tela</label><input id="cd" class="cod" maxlength="4" autocomplete="off" autocapitalize="characters" value="${esc(sala)}"><button class="big">Entrar</button><p class="msg">${esc(msg)}</p></form>`;
  $('form').addEventListener('submit', e => { e.preventDefault(); const a = $('#nm').value.trim(), c = $('#cd').value.trim().toUpperCase(); if (!a) return void ($('.msg').textContent = 'Escreva seu nome.'); if (!/^[A-Z]{4}$/.test(c)) return void ($('.msg').textContent = 'O código tem 4 letras.'); document.activeElement.blur(); nome = a; $('.msg').textContent = 'Entrando…'; link.join(c, a); });
}
// ---------- golpes ----------
function golpe(g) { // vai pelo canal rápido, repetido para não se perder; o computador ignora as cópias
  const d = { k: 'golpe', n: ++n, p: +g.p.toFixed(2), lado: g.lado, sobe: +g.sobe.toFixed(2), antes: Math.round(volta / 2 + (g.idade || 0)) }; if (tela !== 'joga') return; link.input(d); setTimeout(() => link.input(d), 12); setTimeout(() => link.input(d), 30); }
const mov = criaMovimento(golpe, q => { if (tela === 'joga' && (link.direct || ++poses % 3 === 0)) link.input({ k: 'pose', q: q.map(v => +v.toFixed(2)) }); });
async function ligaMov() { msgMov = await pedeMovimento(); if (!msgMov) { mov.liga(); mexe = true; } sig = ''; desenha(); }
// ---------- telas ----------
function desenha() {
  if (!st) return; const eu = st.you || {}; if (st.fase === 'jogo' && eu.lado !== undefined && eu.lado !== null) return raquete(eu); jogo = null; const s = JSON.stringify([st, msgMov, mexe, canhoto]); if (s === sig && tela !== 'joga') return; sig = s; tela = 'sala';
  const c = CHARS.find(x => x.id === eu.char) || CHARS[0], usados = {}; (st.gente || []).forEach(p => { if (p.pid !== pid) usados[p.char] = 1; }); const y = window.scrollY;
  pg.innerHTML = `<div class="pg"><div class="eu"><img src="${retrato(c.id)}" alt=""><div><h2>${esc(c.name)}</h2><div>${st.fase === 'jogo' ? 'Partida rolando. ' + (eu.fila === 1 ? 'Você é o próximo!' : eu.fila + 'º da fila') : esc(c.desc)}</div></div></div>
    <div class="gr">${CHARS.map(x => `<button data-c="${x.id}" class="${x.id === c.id ? 'on' : ''}" ${usados[x.id] ? 'disabled' : ''}><img src="${retrato(x.id, 1)}" alt="${esc(x.name)}"></button>`).join('')}</div>
    ${mexe ? '' : `<button class="big go" id="mv">Ligar a raquete</button>`}<button class="big" id="cn">${canhoto ? 'Mão esquerda' : 'Mão direita'}</button>
    ${st.fase === 'jogo' ? '' : `<button class="big ok" id="vai" ${mexe || msgMov ? '' : 'disabled'}>${(st.gente || []).length > 1 ? 'Começar a partida' : 'Jogar contra o computador'}</button>`}<p class="msg">${esc(msgMov)}</p>
    <div class="dica"><b>Segure firme e balance curto.</b> O que vale é o momento da batida, não a força. Dê um passo para longe da TV e das pessoas.</div><button class="lnk" id="sair">Sair da sala</button></div>`;
  pg.querySelectorAll('[data-c]').forEach(b => b.addEventListener('click', () => link.send({ k: 'char', id: b.dataset.c }))); const on = (q, f) => { const e = $(q); if (e) e.addEventListener('click', f); };
  on('#mv', ligaMov); on('#cn', () => { canhoto = !canhoto; write('me_canhoto', canhoto ? '1' : ''); link.send({ k: 'canhoto', v: canhoto ? 1 : 0 }); desenha(); }); on('#vai', () => link.send({ k: 'comecar' })); on('#sair', () => { link.leave(); st = null; pid = null; write('me_sala', ''); entrar(); }); window.scrollTo(0, y);
}
function raquete(eu) {
  if (tela === 'joga') return; tela = 'joga'; acorda(); window.scrollTo(0, 0); pg.innerHTML = `<div class="rq" style="--c:${eu.lado ? '#2f6bff' : '#ff3b4d'}"><div class="cx">${esc(nome)}</div><div class="pl">0 x 0</div><div class="ms">Prepare a raquete</div><div class="sb">${mexe ? 'Balance o celular para bater' : 'Deslize o dedo para bater'}</div></div>`;
  const e = $('.rq'); let a = null; // dedo: vale para quem não tem ou não liberou o movimento
  e.addEventListener('pointerdown', v => { a = { x: v.clientX, y: v.clientY, t: performance.now() }; });
  e.addEventListener('pointermove', v => { if (!a || mexe) return; const dx = v.clientX - a.x, dy = v.clientY - a.y, d = Math.hypot(dx, dy); if (d > 45) { const vel = d / Math.max(12, performance.now() - a.t); a = null; golpe({ p: Math.min(1, vel / 2.6), lado: dx <= 0 ? 1 : -1, sobe: Math.max(-1, Math.min(1, -dy / d)) }); } });
  if (!mexe && !semMovimento()) { const b = document.createElement('button'); b.className = 'big go'; b.style.width = '80%'; b.textContent = 'Ligar a raquete'; b.onclick = async () => { msgMov = await pedeMovimento(); if (!msgMov) { mov.liga(); mexe = true; b.remove(); $('.sb').textContent = 'Balance o celular para bater'; } }; e.appendChild(b); }
}
function hud(d) { if (tela !== 'joga') return; $('.pl').textContent = d.pl; const e = $('.rq'); e.classList.toggle('vez', !!d.saque); if (d.saque) $('.ms').textContent = 'Seu saque! Balance'; else if (d.ms !== undefined) $('.ms').textContent = d.ms; }
const TXT = { perfeita: 'Perfeita!', boa: 'Boa!', raspao: 'De raspão', cortada: 'Cortada!', saque: 'Sacou!', cedo: 'Cedo demais', tarde: 'Tarde demais', ponto: 'Ponto seu!', perdeu: 'Ponto do outro', venceu: 'Você venceu!', fim: 'Fim de jogo' };
function fx(d) { if (tela !== 'joga') return; const e = $('.rq'), bom = /perfeita|boa|raspao|cortada|saque/.test(d.t), ruim = /cedo|tarde|perdeu/.test(d.t); $('.ms').textContent = TXT[d.t] || ''; e.classList.remove('vez', 'hit', 'err'); if (bom || ruim) { e.classList.add(bom ? 'hit' : 'err'); clearTimeout(fx.t); fx.t = setTimeout(() => e.classList.remove('hit', 'err'), bom ? 130 : 420); }
  if (navigator.vibrate) try { navigator.vibrate({ perfeita: 45, boa: 28, raspao: 14, cortada: [70, 30, 90], saque: 28, ponto: [40, 50, 40], venceu: [80, 60, 80, 60, 220] }[d.t] || 0); } catch (x) { /* iPhone não vibra */ } }
document.addEventListener('gesturestart', e => e.preventDefault());
entrar(); if (nome && sala && read('me_sala') === sala) link.join(sala, nome);
window.__cel = { mov, get estado() { return { tela, mexe, pid, volta, direto: link.direct, n }; } };
