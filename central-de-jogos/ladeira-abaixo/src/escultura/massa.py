"""Escultor: modelos por campo de distância (SDF), fundidos como massa, viram malha com normal exata e oclusão gravada."""
import numpy as np, struct
from skimage.measure import marching_cubes
import fast_simplification as fs
A = lambda v: np.asarray(v, float)
def rot(rx=0, ry=0, rz=0):
    c, s = np.cos, np.sin
    X = A([[1,0,0],[0,c(rx),-s(rx)],[0,s(rx),c(rx)]]); Y = A([[c(ry),0,s(ry)],[0,1,0],[-s(ry),0,c(ry)]]); Z = A([[c(rz),-s(rz),0],[s(rz),c(rz),0],[0,0,1]])
    return Y @ X @ Z
class F:  # campo + caixa que o contém
    def __init__(s, f, lo, hi): s.f, s.lo, s.hi = f, A(lo), A(hi)
    def __call__(s, p): return s.f(p)
    def u(a, b, k=0.):
        lo, hi = np.minimum(a.lo, b.lo), np.maximum(a.hi, b.hi)
        if k <= 0: return F(lambda p: np.minimum(a(p), b(p)), lo, hi)
        def f(p): x, y = a(p), b(p); h = np.maximum(k - abs(x-y), 0) / k; return np.minimum(x, y) - h*h*k*.25
        return F(f, lo - k*.25, hi + k*.25)
    def cut(a, b, k=0.):
        def f(p):
            x, y = a(p), -b(p)
            if k <= 0: return np.maximum(x, y)
            h = np.maximum(k - abs(x-y), 0) / k; return np.maximum(x, y) + h*h*k*.25
        return F(f, a.lo, a.hi)
    def cap(a, b, k=0.): r = a.cut(F(lambda p: -b(p), b.lo, b.hi), k); return F(r.f, np.maximum(a.lo, b.lo), np.minimum(a.hi, b.hi))
    def grow(a, r): return F(lambda p: a(p) - r, a.lo - abs(r), a.hi + abs(r))
    def shell(a, t): return F(lambda p: abs(a(p)) - t, a.lo - t, a.hi + t)
    def move(a, t, R=None):
        t = A(t); R = np.eye(3) if R is None else R
        c = A([[x,y,z] for x in (a.lo[0],a.hi[0]) for y in (a.lo[1],a.hi[1]) for z in (a.lo[2],a.hi[2])]) @ R.T + t
        return F(lambda p: a((p - t) @ R), c.min(0), c.max(0))
    def mir(a):  # espelha: o lado x>0 vale para os dois
        m = np.maximum(abs(a.lo), abs(a.hi)); lo, hi = a.lo.copy(), a.hi.copy(); lo[0], hi[0] = -m[0], m[0]
        def f(p): q = p.copy(); q[:,0] = abs(q[:,0]); return a(q)
        return F(f, lo, hi)
def U(*fs_, k=0.):
    r = fs_[0]
    for x in fs_[1:]: r = r.u(x, k)
    return r
def ell(c, r, R=None):
    r = A([r]*3 if np.isscalar(r) else r)
    def f(p): a = np.linalg.norm(p/r, axis=1); b = np.linalg.norm(p/(r*r), axis=1); return a*(a-1)/np.maximum(b, 1e-6)
    f2 = f if r.max() > r.min() else (lambda p: np.linalg.norm(p, axis=1) - r[0])
    return F(f2, -r, r).move(c, R)
def cap(a, b, ra, rb=None):
    a, b = A(a), A(b); rb = ra if rb is None else rb; d = b - a; L = d @ d
    def f(p): t = np.clip((p-a) @ d / L, 0, 1); return np.linalg.norm(p - a - t[:,None]*d, axis=1) - (ra + (rb-ra)*t)
    m = max(ra, rb); return F(f, np.minimum(a,b)-m, np.maximum(a,b)+m)
def box(c, h, r=.02, R=None):
    h = A(h); q = h - r
    def f(p): d = abs(p) - q; return np.linalg.norm(np.maximum(d,0), axis=1) + np.minimum(d.max(1), 0) - r
    return F(f, -h, h).move(c, R)
def cyl(c, r, h, rd=.01, R=None):  # eixo y, h = meia altura
    def f(p): d = np.stack([np.hypot(p[:,0],p[:,2]) - r + rd, abs(p[:,1]) - h + rd], 1); return np.linalg.norm(np.maximum(d,0), axis=1) + np.minimum(d.max(1),0) - rd
    return F(f, [-r,-h,-r], [r,h,r]).move(c, R)
def tor(c, R0, r, R=None, s=(1,1)):
    def f(p): return np.hypot(np.hypot(p[:,0]/s[0],p[:,2]/s[1]) - R0, p[:,1]) - r
    m = (R0+r)*max(s); return F(f, [-m,-r,-m], [m,r,m]).move(c, R)
def tubo(pts, rs, k=.0):
    rs = [rs]*len(pts) if np.isscalar(rs) else rs
    return U(*[cap(pts[i], pts[i+1], rs[i], rs[i+1]) for i in range(len(pts)-1)], k=k)
def curva(pts, n=14):
    from scipy.interpolate import CubicSpline
    pts = A(pts); t = np.linspace(0, 1, len(pts)); return CubicSpline(t, pts)(np.linspace(0, 1, n))
# acabamento: (rugosidade, metal, tecido, pele)
FIN = dict(pele=(.6,0,0,1), pano=(.82,0,1,0), couro=(.5,0,.25,0), tinta=(.28,0,0,0), metal=(.24,1,0,0), borr=(.78,0,0,0), cabelo=(.55,0,.0,0), fosco=(.65,0,0,0), brilho=(.12,0,0,0), luz=(1,0,0,0))
hx = lambda c: A([int(c[i:i+2],16) for i in (1,3,5)])
class Cena:
    def __init__(s): s.p = []; s.solid = []; s.piv = {}
    def add(s, part, f, cor, fin='fosco', res=.01, tris=1500, ao=True):
        s.p.append(dict(part=part, f=f, cor=cor, fin=FIN[fin], res=res, tris=tris));
        if ao: s.solid.append(f)
    def malha(s, part, V, T, cor, fin='fosco', N=None): s.p.append(dict(part=part, V=A(V), T=np.asarray(T), cor=cor, fin=FIN[fin], N=N))
    def dist(s, P):
        d = np.full(len(P), 9.)
        for f in s.solid:
            m = ((P > f.lo-.3) & (P < f.hi+.3)).all(1)
            if m.any(): d[m] = np.minimum(d[m], f(P[m]))
        return d
    def oclusao(s, V, N):
        o = np.zeros(len(V)); w = 1.; tot = 0
        for h in (.02,.05,.1,.18,.28): o += w*np.clip((h - s.dist(V + N*h))/h, 0, 1); tot += w; w *= .75
        ao = np.clip(1 - o/tot*1.15, .12, 1); g = np.clip(V[:,1]/.35, 0, 1); return ao*(.72 + .28*g)
    def faz(s, k=1.):
        out = {}
        for q in s.p:
            if 'f' in q:
                f, r = q['f'], q['res']; lo, hi = f.lo - 2*r, f.hi + 2*r; n = np.ceil((hi-lo)/r).astype(int)+1
                g = [lo[i] + np.arange(n[i])*r for i in range(3)]; D = np.empty(n, np.float32); yz = np.stack(np.meshgrid(g[1], g[2], indexing='ij'), -1).reshape(-1,2)
                for i0 in range(0, n[0], 8):
                    xs = g[0][i0:i0+8]; P = np.concatenate([np.repeat(xs, len(yz))[:,None], np.tile(yz, (len(xs),1))], 1); D[i0:i0+8] = f(P).reshape(len(xs), n[1], n[2])
                if not (D.min() < 0 < D.max()): print('vazio', q['part'], q['cor']); continue
                V, T, _, _ = marching_cubes(D, 0, spacing=(r,r,r)); V = V + lo; T = T[:, ::-1]
                alvo = int(q['tris']*k)
                if len(T) > alvo: V, T = fs.simplify(V.astype(np.float32), T.astype(np.int32), 1 - alvo/len(T), agg=4); V = V.astype(float)
                e = r*.5; N = np.stack([f(V+d) - f(V-d) for d in np.eye(3)*e], 1); N /= np.maximum(np.linalg.norm(N, axis=1, keepdims=True), 1e-9)
                t = V[T]; fn = np.cross(t[:,1]-t[:,0], t[:,2]-t[:,0])
                if (fn*N[T].mean(1)).sum() < 0: T = T[:, ::-1]
            else:
                V, T, N = q['V'], q['T'], q['N']
                if N is None:
                    N = np.zeros_like(V); t = V[T]; fn = np.cross(t[:,1]-t[:,0], t[:,2]-t[:,0])
                    for i in range(3): np.add.at(N, T[:,i], fn)
                    N /= np.maximum(np.linalg.norm(N, axis=1, keepdims=True), 1e-9)
            c = q['cor']; C = np.tile(hx(c), (len(V),1)) if isinstance(c, str) else c(V)
            ao = s.oclusao(V, N); ao = .72 + .28*ao if q['part'] == 'olho' or q['fin'] == FIN['brilho'] else .42 + .58*ao if q['fin'][3] else ao; M = np.tile(A(q['fin'])*255, (len(V),1)); o = out.setdefault(q['part'], [[],[],[],[],[],0])
            o[0].append(V - A(s.piv.get(q['part'],(0,0,0)))); o[1].append(N); o[2].append(np.c_[C, ao*255]); o[3].append(M); o[4].append(T + o[5]); o[5] += len(V)
        return out
def grava(out, arq):  # json de tamanhos + posições int16 (1/8000), normais int8, cor+ao, acabamento, índices
    import json; H, B = [], b''
    for n, o in out.items():
        V, N, C, M, T = [np.concatenate(x) for x in o[:5]]; H.append([n, len(V), len(T)])
        B += np.c_[np.clip(V*8000,-32767,32767), np.zeros(len(V))].round().astype('<i2').tobytes() + np.c_[N*127, np.zeros(len(V))].round().astype('i1').tobytes() + C.clip(0,255).round().astype('u1').tobytes() + M.clip(0,255).round().astype('u1').tobytes() + T.astype('<u4').tobytes()
    j = json.dumps(H).encode(); j += b' '*(-len(j) % 4); open(arq, 'wb').write(struct.pack('<I', len(j)) + j + B)
    print(arq, len(B)//1024, 'KB', sum(h[2] for h in H), 'tris')
def esfera_olho(c, r, olhar, faixas, n=36, achat=1.):
    """esfera com polo no olhar; faixas = [(ang, cor)] com borda nítida"""
    z = A(olhar); z = z/np.linalg.norm(z); x = np.cross([0,1,0], z); x /= np.linalg.norm(x); y = np.cross(z, x); V, T, C, N = [], [], [], []
    a0 = 0
    for a1, cor in faixas:
        b = len(V); m = max(2, int((a1-a0)/.12)+1)
        for i in range(m+1):
            a = a0 + (a1-a0)*i/m
            for j in range(n):
                t = j/n*2*np.pi; d = np.sin(a)*(np.cos(t)*x + np.sin(t)*y*achat) + np.cos(a)*z; d = d/np.linalg.norm(d); V.append(A(c) + d*r); N.append(d); C.append(hx(cor))
        for i in range(m):
            for j in range(n): p, q = b+i*n+j, b+i*n+(j+1)%n; T += [[p, p+n, q], [q, p+n, q+n]]
        a0 = a1
    return V, T, A(C), A(N)
