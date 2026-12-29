# SANTIDADE.COM TV: estudio, logo, cartoes dos quadros, apresentadores de corpo inteiro com microfone -> edicao/build/tv/*.svg
rg_=open('edicao/rig.py').read(); exec(rg_[:rg_.index("POSE={")]); OUT='edicao/build/tv/'; itens=[]
_mao=mao
def mao(x,y,rot,tipo,quem,fl=1,s=1):
    if tipo!='mic': return _mao(x,y,rot,tipo,quem,fl,s)
    cor=('#ff8420','#8a3206') if quem=='carlo' else (PK,'#8a1050')
    G(f'transform="translate({x} {y}) rotate({rot})"'); vol('M-15,30L-19,-112H19L15,30Z',cor[0],[('M4,-120H30V40H4Z',cor[1],.6,'s5'),('M-9,-104V20','#fff',.7,'s3',5)],4); vol('M-25,-112h50v18h-50z','#e8e6f4',[('M4,-120h30v40h-30z','#6a6490',.6,'s3')],3.4)
    vol('M-34,-142C-34,-186 34,-186 34,-142C34,-122 24,-112 0,-112C-24,-112 -34,-122 -34,-142Z','#c9c6dc',[('M6,-190H50V-100H6Z','#4a4470',.65,'s8'),('M-20,-160C-14,-172 -4,-174 4,-172','#fff',.95,'s3',7)],4); [L(f'M{-30+k*12},-168L{-18+k*12},-118','#5a5480',1.8,.5) for k in range(5)]; [L(f'M{18+k*4-k*12},-168L{-6+30-k*12},-118','#5a5480',1.4,.3) for k in range(4)]; E()
    _mao(x,y,rot,'punho',quem,fl,s)
me=lambda s:((s*214,486),(s*96,336),'mic',s*-14,-s,1)
SOL={-1:((-206,500),(-196,660),'solta',0,1,0),1:((210,500),(200,660),'solta',0,-1,0)}; APO={-1:((-262,452),(-292,276),'aponta',-16,1,0),1:((262,452),(292,276),'aponta',16,-1,0)}; ABR={-1:((-240,470),(-322,318),'aberta',-14,1,0),1:((244,470),(326,318),'aberta',14,-1,0)}; CIN={-1:((-316,436),(-178,560),'punho',0,1,1),1:((320,436),(182,560),'punho',0,-1,1)}
for n,D in(('solto',SOL),('aponta',APO),('abre',ABR),('cintura',CIN)): POSES['ce_'+n]={'e':me(-1),'d':D[1]}; POSES['cd_'+n]={'e':D[-1],'d':me(1)}
EXPR.update({'c_sorri':ex(),'c_uau':ex('gargalhada',1.35,1.2,4,-9,(-18,-6),(-18,6)),'c_ri':ex('gargalhada',f=1,be=(-9,-5),bd=(-9,5)),'h_sorri':ex(),'h_uau':ex('gargalhada',1.3,1.2,-4,-9,(-16,-6),(-16,6)),'c_tonto':ex('torta',1.3,.6,-6,4,(-14,-12),(2,-10)),'h_tonto':ex('o',.7,1.2,6,-4,(-2,10),(-14,12))})
for q,pre in(('carlo','ce_'),('chiara','cd_')):
    for n in('solto','aponta','abre','cintura'):
        p_=pre+n; seg=pecas(q,'neutro',p_); salva(f'corpo_{q}_{p_}',caixa(seg[0]+seg[2]+(seg[4] if q=='chiara' else []),*CB[:2]),CB[2]*ESC,CB[3]*ESC); i0=len(o); frente(q); b=[x for x in o[i0:] if x!='<!--CORTE-->']; del o[i0:]; salva(f'frente_{q}_{p_}',caixa(b,*CB[:2]),CB[2]*ESC,CB[3]*ESC)
for n in('c_sorri','c_uau','c_ri','c_tonto','h_sorri','h_uau','h_tonto'):
    q='carlo' if n[0]=='c' else 'chiara'; al=dict(EXPR[n])
    for v in 'cmab':
        EXPR['_t']=dict(al)
        if v in 'ma' and al['b']!='gargalhada': EXPR['_t']['b']='fala'
        if v=='b': EXPR['_t']['f']=1
        seg=pecas(q,'_t','solto' if q=='carlo' else 'cruza',**({'meia':1} if v=='m' else {})); salva(f'cab_{n}_{v}',caixa(seg[1] if q=='carlo' else seg[3],*CC[:2]),CC[2]*ESC,CC[3]*ESC)
s_=open('elenco.py').read(); s_=s_[s_.index('def pernas'):].replace('for sg in(-1,1)','for sg in LADO').replace("    a('<ellipse","    0 and a('<ellipse").replace("    L('M2,664V800',es,4); E()","    E()"); exec(s_)
CP=(-260,600,524,960)
for q in('carlo','chiara'):
    for n,LADO in(('e',(-1,)),('d',(1,))): i0=len(o); pernas(q,0,0,1); b=o[i0:]; del o[i0:]; salva(f'perna_{q}_{n}',caixa(b,*CP[:2]),CP[2]*ESC,CP[3]*ESC)
# --- cenario
CY='#35c8e8'; AZ='#2346d8'
def grad(i,*st,v='x1="0" y1="0" x2="0" y2="1"'): lg(i,*[(p,c,1) for p,c in st],v=v)
def defs():
    grad('cromo',(0,'#ffffff'),(.18,'#cfd4f2'),(.42,'#6b6fa8'),(.5,'#3a3570'),(.56,'#b9a6e0'),(.8,'#ffe0f2'),(1,'#8f86c0')); grad('cromh',(0,'#6b6fa8'),(.2,'#fff'),(.45,'#a7a6d6'),(.6,'#4a4580'),(.8,'#e6dcff'),(1,'#7a74b0'),v='x1="0" y1="0" x2="1" y2="0"')
    grad('tvparede',(0,'#2a1080'),(.45,'#6a22c4'),(.8,'#d42c92'),(1,'#ff5a8a')); grad('tvchao',(0,'#7a1a8a'),(.3,'#b32aa0'),(1,'#3a1090')); grad('tela0',(0,'#1a2a9a'),(1,'#0c1050')); a('<radialGradient id="esfera" cx=".35" cy=".28" r=".8"><stop offset="0" stop-color="#fff"/><stop offset=".25" stop-color="#d8dcf8"/><stop offset=".55" stop-color="#7a74b8"/><stop offset=".72" stop-color="#ff8ac4"/><stop offset="1" stop-color="#3a2a70"/></radialGradient><radialGradient id="lampada"><stop offset="0" stop-color="#fff"/><stop offset=".3" stop-color="#ffe98a" stop-opacity=".9"/><stop offset="1" stop-color="#ffb52e" stop-opacity="0"/></radialGradient>')
    for i,c in(('fp',PK),('fc',CY),('fa',YE),('fo','#ff8420'),('fv','#a05aff')): lg('fx'+i,(0,c,.75),(1,c,0))
def lamp(x,y,r=9,c=YE): C(x,y,r*3.2,'url(#lampada)',0,'opacity=".7"'); C(x,y,r,c); C(x-r*.3,y-r*.3,r*.35,'#fff')
def tubao(x,y,w,h,cor,esc,fn,rot=0):
    'televisor de tubo'
    G(f'transform="translate({x} {y}) rotate({rot})"'); soft(f'M10,18H{w+14}V{h+10}H10Z','#1a0440',.6,'s8'); vol(f'M16,0H{w-16}Q{w},0 {w},16V{h-16}Q{w},{h} {w-16},{h}H16Q0,{h} 0,{h-16}V16Q0,0 16,0Z',cor,[(f'M0,{h*.62}H{w}V{h}H0Z',esc,.6,'s16'),(f'M{w*.8},0H{w}V{h}H{w*.8}Z',esc,.5,'s8'),(f'M14,8H{w-14}','#fff',.85,'s3',5)],5,OU)
    sw=w*.74; sh=h-30; d=f'M30,18Q{14+sw/2},10 {sw-2},18Q{sw+10},{h/2} {sw-2},{h-18}Q{14+sw/2},{h-10} 30,{h-18}Q16,{h/2} 30,18Z'; F(d,'#0c0830'); U[0]+=1; clip(f'tb{U[0]}',d); G(f'clip-path="url(#tb{U[0]})"'); fn(14,12,sw,h-24); [L(f'M10,{yy}H{sw+14}','#000',1.6,.16) for yy in range(14,int(h),6)]; F(f'M20,14C{sw*.4},16 {sw*.5},16 {sw*.62},14C{sw*.4},{h*.3} 30,{h*.4} 20,{h*.66}Z','#fff',.2); E(); L(d,OU,6)
    kx=w-(w-sw)/2+4; [ (C(kx,h*(.2+.2*k),(w-sw)*.17,'url(#esfera)'),C(kx,h*(.2+.2*k),(w-sw)*.17,'none',0,f'style="stroke:{OU};stroke-width:3"'),L(f'M{kx},{h*(.2+.2*k)}v{-(w-sw)*.13}',OU,3)) for k in(0,1)]; [L(f'M{kx-12},{h*.62+k*11}h24',OU,4,.7) for k in range(int(h*.024))]; E()
def barras(x,y,w,h): [rr(x+k*w/6,y,w/6+1,h,c) for k,c in enumerate((YE,CY,'#2fb457',PK,'#ff8420',AZ))]
def chuvisco(x,y,w,h):
    rr(x,y,w,h,'#5a5490')
    for _ in range(int(w*h/60)): rr(round(x+R0.random()*w,1),round(y+R0.random()*h,1),R0.choice((4,8,12)),4,R0.choice(('#fff','#c9c6e8','#1a1240','#8a84c0')))
def ic(fn,c1,c2):
    def f(x,y,w,h): rr(x,y,w,h,c1); G(f'transform="translate({x+w/2} {y+h/2})"'); F(''.join(f'M0,0L{300*math.cos(k*math.pi/6):.0f},{300*math.sin(k*math.pi/6):.0f}L{300*math.cos((k+.5)*math.pi/6):.0f},{300*math.sin((k+.5)*math.pi/6):.0f}Z' for k in range(12)),c2); fn(); E()
    return f
def aureola(x,y,r,s=1): a(f'<ellipse cx="{x}" cy="{y}" rx="{r}" ry="{r*.3}" fill="none" stroke="{OU}" stroke-width="{r*.34}"/><ellipse cx="{x}" cy="{y}" rx="{r}" ry="{r*.3}" fill="none" stroke="{YE}" stroke-width="{r*.2}"/><path d="M{x-r*.9},{y-r*.1}A{r},{r*.3} 0 0 1 {x+r*.1},{y-r*.3}" fill="none" stroke="#fff" stroke-width="{r*.07}" stroke-linecap="round"/>')
def setinha(s=1): G(f'transform="scale({s})"'); F('M-26,-44V34L-7,17L6,48L21,42L8,12L34,10Z','#fff'); L('M-26,-44V34L-7,17L6,48L21,42L8,12L34,10Z',OU,6); E()
def logo_tv(x,y,s):
    G(f'transform="translate({x} {y}) scale({s})"')
    for sg in(-1,1): L(f'M{sg*14},-150L{sg*104},-262',OU,20); L(f'M{sg*14},-150L{sg*104},-262','#d8dcf8',9); C(sg*106,-266,19,'url(#esfera)'); a(f'<circle cx="{sg*106}" cy="-266" r="19" fill="none" stroke="{OU}" stroke-width="6"/>')
    vol('M-190,-150H190Q230,-150 230,-110V110Q230,150 190,150H-190Q-230,150 -230,110V-110Q-230,-150 -190,-150Z',PK,[('M-240,50H240V160H-240Z','#a0106a',.65,'s16'),('M-196,-134H196','#fff',.9,'s3',9)],9,OU); L('M-130,150L-150,186M130,150L150,186',OU,26); L('M-130,152L-148,184M130,152L148,184','url(#cromo)',12)
    vol('M-170,-116Q0,-130 170,-116Q184,0 170,116Q0,130 -170,116Q-184,0 -170,-116Z',AZ,[('M-190,20H190V140H-190Z','#0c1470',.8,'s16')],8,OU); F('M-160,-108Q-60,-118 20,-116C-70,-80 -140,-20 -164,40Z','#fff',.28)
    T(0,66,'TV',182,YE,'Bowlby One',st=OU,sw=22); E()
def nome_logo(x,y,s):
    G(f'transform="translate({x} {y}) scale({s})"'); T(8,12,'SANTIDADE',150,OU,'Bowlby One',st=OU,sw=40); T(0,0,'SANTIDADE',150,'#fff','Bowlby One',st=OU,sw=26); grad('ltr',(0,'#fff'),(.5,'#fff'),(.52,'#ffd0ea'),(1,'#ff9ad0')); T(0,0,'SANTIDADE',150,'url(#ltr)','Bowlby One'); G('transform="translate(360 44) rotate(-6)"'); rr(-112,-44,224,92,'#ff8420',46,OU,10); rr(-98,-36,196,30,'#ffc07a',15,e='opacity=".8"'); T(0,30,'.COM',74,'#fff','Bowlby One',st=OU,sw=12); E(); E()
def aq(n,w,h,fn,x0=0,y0=0): i0=len(o); G(f'transform="translate({x0} {y0})"'); defs(); fn(); E(); b=o[i0:]; del o[i0:]; salva(n,b,w,h)
aq('logo_tv',560,520,lambda:logo_tv(280,300,1)); aq('logo_nome',1040,260,lambda:nome_logo(500,150,1)); aq('logo_halo',300,120,lambda:aureola(150,60,110))
def moldura(x,y,w,h,r=46,b=30):
    soft(f'M{x+16},{y+30}h{w}v{h}h{-w}z','#120238',.75,'s16'); rr(x,y,w,h,'url(#cromo)',r,OU,7); L(f'M{x+r},{y+7}H{x+w-r}','#fff',5,.9); rr(x+b,y+b,w-2*b,h-2*b,'#0c0830',r-14,OU,6)
def estudio():
    rr(0,0,1080,1400,'url(#tvparede)')
    for k,(rr_,c) in enumerate(((900,'#4a18a8'),(800,'#ff8420'),(720,YE),(640,PK),(560,'#5a24c8'),(500,CY))): a(f'<circle cx="540" cy="640" r="{rr_}" fill="{c}" opacity="{1 if k in(1,2,3,5) else .9}"/>'); a(f'<circle cx="540" cy="640" r="{rr_}" fill="none" stroke="{OU}" stroke-width="5" opacity=".55"/>')
    a('<circle cx="540" cy="640" r="470" fill="#4316a4"/>'); a('<rect width="1080" height="1400" fill="url(#pt)" opacity=".22"/>'); a('<radialGradient id="esq" cx=".5" cy=".42" r=".75"><stop offset=".35" stop-color="#1a0440" stop-opacity="0"/><stop offset="1" stop-color="#1a0440" stop-opacity=".78"/></radialGradient><rect width="1080" height="1400" fill="url(#esq)"/>')
    for x in(18,996):  # colunas cromadas com lampadas
        rr(x,90,66,1290,'url(#cromh)',10,OU,6); [lamp(x+33,150+k*76,8) for k in range(16)]
    # viga e refletores
    L('M-10,40H1090M-10,92H1090',OU,18); L('M-10,40H1090M-10,92H1090','url(#cromo)',10); L('M-10,40H1090M-10,92H1090','#cfd4f2',8); L(''.join(f'M{k*72},40l36,52l36,-52' for k in range(16)),OU,11); L(''.join(f'M{k*72},40l36,52l36,-52' for k in range(16)),'#a7a6d6',5)
    # letreiro
    # telao
    moldura(110,300,860,600); [lamp(150+k*60,315,6,'#fff3b0') for k in range(14)]; [lamp(150+k*60,885,6,'#fff3b0') for k in range(14)]
    for sg,x in((-1,110),(1,970)): vol(f'M{x},470l{sg*56},-24v308l{-sg*56},-24z','#ff8420',[(f'M{x-70},640h140v140h-140z','#8a2a06',.6,'s8')],5,OU); [L(f'M{x+sg*14},{520+k*30}h{sg*28}',OU,6,.8) for k in range(8)]
    # chao
    rr(0,1330,1080,590,'url(#tvchao)'); L('M0,1330H1080',OU,8)
    for r_ in range(7):
        y0=1330+590*(r_/7)**1.7; y1=1330+590*((r_+1)/7)**1.7
        for k in range(-9,10):
            if (r_+k)%2: continue
            f_=lambda k_,y:540+k_*(70+(y-1330)*.34); F(f'M{f_(k,y0):.0f},{y0:.0f}L{f_(k+1,y0):.0f},{y0:.0f}L{f_(k+1,y1):.0f},{y1:.0f}L{f_(k,y1):.0f},{y1:.0f}Z','#ff6ab8',.42)
    a('<linearGradient id="brch" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd0f0" stop-opacity=".55"/><stop offset=".25" stop-color="#fff" stop-opacity="0"/></linearGradient><rect y="1334" width="1080" height="586" fill="url(#brch)"/>')
    # torres de televisores
    ESQ=[(8,1180,214,176,'#ff8420','#8a2a06',barras,-1),(20,1010,196,166,CY,'#0a5a80',ic(lambda:(aureola(0,-34,34),C(0,16,34,YE,0),L('M-12,8v6M12,8v6M-14,26q14,14 28,0',OU,6)),PK,'#ff7ac0'),1),(30,858,170,146,YE,'#a06a06',chuvisco,-2)]
    DIR=[(856,1176,218,180,PK,'#8a1050',ic(lambda:setinha(.95),PU,'#9a5af0'),1),(868,1004,196,168,'#a05aff','#3a1090',ic(lambda:estrela(0,2,48,YE,0,OU,7),AZ,'#4a7aff'),-1),(884,852,170,148,'#2fb457','#0a5a30',ic(lambda:coracao(0,8,2.6,PK,0,OU,2.4),YE,'#ffe98a'),2)]
    for x,y,w,h,c,e_,fn,rt in ESQ+DIR: tubao(x,y,w,h,c,e_,fn,rt)
    # palco redondo
    a('<ellipse cx="540" cy="1690" rx="560" ry="150" fill="#1a0440" opacity=".55" filter="url(#s16)"/>')
    for yy,rx,ry,c in((1686,548,146,OU),(1680,542,142,'#ff8420'),(1654,542,142,OU),(1650,536,138,YE),(1650,470,120,PK),(1650,400,102,'#ff7ac0'),(1650,330,84,'#7a35d0')): a(f'<ellipse cx="540" cy="{yy}" rx="{rx}" ry="{ry}" fill="{c}"/>')
    a('<ellipse cx="470" cy="1610" rx="260" ry="44" fill="#fff" opacity=".25" filter="url(#s16)"/>'); [lamp(540+538*math.cos(t_*math.pi/14),1668+142*math.sin(t_*math.pi/14),7) for t_ in range(1,14)]
    # objetos y2k
    for x,y,r_ in((966,1420,56),(1030,1478,38),(60,1440,44)): a(f'<ellipse cx="{x+8}" cy="{y+r_}" rx="{r_}" ry="{r_*.22}" fill="#1a0440" opacity=".5" filter="url(#s8)"/>'); C(x,y,r_,'url(#esfera)'); a(f'<circle cx="{x}" cy="{y}" r="{r_}" fill="none" stroke="{OU}" stroke-width="5"/>'); a(f'<ellipse cx="{x-r_*.35}" cy="{y-r_*.45}" rx="{r_*.24}" ry="{r_*.14}" fill="#fff"/>')
    for x,c in((150,PK),(345,CY),(540,YE),(735,'#ff8420'),(930,'#a05aff')): G(f'transform="translate({x} 104) rotate({(540-x)*.045:.1f})"'); vol('M-30,0H30L40,62H-40Z','#3a3570',[('M8,-6H50V70H8Z','#120a30',.6,'s5'),('M-20,8L-26,54','#fff',.6,'s3',5)],5,OU); a(f'<ellipse cx="0" cy="62" rx="40" ry="13" fill="{c}" stroke="{OU}" stroke-width="5"/><ellipse cx="0" cy="62" rx="24" ry="7" fill="#fff"/>'); E()
def letreiro(): G('transform="translate(540 226)"'); nome_logo(-26,20,.62); E()
def fxs():
    for x,i,dx in((150,'fp',260),(345,'fc',130),(540,'fa',0),(735,'fo',-130),(930,'fv',-260)): F(f'M{x-26},165H{x+26}L{x+dx+190},1660H{x+dx-190}Z',f'url(#fx{i})',.30)
def frente_tv():
    # camera do estudio, em primeiro plano e desfocada
    G('filter="url(#s3)"'); vol('M-60,1700H210Q236,1700 236,1726V1850Q236,1876 210,1876H-60Z','#2a1a60',[('M-60,1800H240V1880H-60Z','#0c0430',.7,'s16'),('M-50,1712H206',CY,.8,'s3',6)],7,OU); vol('M236,1744L300,1716V1866L236,1836Z','#4a4580',[],6,OU); vol('M-60,1636H120V1700H-60Z','#ff8420',[('M-60,1670H130V1710H-60Z','#8a2a06',.6,'s8')],6,OU); C(176,1668,17,'#ff2a4a'); C(176,1668,40,'url(#lampada)',0,'opacity=".5"'); L('M80,1876L40,1930M130,1876L170,1930',OU,24); E()
for n,f in(('tv_fundo',lambda:(estudio(),letreiro())),('tv_luz',fxs),('tv_frente',frente_tv)): i0=len(o); defs(); f(); b=o[i0:]; del o[i0:]; salva(n,b,1080,1920)
# --- cartoes dos quadros no telao (800x540)
def cart(n,c1,c2,l1,l2,ic_,cor=YE):
    def f():
        rr(0,0,800,540,c1); G('transform="translate(400 200)"'); F(''.join(f'M0,0L{700*math.cos(k*math.pi/9):.0f},{700*math.sin(k*math.pi/9):.0f}L{700*math.cos((k+.5)*math.pi/9):.0f},{700*math.sin((k+.5)*math.pi/9):.0f}Z' for k in range(18)),c2); E(); a('<rect width="800" height="540" fill="url(#pt)" opacity=".25"/>'); G('transform="translate(168 186) scale(.78)"'); ic_(); E()
        T(540,172,l1,78,'#fff','Bowlby One',st=OU,sw=18); T(540,264,l2,78,cor,'Bowlby One',st=OU,sw=18)
    aq(n,800,540,f)
def i1(): estrela(0,20,120,YE,0,OU,10); F('M-60,-30L-20,-40L-50,30Z','#fff',.6); aureola(0,-120,70)
def i2(): G('transform="translate(-92 0) rotate(-8)"'); rr(-78,-110,156,210,PK,26,OU,9); T(0,48,'?',170,'#fff','Bowlby One',st=OU,sw=14); E(); G('transform="translate(92 6) rotate(8)"'); rr(-78,-110,156,210,'#2fb457',26,OU,9); T(0,48,'!',170,'#fff','Bowlby One',st=OU,sw=14); E()
def i3(): vol('M-150,-110h100l34,34h166v190h-300z','#e59a12',[],9,OU); G('transform="rotate(-5)"'); rr(-104,-96,190,150,'#fffaf2',6,OU,7); [L(f'M-80,{-66+k*26}h{140-k*18}','#a08ac0',8) for k in range(4)]; E(); vol('M-158,-20H158L140,116H-140Z',YE,[('M-150,60h300v60h-300z','#c97a06',.6,'s16'),('M-140,-8H140','#fff',.9,'s3',8)],9,OU); estrela(0,48,42,PK,0,OU,7)
def i4():
    vol('M-170,-110H20Q50,-110 50,-80V0Q50,30 20,30H-70L-120,76L-116,30H-170Q-200,30 -200,0V-80Q-200,-110 -170,-110Z',PK,[],9,OU); [C(-130+k*55,-40,15,'#fff') for k in range(3)]; vol('M-10,-30H170Q200,-30 200,0V74Q200,104 170,104H130L134,146L80,104H-10Q-40,104 -40,74V0Q-40,-30 -10,-30Z',CY,[],9,OU); L('M0,20H150M0,56H100','#fff',14)
cart('q1','#7a35d0','#9a5af0','ÍDOLOS','DO CÉU',i1); cart('q2','#2346d8','#4a7aff','MITO OU','VERDADE?',i2); cart('q3','#ff3f9e','#ff7ac0','ARQUIVO','CELESTIAL',i3); cart('q4','#ff8420','#ffb060','PAPO','RETO',i4)
json.dump(itens,open(OUT+'itens.json','w'))
