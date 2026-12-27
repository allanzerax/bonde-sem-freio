from molde import *
C = Cena(); C.piv = PIV
VERM, CLARO, PRETO, CINZA, AMAR, PELE, CAB = '#d8121e', '#f6efe8', '#211f2a', '#3a3745', '#ffb81c', '#eda470', '#5a2a16'
xad = lambda i, j: CLARO if (i+j) % 2 else PRETO
K = kart(C, VERM, AMAR, AMAR)
# faixa quadriculada do capô, com 3 pontos por quadro para acompanhar a curva
def faixa(z0, z1, n, larg, sub=3):
    nu, nv = n*sub+1, 4*sub+1; O = [((j/(nv-1)-.5)*2*larg(z), .2, z) for i in range(nu) for z in [lerp(z0,z1,i/(nu-1))] for j in range(nv)]
    gruda(C, 'carro', K['cheio'], O, (0,1,0), nu, nv, lambda i,j: xad(i//sub, j//sub), .004)
faixa(.27, 1.1, 9, lambda z: .125 - .035*(z-.27)/.83)
# ---- corpo: jaqueta aberta, camiseta clara, gola alta
tr = U(ell((0,.55,-.23),(.19,.13,.16)), ell((0,.7,-.22),(.16,.16,.128)), ell((0,.83,-.205),(.2,.135,.138)), cap((0,.92,-.21),(.195,.905,-.205),.08,.077).mir(), k=.09)
C.add('tor', tr, CLARO, 'pano', .009, 1600)
jq = tr.grow(.02).cap(box((0,.8,-.2),(.5,.18,.5),.02), .02).cut(box((0,.8,.05),(.062,.4,.2),.02, rot(0,0,0)), .012)
C.add('tor', jq, VERM, 'pano', .0075, 3800)
C.add('tor', tr.grow(.026).cap(box((.19,.76,-.2),(.035,.13,.4),.015, rot(0,0,-.12)).mir(), .01), PRETO, 'pano', .007, 1200)
C.add('tor', tr.grow(.03).cap(box((0,.645,-.2),(.5,.03,.5),.012), .01).cut(box((0,.7,.05),(.062,.4,.2),.02), .01), PRETO, 'pano', .007, 1300)
C.add('tor', tr.grow(.022).cap(box((0,.575,-.2),(.5,.026,.5),.01), .01), PRETO, 'couro', .007, 800); C.add('tor', box((0,.578,-.06),(.05,.036,.014),.01).cut(box((0,.578,-.05),(.03,.018,.03),.005)), AMAR, 'metal', .005, 500)
C.add('tor', cap((0,.93,-.21),(0,1.1,-.19),.088,.08), PELE, 'pele', .008, 400); C.add('tor', tor((0,.955,-.205),.082,.014, rot(.15)), PRETO, 'pano', .006, 500)
# gola: cone aberto na frente, pontas viradas para fora
def gola(p):
    q = p - A((0,.99,-.215)); h = q[:,1]; r = .112 + .34*np.clip(h+.06,0,.2) + .05*np.clip(h,0,.2); d = np.abs(np.hypot(q[:,0], q[:,2]*1.02) - r) - .012; ang = np.abs(np.arctan2(q[:,0], q[:,2])); topo = h - (.085 - .02*np.cos(ang)); return np.maximum.reduce([d*.9, topo, -.07-h, (.42-ang)*.13])
G = F(gola, (-.26,.9,-.46), (.26,1.12,.04)); C.add('tor', F(lambda p: gola(p)-.005, G.lo, G.hi), VERM, 'pano', .007, 2200)
P = pernas(C, CINZA, VERM, CLARO)
for s in (1,-1):
    f, o, e, m = braco(C, s, VERM, PELE, PRETO, CINZA, dobra=.34, gordo=1.08)
    # quadriculado no ombro
    eixo = (e-o)/np.linalg.norm(e-o); lado = A((s*.8,.45,-.25)); lado -= eixo*(lado@eixo); lado /= np.linalg.norm(lado); tr2 = np.cross(eixo, lado); sub = 3; nu, nv = 4*sub+1, 4*sub+1; O, D = [], []
    for i in range(nu):
        for j in range(nv): a = (j/(nv-1)-.5)*2.3; O.append(o + eixo*(i/(nu-1)*.155-.02)); D.append(np.cos(a)*lado + np.sin(a)*tr2)
    gruda(C, 'aL' if s > 0 else 'aR', f, O, D, nu, nv, lambda i,j: xad(i//sub, j//sub), .004, 'pano')
# ---- cabeça
hc = A((0,1.27,-.165)); q = lambda x,y,z: hc + A((x,y,z))
cab = U(ell(q(0,.05,-.02),(.22,.21,.212)), ell(q(0,-.065,.035),(.172,.125,.152)), ell(q(.1,-.065,.085),(.08,.07,.072)).mir(), ell(q(0,-.16,.12),(.055,.04,.045)), k=.085)
cab = cab.u(ell(q(.09,.08,.155),(.075,.024,.034), rot(0,.4,.12)).mir(), .05)
OL = A((.09,.004,.121)); cab = cab.cut(ell(hc+OL+A((0,.0,.045)),(.066,.068,.047), rot(0,.3)).mir(), .03)
cab = cab.u(U(cap(q(0,-.02,.19),q(0,-.05,.222),.01,.0165), ell(q(.011,-.054,.202),(.011,.009,.012)).mir(), k=.02), .03)
orelha = ell(q(.218,-.02,-.02),(.03,.062,.042), rot(0,-.35,-.15)).cut(ell(q(.243,-.015,.004),(.016,.038,.022)), .015); cab = cab.u(orelha.mir(), .02)
# sorriso largo com dentes, um pouco mais alto do lado esquerdo dele
def boca(p):  # região do sorriso no plano xy: curva de cima e de baixo
    x, y = p[:,0]-hc[0]-.006, p[:,1]-hc[1]; t = x/.088; cima = -.094 + .032*t*t + .007*t; baixo = -.138 + .074*t*t*np.abs(t)**.3 + .007*t; return np.maximum.reduce([(y-cima)*.95, (baixo-y)*.8, (np.abs(x)-.09)])
BO = F(lambda p: np.maximum(boca(p), .1-(p[:,2]-hc[2])), q(-.13,-.2,.09), q(.13,0,.3))
frente = cab; cab = cab.cut(BO, .008)
def pele(V):
    c = np.tile(hx(PELE), (len(V),1)); p = V - hc; b = np.exp(-(((abs(p[:,0])-.125)/.045)**2 + ((p[:,1]+.055)/.036)**2 + ((p[:,2]-.14)/.09)**2))[:,None]; c = c*(1-b*.35) + hx('#e0623f')*b*.35
    n = np.exp(-((p[:,0]/.03)**2 + ((p[:,1]+.05)/.026)**2 + ((p[:,2]-.24)/.05)**2))[:,None]; c = c*(1-n*.3) + hx('#dd6a4a')*n*.3; L = np.clip(1.2-abs(boca(V))/.0045,0,1)[:,None]*(p[:,2:]>.09); return c*(1-L*.8) + hx('#5a2018')*L*.8
C.add('head', cab, pele, 'pele', .0052, 9000)
dente = frente.grow(-.013).cap(F(lambda p: BO(p)-.004, BO.lo, BO.hi)); 
def cd(V): p = V-hc; g = np.minimum(np.abs(((p[:,0]-.006)/.027+.5)%1-.5)*.027, 9); m = np.clip(1-g/.0016,0,1)[:,None]*.28; l = np.clip(1-np.abs(p[:,1]-(-.121+.05*((p[:,0]-.006)/.098)**2+.008*(p[:,0]-.006)/.098))/.002,0,1)[:,None]*.45; k = np.maximum(m,l); return hx('#fffaf2')*(1-k)+hx('#8a7a7c')*k
C.add('head', dente, cd, 'brilho', .0032, 6500, False)
for s in (1,-1):  # sobrancelhas grossas e decididas
    b = [(.03,.072,.196),(.07,.098,.188),(.118,.122,.158),(.165,.112,.098)] if s > 0 else [(.03,.066,.196),(.07,.086,.188),(.118,.106,.160),(.165,.098,.1)]
    C.add('head', tubo(curva([q(s*x,y,z+.003) for x,y,z in b],10), np.r_[.012,np.linspace(.0175,.006,9)]), '#3a190d', 'cabelo', .004, 700, False)
olhos(C, hc, OL, PELE, r=.069, bravo=.2, tl=-.3, y0=.021)
# cabelo: mechas pontudas para trás e para cima
rg = np.random.default_rng(11); M = [ell(q(0,.065,-.045),(.225,.215,.212)).cut(ell(q(0,-.055,.13),(.265,.205,.205)), .02)]
cen = q(0,.05,-.05); R_ = lambda a: (rg.random()*2-1)*a
def mecha(d, comp, gr, sobe, tras):  # nasce na cabeça, engorda e fecha em ponta curva
    d = A(d)/np.linalg.norm(d); dire = d*.75 + A((0,sobe,-tras)); dire /= np.linalg.norm(dire); b = cen + d*.15; m1 = b + dire*comp*.36; m2 = b + dire*comp*.68 + A((0,.012,-.008)); p = b + dire*comp + A((0,.045,-.02))
    return tubo([b, m1, m2, p], [gr*.95, gr, gr*.55, .003], k=.02)
E_ = lambda az, el_: (np.sin(az)*np.cos(el_), np.sin(el_), np.cos(az)*np.cos(el_))
# topete: grandes, varridas para trás
for x, el_, c, g in ((-.55,.95,.27,.075),(-.18,1.02,.33,.085),(.25,1.0,.30,.082),(.65,.9,.25,.07)): M.append(mecha(E_(x,el_), c, g, .45, .55))
for az, el_, c, g in ((-1.25,.85,.27,.078),(1.3,.88,.29,.08),(-2.3,1.12,.36,.09),(2.2,1.1,.33,.088),(3.1,1.2,.38,.092),(0,1.45,.36,.085)): M.append(mecha(E_(az,el_), c, g, .3, .6))
for x, el_, c, g in ((-.75,.62,.17,.055),(-.32,.72,.2,.062),(.12,.7,.19,.06),(.52,.68,.18,.058)): M.append(mecha(E_(x,el_), c, g, .95, -.05))
# laterais e nuca: leque para fora, desencontradas
for az, el_, c, g in ((-1.62,.42,.27,.076),(1.6,.38,.28,.078),(-2.1,.62,.33,.086),(2.05,.6,.34,.086),(-2.65,.5,.36,.09),(2.6,.55,.34,.09),(3.14,.62,.37,.094)): M.append(mecha(E_(az,el_), c, g, .05, .4))
for az, el_, c, g in ((-1.95,.05,.27,.074),(1.9,.0,.26,.074),(-2.45,.0,.31,.084),(2.35,.08,.32,.084),(-2.9,.12,.33,.088),(2.85,.0,.31,.086)): M.append(mecha(E_(az,el_), c, g, -.12, .28))
for az, el_, c, g in ((-2.15,-.42,.21,.062),(2.1,-.45,.2,.062),(-2.65,-.42,.24,.07),(2.6,-.5,.23,.07),(3.12,-.42,.25,.074)): M.append(mecha(E_(az,el_), c, g, -.4, .12))
for s in (1,-1): M += [tubo([q(s*.19,.1,.07),q(s*.208,.04,.07),q(s*.2,-.02,.075)],[.03,.022,.004]), cap(q(s*.1,.17,.15), q(s*.17,.115,.16), .035, .006)]
def cabelo(V): t = np.clip((V[:,1]-hc[1]-.05)/.3,0,1)[:,None]; r = np.clip((np.linalg.norm(V-cen,axis=1)-.24)/.12,0,1)[:,None]; return hx(CAB)*(1-r*.55) + hx('#8e4a26')*r*.55
C.add('head', U(*M, k=.012), cabelo, 'cabelo', .0066, 9000)
# óculos na testa
R = rot(-.42); co = q(0,.115,-.02)
def fita(p): v = (p-co) @ R; r = np.hypot(v[:,0]/.243, v[:,2]/.24); return np.maximum(np.abs(r-1)*.24-.008, np.abs(v[:,1])-.021)
C.add('head', F(lambda p: fita(p)-.004, co-.3, co+.3), AMAR, 'pano', .0065, 2200)
for s in (1,-1):
    a = .4*s; c = co + R @ A((np.sin(a)*.252, 0, np.cos(a)*.249)); RR = R @ rot(0,a) ; 
    ar = box(c, (.083,.056,.03), .03, RR); C.add('head', ar.cut(box(c + RR@A((0,0,.03)), (.064,.038,.03), .026, RR), .006), AMAR, 'tinta', .0052, 1800)
    C.add('head', box(c + RR@A((0,0,.008)), (.064,.038,.014), .012, RR), lambda V, c=c, RR=RR: np.where((((V-c)@RR)[:,0]*.8+((V-c)@RR)[:,1] > .012)[:,None] & (((V-c)@RR)[:,0]*.8+((V-c)@RR)[:,1] < .03)[:,None], hx('#7cc4ff'), hx('#1c6ff0')), 'brilho', .0035, 2200)
C.add('head', cap(co+R@A((-.03,0,.262)), co+R@A((.03,0,.262)), .017), AMAR, 'tinta', .005, 300)
if __name__ == '__main__':
    confere(K, dict(P, tronco=tr)); grava(C.faz(float(sys.argv[2]) if len(sys.argv) > 2 else 1), sys.argv[1])
