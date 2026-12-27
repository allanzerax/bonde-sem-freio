import sys, numpy as np; from massa import *
C = Cena(); pi = np.pi; Z = rot(0,0,pi/2); X90 = rot(pi/2)
VERDE, CREME, VERM, OURO, PRETO, PELE, CAB = '#12875a', '#fff1d6', '#e0342f', '#ffb21c', '#1b1c22', '#a8623c', '#2a1712'
C.piv = dict(tor=(0,.52,-.22), head=(0,1.03,-.2), aL=(.215,.9,-.2), aR=(-.215,.9,-.2), capa=(0,.98,-.34), rf=(0,.24,.76), rt=(0,.31,-.7), vol=(0,.76,.34), olho=(0,1.03,-.2), pisca=(0,1.03,-.2))
# ---------------- CARRO ----------------
casco = U(ell((0,.33,-.35),(.36,.2,.62)), cap((0,.34,-.1),(0,.24,1.1),.2,.085), box((0,.26,.3),(.2,.09,.75),.08), k=.16)
casco = casco.u(ell((.36,.29,-.22),(.2,.135,.5)).mir(), .1).u(cap((0,.45,-.52),(0,.5,-.86),.17,.1), .12)
casco = casco.u(cap((.22,.46,.3),(.27,.5,-.42),.06,.075).mir(), .1)
casco = casco.u(ell((0,.43,.34),(.275,.17,.36)), .1).u(ell((0,.55,.43),(.12,.11,.18)), .09)  # capô alto: esconde os joelhos e segura o painel
cheio = casco  # antes de abrir a cabine: serve de molde para os adesivos
poco = ell((0,.68,-.17),(.25,.42,.4)); tunel = ell((0,.43,.16),(.226,.142,.54)); casco = casco.cut(poco, .03).cut(tunel, .02)
entr = box((.42,.3,.24),(.1,.065,.13),.05).mir(); casco = casco.cut(entr, .03)
C.add('carro', casco, VERDE, 'tinta', .0105, 9000)
C.add('carro', entr.grow(-.006).cap(box((0,.3,.17),(.7,.2,.1),.01)), PRETO, 'fosco', .012, 300, False)
# faixas creme e vermelha por cima da pintura
def cola(orig, dirs, nu, nv, cor, alt, part='carro', fin='tinta'):  # projeta uma malha nu x nv na lataria
    O, D = A(orig), A(dirs); D = D/np.linalg.norm(D, axis=1, keepdims=True); a, b = np.zeros(len(O)), np.full(len(O), .7)
    for _ in range(26): m = (a+b)/2; dentro = cheio(O + D*m[:,None]) < 0; a, b = np.where(dentro, m, a), np.where(dentro, b, m)
    V = O + D*a[:,None]; e = .004; N = np.stack([cheio(V+d) - cheio(V-d) for d in np.eye(3)*e], 1); N /= np.linalg.norm(N, axis=1, keepdims=True); V = V + N*alt
    T = [t for i in range(nu-1) for j in range(nv-1) for q in [i*nv+j] for t in ([q,q+1,q+nv+1],[q,q+nv+1,q+nv])]; T = np.array(T); f = np.cross(V[T[:,1]]-V[T[:,0]], V[T[:,2]]-V[T[:,0]])
    if (f*N[T[:,0]]).sum() < 0: T = T[:, ::-1]
    C.malha(part, V, T, cor, fin, N)
def faixa(s0, s1, nv, cor, alt):
    O, D = [], []
    for i in range(90):
        t = i/89; z = .25 + min(t/.8, 1)*.85; a = max(0, t-.8)/.2*1.75; w = .118 - .05*np.clip((z-.35)/.75, 0, 1)**.8
        for j in range(nv): O.append(((s0+(s1-s0)*j/(nv-1))*w, .27 if z > .8 else .3, z)); D.append((0, np.cos(a), np.sin(a)))
    cola(O, D, 90, nv, cor, alt)
faixa(-.79, .79, 15, CREME, .004)
for q in (1,-1): faixa(.77*q, q, 5, VERM, .0055)
C.add('carro', casco.grow(.006).cap(box((.5,.225,-.2),(.2,.022,.7),.005).mir()), CREME, 'tinta', .009, 1400, False)
C.add('carro', casco.grow(.012).cap(poco.grow(.028),.012).cut(poco.grow(-.006)).cap(box((0,.7,-.17),(.4,.24,.6),.01)), PRETO, 'couro', .008, 2200, False)
# banco
C.add('carro', U(ell((0,.7,-.46),(.2,.25,.065), rot(-.14)), ell((0,.42,-.25),(.2,.07,.24)), k=.08), PRETO, 'couro', .012, 900)
# asa dianteira e traseira
C.add('carro', box((0,.12,1.16),(.52,.018,.13),.016, rot(.1)).u(box((.52,.17,1.13),(.016,.085,.16),.014).mir(), .02), VERM, 'tinta', .009, 1300)
C.add('carro', box((0,.165,1.08),(.44,.012,.06),.01, rot(.3)), CREME, 'tinta', .009, 500)
asa = box((0,.99,-1.06),(.56,.02,.15),.018, rot(-.16)); C.add('carro', asa, VERM, 'tinta', .01, 700)
C.add('carro', box((0,1.055,-1.17),(.54,.013,.055),.011, rot(-.6)), CREME, 'tinta', .009, 500)
C.add('carro', box((.565,.98,-1.08),(.015,.13,.2),.014).mir(), CREME, 'tinta', .009, 800)
C.add('carro', cap((.2,.5,-.86),(.24,.97,-1.04),.022,.018).mir(), PRETO, 'metal', .008, 500)
# suspensão, piso, escapamentos
for a,b in (((.14,.3,.72),(.56,.25,.76)),((.14,.2,.82),(.56,.22,.78)),((.2,.36,-.66),(.6,.32,-.7)),((.2,.24,-.76),(.6,.29,-.72))): C.add('carro', cap(a,b,.017).mir(), '#8c939c', 'metal', .008, 300)
C.add('carro', box((0,.13,-.1),(.5,.018,.8),.016), PRETO, 'fosco', .013, 700)
esc = tubo(curva([(.2,.4,-.75),(.3,.44,-.95),(.34,.47,-1.12)],8), .045).cut(cap((.33,.465,-1.07),(.36,.48,-1.25),.032)); C.add('carro', esc.mir(), '#d9dde2', 'metal', .007, 900)
# motor: panela de pressão
pan = cyl((0,.7,-.76),.205,.15,.05); C.add('carro', pan, '#e3e6ea', 'metal', .008, 1600)
C.add('carro', U(cyl((0,.865,-.76),.218,.02,.016), ell((0,.875,-.76),(.2,.055,.2)), k=.02), '#c9ced4', 'metal', .008, 1300)
C.add('carro', U(cap((-.16,.945,-.76),(.16,.945,-.76),.026), box((.17,.9,-.76),(.022,.05,.03),.014).mir(), k=.03), PRETO, 'fosco', .008, 700)
C.add('carro', box((.24,.76,-.76),(.05,.022,.05),.02).mir(), PRETO, 'fosco', .008, 400)
C.add('carro', U(cyl((0,.93,-.87),.022,.03,.006), cyl((0,.97,-.87),.034,.016,.01)), OURO, 'metal', .005, 500)
C.add('carro', tor((0,.72,-.76),.207,.011), VERM, 'tinta', .006, 900)
# número 7 no bico, colado na curva da carroceria
O = [(.058*r*np.cos(a), .27, .8+.072*r*np.sin(a)) for r in np.linspace(0,1,9) for a in np.linspace(0,2*pi,49)]; cola(O, [(0,1,0)]*len(O), 9, 49, VERM, .0075)
def reto(p, q, w, n=14):  # traço do 7: faixa entre p e q no plano (x,z)
    p, q = np.array(p), np.array(q); d = (q-p)/np.linalg.norm(q-p); k = np.array([-d[1], d[0]])*w; O = [(x, .27, z) for i in range(n) for j in (-1,-.33,.33,1) for x, z in [p+(q-p)*i/(n-1)+k*j]]; cola(O, [(0,1,0)]*len(O), n, 4, CREME, .0095)
reto((-.034,.763), (.034,.763), .0095); reto((.027,.757), (-.012,.845), .0095)
for z, a0 in ((.6,.55),(1.0,.75),(-.34,1.12)):  # vincos da carroceria
    for q in (1,-1): O = [(0,.3 if z < .8 else .26, z+j*.0028) for i in range(40) for j in (-1,1)]; D = [(q*np.sin(a), np.cos(a), 0) for i in range(40) for a in [a0+(2.0-a0)*i/39] for j in (0,1)]; cola(O, D, 40, 2, '#07301f', .002, fin='fosco')
# rodas
def roda(part, x, y, z, r, w, cor):
    pn = cyl((x,y,z), r, w, .05, Z).cut(cyl((x,y,z), r*.62, w*1.5, .01, Z), .03)
    for dx in (-.35,0,.35): pn = pn.cut(tor((x+dx*w*1.2,y,z), r+.004, .011, Z), .01)
    C.add(part, pn.mir(), '#23242b', 'borr', .009, 5200)
    C.add(part, tor((x+w*.93,y,z), r*.8, .009, Z).mir(), VERM, 'borr', .006, 900)
    C.add(part, cyl((x,y,z), r*.645, w*.8, .015, Z).cut(cyl((x,y,z), r*.54, w*2, .01, Z)).mir(), cor, 'metal', .008, 2000)
    raios = U(*[cap((x+w*.45,y,z),(x+w*.72,y+np.sin(a)*r*.57,z+np.cos(a)*r*.57),.034,.02) for a in np.arange(5)*2*pi/5+.3], k=.03).u(cyl((x+w*.5,y,z),.062,.04,.012,Z),.02)
    C.add(part, raios.mir(), cor, 'metal', .008, 1500); C.add(part, cyl((x+w*.5+.045,y,z),.03,.02,.008,Z).mir(), VERM, 'tinta', .006, 250)
    C.add(part, cyl((x,y,z), r*.56, w*.2, .01, Z).mir(), '#33353d', 'metal', .012, 300)
roda('rf', .62, .24, .76, .24, .1, OURO); roda('rt', .68, .31, -.7, .31, .155, OURO)
# volante
Rv = rot(-1.05+pi/2-pi/2); inc = rot(1.0-pi/2+pi/2)
Vt = rot(-.62+pi/2*0+ -.35); C.add('vol', tor((0,.76,.34),.135,.019, rot(-.95)), PRETO, 'couro', .006, 1100)
C.add('vol', U(cap((-.12,.76,.34),(.12,.76,.34),.014), ell((0,.76,.34),(.045,.04,.03)), k=.02), OURO, 'metal', .006, 500); # coluna: sai do cubo do volante e entra no painel, preso no capô
d0 = A((0,-np.cos(.95),np.sin(.95))); cb = A((0,.76,.34)); coluna = cap(cb, cb + d0*.27, .02, .026)
C.add('carro', coluna, '#777d86', 'metal', .007, 400)
C.add('carro', cap(cb + d0*.115, cb + d0*.24, .034, .058), PRETO, 'couro', .007, 600)
painel = box((0,.525,.245),(.145,.045,.03),.028, rot(-.3)); C.add('carro', painel, PRETO, 'couro', .007, 700)
for x in (-.1,0,.1): C.add('carro', ell(A((x,.535,.212)),(.032,.032,.008), rot(-.3)), CREME if x else VERM, 'tinta', .004, 260)
# ---------------- CORPO ----------------
tronco = U(ell((0,.55,-.23),(.19,.13,.16)), ell((0,.7,-.22),(.15,.16,.125)), ell((0,.83,-.205),(.185,.135,.135)), cap((0,.92,-.21),(.185,.905,-.205),.075,.072).mir(), k=.09)
C.add('tor', tronco, VERDE, 'pano', .008, 3600)
C.add('tor', tronco.grow(.012).cap(box((0,.82,-.02),(.078,.3,.16),.01)), CREME, 'pano', .006, 2200, False)
C.add('tor', tronco.grow(.015).cap(box((.084,.8,-.05),(.0085,.32,.2),.003).mir()), OURO, 'pano', .0045, 2400, False)
C.add('tor', tronco.grow(.0165).cap(box((0,.78,-.02),(.005,.15,.16),.002)).u(ell((0,.9,-.062),(.011,.019,.01))), OURO, 'metal', .004, 500, False)
C.add('tor', tronco.grow(.02).cap(box((0,.625,-.2),(.4,.024,.4),.01), .012), VERM, 'couro', .007, 1000); C.add('tor', box((0,.625,-.075),(.045,.036,.016),.012), OURO, 'metal', .005, 400)
C.add('tor', cap((0,.95,-.21),(0,1.08,-.19),.076,.066), PELE, 'pele', .008, 500)
C.add('tor', tor((0,.975,-.205),.078,.024, rot(.12), (1,.95)), CREME, 'pano', .006, 800)
perna = U(cap((.095,.525,-.2),(.108,.475,.12),.088,.07), cap((.108,.475,.12),(.092,.405,.37),.066,.05), k=.04).mir()
C.add('tor', perna, VERDE, 'pano', .01, 1600)
bota = ell((.09,.405,.43),(.048,.046,.09)).mir(); C.add('tor', bota, VERM, 'couro', .009, 500)
for s, n in ((1,'aL'),(-1,'aR')):
    o, e, m = A((s*.215,.9,-.2)), A((s*.335,.715,-.02)), A((s*.165,.785,.265))
    br = U(ell(o,(.085,.085,.085)), cap(o,e,.074,.06), cap(e,m,.06,.05), k=.05)
    # dobras no cotovelo
    d = (m-e)/np.linalg.norm(m-e)
    for i in range(3): br = br.cut(ell(e+d*(.0+i*.05)+A((-s*.035,.035,.01)), (.02,.045,.02)), .03)
    C.add(n, br, VERDE, 'pano', .007, 1900); C.add(n, br.grow(.007).cap(ell(o+A((s*.03,.03,0)),(.09,.075,.075)), .01), CREME, 'pano', .007, 700, False)
    h = A((s*.13,.77,.33)); C.add(n, cap(e+(m-e)*.62, m+d*.0, .062,.07), VERM, 'couro', .006, 700); C.add(n, cap(e+(m-e)*.58, e+(m-e)*.63, .071), OURO, 'couro', .006, 400)
    mao = ell(h+A((s*.028,.012,-.022)),(.052,.055,.055))
    for i in range(4):
        a = -.75+i*.42; c0 = h+A((s*(.018+.012*np.cos(a)), .055-.036*i, .035-.012*i)); mao = mao.u(cap(h+A((s*.045,.04-.03*i,-.005)), c0, .023,.021), .012).u(cap(c0, h+A((-s*.03,.045-.036*i,.012-.016*i)), .021,.018), .01)
    mao = mao.u(cap(h+A((s*.0,.03,-.05)), h+A((-s*.038,.055,-.03)), .025,.02), .02); C.add(n, mao, VERM, 'couro', .005, 2200)
# ---------------- CABEÇA ----------------
hc = A((0,1.245,-.165))
cab = U(ell(hc+A((0,.045,-.015)),(.215,.215,.21)), ell(hc+A((0,-.075,.035)),(.165,.14,.155)), ell(hc+A((.095,-.065,.085)),(.085,.075,.075)).mir(), ell(hc+A((0,-.17,.115)),(.062,.045,.05)), k=.085)
cab = cab.u(ell(hc+A((.09,.075,.155)),(.07,.025,.035), rot(0,.4,-.1)).mir(), .05)
olho = A((.088,.012,.128)); cab = cab.cut(ell(hc+olho+A((0,.002,.045)),(.06,.062,.047), rot(0,.3)).mir(), .03)
cab = cab.u(U(cap(hc+A((0,.01,.19)),hc+A((0,-.045,.225)),.014,.022), ell(hc+A((.02,-.048,.203)),(.017,.014,.017)).mir(), k=.025), .03)
cab = cab.u(ell(hc+A((.212,-.005,-.01)),(.028,.055,.038), rot(0,-.3,-.12)).cut(ell(hc+A((.236,.0,.012)),(.016,.034,.02)), .015).mir(), .02)
bl = A(curva([hc+A((-.078,-.083,.168)),hc+A((-.042,-.106,.194)),hc+A((0,-.112,.203)),hc+A((.045,-.101,.194)),hc+A((.09,-.062,.162))],15))
cab = cab.u(U(tubo(bl[3:12]+A((0,.0075,-.004)), [.007,.009,.0105,.0115,.0105,.0115,.0105,.009,.007]), tubo(bl[3:12]+A((0,-.012,-.005)), [.007,.010,.0125,.014,.0145,.014,.0125,.010,.007]), k=.004), .014)
cab = cab.cut(tubo(bl, np.r_[.004,[.0042]*13,.004]), .006).cut(ell(bl[-1]+A((.004,.002,.004)),.009).u(ell(bl[0]+A((-.004,.002,.004)),.009)), .014)
def pele(V):
    c = np.tile(hx(PELE), (len(V),1)); q = V - hc
    b = np.exp(-(((abs(q[:,0])-.115)/.05)**2 + ((q[:,1]+.055)/.042)**2 + ((q[:,2]-.14)/.09)**2))[:,None]; c = c*(1-b*.5) + hx('#d2553f')*b*.5
    n = np.exp(-((q[:,0]/.035)**2 + ((q[:,1]+.045)/.03)**2 + ((q[:,2]-.24)/.05)**2))[:,None]; c = c*(1-n*.3) + hx('#c9604a')*n*.3; d = tubo(bl[2:13]+A((0,-.003,0)), np.r_[.008,.014,[.0185]*7,.014,.008])(V)[:,None]; m = np.clip(-d/.005+.3,0,1); c = c*(1-m*.55) + hx('#a8413c')*m*.55; L = np.clip(1.1-tubo(bl,.004)(V)[:,None]/.0035,0,1); return c*(1-L*.75) + hx('#3d1512')*L*.75
C.add('head', cab, pele, 'pele', .0055, 9000)
for s in (1,-1):
    so = [(.036,.108,.186),(.075,.128,.172),(.118,.127,.142),(.155,.098,.095)] if s > 0 else [(.036,.094,.187),(.075,.112,.174),(.118,.110,.146),(.155,.082,.1)]
    C.add('head', tubo(curva([hc+A((s*a,b,c)) for a,b,c in so],10), np.r_[.009,np.linspace(.0135,.005,9)], k=.0), CAB, 'cabelo', .004, 600, False)
# olhos
for s in (1,-1):
    c = hc + olho*A((s,1,1)); g = (s*.05+.12,-.02,1)
    V,T,K,N = esfera_olho(c, .064, g, [(.3,'#0d0908'),(.36,'#5a2c12'),(.52,'#a05a26'),(.585,'#35190b'),(pi,'#fffdf8')], 44, 1.08); C.malha('olho', V, T, (lambda K: lambda _: K)(K), 'brilho', N)
    V,T,K,N = esfera_olho(c+A((.02,.018,.0585)), .011, g, [(pi,'#ffffff')], 12); C.malha('olho', V, T, (lambda K: lambda _: K)(K), 'brilho', N)
    pal = ell(c,.0695).shell(.0045); tl = -.42; nn = A((0,np.cos(tl),np.sin(tl))); y0 = .012
    C.add('olho', pal.cut(box(c+A((0,y0,0))-nn*.1,(.2,.1,.2),.002, rot(tl)), .003), PELE, 'pele', .0042, 1100, False)
    C.add('olho', pal.cut(box(c+A((0,-.03,0))+A((0,np.cos(.35),np.sin(.35)))*.1,(.2,.1,.2),.002, rot(.35)), .003), PELE, 'pele', .0042, 700, False)
    ci = []
    for a in np.linspace(-1.0,1.12,11):
        y = y0; 
        for _ in range(6): y = y0 + np.cos(a)*np.sqrt(max(.0755**2-y*y,0))*np.tan(.42)
        q = np.sqrt(.0755**2-y*y); ci.append(c + A((s*np.sin(a)*q, y, np.cos(a)*q)))
    ci.append(ci[-1]+A((s*.014,.014,-.004))); C.add('olho', tubo(ci, np.r_[np.linspace(.003,.0066,10),.005,.0015]), CAB, 'cabelo', .003, 700, False)
    C.add('pisca', ell(c,.071), PELE, 'pele', .006, 500, False); C.add('pisca', tubo([c + .074*A((np.sin(a), -.3*np.cos(a)-.1, np.cos(a)*.92)) for a in np.linspace(-.95,.95,9)], .0055), CAB, 'cabelo', .004, 300, False)
# cabelo cacheado: massa de cachos + coque
rg = np.random.default_rng(7); cachos = []
for i in range(150):
    y = 1 - 2*(i+.5)/150; a = i*2.39996; d = A((np.cos(a)*np.sqrt(1-y*y), y, np.sin(a)*np.sqrt(1-y*y)))
    lim = .62 - .1*abs(d[0])*2 if d[2] > .15 else (.18 if d[2] > -.1 else -.5)
    if d[1] > lim: cachos.append(ell(hc + A((0,.045,-.025)) + d*A((.215,.215,.215)), .04+rg.random()*.016))
capo = ell(hc+A((0,.06,-.035)),(.222,.222,.215)).cut(ell(hc+A((0,-.06,.14)),(.24,.215,.2)), .02)
C.add('head', U(capo, *cachos, k=.02), CAB, 'cabelo', .0065, 7000)
co = hc+A((0,.335,-.09)); cc = [ell(co, .1)]
for i in range(60):
    y = 1-2*(i+.5)/60; a = i*2.39996; cc.append(ell(co + A((np.cos(a)*np.sqrt(1-y*y),y,np.sin(a)*np.sqrt(1-y*y)))*.1, .034+rg.random()*.013))
C.add('head', U(*cc, k=.018), CAB, 'cabelo', .0065, 4200)
for s in (1,-1): C.add('head', tubo(curva([hc+A((s*.19,.09,.07)),hc+A((s*.222,.03,.075)),hc+A((s*.205,-.03,.08)),hc+A((s*.226,-.075,.07))],10), np.linspace(.024,.009,10), k=.01), CAB, 'cabelo', .005, 500)
# faixa xadrez na testa, com nó
def xadrez(V): a = np.arctan2(V[:,0]-hc[0], V[:,2]-hc[2]); return np.where(((np.floor(a*9)+np.floor((V[:,1]*.93+V[:,2]*.36)*46))%2)[:,None] > 0, hx(VERM), hx(CREME))
R = rot(-.36); n, m, r0 = 144, 6, .247; V, T = [], []
for j in range(m+1):
    h = (j/m-.5)*.075; rr = r0 + .008*np.cos((j/m-.5)*pi)
    for i in range(n): a = i/n*2*pi; V.append(hc + A((0,.1,-.02)) + R @ A((np.sin(a)*rr, h, np.cos(a)*rr*.98)))
VV, TT, KK = [], [], []
for j in range(m):
    for i in range(n):
        if abs((i/n+.5)%1-.5) > .29: continue  # atrás o cabelo cobre
        q = [j*n+i, j*n+(i+1)%n, (j+1)*n+(i+1)%n, (j+1)*n+i]; b = len(VV); VV += [V[k] for k in q]; TT += [[b,b+1,b+2],[b,b+2,b+3]]; KK += [hx(VERM) if (i//4 + j//2) % 2 else hx(CREME)]*4
NN = A([(R @ A((np.sin(a),0,np.cos(a)))) for v in VV for a in [np.arctan2(*( ((R.T @ (v-hc-A((0,.1,-.02))))[[0,2]]) ))]]); C.malha('head', VV, TT, (lambda K: lambda _: A(K))(KK), 'pano', NN)
C.add('head', U(ell(hc+A((.05,.215,.2)),(.05,.032,.026), rot(0,.2,.5)), ell(hc+A((-.035,.225,.2)),(.05,.032,.026), rot(0,-.2,-.5)), ell(hc+A((.006,.205,.212)),.023), k=.008), VERM, 'pano', .005, 900)
for s in (1,-1): C.add('head', tor(hc+A((s*.225,-.085,-.005)),.024,.0055, rot(pi/2,.2)), OURO, 'metal', .0035, 500)
# capa de toalha xadrez: malha com quadros exatos
nu, nv = 28, 32; P0 = lambda u, v: (lambda v: A((( (u-.5)*(.36+.42*v**.8) ), .965 - .06*abs(u-.5)*2 - v*.50, -.315 - .13*np.sin(v*1.7) - v*v*.16 + .028*np.sin(u*19+v*2)*v + .055*(abs(u-.5)*2)**2*(1-v*.4))))(max(v,0.))
P = lambda u, v: A(((u-.5)*(.32+.5*v), .985 + .2*np.sin(v*1.9) - .05*(abs(u-.5)*2)**2 + v*(.04*np.sin(v*9+u*2) + .022*np.sin(u*17+v*4)), -.3 - .74*v))  # voando
VV, TT, KK = [], [], []
for i in range(nu):
    for j in range(nv):
        b = len(VV); VV += [P(i/nu,j/nv),P((i+1)/nu,j/nv),P((i+1)/nu,(j+1)/nv),P(i/nu,(j+1)/nv)]; TT += [[b,b+1,b+2],[b,b+2,b+3]]
        a, c = (i//2)%2, (j//2)%2; KK += [hx(VERM) if a and c else hx('#f28b7d') if a or c else hx(CREME)]*4
def Nn(u,v): e=1e-3; q=np.cross(P(u,v+e)-P(u,v-e),P(u+e,v)-P(u-e,v)); return -q/np.linalg.norm(q)
NN = A([Nn(u,v) for i in range(nu) for j in range(nv) for u,v in ((i/nu,j/nv),((i+1)/nu,j/nv),((i+1)/nu,(j+1)/nv),(i/nu,(j+1)/nv))])
if NN[:,1].mean() < 0: NN = -NN
fT = np.cross(A(VV[1])-VV[0], A(VV[2])-VV[0]); TT = np.asarray(TT); TT = TT if fT @ NN[0] > 0 else TT[:, ::-1]
C.malha('capa', VV, TT, (lambda K: lambda _: A(K))(KK), 'pano', NN); C.malha('capa', A(VV)-NN*.006, TT[:, ::-1], (lambda K: lambda _: A(K)*.8)(KK), 'pano', -NN)
C.add('tor', ell((.12,.965,-.225),(.075,.03,.09)).mir(), VERM, 'pano', .007, 700)
def confere():  # nada pode atravessar a lataria; o que se apoia tem de encostar
    rng = np.random.default_rng(1)
    def sup(f, n=60000): P = f.lo + rng.random((n,3))*(f.hi-f.lo); d = f(P); return P[abs(d) < .006]
    ok = True
    for nome, f in (('pernas',perna),('botas',bota),('tronco',tronco),('volante',tor(cb,.135,.019,rot(-.95)))):
        P = sup(f); d = casco(P); fura = -min(d.min(), 0); bom = fura < .004; ok &= bom; print('OK  ' if bom else 'ERRO', nome, 'entra na lataria %.1f cm' % (fura*100))
    e = float(casco((cb + d0*.27)[None])[0]); print('OK  ' if e < 0 else 'ERRO', 'coluna presa no capo: %.1f cm para dentro' % (-e*100)); return ok and e < 0
if __name__ == '__main__':
    confere(); grava(C.faz(float(sys.argv[2]) if len(sys.argv) > 2 else 1), sys.argv[1])
