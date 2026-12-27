from molde import *
C = Cena(); C.piv = PIV
BR, LAR, ROXO, PRETO, CINZA = '#f5eee6', '#ff8410', '#4a1fb8', '#1b1a24', '#c9c2cc'
K = kart(C, BR, LAR, LAR, claro=LAR, farol='#ffb52e', asa=LAR, plaqueta=ROXO)
capo(C, K, [(-.1,-.42),(.1,-.42),(.15,-.1),(.13,.26),(-.13,.26),(-.15,-.1)], ROXO); capo(C, K, circ(.055), LAR, .72, .009); capo(C, K, [(.105*np.cos(a)*(1 if i<24 else .82), .03*np.sin(a)*(1 if i<24 else .5)) for i,a in enumerate(np.r_[np.linspace(0,2*pi,24),np.linspace(2*pi,0,24)])], '#ffd9a0', .72, .012)
lado(C, K, [(-.3,-.06),(.28,-.06),(.3,-.01),(-.3,.01)], ROXO)
tr = tronco(1.06,1.08); C.add('tor', tr, BR, 'pano', .0085, 3000)
C.add('tor', tr.grow(.016).cap(box((.115,.82,-.2),(.026,.16,.3),.01).mir(), .01), LAR, 'pano', .006, 2200); C.add('tor', tr.grow(.018).cap(box((0,.66,-.2),(.5,.03,.5),.01), .01), LAR, 'couro', .007, 1000)
C.add('tor', box((0,.79,-.052),(.062,.045,.02),.014, rot(-.1)), LAR, 'tinta', .006, 500); C.add('tor', box((0,.79,-.03),(.042,.026,.012),.008, rot(-.1)), '#ffb560', 'tinta', .005, 300)
C.add('tor', box((0,.84,-.4),(.15,.15,.06),.05), LAR, 'pano', .009, 1200); C.add('tor', box((0,.8,-.465),(.09,.05,.02),.016), BR, 'pano', .007, 500)
for y in (.93,): C.add('tor', cyl((0,y+.05,-.2),.15,.03,.02), CINZA, 'metal', .008, 1000); C.add('tor', tor((0,y+.05,-.2),.152,.013), LAR, 'tinta', .006, 900)
P = pernas(C, BR, CINZA, BR)
anel = [(np.cos(a)*(1 if i<20 else .8), .32*np.sin(a)*(1 if i<20 else .45)) for i,a in enumerate(np.r_[np.linspace(0,2*pi,20),np.linspace(2*pi,0,20)])]
for s in (1,-1):
    f,o,e,m = braco(C, s, BR, BR, BR, LAR, dobra=.6, gordo=1.18, cor_dobra=LAR); emblema(C, s, f, o, e, circ(), .036, '#f2541b'); emblema(C, s, f, o, e, anel, .06, LAR, .008)
hc = A((0,1.27,-.19)); q = lambda x,y,z: hc+A((x,y,z)); cas = ell(q(0,0,0),(.275,.262,.27)); vis = ell(q(0,.0,.16),(.235,.2,.2))
C.add('head', cas.cut(vis.grow(.01), .012), BR, 'tinta', .007, 5000); C.add('head', cas.grow(.012).cap(vis.grow(.03)).cut(vis.grow(.004), .008), CINZA, 'tinta', .006, 2600)
lente = cas.grow(.004).cap(vis.grow(.012), .01)
def cor(V): t = np.clip((V[:,1]-hc[1]+.2)/.4,0,1)[:,None]; return hx('#1c0b4e')*(1-t)+hx('#4a1cc0')*t
C.add('head', lente, cor, 'brilho', .0065, 3000)
contorno(C, 'head', lente, [(-.03,-.03),(.02,.045),(.045,.045),(-.01,-.045)], (0,0,-1), '#cbb0ff', .003, 'brilho', plano=lambda x,y: (hc[0]+.115+x, hc[1]+.085+y, .5))
R = rot(0,0,pi/2)
for s in (1,-1): c = q(s*.268,-.02,-.03); C.add('head', cyl(c,.1,.034,.02,R), CINZA, 'tinta', .0065, 1200); C.add('head', cyl(c+A((s*.022,0,0)),.076,.03,.016,R), LAR, 'tinta', .006, 1100)
if __name__ == '__main__': executa(C, K, dict(P, tronco=tr))
