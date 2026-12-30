# pecas do episodio 1 -> edicao/build/serie/*.svg (depois: B=edicao/build/serie/ node edicao/rig.cjs)
import json,re,os
exec(open('elenco.py').read()); exec(open('jesus.py').read()); exec(open('amigos.py').read()); OUT='edicao/build/serie/'; os.makedirs(OUT,exist_ok=True); base=o[:]; itens=[]; ESC=1.8
_boca=boca
def boca(x,y,s,l):
    if PARTE and EX['b']=='fala': G(f'transform="translate({x} {y}) scale(.8 {.42 if EX.get("meia") else .74}) translate({-x} {-y})"'); _boca(x,y,s,l); E()
    elif EX.get('meia'): G(f'transform="translate({x} {y}) scale(.82 .5) translate({-x} {-y})"'); _boca(x,y,s,l); E()
    else: _boca(x,y,s,l)
def salva(n,f,x0,y0,w,h,e=ESC):
    i0=len(o); defs=o[:0]; a(f'<g transform="scale({e}) translate({-x0} {-y0})">'); f(); E(); b=o[i0:]; del o[i0:]; open(OUT+n+'.svg','w').write('\n'.join(base+b+['</svg>'])); itens.append([n,w*e,h*e])
CB=(-440,60,880,640); CC=(-230,-200,460,480); CJ=(-250,-240,500,560)
def pj(p,e='j_sereno',**k):
    def f():
        global PARTE,EX,TF; PARTE=p; EX=dict(EXPR[e],**k); TF=''; rnd.seed(7); _n[0]=0; jesus(True,False,False); PARTE=None
    return f
def var(e):
    for v in 'cmab':
        k={}
        if v in 'ma': k['b']='fala'
        if v=='m': k['meia']=1
        if v=='b': k['f']=1
        yield v,k
salva('j_nuca',pj('nuca'),*CJ); salva('j_corpo',pj('corpo'),*CB)
for e in('j_sereno','j_carlo','j_chi'): [salva(f'{e}_{v}',pj('cabeca',e,**k),*CJ) for v,k in var(e)]
# braco de Jesus no ombro do Carlo: vem da direita
def braco():
    G('transform="translate(0 0) rotate(-104)"'); mao(0,0,0,'solta','jesus',-1,1.2); E()
    tubo('M60,14C150,50 250,96 330,190',104,LIN,-6,14,LIN2,LINC); vol('M22,-34C52,-50 96,-40 112,-22L84,84C58,82 24,62 10,42C6,16 8,-14 22,-34Z',LIN,[('M20,50C50,66 80,76 90,80L100,20Z',LIN2,.6,'s5'),('M28,-28C24,0 22,20 26,36',LINC,.9,'s3',6)],4); dobras(['M150,20C160,50 160,80 150,100','M230,60C240,90 236,120 222,144'],LIN2,LINC)
salva('j_braco',braco,-140,-120,560,420)
def amg(q,parte,e='a_sorri',**k):
    def f():
        global EX; EX=dict(EXPR[e],**k); rnd.seed(5); _n[0]=0
        if parte!='rosto': corpo_a(AM[q])
        if parte=='fone': davi_fone()
        if parte in('rosto','tudo'): rosto_a(AM[q])
    return f
salva('d_corpo',amg('davi','fone'),*CB)
for e in('d_vazio','d_ouve','d_fecha'): salva(e,amg('davi','rosto',e),*CC)
for q,e in(('davi','d_ri'),('bia','a_sorri'),('leo','a_feliz'),('nina','a_sorri')): salva('f_'+q,amg(q,'tudo',e),-300,-290,600,900,1.2)
# Carlo ao telefone e cabecas novas
def crl(parte,e='c_baixo',pose='solto',**k):
    def f():
        global EX,PO,TF; EX=dict(EXPR[e],**k); PO=pose; TF=''; rnd.seed(11); _n[0]=0; i=len(o); carlo(); b=o[i:]; q=[j for j,x in enumerate(b) if ' 4 172)' in x and 'rotate(' in x][0]
        o[i:]=b[:q]+['</g>'] if parte=='corpo' else ['<g>']+b[q:]
    return f
for e in('c_baixo','c_fugi','c_jes'): [salva(f'{e}_{v}',crl('cabeca',e,**k),*CC) for v,k in var(e)]
def fone():
    global PO; PO='solto'
    G('transform="translate(150 92) rotate(-14)"'); vol('M-20,-62H20C28,-62 32,-56 32,-48V58C32,66 28,70 20,70H-20C-28,70 -32,66 -32,58V-48C-32,-56 -28,-62 -20,-62Z','#23223a',[('M-22,-50V54','#9fe4ff',.7,'s3',6)],4.5); E()
    _ante('carlo','d',(262,392),(182,176),'punho',6,-1)
def fone_ch():
    vol('M-34,476H42C50,476 54,482 54,488V596C54,604 50,608 42,608H-34C-42,608 -46,604 -46,596V488C-46,482 -42,476 -34,476Z','#d8386e',[('M-36,486V590','#ffb0d0',.8,'s3',6)],4.5); C(4,500,9,'#3a0a22',3)
    for l,s in(('e',-1),('d',1)): X=lambda v:4+s*v; _ante('chiara',l,(X(190),500),(X(66),560),'punho',0,1 if l=='e' else -1)

json.dump(itens,open(OUT+'itens.json','w')); print(len(itens))
