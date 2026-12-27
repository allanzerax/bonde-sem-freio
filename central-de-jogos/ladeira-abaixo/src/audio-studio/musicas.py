"""Composições originais. Passo = semicolcheia; compasso = 16 passos; nota = passo:nota:duração."""
import re, sys, json
from instrumentos import *
N = dict(C=0, D=2, E=4, F=5, G=7, A=9, B=11)
def midi(s): m = re.match(r'([A-G])([#b]?)(\d)$', s); return N[m[1]] + (m[2] == '#') - (m[2] == 'b') + 12 * (int(m[3]) + 1)
Qs = {'': (0, 4, 7), 'm': (0, 3, 7), '7': (0, 4, 7, 10), 'm7': (0, 3, 7, 10), 'M7': (0, 4, 7, 11), '6': (0, 4, 7, 9), '9': (0, 4, 10, 14), 'm9': (0, 3, 10, 14)}
def acorde(s): m = re.match(r'([A-G][#b]?)(.*)$', s); return (midi(m[1] + '1') % 12, Qs[m[2]])
def mel(b): return [(int(s), midi(n), int(l)) for s, n, l in (x.split(':') for x in b.split())]
# d: percussão {nome:(padrão[|padrão2], volume, pan)}; baixo: passo:intervalo:dur
S = {
 'menu': dict(bpm=100, sw=.10, form='A B C', lead='kalimba', lead2='flauta', comp='violao', pad='piano', baixo='baixo', lv=.62, l2v=.46, rev=.17, mix=dict(bat=-23, baixo=-21.5, harm=-20.5, env=-24),
  d=dict(surdo=('........x.......', .55, 0), surdo2=('x...........o...', .42, 0), fant=('...o..o....o..o.', .5, -.1), chac=('x.x.x.x.x.x.x.x.', .16, -.4), chac2=('.o.o.o.o.o.o.o.o', .12, -.4), tamb=('x.....x...x.....|....x.....x.....', .16, .4), pand_j=('....x.......x...', .3, .3)),
  compP='x..x..x...x..x..', bx='0:0:3 6:7:2 8:0:3 14:7:2',
  A=('DM7 Bm7 Em7 A7 F#m7 Bm7 G6 A7', ['0:A5:3 3:F#5:3 6:E5:2 10:F#5:5', '2:D5:2 4:E5:2 6:F#5:2 10:B4:4', '0:B5:3 3:G5:3 6:F#5:2 10:G5:5', '2:E5:2 4:F#5:2 6:G5:2 10:C#5:4', '0:C#6:3 3:A5:3 6:F#5:2 10:A5:5', '2:F#5:2 4:A5:2 6:B5:2 10:D5:4', '0:B5:3 3:G5:3 6:E5:2 10:D5:4', '0:C#5:3 3:E5:3 6:A5:6']),
  B=('GM7 A7 F#m7 Bm7 Em7 A7 DM7 A7', ['0:B5:6 8:A5:2 10:G5:4', '0:A5:6 8:G5:2 10:E5:4', '0:A5:3 3:F#5:3 6:C#5:4', '0:D5:3 3:F#5:3 6:B5:6', '0:G5:6 8:F#5:2 10:E5:4', '0:E5:3 3:G5:3 6:C#6:5', '0:D6:10', ''])),
 'results': dict(bpm=118, sw=.08, form='A B', lead='metal', lead2='metal', comp='cavaco', pad='', baixo='baixo', lv=.5, l2v=.5, rev=.15, terca=1,
  d=dict(surdo=('....x.......x...', .7, 0), surdo2=('x.......x.....o.', .55, 0), caixa=('x...o..x..o.x...', .26, -.12), fant=('..oo.o..oo.o..oo', .5, -.12), pand_t=('x.....x...x.....', .3, .3), pand_j=('..x.x...x...x.x.', .28, .3), chac=('x.x.x.x.x.x.x.x.', .16, -.4), ago1=('x...x.......x...', .15, .45), ago2=('......x...x.....', .15, .45)),
  compP='x.x..x.xx.x..x..', bx='0:0:3 4:7:2 8:0:3 12:7:3',
  A=('F Bb F C7 Dm Bb C7 F', ['0:C5:2 2:F5:2 4:A5:3 8:C6:5', '0:Bb5:2 2:A5:2 4:G5:3 8:F5:5', '0:C5:2 2:F5:2 4:A5:3 8:C6:3 12:F6:3', '0:E6:6 8:C6:5', '0:D6:2 2:C6:2 4:A5:3 8:F5:5', '0:D5:2 2:F5:2 4:Bb5:3 8:D6:5', '0:C6:3 4:Bb5:2 6:G5:2 8:E5:2 10:G5:2 12:C6:3', '0:F5:3 4:C6:2 6:F6:7']),
  B=('Bb C7 Am Dm Bb C7 F F', ['0:D6:6 8:Bb5:3 12:D6:3', '0:C6:6 8:G5:3 12:C6:3', '0:C6:6 8:A5:3 12:E5:3', '0:F5:3 4:A5:3 8:D6:6', '0:D6:3 4:C6:3 8:Bb5:3 12:G5:3', '0:E5:3 4:G5:3 8:C6:3 12:E6:3', '0:F6:9', ''])),
 'orla': dict(bpm=126, sw=.10, form='A B C D', lead='flauta', lead2='metal', comp='violao', pad='piano', baixo='baixo', lv=.56, l2v=.46, rev=.14, stab=1,
  d=dict(surdo=('........x.......', .72, 0), surdo2=('x.....o.......o.', .5, 0), caixa=('....x.......x..o', .22, -.1), fant=('o.oo.oo.o.oo.oo.', .55, -.1), tamb=('x.x..x.x.x..x.x.', .2, .38), chac=('x.x.x.x.x.x.x.x.', .19, -.42), chac2=('.o.o.o.o.o.o.o.o', .15, -.42), ago1=('x..x......x.....', .13, .5), ago2=('......x.....x...', .13, .5), cuica=('................|............x...|................|....x.........', .2, -.5), cuica2=('................|...............x|................|.......x.x....', .18, -.5)),
  compP='x..x..x.x..x..x.', bx='0:0:2 3:0:2 6:7:2 8:0:3 11:7:2 14:12:2',
  A=('GM7 E7 Am7 D7 Bm7 E7 Am7 D7', ['0:B5:3 3:A5:3 6:G5:2 10:D5:4', '0:B5:3 3:A5:3 6:G#5:6', '0:C6:3 3:B5:3 6:A5:2 10:E5:4', '2:F#5:2 4:G5:2 6:A5:6', '0:D6:3 3:B5:3 6:A5:2 10:F#5:4', '0:D6:3 3:B5:3 6:G#5:6', '0:C6:2 2:B5:2 4:A5:2 6:E5:4 12:G5:2 14:A5:2', '0:F#5:3 3:A5:3 6:D5:5']),
  B=('CM7 D7 Bm7 Em7 CM7 D7 GM7 D7', ['0:E6:6 8:D6:2 10:B5:4', '0:D6:6 8:C6:2 10:A5:4', '0:B5:6 8:A5:2 10:F#5:4', '2:G5:2 4:A5:2 6:B5:6', '0:E6:6 8:D6:2 10:B5:4', '0:D6:6 8:E6:2 10:F#6:4', '0:G6:6 8:D6:2 10:B5:4', ''])),
 'arraial': dict(bpm=130, sw=.05, form='A B C D', lead='sanfona', lead2='sanfona', comp='cavaco', pad='', baixo='baixo', lv=.62, l2v=.62, rev=.10, terca=1,
  d=dict(zab=('x.....x...x.....|x.....x...x...x.', .72, 0), bacalhau=('....x.......x.x.', .24, .06), tri=('..x...x...x...x.', .15, .4), tri2=('xx.xxx.xxx.xxx.x', .11, .4), chac=('x...x...x...x...', .15, -.42), fant=('..o...o...o...o.', .5, -.15), ago1=('................|............x.x.', .12, -.4)),
  compP='..x...x...x...x.', bx='0:0:3 3:0:3 6:7:4 10:12:3 14:7:2',
  A=('A A G A D A G A', ['0:E5:2 2:E5:1 3:G5:2 5:F#5:1 6:E5:2 8:C#5:2 10:E5:4', '0:A4:2 2:C#5:1 3:E5:3 6:C#5:4', '0:D5:2 2:D5:1 3:G5:2 5:F#5:1 6:D5:2 8:B4:2 10:D5:4', '0:C#5:2 2:D5:1 3:E5:3 6:A4:4', '0:F#5:2 2:F#5:1 3:A5:2 5:G5:1 6:F#5:2 8:D5:2 10:F#5:4', '0:E5:2 2:E5:1 3:G5:2 5:F#5:1 6:E5:2 8:C#5:2 10:A4:4', '0:B4:2 2:D5:1 3:G5:3 6:F#5:2 8:D5:2 10:B4:2 12:G4:2', '0:A4:2 2:C#5:1 3:E5:2 5:G5:1 6:A5:5']),
  B=('D D A A G D E7 A', ['0:A5:3 3:F#5:3 6:D5:3 10:A5:2 12:B5:2 14:A5:2', '0:F#5:6 8:D5:4', '0:G5:3 3:E5:3 6:C#5:3 10:G5:2 12:A5:2 14:G5:2', '0:E5:6 8:A4:4', '0:B5:3 3:G5:3 6:D5:3 10:G5:2 12:A5:2 14:B5:2', '0:A5:3 3:F#5:3 6:D5:4 12:F#5:3', '0:G#5:3 3:B5:3 6:E5:3 10:G#5:2 12:B5:2 14:D6:2', '0:C#6:2 2:B5:1 3:A5:5'])),
 'mata': dict(bpm=114, sw=.04, form='A B C D', lead='flauta', lead2='lead', comp='kalimba', pad='pad', baixo='sub', lv=.6, l2v=.5, rev=.26, arp=1, mix=dict(env=-23.5, bat=-19),
  d=dict(alfaia=('x..x..x...x..x..|x..x..x..x..x...', .7, 0), bumbo=('x...............', .5, 0), caixa=('....x..x....x...', .16, .15), fant=('o.oo.oo.oo.oo.oo', .6, .15), ago1=('x.x..x......x...', .14, -.42), ago2=('........x.x....x', .14, -.42), chac=('x..xx..xx..xx..x', .16, .42), palma=('....x.......x...', .2, 0)),
  compP='x.xx.xx.x.xx.xx.', bx='0:0:3 3:0:2 6:0:3 10:7:2 13:0:2',
  A=('Dm Dm Bb C Dm Dm Gm A7', ['0:D5:3 3:F5:3 6:A5:6 14:G5:2', '0:A5:2 3:G5:2 6:F5:2 8:E5:2 10:D5:4', '0:D5:3 3:F5:3 6:Bb5:6 14:A5:2', '0:G5:2 3:F5:2 6:E5:2 8:D5:2 10:C5:4', '0:D5:3 3:F5:3 6:A5:4 10:D6:5', '0:C6:2 3:A5:2 6:G5:2 8:F5:2 10:A5:4', '0:Bb5:3 3:A5:3 6:G5:4 12:D5:3', '0:E5:3 3:G5:3 6:C#5:4']),
  B=('Gm C F Bb Gm A7 Dm Dm', ['0:G5:2 2:A5:2 4:Bb5:2 6:D6:6', '0:G5:2 2:A5:2 4:Bb5:2 6:C6:6', '0:F5:2 2:G5:2 4:A5:2 6:C6:6', '0:F5:2 2:G5:2 4:A5:2 6:Bb5:6', '0:G5:2 2:A5:2 4:Bb5:2 6:D6:4 12:F6:3', '0:E6:6 8:C#6:3 12:A5:3', '0:D6:10', ''])),
 'marginal': dict(bpm=130, sw=0, form='A B C D', lead='lead', lead2='lead', comp='kalimba', pad='pad', baixo='sub', lv=.6, l2v=.6, rev=.17, arp=1, bomba=.45, mix=dict(bat=-19, harm=-21.5),
  d=dict(bumbo=('x..x....x..x....|x..x....x..x..x.', .72, 0), palma=('......x.....x...', .42, 0), tamb=('..x.x.x...x.x...', .19, .35), hat=('x.x.x.x.x.x.x.x.', .15, -.3), hato=('..............x.|......x.......x.', .13, -.3), tom=('................|..............xx', .3, .2), fant=('.o..o..o.o..o..o', .4, .1)),
  compP='x.x.x.x.x.x.x.x.', bx='0:0:3 3:0:2 6:12:1 8:0:3 11:7:2 14:10:2',
  A=('Em Em C D Em Em Am B7', ['0:E5:2 3:E5:2 6:G5:2 8:B5:4 14:A5:2', '0:G5:2 3:E5:2 6:D5:2 8:E5:5', '0:E5:2 3:E5:2 6:G5:2 8:C6:4 14:B5:2', '0:A5:2 3:F#5:2 6:E5:2 8:D5:5', '0:E5:2 3:E5:2 6:G5:2 8:B5:4 14:D6:2', '0:E6:3 3:D6:3 6:B5:2 8:G5:5', '0:A5:2 3:A5:2 6:C6:2 8:E6:4 14:D6:2', '0:B5:4 6:A5:2 8:F#5:3 12:D#5:3']),
  B=('C D Bm Em C D Em Em', ['0:G5:6 6:E5:2 8:C6:6', '0:A5:6 6:F#5:2 8:D6:6', '0:F#6:4 4:D6:4 8:B5:6', '0:G5:4 4:B5:4 8:E6:6', '0:E6:6 6:D6:2 8:C6:4 12:G5:4', '0:F#6:6 6:E6:2 8:D6:4 12:A5:4', '0:E6:10', ''])),
}
def abaixo(m, ch, alvo):  # nota do acorde logo abaixo da melodia (segunda voz)
    for k in range(m - 3, m - 10, -1):
        if (k - ch[0]) % 12 in [q % 12 for q in ch[1]]: return k
    return m - 12
def faz(nome, so=None):
    g = S[nome]; sd = 60 / g['bpm'] / 4; form = g['form'].split(); bars = 8 * len(form); L = int(round(bars * 16 * sd * SR)); tail = 4 * SR; r = np.random.default_rng(len(nome))
    B = {k: np.zeros((2, L + tail)) for k in ('bat', 'baixo', 'harm', 'solo', 'env', 'eco')}
    def put(bus, x, t, v, p=0, env=0, eco=0):
        i = int(max(0, t) * SR) ; s = pan(x, p) * v; j = min(i + s.shape[1], L + tail); s = s[:, :j - i]; B[bus][:, i:j] += s
        if env: B['env'][:, i:j] += s * env
        if eco: B['eco'][:, i:j] += s * eco
    for bar in range(bars):
        sec = form[bar // 8]; b8 = bar % 8; src = g['A'] if sec in 'AC' else g['B']; ch = [acorde(c) for c in src[0].split()][b8]; t0 = bar * 16 * sd; isB = sec in 'BD'; cheio = sec in 'CD' or len(form) == 2; quebra = b8 == 7 and isB
        tt = lambda s: t0 + (s + (g['sw'] if s & 1 else 0)) * sd
        hum = lambda a=.004: r.normal(0, a)
        # percussão: camadas entram por seção; última barra de B vira
        for n, (p, v, pn) in g['d'].items():
            if sec == 'A' and len(form) > 2 and n in ('ago1', 'ago2', 'cuica', 'cuica2', 'palma' if g['pad'] == 'pad' and nome == 'mata' else ''): continue
            ps = p.split('|'); q = ps[bar % len(ps)]
            for s, x in enumerate(q):
                if x == '.' or (quebra and s >= 8 and n not in ('surdo', 'zab', 'alfaia', 'bumbo', 'chac', 'tri2')): continue
                ac = 1 + (.12 if s % 4 == 0 else -.06 * (s % 2)); put('bat', perc(n), tt(s) + hum(.0025), v * ac * (.55 if x == 'o' else 1) * (1 + hum(.05)), pn, env=.10 if n not in ('surdo', 'surdo2', 'bumbo', 'zab', 'alfaia') else .03)
        if quebra:
            for s, a in ((8, .5), (10, .55), (11, .65), (12, .75), (14, .85), (15, .95)): put('bat', perc('caixa' if g['baixo'] == 'baixo' else 'tom'), tt(s), a * .42, -.1 + s * .02, env=.15)
        elif b8 == 3 and cheio: put('bat', perc('caixa' if g['baixo'] == 'baixo' else 'tom'), tt(14), .2, .1, env=.15)
        if b8 == 0 and (bar or 1): put('bat', perc('prato'), t0, .16 if not bar else .22, .2, env=.2)
        if b8 == 7 and not quebra and g['pad'] == 'pad': put('bat', perc('sobe'), t0 + 16 * sd - 1.85, .11, 0, env=.2)
        # baixo
        for x in g['bx'].split():
            s, iv, l = map(int, x.split(':'))
            if iv == 7 and 7 not in ch[1]: iv = 0
            if iv == 10: iv = 10 if 10 in ch[1] else 7
            m = 36 + ch[0] + iv; m -= 12 * (m > 52)
            if b8 % 4 == 3 and s >= 13 and iv != 0: m = 36 + ch[0] + (2 if 3 not in ch[1] else 0)
            put('baixo', nota(g['baixo'], m, round(l * sd * .92, 3)), tt(s) + hum(.002), .62 * (1 + hum(.04)))
        # harmonia
        cp = g['compP']
        if not quebra or g.get('arp'):
            for s, x in enumerate(cp):
                if x != 'x': continue
                if g.get('arp'):
                    q = ch[1]; k = (s * 3 // 2 + bar * 2) % (len(q) * 2); m = 60 + ch[0] + q[k % len(q)] + 12 * (k >= len(q)); m -= 12 * (m > 79); put('harm', nota(g['comp'], m, .3), tt(s) + hum(.002), (.20 if s % 4 == 0 else .14) * (1.15 if isB else 1), .45 if s % 4 else -.45, env=.3, eco=.22)
                else:
                    nx = next((k for k in range(s + 1, 17) if k == 16 or cp[k] == 'x'), 16)
                    for j, i in enumerate(ch[1][-3:] if len(ch[1]) > 3 else ch[1]):
                        m = 55 + ((ch[0] + i - 7) % 12) + (12 if g['comp'] == 'cavaco' else 0); put('harm', nota(g['comp'], m, round(min(nx - s, 3) * sd * .8, 3)), tt(s) + j * .007 + hum(.002), (.24 if s % 8 == 0 else .185), -.32, env=.10)
        if g['pad'] and (cheio or isB or g['pad'] == 'pad'):
            for j, i in enumerate(ch[1][-3:] if len(ch[1]) > 3 else ch[1]):
                m = 55 + ((ch[0] + i - 7) % 12); put('harm', nota(g['pad'], m, round(15.4 * sd, 3)), t0, .15 if g['pad'] == 'pad' else .13, (-.6, .1, .6)[j], env=.35)
        if g.get('stab') and cheio and not isB:  # resposta dos metais
            for s in ((11, 14) if b8 % 2 else ()):
                for j, i in enumerate(ch[1][-3:]): put('harm', nota('metal', 60 + ((ch[0] + i) % 12), round(1.5 * sd, 3)), tt(s), .17, (.15, .4, .6)[j], env=.3)
        # melodia
        ins = g['lead2'] if isB else g['lead']; lv = g['l2v'] if isB else g['lv']
        for s, m, l in mel(src[1][b8]):
            du = round(l * sd * (.97 if l > 3 else .86), 3); ex = .06 if ins != 'kalimba' else 0; put('solo', nota(ins, m, du), tt(s) + hum(.003), lv * (1.06 if s % 8 == 0 else .95), .04, env=.42, eco=.16)
            if cheio: # segunda voz
                m2 = abaixo(m, ch, 4); i2 = ins if g.get('terca') else ('kalimba' if ins == 'flauta' else 'flauta' if ins in ('kalimba', 'metal') else ins); put('solo', nota(i2, m2 if g.get('terca') or ins == 'lead' else m - 12, du), tt(s) + .008 + hum(.003), lv * .42, -.3, env=.4)
        # contracanto nos respiros da seção C
        if sec == 'C' and b8 in (1, 3, 5):
            q = ch[1]
            for k, s in enumerate((12, 13, 14, 15) if nome != 'menu' else (12, 14)): put('harm', nota('cavaco' if g['baixo'] == 'baixo' else 'kalimba', 72 + ((ch[0] + q[k % len(q)]) % 12), .12), tt(s), .15, .5, env=.3, eco=.2)
    wrap = lambda x: (lambda y: (y.__setitem__((slice(None), slice(0, x.shape[1] - L)), y[:, :x.shape[1] - L] + x[:, L:]), y)[1])(x[:, :L].copy())  # cauda volta ao começo: loop circular
    # filtros também circulares: processa duas voltas e guarda a segunda
    circ = lambda x, f: f(np.concatenate([x, x], 1))[:, L:]
    I = ir(1.1 + g['rev'] * 6, 4800); env = circ(wrap(B['env']), lambda x: rev(hp(x, 260), I)[:, :2 * L])
    e = wrap(B['eco']); dl = int(3 * sd * SR); ec = sum(np.roll(e[::(-1 if k % 2 else 1)], dl * k, 1) * .42 ** k for k in (1, 2, 3)); ec = circ(ec, lambda x: lp(hp(x, 350), 3200))
    bat, bx, ha, so_ = (wrap(B[k]) for k in ('bat', 'baixo', 'harm', 'solo'))
    bx = circ(bx, lambda x: peak(shelf(lp(hp(x, 38), 4200), 110, -3.5, False), 260, .7, 4)); ha = circ(ha, lambda x: peak(hp(x, 170), 2800, .8, -2.5)); so_ = circ(so_, lambda x: peak(hp(x, 220), 3000, 1, -2)); bat = circ(bat, lambda x: sat(hp(x, 32), 1.15))
    kick = np.max(np.abs(circ(bat, lambda x: lp(x, 130))), 0); a = np.exp(-1 / (.09 * SR)); k2 = np.concatenate([kick, kick]); en = signal.lfilter([1 - a], [1, -a], maximum_filter1d(k2, 900))[L:]; duck = 1 - g.get('bomba', .22) * np.clip(en / (np.percentile(en, 97) + 1e-9), 0, 1)
    sl = np.sqrt(np.maximum(0, uniform_filter1d(np.mean(so_ ** 2, 0), 6000, mode='wrap'))); ha = ha * (1 - .22 * np.clip(sl / (np.percentile(sl, 90) + 1e-9), 0, 1)); f = {'bat': bat, 'baixo': bx * duck, 'harm': ha * (.4 + .6 * duck), 'solo': so_, 'env': env * g['rev'] * 3.2, 'eco': ec * 3.5}
    alvo = dict(bat=-19.5, baixo=-20.5, harm=-22, solo=-17.5, env=-26, eco=-30); alvo.update(g.get('mix', {}))  # LUFS por grupo: solo > percussão > baixo > harmonia
    for k in f:
        if k == 'bat': f[k] = circ(f[k], lambda x: shelf(x, 1800, 5.0))
        if np.any(f[k]): f[k] = f[k] * 10 ** ((alvo[k] - lufs(f[k])) / 20)
    mix = sum(f.values()); mono = mix.mean(0); lo = circ(mix, lambda x: lp(x, 140)); mix = mix - lo + lo.mean(0)  # graves em mono
    mix = circ(mix, lambda x: shelf(peak(peak(x, 3200, .7, -1.5), 210, .8, 1.2), 2600, 3.0)); mix = mix * 10 ** ((-17 - lufs(mix)) / 20)
    mix = circ(mix, lambda x: comp(x, -17, 2.2)); mix = sat(mix * 1.25, .9)
    for _ in range(3): mix = limit(mix * 10 ** ((-16 - lufs(mix)) / 20), .76)
    return mix, {k: float(lufs(v)) if np.any(v) else None for k, v in f.items()}
PAD = .15
if __name__ == '__main__':
    out, nome = sys.argv[1], sys.argv[2]; m, st = faz(nome); p = int(PAD * SR); x = np.concatenate([m[:, -p:], m, m[:, :p]], 1); sz = mp3(f'{out}/{nome}.mp3', x, 84); np.save(f'{TMP}{nome}.npy', m.astype('f4'))
    print(json.dumps(dict(nome=nome, dur=m.shape[1] / SR, kb=sz // 1024, lufs=round(float(lufs(m)), 2), pico=round(float(np.max(np.abs(m))), 3), crista=round(20 * np.log10(np.max(np.abs(m)) / np.sqrt(np.mean(m ** 2))), 1), buses={k: v and round(v, 1) for k, v in st.items()})))
