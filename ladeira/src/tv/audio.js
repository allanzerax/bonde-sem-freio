// Áudio 100% sintetizado. Timbres são gerados uma vez em JS (buffers) e tocados com playbackRate: barato até em TV.
// Todas as músicas são composições originais, escritas em notação própria logo abaixo.
const SR = 32000, TAU = Math.PI * 2;
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;

/* ---------- síntese ---------- */
let seed = 7;
const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 1073741823.5 - 1; };
const mk = (dur, fn) => { const n = Math.floor(dur * SR), a = new Float32Array(n); for (let i = 0; i < n; i++) a[i] = fn(i / SR, i); return a; };
const env = (t, a, d) => (t < a ? t / a : Math.exp(-(t - a) / d));
const lp = (k) => { let y = 0; return x => (y += k * (x - y)); };
const hp = (k) => { const f = lp(k); return x => x - f(x); };
// filtro de estado variável: devolve função (x, freq) -> passa-banda
const svf = (q, mode) => { let l = 0, b = 0; return (x, f) => { const g = Math.min(0.9, 2 * Math.sin(Math.PI * Math.min(f, SR / 6.5) / SR)); l += g * b; const h = x - l - q * b; b += g * h; return mode === 'l' ? l : mode === 'h' ? h : b; }; };
const osc = () => { let p = 0; return (f, shape) => { p += f / SR; p -= Math.floor(p); return shape === 'saw' ? 2 * p - 1 : shape === 'sq' ? (p < 0.5 ? 1 : -1) : shape === 'tri' ? 4 * Math.abs(p - 0.5) - 1 : Math.sin(p * TAU); }; };
const fin = (a, peak) => { // normaliza e apaga as pontas para não estalar
  let m = 1e-6; for (const v of a) m = Math.max(m, Math.abs(v));
  const k = (peak || 0.9) / m, n = a.length, f = Math.min(400, n >> 2);
  for (let i = 0; i < n; i++) a[i] *= k * Math.min(1, (n - 1 - i) / f);
  return a;
};
const hz = m => 440 * Math.pow(2, (m - 69) / 12);
const seqNotes = (notes, step, dur, voice) => { // mini-arpejos dos efeitos
  const total = step * (notes.length - 1) + dur, a = new Float32Array(Math.ceil(total * SR));
  notes.forEach((n, j) => { const o = osc(), o2 = osc(), off = Math.floor(j * step * SR), len = Math.floor(dur * SR);
    for (let i = 0; i < len && off + i < a.length; i++) { const t = i / SR; a[off + i] += voice(o, o2, hz(n), t) * env(t, 0.004, dur * 0.28); } });
  return a;
};
const bell = (o, o2, f) => o(f) * 0.7 + o2(f * 2.01) * 0.3;
const chip = (o, o2, f) => o(f, 'tri') * 0.7 + o2(f * 2, 'sq') * 0.14;

const DRUM = {
  surdo: () => { const o = osc(); return mk(0.55, t => o(56 + 60 * Math.exp(-t * 40)) * env(t, 0.002, 0.17)); },
  surdo2: () => { const o = osc(); return mk(0.4, t => o(78 + 50 * Math.exp(-t * 45)) * env(t, 0.002, 0.1)); },
  kick: () => { const o = osc(), l = lp(0.3); return mk(0.32, t => Math.tanh(1.8 * o(46 + 170 * Math.exp(-t * 48)) * env(t, 0.001, 0.09)) + l(rnd()) * 0.3 * Math.exp(-t * 300)); },
  boom: () => { const o = osc(); return mk(0.6, t => Math.tanh(2.2 * o(44 + 95 * Math.exp(-t * 26)) * env(t, 0.001, 0.19))); },
  alfaia: () => { const o = osc(), o2 = osc(), l = lp(0.12); return mk(0.5, t => o(66 + 46 * Math.exp(-t * 30)) * env(t, 0.002, 0.14) + o2(151) * 0.3 * env(t, 0.001, 0.05) + l(rnd()) * 0.9 * Math.exp(-t * 90)); },
  zab: () => { const o = osc(); return mk(0.42, t => o(70 + 38 * Math.exp(-t * 34)) * env(t, 0.002, 0.13)); },
  bacalhau: () => { const h = hp(0.35), o = osc(); return mk(0.09, t => (h(rnd()) * 0.8 + o(330) * 0.4) * Math.exp(-t * 60)); },
  caixa: () => { const h = hp(0.25), o = osc(); return mk(0.17, t => h(rnd()) * env(t, 0.001, 0.04) + o(205) * 0.5 * Math.exp(-t * 45)); },
  clap: () => { const f = svf(0.5); return mk(0.24, t => { const e = t < 0.03 ? Math.exp(-(t % 0.01) * 260) : Math.exp(-(t - 0.03) * 22); return f(rnd(), 1500) * e; }); },
  tamb: () => { const o = osc(), o2 = osc(); return mk(0.08, t => (o(690) + 0.6 * o2(1130) + rnd() * 0.4 * Math.exp(-t * 500)) * Math.exp(-t * 65)); },
  shaker: () => { const f = svf(0.8, 'h'); return mk(0.08, t => f(rnd(), 4300) * env(t, 0.014, 0.017)); },
  hat: () => { const f = hp(0.6); return mk(0.06, t => f(rnd()) * Math.exp(-t * 85)); },
  tri: () => { const o = osc(), o2 = osc(), o3 = osc(); return mk(0.5, t => (o(3960) + 0.7 * o2(6270) + 0.4 * o3(8850)) * env(t, 0.001, 0.11)); },
  tric: () => { const o = osc(), o2 = osc(); return mk(0.06, t => (o(3960) + 0.7 * o2(6270)) * Math.exp(-t * 90)); },
  ago1: () => { const o = osc(), o2 = osc(); return mk(0.28, t => (o(885) + 0.55 * o2(1490)) * env(t, 0.001, 0.05)); },
  ago2: () => { const o = osc(), o2 = osc(); return mk(0.28, t => (o(662) + 0.55 * o2(1117)) * env(t, 0.001, 0.055)); },
  cuica: () => { const o = osc(), f = svf(0.25); return mk(0.26, t => { const p = 430 + 330 * Math.sin(Math.min(1, t / 0.2) * Math.PI); return (f(o(p, 'saw'), p * 1.5) + rnd() * 0.05) * Math.sin(Math.min(1, t / 0.25) * Math.PI); }); },
  zap: () => { const o = osc(); return mk(0.16, t => o(180 + 1500 * Math.exp(-t * 38), 'sq') * Math.exp(-t * 26)); },
  crash: () => { const h = hp(0.5); return mk(1.3, t => h(rnd()) * env(t, 0.002, 0.33)); },
};
// timbres melódicos em Dó4 (60), tocados por taxa
const TONE = {
  bass: { base: 36, len: 0.9, f: () => { const o = osc(), o2 = osc(), v = svf(0.7, 'l'); return mk(1.1, t => v(o(65.4, 'saw') * 0.6 + o2(65.4) * 0.9, 180 + 900 * Math.exp(-t * 9)) * env(t, 0.004, 0.5)); } },
  sub: { base: 36, f: () => { const o = osc(), o2 = osc(), v = svf(0.4, 'l'); return mk(1.1, t => Math.tanh(1.6 * v(o(65.4, 'sq') * 0.5 + o2(65.8, 'saw') * 0.6, 160 + 1500 * Math.exp(-t * 14))) * env(t, 0.004, 0.6)); } },
  viola: { base: 60, f: () => { // corda dedilhada (Karplus-Strong)
    const n = Math.round(SR / 261.63), b = new Float32Array(n), l = lp(0.55); for (let i = 0; i < n; i++) b[i] = l(rnd()); let p = 0;
    return mk(1.2, t => { const q = (p + 1) % n, v = b[p]; b[p] = (b[p] + b[q]) * 0.4975; p = q; return v * env(t, 0.001, 0.6); }); } },
  sanfona: { base: 60, f: () => { const o = osc(), o2 = osc(), o3 = osc(), v = svf(0.6, 'l'); return mk(1.6, t => v(o(261.6, 'sq') * 0.4 + o2(263.4, 'saw') * 0.45 + o3(523.9, 'saw') * 0.25, 2300) * Math.min(1, t / 0.025) * (0.88 + 0.12 * Math.sin(t * 34))); } },
  flauta: { base: 72, f: () => { const o = osc(), o2 = osc(), v = svf(0.5); return mk(1.6, t => { const f = 523.25 * (1 + 0.006 * Math.sin(t * 33) * Math.min(1, t * 3)); return (o(f) + 0.18 * o2(f * 2) + v(rnd(), 1700) * (0.1 + 0.5 * Math.exp(-t * 40))) * Math.min(1, t / 0.03); }); } },
  metal: { base: 60, f: () => { const o = osc(), o2 = osc(), v = svf(0.65, 'l'); return mk(1.4, t => v(o(261.6, 'saw') + o2(262.9, 'saw') * 0.8, 700 + 2300 * Math.min(1, t / 0.05) * Math.exp(-t * 1.8)) * Math.min(1, t / 0.018)); } },
  lead: { base: 72, f: () => { const o = osc(), o2 = osc(), v = svf(0.55, 'l'); return mk(1.6, t => { const f = 523.25 * (1 + 0.005 * Math.sin(t * 36) * Math.min(1, t * 4)); return v(o(f, 'sq') * 0.5 + o2(f * 1.006, 'saw') * 0.5, 3000) * Math.min(1, t / 0.008); }); } },
  plim: { base: 72, f: () => { const o = osc(), o2 = osc(), m = osc(); return mk(0.8, t => (o(523.25) + 0.35 * m(1571) * Math.exp(-t * 16) + 0.25 * o2(1046.5) * Math.exp(-t * 6)) * env(t, 0.002, 0.16)); } },
  pad: { base: 60, f: () => { const o = [osc(), osc(), osc()], v = svf(1, 'l'); return mk(2.6, t => v(o[0](261, 'saw') + o[1](262.6, 'saw') + o[2](130.4, 'saw'), 900) * Math.min(1, t / 0.25)); } },
};

/* ---------- efeitos ---------- */
const SFX = {
  count: () => seqNotes([67], 0.1, 0.4, (o, o2, f) => o(f, 'tri') + o2(f * 2) * 0.4),
  go: () => { const a = seqNotes([72, 79, 84], 0.012, 1, (o, o2, f) => o(f, 'tri') * 0.6 + o2(f * 1.004, 'saw') * 0.22), h = hp(0.3); for (let i = 0; i < a.length; i++) a[i] += h(rnd()) * 0.35 * Math.exp(-i / SR * 14); return a; },
  boost: () => { const f = svf(0.45), o = osc(); return mk(1.0, t => f(rnd(), 350 + 3600 * Math.min(1, t * 4) * Math.exp(-t * 1.4)) * env(t, 0.03, 0.3) * 1.3 + o(110 + 330 * Math.min(1, t * 3), 'saw') * 0.22 * env(t, 0.02, 0.2)); },
  mini1: () => seqNotes([76, 83], 0.045, 0.2, chip), mini2: () => seqNotes([79, 86, 91], 0.045, 0.24, chip), mini3: () => seqNotes([81, 88, 93, 100], 0.045, 0.34, chip),
  hop: () => { const o = osc(); return mk(0.15, t => o(240 + 1700 * t) * env(t, 0.004, 0.04)); },
  land: () => { const o = osc(), l = lp(0.2), b = svf(0.1); return mk(0.3, t => { const n = rnd(); return o(80 + 80 * Math.exp(-t * 40)) * Math.exp(-t * 18) + l(n) * 0.8 * Math.exp(-t * 28) + b(n, 2400) * 0.12 * Math.exp(-t * 22); }); },
  bump: () => { const o = osc(), l = svf(0.3); return mk(0.24, t => o(150 * Math.exp(-t * 6) + 50) * Math.exp(-t * 22) + l(rnd(), 900) * 0.7 * Math.exp(-t * 34)); },
  hit: () => { const o = osc(), l = svf(0.35), w = osc(); return mk(0.75, t => l(rnd(), 1300) * 1.2 * Math.exp(-t * 28) + o(140 * Math.exp(-t * 8) + 45) * Math.exp(-t * 11) + w(620 + 260 * Math.sin(t * 44) - 420 * t, 'tri') * 0.34 * env(t, 0.05, 0.22)); },
  box: () => { const a = seqNotes([84, 88, 91, 96], 0.05, 0.3, bell), h = hp(0.4); for (let i = 0; i < a.length; i++) { const t = i / SR; a[i] = a[i] * 0.6 + h(rnd()) * 0.7 * Math.exp(-t * 32); } return a; },
  roll: () => { const o = osc(); return mk(0.05, t => o(1250, 'tri') * Math.exp(-t * 90)); },
  itemready: () => seqNotes([79, 84, 88], 0.06, 0.4, bell),
  throw: () => { const f = svf(0.3); return mk(0.32, t => f(rnd(), 700 + 2600 * Math.sin(Math.min(1, t / 0.3) * Math.PI)) * Math.sin(Math.min(1, t / 0.32) * Math.PI)); },
  coco: () => { const a = mk(0.5, () => 0); [0, 0.11, 0.2, 0.28].forEach((d, j) => { const o = osc(), o2 = osc(); for (let i = Math.floor(d * SR), k = 0; i < a.length; i++, k++) { const t = k / SR; a[i] += (o(410 + j * 45) + 0.6 * o2(905 + j * 60)) * Math.exp(-t * 55) * (1 - j * 0.18); } }); return a; },
  chinelo: () => { const f = svf(0.3), g = hp(0.3); return mk(0.62, t => { const n = rnd(); return f(n, 900 + 700 * Math.sin(t * 60)) * 0.6 * Math.min(1, t * 8) * (t < 0.42 ? 1 : 0) + (t > 0.42 ? g(n) * 1.6 * Math.exp(-(t - 0.42) * 55) : 0); }); },
  jaca: () => { const f = svf(0.18, 'l'), o = osc(); return mk(0.55, t => f(rnd(), 260 + 900 * Math.exp(-t * 9) * (1 + 0.6 * Math.sin(t * 95))) * env(t, 0.004, 0.13) + o(190 * Math.exp(-t * 9) + 60) * 0.7 * Math.exp(-t * 13)); },
  splash: () => { const f = svf(0.4), o = osc(); return mk(0.8, t => f(rnd(), 1500 * Math.exp(-t * 2) + 500) * env(t, 0.02, 0.18) + o(500 + 700 * ((t * 11) % 1)) * 0.16 * Math.exp(-t * 6)); },
  shield: () => { const a = seqNotes([69, 76, 81], 0.05, 0.6, bell), f = svf(0.3); for (let i = 0; i < a.length; i++) { const t = i / SR; a[i] += f(rnd(), 500 + 4000 * t) * 0.6 * env(t, 0.06, 0.08); } return a; },
  shieldbreak: () => { const h = hp(0.5), a = seqNotes([98, 91, 95, 86, 80], 0.035, 0.25, bell); for (let i = 0; i < a.length; i++) a[i] = a[i] * 0.5 + h(rnd()) * 0.7 * Math.exp(-i / SR * 17); return a; },
  pamonha: () => { // buzina de alto-falante + onda grave; sem voz
    const o = osc(), o2 = osc(), f = svf(0.35), l = svf(0.3, 'l'), b = osc(); return mk(1.25, t => { const p = t < 0.16 ? 440 : t < 0.32 ? 554 : 659, g = t < 0.62 ? 1 : Math.exp(-(t - 0.62) * 12);
      return f(Math.tanh(3 * (o(p, 'saw') + o2(p * 1.01, 'sq'))), 1300) * 0.55 * g + (t > 0.3 ? (b(38 + 90 * Math.exp(-(t - 0.3) * 9)) + l(rnd(), 380) * 0.7) * Math.exp(-(t - 0.3) * 4.5) : 0); }); },
  apagao: () => { const o = osc(), o2 = osc(), h = svf(0.3); return mk(1.5, t => (t < 0.16 ? h(rnd(), 3000) * 0.9 * (Math.sin(t * 210) > 0 ? 1 : 0.1) : 0) + (o(330 * Math.exp(-t * 2.3) + 28, 'saw') * 0.4 + o2(332 * Math.exp(-t * 2.3) + 28, 'sq') * 0.2) * env(t, 0.02, 0.5)); },
  frevo: () => seqNotes([74, 78, 81, 86, 83, 86, 90, 93], 0.075, 0.26, (o, o2, f) => o(f, 'saw') * 0.35 + o2(f * 1.005, 'sq') * 0.25),
  lap: () => seqNotes([76, 81, 85], 0.09, 0.5, bell),
  final: () => seqNotes([69, 69, 76, 69, 76, 81, 88], 0.095, 0.55, (o, o2, f) => o(f, 'saw') * 0.35 + o2(f * 1.006, 'saw') * 0.3),
  finish: () => seqNotes([72, 76, 79, 76, 79, 84, 88, 91, 96], 0.1, 0.9, (o, o2, f) => o(f, 'tri') * 0.6 + o2(f * 1.004, 'saw') * 0.22),
  click: () => { const o = osc(); return mk(0.06, t => o(900 - 4000 * t, 'tri') * Math.exp(-t * 75)); },
  join: () => seqNotes([67, 74, 79], 0.07, 0.35, chip), ready: () => seqNotes([79, 86], 0.08, 0.35, bell),
  place_up: () => seqNotes([81, 86], 0.055, 0.18, chip), place_down: () => seqNotes([74, 69], 0.065, 0.18, chip),
};
const SFXVOL = { hit: 1.15, jaca: 1.1, splash: 1, roll: 0.35, click: 0.5, place_up: 0.45, place_down: 0.4, hop: 0.4, bump: 0.8, land: 0.95, mini1: 0.55, mini2: 0.6, mini3: 0.7, throw: 0.7, count: 0.9 };

/* ---------- partituras ----------
 Compasso = 16 passos. Percussão: string de 16 (x forte, o fraco, . pausa), pode ter 2 compassos.
 Melodia: lista de compassos; cada um "passo:nota:duração". Acorde: nome -> notas. */
const N = { C: 0, 'C#': 1, D: 2, Eb: 3, E: 4, F: 5, 'F#': 6, G: 7, 'G#': 8, A: 9, Bb: 10, B: 11 };
const midi = s => { const m = /^([A-G](?:#|b)?)(\d)$/.exec(s); return N[m[1]] + 12 * (+m[2] + 1); };
const Q = { '': [0, 4, 7], m: [0, 3, 7], 7: [0, 4, 7, 10], m7: [0, 3, 7, 10], M7: [0, 4, 7, 11], m6: [0, 3, 7, 9], 6: [0, 4, 7, 9], sus: [0, 5, 7] };
const chord = s => { const m = /^([A-G](?:#|b)?)(.*)$/.exec(s); return { r: N[m[1]], q: Q[m[2]] }; };
const S = {
  menu: { bpm: 102, sw: 0.12, lead: 'plim', comp: 'viola', bassI: 'bass', lv: 0.5,
    drums: { surdo: '........x.......', surdo2: 'x...........o...', tamb: 'x.x..x.x.x..x.x.', shaker: 'xooxxooxxooxxoox', ago1: 'x.....x...x.....', ago2: '...x........x...' },
    compP: 'x..x..x...x..x..', bassP: '0:0:3 6:7:2 8:0:3 14:7:2',
    A: { ch: 'DM7 Bm7 Em7 A7 F#m7 Bm7 G6 A7', m: ['0:F#5:2 3:A5:2 6:E5:3 11:D5:2', '2:D5:2 5:F#5:2 8:B4:5', '0:E5:2 3:G5:2 6:D5:3 11:B4:2', '2:C#5:2 5:E5:2 8:A4:3 13:C#5:3', '0:A5:3 4:C#6:2 7:A5:2 10:F#5:3', '2:D5:2 5:F#5:3 10:B5:4', '0:B5:2 3:G5:2 6:E5:2 9:D5:2 12:B4:3', '0:C#5:3 4:E5:2 7:G5:2 10:A5:5'] },
    B: { ch: 'GM7 A7 F#m7 Bm7 Em7 A7 DM7 A7', m: ['0:B5:6 8:A5:2 11:G5:2', '0:A5:5 7:G5:2 10:E5:4', '0:F#5:6 8:E5:2 11:C#5:2', '0:D5:8', '2:E5:2 5:G5:2 8:B5:2 11:D6:3', '2:C#6:2 5:A5:2 8:G5:2 11:E5:3', '0:F#5:2 3:D5:2 6:A5:6', ''] } },
  results: { bpm: 118, sw: 0.1, lead: 'metal', comp: 'viola', bassI: 'bass', lv: 0.42,
    drums: { surdo: '....x.......x...', surdo2: 'x.......x.....o.', caixa: 'x.oox.oxo.oxx.oo', tamb: 'x.x.xx.x.x.xx.x.', shaker: 'xoxoxoxoxoxoxoxo', ago1: 'x...x.......x...', ago2: '......x...x.....' },
    compP: 'x.x..x.xx.x..x..', bassP: '0:0:3 4:7:2 8:0:3 12:7:3',
    A: { ch: 'F Bb F C7 Dm Bb C7 F', m: ['0:C5:2 2:F5:2 4:A5:3 8:C6:3 12:A5:3', '0:Bb5:3 4:A5:2 6:G5:2 8:F5:5', '0:A5:2 2:F5:2 4:C5:3 8:F5:3 12:A5:3', '0:G5:6 8:E5:2 10:G5:2 12:Bb5:3', '0:A5:3 4:D6:3 8:C6:2 10:A5:2 12:F5:3', '0:D5:2 2:F5:2 4:Bb5:4 10:A5:2 12:G5:3', '0:C6:3 4:Bb5:2 6:G5:2 8:E5:2 10:G5:2 12:C6:3', '0:F5:3 4:C6:2 7:F6:6'] },
    B: { ch: 'Bb C7 Am Dm Bb C7 F F', m: ['0:D6:4 6:Bb5:2 8:D6:4', '0:E5:2 2:G5:2 4:C6:6', '0:C6:4 6:A5:2 8:E5:4', '0:F5:2 2:A5:2 4:D6:6', '0:D6:3 4:C6:3 8:Bb5:3 12:G5:3', '0:C6:3 4:G5:3 8:E5:3 12:G5:3', '0:A5:2 2:C6:2 4:F6:8', ''] } },
  orla: { bpm: 128, sw: 0.14, lead: 'flauta', comp: 'viola', bassI: 'bass', lv: 0.5, second: 'metal',
    drums: { surdo: '........x.......', surdo2: 'x.....o.......o.', caixa: 'o..xo..xo.x.o..x', tamb: 'x.x.x.xx.x.x.xx.', shaker: 'xooxxooxxooxxoox', ago1: 'x..x......x.....', ago2: '......x.....x...', cuica: '............x...|....x.x.........' },
    compP: 'x..x..x.x..x..x.', bassP: '0:0:2 3:0:2 6:7:2 8:0:3 11:7:2 14:12:2',
    A: { ch: 'GM7 E7 Am7 D7 Bm7 E7 Am7 D7', m: ['0:D5:2 2:B5:3 6:A5:2 9:G5:2 12:F#5:3', '2:G#5:2 5:B5:2 8:E5:6', '0:E5:2 2:C6:3 6:B5:2 9:A5:2 12:G5:3', '2:F#5:2 5:A5:2 8:D5:4 14:D5:2', '0:F#5:3 4:A5:2 7:B5:2 10:D6:5', '0:B5:2 3:G#5:2 6:E5:2 9:F#5:2 12:G#5:3', '0:A5:2 3:C6:2 6:E6:3 10:C6:2 13:A5:2', '0:F#5:2 3:A5:2 6:C6:2 9:B5:2 12:A5:3'] },
    B: { ch: 'CM7 D7 Bm7 Em7 CM7 D7 GM7 D7', m: ['0:E6:5 6:D6:2 9:B5:2 12:G5:3', '0:A5:5 6:B5:2 9:A5:2 12:F#5:3', '0:D6:5 6:B5:2 9:A5:2 12:F#5:3', '0:G5:8 11:B5:2 14:D6:2', '0:E6:2 3:E6:2 6:D6:2 9:B5:2 12:C6:3', '0:D6:2 3:D6:2 6:C6:2 9:A5:2 12:F#5:3', '0:G5:3 4:B5:3 8:D6:7', ''] } },
  arraial: { bpm: 134, sw: 0.06, lead: 'sanfona', comp: 'viola', bassI: 'bass', lv: 0.36, second: 'flauta',
    drums: { zab: 'x..x..x...x.....|x..x..x...x...x.', bacalhau: '....x.......x.x.', tri: '..x...x...x...x.', tric: 'xx.xxx.xxx.xxx.x', shaker: 'x...x...x...x...', ago1: '|............x.x.' },
    compP: '..x...x...x...x.', bassP: '0:0:3 3:0:3 6:7:4 10:12:3 14:7:2',
    A: { ch: 'A A G A D A G A', m: ['0:A4:1 1:C#5:1 2:E5:2 4:G5:1 5:F#5:1 6:E5:2 8:C#5:2 11:E5:2 14:E5:2', '0:G5:1 1:F#5:1 2:E5:2 4:C#5:2 6:A4:5', '0:B4:1 1:D5:1 2:G5:2 4:F#5:1 5:G5:1 6:D5:2 8:B4:2 11:D5:2 14:D5:2', '0:E5:1 1:D5:1 2:C#5:2 4:E5:2 6:A5:5', '0:A5:2 2:F#5:2 4:D5:2 6:F#5:3 10:A5:1 11:G5:1 12:F#5:3', '0:E5:2 2:C#5:2 4:A4:2 6:C#5:3 10:E5:1 11:F#5:1 12:G5:3', '0:G5:1 1:F#5:1 2:D5:2 4:B4:1 5:D5:1 6:G5:3 10:F#5:2 12:D5:3', '0:C#5:1 1:E5:1 2:A5:6'] },
    B: { ch: 'D D A A G D E7 A', m: ['0:D5:3 3:F#5:3 6:A5:6 14:B5:2', '0:A5:3 3:F#5:3 6:D5:6', '0:C#5:3 3:E5:3 6:A5:6 14:B5:2', '0:G5:3 3:E5:3 6:C#5:6', '0:B5:2 2:G5:2 4:D5:2 6:B5:3 10:A5:2 12:G5:3', '0:A5:2 2:F#5:2 4:D5:2 6:A5:3 10:F#5:2 12:D5:3', '0:G#5:1 1:B5:1 2:E5:2 4:G#5:1 5:B5:1 6:D6:3 10:B5:2 12:G#5:3', '0:A5:4 6:E5:2 8:A5:5'] } },
  mata: { bpm: 114, sw: 0.05, lead: 'flauta', comp: 'plim', bassI: 'sub', lv: 0.5, pad: true, second: 'lead',
    drums: { alfaia: 'x..x..x...x..x..|x..x..x..xx..x..', boom: 'x...............', caixa: 'o.oxo.oxo.oxo.xx', ago1: 'x.x..x......x...', ago2: '........x.x....x', shaker: 'x.oox.oox.oox.oo', clap: '....x.......x...' },
    compP: 'x.xx.xx.x.xx.xx.', arp: true, bassP: '0:0:3 3:0:2 6:0:2 10:7:2 13:10:2',
    A: { ch: 'Dm Dm Bb C Dm Dm Gm A7', m: ['0:A5:4 6:F5:2 8:G5:2 11:E5:2 14:D5:2', '0:D5:8 11:F5:2 14:G5:2', '0:Bb5:4 6:A5:2 8:F5:2 11:D5:2 14:F5:2', '0:G5:5 6:E5:2 9:C5:5', '0:A5:3 4:D6:3 8:C6:2 11:A5:2 14:G5:2', '0:F5:3 4:A5:3 8:D5:6', '0:G5:2 3:Bb5:2 6:D6:3 10:C6:2 13:Bb5:2', '0:A5:4 6:G5:2 9:E5:2 12:C#5:3'] },
    B: { ch: 'Gm C F Bb Gm A7 Dm Dm', m: ['0:D6:3 3:D6:3 6:Bb5:4 12:G5:3', '0:C6:3 3:C6:3 6:G5:4 12:E5:3', '0:A5:3 3:A5:3 6:F5:4 12:C6:3', '0:D6:3 3:Bb5:3 6:F5:6', '0:G5:2 2:A5:2 4:Bb5:2 6:D6:4 12:G6:3', '0:E6:3 4:C#6:3 8:A5:3 12:G5:3', '0:F5:2 3:A5:2 6:D6:8', ''] } },
  marginal: { bpm: 132, sw: 0, lead: 'lead', comp: 'plim', bassI: 'sub', lv: 0.3, pad: true, second: 'metal',
    drums: { boom: 'x..x....x..x....|x..x....x..x..x.', clap: '......x.....x...', tamb: '..x.x.x...x.x...', zap: '|..............x.', hat: 'x.xxx.xxx.xxx.xx', caixa: '......o.....o..o' },
    compP: 'x.x.x.x.x.x.x.x.', arp: true, bassP: '0:0:3 3:0:2 6:12:1 8:0:3 11:7:2 14:10:2',
    A: { ch: 'Em Em C D Em Em Am B7', m: ['0:B5:2 3:B5:2 6:G5:2 8:A5:2 11:G5:2 14:E5:2', '2:E5:2 4:G5:2 6:D5:4 12:B4:3', '0:C6:2 3:C6:2 6:G5:2 8:B5:2 11:A5:2 14:G5:2', '2:F#5:2 4:A5:2 6:D5:6', '0:B5:2 3:B5:2 6:E6:3 10:D6:2 12:B5:3', '0:G5:2 3:G5:2 6:B5:3 10:A5:2 12:E5:3', '0:C6:3 4:B5:2 6:A5:3 10:E5:2 13:A5:2', '0:F#5:2 3:A5:2 6:B5:3 10:D#5:5'] },
    B: { ch: 'C D Bm Em C D Em Em', m: ['0:G5:6 8:E5:3 12:C6:3', '0:A5:6 8:F#5:3 12:D6:3', '0:B5:6 8:F#5:3 12:D6:3', '0:B5:3 4:G5:3 8:E5:6', '0:E6:2 2:D6:2 4:C6:2 6:G5:4 12:C6:3', '0:F#6:2 2:E6:2 4:D6:2 6:A5:4 12:D6:3', '0:E6:6 8:B5:2 11:G5:2 14:E5:2', ''] } },
};
N['D#'] = 3;
const parseSong = d => {
  const bars = p => p.split('|'), o = { ...d, D: [], bass: d.bassP.split(' ').map(x => x.split(':').map(Number)) };
  for (const k in d.drums) o.D.push([k, bars(d.drums[k])]);
  for (const k of ['A', 'B']) o[k] = { ch: d[k].ch.split(' ').map(chord), m: d[k].m.map(b => { const r = {}; if (b) b.split(' ').forEach(x => { const [s, n, l] = x.split(':'); r[s] = [midi(n), +l]; }); return r; }) };
  return o;
};
const DVOL = { surdo: 0.85, surdo2: 0.6, kick: 0.8, boom: 0.8, alfaia: 0.8, zab: 0.85, bacalhau: 0.3, caixa: 0.22, clap: 0.42, tamb: 0.2, shaker: 0.13, hat: 0.12, tri: 0.1, tric: 0.06, ago1: 0.16, ago2: 0.16, cuica: 0.2, zap: 0.16, crash: 0.22 };
const DPAN = { tamb: 0.4, shaker: -0.35, ago1: 0.3, ago2: 0.3, cuica: -0.4, tri: 0.35, tric: 0.35, caixa: -0.15, hat: -0.3 };
const FORM = ['A', 'A', 'B', 'A', 'B'];

export function createAudio(opts = {}) {
  const AC = window.AudioContext || window.webkitAudioContext;
  let ctx = opts.ctx || null, master, musicBus, sfxBus, engBus, vol = 0.9, timer = 0;
  const bufs = {}, songs = {}, engines = [];
  let cur = null, want = null, fast = false, voices = 0;

  const toBuf = (key, gen, peak) => { if (!bufs[key]) { const a = fin(gen(), peak), b = ctx.createBuffer(1, a.length, SR); b.getChannelData(0).set(a); bufs[key] = b; } return bufs[key]; };
  function init() {
    if (ctx && master) return true;
    if (!ctx) { if (!AC) return false; try { ctx = new AC({ latencyHint: 'interactive' }); } catch (e) { return false; } }
    master = ctx.createGain(); master.gain.value = vol;
    const comp = ctx.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 5; comp.attack.value = 0.004; comp.release.value = 0.16; comp.knee.value = 12;
    const out = ctx.createGain(); out.gain.value = 0.95; // folga contra clipping
    master.connect(comp); comp.connect(out); out.connect(ctx.destination);
    musicBus = ctx.createGain(); musicBus.gain.value = 0.42; musicBus.connect(master);
    sfxBus = ctx.createGain(); sfxBus.gain.value = 0.8; sfxBus.connect(master);
    engBus = ctx.createGain(); engBus.gain.value = 0.34; engBus.connect(master);
    return true;
  }
  function play(buf, when, gain, { rate = 1, pan = 0, dur = 0, bus = sfxBus, rel = 0.05 } = {}) {
    const s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = buf; s.playbackRate.value = rate; g.gain.value = gain; s.connect(g);
    let last = g; if (pan && ctx.createStereoPanner) { last = ctx.createStereoPanner(); last.pan.value = clamp(pan, -1, 1); g.connect(last); }
    last.connect(bus); s.start(when);
    if (dur) { g.gain.setValueAtTime(gain, when + dur); g.gain.linearRampToValueAtTime(0, when + dur + rel); s.stop(when + dur + rel + 0.01); }
    voices++; s.onended = () => { voices--; try { last.disconnect(); } catch (e) {} };
    return s;
  }
  const drum = (n, t, v, bus) => play(toBuf('d_' + n, DRUM[n]), t, v * (DVOL[n] || 0.3), { pan: DPAN[n] || 0, bus });
  const note = (ins, m, t, dur, v, bus, pan) => { const T = TONE[ins]; play(toBuf('t_' + ins, T.f, 0.8), t, v, { rate: Math.pow(2, (m - T.base) / 12), dur, bus, pan, rel: ins === 'pad' ? 0.3 : 0.06 }); };

  /* sequenciador */
  function step(c, t, sd) {
    const g = c.song, tr = fast ? 2 : 0, bar = c.pos >> 4, st = c.pos & 15, part = Math.floor(bar / 8), sec = g[FORM[part % FORM.length]], b8 = bar % 8, ch = sec.ch[b8], bus = c.bus;
    const isB = FORM[part % FORM.length] === 'B', intro = bar < 2 && !c.looped;
    for (const [k, p] of g.D) { const s = p[bar % p.length] || '................', x = s[st]; if (x === 'x' || x === 'o') { if (intro && (k === 'cuica' || k === 'zap')) continue; drum(k, t, x === 'x' ? 1 : 0.5, bus); } }
    if (st === 0 && b8 === 0 && bar) drum('crash', t, 0.8, bus);
    if (b8 === 7 && st >= 12 && !g.pad) drum('caixa', t, 0.9 + (st - 12) * 0.3, bus); // virada
    if (fast && st % 2 === 1) drum('hat', t, 0.7, bus);
    for (const [s, iv, l] of g.bass) if (s === st) { let i = iv; if (iv === 7 && !ch.q.includes(7)) i = 0; let m = 36 + ch.r + i; if (m > 50) m -= 12; note(g.bassI, m + tr, t, l * sd * 0.92, g.bassI === 'sub' ? 0.42 : 0.62, bus); }
    if (g.compP[st] === 'x') {
      if (g.arp) { const q = ch.q, k = (st * 3 + bar) % (q.length * 2), m = 60 + ch.r + q[k % q.length] + (k >= q.length ? 12 : 0); note(g.comp, (m > 79 ? m - 12 : m) + tr, t, sd * 1.6, 0.17, bus, st % 4 ? 0.35 : -0.35); }
      else ch.q.slice(-3).forEach((i, j) => { let m = 52 + ((ch.r + i - 4 + 12) % 12); note(g.comp, m + tr, t + j * 0.006, sd * (g.compP[(st + 1) % 16] === 'x' ? 0.9 : 1.7), 0.17, bus, -0.25); });
    }
    if (g.pad && st === 0) ch.q.slice(0, 3).forEach(i => note('pad', 48 + ((ch.r + i) % 12) + tr, t, sd * 15, 0.09, bus));
    const n = !intro && sec.m[b8][st];
    if (n) { const ins = isB && g.second ? g.second : g.lead, lv = ins === g.lead ? g.lv : ins === 'lead' ? 0.28 : ins === 'metal' ? 0.32 : 0.45;
      note(ins, n[0] + tr, t, n[1] * sd * 0.9, lv, bus, 0.08); if (part % FORM.length === 3 || isB) note(ins, n[0] + tr - 12, t + sd * 0.02, n[1] * sd * 0.85, lv * 0.4, bus, -0.2); }
  }
  function pump(ahead) {
    if (!cur) return; const end = ctx.currentTime + ahead;
    if (cur.next < ctx.currentTime - 0.02) cur.next = ctx.currentTime + 0.04; // travou? segue do ponto, sem rajada
    while (cur.next < end) { const sd = 60 / (cur.song.bpm * (fast ? 1.14 : 1)) / 4, sw = (cur.pos & 1) ? cur.song.sw * sd : 0; step(cur, cur.next + sw, sd); cur.next += sd; cur.pos++; if (cur.pos >= 16 * 8 * FORM.length) { cur.pos = 0; cur.looped = true; } }
  }
  function startMusic(id) {
    if (cur) { const old = cur; const n = ctx.currentTime; old.bus.gain.setValueAtTime(1, n); old.bus.gain.linearRampToValueAtTime(0, n + 0.45); setTimeout(() => old.bus.disconnect(), 900); cur = null; }
    if (!id || !S[id]) return;
    const song = songs[id] || (songs[id] = parseSong(S[id])), bus = ctx.createGain(); bus.connect(musicBus);
    cur = { id, song, bus, pos: 0, next: ctx.currentTime + 0.08 };
  }
  let warm = null;
  function prewarm() { // gera timbres aos poucos para não travar a TV
    if (warm) return; warm = [];
    for (const k in SFX) warm.push(() => toBuf('s_' + k, SFX[k])); for (const k in DRUM) warm.push(() => toBuf('d_' + k, DRUM[k])); for (const k in TONE) warm.push(() => toBuf('t_' + k, TONE[k].f, 0.8));
    warm.push(loops); const go = () => { const f = warm.shift(); if (f) { f(); setTimeout(go, 12); } }; go();
  }

  /* motor: rolimã de aço no asfalto (loop) + chiado de derrapagem */
  function loops() {
    const loop = (a) => { const n = a.length, f = 3000, r = new Float32Array(n - f); for (let i = 0; i < r.length; i++) r[i] = i < f ? a[i] * (i / f) + a[n - f + i] * (1 - i / f) : a[i]; return r; };
    const put = (k, a) => { if (bufs[k]) return; let m = 1e-6; for (const v of a) m = Math.max(m, Math.abs(v)); const b = ctx.createBuffer(1, a.length, SR), c = b.getChannelData(0); for (let i = 0; i < a.length; i++) c[i] = a[i] / m * 0.8; bufs[k] = b; };
    if (!bufs.roll_l) { const l = svf(0.7, 'l'), r = svf(0.12), r2 = svf(0.1), o = osc(); let tick = 0; put('roll_l', loop(mk(1.6, () => { const n = rnd(); tick = Math.random() < 0.004 ? 1 : tick * 0.985; return l(n, 420) * 1.5 + r(n, 1150) * 0.16 + r2(n, 2050) * 0.09 + n * tick * 0.35 + o(74, 'tri') * 0.12; }))); }
    if (!bufs.skid_l) { const f = svf(0.16), h = svf(0.5); put('skid_l', loop(mk(1.2, t => { const n = rnd(); return f(n, 1750 + 260 * Math.sin(t * 47)) * 0.7 + h(n, 3300) * 0.4; }))); }
  }
  function engine(slot, st) {
    if (!master) return; let e = engines[slot];
    if (!st) { if (e) { e.g.gain.setTargetAtTime(0, ctx.currentTime, 0.08); e.d.gain.setTargetAtTime(0, ctx.currentTime, 0.05); const x = e; engines[slot] = null; setTimeout(() => { x.a.stop(); x.b.stop(); x.p.disconnect(); }, 500); } return; }
    const now = ctx.currentTime;
    if (!e) {
      loops(); const mkS = b => { const s = ctx.createBufferSource(); s.buffer = b; s.loop = true; return s; };
      e = { a: mkS(bufs.roll_l), b: mkS(bufs.skid_l), g: ctx.createGain(), d: ctx.createGain(), f: ctx.createBiquadFilter(), p: ctx.createGain(), at: 0 };
      e.g.gain.value = e.d.gain.value = 0; e.f.type = 'lowpass'; e.f.frequency.value = 500;
      e.a.connect(e.f); e.f.connect(e.g); e.g.connect(e.p); e.b.connect(e.d); e.d.connect(e.p); e.p.connect(engBus); e.a.start(now, slot * 0.17); e.b.start(now, slot * 0.11); engines[slot] = e;
    }
    if (now - e.at < 0.045 && !opts.ctx) return; e.at = now; // 20 Hz bastam
    let act = 0; for (const x of engines) if (x) act++;
    const v = clamp(st.speedN || 0, 0, 1.5), share = 1 / Math.sqrt(act), T = 0.06;
    e.a.playbackRate.setTargetAtTime(0.42 + v * 0.95 + (st.boost ? 0.22 : 0) - (st.off ? 0.18 : 0) + slot * 0.013, now, T);
    e.f.frequency.setTargetAtTime(st.air ? 700 : 420 + v * 3200 + (st.boost ? 1800 : 0), now, T);
    e.g.gain.setTargetAtTime((st.air ? 0.14 : 0.1 + Math.min(1, v) * 0.62 + (st.off ? 0.25 : 0)) * share * (v < 0.02 ? 0.15 : 1), now, T);
    e.d.gain.setTargetAtTime(st.drift && !st.air ? 0.3 * share : 0, now, 0.04);
  }
  function tick() { if (!ctx) return; if (ctx.state === 'running') pump(0.3); }
  const api = {
    unlock() { if (!init()) return; if (ctx.resume && ctx.state !== 'running') { const p = ctx.resume(); if (p && p.catch) p.catch(() => {}); } prewarm(); if (!timer && !opts.ctx) timer = setInterval(tick, 50); if (want && !cur) startMusic(want); },
    music(id) { id = id || null; if (id === want && (cur || !master)) return; want = id; fast = false; if (master) startMusic(id); },
    finalLap(b) { fast = !!b; },
    sfx(name, o = {}) { if (!master || !SFX[name] || (ctx.state !== 'running' && !opts.ctx) || voices > 70) return; play(toBuf('s_' + name, SFX[name]), opts.ctx ? (o.when || 0) : ctx.currentTime, (o.vol === undefined ? 1 : o.vol) * (SFXVOL[name] || 0.8), { pan: o.pan || 0, rate: o.rate || 1 }); },
    engine, setVolume(v) { vol = clamp(v, 0, 1); if (master) master.gain.setTargetAtTime(vol, ctx.currentTime, 0.03); },
    get ready() { return !!ctx && ctx.state === 'running'; }, _pump: pump, _names: Object.keys(SFX),
  };
  if (opts.ctx) init();
  return api;
}
