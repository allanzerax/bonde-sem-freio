from molde import *
C = Cena(); C.piv = PIV
OSSO, PRETO, VM, AM, LAR, CLARO = '#f6ead2', '#1d1a22', '#d3182a', '#ffbf2a', '#ff7a1c', '#f6efe8'
K = kart(C, VM, CLARO, CLARO, claro=CLARO, farol='#ffd24a', asa=VM, plaqueta=PRETO)
capo(C, K, [(-.05,-.42),(.05,-.42),(.11,.27),(-.11,.27)], CLARO); lado(C, K, [(-.3,-.06),(.28,-.06),(.3,-.0),(-.3,.02)], CLARO)
tr = tronco(.96,1.); C.add('tor', tr, CLARO, 'pano', .009, 1500); jaqueta(C, tr, PRETO, AM, .055, barra=AM); cinto(C, tr, PRETO, AM, .575); lenco(C, VM, .965, .112, .042, '#a80f20')
pescoco(C, OSSO, .062, 'fosco'); P = pernas(C, PRETO, PRETO, CLARO)
for s in (1,-1):
    f,o,e,m = braco(C, s, PRETO, PRETO, OSSO, AM, dobra=.62, gordo=1.); 
    for d_ in (.03,.075,.12): emblema(C, s, f, o, e, estrela(4,.5), .02, AM, .005, d_)
hc = A((0,1.235,-.17)); q = lambda x,y,z: hc+A((x,y,z))
cab = U(ell(q(0,.055,-.02),(.218,.2,.21)), ell(q(.11,-.03,.085),(.075,.05,.07)).mir(), box(q(0,-.115,.07),(.095,.062,.09),.045), k=.06)
buraco = ell(q(.088,.012,.19),(.062,.066,.07),rot(0,.3,-.15)).mir(); nar = U(cap(q(.012,-.045,.2),q(.018,-.075,.21),.008,.011),k=0).mir()
inteiro = cab; cab = cab.cut(buraco,.015).cut(nar.grow(.004),.006).cut(ell(q(.17,-.1,.09),(.045,.04,.08)).mir(),.03)
cab = cab.cut(box(q(0,-.122,.16),(.088,.036,.06),.012),.01); C.add('head', cab, OSSO, 'fosco', .005, 6500)
C.add('head', inteiro.grow(-.03).cap(box(q(0,-.02,.12),(.16,.15,.16),.01)), '#120d14', 'fosco', .006, 1500, False)
for y,t in ((-.106,.0165),(-.1395,.0165)):
    for i in range(6): x = (i-2.5)*.029; z = adere_z(inteiro, A([q(x,y,0)]))[0]; C.add('head', box((x,hc[1]+y,z-.012),(.0132,t,.014),.0065,rot(0,x*4,0)), '#fffaf0', 'brilho', .0042, 260, False)
for s in (1,-1): c = q(s*.086,.012,.135); C.add('olho', ell(c,(.021,.024,.018)), '#ffcf3a', 'luz', .005, 300, False); C.add('pisca', ell(c,(.024,.005,.016)), '#ffcf3a', 'luz', .005, 200, False)
casca(C, inteiro, lambda p: np.maximum(nar.grow(.004)(np.c_[p[:,:2],np.full(len(p),hc[2]+.205)])*.9, hc[2]+.1-p[:,2]), '#120d14', .002, 'fosco', .004, 500)
# sombreiro
R = rot(-.16); hb = q(0,.135,-.03); aba_h = lambda r: 1.15*np.clip(r-.24,0,1)**1.5
def aba(p): v = (p-hb)@R; r = np.hypot(v[:,0],v[:,2]); return np.maximum(np.abs(v[:,1]-aba_h(r))-.013, r-.42)*.8-.004
A_ = F(aba, hb-A((.46,.12,.46)), hb+A((.46,.25,.46))); C.add('head', A_, PRETO, 'pano', .0068, 3000)
pol = lambda p: (lambda v: (np.hypot(v[:,0],v[:,2]), np.abs(((np.arctan2(v[:,0],v[:,2])/(2*pi)*20)%1)-.5)*2))((p-hb)@R)
casca(C, A_, lambda p: (lambda r,z: np.maximum((.315+.045*z-r)*.7, r-.4))(*pol(p)), AM, .003, 'pano', .0055, 5000); casca(C, A_, lambda p: (lambda r,z: np.maximum((.285+.045*z-r)*.7, r-.302-.045*z)*.7)(*pol(p)), LAR, .003, 'pano', .0055, 4500)
copa = U(cap(hb+R@A((0,.04,0)),hb+R@A((0,.2,-.01)),.2,.1),k=0).cap(box(hb+R@A((0,.2,0)),(.4,.2,.4),.01,R))
C.add('head', copa, '#2a2530', 'pano', .0068, 1800); casca(C, copa, lambda p: np.abs(((p-hb)@R)[:,1]-.04)-.03, VM, .004, 'pano', .006, 1200); casca(C, copa, lambda p: (lambda v: np.abs(v[:,1]-.03-.022*np.abs(((np.arctan2(v[:,0],v[:,2])/(2*pi)*14)%1)-.5)*2)-.007)((p-hb)@R)*.8, AM, .007, 'pano', .005, 1800)
if __name__ == '__main__': executa(C, K, dict(P, tronco=tr))
