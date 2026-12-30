# CASO 001: gente (Caio, Seu Nilo, turma, anjo) -> edicao/build/caso1/*.svg  (B=edicao/build/caso1/ node edicao/rig.cjs)
import json,os,re
exec(open('elenco.py').read()); exec(open('jesus.py').read()); exec(open('amigos.py').read()); exec(open('anjo.py').read()); OUT='edicao/build/caso1/'; os.makedirs(OUT,exist_ok=True)
a('<defs>'); _defs_anjo(); a('</defs>'); base=o[:]; itens=[]
_boca=boca
def boca(x,y,s,l):
    if EX.get('meia') or EX['b']=='fala': G(f'transform="translate({x} {y}) scale(.8 {.42 if EX.get("meia") else .72}) translate({-x} {-y})"'); _boca(x,y,s,l); E()
    else: _boca(x,y,s,l)
    if BIG: bigode(x,y)
BIG=0
def salva(n,f,x0,y0,w,h,e=1.8):
    global EX
    i0=len(o); rnd.seed(5); _n[0]=0; a(f'<g transform="scale({e}) translate({-x0} {-y0})">'); f(); E(); b=o[i0:]; del o[i0:]; open(OUT+n+'.svg','w').write('\n'.join(base+b+['</svg>'])); itens.append([n,w*e,h*e])
TOM['caio']=('#dca27c','#8a4a42','#ffdcb0','#f2c8a8'); TOM['nilo']=('#c99572','#7a4a3e','#f0c8a0','#e8c0a0')
AM['caio']=dict(sk='#dca27c',sd='#8a4a42',sl='#ffdcb0',g=('#c68a66','#dfa883','#cc916c'),h='caio',ch=['#33201a','#402a20'],cl=['#7a5038','#96684a'],ol=('#2c2a1c','#7a7a48'),r='#3f5274',r2='#141c3a',rc='#8ea8d8')
AM['nilo']=dict(sk='#c99572',sd='#7a4a3e',sl='#f0c8a0',g=('#b07e5e','#cc9a78','#b68464'),h='nilo',ch=['#c9c4cc','#b4aebb'],cl=['#ffffff','#f0ecf4'],ol=('#2a1c16','#6e5038'),r='#7a5a44',r2='#35201c',rc='#c8a07a')
def barba():
    r=random.Random(2); soft('M-94,58C-84,104 -52,138 -26,151C-8,160 24,160 40,152C66,138 92,104 102,58C84,92 60,112 44,112C30,120 -14,120 -30,112C-50,108 -76,90 -94,58Z','#3a241e',.42,'s5')
    for _ in range(420):
        an=r.uniform(.12,3.02); k=r.uniform(.82,1.02); x=4+100*k*math.cos(an); y=52+100*k*math.sin(an)
        if -36<x-4<40 and y<126 and y>84: continue
        L(f'M{x:.0f},{y:.0f}l{r.uniform(-2,2):.1f},{r.uniform(3,6):.1f}','#2a1712',1.7,.55)
    for _ in range(60): x=r.uniform(-34,46); L(f'M{x:.0f},{76+abs(x-6)*.12+r.uniform(-3,3):.0f}l{r.uniform(-2,2):.1f},4','#2a1712',1.6,.5)
def cab_caio(D,H):
    barba(); r=random.Random(6)
    F('M-104,14C-118,-10 -116,-50 -110,-90C-112,-160 -60,-204 10,-204C84,-206 128,-160 120,-88C122,-48 122,-10 112,14C108,-24 106,-56 98,-84C60,-116 -50,-112 -86,-84C-96,-52 -100,-20 -104,14Z',D[0])
    for s in(-1,1):
        for k in range(5): X=lambda v:4+s*v; mecha([(X(78),-126+k*20),(X(98),-112+k*20),(X(103),-80+k*18),(X(99),-34+k*10)],[(X(92),-122+k*22),(X(120),-104+k*20),(X(124),-74+k*18),(X(110),-28+k*12)],D[k%2],'#150a08',H,5,2,(.2,.7),.4)
    for ring,n,l in((1,13,74),(.78,11,92),(.5,8,104)):
        for k in range(n):
            t=k/(n-1); x=-78+170*t; y=-96-104*ring*math.sin(math.pi*(.1+.8*t)); d=l*r.uniform(.8,1.15); w=r.uniform(17,26); sx=-1 if t<.3 else 1
            mecha([(x-w/2,y),(x-w/2+sx*d*.12,y-24),(x+sx*d*.3,y-10),(x+sx*d*.42,y+d*.42)],[(x+w/2,y+4),(x+w/2+sx*d*.14,y-12),(x+sx*d*.3,y+4),(x+sx*d*.42+4,y+d*.44)],r.choice(D),'#150a08',H,8,3,(.15,.6),.55)
def cab_nilo(D,H):
    r=random.Random(3)
    for d in('M-58,-88C-20,-98 40,-98 72,-88','M-50,-70C-16,-80 36,-80 64,-70','M-40,-106C-10,-114 30,-114 54,-106'): soft(d,SD,.6,'s3',4)
    for s in(-1,1):
        X=lambda v:7+s*v
        for q in(0,1,2): soft(f'M{X(88)},{8+q*9}L{X(104)},{0+q*14}',SD,.7,'s3',4)
        soft(f'M{X(30)},52C{X(48)},66 {X(54)},84 {X(56)},104',SD,.75,'s3',5); soft(f'M{X(22)},28C{X(40)},42 {X(66)},40 {X(80)},26',SD,.6,'s3',5)
        for k in range(7): mecha([(X(76),-120+k*18),(X(100),-112+k*18),(X(116),-84+k*18),(X(110),-52+k*16)],[(X(90),-138+k*18),(X(118),-122+k*18),(X(130),-88+k*18),(X(116),-46+k*16)],D[k%2],'#6a6478',H,6,3,(.1,.8),.7)
    for k in range(13): x=-74+k*13; mecha([(x,-112),(x-4,-150),(x+6,-184),(x+22,-196+abs(k-6)*5)],[(x+15,-114),(x+12,-146),(x+18,-172),(x+30,-184+abs(k-6)*5)],D[k%2],'#6a6478',H,6,2,(.1,.8),.7)
def bigode(x,y):
    F(f'M{x-46},{y+4}C{x-42},{y-22} {x-14},{y-32} {x},{y-24}C{x+14},{y-32} {x+42},{y-22} {x+46},{y+4}C{x+28},{y-4} {x+12},{y-6} {x},{y-6}C{x-12},{y-6} {x-28},{y-4} {x-46},{y+4}Z','#cfcad4'); r=random.Random(4)
    for k in range(60): t=r.uniform(-1,1); L(f'M{x+t*30:.0f},{y-24+abs(t)*7:.0f}q{t*6:.0f},8 {t*14:.0f},{17+r.uniform(-3,4):.0f}',r.choice(['#fff','#a8a2b4','#e6e2ec']),2,.8)
CAB={'caio':cab_caio,'nilo':cab_nilo,'anjo':cabelo_anjo}
_r=__import__('inspect').getsource if 0 else None
src=open('amigos.py').read(); i=src.index('def rosto_a'); j=src.index('def corpo_a'); exec(src[i:j].replace("if h=='anjo': cabelo_anjo(D,H); E()","if h in CAB: CAB[h](D,H); E()"))
_sb=sobr
def sobr(A,B,n=60):
    _sb(A,B,n)
    if BIG: L(f'M{A[0][0]},{A[0][1]}C{A[1][0]},{A[1][1]} {A[2][0]},{A[2][1]} {A[3][0]},{A[3][1]+4}','#d8d2dc',11,.95)
EXPR.update({'k_medo':ex('o',1.5,1.35,-9,-3,(-20,-8),(-20,8),ir=.82),'k_abaixa':ex('reta',1.3,1.1,-8,-9,(-14,-16),(-14,16)),'k_vazio':dict(ex('reta',.74,.9,0,6,(-1,-12),(-1,12)),cansado=1),'k_ri':ex('gargalhada',f=1,be=(-9,-5),bd=(-9,5),r=-4),'k_sorri':ex('canto',.95,.8,0,0,(-6,-5),(-6,5)),
 'k_le':ex('reta',.55,.9,0,12,(-4,-3),(-4,3),r=2),'k_trava':dict(ex('reta',1.25,1.05,-4,8,(-10,-16),(-10,16)),cansado=1),'k_ora':dict(ex('reta',f=1,be=(-2,-17),bd=(-2,17),r=3),cansado=1),'k_espelho':dict(ex('reta',1.12,.95,-10,-9,(-9,-13),(-9,13)),cansado=1),'k_firme':dict(ex('reta',1,.95,0,0,(1,-10),(1,10)),cansado=1),
 'n_olha':ex('reta',.8,.85,0,0,(-3,-7),(-3,7)),'n_carro':ex('reta',.78,.85,-11,-1,(-2,-6),(-2,6)),'g_ora':ex('reta',f=1,be=(-2,-6),bd=(-2,6),r=5),'g_olha':ex('reta',1,.95,9,0,(-5,-8),(-5,8)),'an_olha':ex('reta',.8,.95,8,7,(0,-3),(0,3),r=4),'an_firme':ex('reta',.8,.95,0,8,(1,2),(1,-2))})
CC=(-230,-240,460,520); CB=(-440,60,880,700)
def R(P,e,**k):
    def f():
        global EX,BIG; EX=dict(EXPR[e],**k); BIG=P is AM['nilo']; rosto_a(P); BIG=0
    return f
def var(e,falas=1):
    for v in('cmab' if falas else 'cb'):
        k={}
        if v in 'ma': k['b']='fala'
        if v=='m': k['meia']=1
        if v=='b': k['f']=1
        yield v,k
def braco(P,q,l,E_,W,tipo,giro,fl,w=92,om=None):
    s=1 if l=='d' else -1; S0=om or (4+s*158,310); c,es,cl=P['r'],P['r2'],P['rc']; tubo(f'M{S0[0]},{S0[1]}Q{(S0[0]+E_[0])/2+s*22:.0f},{(S0[1]+E_[1])/2:.0f} {E_[0]},{E_[1]}',w+6,c,-13 if s>0 else 13,5,es,cl)
    t=ang(E_,W); r=math.radians(t); ux,uy=math.sin(r),-math.cos(r); Q=(W[0]-ux*32,W[1]-uy*32); a(f'<circle cx="{S0[0]-s*26}" cy="{S0[1]+6}" r="44" fill="{c}" filter="url(#s8)"/>'); mao(round(W[0]-ux*6,1),round(W[1]-uy*6,1),t+giro,tipo,q,fl,1.08); tubo(f'M{E_[0]},{E_[1]}L{Q[0]:.0f},{Q[1]:.0f}',w-8,c,-12 if s>0 else 12,5,es,cl); _dobra(E_,l)
    G(f'transform="translate({Q[0]:.1f} {Q[1]:.1f}) rotate({t:.1f})"'); vol('M-46,-26C-46,-40 46,-40 46,-26L44,4C20,12 -20,12 -44,4Z',es,[('M-36,-30V0',cl,.6,'s3',6)],4); E()
KA=AM['caio']; NI=AM['nilo']
def corpo_k(br=1):
    P=dict(KA); 
    if not br: P=KA
    corpo_a(P)
    v='M-54,192C-60,300 -44,520 -40,700H52C54,520 70,300 64,192C44,236 -34,236 -54,192Z'; F(v,'#e6e2da'); U[0]+=1; clip(f'kv{U[0]}',v); G(f'clip-path="url(#kv{U[0]})"'); soft('M-60,200C-54,330 -46,540 -44,700','#5a5a80',.7,'s8',26); soft('M70,200C64,330 56,540 54,700','#5a5a80',.7,'s8',22); dobras(['M-10,300C0,400 -8,500 4,600'],'#8a86a8','#fff'); E()
    for s in(-1,1):
        X=lambda q:4+s*q; vol(f'M{X(50)},186C{X(84)},196 {X(100)},212 {X(110)},232C{X(100)},290 {X(80)},330 {X(62)},352C{X(60)},300 {X(58)},240 {X(50)},186Z','#50658a',[(f'M{X(60)},200C{X(66)},260 {X(66)},300 {X(66)},340','#141c3a',.6,'s5',10)],4.5); L(f'M{X(60)},350C{X(52)},460 {X(48)},580 {X(46)},700','#1a1430',5); L(f'M{X(70)},356C{X(62)},460 {X(58)},580 {X(56)},700','#b8c4de',3,.8)
    L('M-36,206C-20,250 26,250 44,206','#1a1a26',3.4); L('M4,240V282M-9,254H17','#2a1424',9); L('M4,240V282M-9,254H17','#c8c4d0',5)
salva('k_corpo',corpo_k,*CB)
for e in('k_medo','k_vazio','k_sorri','k_le','k_trava','k_ora','k_firme'): [salva(f'{e}_{v}',R(KA,e,**k),*CC) for v,k in var(e)]
for e in('k_abaixa','k_espelho','k_ri'): [salva(f'{e}_{v}',R(KA,e,**k),*CC) for v,k in var(e,0)]
salva('k_volante',lambda:(braco(KA,'caio','e',(-262,520),(-150,600),'punho',0,1),braco(KA,'caio','d',(270,520),(158,600),'punho',0,-1)),*CB)
def papel():
    braco(KA,'caio','e',(-226,540),(-96,560),'punho',-26,1); braco(KA,'caio','d',(234,540),(104,560),'punho',26,-1)
def folha():
    G('transform="translate(4 500) rotate(-3)"'); vol('M-84,-92H84V60H-84Z','#fbf6e8',[('M20,-100H100V80H40Z','#b8a8c8',.4,'s8')],4.5); [L(f'M-60,{-62+k*24}H{u}','#8a86a8',4,.7) for k,u in enumerate((54,40,58,20))]; E()
salva('k_papel',lambda:(folha(),papel()),*CB)
def celk():
    G('transform="translate(-40 470) rotate(-8)"'); vol('M-40,-86H40Q50,-86 50,-76V76Q50,86 40,86H-40Q-50,86 -50,76V-76Q-50,-86 -40,-86Z','#1b1a2c',[('M-44,-70V70','#9fe4ff',.8,'s3',6)],4.5); E(); braco(KA,'caio','e',(-236,560),(-46,532),'punho',-30,1)
salva('k_cel',celk,*CB)
# maos soltas: envelope na caixa, porta do confessionario, campainha
def mbr(tipo,giro=0):
    def f(): t='M-20,40L-60,420'; mao(0,0,-6+giro,tipo,'caio',1,2.1); tubo('M-6,60C-20,180 -40,300 -60,460',190,KA['r'],-26,8,KA['r2'],KA['rc']); vol('M-104,40C-100,10 96,14 100,44L94,96C40,112 -50,108 -104,92Z',KA['r2'],[('M-80,34V92',KA['rc'],.6,'s5',10)],5)
    return f
salva('m_aberta',mbr('aberta'),-260,-280,520,800,1.6); salva('m_aponta',mbr('aponta'),-260,-280,520,800,1.6); salva('m_solta',mbr('solta'),-260,-280,520,800,1.6)
# Caio de costas
def costas(R_,R2,RC,y1=660):
    b=f'M-62,186C-124,204 -178,226 -196,306C-206,420 -214,540 -204,{y1}C-150,{y1+26} 160,{y1+26} 212,{y1}C222,540 214,420 204,306C186,226 130,204 70,186C40,200 -32,200 -62,186Z'
    F(b,R_); U[0]+=1; c_=f'co{U[0]}'; clip(c_,b); G(f'clip-path="url(#{c_})"'); soft('M-180,240C-150,330 -170,480 -190,700',R2,.6,'s16',50); soft('M190,240C160,330 180,480 200,700',R2,.6,'s16',50); soft('M4,240V600',R2,.35,'s8',12); L('M-170,300C-80,330 90,330 180,300',R2,4,.7); dobras(['M-112,340C-90,400 -100,490 -130,580','M120,340C98,400 108,490 138,580','M-50,420C-30,470 -34,540 -56,600','M60,430C40,480 44,550 66,600'],R2,RC); E(); L(b,'#2a1424',5)
def co_k(): costas(KA['r'],KA['r2'],KA['rc']); vol('M-74,170C-40,190 48,190 82,170L98,216C50,240 -42,240 -90,216Z','#50658a',[('M-70,228C-20,242 40,242 84,226',KA['r2'],.7,'s5',12)],4.5)
def ck(sk,sd,sl,D,H,longo=0):
    G('transform="translate(4 172) scale(.8) translate(-4 -172)"'); vol('M-46,70V196C-20,212 28,212 54,196V70Z',sk,[('M-60,60H70V130C40,150 -30,150 -60,130Z',sd,.9,'s8')],3.4,'#3a1822'); r=random.Random(9)
    for sx in(-1,1): G(f'transform="translate(4 0) scale({sx} 1)"'); vol('M84,8C104,-8 120,8 116,36C112,58 100,72 84,68Z',sk,[('M80,10H94V80H80Z',sd,.7,'s5')],3.2); E()
    F(f'M-106,10C-140,-50 -134,-140 -84,-178C-34,-206 44,-206 94,-178C144,-140 148,-50 114,10C100,66 54,{190 if longo else 100} 4,{196 if longo else 102}C-46,{190 if longo else 100} -92,66 -106,10Z',D[0])
    for y in((130,90,52,20,-14,-50,-88,-124,-152) if longo else (52,20,-14,-50,-88,-124,-152)):
        w=116*max(.12,1-((min(y,60)+46)/(140 if y<-46 else 170))**2)**.5
        for k in range(15): x=4-w+2*w*k/14; dx=(x-4)*.12+r.uniform(-6,6); mecha([(x-13,y-26),(x-13+dx*.4,y+6),(x+dx,y+44)],[(x+13,y-26),(x+13+dx*.5,y+4),(x+dx+2,y+44)],r.choice(D),'#08060c',H,6,2,(.15,.6),.5)
    E()
salva('co_k',co_k,-300,-60,620,760); salva('ck_k',lambda:ck(KA['sk'],KA['sd'],KA['sl'],KA['ch'],KA['cl']),-190,-170,390,500)
for q,c,(s1,s2),l in(('1',('#8a5fd0','#2e1a5a','#d0b8ff'),('#f0bd98','#a9605a'),1),('2',('#5d7a5a','#20362c','#a8c89a'),('#c98d66','#7c4236'),0),('3',('#a8524a','#3a1424','#ffb09a'),('#8a5638','#4a2420'),0)):
    h=(['#4a1c12','#5e2618'],['#b05a34','#c97848']) if l else (['#15121a','#1f1a24'],['#4a4258','#5e5470'])
    salva('cp_'+q,lambda c=c,s1=s1,s2=s2,h=h,l=l:(costas(*c),ck(s1,s2,s1,*h,l)),-300,-190,620,890,1.1)
# Seu Nilo
def corpo_n():
    corpo_a(NI); v='M-50,192C-40,280 -14,360 4,400C24,360 52,280 60,192C44,236 -34,236 -50,192Z'; F(v,'#dfe6ee'); L(v,'#2a1424',4); L('M4,236V396','#8a90a8',3)
    for k in range(3): C(4,300+k*44,5,'#aab2c4',1.5)
    L('M4,400V700','#35201c',6); [C(24,440+k*74,9,'#3a2418',3) for k in range(4)]
    for k in range(-190,200,16): L(f'M{4+k},{300 if abs(k)>120 else 440}V700','#5a4030',2,.35)
def beng(): L('M196,560V1000','#2a1424',30); L('M196,560V1000','#8a5a30',20); L('M192,580V1000','#d8a468',5,.8); tubo('M196,570C196,520 250,520 256,560',22,'#8a5a30',0,3,'#3a2014','#d8a468'); braco(NI,'nilo','d',(246,480),(206,556),'punho',150,-1)
salva('n_corpo',lambda:(corpo_n(),braco(NI,'nilo','e',(-212,500),(-206,660),'solta',0,1),beng()),-440,60,880,800)
for e in('n_olha','n_carro'): [salva(f'{e}_{v}',R(NI,e,**k),*CC) for v,k in var(e)]
# turma
def amg(q,e): return lambda:(corpo_a(AM[q]),R(AM[q],e)())
for q,e in(('davi','d_ri'),('bia','a_sorri'),('leo','a_feliz'),('nina','a_sorri')):
    for n,x in(('ri',e),('ora','g_ora')): salva(f'g_{q}_{n}',amg(q,x),-300,-290,600,900,1.3)
# anjo
def an(e,**k):
    def f():
        global EX; anjo(e,**k)
    return f
salva('an_busto',an('an_olha',asas=0,espada=False),-330,-240,668,900,1.5); salva('an_asas',lambda:(asa(-1,1.0),asa(1,1.0)),-1060,-460,2128,1900,.9); salva('an_corpo',an('an_firme',asas=0),-1060,-460,2128,1900+120,.9)
json.dump(itens,open(OUT+'itens.json','w')); print(len(itens))
