# pecas desenhadas da turma do perfil de humor (rodar dentro de canal-catolico): cabecas SEM olhos/boca (o rosto e animado em humor/bonecos.js) e maos
import json,os
exec(open('elenco.py').read()); exec(open('jesus.py').read()); exec(open('amigos.py').read()); exec(open('anjo.py').read()); OUT='edicao/build/humor/'; os.makedirs(OUT,exist_ok=True)
base=o[:]; itens=[]
def olho(*q,**k): pass
def sobr(*q,**k): pass
def boca(*q,**k): pass
def salva(n,f,x0,y0,w,h,e=1.8):
    i0=len(o); rnd.seed(7); a(f'<g transform="scale({e}) translate({-x0} {-y0})">'); f(); E(); b=o[i0:]; del o[i0:]; open(OUT+n+'.svg','w').write('\n'.join(base+b+['</svg>'])); itens.append([n,w*e,h*e])
TOM['ela']=('#cf9068','#83443a','#f6c89c','#ff5a7a'); TOM['moca']=('#f0bd98','#a9605a','#ffe3c0','#58c8b0'); TOM['lad']=('#34323f','#12101c','#7c7890','#34323f')
TOM['ren']=('#e2a878','#9a5a3c','#ffd8ac','#f6cfa4'); TOM['por']=('#8a5636','#4e2a1c','#b98058','#b08060'); TOM['jor']=('#c2c8da','#5c6480','#f4f8ff','#c2c8da')
TOM['mar']=('#eab488','#a0603c','#ffe0b8','#f8d0a0'); TOM['esp']=('#c98a60','#7a4030','#f0bc90','#ff4a7a')
AM['ela']=dict(sk='#cf9068',sd='#83443a',sl='#f6c89c',g=('#b67854','#d2946c','#bd7f5a'),h='cachos',ch=['#4a2418','#5c2e1e'],cl=['#b06a3e','#d08a54'],r='#ffc23a',r2='#a8501e',rc='#fff0a8')
AM['moca']=dict(sk='#f0bd98',sd='#a9605a',sl='#ffe3c0',g=('#dba07a','#f3c39b','#e3a883'),h='franja',ch=['#17131f','#211b2c'],cl=['#4a4468','#645c88'],r='#38b0a0',r2='#0e4a58',rc='#b0f8e0')
def cacho(x,y,s,D,H):
    r=rnd; C(x,y,s,r.choice(D)); soft(f'M{x-s*.7:.0f},{y+s*.5:.0f}Q{x:.0f},{y+s*1.05:.0f} {x+s*.8:.0f},{y+s*.3:.0f}','#1a0808',.7,'s5',s*.45)
    for q,w in((.92,3.4),(.62,2.6),(.34,2.4)):
        k=r.uniform(0,6.28); pts=[(x+s*q*math.cos(k+t*.45),y+s*q*math.sin(k+t*.45)) for t in range(10)]; L('M'+'L'.join(f'{u:.1f},{v:.1f}' for u,v in pts),'#200c0a' if q>.9 else r.choice(H+D),w,.85)
    L(f'M{x-s*.55:.0f},{y-s*.35:.0f}Q{x-s*.1:.0f},{y-s*.85:.0f} {x+s*.45:.0f},{y-s*.5:.0f}',H[1],3,.75)
def cab_cachos(D,H,atras=0):
    if atras:
        F('M-150,60C-190,-60 -150,-200 4,-214C160,-200 200,-60 158,60C130,120 -120,120 -150,60Z',D[0])
        for y in range(-170,110,38):
            for x in range(-150,170,40):
                if (x-4)**2/170**2+(y+50)**2/165**2<1: cacho(x+rnd.uniform(-8,8),y+rnd.uniform(-8,8),rnd.uniform(27,36),D,H)
    else:
        F('M-108,10C-150,-40 -150,-190 4,-200C160,-190 162,-40 116,10C112,-40 100,-74 84,-92C40,-112 -40,-112 -78,-92C-96,-70 -104,-40 -108,10Z',D[0])
        for k in range(15): t=math.pi*(1.12-1.24*k/14); cacho(4+142*math.cos(t),-70-122*math.sin(t),rnd.uniform(33,42),D,H)
        for s in(-1,1):
            for y in(-34,6,48,88): cacho(4+s*(138-abs(y-10)*.12),y,rnd.uniform(28,34),D,H)
        for k in range(11): t=math.pi*(1.02-1.04*k/10); cacho(4+104*math.cos(t),-84-76*math.sin(t),rnd.uniform(28,36),D,H)
        for x,y in((-70,-98),(-34,-112),(4,-118),(42,-112),(76,-98),(-20,-146),(30,-148)): cacho(x,y,rnd.uniform(24,31),D,H)
    G('transform="translate(96 -168) rotate(28)"')   # piranha de cabelo
    for k in range(5): vol(f'M{-40+k*18},-6L{-36+k*18},34L{-26+k*18},-6Z','#ff4f8a',[(f'M{-36+k*18},0V20','#ffc0d8',.8,'s3',3)],3)
    vol('M-52,-16C-52,-40 52,-40 52,-16C52,2 -52,2 -52,-16Z','#ff4f8a',[('M-40,-24H40','#ffd0e0',.9,'s3',7)],4.5); E()
def cab_franja(D,H):
    F('M-108,30C-140,-40 -130,-196 4,-200C140,-196 148,-40 116,30C112,-30 104,-64 92,-84H-86C-100,-60 -106,-20 -108,30Z',D[0])
    for s in(1,-1):
        X=lambda v:4+s*v
        for w,q in((0,0),(22,1)): mecha([(X(60),-186),(X(118+w),-120),(X(118+w),0),(X(112+w),150)],[(X(20),-150),(X(84+w),-96),(X(96+w),0),(X(86+w),158)],D[q],'#0a0612',H,18,3,(.1,.4),.7)
    for k in range(9): x=-86+k*21; mecha([(4+(x-4)*.5,-196),(x-6,-160),(x-8,-110),(x-6,-54)],[(4+(x-4)*.5+16,-196),(x+20,-160),(x+20,-110),(x+18,-52)],D[k%2],'#0a0612',H,9,2,(.3,.6),.6)
CAB={'cachos':cab_cachos,'franja':cab_franja}
src=open('amigos.py').read(); i=src.index('def rosto_a'); j=src.index('def corpo_a'); exec(src[i:j].replace("if h=='anjo': cabelo_anjo(D,H); E()","if h in CAB: CAB[h](D,H); E()"))
def cab(q):
    def f():
        global EX; EX=dict(ex()); P=AM[q]
        if q=='ela': G('transform="translate(4 172) scale(.8) translate(-4 -172)"'); cab_cachos_tras(P); E()
        else: F('M-96,-60C-120,60 -118,160 -128,236C-60,262 70,262 136,236C126,160 128,60 104,-60Z',P['ch'][0]); [L(f'M{x},-20C{x*1.05:.0f},80 {x*1.1:.0f},160 {x*1.12:.0f},240',P['cl'][0],3,.5) for x in range(-100,110,16)]
        rosto_a(P)
        for s in(-1,1):
            if q=='ela': C(4+s*86,104,17,'none',0,'style="stroke:#7a3c10;stroke-width:11"'); C(4+s*86,104,17,'none',0,'style="stroke:#ffd23a;stroke-width:6"')
    return f
def cab_cachos_tras(P):
    for s in(-1,1):
        for y in(60,100): cacho(4+s*126,y,34,P['ch'],P['cl'])
B0=(-230,-250,470,530)
salva('cab_ela',cab('ela'),*B0); salva('cab_moca',cab('moca'),*B0)
def costas(): cab_cachos(AM['ela']['ch'],AM['ela']['cl'],1)
salva('cab_costas',costas,*B0)
for q in('ela','moca','lad','ren','por','jor','mar','esp'):
    for m in('aberta','aponta','punho','solta'): salva(f'mao_{q}_{m}',lambda:mao(0,0,0,m,q),-90,-140,180,170,1.6)
json.dump(itens,open(OUT+'itens.json','w'))
