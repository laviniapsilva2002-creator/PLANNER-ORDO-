# Elenco: Carlo e Chiara com expressoes e poses. Rosto, cabelo e cores saem de personagens.py sem alteracao.
c_=open('cena_quarto.py').read(); ini=c_[:c_.index("parede_q()\n")]; i_=ini.index("exec(p);")
ini=ini[:i_]+r'''
def boca_troca(marca,n,nova):
    global p
    L_=p.split("\n"); k=[q for q,x in enumerate(L_) if marca in x]; assert len(k)==1; k=k[0]
    corpo='; '.join(x.strip() for x in L_[k:k+n]); L_[k:k+n]=["    if EX['b']!='sorriso': "+nova,"    else: "+corpo]; p="\n".join(L_)
boca_troca("F('M-24,92C-8,86 4,84",3,"boca(16,97,1,1)")
boca_troca("F('M-56,80C-34,82",2,"boca(-6,92,1.06,-1)")
t("L('M-66,72C-64,76 -60,79 -56,80M44,81C50,79 53,76 54,72','#6d2c30',3); E()","EX['b']!='sorriso' or L('M-66,72C-64,76 -60,79 -56,80M44,81C50,79 53,76 54,72','#6d2c30',3); E()")
t("G('transform=\"translate(300 935) scale(1.12)\"')","G(TF)"); t("G('transform=\"translate(778 985) scale(1.06)\"')","G(TF)",2)
t("    tubo('M-168,322C-214,400 -226,480 -205,600',98,'#a3222f',-20,6,'#3a0a22','#8fa6ff')","    tras('carlo')")
k_=p.index("    for d_ in('M172,286C226"); m_=p.rindex("\n",0,p.index("    tubo('M150,276C206"))+1
bl_=p[m_:p.index("    G('transform=\"translate(4 200) scale(0.84 1)",k_)]; p=p.replace(bl_,"    if PO!='cruza': tras('chiara')\n    else:\n"+''.join("    "+x+"\n" for x in bl_.rstrip("\n").split("\n") if x.strip()))
t("b='M-62,190C-130,210 -196,234 -216,316L-226,660H232L220,316C198,234 132,210 68,190C40,240 -34,240 -62,190Z'","b='M-62,190C-124,208 -178,226 -194,306C-190,420 -176,520 -174,664C-60,680 60,680 180,664C182,520 194,420 198,306C182,226 126,208 68,190C40,240 -34,240 -62,190Z'")
t("(100,140,164,172,176,178,186,112,96,92,84)","(100,138,158,160,150,146,154,112,96,92,84)")
t("L-140,660H150L138,300","L-132,656C-50,668 60,668 140,656L138,300")
t("    # cabeca\n","    # cabeca\n    G(f'transform=\"rotate({EX[\"r\"]} 4 172)\"')\n")
k_=p.index("def carlo_braco"); z_=p.rindex("    E()\n",0,k_); p=p[:z_]+"    E(); E()\n"+p[z_+8:]
t("    # cabelo de tras\n","    # cabelo de tras\n    G(f'transform=\"rotate({EX[\"r\"]} 2 172)\"')\n"); t("    # mangas\n","    E()\n    # mangas\n")
t("    G('transform=\"rotate(-3 0 130)\"')","    G(f'transform=\"rotate({EX[\"r\"]-3} 0 130)\"')")
'''+ini[i_:]
exec(ini)
# --- expressoes: b boca, u palpebra de cima, l de baixo, dx/dy olhar, br sobrancelhas (dy,rot) esq/dir, r cabeca
def ex(b='sorriso',u=1,l=1,dx=0,dy=0,be=(0,0),bd=(0,0),r=0,f=0,ir=1): return dict(b=b,u=u,l=l,dx=dx,dy=dy,be=be,bd=bd,r=r,f=f,ir=ir)
EXPR={'neutro':ex(),
 'rindo':ex('gargalhada',f=1,be=(-9,-5),bd=(-9,5),r=-6),
 'surpreso':ex('o',1.5,1.45,0,0,(-21,-6),(-21,6),ir=.84),
 'desconfiado':ex('torta',.62,.35,9,1,(6,8),(-15,8),r=5),
 'pensativo':ex('pensa',.95,.8,10,-7,(-5,-9),(-12,4),r=5),
 'indignado':ex('brava',1.12,.75,5,0,(7,17),(7,-17),r=-3),
 'explicando':ex('fala',1.08,1,5,0,(-9,-5),(-6,4),r=4),
 'provocando':ex('canto',.66,.55,-9,0,(-15,-9),(3,-5),r=-7),
 'triste':ex('reta',.8,.9,0,5,(-2,-15),(-2,15),r=5),
 'falando':ex('fala')}
EX=EXPR['neutro']; PO='cruza'; TF=''
_n=[0]
def olho(x,y,cor,claro,s=1,look=4,cil=0):
    chi=cil>0; esp=chi and x==0; dx=EX['dx']*(-1 if esp else 1); u,l=EX['u'],EX['l']
    G(f'transform="translate({x} {y}) scale({s})"')
    if EX['f']:
        soft('M-34,-8C-20,-22 20,-22 34,-6C20,6 -20,6 -34,-8Z',SD,.4,'s3'); F('M-31,8C-18,-15 16,-16 31,5C14,-6 -14,-5 -31,8Z','#1d0c12'); L('M-31,8C-18,-15 16,-16 31,5','#1d0c12',3.6); L('M-20,14C-8,18 10,18 22,12',SD,2.4,.6)
        if chi: L('M27,0l9,-5M30,5l10,-1','#1d0c12',2.4)
        E(); return
    soft(f'M-40,-14C-22,{-34*u:.0f} 22,{-34*u:.0f} 40,-10C24,2 -24,2 -40,-14Z',SD,.55,'s5')
    U[0]+=1; i=f'o{U[0]}'; up=f'C-20,{5-17*u:.1f} 6,{1-20*u:.1f} 30,1'; d=f'M-30,5{up}C20,{1+12*l:.1f} -14,{5+12*l:.1f} -30,5Z'; F(d,'#fbf4ec'); clip(i,d); G(f'clip-path="url(#{i})"')
    X=look+dx; Y=-1+EX['dy']; q=EX['ir']; C(X,Y,14.5*q,cor); soft(f'M{X-11},{Y+4}C{X-5},{Y+15} {X+6},{Y+15} {X+11},{Y+4}Z',claro,.95,'s3')
    for k in range(20): g=k*math.pi/10; L(f'M{X+7*q*math.cos(g):.1f},{Y+7*q*math.sin(g):.1f}L{X+13*q*math.cos(g):.1f},{Y+13*q*math.sin(g):.1f}',claro,1.1,.5)
    a(f'<circle cx="{X}" cy="{Y}" r="{14*q}" fill="none" stroke="#1b0d10" stroke-width="2.6"/>'); C(X,Y,6.8*q,'#0d0608'); C(X+5,Y-6,4.2,'#fff'); C(X-5,Y+6,2.1,'#ffe3b4'); soft(f'M-34,-34H34V{-5-9*(u-1):.0f}C10,{-13*u:.0f} -14,{-10*u:.0f} -34,2Z','#3a1b2c',.55,'s3'); E()
    L(f'M-30,5{up}','#1d0c12',5); L(f'M-26,{5+2*l:.1f}C-14,{5+11*l:.1f} 16,{4+11*l:.1f} 29,3','#7a4038',2,.75); L(f'M-28,{5-12*u:.0f}C-16,{5-28*u:.0f} 10,{1-29*u:.0f} 31,{1-12*u:.0f}',SD,2.6,.75)
    if l<.6: L('M-22,19C-8,24 12,23 25,16',SD,2.4,.55)
    for k in range(cil): q=.45+k*.55/max(1,cil-1); px,py=bz([(-30,5),(-20,5-17*u),(6,1-20*u),(30,1)],q); L(f'M{px:.1f},{py:.1f}q{2+3*q:.1f},-1 {4+5*q:.1f},{-6+2*q:.1f}','#1d0c12',2)
    E()
_sobr=sobr
def sobr(A,B,n=60):
    dy,ro=EX['be'] if _n[0]%2==0 else EX['bd']; _n[0]+=1; mx=(A[0][0]+A[3][0])/2; my=A[1][1]
    G(f'transform="translate(0 {dy}) rotate({ro} {mx} {my})"'); _sobr(A,B,n); E()
def boca(x,y,s,lado):
    b=EX['b']; lb,li='#b5584f','#cf7564'
    G(f'transform="translate({x} {y}) scale({s*lado} {s})"')
    def aberta(d,dentes,ling,baixo=None):
        F(d,'#4e141f'); recorte(d); 
        if dentes: F(dentes,'#fdf6ec'); 
        if baixo: F(baixo,'#f4e8de')
        if ling: a(f'<ellipse cx="{ling[0]}" cy="{ling[1]}" rx="{ling[2]}" ry="{ling[3]}" fill="#dc6470"/>')
        E(); L(d,lb,6.5); L(d,'#5a2028',1.6,.75)
    if b=='fala': aberta('M-34,-9C-18,-17 -8,-14 0,-12C8,-14 18,-17 34,-10C32,12 18,25 0,25S-32,12 -34,-9Z','M-40,-20H40V-3C20,2 -20,2 -40,-3Z',(2,25,17,11))
    elif b=='gargalhada': aberta('M-45,-15C-26,-20 -10,-16 0,-15C10,-16 26,-20 45,-16C44,14 24,36 0,36S-44,14 -45,-15Z','M-50,-24H50V-5C24,4 -24,4 -50,-5Z',(2,36,25,17)); L('M-52,-20C-50,-14 -48,-12 -44,-12M44,-13C48,-13 51,-16 52,-21','#6d2c30',3)
    elif b=='o': aberta('M-15,2C-16,-17 16,-17 15,2C16,24 -16,24 -15,2Z','M-20,-20H20V-7H-20Z',(0,24,11,8))
    elif b=='brava': aberta('M-33,8C-24,-10 -10,-15 0,-13C10,-15 24,-11 34,5C36,14 30,19 20,17C8,13 -8,13 -20,18C-30,21 -36,16 -33,8Z','M-40,-20H40V1C20,-5 -20,-5 -40,3Z',None,'M-34,24V13C-14,7 14,7 34,11V24Z'); L('M-42,14C-40,17 -39,19 -40,23M42,10C41,14 41,16 42,20','#6d2c30',3)
    else:
        G({'reta':'','torta':'transform="rotate(-6)"','pensa':'transform="translate(7 0) rotate(5) scale(.8 1)"','canto':''}[b])
        if b=='canto': F('M-30,0C-14,-9 -6,-7 0,-6C8,-8 24,-10 38,-17C30,-2 14,2 0,2C-12,3 -22,2 -30,0Z',lb); F('M-29,1C-12,5 16,4 36,-14C32,8 16,16 2,16C-12,16 -22,10 -29,1Z',li); L('M-32,0C-14,4 18,3 38,-17M35,-22C40,-20 43,-17 43,-12','#6d2c30',3.2); soft('M50,-30C54,-22 53,-14 48,-6','#8f4a48',.45,'s3',5)
        elif b=='torta': F('M-26,-1C-14,-8 -6,-6 0,-5C6,-7 14,-8 28,-3C14,1 -12,2 -26,-1Z',lb); F('M-25,0C-10,3 14,3 27,-2C16,12 -14,13 -25,0Z',li); L('M-30,2C-14,-1 12,3 31,-5','#6d2c30',3.2)
        else: F('M-26,-1C-14,-9 -6,-6 0,-5C6,-6 14,-9 26,-1C14,1 -14,1 -26,-1Z',lb); F('M-25,0C-12,2 12,2 25,0C16,13 -16,13 -25,0Z',li); L('M-29,2C-14,-1 14,-1 29,2','#6d2c30',3)
        E()
    if b not in('gargalhada','brava'): soft('M-14,24C-4,28 6,28 16,24','#8f4a48',.3,'s3',4)
    E()
# --- maos e bracos
TOM={'carlo':('#efbb93','#a9605a','#ffe3c0','#fbdcc6'),'chiara':('#e2a37a','#96504a','#ffd6a8','#f6c9ac')}
def mao(x,y,rot,tipo,quem,fl=1,s=1):
    sk,sd,sl,un=TOM[quem]; w=19 if quem=='carlo' else 16; s*=1 if quem=='carlo' else .92
    dedo=lambda d,w_=w: tubo(d,w_,sk,3,3,sd,sl)
    def unha(ux,uy,ur,k=1): a(f'<ellipse cx="{ux}" cy="{uy}" rx="{4.6*k}" ry="{6.4*k}" transform="rotate({ur} {ux} {uy})" fill="{un}" opacity=".95"/>')
    G(f'transform="translate({x} {y}) rotate({rot}) scale({fl*s} {s})"')
    palma='M-22,8C-25,-10 -32,-30 -29,-50C-20,-62 20,-62 30,-48C33,-30 25,-10 22,8Z'
    def base(cont='M-22,8C-25,-10 -32,-30 -29,-50M30,-48C33,-30 25,-10 22,8'):
        F(palma,sk); U[0]+=1; clip(f'mp{U[0]}',palma); G(f'clip-path="url(#mp{U[0]})"'); soft('M10,-70H50V20H12Z',sd,.45,'s8'); soft('M-24,-44C-20,-20 -18,-10 -16,6',sl,.8,'s5',9); E(); L(cont,'#4a2026',3.4)
    if tipo in('aberta','oferta'):
        ab=1 if tipo=='aberta' else .45
        for bx,by,tx,ty in((-20,-44,-22-15*ab,-96),(-6,-50,-7-5*ab,-112),(9,-50,9+7*ab,-108),(23,-44,23+15*ab,-90)): dedo(f'M{bx},{by}L{tx:.0f},{ty}')
        dedo(f'M-20,-14C-34,-22 -46,-34 {-50-8*ab:.0f},-50',w+1); base('M30,-48C33,-30 25,-10 22,8M-22,8C-23,0 -24,-4 -25,-8'); L('M-18,-30C-8,-38 10,-38 22,-32M-16,-18C-4,-26 6,-16 4,0',sd,2.2,.6)
    elif tipo=='aponta':
        dedo('M-16,-44C-17,-70 -16,-96 -15,-116',w+1); base('M-22,8C-25,-10 -30,-30 -27,-46M30,-48C33,-30 25,-10 22,8')
        for q,bx in enumerate((4,18,31)): dedo(f'M{bx-2},{-34+q*2}L{bx},{-56+q*4}',w-3)
        dedo('M-18,-14C-10,-26 4,-28 16,-22',w); unha(14,-23,75); unha(-15,-119,0); L('M-21,-84h11M-21,-62h10',sd,2,.6)
    elif tipo=='punho':
        base('M-22,8C-25,-10 -32,-30 -28,-46M30,-46C33,-30 25,-10 22,8')
        for q,bx in enumerate((-22,-7,9,24)): dedo(f'M{bx},{-30+abs(q-1.5)*1.5}L{bx},-56',w-2)
        dedo('M-24,-12C-14,-22 2,-22 14,-18',w); unha(12,-18,80)
    elif tipo=='queixo':
        base('M-22,8C-25,-10 -32,-30 -28,-46M30,-46C33,-30 25,-10 22,8')
        for q,bx in enumerate((-4,11,25)): dedo(f'M{bx},-28L{bx},-52',w-2)
        dedo('M-18,-40C-30,-56 -40,-72 -46,-86',w); dedo('M-20,-16C-34,-26 -48,-36 -56,-44',w)
    elif tipo=='solta':
        for bx,tx,ty in((-18,-16,-92),(-5,-3,-102),(9,9,-98),(21,18,-84)): dedo(f'M{bx},-44C{bx-3},-62 {tx+3},-78 {tx},{ty}',w-1)
        base(); dedo('M-20,-14C-30,-28 -30,-46 -26,-60',w)
    E()
def ang(p,q): return math.degrees(math.atan2(q[0]-p[0],-(q[1]-p[1])))
# pose: lado -> (cotovelo, punho, mao, giro extra, espelha, antebraco na frente?)
POSES={'solto':{'e':((-206,500),(-196,660),'solta',0,1,0),'d':((210,500),(200,660),'solta',0,-1,0)},
 'explica':{'e':((-216,500),(-96,446),'oferta',-30,1,1),'d':((236,488),(286,322),'aberta',0,-1,0)},
 'aponta':{'e':((-206,500),(-196,660),'solta',0,1,0),'d':((246,500),(240,336),'aponta',0,-1,0)},
 'pensa':{'e':((-214,486),(76,520),'solta',10,-1,1),'d':((206,496),(74,222),'queixo',14,1,1)},
 'abre':{'e':((-240,470),(-322,318),'aberta',-14,1,0),'d':((244,470),(326,318),'aberta',14,-1,0)},
 'susto':{'e':((-236,486),(-196,306),'aberta',-14,1,1),'d':((240,486),(200,306),'aberta',14,-1,1)},
 'cintura':{'e':((-316,436),(-178,560),'punho',0,1,1),'d':((320,436),(182,560),'punho',0,-1,1)},
 'ri':{'e':((-214,480),(20,470),'solta',0,1,1),'d':((236,490),(228,320),'punho',0,-1,0)},
 'provoca':{'e':((-240,480),(-256,318),'aponta',-26,1,0),'d':((320,436),(182,560),'punho',0,-1,1)},
 'coracao':{'e':((-214,480),(-20,386),'solta',-6,1,1),'d':((210,500),(200,660),'solta',0,-1,0)}}
def _cor(q,l):
    if q=='carlo': return ('#b02733','#4a0c22','#ff9a80') if l=='d' else ('#c22f39','#4a0c22','#ffb094')
    return ('#d08c24','#6b3410','#ffd070') if l=='d' else ('#eab036','#6b3410','#ffe9a4')
def _seg(q,l,p0,p1,w0,curva,fim=True):
    cor,es,cl=_cor(q,l); w=w0; mx=(p0[0]+p1[0])/2+curva; my=(p0[1]+p1[1])/2; d=f'M{p0[0]},{p0[1]}Q{mx:.0f},{my:.0f} {p1[0]},{p1[1]}'; tubo(d,w,cor,-13 if l=='d' else 13,5,es,cl)
    if q=='chiara':
        n=math.hypot(p1[0]-p0[0],p1[1]-p0[1]); nx,ny=-(p1[1]-p0[1])/n,(p1[0]-p0[0])/n; sg=1 if (nx<0)==(l=='e') else -1
        for k in(20,32): L(f'M{p0[0]+nx*k*sg:.0f},{p0[1]+ny*k*sg:.0f}Q{mx+nx*k*sg:.0f},{my+ny*k*sg:.0f} {p1[0]+nx*k*sg:.0f},{p1[1]+ny*k*sg:.0f}','#fffaf0',5,.95)
def _dobra(E_,l):
    x,y=E_; s=1 if l=='d' else -1
    for k in(0,1): soft(f'M{x-s*30},{y-18+k*22}C{x-s*8},{y-6+k*18} {x+s*8},{y-6+k*18} {x+s*26},{y-14+k*18}','#4a0c22',.42,'s3',6)
HORA='10:08'
def _ante(q,l,E_,W,tipo,giro,fl):
    w=86 if q=='carlo' else 76; t=ang(E_,W); r=math.radians(t); ux,uy=math.sin(r),-math.cos(r); P=(W[0]-ux*34,W[1]-uy*34)
    mao(round(W[0]-ux*6,1),round(W[1]-uy*6,1),t+giro,tipo,q,fl,1.0); _seg(q,l,E_,(round(P[0],1),round(P[1],1)),w,0); _dobra(E_,l)
    G(f'transform="translate({P[0]:.1f} {P[1]:.1f}) rotate({t:.1f})"')
    if q=='carlo': vol('M-46,-30C-46,-46 46,-46 46,-30L44,2C20,10 -20,10 -44,2Z','#22305e',[('M10,-50H60V20H14Z','#0a1030',.6,'s5'),('M-36,-32V0','#8ba6ee',.7,'s3',6)],4)
    else:
        vol('M-40,-30C-40,-44 40,-44 40,-30L39,-4C18,3 -18,3 -39,-4Z','#f4f1ea',[('M10,-50H60V20H14Z','#8a86a8',.5,'s5'),('M-22,-42V2','#4f8fc0',.9,'s1',7),('M0,-44V4','#4f8fc0',.9,'s1',7),('M22,-42V2','#4f8fc0',.9,'s1',7)],3.4)
        if l=='e': [C(round(-22+k*5.6,1),round(-44-6*math.sin(k/8*math.pi)-dd,1),4.4,('#ff3f9e','#ffd02e','#35c8e8','#2fb457','#fff','#7a35d0')[(k+dd)%6],2.2) for dd in(0,11) for k in range(9)]
    if q=='carlo' and l=='d':
        vol('M-27,-62h54v15h-54z','#1d2140',[],3); tipo in('aberta','oferta') or (R(-17,-70,34,30,'#11152e',7,3),R(-13,-65,26,18,'#b8e08a',2,0),T(0,-51,HORA,13,'#22301a','VT323'))
    E()
OMB={'carlo':((-150,306),(154,306)),'chiara':((-124,286),(130,286))}
def _aj(q,P): return P if q=='carlo' else (P[0]*.86,P[1]*.95)
def tras(q):
    for l,o_ in(('e',0),('d',1)):
        E_,W,tp,gi,fl,fr=POSES[PO][l]; E_,W=_aj(q,E_),_aj(q,W); _seg(q,l,OMB[q][o_],E_,98 if q=='carlo' else 86,(-14,14)[o_])
        if not fr: _ante(q,l,E_,W,tp,gi,fl)
def frente(q):
    if PO=='cruza': return
    for l in('e','d'):
        E_,W,tp,gi,fl,fr=POSES[PO][l]
        if fr: _ante(q,l,_aj(q,E_),_aj(q,W),tp,gi,fl)
def figura(q,expr,pose,x,y,s,semente=11):
    global EX,PO,TF
    EX=EXPR[expr]; PO=pose; TF=f'transform="translate({x} {y}) scale({s})"'; rnd.seed(semente); _n[0]=0
    if q=='carlo': carlo()
    else:
        chiara()
        if pose=='cruza': chiara_bracos()
    G(TF); frente(q); E()

def pernas(q,x,y,s):
    """corpo inteiro: calca e tenis; a cintura fica em y=640 do corpo"""
    G(f'transform="translate({x} {y}) scale({s})"')
    if q=='carlo': cor,es,cl='#2f4a86','#101d48','#7f9fe0'
    else: cor,es,cl='#1f7a7a','#0a3440','#7fe0d4'
    a('<ellipse cx="2" cy="1530" rx="250" ry="26" fill="#2a1030" opacity=".35" filter="url(#s8)"/>')
    for sg in(-1,1):
        X=lambda v:2+sg*v
        # tenis
        d=f'M{X(28)},1440C{X(24)},1480 {X(26)},1500 {X(26)},1522H{X(176)}C{X(184)},1500 {X(168)},1478 {X(140)},1468L{X(118)},1440Z'
        vol(d,'#fbf8f2',[(f'M{X(20)},1500H{X(190)}V1530H{X(20)}Z','#8a86a8',.6,'s5')],4); L(f'M{X(26)},1508H{X(178)}',('#c9303c' if q=='carlo' else '#ff6ab0'),7); L(f'M{X(60)},1462L{X(100)},1470M{X(58)},1478L{X(108)},1486',"#8a86a8",4)
        if q=='carlo': F(f'M{X(120)},1474L{X(146)},1482L{X(140)},1500L{X(112)},1500Z','#c9303c')
        w=(140,132,128,26,4) if q=='carlo' else (118,140,164,16,3)
        d=f'M{X(w[4]-6)},640H{X(w[0])}C{X(w[0]+10)},900 {X(w[1])},1180 {X(w[2])},1462C{X(w[2]-40)},1474 {X(w[3]+30)},1474 {X(w[3])},1462C{X(w[3]-2)},1200 {X(12)},980 {X(w[4])},800Z'
        vol(d,cor,[(f'M{X(w[3]-20)},640H{X(46)}C{X(50)},1000 {X(60)},1300 {X(54)},1480H{X(w[3]-24)}Z',es,.6,'s16'),(f'M{X(w[0]-22)},700C{X(w[0]-18)},900 {X(w[1]-20)},1200 {X(w[2]-22)},1440',cl,.5,'s8',14)],4.5)
        dobras([f'M{X(40)},1080C{X(70)},1096 {X(96)},1092 {X(118)},1076',f'M{X(38)},1390C{X(70)},1410 {X(100)},1406 {X(124)},1392',f'M{X(20)},800C{X(50)},812 {X(80)},806 {X(106)},790'],es,cl)
        F(d,'#000',.14,'filter="url(#tec)"')
    L('M2,664V800',es,4); E()
