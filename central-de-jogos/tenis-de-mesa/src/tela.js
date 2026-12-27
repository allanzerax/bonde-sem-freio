// Tela do computador: sala, fila do rei da mesa, partida, câmeras e placar.
import * as THREE from 'three';
import { createNet } from '../../ladeira-abaixo/src/tv/net.js';
import { loadHD, hdReady, ALFA } from '../../ladeira-abaixo/src/tv/hd.js';
import { Post, sombraSuave } from '../../ladeira-abaixo/src/tv/visual.js';
import { CHARS, retrato } from '../../ladeira-abaixo/src/shared/constants.js';
import { Jogo, MESA, NIVEIS, JANELA } from './regras.js';
import { criaArena } from './arena.js';
import { criaBoneco } from './boneco.js';
import { criaSom } from './som.js';
const Q = new URLSearchParams(location.search), clamp = (v, a, b) => v < a ? a : v > b ? b : v, suave = x => { x = clamp(x, 0, 1); return x * x * x * (x * (x * 6 - 15) + 10); }, V = (x, y, z) => new THREE.Vector3(x, y, z), esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const COR = ['#ff3b4d', '#2f8bff'], gl = document.getElementById('gl'), renderer = new THREE.WebGLRenderer({ canvas: gl, antialias: false, powerPreference: 'high-performance' });
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.1; renderer.setPixelRatio(1); renderer.autoClear = false; sombraSuave(); renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
const post = new Post(renderer), cena = new THREE.Scene(), net = createNet(), som = criaSom(); let nivelImg = 2, resH = 1080, W = 2, H = 2, arena = null;
// ---------- estado ----------
const gente = new Map(); let fila = [], fase = 'sala', sala = null, jogo = null, bon = [null, null], lados = [null, null], nivel = +(localStorage.getItem('me_nivel') || 1), cams = [], tempo = 0, lento = 0, depois = 0, campeao = null, fimT = 0, espera = 0;
const livre = () => { const u = new Set([...gente.values()].map(p => p.char)); return (CHARS.find(c => !u.has(c.id)) || CHARS[0]).id; };
// ---------- telas ----------
const ui = document.getElementById('ui'); ui.innerHTML = `<div class="sala"><div class="tit">Tênis de <b>Mesa</b><small>O celular é a sua raquete</small></div><div class="ent"><h2>Aponte a câmera</h2><div class="qr"></div><p class="url"></p><div class="cod"></div></div><div class="nv"></div><div class="pes"></div><div class="rod">Enter: jogar · setas: nível do computador · Esc: voltar</div></div>
<div class="jg"><div class="plc"><div class="l l0"></div><div class="mei"></div><div class="l l1"></div></div><div class="vs v0"></div><div class="vs v1"></div><div class="gr"></div><div class="dv"></div></div><div class="fim"></div><div class="esp">Preparando a quadra…</div>`; const $ = q => ui.querySelector(q);
const mostra = f => { $('.sala').classList.toggle('on', f === 'sala'); $('.jg').classList.toggle('on', f === 'jogo'); $('.fim').classList.toggle('on', f === 'fim'); };
function desenhaSala() {
  $('.nv').innerHTML = NIVEIS.map((n, i) => `<span class="${i === nivel ? 'on' : ''}">${n.nome}</span>`).join('') + '<small>Nível do computador</small>'; $('.nv').style.display = gente.size > 1 ? 'none' : '';
  $('.pes').innerHTML = fila.map((id, i) => { const p = gente.get(id); return `<div class="ps ${p.on ? '' : 'off'}"><img src="${retrato(p.char)}"><b>${esc(p.name)}</b><small>${i < 2 ? 'Joga agora' : i - 1 + 'º da fila'}${p.vit ? ' · ' + p.vit + (p.vit > 1 ? ' vitórias' : ' vitória') : ''}</small></div>`; }).join('') || '<div class="vaz">Entre pelo celular. Com uma pessoa, você joga contra o computador; com três ou mais, quem ganha fica na mesa.</div>';
}
function placar() { if (!jogo) return; for (const i of [0, 1]) { const p = jogo.p[i], L = lados[i]; $('.l' + i).innerHTML = `<img src="${retrato(L.char, 1)}"><b>${esc(L.nome)}</b><i style="background:${COR[i]}">${p.pts}</i>${jogo.sacador === i && jogo.fase !== 'fim' ? '<u></u>' : ''}`; } $('.mei').textContent = 'até 7'; }
const grande = (t, s = '', c = '') => { const e = $('.gr'); e.innerHTML = `<div class="${c}"><b>${t}</b>${s ? `<small>${s}</small>` : ''}</div>`; }, humanos = () => [0, 1].filter(i => lados[i] && lados[i].pid);
const dizer = (i, t, c = '') => { const h = humanos(); if (!h.includes(i)) return; const e = $('.v' + i); e.innerHTML = `<div class="${c}">${t}</div>`; };
// ---------- celulares ----------
const estado = () => gente.forEach((p, pid) => { const l = lados.findIndex(x => x && x.pid === pid), f = fila.indexOf(pid); if (pid !== 'kb') net.send(pid, { k: 'state', fase: fase === 'sala' ? 'sala' : 'jogo', gente: [...gente.entries()].map(([q, x]) => ({ pid: q, char: x.char })), you: { char: p.char, lado: fase !== 'sala' && l >= 0 ? l : null, fila: Math.max(1, f - (fase !== 'sala' ? 1 : 0)) } }); });
const fx = (i, t) => { const L = lados[i]; if (L && L.pid && L.pid !== 'kb') net.send(L.pid, { k: 'fx', t }); };
const hud = () => { for (const i of [0, 1]) { const L = lados[i]; if (L && L.pid && L.pid !== 'kb') net.send(L.pid, { k: 'hud', pl: jogo.p[i].pts + ' x ' + jogo.p[1 - i].pts, saque: jogo.fase === 'saque' && jogo.sacador === i, ms: jogo.fase === 'saque' ? 'Saque do outro lado' : undefined }); } };
function entra(pid, name) { let p = gente.get(pid); if (!p) { p = { name, char: livre(), n: 0, vit: 0, on: true }; gente.set(pid, p); fila.push(pid); som.vinheta('join'); } p.name = name; p.n = 0; baixa(); desenhaSala(); estado(); }
function sai(pid) { gente.delete(pid); fila = fila.filter(x => x !== pid); const i = lados.findIndex(x => x && x.pid === pid); if (i >= 0 && fase !== 'sala') { lados[i] = { ...lados[i], pid: null, nome: lados[i].nome + ' (PC)' }; if (jogo) { jogo.p[i].bot = true; jogo.p[i].nivel = 1; } monta(); placar(); } desenhaSala(); estado(); }
net.on('room', r => { sala = r; $('.qr').innerHTML = r.qr; const u = r.urls[0].replace(/^https?:\/\//, ''); $('.url').textContent = u; $('.cod').innerHTML = [...r.code].map(c => `<b>${c}</b>`).join(''); });
net.on('join', m => entra(m.pid, m.name)); net.on('leave', m => sai(m.pid)); net.on('conn', m => { const p = gente.get(m.pid); if (p) { p.on = m.on; desenhaSala(); } });
net.on('msg', (pid, d) => {
  const p = gente.get(pid); if (!p) return; const i = lados.findIndex(x => x && x.pid === pid);
  if (d.k === 'golpe') { if (!(d.n > p.n)) return; p.n = d.n; if (jogo && fase === 'jogo' && i >= 0) golpe(i, { p: +d.p, lado: +d.lado, sobe: +d.sobe, antes: clamp(+d.antes || 0, 0, 220) / 1000 }); }
  else if (d.k === 'pose') { if (Array.isArray(d.q) && d.q.length === 3 && d.q.every(v => typeof v === 'number' && isFinite(v))) { p.pose = d.q.map(v => clamp(v, -3.2, 3.2)); p.poseT = tempo; } }
  else if (d.k === 'ping') net.send(pid, { k: 'fx', t: 'eco', e: d.t });
  else if (d.k === 'char') { if (CHARS.some(c => c.id === d.id) && ![...gente.entries()].some(([q, x]) => q !== pid && x.char === d.id)) { p.char = d.id; som.vinheta('click'); baixa(); desenhaSala(); estado(); } }
  else if (d.k === 'canhoto') p.canhoto = !!d.v; else if (d.k === 'comecar' && fase === 'sala') comecar();
});
// ---------- partida ----------
let baixando = null; function baixa() { const falta = [...new Set([...gente.values()].map(p => p.char))].filter(c => !hdReady(c)); if (falta.length && !baixando) baixando = loadHD(falta[0]).catch(() => new Promise(r => setTimeout(r, 1200))).then(() => { baixando = null; baixa(); }); }
async function comecar() {
  if (fase === 'jogo' || espera) return; espera = 1; if (!fila.length) entra('kb', 'Você'); const a = fila[0], b = fila[1], L = pid => { const p = gente.get(pid); return { pid, nome: p.name, char: p.char, canhoto: !!p.canhoto }; }; const usa = gente.get(a).char, bot = CHARS.filter(c => c.id !== usa), cb = bot[Math.random() * bot.length | 0];
  const novos = [L(a), b ? L(b) : { pid: null, nome: cb.name + ' (PC)', char: cb.id }]; $('.esp').style.display = 'block'; som.musica(null);
  try { for (const l of novos) for (let n = 0; n < 3 && !hdReady(l.char); n++) await loadHD(l.char).catch(e => { if (n > 1) throw e; }); } catch (e) { espera = 0; $('.esp').style.display = 'none'; desenhaSala(); return; }
  espera = 0; $('.esp').style.display = 'none'; lados = novos; bon.forEach(x => x && x.dispose()); bon = lados.map((l, i) => { const x = criaBoneco(l.char, i, COR[i], l.canhoto); cena.add(x.grupo); return x; });
  jogo = new Jogo(lados.map(l => ({ bot: !l.pid, nivel, canhoto: l.canhoto })), ev); fase = 'jogo'; lento = 0; fimT = 0; monta(); mostra('jogo'); placar(); hud(); $('.vs').innerHTML = $('.v1').innerHTML = ''; grande(`${esc(lados[0].nome)} <i>x</i> ${esc(lados[1].nome)}`, 'Primeiro a fazer 7 pontos', 'ab' + (humanos().length > 1 ? ' duo' : '')); som.vinheta('go'); som.vibra(.6, 2.5); arena.vibra(.7); estado(); ritmo();
}
function monta() { const h = humanos(), n = Math.max(1, h.length); cams = (h.length ? h : [0]).map((i, k) => ({ i, n, vp: n > 1 ? [k / 2, 0, .5, 1] : [0, 0, 1, 1], cam: cria(), olho: null, mira: null })); $('.dv').style.display = n > 1 ? 'block' : 'none'; for (const i of [0, 1]) { const e = $('.v' + i), k = h.indexOf(i); e.style.cssText = k < 0 ? 'display:none' : `left:${n > 1 ? k * 50 : 0}%;width:${n > 1 ? 50 : 100}%`; } ui.classList.toggle('dois', n > 1); }
const cria = () => { const c = new THREE.PerspectiveCamera(50, 1, .3, 1700); return c; };
function golpe(i, g) { const r = jogo.golpear(i, g); if (g.p > .25) som.vento(clamp(g.p, 0, 1)); diag(i, g, r); }
function ev(e, d) {
  if (e === 'saque') { placar(); hud(); $('.gr').innerHTML = ''; dizer(d.quem, 'Balance para sacar', 'sq'); dizer(1 - d.quem, ''); }
  else if (e === 'batida') { som.raquete(d.cortada ? 1 : .25 + d.p * .5); fx(d.quem, d.saque ? 'saque' : d.cortada ? 'cortada' : d.q); if (d.cortada) { som.cortada(); arena.vibra(.8); som.vibra(.5, 1); } dizer(d.quem, d.saque ? (d.q === 'perfeita' ? 'Belo saque!' : '') : d.cortada ? 'Cortada!' : { perfeita: 'Perfeita!', boa: 'Boa!', raspao: d.e < 0 ? 'Um pouco cedo' : 'Um pouco tarde' }[d.q], d.cortada ? 'ct' : d.q); if (d.rali > 5 && d.rali % 4 === 0) { arena.vibra(.4); som.vibra(.25, 1); } faisca(jogo.b, d.cortada ? 2 : d.q === 'perfeita' ? 1.3 : .8); }
  else if (e === 'vazio') { fx(d.quem, d.cedo ? 'cedo' : 'tarde'); dizer(d.quem, d.cedo ? 'Cedo demais' : 'Tarde demais', 'rm'); }
  else if (e === 'quique') { som.mesa(); marca(d); } else if (e === 'rede') som.rede();
  else if (e === 'ponto') { ult = d.quem; placar(); hud(); fx(d.quem, d.fim ? 'venceu' : 'ponto'); fx(1 - d.quem, d.fim ? 'fim' : 'perdeu'); const q = $('.l' + d.quem + ' i'); if (q) q.className = 'pu'; if (d.cortada || d.fim) lento = d.fim ? 1.3 : .6; grande(d.fim ? 'Fim de jogo!' : 'Ponto!', d.fim ? '' : `${esc(lados[d.quem].nome)}${d.como === 'rede' ? ' · bola na rede' : d.como === 'fora' ? ' · bola fora' : d.rali > 7 ? ` · rali de ${d.rali} batidas` : ''}${d.match ? ' · ponto da partida!' : ''}`, 'pt'); arena.vibra(d.fim ? 1.6 : .8 + Math.min(.6, d.rali * .05)); som.vibra(d.fim ? 1 : .55 + Math.min(.35, d.rali * .03), d.fim ? 4 : 1.8); if (d.fim) arena.confete(jogo.p[d.quem].x, jogo.p[d.quem].z); }
  else if (e === 'fim') acaba(d.quem);
}
function acaba(q) {
  fase = 'fim'; fimT = tempo; campeao = q; const v = lados[q], o = lados[1 - q]; if (v.pid && gente.get(v.pid)) gente.get(v.pid).vit++; som.musica('results'); som.vinheta('finish'); arena.confete(jogo.p[q].x, jogo.p[q].z);
  fila = fila.filter(x => x !== v.pid && x !== o.pid); if (fila.length) { if (v.pid) fila.unshift(v.pid); if (o.pid) fila.push(o.pid); } else fila = [v.pid, o.pid].filter(Boolean); const prox = fila.length > 2 ? gente.get(fila[1]) : null; depois = prox ? 9 : 7;
  cams = [{ i: q, n: 1, vp: [0, 0, 1, 1], cam: cria(), festa: 1 }]; mostra('fim'); $('.fim').innerHTML = `<div class="cx"><small>${prox ? 'Fica na mesa' : 'Venceu'}</small><b>${esc(v.nome)}</b><i>${jogo.p[q].pts} x ${jogo.p[1 - q].pts}</i><p>Maior rali: ${jogo.maior} batidas${prox ? `<br>Próximo desafiante: <u>${esc(prox.name)}</u>` : ''}</p></div>`; estado();
}
function volta() { fase = 'sala'; jogo = null; bon.forEach(x => x && x.dispose()); bon = [null, null]; lados = [null, null]; cams = [{ i: 0, n: 1, vp: [0, 0, 1, 1], cam: cria(), sala: 1 }]; mostra('sala'); desenhaSala(); som.musica('menu'); estado(); }
// ---------- bola e efeitos ----------
const bola = new THREE.Mesh(new THREE.SphereGeometry(.047, 24, 18), new THREE.MeshStandardMaterial({ color: '#fff', roughness: .35, emissive: '#fff', emissiveIntensity: .35 })); bola.castShadow = true;
const rastro = [...Array(16)].map((_, i) => { const m = new THREE.Mesh(new THREE.SphereGeometry(.043, 12, 8), new THREE.MeshBasicMaterial({ color: '#fff', transparent: true, opacity: .34 * (1 - i / 16), depthWrite: false })); m.scale.setScalar(1 - i / 20); return m; }), hist = [];
const anel = [0, 1].map(() => { const m = new THREE.Mesh(new THREE.RingGeometry(.125, .15, 48), new THREE.MeshBasicMaterial({ color: '#ffc72c', transparent: true, depthTest: false, side: THREE.DoubleSide })); m.renderOrder = 9; m.visible = false; return m; });
const marcas = [...Array(4)].map(() => { const m = new THREE.Mesh(new THREE.RingGeometry(.05, .07, 32).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#fff', transparent: true, depthWrite: false })); m.visible = false; m.userData.t = 9; return m; }); let mi = 0; const marca = d => { const m = marcas[mi++ % 4]; m.position.set(d.x, MESA.H + .004, d.z); m.userData.t = 0; m.visible = true; };
const fa = [...Array(18)].map(() => { const m = new THREE.Mesh(new THREE.SphereGeometry(.018, 6, 5), new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffd75a').multiplyScalar(2.2) })); m.visible = false; m.userData = { t: 9, v: V(0, 0, 0) }; return m; }); function faisca(b, k) { fa.forEach((m, i) => { if (i > 9 * k) return; m.position.set(b.x, b.y, b.z); m.userData.t = 0; m.userData.v.set(Math.random() - .5, Math.random() - .3, Math.random() - .5).multiplyScalar(3.2 * k); m.visible = true; }); }
function efeitos(dt) {
  const j = jogo; bola.visible = !!j; for (const m of rastro) m.visible = false; for (const a of anel) a.visible = false; if (!j) return; const b = j.b; bola.position.set(b.x, b.y, b.z); if (dt > 0) { hist.unshift([b.x, b.y, b.z]); hist.length = Math.min(hist.length, 32); } const v = Math.hypot(b.vx, b.vz); if (b.vivo && v > 1.5) rastro.forEach((m, i) => { const h = hist[i + 1]; if (!h || Math.hypot(h[0] - b.x, h[2] - b.z) > 2.2) return; m.visible = true; m.position.set(...h); m.material.color.set(b.cortada ? '#ff8a1f' : b.top > 0 ? '#7fe0ff' : b.top < 0 ? '#ffd1f0' : '#ffffff'); });
  marcas.forEach(m => { m.userData.t += dt; const k = m.userData.t / .45; m.visible = k < 1; m.scale.setScalar(1 + k * 2.6); m.material.opacity = (1 - k) * .8; }); fa.forEach(m => { const u = m.userData; u.t += dt; m.visible = u.t < .3; m.position.addScaledVector(u.v, dt); u.v.y -= 6 * dt; m.scale.setScalar(Math.max(.01, 1 - u.t / .3)); });
}
function poeAnel(c) { const j = jogo, a = anel[c.i]; anel.forEach(x => { x.visible = false; }); if (!j || c.festa || j.fase !== 'rali' || !j.alvo || j.b.para !== c.i || !lados[c.i].pid) return; const p = j.p[c.i], r = j.alvo.t + p.vies - j.t; if (r > .95 || r < -JANELA.raspao) return; a.visible = true; a.position.set(j.alvo.x, j.alvo.y, j.alvo.z); a.quaternion.copy(c.cam.quaternion); a.scale.setScalar(1 + Math.max(0, r) * 3.2); const bom = Math.abs(r) < JANELA.boa; a.material.color.set(bom ? '#8dff2a' : '#ffc72c'); a.material.opacity = bom ? 1 : clamp((1 - r) * .9, .1, .85); }
// ---------- câmeras ----------
function camera(c, dt) {
  const cam = c.cam, [, , w, h] = c.vp; cam.aspect = W * w / (H * h); if (c.sala) { const a = tempo * .11; cam.fov = 46; cam.position.set(Math.sin(a) * 6.4, 2.5, Math.cos(a) * 6.4); cam.lookAt(0, 1, 0); cam.updateProjectionMatrix(); cam.updateMatrixWorld(); return; }
  const p = jogo.p[c.i], s = p.s; if (c.festa) { const a = Math.sin((tempo - fimT) * .4) * .7; cam.fov = 40; cam.position.set(p.x + Math.sin(a) * 3.3, 1.75, p.z - s * Math.cos(a) * 3.3); cam.lookAt(p.x, 1.12, p.z); cam.updateProjectionMatrix(); cam.updateMatrixWorld(); return; }
  const est = c.n > 1, mao = (lados[c.i].canhoto ? -1 : 1) * s, o = V(p.x * .45 + mao * (est ? .62 : .95), est ? 3.15 : 2.95, s * (MESA.L / 2 + (est ? 3.5 : 3.05))), m = V(p.x * .2 + mao * .1, .8, -s * .15); if (jogo.b.vivo) m.x += clamp(jogo.b.x, -1.2, 1.2) * .1;
  if (jogo.fase === 'abre') { const k = suave(jogo.t / jogo.ate), a = (1 - k) * 2.3, R = o.z * s; o.set(Math.sin(a) * (R + 1.2 * (1 - k)) + o.x * k, 2.2 + (o.y - 2.2) * k - Math.sin(k * Math.PI) * .6, s * Math.cos(a) * R); c.olho = null; }
  const f = 1 - Math.exp(-6 * dt); if (!c.olho) { c.olho = o; c.mira = m; } else { c.olho.lerp(o, f); c.mira.lerp(m, f); } cam.position.copy(c.olho); cam.lookAt(c.mira); c.punch = Math.max(0, (c.punch || 0) - dt * 3); cam.fov = (est ? 54 : 43) - (jogo.b.cortada && jogo.fase === 'rali' ? 2.5 : 0); cam.updateProjectionMatrix(); cam.updateMatrixWorld();
}
// o próprio boneco fica translúcido quando a bola ou o ponto de batida passa atrás dele
function tampa(c) { const p = jogo.p[c.i], T = V(p.x, 1.35, p.z).project(c.cam), k = c.cam.aspect, perto = q => { const u = V(q.x, q.y, q.z).project(c.cam); return Math.abs(u.x - T.x) * k < .42 && u.y - T.y < .62 && u.y - T.y > -.9; }; const b = jogo.b, a = jogo.fase === 'rali' && (perto(b) || jogo.alvo && b.para === c.i && perto(jogo.alvo)); c.vd = (c.vd === undefined ? 1 : c.vd) + ((a ? .34 : 1) - (c.vd === undefined ? 1 : c.vd)) * .16; return c.vd > .97 ? 1 : c.vd; }
// ---------- quadro ----------
function tick(dt) {
  tempo += dt; let e = 1; if (lento > 0) { lento -= dt; e = .28; } const d = dt * e; if (jogo && fase === 'jogo') jogo.passo(d); else if (jogo) jogo.t += d;
  if (jogo) bon.forEach((x, i) => { if (!x) return; const L = lados[i], g = L.pid && gente.get(L.pid), f = fase === 'fim' ? (i === campeao ? 1 : -1) : jogo.fase === 'ponto' && jogo.t > jogo.ate - 1.75 ? (ult === i ? 1 : -.5) : 0; x.update(d, jogo.p[i], jogo, { pose: g && tempo - g.poseT < .6 ? g.pose : null, festa: f }); });
  for (const c of cams) camera(c, dt); arena.update(dt, tempo); efeitos(d); if (fase === 'fim' && tempo - fimT > depois) { if (fila.length > 2) { fase = 'sala'; comecar(); } else volta(); }
}
let ult = 0; // quem fez o último ponto
const vp = (rt, x, y, w, h) => { if (rt) { rt.viewport.set(x, y, w, h); rt.scissor.set(x, y, w, h); } else { renderer.setViewport(x, y, w, h); renderer.setScissor(x, y, w, h); } };
function render(dt) {
  const rt = nivelImg > 0 ? post.main : null; ALFA.value = rt ? 0 : 1; post.nivel = nivelImg || 1; renderer.setRenderTarget(rt); renderer.setScissorTest(false); vp(rt, 0, 0, W, H); if (rt) rt.scissorTest = false; renderer.setRenderTarget(rt); renderer.setClearColor(0x150c2e, 1); renderer.clear(); const multi = cams.length > 1;
  for (const c of cams) { const [x, y, w, h] = c.vp, X = Math.round(x * W), Y = Math.round(y * H); c.px = [X, Y, Math.round((x + w) * W) - X, Math.round((y + h) * H) - Y]; poeAnel(c); vp(rt, ...c.px); if (rt) rt.scissorTest = multi; renderer.setScissorTest(multi); renderer.setRenderTarget(rt); bon.forEach((x, i) => x && x.vidro(!c.festa && !c.sala && jogo && i === c.i && jogo.fase !== 'abre' ? tampa(c) : 1)); renderer.render(cena, c.cam); }
  renderer.setScissorTest(false); if (rt) { rt.scissorTest = false; rt.viewport.set(0, 0, W, H); renderer.setRenderTarget(null); renderer.setViewport(0, 0, W, H); post.finish(cams, arena, dt, tempo); }
}
function tamanho() { H = Math.max(2, Q.has('s') ? Math.round(innerHeight * Q.get('s')) : Math.min(Math.round(innerHeight * (devicePixelRatio || 1)), resH)); W = Math.max(2, Math.round(H * innerWidth / innerHeight)); renderer.setSize(W, H, false); post.size(W, H); document.documentElement.style.fontSize = innerHeight / 108 + 'px'; } addEventListener('resize', tamanho);
// se o computador apertar, baixa um degrau: efeitos médios, depois resolução, depois sem efeitos
let am = [], ruins = 0, pula = 3; const ritmo = () => { am = []; ruins = 0; pula = 2; }; function mede(raw) { if (Q.has('s') || document.hidden || raw > .3 || fase !== 'jogo') return; if (pula > 0) { pula -= raw; return; } am.push(raw); if (am.length < 120) return; const ms = am.sort((a, b) => a - b)[84] * 1000; mostraFps(Math.round(1000 / ms)); am = []; if (ms < 19.5) { ruins = 0; return; } if (++ruins < 2) return; ruins = 0; if (nivelImg > 1) nivelImg = 1; else if (resH > 900) resH = 900; else if (nivelImg > 0) nivelImg = 0; else if (resH > 720) resH = 720; else return; tamanho(); pula = 1; }
let fps = null; const mostraFps = n => { if (!Q.has('fps')) return; if (!fps) { fps = document.createElement('div'); fps.className = 'fps'; document.body.appendChild(fps); } fps.textContent = `${H}p · efeitos ${nivelImg} · ${n} qps`; };
// com ?fps na barra de endereço: mostra o que o jogo entendeu de cada movimento da mão
const linhas = []; let dg = null; function diag(i, g, r) { if (!Q.has('fps')) return; if (!dg) { dg = document.createElement('div'); dg.className = 'diag'; document.body.appendChild(dg); } const a = jogo.alvo && jogo.b.para === i ? Math.round((jogo.t - (g.antes || 0) - jogo.alvo.t - jogo.p[i].vies) * 1000) : null; linhas.unshift(`${lados[i].nome}: ${g.lado > 0 ? 'direita→esquerda' : g.lado < 0 ? 'esquerda→direita' : 'reto'} · força ${Math.round(g.p * 100)} · ${g.sobe > .35 ? 'subindo' : g.sobe < -.35 ? 'cavada' : 'plana'}${a !== null && Math.abs(a) < 1500 ? ` · ${a} ms` : ''} → ${r === 'recuo' ? 'recuo' : r === null ? 'ignorado' : String(r)}`); linhas.length = Math.min(8, linhas.length); dg.innerHTML = linhas.map(esc).join('<br>'); }
let ant = 0; function quadro(t) { requestAnimationFrame(quadro); const raw = Math.min(1, (t - ant) / 1000); ant = t; const dt = Math.min(raw, .05); tick(dt); render(dt); mede(raw); }
// ---------- teclado e som ----------
addEventListener('keydown', e => { som.destrava(); if (e.repeat) return; if (fase === 'sala') { if (e.key === 'Enter') comecar(); const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (d) { nivel = clamp(nivel + d, 0, 2); localStorage.setItem('me_nivel', nivel); desenhaSala(); } if (e.key === 'Escape') location.href = '/'; } else if (e.key === 'Escape') volta(); else { const i = lados.findIndex(x => x && x.pid === 'kb'); if (i >= 0 && e.key === ' ') golpe(i, { p: .55, lado: jogo.p[i].lado, sobe: 0 }); } if (e.key.toLowerCase() === 'f') { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen().catch(() => {}); } });
addEventListener('pointerdown', () => som.destrava());
const boot = () => { if (arena) return; arena = criaArena(renderer, cena); cena.add(bola, ...rastro, ...anel, ...marcas, ...fa); tamanho(); volta(); requestAnimationFrame(t => { ant = t; quadro(t); }); }; Promise.all(['800 40px Mont', 'italic 800 40px Mont'].map(f => document.fonts.load(f))).then(boot, boot); setTimeout(boot, 2500);
window.__mesa = { get jogo() { return jogo; }, get fase() { return fase; }, get lados() { return lados; }, get fila() { return fila; }, gente, entra, sai, comecar, volta, tick, render, renderer, golpe, loadHD, nivel(n) { nivelImg = n; }, get cams() { return cams; }, get comemora() { return ult; } };
