// Som da TV: só toca arquivos prontos de /ladeira/som (gerados em src/audio-studio). Sem síntese em tempo real.
import TAB from '../audio-studio/tabela.js';

const BASE = '/ladeira/som/', FILE = n => BASE + n + '.mp3?v=' + TAB.v;
// volume: 1) resposta ao jogador 2) ameaças 3) carrinho 4) música
const VOL = { hit: 1, boost: .95, go: .95, final: .85, finish: .9, pamonha: .95, apagao: .9, roll: .6, click: .6, hop: .7, place_up: .7, place_down: .6 };
const DUCK = { hit: [.4, .35], boost: [.6, .45], go: [.5, .5], count: [.7, .3], final: [.4, 1], finish: [.35, 1.5], pamonha: [.45, .8], apagao: [.35, 1.1], shieldbreak: [.6, .3] }; // [ganho, segundos]
const FIXED = { count: 1, go: 1, final: 1, finish: 1, lap: 1, frevo: 1, join: 1, ready: 1, place_up: 1, place_down: 1 }; // efeitos com nota: sem variação de tom
const MUS = .44, SFX = .9, ENG = .72, MAXV = 14, MAXENG = 4;
const clamp = (v, a, b) => v < a ? a : v > b ? b : v, num = (v, d) => typeof v === 'number' && v === v ? v : d;

export function createAudio(opts = {}) {
  const AC = typeof window !== 'undefined' && (window.AudioContext || window.webkitAudioContext);
  let ctx = null, dead = false, master, out, music, duck, sfxB, engB, vol = .9, fx = null, off = 0, want = null, cur = null, fast = false, req = 0, duckEnd = 0, duckV = 1;
  const subs = [], live = [], last = {}, eng = [];
  const now = () => ctx.currentTime, running = () => !!ctx && ctx.state === 'running';
  const G = (to, v) => { const g = ctx.createGain(); g.gain.value = v; g.connect(to); return g; };
  const say = () => { const s = api.ready ? 'running' : 'blocked'; if (s === say.s) return; say.s = s; for (const f of subs) { try { f(s); } catch (e) { /* ouvinte com erro não derruba o som */ } } };

  function init() {
    if (ctx) return true; if (dead) return false;
    try {
      ctx = opts.ctx || new AC(); master = ctx.createGain(); master.gain.value = vol;
      const c = ctx.createDynamicsCompressor(); c.threshold.value = -9; c.knee.value = 8; c.ratio.value = 6; c.attack.value = .004; c.release.value = .18; // só segura picos somados
      out = G(ctx.destination, .7); master.connect(c); c.connect(out); // .7 desconta o ganho automático do compressor
      duck = G(master, 1); music = G(duck, MUS); sfxB = G(master, SFX); engB = G(master, ENG);
      ctx.onstatechange = () => { say(); if (running()) startMusic(); };
    } catch (e) { dead = true; ctx = null; return false; }
    load('fx', b => { fx = b; const d = b.getChannelData(0), n = Math.min(d.length, b.sampleRate * .28 | 0); let k = 0, m = 0; for (let i = 0; i < n; i++) if (Math.abs(d[i]) > m) { m = Math.abs(d[i]); k = i; } off = m > .1 ? k / b.sampleRate - TAB.marca : 0; });
    return true;
  }
  function load(n, ok, fail, tries = 0) { // falhou: tenta mais duas vezes e segue em silêncio
    const bad = () => { if (tries < 2) setTimeout(() => load(n, ok, fail, tries + 1), 3000 * (tries + 1)); else if (fail) fail(); };
    try {
      const x = new XMLHttpRequest(); x.open('GET', FILE(n)); x.responseType = 'arraybuffer'; x.onerror = bad;
      x.onload = () => { if (x.status !== 200 || !x.response) return bad(); let p; try { p = ctx.decodeAudioData(x.response, ok, bad); } catch (e) { return bad(); } if (p && p.catch) p.catch(() => {}); };
      x.send();
    } catch (e) { bad(); }
  }

  /* música: um arquivo por vez; o anterior é solto após o esmaecer */
  function stopMusic(t) { if (!cur) return; const c = cur; cur = null; c.g.gain.cancelScheduledValues(now()); c.g.gain.setTargetAtTime(0, now(), t / 3); try { c.s.stop(now() + t * 1.6); } catch (e) { /* já parou */ } c.s.onended = () => { c.s.disconnect(); c.g.disconnect(); c.s.buffer = null; }; }
  function startMusic() {
    if (!ctx || (cur && cur.id === want)) return; stopMusic(.6); const id = want;
    if (!id || !TAB.musica[id] || startMusic.busy === id) return; const my = ++req; startMusic.busy = id;
    load(id, b => {
      if (my !== req) return; startMusic.busy = null; if (want !== id) return;
      const s = ctx.createBufferSource(), g = G(music, 0), a = TAB.pad, t = now() + .03; s.buffer = b; s.loop = true; s.loopStart = a; s.loopEnd = a + TAB.musica[id]; s.playbackRate.value = fast ? 1.1 : 1;
      s.connect(g); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(1, t + .12); s.start(t, a); cur = { id, s, g };
    }, () => { if (my === req) startMusic.busy = null; });
  }
  function dip(v, d) { // abaixa rápido, volta devagar; o mais forte vence
    const t = now(); if (t < duckEnd && v > duckV) return; duckV = v; duckEnd = t + d; const p = duck.gain;
    p.cancelScheduledValues(t); p.setTargetAtTime(v, t, .02); p.setTargetAtTime(1, t + d, .22);
  }

  /* efeitos: fatias do arquivo único */
  function hitFx(name, v, pan, rate) {
    const e = TAB.fx[name]; if (!fx || !e) return; const t = now();
    if (last[name] !== undefined && t - last[name] < .06) return; last[name] = t;
    if (live.length >= MAXV) { const o = live.shift(); o.g.gain.setTargetAtTime(0, t, .015); try { o.s.stop(t + .08); } catch (x) { /* já parou */ } }
    const s = ctx.createBufferSource(), g = G(sfxB, v); s.buffer = fx; s.playbackRate.value = rate; let tail = s;
    if (pan && ctx.createStereoPanner) { tail = ctx.createStereoPanner(); tail.pan.value = clamp(pan, -1, 1); s.connect(tail); }
    tail.connect(g); s.start(t, e[0] + off, e[1]); const o = { s, g }; live.push(o);
    s.onended = () => { const i = live.indexOf(o); if (i >= 0) live.splice(i, 1); s.disconnect(); if (tail !== s) tail.disconnect(); g.disconnect(); };
  }

  /* carrinho: camadas em laço que nascem e somem conforme o uso */
  function layer(e, k, vol, rate, T, slot) {
    let l = e.l[k]; const t = now();
    if (!l) {
      if (vol < .004) return; const b = TAB.laco[k]; l = e.l[k] = { s: ctx.createBufferSource(), g: G(k === 'raspa' ? e.p : e.f, 0), quiet: 0 }; l.s.buffer = fx; l.s.loop = true; l.s.loopStart = b[0] + .06 + off; l.s.loopEnd = l.s.loopStart + b[1];
      l.s.playbackRate.value = rate; l.s.connect(l.g); l.s.start(t, l.s.loopStart + b[1] * (slot * .29 % 1));
    }
    l.g.gain.setTargetAtTime(vol, t, T); l.s.playbackRate.setTargetAtTime(rate, t, .07);
    if (vol >= .004) l.quiet = 0; else if (!l.quiet) l.quiet = t; else if (t - l.quiet > 1.5) { kill(l, 0); e.l[k] = null; }
  }
  function kill(l, d) { try { l.s.stop(now() + d); } catch (e) { /* já parou */ } l.s.onended = () => { l.s.disconnect(); l.g.disconnect(); }; }
  function engine(slot, st) {
    let e = eng[slot];
    if (!st) { if (!e) return; eng[slot] = null; e.p.gain.cancelScheduledValues(now()); e.p.gain.setTargetAtTime(0, now(), .07); for (const k in e.l) if (e.l[k]) kill(e.l[k], .5); setTimeout(() => { e.p.disconnect(); e.f.disconnect(); }, 700); return; }
    if (!fx || !running()) return; const t = now(), v = clamp(num(st.speedN, 0), 0, 1.6), u = Math.min(1, v);
    let n = 0; for (const x of eng) if (x) n++;
    if (!e) {
      if (n >= MAXENG) return; n++; e = eng[slot] = { p: G(engB, 1), f: ctx.createBiquadFilter(), l: {}, at: 0, v, acc: 0, air: false, go: 0, br: 0, still: v < .05 };
      e.f.type = 'lowpass'; e.f.Q.value = .4; e.f.frequency.value = 600; e.f.connect(e.p);
    }
    const dt = t - e.at; if (dt < .045) return; e.at = t;
    const d = dt < .5 ? (v - e.v) / dt : 0; e.acc += (clamp(d * 2.2, -1, 1) - e.acc) * .3; // aceleração sentida
    const thr = st.throttle === undefined ? (e.acc > .08 ? 1 : 0) : clamp(st.throttle, 0, 1), push = clamp(Math.max(0, e.acc) * .75 + thr * .25 * (1 - u), 0, 1), share = Math.pow(n, -.6), lv = clamp(st.level | 0, 0, 3), sl = clamp(num(st.slope, 0), -1, 1), air = !!st.air, of = !!st.off && !air;
    if (v < .04) e.still = true;
    else if (e.still && v > .06 && thr > .3) { e.still = false; if (t - e.go > 2.5) { e.go = t; hitFx('_larga', .75 * share, 0, .97 + Math.random() * .06); } } // arrancada: dois empurrões de pé
    if (e.v < .72 && v >= .72 && t - e.br > 4 && !air) { e.br = t; hitFx('_folego', .6 * share, 0, 1); } // embalou
    e.v = v;
    // esforço: no começo o ronco pesa; embalado, aço e vento tomam conta e o timbre abre
    const roll = air || v < .015 ? 0 : (.2 + .55 * Math.pow(u, .6) + .22 * push) * (of ? .45 : 1) * share, steel = air || of ? 0 : (Math.pow(u, 1.5) * .5 + push * .14) * (st.boost ? 1.15 : 1) * share;
    const rate = .55 + .85 * Math.pow(u, .85) + Math.max(0, v - 1) * .35 + push * .1 + (st.boost ? .12 : 0) + slot * .017, T = air ? .03 : .07;
    layer(e, 'rolar', roll, rate, T, slot); layer(e, 'aco', steel, rate * .98, T, slot);
    layer(e, 'terra', of ? (.18 + 1 * Math.min(1, u * 1.4)) * share * (v < .03 ? 0 : 1) : 0, .7 + .45 * u, .04, slot);
    layer(e, 'vento', (u * u * .3 + (st.boost ? .28 : 0) + (air ? .16 + .2 * u : 0) + Math.max(0, -sl) * u * .1) * share, .7 + .5 * u + (st.boost ? .2 : 0) + (air ? .12 : 0), .1, slot);
    layer(e, 'raspa', st.drift && !air ? (.42 + .07 * lv) * (of ? .5 : 1) * share : 0, [.88, 1, 1.14, 1.3][lv] + u * .06, .05, slot); // cada nível do mini-turbo sobe um degrau
    e.f.frequency.setTargetAtTime(clamp(650 + 4200 * Math.pow(u, 1.4) + push * 900 + (st.boost ? 2200 : 0) + (air ? 900 : 0), 500, 8500), t, .08);
  }

  function resume() { if (!init()) return; if (ctx.state !== 'running' && ctx.resume) { try { const p = ctx.resume(); if (p && p.then) p.then(say, () => {}); } catch (e) { /* ainda bloqueado */ } } say(); startMusic(); }
  const api = {
    unlock: resume, tryUnlock: resume,
    music(id) { id = id || null; if (id === want && (cur || !ctx || startMusic.busy === id)) return; want = id; fast = false; if (startMusic.busy !== id) { req++; startMusic.busy = null; } if (ctx) startMusic(); },
    finalLap(b) { fast = !!b; if (cur) cur.s.playbackRate.setTargetAtTime(fast ? 1.1 : 1, now(), .25); },
    sfx(name, o = {}) {
      if (!running() || name[0] === '_') return; const v = clamp(num(o.vol, 1), 0, 1.5);
      hitFx(name, v * (VOL[name] || .8), num(o.pan, 0), num(o.rate, 1) * (FIXED[name] ? 1 : .955 + Math.random() * .09)); if (DUCK[name] && v > .35 && fx) dip(1 - (1 - DUCK[name][0]) * Math.min(1, v), DUCK[name][1]);
    },
    engine, setVolume(v) { vol = clamp(num(v, .9), 0, 1); if (ctx) master.gain.setTargetAtTime(vol, now(), .03); },
    onState(f) { subs.push(f); return () => { const i = subs.indexOf(f); if (i >= 0) subs.splice(i, 1); }; }, // f('running'|'blocked')
    get ready() { return running(); }, get blocked() { return !dead && !!(AC || opts.ctx) && !running(); },
    get _dbg() { return { ctx, out, duck, fx: !!fx, off, live: live.length, cur: cur && cur.id, eng: eng.map(e => e && Object.keys(e.l).filter(k => e.l[k])) }; }, _names: Object.keys(TAB.fx).filter(k => k[0] !== '_'),
  };
  return api;
}
