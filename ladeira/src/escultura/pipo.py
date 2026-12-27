from molde import *
C = Cena(); C.piv = PIV
BR, ROSA, VM, PRETO, MAR, LAR = '#fbf3ee', '#ff8fa3', '#e0182c', '#22202a', '#6b3a1c', '#ff9a1a'
K = kart(C, BR, VM, VM, claro=VM, farol='#ffb84a', asa=VM, plaqueta=BR)
capo(C, K, [(-.09,-.4),(.09,-.4),(.13,.27),(-.13,.27)], VM); capo(C, K, circ(.052,1.1), BR, .6, .009)
for s in (1,-1): capo(C, K, [(s*.022+.017*np.cos(a), .085+.05*np.sin(a)) for a in np.linspace(0,2*pi,16,False)], BR, .6, .009)
lado(C, K, [(-.3,-.06),(.28,-.06),(.3,-.0),(-.3,.02)], VM)
tr = tronco(.95,1.); C.add('tor', tr, BR, 'fosco', .009, 1400); C.add('tor', tr.grow(.014).cap(box((0,.77,-.2),(.215,.17,.5),.03),.01), PRETO, 'pano', .0075, 2400); cinto(C, tr, MAR, LAR); lenco(C, VM, .965, .112, .044, '#b80f22')
pescoco(C, BR, .085, 'fosco'); P = pernas(C, PRETO, VM, BR)
for s in (1,-1): braco(C, s, BR, BR, PRETO, '#3a3745', dobra=.6, gordo=.9, fin='fosco')
hc = A((0,1.25,-.18)); q = lambda x,y,z: hc+A((x,y,z)); cab = U(ell(q(0,.05,-.01),(.22,.205,.21)), ell(q(.085,-.075,.1),(.1,.085,.095)).mir(), ell(q(0,-.12,.09),(.1,.09,.1)), k=.07)
OL = A((.093,.02,.13)); cab = cab.cut(ell(hc+OL+A((0,0,.045)),(.062,.07,.045),rot(0,.3)).mir(),.03); cab = bocona(C, cab, q(0,-.105,.06), .078, .075, .05, (), .3)
C.add('head', box(adere_ponto(cab, q(0,-.1,.0)),(.03,.022,.01),.007), '#ffffff', 'brilho', .0045, 300)
def cp(V): p = V-hc; b = np.exp(-(((abs(p[:,0])-.15)/.035)**2+((p[:,1]+.05)/.028)**2+((p[:,2]-.12)/.09)**2))[:,None]*.6; return hx(BR)*(1-b)+hx(ROSA)*b
C.add('head', cab, cp, 'fosco', .0055, 7000); C.add('head', ell(q(0,-.043,.207),(.026,.017,.017)), ROSA, 'brilho', .0045, 350)
olhos(C, hc, OL, BR, iris=('#3a1a10','#7a3a1c'), r=.068, bravo=-.12, tl=-.36, y0=.05); 0 and sobr(C, q, '#8a7a80', [(.04,.1,.185),(.08,.12,.178),(.125,.115,.15)], .008)
for s in (1,-1):
    pts = [q(s*.09,.2,-.03),q(s*.12,.34,-.05),q(s*.145,.48,-.07),q(s*(.2 if s < 0 else .16),.6,-.09)]; or_ = chato(tubo(curva(pts,12),np.interp(np.linspace(0,1,12),[0,.35,.75,1],[.05,.072,.062,.012])), hc[2]-.06, .5)
    dent = chato(tubo(curva([p+A((0,.03 if i < 3 else -.05,.062)) for i,p in enumerate(pts)],10),np.interp(np.linspace(0,1,10),[0,.4,.8,1],[.02,.044,.034,.004])), hc[2]+.0, .5)
    C.add('head', or_, BR, 'fosco', .006, 1600); casca(C, or_, lambda p, d=dent: np.maximum(d(np.c_[p[:,:2],np.full(len(p),hc[2]-.005)])-.012, hc[2]-.05-p[:,2]), ROSA, .003, 'fosco', .005, 1200)
oculos(C, q(0,.115,-.01), -.42, MAR, MAR, LAR, '#ffe0a0', .236, .232, .98)
if __name__ == '__main__': executa(C, K, dict(P, tronco=tr))
