from molde import *
C = Cena(); C.piv = PIV
ROXO, ESC, OSSO, PRETO, AMAR = '#9a45e0', '#7427b8', '#f7e6c2', '#1b1424', '#ffc21f'
base = ROXO; K = kart(C, pintas(ROXO, '#ff9a1f', [(.27,.44,-.25),(-.29,.43,-.1),(.2,.47,.5),(-.17,.5,.62),(.45,.27,.1),(-.46,.28,-.2),(.3,.42,.88),(-.42,.38,.8),(.1,.72,-.72),(-.12,.6,-.78),(.42,.33,-.42)], [.05,.06,.035,.045,.05,.055,.03,.03,.05,.05,.04]), AMAR, '#ff5fd0', claro='#ff5fd0', farol='#ffe04a', asa=ESC, plaqueta='#ff5fd0')
for x in (-.27,-.16,-.05,.06,.17,.28): C.add('carro', cap((x,.29,1.2-abs(x)*.14),(x,.215,1.225-abs(x)*.14),.03,.004), '#fff6e6', 'brilho', .006, 250)
sent = ell((0,.56,-.22),(.2,.14,.17)); corpo = U(sent, ell((0,.84,-.2),(.265,.24,.215)), k=.12); cab = U(ell((0,1.13,-.19),(.3,.37,.262)), ell((0,.92,-.19),(.285,.2,.235)), k=.1)
MA = [q for s in (1,-1) for q in ((s*.25,1.3,-.12),(s*.29,1.02,-.12),(s*.2,.84,-.02),(s*.22,1.2,-.35))]+[(.1,1.42,-.05),(-.16,1.36,-.0),(0,1.2,-.46),(.08,.98,-.44),(-.1,.72,.0),(.13,1.4,-.32)]
sk = pintas(ROXO, ESC, np.r_[adere(cab,MA[:4]+MA[4:]),adere(corpo,[(.12,.8,.02),(-.16,.74,.0)])], np.r_[.05,.035,.03,.045,.04,.05,.028,.05,.03,.022,.055,.045,.035,.04,.035,.045])
C.add('tor', corpo, sk, 'fosco', .009, 3600)
P = pernas(C, ROXO, ROXO, ROXO, 'fosco')
for s in (1,-1): braco(C, s, ROXO, ROXO, ROXO, ROXO, dobra=.95, gordo=1.32, fin='fosco')
rosto = cab; cab = bocona(C, cab, (0,1.085,-.1), .165, .17, .07, [(-.72,'c',.05),(.72,'c',.05),(-.38,'b',.04),(.38,'b',.04)], .22)
C.add('head', cab, sk, 'fosco', .0068, 7000)
for s in (1,-1):
    for part in ('olho','pisca'): risco(C, part, rosto, [(s*.1+.05*np.cos(a), 1.2+(.036 if part == 'olho' else .008)*np.sin(a)) for a in np.linspace(.1,pi-.1,11)], np.r_[.004,[.0095]*9,.004], PRETO, tris=600)
    ch = tubo(curva([(s*.17,1.38,-.2),(s*.27,1.44,-.2),(s*.31,1.53,-.19),(s*.285,1.62,-.18)],12), np.linspace(.072,.006,12)); C.add('head', ch, lambda V: hx(OSSO)*(1-np.clip((V[:,1]-1.5)/.12,0,1)[:,None]*.35)+hx('#b98a4c')*np.clip((V[:,1]-1.5)/.12,0,1)[:,None]*.35, 'fosco', .007, 1300)
if __name__ == '__main__': executa(C, K, dict(P, tronco=sent))
