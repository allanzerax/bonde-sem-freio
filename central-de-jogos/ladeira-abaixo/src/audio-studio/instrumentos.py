from dsp import *
from functools import lru_cache
def add_syn(f, d, amps, decs, vib=None, det=0, ph=0):
    t = T(d); base = glide(f * (1 + (vib if vib is not None else 0)) * np.ones(len(t))); y = np.zeros(len(t))
    for k, (a, dc) in enumerate(zip(amps, decs), 1):
        if f * k > 15000: break
        y += a * np.sin(base * k * (1 + det * k * k) + ph * k * 1.7) * (np.exp(-t / dc) if dc else 1)
    return y
def pluck(m, d, bright, decay, pos, body, seed):  # corda dedilhada (Karplus-Strong)
    f = hz(m); r = np.random.default_rng(seed + m); P = SR / f; n = int(P - .5); fr = P - .5 - n; L = int(d * SR); x = np.zeros(L); b = lp(r.standard_normal(n * 2), bright)[n:]; b -= b.mean(); p = max(1, int(n * pos)); b = b - np.roll(b, p); x[:n] = b
    g = 10 ** (-3 / (f * decay)); a = np.zeros(n + 3); a[0] = 1; a[n] = -g * .5 * (1 - fr); a[n + 1] = -g * .5; a[n + 2] = -g * .5 * fr
    y = signal.lfilter([1], a, x); y = y / (np.max(np.abs(y)) + 1e-9); return y * .75 + sum(res(y, q, 6) * w for q, w in body)
def rel(x, dur, r):  # solta a nota
    n = int(dur * SR); m = int(r * SR); x = x[:n + m].copy(); k = len(x) - n
    if k > 0: x[n:] *= np.linspace(1, 0, k) ** 2
    return x
@lru_cache(None)
def nota(i, m, dur):
    f = hz(m); t = T(dur + .5)
    if i == 'violao': return rel(pluck(m, dur + .3, 3300, 1.5, .22, [(110, .5), (205, .45), (390, .2)], 1), dur, .1) * .8
    if i == 'cavaco': return rel(pluck(m, dur + .2, 5200, .55, .14, [(420, .4), (760, .25)], 9), dur, .05) * .7
    if i == 'baixo':
        y = add_syn(f, dur + .2, [1, .75, .5, .3, .17, .1, .06], [1.4, .9, .55, .35, .22, .15, .1]); t = T(dur + .2); y = sat(y * .8, 1.6) + bp(noise(len(t)), 500, 1500) * np.exp(-t / .008) * .5; return rel(y * np.minimum(1, t / .004), dur, .05) * .75
    if i == 'sub':
        t = T(dur + .25); p = glide(f * (1 + .9 * np.exp(-t / .018))); y = sat(np.sin(p) + .22 * np.sin(2 * p), 2.4); y = y + .3 * bp(sat(np.sin(p), 7), 140, 700); return rel(y * np.exp(-t / 1.1) * np.minimum(1, t / .003), dur, .08) * .72
    if i == 'flauta':
        t = T(dur + .12); v = .0055 * np.sin(TAU * 5.1 * t) * np.clip((t - .14) / .2, 0, 1) - .012 * np.exp(-t / .02); y = add_syn(f, dur + .12, [1, .33, .14, .05, .02], [0] * 5, v); br = bp(noise(len(t)), f * .9, min(f * 3.2, 9000)) * (.10 + .55 * np.exp(-t / .03)); e = np.minimum(1, t / .035) * (.86 + .14 * np.exp(-t / .25)); return rel((y + br) * e, dur, .07) * .5
    if i == 'sanfona':
        t = T(dur + .1); am = [1 / k ** .85 * (1 + .9 * np.exp(-((f * k - 1100) / 500) ** 2)) * np.exp(-f * k / 5200) for k in range(1, 22)]; y = add_syn(f, dur + .1, am, [0] * 21) + add_syn(f * 1.0052, dur + .1, am, [0] * 21, ph=1) * .85 + add_syn(f * .5, dur + .1, am[:10], [0] * 10, ph=2) * .28
        return rel(y * np.minimum(1, t / .016) * (.84 + .16 * np.exp(-t / .12)), dur, .045) * .24
    if i == 'metal':
        t = T(dur + .1); y = np.zeros(len(t))
        for dt, s in ((-.0035, 0), (.001, 1.3), (.0042, 2.1)):
            p = glide(f * (1 + dt - .02 * np.exp(-t / .018)) * np.ones(len(t))) + s; cut = 900 + 3000 * np.minimum(1, t / .035) * (.45 + .55 * np.exp(-t / .16))
            for k in range(1, 16):
                if f * k < 9000: y += np.sin(p * k) / k ** .75 * np.exp(-(f * k / cut) ** 1.4)
        return rel(y * np.minimum(1, t / .014), dur, .06) * .2
    if i in ('lead', 'pad'):
        R = .3 if i == 'pad' else .09; t = T(dur + R); v = .004 * np.sin(TAU * 5.4 * t) * np.clip((t - .16) / .2, 0, 1) * (i == 'lead'); y = np.zeros(len(t))
        for j, dt in enumerate((-.0065, -.002, .002, .0065) if i == 'pad' else (-.004, .0035)): y += signal.sawtooth(glide(f * (1 + dt + v)) + j * 1.9)
        if i == 'lead': y += .8 * signal.square(glide(f * .5 * (1 + v)))
        y = lp(y, 1150 if i == 'pad' else 2500, 3); return rel(y * np.minimum(1, t / (.22 if i == 'pad' else .009)), dur, R) * (.15 if i == 'pad' else .24)
    if i == 'kalimba': t = T(1.1); return (np.sin(TAU * f * t) * np.exp(-t / .34) + .22 * np.sin(TAU * f * 2.93 * t) * np.exp(-t / .07) + .1 * np.sin(TAU * f * 5.4 * t) * np.exp(-t / .03) + .12 * np.sin(TAU * f * 2 * t) * np.exp(-t / .16)) * np.minimum(1, t / .002) * .6
    if i == 'piano':  # elétrico, FM suave
        t = T(dur + .25); y = np.sin(TAU * f * t + (.9 * np.exp(-t / .35) + .18) * np.sin(TAU * f * t)) + .13 * np.sin(TAU * f * 7 * t) * np.exp(-t / .05); return rel(y * np.exp(-t / 1.1) * np.minimum(1, t / .003), dur, .18) * .5
    raise KeyError(i)
@lru_cache(None)
def perc(n, v=0):
    r = lambda d: noise(len(T(d)))
    if n in ('surdo', 'surdo2'): f = 62 if n == 'surdo' else 82; t = T(.7); y = np.sin(glide(f * (1 + .75 * np.exp(-t / .022)))) * np.exp(-t / .17); y = sat(y * 1.4 + .35 * np.sin(glide(2.3 * f * (1 + .3 * np.exp(-t / .02)))) * np.exp(-t / .07), 1.6); return fade(y + lp(r(.7), 900) * np.exp(-t / .012) * .6, .001) * .95
    if n == 'bumbo': t = T(.45); y = sat(np.sin(glide(50 + 130 * np.exp(-t / .028))) * np.exp(-t / .13) * 1.5, 2); return fade(y + bp(r(.45), 1200, 3500) * np.exp(-t / .004) * .35, .0005)
    if n in ('zab', 'alfaia'): f = 70 if n == 'zab' else 58; t = T(.6); y = sat(np.sin(glide(f * (1 + 1.0 * np.exp(-t / .02)))) * np.exp(-t / .14) * 1.5 + .45 * np.sin(glide(f * 2.6 * (1 + .3 * np.exp(-t / .02)))) * np.exp(-t / .06), 1.9); return fade(y + bp(r(.6), 250, 1100) * np.exp(-t / .018) * .7, .001)
    if n == 'bacalhau': t = T(.09); return fade(bp(r(.09), 1400, 4200) * np.exp(-t / .016) * 1.9, .0005)
    if n in ('caixa', 'fant'): t = T(.22); y = np.sin(glide(185 + 90 * np.exp(-t / .01))) * np.exp(-t / .035) * .6 + bp(r(.22), 900, 5200) * np.exp(-t / (.055 if n == 'caixa' else .02)) * 1.25; return fade(y, .0007) * (1 if n == 'caixa' else .4)
    if n == 'pand_t': t = T(.16); return fade(np.sin(glide(150 + 60 * np.exp(-t / .015))) * np.exp(-t / .045) * .8 + jing(.16) * np.exp(-t / .03) * .35, .001)
    if n == 'pand_j': t = T(.11); return fade(jing(.11) * np.exp(-t / .032) * .6 + bp(r(.11), 700, 1800) * np.exp(-t / .008) * .4, .001)
    if n == 'tamb': t = T(.12); return fade((np.sin(TAU * 690 * t) + .55 * np.sin(TAU * 1130 * t)) * np.exp(-t / .02) * .6 + bp(r(.12), 1500, 4200) * np.exp(-t / .006) * .9, .0005)
    if n in ('chac', 'chac2'): d = .075 if n == 'chac' else .05; t = T(d); return bp(r(d), 3600, 8200) * np.sin(np.pi * t / d) ** 1.4 * .8
    if n in ('ago1', 'ago2'): f = 740 if n == 'ago1' else 555; t = T(.4); return fade((np.sin(TAU * f * t) + .5 * np.sin(TAU * f * 1.52 * t) * np.exp(-t / .05) + .25 * np.sin(TAU * f * 2.41 * t) * np.exp(-t / .03)) * np.exp(-t / .085) * .55, .001)
    if n in ('tri', 'tri2'): dc = .22 if n == 'tri' else .022; t = T(.6 if n == 'tri' else .1); return fade(sum(a * np.sin(TAU * f * t + k) for k, (f, a) in enumerate(((2650, .5), (4180, .6), (5470, .45), (6900, .3)))) * np.exp(-t / dc) * .3, .001)
    if n == 'cuica': t = T(.3); f = 330 + 210 * np.sin(np.pi * np.minimum(1, t / .24)) ** 1.3; y = sat(np.sin(glide(f)) + .4 * np.sin(2 * glide(f)), 2) * (1 + .25 * np.sin(TAU * 47 * t)); return fade(lp(y, 2300) * np.sin(np.pi * np.minimum(1, t / .3)) ** .6 * .5)
    if n == 'cuica2': t = T(.18); f = 520 - 190 * t / .18; return fade(lp(sat(np.sin(glide(f)), 2), 2300) * np.sin(np.pi * t / .18) ** .6 * .45)
    if n == 'palma': d = .26; t = T(d); y = r(d); e = sum(np.where(t >= o, np.exp(-(t - o) / (.006 if o < .028 else .055)), 0) for o in (0, .011, .021, .031)); return fade(bp(y, 850, 3300) * e * .85, .001)
    if n in ('hat', 'hato'): d = .06 if n == 'hat' else .22; t = T(d); return fade(hp(r(d), 6500) * np.exp(-t / (d / 4)) * .7, .0005)
    if n == 'prato': t = T(1.8); return fade((bp(r(1.8), 2800, 9500) * .8 + jing(1.8) * .5) * np.exp(-t / .38) * .7, .002, .2)
    if n == 'virada': t = T(.5); return fade(np.sin(glide(210 - 130 * t / .5)) * np.exp(-t / .16) * .8 + bp(r(.5), 300, 1200) * np.exp(-t / .02) * .4, .001)
    if n == 'tom': t = T(.35); return fade(sat(np.sin(glide(130 + 90 * np.exp(-t / .05))) * np.exp(-t / .1), 1.7), .001)
    if n == 'sobe': t = T(1.85); return fade(swept_noise(1.85, lambda s: 400 * 2 ** (s * 2.0), .6) * (t / 1.85) ** 2 * 1.2, .01, .02)
    raise KeyError(n)
def jing(d):
    t = T(d); return sum(np.sin(TAU * f * t + k * 2.1) * (1 + .5 * np.sin(TAU * (31 + 7 * k) * t)) for k, f in enumerate((4100, 5230, 6170, 7350, 8420))) * .16 + bp(noise(len(t)), 4500, 9000) * .5
