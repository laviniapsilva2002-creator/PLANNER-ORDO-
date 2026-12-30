# bracos com telefone (Carlo e Chiara) e os tres de costas na calcada -> edicao/build/serie2/
import os,json
s=open('edicao/rig.py').read(); s=s[:s.index("for q in POSE:")].replace('edicao/build/rig/','edicao/build/serie2/'); os.makedirs('edicao/build/serie2',exist_ok=True); exec(s)
POSES['fone']={'e':POSES['solto']['e'],'d':((250,404),(172,210),'punho',10,-1,1)}
POSES['foneh']={'e':((-222,520),(-78,590),'punho',0,1,1),'d':((222,520),(84,590),'punho',0,-1,1)}
lim=lambda b:[x for x in b if x!='<!--CORTE-->']
def cap2(n,f,x0,y0,w,h):
    i0=len(o); f(); b=lim(o[i0:]); del o[i0:]; salva(n,caixa(b,x0,y0),w*ESC,h*ESC)
sg=pecas('carlo','neutro','fone'); salva('corpo_c_fone',caixa(sg[0]+sg[2],*CB[:2]),CB[2]*ESC,CB[3]*ESC)
sg=pecas('chiara','neutro','foneh'); salva('corpo_h_fone',caixa(sg[0]+sg[2]+sg[4],*CB[:2]),CB[2]*ESC,CB[3]*ESC)
def cel(x,y,r,c,b,w=62,h=126):
    G(f'transform="translate({x} {y}) rotate({r})"'); vol(f'M{-w/2+10},{-h/2}H{w/2-10}Q{w/2},{-h/2} {w/2},{-h/2+10}V{h/2-10}Q{w/2},{h/2} {w/2-10},{h/2}H{-w/2+10}Q{-w/2},{h/2} {-w/2},{h/2-10}V{-h/2+10}Q{-w/2},{-h/2} {-w/2+10},{-h/2}Z',c,[(f'M{-w/2+2},{-h/2+10}V{h/2-10}',b,.8,'s3',6)],4.5); C(0,-h/2+22,7,'#0a0818',2); E()
def f1():
    global PO; PO='fone'; cel(142,142,-12,'#23223a','#9fe4ff'); frente('carlo')
def f2():
    global PO; PO='foneh'; cel(4,540,0,'#d8386e','#ffb0d0',84,132); frente('chiara')
cap2('frente_c_fone',f1,-440,-60,880,760); cap2('frente_h_fone',f2,*CB)
# ---- de costas
exec(open('jesus.py').read()); exec(open('amigos.py').read())
def costas(R_,R2,RC,w=1,y1=640):
    b=f'M-62,186C-124,204 -178,226 -196,306C-206,420 -214,540 -204,{y1}C-150,{y1+26} 160,{y1+26} 212,{y1}C222,540 214,420 204,306C186,226 130,204 70,186C40,200 -32,200 -62,186Z'
    F(b,R_); U[0]+=1; c_=f'co{U[0]}'; clip(c_,b); G(f'clip-path="url(#{c_})"'); soft('M-180,240C-150,330 -170,480 -190,700',R2,.6,'s16',50); soft('M190,240C160,330 180,480 200,700',R2,.6,'s16',50); soft('M4,240V600',R2,.35,'s8',12)
    dobras(['M-112,300C-90,380 -100,470 -130,560','M120,300C98,380 108,470 138,560','M-50,420C-30,470 -34,540 -56,600','M60,430C40,480 44,550 66,600'],R2,RC); return b
def fim(b): F(b,'#000',.16,'filter="url(#tec)"'); E(); L(b,'#2a1424',5)
def pesc(sk,sd): vol('M-46,70V196C-20,212 28,212 54,196V70Z',sk,[('M-60,60H70V130C40,150 -30,150 -60,130Z',sd,.9,'s8')],3.4,'#3a1822')
def orel(sk,sd):
    for sx in(-1,1): G(f'transform="translate(4 0) scale({sx} 1)"'); vol('M84,8C104,-8 120,8 116,36C112,58 100,72 84,68Z',sk,[('M80,10H94V80H80Z',sd,.7,'s5')],3.2); E()
def c_corpo():
    b=costas('#c22f39','#5a0e24','#ff8a80'); 
    for y,h,c in((372,66,'#f3efe6'),(388,34,'#2540c8')): F(f'M-230,{y}C-80,{y+14} 90,{y+14} 230,{y}V{y+h}C90,{y+h+14} -80,{y+h+14} -230,{y+h}Z',c)
    fim(b); vol('M-70,178C-40,196 48,196 78,178L92,214C50,238 -42,238 -84,214Z','#22305e',[('M-70,226C-20,240 40,240 84,224','#0a1030',.7,'s5',12)],4.5)
    L('M-104,236C-70,262 78,262 112,236','#2a1424',22); L('M-104,236C-70,262 78,262 112,236','#e8e4f4',13); [vol(f'M{x-26},196H{x+26}V262H{x-26}Z','#ff9a34',[(f'M{x+8},190H{x+34}V270H{x+8}Z','#a84a10',.6,'s5')],4.5) for x in(-112,120)]
def cab(q,f): G('transform="translate(4 172) scale(.8) translate(-4 -172)"'); f(); E()
def c_cab():
    G('transform="translate(4 172) scale(.8) translate(-4 -172)"'); pesc('#efbb93','#a9605a'); orel('#efbb93','#a9605a')
    F('M-104,20C-140,-40 -138,-150 -84,-186C-30,-216 40,-216 92,-186C146,-150 148,-40 112,20C96,70 50,96 4,96C-42,96 -88,70 -104,20Z','#2a1710')
    r=random.Random(4)
    for y in range(-190,96,15):
        h=1-((y+56)/160)**2; w=122*max(.12,h)**.5
        for k in range(int(w/9)): curl(round(4+r.uniform(-w,w)),round(y+r.uniform(-8,8)),r.uniform(0,6.28),r.uniform(26,38),r.uniform(.35,.6))
    E()
def d_corpo():
    b=costas('#5d7a5a','#20362c','#a8c89a'); fim(b)
    vol('M-104,196C-118,268 -60,372 4,392C68,372 126,268 112,196C76,150 -68,150 -104,196Z','#5d7a5a',[('M-90,230C-60,320 -20,360 4,376C40,356 80,310 100,226L60,250C40,300 20,320 4,326C-20,316 -40,290 -56,250Z','#20362c',.65,'s8'),('M-92,200C-60,166 70,166 100,200','#a8c89a',.7,'s5',9)],4.5)
def d_cab():
    G('transform="translate(4 172) scale(.8) translate(-4 -172)"'); pesc('#c98d66','#7c4236'); orel('#c98d66','#7c4236'); D=['#15121a','#1f1a24']; H=['#4a4258','#5e5470']; r=random.Random(9)
    F('M-106,10C-140,-50 -134,-140 -84,-178C-34,-206 44,-206 94,-178C144,-140 148,-50 114,10C100,66 54,100 4,102C-46,100 -92,66 -106,10Z',D[0])
    for j,y in enumerate((52,20,-14,-50,-88,-124,-152)):
        w=118*max(.2,1-((y+50)/170)**2)**.5; n=15
        for k in range(n):
            x=4-w+2*w*k/(n-1); dx=(x-4)*.16+r.uniform(-8,8); mecha([(x-13,y-26),(x-13+dx*.4,y+6),(x+dx,y+44)],[(x+13,y-26),(x+13+dx*.5,y+4),(x+dx+2,y+44)],r.choice(D),'#08060c',H,6,2,(.15,.6),.5)
    E()
def j_corpo():
    b=costas('#efe4d0','#8a7458','#fffaf0'); P_='M-40,180C40,176 150,206 200,290C222,420 226,540 220,660H-60C-140,560 -190,420 -196,330C-150,300 -80,240 -40,180Z'
    F(P_,'#3d5470'); [soft(d,'#16243a',.7,'s8',16) for d in('M150,230C120,340 40,430 -80,480','M190,300C160,420 90,520 0,600','M210,420C190,500 170,570 140,640')]; [soft(d,'#8aa8c8',.6,'s5',6) for d in('M130,226C96,330 20,410 -110,450','M206,330C180,430 110,530 30,620')]; L(P_,'#2a1424',4.5); fim(b)
def j_cab():
    G('transform="translate(4 172) scale(.8) translate(-4 -172)"'); D=['#2c1811','#3a2016','#311b13']; H=['#6a3f28','#80502f']; r=random.Random(5)
    F('M4,-208C-80,-206 -134,-140 -146,-20C-152,80 -160,170 -150,250C-120,300 -60,316 4,320C68,316 128,300 158,250C168,170 160,80 154,-20C142,-140 88,-206 4,-208Z','#22120d')
    for k in range(15):
        for sg in(-1,1):
            u=k/14; X=lambda v:4+sg*v; w0=150*(1-u)+6; 
            mecha([(X(2+w0*.05),-206+u*4),(X(w0*.72),-170+u*14),(X(w0*.98),-20),(X(w0*1.02),130),(X(w0*.96+r.uniform(-10,10)),262+u*34+r.uniform(-8,26))],[(X(2+max(0,w0-34)*.05),-202+u*4),(X(max(0,w0-34)*.7),-160+u*12),(X(max(0,w0-34)*.96),-20),(X(max(0,w0-30)),130),(X(w0*.9+r.uniform(-10,8)),268+u*34)],r.choice(D),'#120806',H,14,5,(.1,.7),.6)
    E()
CO=(-300,-60,620,700); CK=(-190,-170,390,640)
for q,f,g_ in(('c',c_corpo,c_cab),('d',d_corpo,d_cab),('j',j_corpo,j_cab)): cap2('co_'+q,f,*CO); cap2('ck_'+q,g_,*CK)
json.dump(itens,open(OUT+'itens.json','w'))
