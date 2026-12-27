from molde import *
C = Cena(); C.piv = PIV
AZ, VM, AM, LAR, PELE, PRETO = '#1f50c4', '#e01a22', '#ffc21a', '#ff8a12', '#eda577', '#17151f'
K = kart(C, AZ, VM, AM, claro=VM, farol='#ffd24a', asa=VM, plaqueta=AZ)
ESC = [(-.1,.12),(0,.15),(.1,.12),(.1,-.0),(.06,-.09),(0,-.15),(-.06,-.09),(-.1,.0)]; capo(C, K, ESC, LAR, .66); capo(C, K, A(ESC)*.72, VM, .66, .009); lado(C, K, [(-.3,-.06),(.28,-.06),(.3,-.01),(-.3,.01)], VM)
tr = tronco(1.2,1.12); C.add('tor', tr, AZ, 'pano', .009, 2600)
contorno(C, 'tor', tr, [(-.15,.1),(-.06,.1),(0,-.0),(.06,.1),(.15,.1),(.02,-.12),(-.02,-.12)], (0,0,-1), AM, .006, 'pano', plano=lambda x,y: (x,.82+y,.3))
cinto(C, tr, LAR, AM); pescoco(C, PELE, .098); C.add('tor', tor((0,.965,-.205),.115,.022,rot(.15)), VM, 'pano', .007, 900); capa(C, VM, '#a80f1c', .2, .31)
P = pernas(C, AZ, VM, VM)
for s in (1,-1): f,o,e,m = braco(C, s, AZ, AZ, VM, AM, dobra=.62, gordo=1.3, cor_dobra=AZ); C.add('tor', ell((s*.13,.955,-.17),(.075,.03,.07)), VM, 'pano', .007, 500)
hc = A((0,1.262,-.165))
def masc(V, c):
    x, y, z = abs(V[:,0]-hc[0]), V[:,1]-hc[1], V[:,2]-hc[2]; m = np.minimum(np.hypot((x-.095)/.092,(y-.012-.1*(x-.09))/.066)-1, np.maximum(x/.06-1, abs(y-.022)/.034-1)); f = np.maximum(m, np.where(z < .0, 1, -1)); return c
cab, OL, q, _ = humano(C, hc, PELE, 1., 1.3, 1.12, 'redonda', 'dentes', pinta=masc, res=.0046); C.add('head', cap(q(.0,-.172,.133),q(0,-.16,.133),.012), PELE, 'pele', .006, 100)
casca(C, cab, lambda p: (lambda x,y,z: np.maximum(np.minimum((np.hypot((x-.095)/.094,(y-.012-.12*(x-.09))/.068)-1)*.06, np.maximum(x-.06,np.abs(y-.02)-.034)), .02-z))(np.abs(p[:,0]),p[:,1]-hc[1],p[:,2]-hc[2]), PRETO, .0035, 'fosco', .004, 3000); sobr(C, q, '#c98a1c', [(.03,.086,.198),(.075,.104,.186),(.12,.112,.155),(.16,.1,.1)], .0145); olhos(C, hc, OL, PRETO, iris=('#123a78','#2f7de0'), r=.066, bravo=.16, tl=-.3, y0=.018)
fio = fios(q); M = [ell(q(0,.075,-.04),(.222,.205,.212)).cut(ell(q(0,-.06,.12),(.27,.2,.205)),.02)]
for x,h,f in ((-.13,.3,-.02),(-.045,.35,0),(.05,.36,0),(.135,.31,.02)): M.append(fio([(x*.8,.17,.15),(x,h,.13),(x*1.05+f,h+.02,-.02),(x*1.1+f,.24,-.2)],[.045,.068,.07,.02]))
M += [fio([(s*.19,.13,.09),(s*.215,.07,.05),(s*.21,.0,.05)],[.04,.03,.006]) for s in (1,-1)]; C.add('head', U(*M,k=.02), tom('#d98a18','#ffd66a',hc[1],hc[1]+.38), 'cabelo', .0062, 7000)
if __name__ == '__main__': executa(C, K, dict(P, tronco=tr))
