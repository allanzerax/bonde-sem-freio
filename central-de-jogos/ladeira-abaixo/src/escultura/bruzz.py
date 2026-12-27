from molde import *
C = Cena(); C.piv = PIV
AZ, AZE, BR, LAR, AM, PRETO = '#1f7fd6', '#125aa6', '#f6f2ee', '#ff6a1a', '#ffc21a', '#1b1a24'
K = kart(C, AZ, LAR, LAR, claro=LAR, farol='#ffe08a', asa=LAR, plaqueta=AZ)
capo(C, K, [(-.09,-.42),(.09,-.42),(.13,.27),(-.13,.27)], BR); capo(C, K, A([(-.9,-.6),(-.35,.1),(.35,.8),(.25,.1),(.75,-.6)])*.12, LAR, .66, .009); lado(C, K, [(-.3,-.06),(.28,-.06),(.3,-.0),(.1,-.015),(0,.035),(-.1,-.015),(-.3,.0)], LAR)
tr = tronco(1.16,1.18); C.add('tor', tr, BR, 'fosco', .009, 1500); cam = tr.grow(.021); jaqueta(C, tr, LAR, None, .05, (.585,.97)); FL = A(flor(5))
for x,y,r in ((.13,.86,.045),(-.13,.8,.05),(.12,.7,.05),(-.12,.665,.036)): contorno(C, 'tor', cam, FL*r, (0,0,-1), '#fff3dc', .006, 'pano', plano=lambda a,b,x=x,y=y: (x+a,y+b,.3)); contorno(C, 'tor', cam, circ(r*.28), (0,0,-1), AM, .009, 'pano', plano=lambda a,b,x=x,y=y: (x+a,y+b,.3))
for x,y,r in ((.1,.86,.05),(-.09,.78,.055)): contorno(C, 'tor', cam, FL*r, (0,0,1), '#fff3dc', .006, 'pano', plano=lambda a,b,x=x,y=y: (x+a,y+b,-.8))
C.add('tor', tor((0,.965,-.205),.13,.026,rot(.25),(1.05,1)).cut(box((0,.95,.0),(.05,.2,.12),.02),.02), LAR, 'pano', .007, 900)
P = pernas(C, AZE, AZ, BR)
for s in (1,-1):
    f,o,e,m = braco(C, s, LAR, AZ, AZ, AZ, dobra=0, gordo=1.2)
    for d_,r in ((.01,.044),(.125,.036)): emblema(C, s, f, o, e, FL, r, '#fff3dc', .005, d_); emblema(C, s, f, o, e, circ(.28), r, AM, .008, d_)
hc = A((0,1.225,-.19)); q = lambda x,y,z: hc+A((x,y,z))
cab = U(ell(q(0,.06,-.02),(.235,.24,.22)), ell(q(0,-.1,.0),(.21,.14,.19)), ell(q(0,.105,.1),(.18,.105,.24)), cap(q(0,.12,.2),q(0,.135,.335),.08,.03), k=.07); OL = A((.142,.1,.155)); inteiro = cab
cab = cab.cut(ell(hc+OL+A((.02,0,.035)),(.05,.055,.045),rot(0,.75)).mir(),.025)
cab = bocona(C, cab, q(0,-.045,.03), .15, .095, .05, [(x,'c',.034) for x in (-.8,-.55,-.28,0,.28,.55,.8)]+[(x,'b',.026) for x in (-.6,-.3,0,.3,.6)], .42)
C.add('head', cab, AZ, 'fosco', .0055, 8000); casca(C, cab, lambda p: np.maximum.reduce([(p[:,1]-hc[1]-.02-.25*np.abs(p[:,0])+.12*np.clip(p[:,2]-hc[2]-.2,0,1))*.9, hc[2]-.0-p[:,2], np.abs(p[:,0])-.205]), BR, .0035, 'fosco', .005, 5000)
olhos(C, hc, OL, AZ, iris=('#0d0908','#1c2a4a'), r=.052, bravo=.22, tl=-.3, y0=.014)
C.add('head', ell(q(.04,.165,.29),(.009,.007,.008)).mir(), AZE, 'fosco', .004, 150)
barb = tubo(curva([q(0,.2,-.16),q(0,.36,-.25),q(0,.45,-.36)],10),np.linspace(.13,.008,10)); C.add('head', F(lambda p: barb(np.c_[p[:,0]/.3,p[:,1:]])*.3, A((-.05,barb.lo[1],barb.lo[2])), A((.05,barb.hi[1],barb.hi[2]))), AZ, 'fosco', .006, 1300)
for s in (1,-1):
    for i in range(3): C.add('head', tubo(adere(inteiro, curva([q(s*.24,-.02-.0*i,-.06-i*.035),q(s*.24,-.07,-.055-i*.035),q(s*.22,-.12,-.05-i*.035)],7)),.0065), AZE, 'fosco', .0045, 250, False)
escuros(C, None, .098, hc[1]+.255, hc[2]+.13, AM, '#1c3f8a', .078,.045,.08, (.21,hc[1]+.2,hc[2]-.09), .35, -.6)
if __name__ == '__main__': executa(C, K, dict(P, tronco=tr))
