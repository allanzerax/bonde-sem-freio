from molde import *; from molde import _para
C = Cena(); C.piv = PIV
BR, AZUL, CIANO, PRETO, CINZA = '#f3ece6', '#1477f5', '#00c4ff', '#1b1a24', '#34323f'
K = kart(C, BR, AZUL, CIANO, claro=AZUL, farol='#35c8ff', asa=AZUL, plaqueta=BR, luz_tras='#ff2a1a', aro_fin='luz')
# painel azul no capô, com ponto aceso
pts = [(-.07,.0),(.07,.0),(.125,.2),(.13,.5),(.09,.62),(-.09,.62),(-.13,.5),(-.125,.2)]
contorno(C, 'carro', K['cheio'], pts, (0,-1,0), AZUL, .005, plano=lambda x,y: (x,.9,.98-y))
contorno(C, 'carro', K['cheio'], [(.04*np.cos(a),.055*np.sin(a)) for a in np.linspace(0,2*pi,24,False)], (0,-1,0), CIANO, .009, 'luz', plano=lambda x,y: (x,.9,.78-y))
for s in (1,-1): contorno(C, 'carro', K['cheio'], [(-.3,-.06),(.26,-.06),(.3,.01),(-.05,.055),(-.3,.02)], (-s,0,0), AZUL, .005, plano=lambda x,y,s=s: (s*.62,.225+y,-.02-x))
# corpo: peito de casca, juntas pretas
tr = U(ell((0,.55,-.23),(.18,.12,.155)), ell((0,.67,-.22),(.13,.1,.11)), ell((0,.81,-.205),(.19,.15,.15)), k=.06)
C.add('tor', ell((0,.815,-.205),(.2,.158,.158)).cut(box((0,.645,-.2),(.4,.04,.4),.01), .02), BR, 'tinta', .008, 2400); C.add('tor', U(ell((0,.67,-.22),(.135,.1,.115)), k=0), PRETO, 'borr', .009, 700)
C.add('tor', ell((0,.545,-.23),(.18,.095,.155)), BR, 'tinta', .009, 1300)
peito = ell((0,.815,-.205),(.2,.158,.158)); contorno(C, 'tor', peito, [(.062*np.cos(a),.068*np.sin(a)) for a in np.linspace(0,2*pi,32,False)], (0,0,-1), AZUL, .006, plano=lambda x,y: (x,.82+y,.3))
contorno(C, 'tor', peito, [(.055*np.cos(a),.055*np.sin(a)) for a in np.linspace(0,2*pi,28,False)], (0,0,1), '#c9c4cc', .005, plano=lambda x,y: (x,.86+y,-.7))
C.add('tor', cyl((0,.99,-.2),.062,.07,.01), PRETO, 'borr', .007, 500)
P = pernas(C, BR, AZUL, BR, 'tinta'); C.add('tor', tor((.108,.476,.12),.069,.014, _para((.0,-.2,1))).mir(), PRETO, 'borr', .007, 500)
for s in (1,-1):
    n = 'aL' if s > 0 else 'aR'; o, e, m = A((s*.215,.9,-.2)), A((s*.335,.715,-.02)), A((s*.165,.785,.265)); d = (m-e)/np.linalg.norm(m-e); d1 = (e-o)/np.linalg.norm(e-o)
    braco(C, s, PRETO, PRETO, PRETO, CINZA, dobra=0, gordo=.72, fin='borr')
    C.add(n, ell(o+A((s*.012,.0,0)), (.092,.09,.092)), BR, 'tinta', .007, 1300)                      # ombreira
    C.add(n, cap(lerp(o,e,.55), lerp(o,e,.8), .068,.066), BR, 'tinta', .007, 800)
    C.add(n, ell(lerp(e,m,.36), (.078,.105,.078), _para(d)), BR, 'tinta', .007, 1500); C.add(n, cyl(lerp(e,m,.56), .0745,.022,.012, _para(d)), AZUL, 'tinta', .006, 800)
    h = A((s*.13,.77,.33)); C.add(n, ell(h+A((s*.055,.02,-.03)),(.035,.055,.055), rot(0,s*.2,0)), BR, 'tinta', .006, 700)
# cabeça: capacete largo, visor preto, olhos acesos
hc = A((0,1.245,-.18)); q = lambda x,y,z: hc + A((x,y,z))
cas = U(ell(q(0,.01,0),(.285,.225,.24)), box(q(0,-.02,.0),(.23,.15,.17),.12), k=.08)
vis = box(q(0,-.012,.2),(.2,.118,.16),.075); C.add('head', cas.cut(vis.grow(.012), .014), BR, 'tinta', .007, 6500)
tela = cas.grow(-.006).cap(vis.grow(.014)); C.add('head', tela, '#0d0c14', 'brilho', .0065, 2600)
C.add('head', cas.grow(.004).cap(vis.grow(.022)).cut(vis.grow(.008)), PRETO, 'fosco', .0055, 2400, False)
for s in (1,-1):
    a = np.linspace(-.12,pi+.12,22); arco = [(np.cos(t)*.043, np.sin(t)*.062) for t in a]+[(np.cos(t)*.024, np.sin(t)*.042) for t in a[::-1]]
    contorno(C, 'olho', tela, arco, (0,0,-1), CIANO, .005, 'luz', plano=lambda x,y,s=s: (s*.088+x, hc[1]-.035+y, hc[2]+.5))
    contorno(C, 'pisca', tela, [(-.04,-.008),(.04,-.008),(.04,.008),(-.04,.008)], (0,0,-1), CIANO, .005, 'luz', plano=lambda x,y,s=s: (s*.088+x, hc[1]-.01+y, hc[2]+.5))
    R = rot(0,0,pi/2); cc = q(s*.268,-.0,-.02)
    C.add('head', cyl(cc,.118,.036,.024,R), BR, 'tinta', .0065, 1700); C.add('head', cyl(cc+A((s*.022,0,0)),.092,.03,.008,R), PRETO, 'borr', .0065, 900); C.add('head', ell(cc+A((s*.03,0,0)),(.036,.083,.083)), AZUL, 'tinta', .0062, 1300)
C.add('head', cap(q(.03,.2,-.05), q(.075,.37,-.07), .017,.012), BR, 'tinta', .006, 500); C.add('head', cyl(q(.028,.215,-.045),.038,.016,.008, rot(0,0,-.2)), PRETO, 'borr', .006, 400); C.add('head', ell(q(.08,.395,-.072),.042), BR, 'tinta', .006, 900)
if __name__ == '__main__':
    confere(K, dict(P, tronco=tr)); grava(C.faz(float(sys.argv[2]) if len(sys.argv) > 2 else 1), sys.argv[1])
