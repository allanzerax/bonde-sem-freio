import * as THREE from 'three';
import { CHARS, EM_3D, TRACKS, PCOLORS, RACERS, MAX_PLAYERS, LAPS } from '../shared/constants.js';
import { Track } from './track.js';
import { Race, NITRO, ABERTURA } from './sim.js';
import { FX } from './fx.js';
import { Post, reflexo, semReflexo } from './visual.js';
import { createRacer, createItemModel, createItemBox, createBubble, setLite, setLight } from './racers.js';
import { TRACK_DEFS, createWorld } from './worlds.js';
import { createNet } from './net.js';
import { createAudio } from './audio.js';
import { createUI } from './ui.js';
import { hdStage, loadHD, hdReady, ALFA } from './hd.js';

const Q = new URLSearchParams(location.search), UA = navigator.userAgent;
const isTV = /Tizen|Web0S|WebOS|SMART-?TV|SmartTV|BRAVIA|AFT[A-Z]|GoogleTV|Android TV|CrKey|HbbTV|VIDAA|Roku/i.test(UA);
let quality = Q.has('q') ? Math.max(0, Math.min(2, +Q.get('q') || 0)) : isTV ? 0 : 2;
const lite = quality === 0; setLite(lite);
// Resolução em linhas reais da tela. Na TV nunca começa baixa: primeiro barateia o desenho, depois trava em 30 fps firmes, e só então reduz.
const dpr = window.devicePixelRatio || 1, nativeH = () => Math.min(isTV ? 1080 : 1440, Math.round(innerHeight * dpr)), fixedS = Q.has('s') ? +Q.get('s') : 0;
const LV = isTV ? [1080, 900, 720, 600] : [1440, 1080, 900, 720, 600]; let resH = Math.max(LV[isTV ? 0 : 1], 720), cap30 = Q.get('fps') === '30';
const gl = document.getElementById('gl');
const renderer = new THREE.WebGLRenderer({ canvas: gl, antialias: Q.get('aa') !== '0' && (lite || quality < 2), powerPreference: 'high-performance', stencil: false });
if (lite) THREE.ShaderChunk.tonemapping_pars_fragment = THREE.ShaderChunk.tonemapping_pars_fragment.replace('vec3 CustomToneMapping( vec3 color ) { return color; }', 'vec3 CustomToneMapping( vec3 x ) { x *= toneMappingExposure; return clamp( ( x * ( 2.51 * x + 0.03 ) ) / ( x * ( 2.43 * x + 0.59 ) + 0.14 ), 0.0, 1.0 ); }');
renderer.toneMapping = lite ? THREE.CustomToneMapping : THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = lite ? .98 : 1.12; renderer.setPixelRatio(1); renderer.setScissorTest(false); renderer.autoClear = false; renderer.info.autoReset = false;
const post = quality === 2 && renderer.capabilities.isWebGL2 ? new Post(renderer) : null; let usePost = !!post;
const net = createNet(), audio = createAudio(), ui = createUI(document.getElementById('ui'));
const clamp = (v, a, b) => v < a ? a : v > b ? b : v, wrap = a => Math.atan2(Math.sin(a), Math.cos(a)), dampf = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt));

// ---------- estado ----------
const players = new Map(); // pid -> {pid,name,char,ready,color,slot,in,points}
const points = new Map(); const PTS = [12, 9, 7, 5, 4, 3, 2, 1];
let phase = 'lobby', trackId = TRACKS[0].id, room = null, S = null, results = null;

// ---------- cena ----------
let kept = null; // cenário já montado: a corrida reaproveita o do lobby
function buildStage(id, entrants, opts) {
  const nh0 = entrants.filter(e => e.pid).length, wantQ = Math.min(quality, nh0 > 4 ? 0 : nh0 > 2 ? 1 : 2);
  if (S) disposeStage(S.id === id && S.wq === wantQ);
  const nh = entrants.filter(e => e.pid).length, wq = Math.min(quality, nh > 4 ? 0 : nh > 2 ? 1 : 2);
  const scene = new THREE.Scene(), k0 = kept; kept = null; const track = k0 ? k0.track : new Track(TRACK_DEFS[id]), world = k0 ? k0.world : createWorld(track, { quality: wq });
  setLight(world.envLight, world.sunDir);
  scene.add(world.group); scene.fog = world.fog || null; scene.background = world.background || null;
  const race = new Race(track, entrants, { laps: LAPS, onEvent: onRace, ...opts });
  const fx = new FX(scene, race.racers.length, quality);
  const humans = entrants.filter(e => e.pid).length, rq = Math.min(quality, humans > 4 ? 0 : humans > 1 ? 1 : 2);
  const vis = race.racers.map(r => { const m = createRacer(r.char, { color: r.color, quality: rq }); const g = new THREE.Group(); g.add(m.group); scene.add(g);
    const bubble = createBubble(); bubble.visible = false; g.add(bubble); return { r, m, g, bubble, tilt: new THREE.Quaternion(), tag: r.pid ? nameTag(r, scene) : null }; });
  const boxes = race.boxes.map((b, i) => { const o = createItemBox(lite ? 0 : 2); o.position.set(b.x, b.y - 1, b.z); scene.add(o); return { b, o, k: 1, off: i * .7 }; });
  const hd = quality === 2 ? hdStage(renderer, scene, world, wq === 2) : null; if (!hd) renderer.shadowMap.enabled = false; else if (wq === 2 && !world.hdL) { world.hdL = 1; world.group.traverse(o => { if (o.isHemisphereLight) o.intensity *= .5; }); }
  S = { hd, id, wq, scene, track, world, race, fx, vis, boxes, ents: new Map(), pool: {}, cams: [], t: 0 };
  warmUp(); if (quality === 2 && !EM_3D.some(hdReady)) for (const v of S.vis) v.g.scale.setScalar(.0001); // nenhum modelo baixado ainda: cenário vazio em vez dos bonecos antigos
}
// Compila e envia para a GPU tudo que pode aparecer na corrida, antes da largada. Sem isso, o primeiro item ou faísca engasga a TV.
function warmUp() {
  for (const t of ['chinelo', 'coco', 'jaca']) { const P = S.pool[t] || (S.pool[t] = []); while (P.length < 3) { const o = createItemModel(t, lite ? 0 : 2); o.userData.type = t; o.visible = false; S.scene.add(o); P.push(o); } }
  const back = []; S.scene.traverse(o => { back.push([o, o.visible, o.frustumCulled]); o.visible = true; o.frustumCulled = false; });
  const cam = new THREE.PerspectiveCamera(60, 1, .3, 1700), p = S.track.at(0); cam.position.set(p.x, p.y + 4, p.z); cam.lookAt(p.x + p.tx, p.y + 3.8, p.z + p.tz);
  const rt = usePost ? post.main : null; ALFA.value = rt ? 0 : 1; renderer.setRenderTarget(rt); renderer.setScissorTest(false); setVP(rt, 0, 0, 8, 8); renderer.render(S.scene, cam); renderer.setRenderTarget(null);
  for (const [o, v, f] of back) { o.visible = v; o.frustumCulled = f; }
}
function disposeStage(keep) {
  S.vis.forEach(v => v.m.dispose()); if (S.hd) S.hd.dispose(); if (keep) { kept = { track: S.track, world: S.world }; S.scene.remove(S.world.group); } else S.world.dispose(); S.fx.dispose();
  S.scene.traverse(o => { if (o.geometry && !o.geometry.userData.keep) o.geometry.dispose(); const m = o.material; if (m) (Array.isArray(m) ? m : [m]).forEach(m => { if (m.map) m.map.dispose(); m.dispose(); }); });
  renderer.renderLists.dispose(); S = null;
}
function nameTag(r, scene) {
  const c = document.createElement('canvas'); c.width = 256; c.height = 80; const g = c.getContext('2d'); g.font = '800 36px Mont, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.lineJoin = 'round'; g.lineWidth = 12; g.strokeStyle = '#1b1530'; g.strokeText(r.name.slice(0, 10), 128, 34); g.fillStyle = r.color; g.fillText(r.name.slice(0, 10), 128, 34); g.beginPath(); g.moveTo(116, 62); g.lineTo(140, 62); g.lineTo(128, 76); g.fill();
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), depthWrite: false, transparent: true, fog: false })); s.scale.set(3, .94, 1); s.renderOrder = 20; scene.add(s); return s;
}
const VEC = new THREE.Vector3(), VEC2 = new THREE.Vector3(), QT = new THREE.Quaternion(), EU = new THREE.Euler(0, 0, 0, 'YXZ');
function syncStage(dt) {
  const { race, fx } = S; S.t += dt;
  for (const v of S.vis) { const r = v.r;
    v.g.position.set(r.x, r.y, r.z);
    const pit = r.air ? clamp(r.vy * .02, -.3, .25) : Math.atan(r.pitch || 0) * Math.cos(r.h - (r.th || r.h)); r.vp = dampf(r.vp || 0, pit, 10, dt);
    EU.set(-r.vp, r.h, 0); v.g.quaternion.setFromEuler(EU);
    v.m.update(dt, { speed: r.v, speedN: Math.abs(r.v) / 28, steer: r.steer, drift: r.drift, driftLevel: r.level, boost: clamp(r.boostT * 2, 0, 1), air: r.air, vy: r.vy, spin: r.spinT, invincible: r.frevo > 0, finished: r.done, place: r.place, item: r.item, dark: r.dark > 0, event: r.event });
    v.bubble.visible = r.shield > 0 && (r.shield > 2.5 || Math.sin(S.t * 25) > 0); if (v.bubble.visible && v.bubble.userData.update) v.bubble.userData.update(S.t);
    if (v.tag) v.tag.position.set(r.x, r.y + 3.3, r.z);
  }
  for (const q of S.boxes) { q.k = q.b.on ? dampf(q.k, 1, 9, dt) : 0; q.o.visible = q.k > .02; if (q.o.visible) { q.o.scale.setScalar(q.k); q.o.userData.update(S.t + q.off); } }
  const seen = new Set();
  for (const e of race.ents) { seen.add(e.id); let o = S.ents.get(e.id); if (!o) { const P = S.pool[e.type] || (S.pool[e.type] = []); o = P.pop(); if (!o) { o = createItemModel(e.type, lite ? 0 : 2); S.scene.add(o); } o.visible = true; o.userData.type = e.type; S.ents.set(e.id, o); }
    const hop = e.type === 'jaca' ? Math.max(0, Math.sin(Math.min(1, e.age * 2.4) * Math.PI)) * 1.2 : e.type === 'chinelo' ? .7 : .1; o.position.set(e.x, e.y + hop, e.z); o.rotation.y = e.h; o.scale.setScalar(e.type === 'jaca' ? 1.15 : 1.35); o.userData.update(S.t);
    if (e.v && Math.random() < dt * 40) fx.glow.emit(e.x, e.y + .6, e.z, 0, .3, 0, TRAIL[e.type] || TRAIL.coco, .35, 1.1, .1, 7); }
  for (const [id, o] of S.ents) if (!seen.has(id)) { o.visible = false; S.pool[o.userData.type].push(o); S.ents.delete(id); }
  fx.racers(race.racers, dt); fx.update(dt);
}
const TRAIL = { chinelo: new THREE.Color('#4fc3ff'), coco: new THREE.Color('#ffcf8a') };

// ---------- câmeras ----------
function layout(n) {
  if (n <= 1) return [[0, 0, 1, 1]]; if (n === 2) return [[0, 0, .5, 1], [.5, 0, .5, 1]];
  const cols = n <= 4 ? 2 : n <= 6 ? 3 : 4, rows = 2, out = []; for (let i = 0; i < n; i++) out.push([(i % cols) / cols, Math.floor(i / cols) / rows, 1 / cols, 1 / rows]); return out;
}
function setCams(list) { S.cams = list.map(c => { const cam = new THREE.PerspectiveCamera(66, 1, .3, 1700); return Object.assign({ cam, yaw: null, shake: 0, fov: 66, y: 0, orbit: 0 }, c); }); }
function camFollow(c, dt) {
  const r = c.r, cam = c.cam; const target = r.spinT > 0 || r.air ? r.dir : r.h * 1 + wrap(r.dir - r.h) * .75;
  if (c.yaw === null) { c.yaw = target; c.y = r.y; c.sl = 0; }
  c.yaw = wrap(c.yaw + wrap(target - c.yaw) * (1 - Math.exp(-6.5 * dt))); c.y = dampf(c.y, r.y, r.air ? 7 : 14, dt); c.sl = dampf(c.sl, r.slope || 0, 4, dt);
  c.shake = Math.max(0, c.shake - dt * 2.2); const portrait = cam.aspect < 1.1 ? 1.12 : 1;
  const bz = r.boostT > 0 || r.frevo > 0; c.fov = dampf(c.fov, (cam.aspect < 1.1 ? 74 : 64) + Math.abs(r.v) * .22 + (bz ? 13 : 0), 5, dt); cam.fov = c.fov;
  const pt = S.hd ? .84 : 1; let d = 6.1 * portrait * pt, h = 2.95 * portrait * pt, yaw = c.yaw, look = 5;
  if (r.done && phase !== 'lobby') { c.orbit = Math.min(1, c.orbit + dt * .5); const e = c.orbit * c.orbit * (3 - 2 * c.orbit); yaw += e * Math.PI * .86; h -= e * .9; look *= 1 - e; }
  const sh = c.shake * c.shake * .5, j = () => (Math.random() - .5) * sh;
  cam.position.set(r.x - Math.sin(yaw) * d + j(), c.y + h - c.sl * 4 + j(), r.z - Math.cos(yaw) * d + j());
  cam.lookAt(r.x + Math.sin(yaw) * look, c.y + 1.25 + c.sl * look, r.z + Math.cos(yaw) * look);
  if (S.race.phase === 'count' && S.race.clock < 0) abertura(c, r, d, h, look);
  cam.rotateZ(clamp(-r.steer * .025 * clamp(r.v / 20, 0, 1) - r.drift * .02, -.06, .06));
}
// abertura: vem da pista em direção ao grid, dá meia-volta no piloto e para atrás dele antes do 3, 2, 1
const suave = x => { x = clamp(x, 0, 1); return x * x * x * (x * (x * 6 - 15) + 10); };
function abertura(c, r, d, h, look) {
  const t = 1 + S.race.clock / ABERTURA, cam = c.cam, vem = suave(t / .5), gira = suave((t - .34) / .62), L = S.track.length;
  const a = c.yaw + Math.PI * (1 - gira), D = 4.7 + (d - 4.7) * gira + Math.sin(gira * Math.PI) * 1.6, alto = 2.7 + (h - 2.7) * gira + Math.sin(gira * Math.PI) * 1.2, ox = r.x - Math.sin(a) * D, oy = c.y + alto - c.sl * 4 * gira, oz = r.z - Math.cos(a) * D; // volta em torno do piloto
  const longe = 81 * (1 - vem) + 4.7, q = S.track.at(r.s + longe / L, r.lat * vem), py = q.y + 2.7 + 11 * Math.pow(1 - vem, .7); // aproximação por cima da pista
  const k = suave((t - .3) / .2); cam.position.set(q.x + (ox - q.x) * k, py + (oy - py) * k, q.z + (oz - q.z) * k);
  const lk = look * gira; cam.lookAt(r.x + Math.sin(c.yaw) * lk, c.y + 1.25 + c.sl * lk, r.z + Math.cos(c.yaw) * lk);
}
function camShow(c, dt) { // lobby/resultado: passeio cinematográfico
  c.t = (c.t || 0) + dt; if (!c.shot || c.t > c.len) { c.t = 0; c.len = 7; c.shot = ((c.shot || 0) % 4) + 1; const L = S.race.racers; c.r = L[Math.floor(Math.random() * L.length)]; c.p = null; }
  const r = c.r, cam = c.cam; cam.fov = 48;
  if (c.shot === 1) { const a = r.h + 2.6 + c.t * .12; cam.position.set(r.x + Math.sin(a) * -7, r.y + 2.2, r.z + Math.cos(a) * -7); cam.lookAt(r.x, r.y + 1.2, r.z); }
  else if (c.shot === 2) { const q = S.track.at(r.s + .0); cam.position.set(r.x - Math.sin(r.th) * 13, r.y + 8, r.z - Math.cos(r.th) * 13); cam.lookAt(r.x + q.tx * 14, r.y + 1, r.z + q.tz * 14); }
  else if (c.shot === 3) { if (!c.p) c.p = S.track.at(r.s + 75 / S.track.length, S.track.at(r.s + 75 / S.track.length).hw + 2.5); cam.position.set(c.p.x, c.p.y + 2.2, c.p.z); cam.lookAt(r.x, r.y + 1, r.z); cam.fov = 40; }
  else { const a = r.h - 1.9; cam.position.set(r.x - Math.sin(a) * 8, r.y + 1.7, r.z - Math.cos(a) * 8); cam.lookAt(r.x, r.y + 1.2, r.z); }
}
let W = 0, H = 0;
function resize() { const n = nativeH(); H = fixedS ? Math.round(n * fixedS) : Math.min(n, resH); H = Math.max(2, H); W = Math.max(2, Math.round(H * innerWidth / innerHeight)); renderer.setSize(W, H, false); if (post) post.size(W, H); label(); }
addEventListener('resize', resize);
function render(dt) {
  const rt = usePost ? post.main : null; ALFA.value = rt ? 0 : 1; renderer.info.reset(); renderer.setRenderTarget(rt); renderer.setScissorTest(false); setVP(rt, 0, 0, W, H); renderer.setClearColor(0x140f26, 1); renderer.clear();
  const cams = S.cams, multi = cams.length > 1;
  for (const c of cams) { const [x, y, w, h] = c.vp, X = Math.round(x * W), X2 = Math.round((x + w) * W), Y = Math.round((1 - y - h) * H), Y2 = Math.round((1 - y) * H); c.cam.aspect = (X2 - X) / (Y2 - Y);
    c.show ? camShow(c, dt) : camFollow(c, dt); c.cam.updateProjectionMatrix(); c.cam.updateMatrixWorld(); c.px = [X, Y, X2 - X, Y2 - Y]; }
  S.world.update(dt, S.t, cams.map(c => c.cam));
  for (const c of cams) { setVP(rt, ...c.px); setSC(rt, ...c.px); renderer.setScissorTest(multi); if (rt) rt.scissorTest = multi; renderer.setRenderTarget(rt); S.fx.setHeight(c.px[3]);
    for (const v of S.vis) if (v.tag) { const D = VEC.copy(v.tag.position).distanceTo(c.cam.position), k = clamp(D / 16, .3, 1.5); v.tag.visible = !c.show && v.r !== c.r && D > 5 && D < 70; v.tag.scale.set(3 * k, .94 * k, 1); }
    const cp = c.cam.position, far = c.show ? 160 : cams.length > 4 ? 48 : cams.length > 1 ? 75 : 130, fb = lite ? Math.min(70, far * .8) : far * .8; // corte por distância, por câmera
    for (const v of S.vis) { const D = Math.hypot(v.r.x - cp.x, v.r.z - cp.z); v.g.visible = v.r === c.r || D < far; v.m.detail(D < (cams.length > 2 ? 18 : 34), Math.hypot(D, v.r.y - cp.y)); }
    const spd = c.show || !c.r || c.r.done ? 0 : c.r.boostT > 0 || c.r.frevo > 0 ? .55 : clamp((Math.abs(c.r.v) - 29) * .04, 0, .2); c.ln = dampf(c.ln || 0, spd, 9, dt); S.fx.setLines(c.ln, S.t, c.cam.aspect);
    for (const q of S.boxes) q.o.visible = q.k > .02 && Math.hypot(q.b.x - cp.x, q.b.z - cp.z) < fb;
    if (S.world.group.userData.onCamera) S.world.group.userData.onCamera(c.cam);
    if (S.hd) S.hd.follow(c.cam); espelha(c, rt); renderer.render(S.scene, c.cam); }
  renderer.setScissorTest(false); if (rt) { rt.scissorTest = false; rt.viewport.set(0, 0, W, H); renderer.setRenderTarget(null); renderer.setViewport(0, 0, W, H); post.finish(cams, S.world, dt, S.t); }
}
// reflexo planar (água ou asfalto molhado): só com 1 ou 2 telas e efeitos completos, porque desenha a cena de novo
function espelha(c, rt) {
  const w = S.world; if (!S.hd) return; const y = w.molhado ? (c.r ? c.r.y : 0) + .02 : w.agua && w.agua.y; if (!rt || post.nivel < 2 || S.cams.length > 2 || y === undefined || y === null) return semReflexo();
  for (const v of S.vis) v.m.detail(false, 99); renderer.setScissorTest(false); reflexo(renderer, S.scene, c.cam, y, c.px[2] * .4, c.px[3] * .4, w.molhado ? null : w.agua.caixa);
  const cp = c.cam.position; for (const v of S.vis) { const D = Math.hypot(v.r.x - cp.x, v.r.z - cp.z); v.m.detail(D < 34, Math.hypot(D, v.r.y - cp.y)); }
  renderer.setRenderTarget(rt); renderer.setScissorTest(S.cams.length > 1);
}
function setVP(rt, x, y, w, h) { if (rt) rt.viewport.set(x, y, w, h); else renderer.setViewport(x, y, w, h); }
function setSC(rt, x, y, w, h) { if (rt) rt.scissor.set(x, y, w, h); else renderer.setScissor(x, y, w, h); }

// ---------- eventos da corrida ----------
const FXMAP = { hit: 'hit', boost: 'boost', mini: 'mini', nitro: 'nitro', nitrofull: 'full', land: 'land', wall: 'bump', finish: 'finish', finallap: 'final', itemready: 'item' };
function near(o) { // volume pela distância à câmera mais próxima
  if (!o || !S) return 1; let b = 1e9; for (const c of S.cams) b = Math.min(b, Math.hypot(c.cam.position.x - o.x, c.cam.position.z - o.z)); return clamp(1.15 - b / 60, 0, 1);
}
function snd(n, o, v = 1) { if (phase === 'lobby') return; const k = near(o) * v; if (k > .03) audio.sfx(n, { vol: k }); }
function onRace(t, r, d) {
  if (t === 'count') { if (phase === 'lobby') return; ui.count(d); audio.sfx(d ? 'count' : 'go'); for (const p of players.values()) if (p.racing) net.send(p.pid, { k: 'hud', ...hudOf(p.racing), cd: d }); if (!d) { net.broadcast({ k: 'fx', type: 'go' }); setTimeout(() => ui.count(null), 900); } return; }
  if (S) S.fx.event(t, r, d);
  const me = r && r.pid && phase === 'race';
  if (me && FXMAP[t]) net.send(r.pid, { k: 'fx', type: FXMAP[t] });
  const cam = me && S.cams.find(c => c.r === r); if (cam && !cam.show) { if (t === 'hit') cam.shake = 1.1; else if (t === 'wall') cam.shake = .6; else if (t === 'land' && d) cam.shake = .5; else if (t === 'boost') cam.shake = Math.max(cam.shake, .35); }
  if (phase === 'lobby') return;
  switch (t) {
    case 'mini': snd('mini' + d, r, me ? 1 : .3); break; case 'boost': snd('boost', r, me ? .9 : .4); break; case 'hop': if (me) snd('hop', r, .6); break; case 'land': snd('land', r, d ? 1 : .5); break;
    case 'wall': case 'bump': snd('bump', r, .8); break; case 'hit': snd('hit', r); break; case 'box': snd('box', r, me ? 1 : .5); if (me) audio.sfx('roll', { vol: .5 }); break; case 'itemready': if (me) audio.sfx('itemready', { vol: .7 }); break;
    case 'use': snd({ cafe: 'boost', termica: 'boost', chinelo: 'chinelo', coco: 'throw', jaca: 'jaca', guarda: 'shield' }[d] || d, d === 'pamonha' || d === 'apagao' ? null : r); if (d === 'apagao') for (const q of S.race.racers) if (q.pid && q.dark > 0) ui.toast(q.pid, 'APAGÃO!', 'bad'); if (d === 'pamonha' && S.cams[0]) S.cams.forEach(c => { if (c.r && Math.hypot(c.r.x - r.x, c.r.z - r.z) < 30) c.shake = .7; }); break;
    case 'smash': snd(d.type === 'jaca' ? 'splash' : 'coco', d); break; case 'bounce': snd('coco', d, .7); break; case 'shieldbreak': snd('shieldbreak', r); break;
    case 'scored': if (me && d) ui.toast(r.pid, 'Pegou ' + d.name + '!', 'good'); if (d && d.pid && r) ui.toast(d.pid, r.name + ' te acertou', 'bad'); break;
    case 'nitrofull': if (me) { audio.sfx('itemready', { vol: .8 }); ui.toast(r.pid, 'NITRO CHEIO!', 'item'); } break; case 'nitro': if (me) ui.toast(r.pid, 'NITRO!', 'good'); break;
    case 'startboost': ui.toast(r.pid, 'LARGADA TURBO!', 'good'); break; case 'trick': if (me) ui.toast(r.pid, 'MANOBRA!', 'good'); break;
    case 'lap': if (me) audio.sfx('lap'); break;
    case 'finallap': if (me) { ui.final(r.pid); audio.sfx('final'); if (!S.fin) { S.fin = true; audio.finalLap(true); } } break;
    case 'finish': if (me) audio.sfx('finish'); break;
  }
}
const hudOf = r => ({ place: r.place, lap: r.lap, laps: LAPS, item: r.item, uses: r.uses, roll: r.rollT > 0, level: r.level, nt: Math.round((r.nitroT > 0 ? r.nitroT / NITRO.dura : r.nitro >= 1 ? 1 : Math.min(.98, r.nitro)) * 50) / 50, on: r.nitroT > 0, done: r.done });

// ---------- lobby ----------
const plist = () => [...players.values()].map(p => ({ pid: p.pid, name: p.name, char: p.char, ready: p.ready, color: p.color, points: points.get(p.pid) || 0 }));
const leader = () => { for (const p of players.values()) return p.pid; return null; };
function pushState() {
  const L = plist(), lead = leader();
  if (phase === 'lobby') ui.lobby({ ...(room || { code: '····', urls: [], qr: '' }), players: L, track: trackId, tracks: TRACKS });
  for (const p of L) net.send(p.pid, { k: 'state', phase, you: { ...p, leader: p.pid === lead, spectator: phase === 'race' && !players.get(p.pid).racing }, players: L, track: trackId, results: phase === 'results' ? results : undefined });
}
const freeChar = () => { const used = [...players.values()].map(p => p.char); const f = CHARS.filter(c => !used.includes(c.id)); return (f.length ? f : CHARS)[Math.floor(Math.random() * (f.length || CHARS.length))].id; };
function addPlayer(pid, name) {
  let p = players.get(pid); if (p) { p.name = name || p.name; p.gone = false; pushState(); return p; }
  if (players.size >= MAX_PLAYERS) return null; const used = [...players.values()].map(p => p.color), color = PCOLORS.find(c => !used.includes(c));
  p = { pid, name: name || 'Jogador', char: freeChar(), ready: false, color, in: { s: 0, d: 0, b: 0, i: 0, a: 0, x: 0 }, n: -1 }; players.set(pid, p); audio.sfx('join'); pushState(); return p;
}
function dropPlayer(pid) { const p = players.get(pid); if (!p) return; if (phase === 'race' && p.racing) { p.gone = true; const r = p.racing; r.in = { s: 0, d: 0, b: 0, i: r.in.i, a: 0, x: r.in.x }; r.aiTake = true; } else { players.delete(pid); pushState(); } }
net.on('room', r => { room = r; pushState(); });
net.on('join', ({ pid, name }) => { const p = addPlayer(pid, name); if (p && p.racing && phase === 'race') { p.racing.aiTake = false; p.racing.in = p.in; } });
net.on('leave', ({ pid }) => dropPlayer(pid));
net.on('conn', ({ pid, on }) => { const p = players.get(pid); if (!p) return; if (!on) { p.in.s = p.in.d = p.in.b = p.in.a = 0; } if (p.racing && !p.gone) { p.racing.aiTake = !on; p.racing.in = on ? p.in : { ...p.in }; if (on) { p.racing.pi = p.in.i; p.racing.px = p.in.x; } } });
net.on('msg', (pid, d) => {
  const p = players.get(pid); if (!p || !d) return;
  if (d.k === 'in') { if (typeof d.n === 'number') { if (d.n < p.n && p.n - d.n < 1000) return; p.n = d.n; } p.in.s = clamp(+d.s || 0, -1, 1); p.in.d = d.d ? 1 : 0; p.in.b = d.b ? 1 : 0; p.in.a = d.a ? 1 : 0; if (typeof d.x === 'number') p.in.x = d.x; if (typeof d.i === 'number') p.in.i = d.i; return; }
  if (d.k === 'char' && phase === 'lobby' && CHARS.some(c => c.id === d.id)) { p.char = d.id; audio.sfx('click'); pushState(); }
  else if (d.k === 'ready' && phase === 'lobby') { p.ready = !!d.v; if (d.v) audio.sfx('ready'); pushState(); }
  else if (pid !== leader()) return;
  else if (d.k === 'track') pickTrack(d.id); else if (d.k === 'start') askStart(); else if (d.k === 'again' && phase === 'results') askStart(true); else if (d.k === 'lobby') toLobby();
});
function pickTrack(id) { if (phase !== 'lobby' || !TRACK_DEFS[id] || id === trackId) return; trackId = id; audio.sfx('click'); pushState(); clearTimeout(pickTrack.t); pickTrack.t = setTimeout(() => { if (phase === 'lobby') demo(); }, 250); }
function nextTrack() { const i = TRACKS.findIndex(t => t.id === trackId); trackId = TRACKS[(i + 1) % TRACKS.length].id; }
const bots = () => CHARS.map(c => ({ id: 'bot-' + c.id, pid: null, char: c.id, name: c.name, color: c.color }));
function demo() { buildStage(trackId, bots(), { demo: true, skill: .8 }); setCams([{ vp: [0, 0, 1, 1], show: true }]); S.race.phase = 'race'; S.race.laps = 9999; for (let i = 0; i < 240; i++) S.race.step(1 / 60); }
function toLobby() { phase = 'lobby'; results = null; for (const [k, p] of players) { p.racing = null; p.ready = false; if (p.gone) players.delete(k); } for (let i = 0; i < 8; i++) audio.engine(i, null); ui.hideAll(); demo(); audio.finalLap(false); audio.music('menu'); pushState(); applyPace(); }
function startRace() {
  if (phase === 'race') return; const P = [...players.values()].filter(p => !p.gone); if (!P.length) return;
  clearTimeout(pickTrack.t); phase = 'race'; ui.hideAll(); results = null;
  const used = P.map(p => p.char), fill = bots().filter(b => !used.includes(b.char)).concat(bots()).slice(0, RACERS - P.length).sort(() => Math.random() - .5);
  const grid = fill.concat(P.slice().sort(() => Math.random() - .5).map(p => ({ id: p.pid, pid: p.pid, char: p.char, name: p.name, color: p.color })));
  buildStage(trackId, grid, { skill: .55 }); const lay = layout(P.length); setCams([]);
  const cams = []; P.forEach((p, i) => { p.racing = S.race.racers.find(r => r.pid === p.pid); p.in.i = p.in.i || 0; p.racing.in = p.in; p.racing.pi = p.in.i; p.in.x = p.in.x || 0; p.racing.px = p.in.x; cams.push({ r: p.racing, vp: lay[i] }); });
  if (P.length === 3 || P.length === 5 || P.length === 7) cams.push({ vp: layout(P.length + 1)[P.length], show: true }); setCams(cams);
  ui.race({ views: P.map((p, i) => ({ pid: p.pid, name: p.name, color: p.color, char: p.char, x: lay[i][0], y: lay[i][1], w: lay[i][2], h: lay[i][3] })), track: S.track, laps: LAPS });
  audio.finalLap(false); audio.music(trackId); pushState(); S.race.start(); ui.abre((TRACKS.find(t => t.id === trackId) || {}).name || '', ABERTURA); S.endT = null; S.slow = 0; applyPace();
}
function finishRace() {
  const R = S.race; R._places(); let last = R.time; const list = R.order.map((r, i) => { const est = r.done ? r.time : (last = Math.max(last + .4, R.time + (R.laps - r.prog) * S.track.length / 25)); const pts = PTS[i] || 0, key = r.pid || r.id; points.set(key, (points.get(key) || 0) + pts);
    return { place: i + 1, name: r.name, char: r.char, time: est, human: !!r.pid, pid: r.pid || null, color: r.color, points: points.get(key), gain: pts }; });
  results = list; phase = 'results'; for (let i = 0; i < 8; i++) audio.engine(i, null); S.cams = []; setCams([{ vp: [0, 0, 1, 1], show: true }]); ui.hideAll(); ui.results({ list, track: trackId }); audio.finalLap(false); audio.music('results'); for (const p of players.values()) p.ready = false; pushState();
}
const wait = document.createElement('div'); wait.style.cssText = 'position:absolute;left:0;right:0;top:42%;text-align:center;z-index:40;font:italic 800 6vh Mont,sans-serif;text-transform:uppercase;color:#ffc72c;text-shadow:0 .7vh 0 #1a1033;display:none'; wait.textContent = 'Preparando a pista…'; document.body.appendChild(wait);
let asking = false; function askStart(next) { if (asking || phase === 'race') return; asking = true; ui.hideAll(); wait.style.display = 'block'; const t0 = performance.now(), vai = () => { if (!prontos() && performance.now() - t0 < 9000) return setTimeout(vai, 120); asking = false; if (next) nextTrack(); startRace(); wait.style.display = 'none'; if (phase !== 'race') pushState(); }; setTimeout(vai, 60); }
ui.on('start', () => phase === 'results' ? askStart(true) : askStart()); ui.on('track', pickTrack); ui.on('again', () => { if (phase === 'results') askStart(true); }); ui.on('lobby', () => toLobby()); ui.on('click', () => audio.sfx('click')); ui.on('solo', () => { addPlayer('kb', 'Controle'); askStart(); });

// ---------- teclado ----------
const K = {}; const kbIn = () => { const p = players.get('kb'); if (!p) return; p.in.s = (K.ArrowRight || K.KeyD ? 1 : 0) - (K.ArrowLeft || K.KeyA ? 1 : 0); p.in.d = K.Space || K.ShiftLeft || K.ShiftRight ? 1 : 0; p.in.b = K.ArrowDown || K.KeyS ? 1 : 0; p.in.a = K.ArrowUp || K.KeyW ? 1 : 0; }; // setas ou WASD, espaço derrapa, X/Enter usa item, C usa nitro
addEventListener('keydown', e => { audio.unlock(); if (phase === 'race' && players.has('kb')) { if (/Arrow|Space/.test(e.code)) e.preventDefault(); if (!e.repeat && (e.code === 'KeyX' || e.code === 'Enter')) players.get('kb').in.i++; if (!e.repeat && (e.code === 'KeyC' || e.code === 'KeyN')) players.get('kb').in.x++; } if (e.code === 'Escape' && phase !== 'lobby') { players.delete('kb'); toLobby(); } K[e.code] = 1; kbIn(); });
addEventListener('keyup', e => { K[e.code] = 0; kbIn(); }); addEventListener('blur', () => { for (const k in K) K[k] = 0; kbIn(); }); addEventListener('pointerdown', () => audio.unlock());
// ---------- notebook como console ----------
// tela sempre acesa: quem joga usa o celular, então o computador acharia que não tem ninguém
let luz = null, pedindo = false; const acordado = async () => { if (luz || pedindo || document.hidden || !navigator.wakeLock) return; pedindo = true; try { luz = await navigator.wakeLock.request('screen'); luz.addEventListener('release', () => { luz = null; }); } catch (e) { /* tenta de novo no próximo ciclo */ } pedindo = false; };
document.addEventListener('visibilitychange', acordado); setInterval(acordado, 5000); acordado();
const cheia = () => { if (document.fullscreenElement) document.exitFullscreen(); else if (document.documentElement.requestFullscreen) document.documentElement.requestFullscreen().catch(() => {}); };
const bCheia = document.createElement('button'); bCheia.className = 'cheia'; bCheia.innerHTML = 'Tela cheia <b>F</b>'; bCheia.addEventListener('click', () => { cheia(); bCheia.blur(); }); document.body.appendChild(bCheia);
const teclas = document.createElement('div'); teclas.className = 'teclas'; teclas.innerHTML = '<span><b>↑</b> acelera</span><span><b>← →</b> vira</span><span><b>↓</b> freia</span><span><b>Espaço</b> derrapa</span><span><b>X</b> item</span><span><b>C</b> nitro</span>'; document.body.appendChild(teclas);
const barra = () => { bCheia.style.display = phase === 'lobby' && !document.fullscreenElement && document.documentElement.requestFullscreen ? '' : 'none'; teclas.style.display = phase === 'race' && players.has('kb') && S && S.race.time < 7 ? '' : 'none'; };
setInterval(barra, 400); document.addEventListener('fullscreenchange', barra); barra();
addEventListener('keydown', e => { if (e.code === 'KeyF' && !e.repeat && !e.metaKey && !e.ctrlKey) cheia(); });
let curT = 0; const cursor = () => { document.documentElement.style.cursor = ''; clearTimeout(curT); curT = setTimeout(() => { document.documentElement.style.cursor = 'none'; }, 2500); }; addEventListener('mousemove', cursor); cursor();
// o navegador segura o som até alguém clicar ou apertar uma tecla: avisa, e o primeiro Enter só liga o som
const mute = document.createElement('div'); mute.style.cssText = 'position:absolute;left:50%;top:2.2vh;transform:translateX(-50%);z-index:45;background:#1a1033;color:#ffc72c;border:.35vh solid #6a3fff;border-radius:1.6vh;padding:1.2vh 3vh;font:800 2.6vh Mont,sans-serif;display:none'; mute.textContent = 'Clique na tela ou aperte Enter para ligar o som'; document.body.appendChild(mute);
let muteOff = false; const checkMute = () => { if (audio.blocked && audio.tryUnlock) audio.tryUnlock(); mute.style.display = audio.blocked && !muteOff && phase !== 'race' ? 'block' : 'none'; };
setInterval(checkMute, 1500);
addEventListener('keydown', e => { if (mute.style.display === 'block' && (e.key === 'Enter' || e.keyCode === 13)) { muteOff = true; mute.style.display = 'none'; audio.unlock(); e.stopImmediatePropagation(); e.preventDefault(); } }, true);

// ---------- laço ----------
let prev = 0, hudT = 0;
function frame(now) {
  requestAnimationFrame(frame); if (cap30 && now - prev < 29) return; const raw = (now - prev) / 1000; prev = now; if (!S || raw <= 0) return;
  const sn = Math.round(raw * 60) / 60, dt = Math.min(sn > 0 && Math.abs(raw - sn) < .006 ? sn : raw, .1); // passo casado com a tela: movimento sem tremor
  for (const p of players.values()) if (p.racing) p.racing.demo = 0;
  tick(dt); render(dt); adapt(raw);
}
function tick(dt) {
  const R = S.race; for (const r of R.racers) if (r.aiTake) R._ai(r, dt); R.step(dt); syncStage(dt);
  if (phase === 'race') {
    hudT += dt; const send = hudT > .1; if (send) hudT = 0; let slot = 0, all = true;
    for (const p of players.values()) { const r = p.racing; if (!r) continue; if (!r.done && !p.gone) all = false;
      const h = hudOf(r); ui.hud(p.pid, { ...h, time: r.done ? r.time : R.time, wrong: r.wrongT > .8, speedN: Math.abs(r.v) / 28, boost: r.boostT > 0 || r.frevo > 0, dark: r.dark > 0, rev: R.phase === 'count' ? r.rev : null, green: r.green });
      if (slot < 8) audio.engine(slot++, r.done ? null : { speedN: R.phase === 'count' ? r.rev * .5 : Math.abs(r.v) / 28, drift: !!r.drift, boost: r.boostT > 0, air: r.air, off: r.off, level: r.level, throttle: r.in.b || r.spinT || !(r.in.a || r.in.d) ? 0 : clamp(1.15 - r.v / r.top, 0, 1), slope: r.slope || 0 });
      if (r.idle > 1.6 && R.phase === 'race' && Math.abs(r.v) < 4 && !r.aiTake && !(p.dicaT > R.time - 4 && p.dicaT <= R.time)) { p.dicaT = R.time; ui.toast(p.pid, p.pid === 'kb' ? 'SEGURE A SETA PARA CIMA' : 'SEGURE O ACELERADOR', 'item'); }
      if (r.place !== p.lastPlace) { if (p.lastPlace && R.time > 4 && !r.done && players.size <= 2) audio.sfx(r.place < p.lastPlace ? 'place_up' : 'place_down', { vol: .5 }); p.lastPlace = r.place; }
      if (send) { const j = JSON.stringify(h); if (j !== p.lastHud || (p.hudN = (p.hudN || 0) + 1) > 15) { p.lastHud = j; p.hudN = 0; net.send(p.pid, { k: 'hud', ...h, cd: R.phase === 'count' ? (R.clock < 0 ? 0 : R.cd) : null }); } } }
    if (send) ui.minimap(R.racers.map(r => ({ x: r.x, z: r.z, color: r.color, char: r.char, human: !!r.pid })));
    if (all && R.phase === 'race') { S.endT = (S.endT || 0) + dt; if (S.endT > 4.5) finishRace(); }
    else if (R.finishers >= 1 && R.racers.some(r => r.pid && r.done)) { S.slow += dt; if (S.slow > 45) finishRace(); }
  }
}
// ---------- ritmo: decide resolução e 60/30 fps ----------
const views = () => phase === 'race' && S ? S.cams.length : 1, bucket = () => { const n = views(); return n < 2 ? 1 : n < 3 ? 2 : n < 5 ? 4 : 8; }, KEY = 'ladeira-ritmo-4';
let memo = {}; try { memo = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {}
let baixando = 0; const G = { L: [], sum: 0, n: 0, skip: 5, fps: 0, bad: 0 };
function applyPace() { if (fixedS || Q.get('fps')) return; const m = memo[bucket()]; if (post) { usePost = true; post.nivel = 2; } if (m) { resH = m.h; cap30 = m.c; if (post && m.n !== undefined) { usePost = m.n > 0; post.nivel = m.n || 1; } } G.L = []; G.sum = G.n = G.bad = 0; G.skip = 4; resize(); }
function adapt(raw) {
  if (document.hidden || raw > .3) return; if (baixando) { G.L = []; G.sum = G.n = G.bad = 0; G.skip = 2; return; } if (G.skip > 0) { G.skip -= raw; return; } G.sum += raw; G.n++; G.L.push(raw); if (G.sum < 2) return;
  const ms = G.L.sort((a, b) => a - b)[Math.floor(G.L.length * .7)] * 1000; G.fps = Math.round(G.n / G.sum); G.sum = G.n = 0; G.L = []; // decide pelo ritmo da maioria dos quadros: um engasgo isolado não rebaixa a imagem label(); if (fixedS || Q.get('fps')) return;
  const cur = Math.min(resH, nativeH()), i = LV.findIndex(v => v < cur), floor = views() > 4 ? 600 : 720, bad = cap30 ? ms > 36.5 : ms > 19.2; if (!bad) { G.bad = 0; return; } if (++G.bad < 2) return; G.bad = 0; // só age se continuar ruim
  if (usePost && post.nivel > 1) post.nivel = 1; else if (usePost && cur <= 900) usePost = false; else if (i >= 0 && LV[i] >= floor) resH = LV[i]; else if (!cap30) { cap30 = true; resH = isTV ? 900 : 1080; } else if (cur > 600) resH = 600; else return;
  memo[bucket()] = { h: resH, c: cap30, n: usePost ? post.nivel : 0 }; try { localStorage.setItem(KEY, JSON.stringify(memo)); } catch (e) {} G.skip = .8; resize();
}
let lab = null; const medidor = /teste/.test(location.pathname) || Q.has('fps'); function label() { if (!medidor) return; if (!lab) { lab = document.createElement('div'); lab.style.cssText = 'position:absolute;left:10px;bottom:4px;z-index:50;font:700 13px Arial;color:#fff;opacity:.6;pointer-events:none'; document.body.appendChild(lab); } const t = `teste novo · ${H}p · ${cap30 ? 'alvo 30' : 'alvo 60'} · ${G.fps || '--'} qps`; if (lab.textContent !== t) lab.textContent = t; lab.style.display = 'block'; }

// Modelos: um por vez, começando por quem já foi escolhido; versão leve de todos antes das completas. Não baixa durante a corrida, para não engasgar.
const pedidos = new Set(), pausa = ms => new Promise(r => setTimeout(r, ms));
async function baixaModelos() {
  for (let n = 1, erro = 0; ; ) { const esc = [...players.values()].map(p => p.char), i = [...esc.map(c => c + '-leve'), ...EM_3D.map(c => c + '-leve'), ...esc, ...EM_3D].find(c => !pedidos.has(c)); if (!i) return;
    if (phase === 'race') { await pausa(500); continue; } pedidos.add(i);
    baixando = 1; try { await loadHD(i); if ((n === 2 || n === 9) && phase === 'lobby') demo(); n++; } catch (e) { pedidos.delete(i); if (++erro > 20) return console.error(e); baixando = 0; await pausa(1500); } baixando = 0; await pausa(30); }
}
const prontos = () => quality < 2 || [...players.values()].every(p => hdReady(p.char));
const boot = () => { if (boot.ok) return; boot.ok = true; resize(); demo(); audio.music('menu'); pushState(); requestAnimationFrame(t => { prev = t; frame(t); }); if (quality === 2) baixaModelos(); };
if (document.fonts && document.fonts.load) Promise.all([document.fonts.load('40px Lilita'), document.fonts.load('800 40px Mont'), document.fonts.load('italic 800 40px Mont')]).then(boot, boot); setTimeout(boot, 2500); // placas 3D usam a fonte
window.__game = { loadHD, post, nivel(n) { usePost = n > 0; if (post) post.nivel = n || 1; }, get S() { return S; }, get phase() { return phase; }, players, startRace, addPlayer, toLobby, pickTrack, finishRace, tick, render, renderer, stats: () => ({ fps: G.fps, H, W, cap30, quality, usePost, nivel: post && post.nivel, calls: renderer.info.render.calls, tris: renderer.info.render.triangles }) };
