from molde import *
C = Cena(); C.piv = PIV
VD, BR, ROSA, LAR, PRETO, CINZA = '#9ed61c', '#f2ecf4', '#c22a86', '#ff8a1a', '#1c1a24', '#a49cb8'
K = kart(C, '#8a3fe0', '#3fe0d0', '#9ed61c', claro=BR, farol='#5affc8', asa=ROSA, plaqueta=VD, luz_tras='#ff2a1a')
capo(C, K, circ(.13,1.25), '#3fd8e8', .66, .006, 'brilho'); capo(C, K, [(-.05,.02),(-.02,.09),(.0,.09),(-.028,.01)], '#d8fbff', .7, .01, 'brilho')
for s in (1,-1):
    for i,c in enumerate(('#ffd21f','#3fe0d0','#ff5fb8','#9ed61c')): contorno(C, 'carro', K['cheio'], circ(.034), (-s,0,0), c, .006, 'luz', plano=lambda x,y,s=s,i=i: (s*.62,.235+y,.2-i*.14-x))
tr = tronco(1.02,1.02); C.add('tor', tr, BR, 'pano', .0085, 2800); C.add('tor', tr.grow(.02).cap(box((0,.63,-.2),(.5,.04,.5),.012), .01), ROSA, 'pano', .007, 1000); C.add('tor', box((0,.63,-.05),(.055,.036,.016),.012), LAR, 'tinta', .005, 400)
contorno(C, 'tor', tr, [(-.07,.045),(.07,.045),(0,-.07)], (0,0,-1), LAR, .006, 'pano', plano=lambda x,y: (x,.81+y,.3))
C.add('tor', tor((0,.975,-.205),.115,.045, rot(.1)), ROSA, 'pano', .007, 1400); C.add('tor', cap((0,.95,-.2),(0,1.1,-.19),.075,.075), VD, 'pele', .008, 400)
P = pernas(C, BR, ROSA, BR)
for s in (1,-1): braco(C, s, BR, BR, ROSA, ROSA, dobra=.6, gordo=1.1, cor_dobra=ROSA)
hc = A((0,1.26,-.18)); q = lambda x,y,z: hc+A((x,y,z)); cab = U(ell(q(0,.03,0),(.275,.215,.225)), ell(q(0,-.075,.02),(.215,.145,.18)), k=.1)
OLHOS = [(q(.104,.052,.145),.08,.05),(q(-.104,.052,.145),.08,.05),(q(0,.172,.122),.06,0)] # triangulo: dois grandes e o terceiro na testa
for oc,r,_ in OLHOS: cab = cab.cut(ell(oc+A((0,0,.04)),(r*.96,r*.92,r*.7)), .015)
cab = bocona(C, cab, q(0,-.045,.05), .155, .105, .055, (), .32)
or_ = U(cap(q(.24,-.02,-.02),q(.335,.0,-.035),.05,.075), k=0).cut(ell(q(.385,.0,-.015),(.06,.055,.055)), .02).mir()
def pv(V): b = np.exp(-(((abs(V[:,0])-.19)/.05)**2+((V[:,1]-hc[1]+.03)/.04)**2+((V[:,2]-hc[2]-.13)/.08)**2))[:,None]*.35; return hx(VD)*(1-b)+hx('#f0b51a')*b
C.add('head', cab.u(or_, .03), pv, 'pele', .0062, 7500); C.add('head', ell(q(.35,.0,-.028),(.02,.045,.045)).mir(), '#4d7a10', 'fosco', .007, 400)
for oc,r,vira in OLHOS:
    f = r/.102; mira = (.08-(vira if oc[0]>0 else -vira),-.02,1)
    V,T,Kc,N = esfera_olho(oc, r, mira, [(.32,'#0d0908'),(.38,'#c24a08'),(.62,LAR),(.7,'#7a2a05'),(pi,'#fffaf0')], 44); C.malha('olho', V, T, (lambda K_: lambda _: K_)(Kc), 'brilho', N)
    V,T,Kc,N = esfera_olho(oc+A((.034,.032,.092))*f, .017*f, (0,0,1), [(pi,'#ffffff')], 14); C.malha('olho', V, T, (lambda K_: lambda _: K_)(Kc), 'brilho', N)
    C.add('olho', ell(oc,r+.006).shell(.005).cut(box(oc+A((0,-.022*f,0)),(.2,.1*f,.2),.002,rot(-.1)), .003), VD, 'pele', .005, 900, False); C.add('pisca', ell(oc,r+.008), VD, 'pele', .007, 700, False)
    C.add('pisca', tubo([oc+(r+.011)*A((np.sin(a)*.98,-.25,np.cos(a)*.95)) for a in np.linspace(-.9,.9,9)],.0055), PRETO, 'cabelo', .004, 260, False)
for s in (1,-1): p = curva([q(s*.09,.2,.0),q(s*.125,.29,-.01),q(s*.17,.37,.0)],8); C.add('head', tubo(p, np.linspace(.03,.015,8), k=.01), VD, 'pele', .006, 600); C.add('head', ell(p[-1]+A((s*.012,.03,0)),.048), VD, 'pele', .006, 900)
if __name__ == '__main__': executa(C, K, dict(P, tronco=tr))
