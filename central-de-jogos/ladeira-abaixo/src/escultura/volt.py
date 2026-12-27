from molde import *
C = Cena(); C.piv = PIV
AMAR, ROXO, PRETO, CINZA, CLARO, MAG, PELE, CAB = '#ffb000', '#7a2fe0', '#1f1b2a', '#322d3f', '#f6efe8', '#c526ff', '#eba271', '#4a2018'
RAIO = [(.18,1),(-.62,-.12),(-.1,-.06),(-.3,-1),(.62,.22),(.08,.14)]
lataria = lambda V: np.where(((V[:,2] > .98 - .35*np.maximum(abs(V[:,0])-.2,0)) & (V[:,1] < .43))[:,None], hx(ROXO), hx('#2a2536'))
K = kart(C, lataria, AMAR, MAG, claro=AMAR, farol='#e58cff', asa=AMAR, plaqueta=ROXO, luz_tras='#d400ff')
contorno(C, 'carro', K['cheio'], A(RAIO)*A((.15,.21)), (0,-1,0), AMAR, .005, plano=lambda x,y: (x, .9, .67-y))
for s in (1,-1): contorno(C, 'carro', K['cheio'], A(RAIO)*A((.12,.075)), (-s,0,0), AMAR, .005, plano=lambda x,y,s=s: (s*.62, .23+y, -.02-x))
# corpo: top preto, barriga de fora, jaqueta curta com capuz caído
tr = U(ell((0,.55,-.23),(.185,.13,.16)), ell((0,.69,-.22),(.135,.16,.115)), ell((0,.825,-.205),(.175,.125,.13)), cap((0,.905,-.21),(.17,.895,-.205),.07,.068).mir(), k=.09)
C.add('tor', tr, PELE, 'pele', .009, 1600)
C.add('tor', tr.grow(.009).cap(box((0,.84,-.2),(.5,.105,.5),.015), .008), PRETO, 'pano', .007, 1500)
jq = tr.grow(.026).cap(box((0,.86,-.2),(.5,.145,.5),.03), .02).cut(box((0,.8,.05),(.085,.4,.215),.02), .012); C.add('tor', jq, AMAR, 'pano', .0075, 3200)
C.add('tor', tr.grow(.03).cap(box((0,.725,-.2),(.5,.026,.5),.012), .01).cut(box((0,.7,.05),(.085,.4,.215),.02), .01), PRETO, 'pano', .007, 1100)
C.add('tor', tr.grow(.02).cap(box((0,.578,-.2),(.5,.027,.5),.01), .01), ROXO, 'couro', .007, 800); C.add('tor', box((0,.58,-.055),(.05,.036,.014),.01).cut(box((0,.58,-.045),(.03,.018,.03),.005)), CLARO, 'metal', .005, 500)
C.add('tor', cap((0,.92,-.21),(0,1.1,-.19),.072,.068), PELE, 'pele', .008, 400); C.add('tor', tor((0,.945,-.205),.08,.009, rot(.15)), PRETO, 'pano', .005, 400)
cz = U(tor((0,.965,-.225),.135,.045, rot(.22), (1.08,.95)), ell((0,.925,-.375),(.135,.085,.07)), k=.07).cut(box((0,.95,.02),(.07,.2,.13),.02), .03); C.add('tor', cz, AMAR, 'pano', .008, 2200)
C.add('tor', tor((0,.985,-.225),.105,.03, rot(.22), (1.05,.95)).cut(box((0,.95,.02),(.07,.2,.13),.02), .02), PRETO, 'pano', .007, 1000)
C.add('tor', ell((0,.985,-.345),(.1,.035,.06), rot(-.5)), PRETO, 'pano', .006, 700)
P = pernas(C, CINZA, AMAR, CLARO)
for s in (1,-1):
    f, o, e, m = braco(C, s, AMAR, PELE, PRETO, CINZA, dobra=.42, gordo=1.14, cor_dobra=PRETO)
    eixo = (e-o)/np.linalg.norm(e-o); lado = A((s*.8,.45,-.25)); lado -= eixo*(lado@eixo); lado /= np.linalg.norm(lado); t2 = np.cross(eixo, lado); c0 = o + eixo*.085 + lado*.3
    contorno(C, 'aL' if s > 0 else 'aR', f, A(RAIO)*A((.062,.085)), -lado, '#fff3c4', .004, 'pano', plano=lambda x,y,c0=c0,eixo=eixo,t2=t2: c0 + t2*x - eixo*y)
# cabeça
hc = A((0,1.265,-.165)); q = lambda x,y,z: hc + A((x,y,z))
cab = U(ell(q(0,.05,-.02),(.216,.21,.21)), ell(q(0,-.065,.035),(.162,.125,.15)), ell(q(.098,-.06,.085),(.078,.07,.072)).mir(), ell(q(0,-.165,.122),(.045,.036,.042)), k=.085)
OL = A((.09,.004,.121)); cab = cab.cut(ell(hc+OL+A((0,.0,.045)),(.066,.068,.047), rot(0,.3)).mir(), .03)
cab = cab.u(U(cap(q(0,-.025,.19),q(0,-.05,.217),.009,.0145), ell(q(.009,-.054,.2),(.009,.008,.011)).mir(), k=.02), .03)
bl = A(curva([q(-.05,-.098,.186),q(-.025,-.112,.196),q(.005,-.113,.2),q(.04,-.098,.195),q(.07,-.073,.18)],13))
bl = adere(cab, bl)
cab = cab.u(tubo(bl[2:11]+A((0,-.008,-.006)), [.006,.009,.0115,.013,.013,.012,.010,.008,.006]), .014).cut(tubo(bl, np.r_[.003,[.0042]*11,.003]), .005).cut(ell(bl[-1],.005), .012)
def pele(V):
    c = np.tile(hx(PELE), (len(V),1)); p = V - hc; b = np.exp(-(((abs(p[:,0])-.125)/.045)**2 + ((p[:,1]+.055)/.036)**2 + ((p[:,2]-.14)/.09)**2))[:,None]; c = c*(1-b*.45) + hx('#e0593f')*b*.45
    d = tubo(bl[1:12]+A((0,-.003,0)), np.r_[.007,.012,[.0155]*7,.012,.007])(V)[:,None]; m = np.clip(-d/.005+.3,0,1); c = c*(1-m*.5) + hx('#c4524a')*m*.5; L = np.clip(1.1-tubo(bl,.004)(V)[:,None]/.0035,0,1); return c*(1-L*.75) + hx('#4a1a16')*L*.75
C.add('head', cab, pele, 'pele', .0045, 10000)
for s in (1,-1): C.add('head', tubo(curva([q(s*x,y+(.008 if s > 0 else 0),z+.004) for x,y,z in ((.035,.084,.194),(.075,.106,.182),(.12,.115,.152),(.162,.09,.1))],10), np.r_[.008,np.linspace(.0125,.004,9)]), '#2c120c', 'cabelo', .004, 600, False)
olhos(C, hc, OL, PELE, r=.069, bravo=.1, cilio=True, tl=-.34, y0=.022)
# cabelo: massa penteada para trás, franja lateral, rabo de cavalo enorme
M = [ell(q(0,.06,-.035),(.23,.225,.222)).cut(ell(q(-.03,-.075,.14),(.235,.215,.2), rot(0,0,.12)), .02)]
def fio(pts, rs): return tubo(curva([q(*p) for p in pts], 12), np.interp(np.linspace(0,1,12), np.linspace(0,1,len(rs)), rs), k=.01)
M += [fio([(.02,.235,.12),(-.09,.2,.17),(-.18,.11,.145),(-.225,.0,.09),(-.215,-.1,.07),(-.17,-.17,.1)], [.03,.055,.055,.045,.032,.004]), fio([(.03,.24,.11),(.12,.2,.155),(.19,.11,.125),(.225,.01,.085),(.235,-.07,.075),(.27,-.13,.09)], [.03,.05,.048,.038,.026,.004]), fio([(-.04,.24,.1),(-.13,.19,.1),(-.215,.06,.04),(-.24,-.06,.02),(-.25,-.16,.05)], [.03,.055,.05,.035,.004])]
raiz = (0,.215,-.18)
for dx, topo, fim, g in ((0,(.0,.40,-.33),(.03,.02,-.60),.125),(.09,(.10,.38,-.30),(.23,.08,-.52),.095),(-.09,(-.10,.39,-.30),(-.22,.03,-.54),.1),(.04,(.05,.45,-.25),(.12,.36,-.62),.085),(-.05,(-.05,.33,-.34),(-.10,-.1,-.50),.095),(.05,(.06,.32,-.34),(.14,-.06,-.47),.085)):
    mei = tuple(lerp(A(topo),A(fim),.55)+A((dx*.4,.05,-.07))); M.append(fio([raiz, topo, mei, fim], [.05,g,g*.95,.004]))
def cabelo(V): t = np.clip((V[:,1]-hc[1])/.45,0,1)[:,None]; w = (.5+.5*np.sin(V[:,0]*70+V[:,2]*22+V[:,1]*12))[:,None]*.16; return hx(CAB)*(1-t*.35-w)+hx('#8a4630')*(t*.35+w)
C.add('head', U(*M, k=.016), cabelo, 'cabelo', .0066, 9500)
C.add('head', tor(q(0,.235,-.2),.055,.02, rot(-.75)), ROXO, 'pano', .006, 600)
# fone
arco = tor(q(0,.03,-.03),.262,.02, rot(pi/2), (1,1)).cap(box(q(0,.2,-.03),(.4,.19,.06),.01), .01); C.add('head', arco, ROXO, 'tinta', .006, 1800); C.add('head', tor(q(0,.03,-.03),.247,.014, rot(pi/2)).cap(box(q(0,.2,-.03),(.4,.17,.06),.01), .01), PRETO, 'couro', .006, 900)
for s in (1,-1):
    cc = q(s*.262,-.015,-.03); RZ = rot(0,0,pi/2)
    C.add('head', cyl(cc-A((s*.028,0,0)),.088,.03,.022,RZ), PRETO, 'couro', .006, 1000); cop = cyl(cc+A((s*.018,0,0)),.098,.028,.016,RZ); C.add('head', cop, '#9a52f5', 'tinta', .0052, 2000)
    disco = cyl(cc+A((s*.03,0,0)),.075,.022,.006,RZ); C.add('head', disco, '#5a14b8', 'tinta', .0045, 1400)
    contorno(C, 'head', disco, A(RAIO)*A((.042,.062)), (-s,0,0), AMAR, .004, plano=lambda x,y,s=s,cc=cc: (cc[0]+s*.08, cc[1]+y, cc[2]-s*x), alcance=.045)
if __name__ == '__main__':
    confere(K, dict(P, tronco=tr)); grava(C.faz(float(sys.argv[2]) if len(sys.argv) > 2 else 1), sys.argv[1])
