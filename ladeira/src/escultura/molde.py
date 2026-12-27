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
def kart(C, c1, c2, aro, claro='#f4eee6', farol='#ffc93a', escuro='#2b2a35', asa=None, plaqueta=None, luz_tras='#e8000c'):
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
    C.add('carro', box((.245,.44,-.985),(.05,.02,.02),.012).mir(), luz_tras, 'luz', .006, 300, False)
    es = cyl((.13,.51,-.98),.052,.1,.012, rot(pi/2-.12)).cut(cyl((.13,.51,-1.03),.037,.1,.004, rot(pi/2-.12))); C.add('carro', es.mir(), '#c9ccd6', 'metal', .006, 900)
    C.add('carro', box((0,.17,-1.0),(.42,.03,.1),.02, rot(.25)), escuro, 'fosco', .01, 500)
    for x in (.12,.28): C.add('carro', box((x,.15,-1.03),(.008,.05,.1),.006, rot(.25)).mir(), escuro, 'fosco', .007, 300)
    for a,b in (((.2,.27,.62),(.5,.27,.66)),((.2,.22,.74),(.5,.25,.68)),((.2,.34,-.66),(.5,.34,-.7)),((.2,.26,-.76),(.5,.31,-.72))): C.add('carro', cap(a,b,.02).mir(), '#7d7f8b', 'metal', .008, 260)
    # rodas
    for part, x, y, z, r, w in (('rf',.61,.28,.66,.28,.135),('rt',.66,.33,-.7,.33,.175)):
        pn = cyl((x,y,z), r, w, .06, Z).cut(cyl((x,y,z), r*.6, w*1.5, .01, Z), .03)
        for dx in (-.4,.4): pn = pn.cut(tor((x+dx*w,y,z), r+.003, .012, Z), .012)
        C.add(part, pn.mir(), escuro, 'borr', .0095, 4200)
        C.add(part, cyl((x+w*.06,y,z), r*.655, w*.98, .022, Z).cut(cyl((x,y,z), r*.5, w*2.4, .01, Z), .015).mir(), aro, 'tinta', .0065, 3000)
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
