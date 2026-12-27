from molde import *
C = Cena(); C.piv = PIV
PRETO, VM, VE, OURO, PELE, CZ = '#1b1822', '#c8142a', '#8a0c1e', '#ffb82a', '#ece0e8', '#35303f'
K = kart(C, '#26212e', VM, VM, claro=VM, farol='#ff5a4a', asa=VM, plaqueta=PRETO)
MO = [(0,.05),(.02,.09),(.035,.05),(.11,.09),(.17,.03),(.13,.025),(.1,-.02),(.065,.0),(.03,-.035),(0,-.09)]; MO += [(-x,y) for x,y in MO[::-1][1:-1]]
capo(C, K, [(-.12,-.42),(.12,-.42),(.16,.27),(-.16,.27)], VM); capo(C, K, A(MO)*.85, PRETO, .7, .009); lado(C, K, [(-.3,-.06),(.28,-.06),(.3,-.0),(-.3,.02)], VM)
tr = tronco(.98,1.); C.add('tor', tr, PRETO, 'pano', .009, 1900); C.add('tor', tr.grow(.014).cap(box((0,.86,-.0),(.045,.1,.2),.02)), '#f4eef2', 'pano', .006, 900); C.add('tor', tr.grow(.016).cap(box((0,.7,-.2),(.5,.08,.5),.02)), CZ, 'pano', .0075, 1500); cinto(C, tr, PRETO, '#b9b4c4', .575)
pescoco(C, PELE, .072); gola_alta(C, PRETO, VM, .2, .75, .125, .985); capa(C, PRETO, VM, .22, .33)
for s in (1,-1): C.add('tor', tubo(curva([(s*.13,.975,-.09),(s*.07,.945,-.04),(0,.905,-.03)],8),.013), OURO, 'metal', .005, 400)
C.add('tor', cyl((0,.9,-.035),.04,.012,.008,rot(pi/2-.1)), OURO, 'metal', .0045, 700); C.add('tor', ell((0,.9,-.022),(.026,.028,.014)), '#ff2a2a', 'brilho', .004, 400)
P = pernas(C, PRETO, CZ, CZ)
for s in (1,-1): braco(C, s, PRETO, PRETO, '#f4eef2', VM, dobra=.62, gordo=1.); C.add('tor', ell((s*.15,.95,-.2),(.09,.04,.09)), PRETO, 'pano', .008, 600)
hc = A((0,1.28,-.165)); cab, OL, q, _ = humano(C, hc, PELE, .94, .9, 1.05, 'ponta', 'dentes', rub=('#c08ab0',.25), traco='#4a1024'); sobr(C, q, '#14101a', [(.028,.06,.2),(.07,.092,.19),(.12,.128,.158),(.17,.15,.1)], .0145); olhos(C, hc, OL, PELE, iris=('#5a0a10','#e02a2a'), r=.067, bravo=.26, tl=-.26, y0=.016)
for s in (1,-1): z = adere_ponto(cab.grow(-.004), q(s*.05+.006,-.1,.0)); C.add('head', cap(q(s*.052+.006,-.1,.19),q(s*.052+.006,-.142,.196),.0085,.0015), '#ffffff', 'brilho', .003, 250, False)
fio = fios(q); M = [ell(q(0,.065,-.04),(.217,.21,.213)).cut(ell(q(.085,-.03,.14),(.125,.175,.2),rot(0,0,-.35)).mir(),.015)]
M.append(U(ell(q(0,.17,-.02),(.205,.14,.215),rot(-.2)), cap(q(0,.215,.12),q(0,.13,.2),.05,.004), ell(q(.1,.2,.05),(.1,.085,.13)).mir(), k=.04))
for x,y in ((-.12,.1),(-.04,.13),(.04,.12),(.12,.09)): M.append(fio([(x,.22,-.1),(x*1.2,.2,-.22),(x*1.5,y+.03,-.33)],[.07,.06,.004]))
M += [fio([(s*.18,.17,.07),(s*.225,.13,-.02),(s*.24,.12,-.13),(s*.3,.16,-.24)],[.03,.045,.045,.004]) for s in (1,-1)]
sul = U(*[tubo(curva([q(x*.55,.2-abs(x)*.2,.19-abs(x)*.6),q(x,.31-abs(x)*.55,.06),q(x*1.15,.3-abs(x)*.6,-.1),q(x*1.1,.2-abs(x)*.3,-.23)],12),.0065) for x in (-.17,-.11,-.05,.05,.11,.17)],k=0)
C.add('head', U(*M,k=.03).cut(sul,.012), tom('#15121c','#54486c',hc[1]+.05,hc[1]+.42,.25), 'cabelo', .0062, 7500)
if __name__ == '__main__': executa(C, K, dict(P, tronco=tr))
