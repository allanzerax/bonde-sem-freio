from molde import *; from molde import _para
C = Cena(); C.piv = PIV
RX, LIL, OURO, PELE, CAB = '#7a2fc4', '#b06cf0', '#ffc02a', '#f3b28c', '#b8330f'
K = kart(C, RX, OURO, OURO, claro=OURO, farol='#ffd86a', asa=OURO, plaqueta=RX)
capo(C, K, A([(-1,-.6),(-1,.5),(-.5,-.02),(0,.75),(.5,-.02),(1,.5),(1,-.6)])*.13, OURO, .66); lado(C, K, [(-.3,-.06),(.28,-.06),(.3,-.02),(.1,-.0),(-.05,.035),(-.2,.0),(-.3,-.02)], OURO)
tr = U(ell((0,.55,-.23),(.2,.13,.17)), ell((0,.69,-.22),(.125,.16,.11)), ell((0,.825,-.2),(.165,.12,.128)), k=.09); ombro = U(tr, cap((0,.9,-.21),(.165,.895,-.205),.068,.066).mir(), k=.08)
C.add('tor', ombro, PELE, 'pele', .0085, 1600); C.add('tor', tr.grow(.012).cap(box((0,.7,-.2),(.5,.19,.5),.01)), RX, 'pano', .0075, 2600); C.add('tor', tr.grow(.02).cap(box((0,.875,-.2),(.5,.02,.5),.01)), OURO, 'tinta', .006, 900)
for y in (.72,): C.add('tor', tr.grow(.022).cap(box((0,y-.05,-.2),(.5,.02,.5),.01)), OURO, 'tinta', .0065, 900); C.add('tor', ell((0,y-.05,-.07),(.04,.045,.02)), '#e0308a', 'brilho', .005, 400)
C.add('tor', tr.grow(.016).cap(box((0,.77,-.0),(.02,.1,.2),.008)), LIL, 'pano', .006, 700); C.add('tor', ell((0,.865,-.06),(.028,.03,.018)), '#ff9a1f', 'brilho', .005, 300)
pescoco(C, PELE, .07); C.add('tor', tor((0,.965,-.2),.082,.01,rot(.15)), OURO, 'metal', .005, 500)
P = pernas(C, RX, OURO, OURO); C.add('tor', U(ell((0,.52,-.1),(.215,.09,.2)),k=0), RX, 'pano', .01, 900)
for s in (1,-1): n = 'aL' if s > 0 else 'aR'; f,o,e,m = braco(C, s, PELE, PELE, LIL, OURO, dobra=0, gordo=.86, fin='pele'); C.add(n, U(ell(o+A((s*.02,.0,.0)),(.115,.1,.11)), k=0), RX, 'pano', .007, 1600); C.add(n, tor(lerp(o,e,.42),.074,.013,_para(e-o)), OURO, 'tinta', .0055, 500)
hc = A((0,1.265,-.165)); cab, OL, q, _ = humano(C, hc, PELE, .97, .95, .92, None, 'linha', rub=('#f0604a',.45), traco='#7a1c22'); sobr(C, q, '#7a200c', SB, .0105); olhos(C, hc, OL, PELE, iris=('#1c5a34','#3fb86a'), r=.068, bravo=.06, cilio=True, tl=-.36, y0=.014)
fio = fios(q); M = [ell(q(0,.06,-.035),(.232,.226,.222)).cut(ell(q(-.02,-.075,.14),(.2,.255,.2),rot(0,0,.05)),.02)]
M += [fio([(.03,.24,.1),(-.1,.2,.165),(-.19,.09,.13),(-.225,-.04,.08),(-.24,-.17,.08),(-.2,-.27,.12),(-.235,-.35,.1)],[.03,.055,.058,.055,.055,.04,.004]), fio([(.03,.24,.1),(.13,.18,.15),(.2,.08,.12),(.23,-.04,.075),(.245,-.17,.07),(.2,-.28,.11),(.24,-.36,.09)],[.03,.05,.055,.055,.055,.042,.004])]
for x,y,z,g in ((-.17,-.38,-.2,.09),(-.06,-.42,-.3,.1),(.06,-.41,-.3,.1),(.17,-.37,-.2,.09),(0,-.36,-.26,.1)): M.append(fio([(x*.6,.2,-.14),(x*1.2,.02,-.2),(x*1.35,-.16,z-.03),(x*1.05,-.28,z),(x*1.3,y,z-.05)],[.09,g*1.05,g,g*.75,.004]))
C.add('head', U(*M,k=.018), tom(CAB,'#ff7a2e',hc[1]-.3,hc[1]+.4,.2), 'cabelo', .0066, 9500)
cx = lambda p: (lambda v: np.maximum.reduce([np.abs(np.hypot(v[:,0],v[:,2])-(.135+.16*v[:,1]))-.0085, -v[:,1]-.02, (v[:,1]-(.05+.055*np.abs(np.cos(np.arctan2(v[:,0],v[:,2])*2.5))))*.55]))((p-q(0,.215,-.03))@rot(-.12))
C.add('head', F(cx, q(-.2,.15,-.24), q(.2,.42,.18)), OURO, 'tinta', .0052, 2600)
for i in range(5): a = i*2*pi/5; C.add('head', ell(q(0,.215,-.03)+rot(-.12)@A((np.sin(a)*.157,.118,np.cos(a)*.157)),.017), OURO, 'tinta', .005, 260); C.add('head', ell(q(0,.215,-.03)+rot(-.12)@A((np.sin(a)*.145,.022,np.cos(a)*.145)),(.018,.02,.018)), '#ff4fa8', 'brilho', .005, 220)
for s in (1,-1): C.add('head', ell(q(s*.195,-.115,.045),(.02,.026,.02)), OURO, 'metal', .005, 260)
if __name__ == '__main__': executa(C, K, dict(P, tronco=tr))
