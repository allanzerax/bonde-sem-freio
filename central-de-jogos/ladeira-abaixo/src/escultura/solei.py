from molde import *
C = Cena(); C.piv = PIV
AM, LAR, VD, VE, PRETO, OCRE = '#ffc414', '#e07a1c', '#2f8f2a', '#1d5f22', '#17151f', '#f09a10'
K = kart(C, VD, AM, AM, claro=AM, farol='#ffe04a', asa=AM, plaqueta=VD)
FL = A(flor(8))
for x,z,r in ((0,.72,.125),(-.3,.93,.085),(.3,.93,.085),(.0,.98,.07)): capo(C, K, FL*r+A((x,0)), AM, z); capo(C, K, A(circ(r*.42))+A((x,0)), LAR, z, .01)
for s in (1,-1):
    for zz,r in ((.0,.07),(-.2,.06)): 
        for pts,c,a in ((FL*r,AM,.005),(A(circ(r*.42)),LAR,.01)): contorno(C, 'carro', K['cheio'], pts, (-s,0,0), c, a, plano=lambda x,y,s=s,zz=zz: (s*.62,.25+y,zz-x))
tr = tronco(.96,1.); C.add('tor', tr, VD, 'pano', .0085, 2600); cinto(C, tr, PRETO, '#8a8894'); pescoco(C, VD, .06, 'fosco')
def folha(c, L, w, R, col=VE): return ell(c,(w,.018,L),R)
for a in np.arange(7)*2*pi/7+.2: d = A((np.sin(a),0,np.cos(a))); C.add('tor', ell(A((0,.95,-.205))+d*.12+A((0,-.02,0)),(.055,.016,.11),rot(0,a,0)@rot(.45)), '#46ad32', 'fosco', .0065, 500)
P = pernas(C, VD, AM, AM)
for s in (1,-1):
    n = 'aL' if s > 0 else 'aR'; f,o,e,m = braco(C, s, VD, VD, AM, OCRE, dobra=.6, gordo=.98)
    for a in (-.6,.1,.8): C.add(n, ell(o+A((s*.06,.05,a*.06)),(.12,.02,.062),rot(0,-a*.9*s,-s*.6)), '#46ad32', 'fosco', .0065, 500)
hc = A((0,1.31,-.15)); q = lambda x,y,z: hc+A((x,y,z)); cab = ell(q(0,0,0),(.205,.2,.15))
sul = curva([q(-.06,-.085,.13),q(-.02,-.105,.13),q(.04,-.1,.13),q(.09,-.065,.12)],11); sul = adere(cab, sul); cab = cab.cut(tubo(sul,.0055),.006)
C.add('head', cab, lambda V: (lambda t,l: (hx(LAR)*(1-t)+hx('#f59a34')*t)*(1-l)+hx('#5a2408')*l)(np.clip((V[:,1]-hc[1]+.15)/.35,0,1)[:,None], np.clip(1.1-tubo(sul,.004)(V)[:,None]/.004,0,1)), 'fosco', .0052, 5000)
for n_,rr,l,w,z,c,o_ in ((12,.255,.135,.07,-.045,AM,0),(12,.265,.135,.07,-.085,OCRE,.26)):
    for i in range(n_): a = i*2*pi/n_+o_; C.add('head', ell(q(np.sin(a)*rr,np.cos(a)*rr,z),(w,l,.02),rot(0,0,-a)@rot(-.16)), c, 'fosco', .0068, 420)
C.add('head', ell(q(0,0,-.12),(.2,.2,.07)), VD, 'fosco', .008, 700)
escuros(C, cab, .088, hc[1]+.035, hc[2]+.15, PRETO, '#2c2440', .083,.055,.1, (.2,hc[1]+.04,hc[2]+.0), .3)
if __name__ == '__main__': executa(C, K, dict(P, tronco=tr))
