from molde import *; from molde import _para
C = Cena(); C.piv = PIV
RX, LIMA, PRETO, CZ, BR, PELE, MAG = '#5a2a9c', '#b8e01c', '#201d29', '#3b3747', '#f4eff2', '#d99468', '#e0308a'
K = kart(C, '#3a2c58', LIMA, LIMA, claro=LIMA, farol='#d8ff6a', asa=RX, plaqueta=LIMA)
CH = [(-.02,-.13),(.02,-.13),(.02,.04),(.055,.07),(.06,.13),(.025,.1),(-.025,.1),(-.06,.13),(-.055,.07),(-.02,.04)]; capo(C, K, [(-.1,-.42),(.1,-.42),(.14,.27),(-.14,.27)], RX); capo(C, K, CH, LIMA, .66, .009); lado(C, K, [(-.3,-.06),(.28,-.06),(.3,-.0),(-.3,.02)], LIMA)
tr = U(ell((0,.55,-.23),(.185,.13,.16)), ell((0,.69,-.22),(.135,.16,.115)), ell((0,.825,-.205),(.175,.125,.13)), cap((0,.905,-.21),(.17,.895,-.205),.07,.068).mir(), k=.09)
C.add('tor', tr, PELE, 'pele', .009, 1500); C.add('tor', tr.grow(.014).cap(box((0,.83,-.2),(.165,.13,.5),.03),.015), CZ, 'pano', .007, 2400); C.add('tor', tr.grow(.022).cap(box((0,.85,-.0),(.008,.11,.2),.004)), LIMA, 'metal', .005, 500)
C.add('tor', tr.grow(.021).cap(box((0,.705,-.2),(.5,.014,.5),.006)), PRETO, 'pano', .006, 900); cinto(C, tr, PRETO, BR, .585); pescoco(C, PELE, .07); C.add('tor', tor((0,.955,-.205),.092,.026,rot(.15)), PRETO, 'pano', .006, 800)
P = pernas(C, CZ, PRETO, BR)
for s in (1,-1):
    n = 'aL' if s > 0 else 'aR'; f,o,e,m = braco(C, s, PELE, PELE, PRETO, LIMA, dobra=0, gordo=.84, fin='pele')
    if s > 0:
        faixa = cap(lerp(o,e,.28),lerp(o,e,.64),.079); C.add(n, faixa, PRETO, 'pano', .006, 700); x,l,t = eixos(s,o,e); O, D = [], []
        for i in range(10):
            for j in range(43): a = j/42*2*pi; O.append(lerp(o,e,.33)+x*i/9*.066); D.append(np.cos(a)*l+np.sin(a)*t)
        gruda(C, n, faixa, O, D, 10, 43, lambda i,j: BR if (i//3+j//3)%2 else PRETO, .004, 'pano')
hc = A((0,1.265,-.165)); cab, OL, q, _ = humano(C, hc, PELE, .98, .96, .95, 'redonda', 'linha', rub=('#b84a30',.35)); sobr(C, q, '#cfc6d0', SB_BRAVO, .011); olhos(C, hc, OL, PELE, iris=('#3a1c5a','#8a4ad8'), r=.069, bravo=.16, cilio=True, tl=-.3, y0=.02)
fio = fios(q); M = [ell(q(0,.065,-.04),(.228,.217,.215)).cut(ell(q(0,-.065,.135),(.25,.205,.2)),.02)]
for x,a,b,g in ((-.02,-.13,-.02,.06),(-.08,-.22,.03,.058),(.04,.1,.03,.056),(.1,.2,-.0,.056),(-.13,-.25,-.09,.05),(.15,.255,-.1,.05)): M.append(fio([(x,.22,.08),((x+a)/2,.2,.165),(a*.95,(b+.2)/2,.16),(a*1.08,b,.13)],[g*.8,g,g*.75,.004]))
rg = np.random.default_rng(4)
for az,el_,c,g in ((-1.1,.95,.3,.075),(-.3,1.15,.33,.08),(.5,1.1,.32,.08),(1.2,.9,.3,.075),(-1.8,.6,.33,.08),(1.8,.55,.32,.08),(-2.4,.8,.36,.088),(2.4,.8,.36,.088),(3.1,1.,.37,.09),(-1.9,.1,.29,.074),(1.9,.05,.29,.074),(-2.5,.25,.34,.085),(2.5,.2,.34,.085),(3.1,.35,.37,.09),(-2.2,-.35,.26,.066),(2.2,-.35,.26,.066),(-2.8,-.3,.3,.076),(2.8,-.3,.3,.076)):
    d = A((np.sin(az)*np.cos(el_),np.sin(el_),np.cos(az)*np.cos(el_))); u = d*.9+A((0,.12,-.32)); u /= np.linalg.norm(u); b = d*.13+A((0,.05,-.05)); M.append(fio([b,b+u*c*.4,b+u*c*.7+A((0,.012,0)),b+u*c+A((0,.05,-.01))],[g,g,g*.55,.003],9))
C.add('head', U(*M,k=.012), tom('#b9aec4','#ffffff',hc[1]-.2,hc[1]+.2,.1), 'cabelo', .0066, 10000)
oculos(C, q(0,.15,-.015), -.5, PRETO, CZ, '#3a2a60', '#b090ff', .25, .25, .92)
if __name__ == '__main__': executa(C, K, dict(P, tronco=tr))
