from molde import *
C = Cena(); C.piv = PIV
VD, VE, AM, LAR, PRETO, BR, CINZA = '#4fbf22', '#23641a', '#f7d64a', '#ff8a12', '#1c1a24', '#f6efe8', '#33303f'
K = kart(C, VD, LAR, LAR, claro=AM, farol='#ffc02a', asa=VE, plaqueta=VD)
capo(C, K, [(-.1,-.4),(.1,-.4),(.14,.28),(.05,.1),(0,.3),(-.05,.1),(-.14,.28)], VE); lado(C, K, [(-.3,-.06),(.28,-.06),(.3,-.0),(.1,-.02),(0,.04),(-.1,-.02),(-.2,.04),(-.3,-.01)], LAR)
tr = tronco(1.12,1.1); C.add('tor', tr, BR, 'pano', .009, 1600)
C.add('tor', tr.grow(.022).cap(box((0,.8,-.2),(.5,.19,.5),.02), .02).cut(box((0,.8,.05),(.07,.4,.2),.02), .012), PRETO, 'pano', .0075, 3200)
for g in (.03,): C.add('tor', tr.grow(g).cap(box((.085,.8,-.02),(.014,.19,.2),.006).mir()), LAR, 'pano', .0055, 1600); C.add('tor', tr.grow(g).cap(box((0,.645,-.2),(.5,.018,.5),.006)).cut(box((0,.7,.05),(.075,.4,.2),.02)), LAR, 'pano', .006, 1100)
C.add('tor', tor((0,.985,-.225),.13,.036, rot(.2),(1.05,.95)).cut(box((0,.95,.02),(.08,.2,.12),.02), .02), LAR, 'pano', .007, 1200)
C.add('tor', cap((0,.93,-.21),(0,1.1,-.2),.115,.11), VD, 'fosco', .008, 700)
P = pernas(C, CINZA, VD, AM)
for s in (1,-1): f,o,e,m = braco(C, s, PRETO, VD, BR, CINZA, dobra=0, gordo=1.2); ombro_xadrez(C, s, f, o, e, BR, PRETO)
hc = A((0,1.235,-.2)); q = lambda x,y,z: hc+A((x,y,z))
cr = U(ell(q(0,.055,-.02),(.205,.165,.2)), cap(q(0,.02,.1),q(0,.02,.38),.12,.088), ell(q(.085,.16,.04),(.075,.07,.08)).mir(), ell(q(.043,.095,.42),(.032,.028,.034)).mir(), ell(q(0,-.02,-.06),(.19,.16,.16)), k=.07)
cr = cr.cut(box(q(0,-.12,.34),(.4,.105,.26),.02, rot(-.1)), .02).cut(ell(q(.045,.115,.445),(.012,.012,.014)).mir(), .006)
def pc(V): t = np.clip((V[:,2]-hc[2]+.12)/-.12,0,1)[:,None]; r = np.clip(1-np.abs(V[:,0])/.05,0,1)[:,None]*(V[:,1]>hc[1]+.1)[:,None]*.35; return hx(VD)*(1-r)+hx(VE)*r
C.add('head', cr, pc, 'fosco', .0068, 7000)
mand = U(cap(q(0,-.09,.0),q(0,-.175,.3),.125,.088), ell(q(0,-.09,-.03),(.165,.11,.13)), k=.05); mand = mand.cut(ell(q(0,-.055,.2),(.085,.085,.21), rot(.28)), .015)
C.add('head', mand, AM, 'fosco', .0068, 4200); C.add('head', ell(q(0,-.125,.17),(.068,.04,.17), rot(.28)), '#ff5a4e', 'brilho', .007, 900); C.add('head', ell(q(0,-.03,.07),(.13,.09,.08)), '#6a1020', 'fosco', .009, 600)
for s in (1,-1):
    for z,t in ((.15,.045),(.25,.042),(.35,.05)):  # raiz do dente encostada na gengiva
        r = adere(cr, A([q(s*.11,-.03,z)]))[0]; r[0] -= s*.018; r[1] += .012; C.add('head', cap(r, r+A((s*.004,-t-.012,.004)), .018,.003), '#fff6e6', 'brilho', .0045, 220)
    for z,t in ((.2,.04),(.29,.045)): r = adere(mand, A([q(s*.085,-.08-.28*(z-.05),z)]))[0]; r[0] -= s*.014; r[1] -= .01; C.add('head', cap(r, r+A((0,t+.014,.006)), .016,.003), '#fff6e6', 'brilho', .0045, 220)
escuros(C, None, .092, hc[1]+.185, hc[2]+.175, PRETO, '#7a35f0', .08,.05,.1, (.2,hc[1]+.12,hc[2]-.08), .3, -.25)
for i,(y,z,t) in enumerate(((.215,.0,.05),(.195,-.1,.06),(.12,-.19,.065),(.02,-.225,.06),(-.07,-.215,.05))): d = A((0,y+.03,z+.02)); d = d/np.linalg.norm(d); C.add('head', cap(q(0,y-.02,z+.01), q(0,y,z)+d*t, .042,.006), VE, 'fosco', .006, 400)
if __name__ == '__main__': executa(C, K, dict(P, tronco=tronco()))
