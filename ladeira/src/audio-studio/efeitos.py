"""Efeitos, camadas do carrinho e montagem do sprite único (mono) com tabela de tempos."""
import sys, json
from instrumentos import *
r = lambda d: noise(len(T(d)))
def soma(d, *p):  # (início, sinal, volume)
    y = np.zeros(int(d * SR))
    for t0, x, v in p: i = int(t0 * SR); n = min(len(x), len(y) - i); y[i:i + n] += x[:n] * v
    return y
IRC = ir(.55, 6000, seed=11)[0]
def sala(x, w, d=.35): y = np.concatenate([x, np.zeros(int(d * SR))]); return y + signal.fftconvolve(hp(y, 300), IRC)[:len(y)] * w
def sino(m, d=.5, b=1.): f = hz(m); t = T(d); return (np.sin(TAU * f * t) + .32 * b * np.sin(TAU * f * 2.76 * t) * np.exp(-t / .05) + .2 * np.sin(TAU * f * 2 * t) * np.exp(-t / .12)) * np.exp(-t / (d / 4)) * np.minimum(1, t / .002) * .6
def tapa(d, a, b, dc): t = T(d); return bp(r(d), a, b) * np.exp(-t / dc) * np.minimum(1, t / .0006)
def soco(f0, f1, d, dc, k=2.2):  # grave com 2º a 4º harmônicos: continua audível em TV pequena
    t = T(d); p = glide(f1 + (f0 - f1) * np.exp(-t / .022)); y = sat(np.sin(p) * 1.2 + .8 * np.sin(2 * p) + .55 * np.sin(3 * p + .6) + .35 * np.sin(4 * p + 1), k); return shelf(y, 130, -6, False) * np.exp(-t / dc) * np.minimum(1, t / .001)
def sopro(d, f, bw, env): t = T(d); return swept_noise(d, f, bw) * env(t)
def F():
    e = {}
    e['count'] = sala(soma(.42, (0, sino(67, .4, .5), .8), (0, soco(170, 95, .25, .07), .55), (0, tapa(.05, 1200, 3800, .01), .5)), .2)
    acd = lambda ns, d, v: sum(np.pad(nota('metal', m, d), (0, 0)) for m in ns) * v
    e['go'] = sala(soma(1.0, (0, acd((67, 71, 74, 79), .5, 1), .62), (0, soco(220, 62, .5, .16), .8), (0, perc('prato')[:SR], .5), (.02, sopro(.8, lambda s: 500 + 2200 * s, .7, lambda t: np.sin(np.pi * np.minimum(1, t / .8)) ** 2), .35)), .22)
    # turbo: empurrão grave + sopro que abre + harmônico subindo
    e['boost'] = sala(soma(1.15, (0, soco(190, 58, .6, .19, 2.6), 1.0), (0, sopro(1.1, lambda s: 420 + 2100 * min(1, s * 5) * np.exp(-s * 1.5), .75, lambda t: np.minimum(1, t / .035) * np.exp(-t / .34)), 3.6), (0, .9 * lp(signal.sawtooth(glide(110 + 150 * np.minimum(1, T(.7) / .22))) * np.exp(-T(.7) / .2) * np.minimum(1, T(.7) / .02), 1100), .4)), .12)
    for k in range(3): ns = ((71, 78), (74, 81, 86), (76, 83, 88, 95))[k]; e[f'mini{k + 1}'] = sala(soma(.5, *[(j * .04, sino(m, .32), .7) for j, m in enumerate(ns)], (0, tapa(.1, 1500, 4600, .022), .4 + .15 * k), (0, soco(200 + 40 * k, 110, .2, .05), .4)), .15)
    t = T(.13); e['hop'] = soma(.16, (0, fade(np.sin(glide(190 + 240 * t / .13)) * np.sin(np.pi * t / .13) * .6), .8), (0, tapa(.05, 500, 1800, .012), .5))
    e['land'] = soma(.34, (0, soco(170, 66, .3, .07), 1), (.004, tapa(.2, 300, 1500, .03), 1.8), (.012, tapa(.12, 1800, 3800, .012), .3), (.055, tapa(.1, 400, 1700, .02), .35))
    e['bump'] = soma(.28, (0, soco(230, 105, .22, .05), .9), (0, tapa(.14, 500, 2100, .018), .9), (.03, np.sin(TAU * 410 * T(.12)) * np.exp(-T(.12) / .025), .22))
    # pancada: impacto seco, madeira rachando e giro descendente
    g = T(.75); e['hit'] = sala(soma(.95, (0, soco(260, 60, .5, .12, 2.8), 1.1), (0, tapa(.2, 600, 3000, .028), 1.2), (.03, tapa(.12, 900, 2600, .018), .7), (.075, tapa(.12, 700, 2200, .02), .45), (.09, lp(np.sin(glide((560 - 330 * g / .75) * (1 + .13 * np.sin(TAU * 7.5 * g)))) * np.sin(np.pi * np.minimum(1, g / .75)) ** .7, 2500), .3)), .14)
    e['box'] = sala(soma(.55, (0, tapa(.12, 700, 3200, .02), .9), (0, soco(260, 150, .16, .04), .6), *[(.03 + k * .045, sino(m, .3), .42) for k, m in enumerate((79, 83, 86, 91))]), .16)
    e['roll'] = soma(1.3, *[(k * .062 + k * k * .0012, fade(np.sin(TAU * (720 + 60 * (k % 3)) * T(.03)) * np.exp(-T(.03) / .008)), .5) for k in range(16)])
    e['itemready'] = sala(soma(.4, (0, sino(83, .25), .6), (.075, sino(90, .4), .75)), .18)
    e['throw'] = soma(.34, (0, sopro(.32, lambda s: 600 + 1700 * np.sin(np.pi * s / .32), .55, lambda t: np.sin(np.pi * t / .32) ** 1.3), 1.4), (0, soco(210, 120, .15, .04), .4))
    e['coco'] = soma(.42, *[(o, (np.sin(TAU * f * T(.1)) + .5 * np.sin(TAU * f * 2.18 * T(.1))) * np.exp(-T(.1) / .018) + tapa(.1, 700, 2400, .008) * .8, v) for o, f, v in ((0, 390, .9), (.1, 440, .6), (.185, 415, .38), (.25, 460, .24))])
    e['chinelo'] = sala(soma(.55, *[(k * .085, sopro(.09, lambda s: 900 + 600 * s / .09, .5, lambda t: np.sin(np.pi * t / .09) ** 1.5), .8 + .12 * k) for k in range(4)], (.36, tapa(.12, 800, 3600, .016), 1.5), (.36, soco(320, 170, .12, .03), .6)), .1, .15)
    t = T(.5); e['jaca'] = soma(.5, (0, bp(r(.5), 250, 1300) * np.exp(-t / .07) * (1 + .7 * np.sin(TAU * 24 * t)), 1.5), (0, soco(210, 75, .3, .07), .8), (.09, tapa(.12, 400, 1600, .025), .6))
    b = lambda f, d=.09: np.sin(glide(f * (1 + 1.1 * T(d) / d))) * np.sin(np.pi * T(d) / d)
    e['splash'] = soma(.7, (0, bp(r(.6), 450, 2600) * ad(T(.6), .012, .09), 1.4), (0, soco(190, 80, .25, .06), .6), (.09, b(330), .35), (.17, b(470), .28), (.26, b(390), .2), (.34, b(560, .07), .13))
    e['shield'] = sala(soma(.7, (0, sopro(.45, lambda s: 500 + 2400 * s, .6, lambda t: np.sin(np.pi * t / .45) ** 1.5), .7), *[(.05 + k * .05, sino(m, .5, .5), .5) for k, m in enumerate((69, 76, 81))]), .25)
    e['shieldbreak'] = sala(soma(.6, (0, tapa(.2, 1100, 4200, .035), 1.1), (0, soco(280, 140, .2, .05), .6), *[(.02 + k * .035, sino(m, .22), .35) for k, m in enumerate((90, 85, 88, 81, 76))]), .15)
    # carro de som: corneta (banda média, saturada) e onda grave; sem voz
    def buz(m, d): t = T(d); f = hz(m); return fade(bp(sat(signal.sawtooth(TAU * f * t) + signal.sawtooth(TAU * f * 1.008 * t), 2.2), 420, 2100, 2) * np.minimum(1, t / .01), .003, .03)
    e['pamonha'] = sala(soma(1.3, (0, buz(69, .13), .55), (.15, buz(69, .13), .55), (.3, buz(74, .42), .62), (.3, soco(150, 46, .9, .28, 2.8), 1.1), (.3, sopro(.9, lambda s: 1500 * np.exp(-s * 2.6) + 180, .9, lambda t: np.exp(-t / .22)), .9)), .2)
    t = T(1.3); f = 235 * np.exp(-t * 1.7) + 34; e['apagao'] = sala(soma(1.4, (0, tapa(.05, 1200, 4000, .01), 1), (.05, tapa(.05, 1000, 3600, .012), .7), (.03, lp(signal.sawtooth(glide(f)) + .7 * signal.sawtooth(glide(f * 1.5)), 1500) * np.exp(-t / .42), .55), (.02, soco(130, 50, .5, .14), .7)), .22)
    e['frevo'] = sala(soma(.95, *[(k * .073, nota('metal', m, .11) + .5 * nota('metal', m - 5, .11), .85) for k, m in enumerate((74, 78, 81, 86, 83, 86, 90))], *[(k * .073, perc('caixa'), .13 + .02 * k) for k in range(8)]), .16)
    e['lap'] = sala(soma(.6, (0, sino(76, .4), .55), (.09, sino(83, .55), .65)), .2)
    e['final'] = sala(soma(1.1, *[(o, sum(nota('metal', m + k, l) for k in (0, 4, 7)), .5) for o, m, l in ((0, 69, .1), (.15, 69, .1), (.3, 74, .5))], (0, soco(170, 80, .2, .06), .6), (.15, soco(170, 80, .2, .06), .6), (.3, soco(190, 62, .5, .16), .9), (.3, perc('prato')[:SR // 2], .35)), .2)
    e['finish'] = sala(soma(1.75, *[(o, sum(nota('metal', m + k, l) for k in iv), .46) for o, m, l, iv in ((0, 67, .1, (0, 5, 9)), (.13, 67, .1, (0, 5, 9)), (.26, 69, .2, (0, 5, 8)), (.5, 72, 1.0, (0, 4, 7, 12)))], *[(.5 + k * .06, sino(m, .5), .25) for k, m in enumerate((84, 88, 91, 96))], (.5, soco(180, 60, .6, .2), .9), (.5, perc('prato')[:SR], .45)), .25, .5)
    e['click'] = soma(.06, (0, tapa(.04, 900, 2600, .006), .8), (0, fade(np.sin(TAU * 620 * T(.045)) * np.exp(-T(.045) / .01)), .4))
    e['join'] = sala(soma(.42, (0, sino(71, .25), .6), (.08, sino(78, .4), .7), (0, tapa(.05, 700, 2200, .01), .4)), .2); e['ready'] = sala(soma(.4, (0, sino(78, .2), .6), (.07, sino(83, .4), .7)), .2)
    e['place_up'] = soma(.26, (0, sino(81, .12), .6), (.055, sino(86, .2), .6)); e['place_down'] = soma(.28, (0, sino(74, .12, .3), .6), (.065, sino(69, .22, .3), .6))
    # internos do carrinho: arrancada (dois empurrões de pé) e troca de fôlego
    e['_larga'] = soma(.7, (0, tapa(.12, 350, 1500, .03), .8), (0, soco(140, 72, .2, .06), .8), (.24, tapa(.12, 400, 1800, .03), .9), (.24, soco(155, 80, .2, .06), .9), (.2, sopro(.48, lambda s: 350 + 1100 * s, .7, lambda t: np.sin(np.pi * t / .48) ** 1.4), 2.2))
    e['_folego'] = sopro(.6, lambda s: 420 + 1500 * s / .6, .6, lambda t: np.sin(np.pi * t / .6) ** 1.6) * 1.2
    return e
def circular(x, n):  # laço sem emenda com potência constante
    k = len(x) - n; y = x[:n].copy(); a = np.linspace(0, np.pi / 2, k); y[:k] = x[:k] * np.sin(a) + x[n:] * np.cos(a); return y
def laco(d, f): n = int(d * SR); return circular(f(T(d + .4)), n)
def camadas():
    c = {}
    def rolar(t):  # grave de rolagem: corpo da madeira + ronco dos rolamentos, com harmônicos para TV pequena
        n = noise(len(t)); w = 1 + .05 * lp(noise(len(t)), 3) * 40; am = 1 + .22 * np.sin(TAU * 13 * t) + .14 * np.sin(TAU * 17.5 * t + 1); y = res(n, 88, 2.2) * 1.4 + res(n, 165, 2.6) * 1.5 + res(n, 248, 3) * 1.1 + res(n, 390, 3) * .55 + bp(n, 80, 600) * .35
        j = np.zeros(len(t)); q = np.random.default_rng(5); s = .1
        while s < t[-1] - .1: i = int(s * SR); j[i:i + 2200] += (soco(150, 95, .06, .012) * q.uniform(.25, .7))[:2200][:max(0, len(j) - i)]; s += q.uniform(.17, .42)  # juntas do asfalto
        return sat(y * am * np.clip(w, .7, 1.3) * 1.2 + j * .5, 1.3)
    def aco(t):  # chiado metálico das esferas: bandas estreitas moduladas pelo giro
        n = noise(len(t)); y = sum(res(n, f, q) * a * (1 + .5 * np.sin(TAU * m * t + p)) for f, q, a, m, p in ((640, 9, 1, 26, 0), (985, 12, .9, 31, 1), (1420, 14, .65, 26, 2), (1930, 12, .38, 39.5, 3))); return y * 2.2 + bp(n, 500, 1800) * .16
    def vento(t): n = noise(len(t)); return sum(bp(n, a, b) * (1 + .4 * np.sin(TAU * k / 3.6 * t + p)) for a, b, k, p in ((180, 420, 1, 0), (380, 900, 2, 1), (800, 1700, 3, 2)))
    def terra(t):  # acostamento: pedrisco
        q = np.random.default_rng(8); y = np.zeros(len(t)); 
        for _ in range(int(t[-1] * 95)): i = q.integers(0, len(t) - 900); y[i:i + 882] += tapa(.02, q.uniform(300, 800), q.uniform(1300, 2700), q.uniform(.002, .006)) * q.uniform(.2, 1)
        return y * .9 + bp(noise(len(t)), 90, 420) * .8
    def raspa(t):  # derrapagem: borracha/aço raspando, com nota de atrito instável
        n = noise(len(t)); f = 610 * (1 + .012 * np.sin(TAU * 11 * t) + .02 * lp(noise(len(t)), 14) * 12); y = np.sin(glide(f)) * .5 + np.sin(glide(f * 1.5) + 1) * .22 + np.sin(glide(f * 2.02)) * .12; return lp(y * (1 + .35 * np.sin(TAU * 23 * t)), 2600) * .34 + bp(n, 650, 2300, 2) * .95
    for k, f, d in (('rolar', rolar, 3.2), ('aco', aco, 2.6), ('vento', vento, 3.6), ('terra', terra, 2.4), ('raspa', raspa, 2.2)): c[k] = laco(d, f)
    return c
def k_nivel(x): y = kweight(np.repeat(x[None], 2, 0) if x.ndim == 1 else x); W = min(y.shape[1], 9600); return -.691 + 10 * np.log10(max(np.mean(y[:, i:i + W] ** 2) * 2 for i in range(0, max(1, y.shape[1] - W + 1), 1200)))
# nível relativo (LUFS de pico curto): hierarquia fica aqui
NIV = dict(hit=-11, boost=-12, go=-12, final=-13, finish=-13, pamonha=-12, apagao=-13, shieldbreak=-13, splash=-14, jaca=-15, chinelo=-14, coco=-15, throw=-17, shield=-16, frevo=-14, box=-15, itemready=-16, count=-14, lap=-16, land=-15, bump=-15, mini1=-18, mini2=-17, mini3=-15.5, hop=-21, roll=-25, click=-23, join=-17, ready=-17, place_up=-21, place_down=-22, _larga=-15, _folego=-21)
def main(out, tab):
    e = F(); c = camadas(); y = [np.zeros(int(.3 * SR))]; pos = .3; t = {'fx': {}, 'laco': {}}
    y[0][int(.1 * SR):int(.1 * SR) + 40] = .7  # marca de sincronismo: corrige o atraso do decodificador de cada TV
    g = lambda x: int(np.ceil(len(x)))
    for k, x in e.items():
        x = fade(peak(hp(x, 45), 3300, .8, -2), .0004, .03); x = x * 10 ** ((NIV[k] - k_nivel(x)) / 20); x = limit(x, .8) if np.max(np.abs(x)) > .8 else x; assert np.all(np.isfinite(x)), k
        t['fx'][k] = [round(pos, 4), round(len(x) / SR, 4)]; z = np.zeros(int(.06 * SR)); y += [x, z]; pos += (len(x) + len(z)) / SR
    P = int(.12 * SR)
    for k, x in c.items():
        x = x - x.mean(); x = x * 10 ** ((-18 - k_nivel(x)) / 20); m = np.max(np.abs(x)); x = np.tanh(x / .75) * .75 if m > .75 else x; z = np.zeros(int(.06 * SR)); y += [np.concatenate([x[-P:], x, x[:P]]), z]; t['laco'][k] = [round(pos + .06, 4), len(x) / SR]; pos += (len(x) + 2 * P + len(z)) / SR
    y = np.concatenate(y); np.save(TMP + 'sprite.npy', y[None].repeat(2, 0).astype('f4')); sz = mp3(out + '/fx.mp3', y, 72); t['marca'] = .1; json.dump(t, open(tab, 'w')); print('sprite', round(len(y) / SR, 1), 's', sz // 1024, 'KB pico', round(float(np.max(np.abs(y))), 3))
    for k, x in list(e.items()) + list(c.items()): p = np.abs(np.fft.rfft(x)) ** 2; f = np.fft.rfftfreq(len(x), 1 / SR); q = lambda a, b: round(float(100 * p[(f >= a) & (f < b)].sum() / p.sum())); print(f'{k:12s} {len(x) / SR:.2f}s <150:{q(0, 150):3d}% 150-400:{q(150, 400):3d}% 400-2k:{q(400, 2000):3d}% 2-5k:{q(2000, 5000):3d}% >5k:{q(5000, 22000):3d}%')
if __name__ == '__main__': main(sys.argv[1], sys.argv[2])
