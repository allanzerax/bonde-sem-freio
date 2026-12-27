"""Molde do elenco: kart único do manual, corpo sentado e cabeça humana. Cada piloto é um arquivo que chama estas peças."""
import sys, numpy as np; from massa import *
pi = np.pi; Z = rot(0,0,pi/2)
PIV = dict(tor=(0,.52,-.22), head=(0,1.03,-.2), aL=(.215,.9,-.2), aR=(-.215,.9,-.2), rf=(0,.28,.66), rt=(0,.33,-.7), vol=(0,.76,.34), olho=(0,1.03,-.2), pisca=(0,1.03,-.2))
def lerp(a, b, t): return a + (b-a)*t
def normal(f, V, e=.004): N = np.stack([f(V+d) - f(V-d) for d in np.eye(3)*e], 1); return N/np.maximum(np.linalg.norm(N, axis=1, keepdims=True), 1e-9)
def gruda(C, part, f, O, D, nu, nv, cor, alt=.004, fin='tinta', alcance=.7):
    """projeta uma grade nu x nv na superfície de f, saindo de O na direção D; cor pode ser fixa ou por quadro (i,j)"""
    O, D = A(O), A(D); D = np.broadcast_to(D, O.shape); D = D/np.linalg.norm(D, axis=1, keepdims=True); a, b = np.zeros(len(O)), np.full(len(O), alcance)
    for _ in range(24): m = (a+b)/2; d = f(O + D*m[:,None]) < 0; a, b = np.where(d, m, a), np.where(d, b, m)
    V = O + D*a[:,None]; N = normal(f, V); V = V + N*alt; q = [(i*nv+j, i, j) for i in range(nu-1) for j in range(nv-1)]
    VV, NN, KK, T = [], [], [], []
    for k, i, j in q: b = len(VV); ix = [k,k+1,k+nv+1,k+nv]; VV += [V[n] for n in ix]; NN += [N[n] for n in ix]; c = hx(cor(i,j) if callable(cor) else cor); KK += [c]*4; T += [[b,b+1,b+2],[b,b+2,b+3]]
    VV, NN, T = A(VV), A(NN), np.array(T); fn = np.cross(VV[T[:,1]]-VV[T[:,0]], VV[T[:,2]]-VV[T[:,0]])
    if (fn*NN[T[:,0]]).sum() < 0: T = T[:, ::-1]
    C.malha(part, VV, T, (lambda K: lambda _: K)(A(KK)), fin, NN)
def contorno(C, part, f, pts, dire, cor, alt=.006, fin='tinta', plano=None, alcance=.7):
    """adesivo de contorno livre (raio, estrela): anéis do contorno ao centro. pts em 2D, plano(x,y)->ponto 3D"""
    P = []; pts = A(pts); 
    for i in range(len(pts)): a, b = pts[i], pts[(i+1)%len(pts)]; n = max(2, int(np.linalg.norm(b-a)/.02)+1); P += [a+(b-a)*k/n for k in range(n)]
    from matplotlib.path import Path; P = A(P); lo, hi = P.min(0), P.max(0); s = max(hi-lo)/26; g = A([(x,y) for x in np.arange(lo[0]+s/2,hi[0],s) for y in np.arange(lo[1]+s/2,hi[1],s)])
    path = Path(pts); dist = np.min(np.linalg.norm(g[:,None]-P[None], axis=2), axis=1); g = g[path.contains_points(g) & (dist > s*.55)]; Q = np.r_[P, g]
    from scipy.spatial import Delaunay; T = Delaunay(Q).simplices; T = T[path.contains_points(Q[T].mean(1))]
    O = A([plano(x,y) for x,y in Q]); D = np.broadcast_to(A(dire)/np.linalg.norm(dire), O.shape); a, b = np.zeros(len(O)), np.full(len(O), alcance)
    for _ in range(24): m = (a+b)/2; d = f(O + D*m[:,None]) > 0; a, b = np.where(d, m, a), np.where(d, b, m)
    V = O + D*a[:,None]; N = normal(f, V); V = V + N*alt; fn = np.cross(V[T[:,1]]-V[T[:,0]], V[T[:,2]]-V[T[:,0]]); T = np.where((fn*N[T[:,0]]).sum(1)[:,None] < 0, T[:, ::-1], T)
    C.malha(part, V, T, cor, fin, N)
def adere(f, P, n=12):  # encosta pontos na superfície
    P = A(P).copy()
    for _ in range(n): P -= normal(f, P)*f(P)[:,None]
    return P
# ---------------- KART ----------------
def kart(C, c1, c2, aro, claro='#f4eee6', farol='#ffc93a', escuro='#2b2a35', asa=None, plaqueta=None, luz_tras='#e8000c', aro_fin='tinta'):
    PRE = '#17161f'; asa = asa or c1; plaqueta = plaqueta or c1
    bico = box((0,.27,1.02),(.53,.095,.25),.06).cap(cyl((0,.27,.02),1.2,.4,.02), .05).cut(box((0,.62,1.27),(1,.25,.6),.01, rot(.3)), .05)
    bico = bico.u(ell((.36,.31,.87),(.15,.095,.24), rot(.2)).mir(), .09)
    capo = box((0,.37,.74),(.195,.12,.44),.075, rot(.36)).u(ell((0,.42,.36),(.275,.165,.36)), .1).u(ell((0,.545,.45),(.12,.105,.17)), .08)
    tina = box((0,.26,-.08),(.3,.13,.72),.08).u(box((.41,.22,-.03),(.13,.085,.34),.06).mir(), .06).u(ell((.3,.34,-.2),(.13,.14,.46)).mir(), .1)
    costas = box((0,.52,-.66),(.235,.25,.13),.09, rot(-.2)).u(box((0,.36,-.8),(.26,.13,.2),.08), .1)
    cheio = U(bico, capo, tina, costas, k=.07)
    poco = ell((0,.68,-.17),(.25,.42,.4)); tunel = ell((0,.43,.16),(.226,.142,.54)); casco = cheio.cut(poco, .03).cut(tunel, .02)
    grade = box((0,.235,1.22),(.33,.048,.1),.02); casco = casco.cut(grade, .02)
    C.add('carro', casco, c1, 'tinta', .0105, 8500)

    C.add('carro', box((0,.235,1.13),(.36,.06,.03),.01), PRE, 'fosco', .012, 200, False)
    for y in (.215,.252): C.add('carro', box((0,y,1.165),(.33,.007,.012),.006), '#4a4856', 'fosco', .006, 200, False)
    # para-choque e piso escuros
    piso = box((0,.13,1.0),(.6,.04,.3),.035).cap(cyl((0,.13,.02),1.275,.3,.03), .04).u(box((0,.13,-.1),(.56,.035,.86),.03), .03)
    C.add('carro', piso, escuro, 'fosco', .011, 1800)
    # aletas claras atrás dos faróis
    al = box((.545,.25,.98),(.02,.075,.12),.016, rot(0,-.22,.25)).mir(); C.add('carro', al, claro, 'tinta', .008, 700)
    # faróis: lente acesa em amêndoa, embutida no paralama
    RF = rot(.7) @ rot(0,.0,-.3); cf = A((.375,.372,1.02)); M1 = lambda e, h: ell(cf+A((0,.0,.06)),(.17+e,h,.115+e),RF).cap(ell(cf+A((.01,0,-.055)),(.18+e,.3,.105+e),RF), .004)
    C.add('carro', M1(.014,.048).mir(), PRE, 'fosco', .006, 900); C.add('carro', M1(0,.056).mir(), farol, 'luz', .0055, 1100, False)
    # gola do cockpit, banco
    C.add('carro', casco.grow(.012).cap(poco.grow(.028),.012).cut(poco.grow(-.006)).cap(box((0,.7,-.17),(.4,.24,.6),.01)), PRE, 'couro', .008, 2000, False)
    C.add('carro', U(ell((0,.68,-.48),(.195,.22,.055), rot(-.14)), ell((0,.42,-.25),(.2,.07,.24)), k=.08), escuro, 'couro', .012, 800)
    # asa
    ab = box((0,1.0,-1.1),(.5,.022,.13),.02, rot(-.14)); C.add('carro', ab, asa, 'tinta', .01, 600)
    C.add('carro', box((0,1.026,-1.13),(.5,.008,.045),.007, rot(-.14)), claro, 'tinta', .007, 400)
    pl = box((.535,1.015,-1.09),(.05,.075,.18),.035, rot(-.16,.0,-.18)).mir(); C.add('carro', pl, plaqueta, 'tinta', .009, 1300)
    C.add('carro', box((.17,.775,-.985),(.026,.215,.045),.02, rot(-.35)).mir(), escuro, 'metal', .009, 700)
    # traseira: motor, difusor, luzes, escapes
    C.add('carro', box((0,.33,-.98),(.2,.085,.07),.03), escuro, 'metal', .009, 600)
    for y in (.29,.33,.37): C.add('carro', box((0,y,-1.05),(.16,.009,.012),.006), '#6b6979', 'metal', .006, 200, False)
    C.add('carro', box((.2,.425,-.985),(.1,.034,.03),.03).mir(), PRE, 'fosco', .007, 500); C.add('carro', box((.205,.425,-1.006),(.082,.02,.022),.018).mir(), luz_tras, 'luz', .0055, 500, False)
    es = cyl((.1,.52,-.98),.052,.1,.012, rot(pi/2-.12)).cut(cyl((.1,.52,-1.03),.037,.1,.004, rot(pi/2-.12))); C.add('carro', es.mir(), '#c9ccd6', 'metal', .006, 900)
    C.add('carro', box((0,.17,-1.0),(.42,.03,.1),.02, rot(.25)), escuro, 'fosco', .01, 500)
    for x in (.12,.28): C.add('carro', box((x,.15,-1.03),(.008,.05,.1),.006, rot(.25)).mir(), escuro, 'fosco', .007, 300)
    for a,b in (((.2,.27,.62),(.5,.27,.66)),((.2,.22,.74),(.5,.25,.68)),((.2,.34,-.66),(.5,.34,-.7)),((.2,.26,-.76),(.5,.31,-.72))): C.add('carro', cap(a,b,.02).mir(), '#7d7f8b', 'metal', .008, 260)
    # rodas
    for part, x, y, z, r, w in (('rf',.61,.28,.66,.28,.135),('rt',.66,.33,-.7,.33,.175)):
        pn = cyl((x,y,z), r, w, .06, Z).cut(cyl((x,y,z), r*.6, w*1.5, .01, Z), .03)
        for dx in (-.4,.4): pn = pn.cut(tor((x+dx*w,y,z), r+.003, .012, Z), .012)
        C.add(part, pn.mir(), escuro, 'borr', .0095, 4200)
        C.add(part, cyl((x+w*.06,y,z), r*.655, w*.98, .022, Z).cut(cyl((x,y,z), r*.5, w*2.4, .01, Z), .015).mir(), aro, aro_fin, .0065, 3000)
        C.add(part, cyl((x,y,z), r*.53, w*.35, .01, Z).mir(), PRE, 'fosco', .012, 300)
        raio = U(*[cap((x+w*.42,y,z),(x+w*.6,y+np.sin(a)*r*.52,z+np.cos(a)*r*.52),.03,.022) for a in np.arange(5)*2*pi/5+.3], k=.02)
        C.add(part, raio.mir(), '#5a5868', 'metal', .008, 1100); C.add(part, cyl((x+w*.5,y,z),.052,.045,.014,Z).mir(), aro, 'tinta', .006, 400)
    # volante e coluna
    cb = A((0,.76,.34)); d0 = A((0,-np.cos(.95),np.sin(.95))); RV = rot(-.95)
    C.add('vol', tor(cb,.135,.022, RV), PRE, 'couro', .006, 1100); C.add('vol', U(cap((-.12,.76,.34),(.12,.76,.34),.016), ell(cb,(.05,.045,.035)), k=.02), '#4a4856', 'metal', .006, 500); C.add('vol', cyl(cb-d0*.032,.03,.008,.004, RV), c2, 'tinta', .004, 200)
    col = cap(cb, cb + d0*.27, .02, .026); C.add('carro', col, '#777d86', 'metal', .007, 300); C.add('carro', cap(cb + d0*.115, cb + d0*.24, .034, .058), PRE, 'couro', .007, 500)
    return dict(casco=casco, cheio=cheio, coluna=col, cb=cb, d0=d0)
def confere(k, partes):
    rng = np.random.default_rng(1); ok = True; partes = dict(partes, volante=tor(k['cb'],.135,.022,rot(-.95)))
    for n, f in partes.items():
        P = f.lo + rng.random((60000,3))*(f.hi-f.lo); P = P[abs(f(P)) < .006]; fura = -min(k['casco'](P).min(), 0); bom = fura < .005; ok &= bom; print('OK  ' if bom else 'ERRO', n, 'entra na lataria %.1f cm' % (fura*100))
    e = float(k['casco']((k['cb'] + k['d0']*.27)[None])[0]); print('OK  ' if e < 0 else 'ERRO', 'coluna do volante presa: %.1f cm' % (-e*100)); return ok and e < 0
# ---------------- CORPO ----------------
def pernas(C, cor, bota, sola, fin='pano'):
    p = U(cap((.095,.525,-.2),(.108,.475,.12),.09,.072), cap((.108,.475,.12),(.092,.405,.37),.068,.052), k=.04).mir(); C.add('tor', p, cor, fin, .01, 1400)
    b = ell((.09,.405,.43),(.05,.048,.09)).mir(); C.add('tor', b, bota, 'couro', .009, 500); return dict(pernas=p, botas=b)
def braco(C, s, manga, pele, luva, punho=None, dobra=.52, gordo=1., mao=1., fin='pano', cor_dobra=None):
    """manga até 'dobra' do antebraço (0 = cotovelo, 1 = pulso); devolve a manga para adesivos"""
    n = 'aL' if s > 0 else 'aR'; o, e, m = A((s*.215,.9,-.2)), A((s*.335,.715,-.02)), A((s*.165,.785,.265)); d = (m-e)/np.linalg.norm(m-e); g = gordo
    f = U(ell(o,(.09*g,.092*g,.09*g)), cap(o,e,.08*g,.072*g), k=.05)
    if dobra > 0: f = f.u(cap(e, lerp(e,m,dobra*.6), .072*g, .07*g), .04)
    C.add(n, f, manga, fin, .007, 1700)
    C.add(n, cap(lerp(e,m,max(dobra-.22,-.05)), lerp(e,m,dobra), .076*g, .078*g).cut(cap(lerp(e,m,dobra), lerp(e,m,dobra+.2), .052*g), .01), cor_dobra or manga, fin, .006, 900)
    ante = cap(e, m, .055*g**.5, .046*g**.5); C.add(n, ante, pele, 'pele', .006, 700)
    h = A((s*.13,.77,.33)); punho = punho or luva
    C.add(n, U(cap(lerp(e,m,.72), m, .058,.062), k=0), luva, 'couro', .006, 600); C.add(n, tor(lerp(e,m,.74), .054, .013, _para(d)), punho, 'couro', .005, 500)
    q = ell(h+A((s*.028,.012,-.022)),(.054,.057,.057))
    for i in range(4):
        a = -.75+i*.42; c0 = h+A((s*(.018+.012*np.cos(a)), .055-.036*i, .035-.012*i)); q = q.u(cap(h+A((s*.045,.04-.03*i,-.005)), c0, .025,.023), .012).u(cap(c0, h+A((-s*.03,.045-.036*i,.012-.016*i)), .023,.02), .01)
    q = q.u(cap(h+A((s*.0,.03,-.05)), h+A((-s*.038,.055,-.03)), .027,.022), .02); C.add(n, q, luva, 'couro', .0052, 2000); return f, o, e, m
def _para(d):  # matriz que leva o eixo y para d
    y = A(d)/np.linalg.norm(d); x = np.cross(y, (0,0,1.)); x /= np.linalg.norm(x); return np.stack([x, y, np.cross(x,y)], 1)
# ---------------- CABEÇA HUMANA ----------------
def olhos(C, hc, olho, pele, iris=('#4a2412','#8a4a20'), r=.064, bravo=.0, cilio=False, tl=-.42, y0=.012, sobe=1.08, cil_cor='#1d0f0c', part='olho'):
    for s in (1,-1):
        c = hc + olho*A((s,1,1)); g = (s*.05+.1,-.02,1)
        for o_, r_, fx, k in ((c, r, [(.36,'#0d0908'),(.43,iris[0]),(.66,iris[1]),(.74,'#25100a'),(pi,'#fffdf8')], 44), (c+A((.02,.018,.0585))*r/.064, .012, [(pi,'#ffffff')], 12)):
            V,T,K,N = esfera_olho(o_, r_, g, fx, k, sobe if k > 20 else 1); C.malha(part, V, T, (lambda K: lambda _: K)(K), 'brilho', N)
        R = rot(0,0,-s*-bravo) @ rot(tl); nn = R @ A((0,1,0)); pal = ell(c, r+.0055).shell(.0045)
        C.add(part, pal.cut(box(c+A((0,y0,0))-nn*.1,(.2,.1,.2),.002,R), .003), pele, 'pele', .0042, 1000, False)
        linha = []; rl = r+.0115  # onde o plano da pálpebra corta a esfera
        for a in np.linspace(-1.02,1.1,12):
            y = y0
            for _ in range(8): q = np.sqrt(max(rl**2-y*y,1e-6)); x, z = s*np.sin(a)*q, np.cos(a)*q; y = y0 - (nn[0]*x + nn[2]*z)/nn[1]
            q = np.sqrt(max(rl**2-y*y,1e-6)); linha.append(c + A((s*np.sin(a)*q, y, np.cos(a)*q)))
        if cilio: linha.append(linha[-1]+A((s*.018,.014,-.004)))
        n = len(linha); C.add(part, tubo(linha, np.r_[np.linspace(.0035,.0072 if cilio else .006,n-2),.005,.002]), cil_cor, 'cabelo', .003, 650, False)
        C.add('pisca', ell(c,r+.007), pele, 'pele', .006, 500, False); C.add('pisca', tubo([c + (r+.01)*A((np.sin(a), -.3*np.cos(a)-.1, np.cos(a)*.92)) for a in np.linspace(-.95,.95,9)], .0055), cil_cor, 'cabelo', .004, 300, False)

# ---------------- PEÇAS DE FANTASIA ----------------
def tronco(l=1., p=1.): return U(ell((0,.55,-.23),(.19,.13,.16)), ell((0,.7,-.22),(.16*l,.16,.128*p)), ell((0,.83,-.205),(.2*l,.135,.138*p)), cap((0,.92,-.21),(.195*l,.905,-.205),.08,.077).mir(), k=.09)
def eixos(s, o, e):
    x = (e-o)/np.linalg.norm(e-o); l = A((s*.8,.45,-.25)); l -= x*(l@x); l /= np.linalg.norm(l); return x, l, np.cross(x, l)
def ombro_xadrez(C, s, f, o, e, c1, c2, sub=3):
    x, l, t = eixos(s, o, e); n = 4*sub+1; O, D = [], []
    for i in range(n):
        for j in range(n): a = (j/(n-1)-.5)*2.3; O.append(o + x*(i/(n-1)*.155-.02)); D.append(np.cos(a)*l + np.sin(a)*t)
    gruda(C, 'aL' if s > 0 else 'aR', f, O, D, n, n, lambda i,j: c1 if (i//sub+j//sub) % 2 else c2, .004, 'pano')
def emblema(C, s, f, o, e, pts, esc, cor, alt=.004, desce=.08):
    x, l, t = eixos(s, o, e); c = o + x*desce + l*.3; contorno(C, 'aL' if s > 0 else 'aR', f, A(pts)*A(esc), -l, cor, alt, 'pano', plano=lambda a,b: c + t*a - x*b)
circ = lambda r=1., q=1., n=28: [(r*np.cos(a), r*q*np.sin(a)) for a in np.linspace(0,2*pi,n,False)]
def capo(C, K, pts, cor, z=.67, alt=.005, fin='tinta'): contorno(C, 'carro', K['cheio'], pts, (0,-1,0), cor, alt, fin, plano=lambda x,y: (x,.95,z-y))
def lado(C, K, pts, cor, alt=.005, fin='tinta'):
    for s in (1,-1): contorno(C, 'carro', K['cheio'], pts, (-s,0,0), cor, alt, fin, plano=lambda x,y,s=s: (s*.62,.23+y,-.02-x))
def pintas(base, cor, pts, raio, suave=.004):
    P = A(pts); r = np.broadcast_to(raio, (len(P),))
    def f(V):
        d = np.min(np.linalg.norm(V[:,None]-P[None], axis=2)-r, axis=1); m = np.clip(.5-d/suave,0,1)[:,None]; b = base(V) if callable(base) else hx(base); return b*(1-m)+hx(cor)*m
    return f
def na_pele(f, n, semente, raio, filtro=None):  # pontos espalhados na superfície
    rg = np.random.default_rng(semente); P = f.lo + rg.random((4000,3))*(f.hi-f.lo); P = P[abs(f(P)) < .05]; P = adere(f, P); 
    if filtro: P = P[[filtro(p) for p in P]]
    out = []
    for p in P:
        if all(np.linalg.norm(p-q) > raio*2.6 for q in out): out.append(p)
        if len(out) == n: break
    return A(out)
def bocona(C, cab, c, rx, ry, prof=.05, dentes=(), curva_=.3, dentro='#5a0d1c', lingua='#ff5a4e', res=.0055, faixa=0):
    """gargalhada aberta: corta a cabeça, forra o fundo, põe língua e dentes. dentes = [(x de -1 a 1, 'c'|'b', tamanho)]"""
    c = A(c); zs = lambda P: adere_z(cab, P)
    def reg(p, g=0): x, y = (p[:,0]-c[0])/(rx+g), p[:,1]-c[1]; topo = y - curva_*ry*x*x - g; fundo = (np.hypot(x, np.minimum(y,0)/(ry+g))-1)*min(rx,ry)*.9; return np.maximum(topo, fundo)
    B = F(lambda p: np.maximum(reg(p), c[2]-p[:,2]), c+A((-rx-.03,-ry-.03,0)), c+A((rx+.03,ry*curva_+.03,.6)))
    fundo = cab.grow(-prof).cap(F(lambda p: np.maximum(reg(p,.012), c[2]-.05-p[:,2]), B.lo-.03, B.hi+.03)); C.add('head', fundo, dentro, 'fosco', .007, 1500)
    z = zs(A([[c[0], c[1]-ry*.72, 0]]))[0]; C.add('head', ell((c[0], c[1]-ry*.82, z-prof*.75),(rx*.55,ry*.34,prof*.7)).cap(cab.grow(-.006)), lingua, 'brilho', .006, 700)
    for x, onde, t in dentes:
        yt = c[1]+curva_*ry*x*x if onde == 'c' else c[1]-ry*np.sqrt(max(1-x*x,0)); q = A([[c[0]+x*rx, yt, 0]]); zz = zs(q)[0]-.02; s = -1 if onde == 'c' else 1
        C.add('head', cap((q[0,0], yt-s*.008, zz), (q[0,0]*1., yt+s*t, zz+.004), t*.42, .004), '#fff6e6', 'brilho', .0045, 260)
    if faixa: C.add('head', cab.grow(-.012).cap(F(lambda p: np.maximum.reduce([reg(p,.004), c[2]-p[:,2], c[1]+curva_*ry*((p[:,0]-c[0])/rx)**2-faixa-p[:,1]]), B.lo, B.hi)), '#fffaf0', 'brilho', .004, 1500, False)
    return cab.cut(B, .012)
def adere_ponto(f, c): z = adere_z(f, A([c])); return A((c[0],c[1],z[0]))
def adere_z(f, P):  # z da superfície vista de frente em (x,y)
    P = A(P); a, b = np.full(len(P), .8), np.full(len(P), -.2)
    for _ in range(26):
        m = (a+b)/2; Q = P.copy(); Q[:,2] = m; d = f(Q) < 0; b = np.where(d, m, b); a = np.where(d, a, m)
    return a
def risco(C, part, f, pts, r, cor, fin='cabelo', fora=.0, res=.0038, tris=500):  # traço em relevo colado na superfície vista de frente
    P = A([(x,y,0) for x,y in pts]); P[:,2] = adere_z(f, P)+fora; C.add(part, tubo(P, r), cor, fin, res, tris, False)
def engrenagem(c, r, h, R, n=8):
    g = U(cyl((0,0,0),r,h,.012), *[box((np.cos(a)*r*1.05,0,np.sin(a)*r*1.05),(r*.2,h,r*.17),.012, rot(0,-a,0)) for a in np.arange(n)*2*pi/n], k=.02).cut(cyl((0,0,0),r*.42,h*2,.01), .012); return g.move(c, R)
def executa(C, K, partes):
    ok = confere(K, partes); grava(C.faz(float(sys.argv[2]) if len(sys.argv) > 2 else 1), sys.argv[1]); return ok
def estrela(n=5, r2=.45): return [((1 if i%2==0 else r2)*np.sin(i*pi/n), (1 if i%2==0 else r2)*np.cos(i*pi/n)) for i in range(2*n)]
def flor(n=5): return [((.68+.32*np.cos(n*a))*np.sin(a), (.68+.32*np.cos(n*a))*np.cos(a)) for a in np.linspace(0,2*pi,n*10,False)]
def chato(f, z0, k):  # achata um campo no eixo z
    g = lambda p: f(np.c_[p[:,0],p[:,1],(p[:,2]-z0)/k+z0])*k; return F(g, f.lo, f.hi)
def fios(q): return lambda pts, rs, n=12, k=.01: tubo(curva([q(*p) for p in pts], n), np.interp(np.linspace(0,1,n), np.linspace(0,1,len(rs)), rs), k=k)
def tom(c1, c2, y0, y1, risca=.14):  # cabelo com luz em cima e fios
    def f(V): t = np.clip((V[:,1]-y0)/(y1-y0),0,1)[:,None]; w = (.5+.5*np.sin(V[:,0]*70+V[:,2]*22+V[:,1]*12))[:,None]*risca; m = np.clip(t*.7+w,0,1); return hx(c1)*(1-m)+hx(c2)*m
    return f
def humano(C, hc, PELE, larg=1., mand=1., nz=1., orelha=None, boca='linha', rub=('#e0593f',.4), traco='#4a1a16', pinta=None, cova=True, add=True, res=.0048):
    """rosto humano do molde. boca: 'linha' (sorriso de canto), 'dentes' (sorriso aberto) ou None. pinta(V, c) repinta por cima (máscaras)"""
    q = lambda x,y,z: hc + A((x,y,z)); OL = A((.09,.004,.121))
    cab = U(ell(q(0,.05,-.02),(.218*larg,.21,.211)), ell(q(0,-.065,.035),(.166*mand,.125,.151)), ell(q(.099*mand,-.062,.085),(.079,.07,.072)).mir(), ell(q(0,-.163,.12),(.05*mand**2,.038,.044)), k=.085)
    if cova: cab = cab.cut(ell(hc+OL+A((0,.0,.045)),(.066,.068,.047), rot(0,.3)).mir(), .03)
    cab = cab.u(U(cap(q(0,-.022,.19),q(0,-.05,.217+.02*(nz-1)),.0095*nz,.0155*nz), ell(q(.01*nz,-.054,.2),(.01*nz,.008*nz,.0115*nz)).mir(), k=.02), .03)
    if orelha == 'redonda': cab = cab.u(ell(q(.218*larg,-.02,-.02),(.03,.062,.042), rot(0,-.35,-.15)).cut(ell(q(.243*larg,-.015,.004),(.016,.038,.022)), .015).mir(), .02)
    if orelha == 'ponta': cab = cab.u(chato(U(cap(q(.2,-.03,-.03),q(.25,.0,-.03),.05,.042), cap(q(.25,.0,-.03),q(.34,.12,-.03),.042,.006), k=.03).cut(cap(q(.24,-.005,.012),q(.3,.075,.012),.026,.008),.01), hc[2]-.03, .55).mir(), .02)
    BO = bl = None
    if boca == 'linha':
        bl = adere(cab, A(curva([q(-.05,-.098,.186),q(-.025,-.112,.196),q(.005,-.113,.2),q(.04,-.098,.195),q(.07,-.073,.18)],13)))
        cab = cab.u(tubo(bl[2:11]+A((0,-.008,-.006)), [.006,.009,.0115,.013,.013,.012,.010,.008,.006]), .014).cut(tubo(bl, np.r_[.003,[.0042]*11,.003]), .005).cut(ell(bl[-1],.005), .012)
    if boca == 'dentes':
        def reg(p): x, y = p[:,0]-hc[0]-.006, p[:,1]-hc[1]; t = x/.088; return np.maximum.reduce([(y+.094-.032*t*t-.007*t)*.95, (-.138+.074*t*t*np.abs(t)**.3+.007*t-y)*.8, np.abs(x)-.09])
        BO = F(lambda p: np.maximum(reg(p), .1-(p[:,2]-hc[2])), q(-.13,-.2,.09), q(.13,0,.3)); inteiro = cab; cab = cab.cut(BO, .008)
        def cd(V): p = V-hc; g = np.abs(((p[:,0]-.006)/.027+.5)%1-.5)*.027; m = np.clip(1-g/.0016,0,1)[:,None]*.28; return hx('#fffaf2')*(1-m)+hx('#8a7a7c')*m
        C.add('head', inteiro.grow(-.013).cap(F(lambda p: BO(p)-.004, BO.lo, BO.hi)), cd, 'brilho', .0036, 4500, False)
    def pele(V):
        c = np.tile(hx(PELE), (len(V),1)); p = V - hc; b = np.exp(-(((abs(p[:,0])-.125)/.045)**2 + ((p[:,1]+.055)/.036)**2 + ((p[:,2]-.14)/.09)**2))[:,None]*rub[1]; c = c*(1-b)+hx(rub[0])*b
        if pinta: c = pinta(V, c)
        if bl is not None: L = np.clip(1.1-tubo(bl,.004)(V)[:,None]/.0035,0,1); c = c*(1-L*.8)+hx(traco)*L*.8
        if BO is not None: L = np.clip(1.2-abs(reg(V))/.0045,0,1)[:,None]*(p[:,2:]>.09); c = c*(1-L*.8)+hx(traco)*L*.8
        return c
    if add: C.add('head', cab, pele, 'pele', res, 9000)
    return cab, OL, q, pele
def sobr(C, q, cor, pts, r=.0125, part='head', topo=0):
    for s in (1,-1): C.add(part, tubo(curva([q(s*x,y,z+.004) for x,y,z in pts],10), np.r_[r*.65,np.linspace(r,r*.35,9)]), cor, 'cabelo', .004, 600, False)
SB = [(.035,.084,.194),(.075,.106,.182),(.12,.115,.152),(.162,.09,.1)]; SB_BRAVO = [(.03,.066,.196),(.07,.086,.188),(.118,.108,.160),(.165,.108,.1)]
def oculos(C, co, tilt, cinta, aro, l1, l2, rx=.243, rz=.24, tam=1., redondo=False, sep=.4):
    co = A(co); R = rot(tilt); fz = lambda p: (lambda v: np.maximum(np.abs(np.hypot(v[:,0]/rx, v[:,2]/rz)-1)*rz-.012, np.abs(v[:,1])-.025))((p-co)@R); C.add('head', F(fz, co-.32, co+.32), cinta, 'pano', .0065, 2200)
    for s in (1,-1):
        a = sep*s; c = co + R@A((np.sin(a)*(rx+.009),0,np.cos(a)*(rz+.009))); RR = R@rot(0,a)
        if redondo: RC = RR@rot(pi/2); C.add('head', cyl(c,.078*tam,.03,.012,RC).cut(cyl(c+RR@A((0,0,.03)),.058*tam,.03,.004,RC),.006), aro, 'tinta', .0052, 2000); le = cyl(c+RR@A((0,0,.006)),.06*tam,.014,.012,RC)
        else: C.add('head', box(c,(.083*tam,.056*tam,.03),.03,RR).cut(box(c+RR@A((0,0,.03)),(.064*tam,.038*tam,.03),.026,RR),.006), aro, 'tinta', .0052, 1800); le = box(c+RR@A((0,0,.008)),(.064*tam,.038*tam,.014),.012,RR)
        def cor(V, c=c, RR=RR): v = (V-c)@RR; d = v[:,0]*.8+v[:,1]; return np.where(((d > .012) & (d < .03))[:,None], hx(l2), hx(l1))
        C.add('head', le, cor, 'brilho', .0036, 2000)
    C.add('head', cap(co+R@A((-.03,0,rz+.022)), co+R@A((.03,0,rz+.022)), .016), aro, 'tinta', .005, 300)
def escuros(C, f, cx, cy, cz, armacao, lente, w=.082, h=.052, inc=.12, haste=None, giro=.3, tilt=0.):
    """óculos escuros: lentes em D inclinadas, ponte e hastes; cz é a frente das lentes"""
    for s in (1,-1):
        R = rot(tilt, s*giro, -s*inc); c = A((s*cx,cy,cz)); base = box(c,(w,h,.018),.017,R).cut(box(c+R@A((-s*w*.9,-h*1.05,0)),(w*.42,h*.5,.05),.01,R@rot(0,0,s*.5)),.02)
        C.add('head', base, armacao, 'tinta', .0048, 1700); C.add('head', box(c+R@A((0,.002,.012)),(w*.82,h*.74,.01),.009,R).cut(box(c+R@A((-s*w*.9,-h*.95,0)),(w*.42,h*.5,.05),.01,R@rot(0,0,s*.5)),.015), lente, 'brilho', .0042, 1100)
        if haste: C.add('head', tubo(curva([c+R@A((s*w*.92,h*.4,0)), A((s*haste[0],cy+.01,(cz+haste[2])/2)), A((s*haste[0]*.98,haste[1],haste[2]))],8), .0105), armacao, 'tinta', .005, 500)
    C.add('head', cap((-cx*.35,cy+h*.3,cz+.012),(cx*.35,cy+h*.3,cz+.012),.011), armacao, 'tinta', .0045, 250)
def jaqueta(C, tr, cor, forro=None, abre=.07, y=(.62,.98), barra=None, fin='pano'):
    m, h = (y[0]+y[1])/2, (y[1]-y[0])/2; C.add('tor', tr.grow(.021).cap(box((0,m,-.2),(.5,h,.5),.02),.02).cut(box((0,.8,.05),(abre,.4,.2),.02),.012), cor, fin, .0075, 3200)
    if forro: C.add('tor', tr.grow(.03).cap(box((abre+.014,m,-.02),(.014,h+.005,.2),.006).mir()), forro, 'pano', .0055, 1600)
    if barra: C.add('tor', tr.grow(.029).cap(box((0,y[0]+.01,-.2),(.5,.022,.5),.008)).cut(box((0,.7,.05),(abre,.4,.2),.02)), barra, 'pano', .0065, 1100)
def cinto(C, tr, cor, fivela, y=.585): C.add('tor', tr.grow(.022).cap(box((0,y,-.2),(.5,.028,.5),.01),.01), cor, 'couro', .007, 800); C.add('tor', box((0,y,-.052),(.052,.037,.014),.01).cut(box((0,y,-.042),(.03,.018,.03),.005)), fivela, 'metal', .005, 500)
def lenco(C, cor, y=.965, r=.118, g=.045, escuro=None):
    f = U(tor((0,y,-.205),r,g,rot(.12)), tor((0,y-.045,-.2),r+.022,g*.8,rot(.2)), ell((.0,y-.05,-.05),(.055,.045,.035)), k=.02); C.add('tor', f, cor, 'pano', .0068, 2200)
    pt = U(chato(cap((.02,y-.07,-.025),(.085,y-.2,-.02),.03,.045),-.02,.45), chato(cap((-.02,y-.07,-.02),(-.055,y-.18,-.015),.028,.04),-.02,.45), k=.01); C.add('tor', pt, escuro or cor, 'pano', .006, 800)
    tr_ = tubo(curva([(-.06,y-.02,-.34),(-.14,y-.01,-.46),(-.2,y+.03,-.58),(-.29,y+.02,-.68)],10), np.linspace(.03,.05,10)); C.add('tor', F(lambda p: tr_(np.c_[p[:,0],(p[:,1]-y)/.45+y,p[:,2]])*.45, tr_.lo, tr_.hi), escuro or cor, 'pano', .0065, 900)
def capa(C, cor, forro, larg=.19, ponta=.3):
    zs, ys = [-.9,-.78,-.64,-.5,-.36,-.26], [.93,.885,.9,.955,.965,.93]
    H = lambda p: np.interp(p[:,2], zs, ys) + .013*np.sin(p[:,0]*34+p[:,2]*9)*np.clip(-(p[:,2]+.36)*4,0,1) - .5*np.clip(abs(p[:,0])-.1,0,1)**1.6
    f = F(lambda p: np.maximum.reduce([np.abs(p[:,1]-H(p))-.0095, np.abs(p[:,0])-np.interp(p[:,2],[-.9,-.3],[ponta,larg]), p[:,2]+.27, -.89+.025*np.sin(p[:,0]*30)-p[:,2]])*.75, (-.36,.72,-.93),(.36,1.03,-.24))
    C.add('tor', f, lambda V: np.where((V[:,1]-H(V) > -.001)[:,None], hx(cor), hx(forro)), 'pano', .0075, 3600)
def gola_alta(C, cor, forro, alt=.085, abre=.42, r0=.112, y=.99):
    def g(p): v = p-A((0,y,-.215)); h = v[:,1]; r = r0+.34*np.clip(h+.06,0,.3)+.05*np.clip(h,0,.3); an = np.abs(np.arctan2(v[:,0],v[:,2])); return np.maximum.reduce([(np.abs(np.hypot(v[:,0],v[:,2]*1.02)-r)-.012)*.9, (h-(alt-.02*np.cos(an)))*.9, -.07-h, (abre-an)*.13])-.005
    def cor_(V): v = V-A((0,y,-.215)); r = r0+.34*np.clip(v[:,1]+.06,0,.3)+.05*np.clip(v[:,1],0,.3); return np.where((np.hypot(v[:,0],v[:,2]*1.02) < r-.002)[:,None], hx(forro), hx(cor))
    C.add('tor', F(g, (-.33,y-.09,-.53),(.33,y+alt+.04,.11)), cor_, 'pano', .0065, 3000)
def pescoco(C, cor, r=.078, fin='pele'): C.add('tor', cap((0,.93,-.21),(0,1.1,-.19),r+.006,r), cor, fin, .008, 400)
def casca(C, base, reg, cor, alt=.003, fin='fosco', res=.0045, tris=1800, part='head'):
    """cor com borda limpa: uma pele fina por cima da base, só onde reg(p) < 0 (reg em metros)"""
    C.add(part, base.grow(alt).cap(F(reg, base.lo-.01, base.hi+.01), .002).cut(base.grow(-.008)), cor, fin, res, tris, False)
