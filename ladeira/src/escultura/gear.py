from molde import *
C = Cena(); C.piv = PIV
LAR, OUR, CZ, CE, PRETO, LUZ = '#f08a10', '#ffb01f', '#a0937f', '#5d544b', '#1c1a20', '#ffd21a'
K = kart(C, OUR, LAR, LAR, claro=CZ, farol='#ffe04a', asa=LAR, plaqueta=CE, escuro='#2c2a2e')
capo(C, K, [(-.12,-.4),(.12,-.4),(.14,.26),(-.14,.26)], CE)
C.add('carro', engrenagem(adere(K['cheio'], A([[0,.6,.66]]))[0]+A((0,.006,.0)), .075,.012, rot(.42)), OUR, 'metal', .006, 1500)
tr = tronco(1.05,1.05); peito = box((0,.82,-.2),(.215,.15,.155),.06); C.add('tor', peito, LAR, 'tinta', .0085, 2000); C.add('tor', U(ell((0,.6,-.22),(.18,.14,.15)), k=0), CE, 'tinta', .009, 900)
for y in (.63,.6): C.add('tor', tor((0,y+.03,-.22),.17,.012,None,(1,.85)), CZ, 'tinta', .007, 600)
C.add('tor', box((0,.84,-.045),(.125,.07,.02),.018), OUR, 'tinta', .007, 700); C.add('tor', box((0,.84,-.028),(.1,.047,.012),.01), CE, 'tinta', .006, 500)
for x in (-.05,0,.05): C.add('tor', box((x,.84,-.014),(.012,.034,.006),.005), LUZ, 'luz', .005, 150, False)
C.add('tor', engrenagem((0,.83,-.365),.1,.022, rot(pi/2)), CZ, 'tinta', .006, 1500); C.add('tor', cyl((0,.99,-.2),.09,.05,.015), CE, 'tinta', .008, 500)
P = pernas(C, CE, LAR, CZ, 'tinta')
for s in (1,-1):
    n = 'aL' if s > 0 else 'aR'; f,o,e,m = braco(C, s, CZ, CE, CE, LAR, dobra=0, gordo=1.12, fin='tinta'); d = (m-e)/np.linalg.norm(m-e)
    C.add(n, ell(o+A((s*.02,.02,0)),(.11,.105,.115)), CZ, 'tinta', .0075, 1300); C.add(n, engrenagem(o+A((s*.12,.02,0)),.085,.022, rot(0,0,pi/2)@rot(0,.2,0)), OUR, 'metal', .006, 1600)
    C.add(n, cap(lerp(e,m,.12), lerp(e,m,.62), .08,.088), LAR, 'tinta', .0075, 1100)
hc = A((0,1.24,-.18)); q = lambda x,y,z: hc+A((x,y,z)); cas = U(ell(q(0,.03,0),(.235,.225,.225)), box(q(0,-.06,0),(.2,.13,.18),.09), k=.07); vis = box(q(0,-.005,.2),(.16,.105,.14),.08)
C.add('head', cas.cut(vis.grow(.01), .014), CZ, 'tinta', .007, 5000); C.add('head', cas.grow(.012).cap(vis.grow(.034)).cut(vis.grow(.008), .008), CE, 'tinta', .006, 2400); tela = cas.grow(-.012).cap(vis.grow(.012)); C.add('head', tela, '#15121a', 'fosco', .007, 1600)
for s in (1,-1):
    contorno(C, 'olho', tela, circ(.036,1.5), (0,0,-1), LUZ, .008, 'luz', plano=lambda x,y,s=s: (s*.07+x, hc[1]+y, .5)); contorno(C, 'pisca', tela, circ(.038,.22), (0,0,-1), LUZ, .008, 'luz', plano=lambda x,y,s=s: (s*.07+x, hc[1]+y, .5))
    c = q(s*.232,-.0,-.02); R = rot(0,0,pi/2); C.add('head', cyl(c,.085,.035,.016,R), CE, 'tinta', .0065, 1000); C.add('head', cyl(c+A((s*.026,0,0)),.055,.022,.012,R), LAR, 'tinta', .006, 700)
C.add('head', cyl(q(0,.255,-.01),.06,.03,.014), LAR, 'tinta', .0065, 700)
for a in np.arange(8)*pi/4+pi/8: C.add('head', ell(adere(cas, A([q(np.cos(a)*.185,.17,np.sin(a)*.17)]))[0], .012), CE, 'tinta', .005, 120)
if __name__ == '__main__': executa(C, K, dict(P, tronco=ell((0,.6,-.22),(.18,.14,.15))))
