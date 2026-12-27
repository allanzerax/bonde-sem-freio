from molde import *
C = Cena(); C.piv = PIV
LAR, BR, PRETO, VM, CZ, MAR = '#f2701a', '#fbf0e4', '#1f1c26', '#d8182a', '#34313e', '#3a1c14'
K = kart(C, VM, '#ff9a1a', LAR, claro=PRETO, farol='#ffc04a', asa=PRETO, plaqueta=VM)
capo(C, K, [(-.1,-.42),(.1,-.42),(.14,.27),(-.14,.27)], PRETO)
for x,z,a,b in ((0,.64,.05,.042),(-.062,.71,.02,.027),(-.022,.735,.02,.029),(.022,.735,.02,.029),(.062,.71,.02,.027)): capo(C, K, A(circ(1))*A((a,b))+A((x,0)), LAR, z, .009)
lado(C, K, [(-.3,-.06),(.28,-.06),(.3,-.0),(-.3,.02)], PRETO)
tr = tronco(1.,1.); C.add('tor', tr, PRETO, 'pano', .009, 2400); C.add('tor', tr.grow(.01).cap(box((0,.6,-.2),(.5,.02,.5),.01)), CZ, 'pano', .007, 700); lenco(C, VM, .97, .118, .05, '#a80f20')
pescoco(C, LAR, .09, 'fosco'); P = pernas(C, LAR, BR, BR, 'fosco')
for s in (1,-1): f,o,e,m = braco(C, s, PRETO, LAR, PRETO, CZ, dobra=.1, gordo=1.08); ombro_xadrez(C, s, f, o, e, BR, PRETO)
hc = A((0,1.255,-.18)); q = lambda x,y,z: hc+A((x,y,z)); foc = cap(q(0,-.055,.1),q(0,-.085,.31),.1,.04)
cab = U(ell(q(0,.045,-.02),(.212,.19,.2)), foc, ell(q(.12,-.055,.05),(.11,.085,.09)).mir(), k=.07).u(U(cap(q(.16,-.05,.02),q(.275,-.1,-.01),.06,.004), cap(q(.16,-.0,.0),q(.28,-.02,-.03),.055,.004), cap(q(.13,-.1,.03),q(.21,-.175,.02),.055,.004), k=.01).mir(), .03)
OL = A((.095,.03,.125)); cab = cab.cut(ell(hc+OL+A((0,0,.045)),(.062,.056,.045),rot(0,.35)).mir(),.03)
bl = adere(cab, curva([q(.018,-.13,.33),q(.05,-.125,.25),q(.085,-.11,.18),q(.125,-.07,.14)],11)); cab = cab.cut(tubo(bl,.005).mir(),.006)
def cr(V):
    p = V-hc; x = np.abs(p[:,0]); lim = -.035+.55*np.clip(x-.05,0,1)-.25*np.clip(p[:,2]-.12,0,1); b = (p[:,1] < lim)&(p[:,2] > -.04); so = np.hypot((x-.05)/.035,(p[:,1]-.105)/.02) < 1; c = np.tile(hx(LAR),(len(V),1)); L = np.clip(1.1-tubo(bl,.004).mir()(V)[:,None]/.004,0,1); return c*(1-L*.85)+hx(MAR)*L*.85
C.add('head', cab, cr, 'fosco', .0048, 10000); 
BRC = lambda p: (lambda x,y,z: np.maximum((y+.035-.55*np.clip(x-.05,0,1)+.3*np.clip(z-.12,0,1))*.85, -.03-z))(np.abs(p[:,0]),p[:,1]-hc[1],p[:,2]-hc[2])
sulco = tubo(bl,.0075).mir(); casca(C, cab, lambda p: np.maximum(BRC(p), -sulco(p)), BR, .003, 'fosco', .0046, 5500); casca(C, cab, lambda p: np.maximum((np.hypot((np.abs(p[:,0])-.052)/.03,(p[:,1]-hc[1]-.112)/.017)-1)*.018, hc[2]+.05-p[:,2]), BR, .003, 'fosco', .0045, 500); C.add('head', ell(q(0,-.052,.345),(.03,.024,.024)), PRETO, 'brilho', .0045, 500)
olhos(C, hc, OL, LAR, iris=('#6a3208','#f0a020'), r=.062, bravo=.3, tl=-.28, y0=.012); sobr(C, q, MAR, [(.03,.066,.185),(.07,.088,.185),(.12,.118,.15)], .01)
for s in (1,-1):
    or_ = chato(U(cap(q(s*.115,.17,-.04),q(s*.18,.42,-.05),.088,.008),k=0), hc[2]-.04, .5); de = chato(cap(q(s*.12,.18,.02),q(s*.17,.36,.0),.05,.004), hc[2]+.0, .5)
    C.add('head', or_, LAR, 'fosco', .006, 1500); casca(C, or_, lambda p, de=de: np.maximum(de(p)-.012, hc[2]-.03-p[:,2]), BR, .003, 'fosco', .005, 900); casca(C, or_, lambda p: hc[1]+.33-p[:,1], PRETO, .0035, 'fosco', .005, 900)
C.add('head', U(*[tubo(curva([q(x*.3,.2,.12),q(x*.8,.255,.1),q(x*1.3+.01,.285,.02),q(x*1.6+.015,.3,-.06)],8),np.linspace(.034,.003,8)) for x in (-.05,0,.045)],k=.015), LAR, 'fosco', .006, 800)
cd = tubo(curva([(-.2,.6,-.42),(-.35,.68,-.5),(-.42,.85,-.56),(-.4,1.02,-.62),(-.34,1.14,-.66)],14),np.interp(np.linspace(0,1,14),[0,.45,.7,1],[.035,.1,.095,.005])); C.add('tor', cd, LAR, 'fosco', .008, 1500); casca(C, cd, lambda p: (.95+.022*np.sin(np.arctan2(p[:,0]+.41,p[:,2]+.6)*6)-p[:,1])*.8, BR, .004, 'fosco', .007, 1400, 'tor')
if __name__ == '__main__': executa(C, K, dict(P, tronco=tr))
