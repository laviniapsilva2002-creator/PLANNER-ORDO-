# Cenario do quadro MITO OU VERDADE?: programa de perguntas com painel vermelho e verde, placar, chao de luzes e dois botoes gigantes
# -> edicao/build/tv/mito_{fundo,luz,frente}.svg   (o telao fica no mesmo lugar do estudio principal)
s_=open('tv.py').read(); exec(s_[:s_.index("_mao=mao")]); exec(s_[s_.index("# --- cenario"):s_.index("aq('logo_tv'")])
RE,GR='#ff4a5e','#22c77a'
def defs2():
    defs(); grad('ladoa',(0,'#8a0f2e'),(.6,'#e02a48'),(1,'#ff6a5a')); grad('ladob',(0,'#0a5a4a'),(.6,'#14a86a'),(1,'#5ae09a')); grad('metal',(0,'#f4f0ff'),(.45,'#a9a0d4'),(.6,'#6a5fa8'),(1,'#d8d0f4')); grad('pisoq',(0,'#1a0f52'),(1,'#3a1a9a')); grad('casco',(0,'#5a4ac8'),(1,'#241470'))
    for n,a_,b_,c_ in(('br','#ff9aa4','#ff3a50','#a80f2c'),('bg','#9affc8','#22d07a','#0a7a4a')): a(f'<defs><radialGradient id="{n}" cx=".38" cy=".28" r=".85"><stop offset="0" stop-color="{a_}"/><stop offset=".45" stop-color="{b_}"/><stop offset="1" stop-color="{c_}"/></radialGradient></defs>')
def xis(x,y,s): d=f'M{x-s},{y-s}L{x+s},{y+s}M{x+s},{y-s}L{x-s},{y+s}'; L(d,OU,s*.95); L(d,'#fff',s*.55)
def certo(x,y,s): d=f'M{x-s*1.1},{y+s*.05}L{x-s*.3},{y+s*.85}L{x+s*1.1},{y-s*.75}'; L(d,OU,s*.95); L(d,'#fff',s*.55)
def placar(x,y,w,h,c,n,s):
    rr(x+8,y+12,w,h,'#0a0430',20,e='opacity=".5" filter="url(#s8)"'); rr(x,y,w,h,'url(#metal)',20,OU,8); rr(x+14,y+14,w-28,h-28,'#120a3a',12,OU,5); T(x+w/2,y+62,s,36,c,'VT323'); T(x+w/2,y+h-34,n,92,c,'Bowlby One',st=OU,sw=10)
def programa():
    rr(0,0,540,1400,'url(#ladoa)'); rr(540,0,540,1400,'url(#ladob)')
    for k in range(9): F(f'M{-60+k*70},1400L{k*70-20},0h32L{-10+k*70},1400Z' if k<8 else 'M0,0Z','#fff',.07); F(f'M{560+k*70},1400L{600+k*70},0h32L{610+k*70},1400Z','#fff',.07)
    a('<rect width="1080" height="1400" fill="url(#pt)" opacity=".25"/>')
    # raio central que separa os dois lados
    F('M556,900L486,1130H540L500,1350L632,1070H572L612,900Z',YE,1); L('M556,900L486,1130H540L500,1350L632,1070H572L612,900Z',OU,9)
    # chao de quadrados acesos
    rr(0,1330,1080,590,'url(#pisoq)'); Y=[1330,1384,1456,1552,1684,1920]; X=lambda k,y:540+k*(90+(y-1330)*.3)
    for j in range(5):
        for k in range(-7,7):
            y0,y1=Y[j],Y[j+1]; c=(PK,CY,YE,'#7a4ae8',GR,RE)[(k*5+j*7)%6]
            if (k+j)%2: F(f'M{X(k,y0)+4},{y0+3}H{X(k+1,y0)-4}L{X(k+1,y1)-6},{y1-4}H{X(k,y1)+6}Z',c,.72); F(f'M{X(k,y0)+12},{y0+8}H{X(k,y0)+60}L{X(k,y0)+50},{y0+20}H{X(k,y0)+12}Z','#fff',.3)
            L(f'M{X(k,y0)},{y0}L{X(k,y1)},{y1}',OU,4,.7)
        L(f'M0,{Y[j]}H1080',OU,9 if j==0 else 4,1 if j==0 else .7)
    # colunas de neon
    for x,c in((26,RE),(1054,GR)): rr(x-15,120,30,1210,'#160c40',14,OU,6); [rr(x-9,140+k*60,18,40,c if k%2 else '#fff',8) for k in range(20)]
    placar(56,930,176,196,RE,'?','MITO'); placar(848,930,176,196,GR,'?','VERDADE')
    # viga de lampadas e telao com moldura metade vermelha, metade verde
    rr(-10,28,1100,60,'url(#metal)',0,OU,8); [lamp(30+k*60,58,8,'#fff3b0') for k in range(18)]
    soft('M126,330h860v600h-860z','#0a0430',.75,'s16'); rr(106,296,868,608,'url(#metal)',40,OU,9); F('M126,340Q126,316 150,316H540V884H150Q126,884 126,860Z',RE); F('M540,316H930Q954,316 954,340V860Q954,884 930,884H540Z',GR); rr(140,330,800,540,'#0c0830',28,OU,7)
    [lamp(170+k*49.4,306,5.5,'#fff') for k in range(16)]; [lamp(170+k*49.4,894,5.5,'#fff') for k in range(16)]
    # letreiro
    G('transform="translate(540 212)"'); rr(-432,-92,880,176,'#0a0430',30,e='opacity=".55" filter="url(#s8)"')
    G('transform="translate(-236 -8) rotate(-4)"'); rr(-190,-70,380,140,RE,30,OU,10); rr(-174,-56,348,34,'#fff',16,e='opacity=".22"'); T(-12,34,'MITO',98,'#fff','Bowlby One',st=OU,sw=20); E()
    G('transform="translate(194 8) rotate(3)"'); rr(-232,-66,480,136,GR,30,OU,10); rr(-216,-52,448,32,'#fff',16,e='opacity=".22"'); T(26,30,'VERDADE?',72,'#fff','Bowlby One',st=OU,sw=18); E()
    C(-52,0,38,YE); a(f'<circle cx="-52" cy="0" r="38" fill="none" stroke="{OU}" stroke-width="9"/>'); T(-52,15,'OU',46,OU,'VT323'); E()
def fxi():
    for x,c,dx in((90,'fp',300),(990,'fa',-300),(360,'fa',80),(720,'fp',-80)): F(f'M{x-18},90H{x+18}L{x+dx+150},1560H{x+dx-150}Z',f'url(#fx{c[1]})' if 0 else f'url(#fx{c})',.2)
    for k in range(26): x=(k*197)%1080; y=960+(k*131)%420; C(x,y,3+k%4,'#fff',.45)
def botoes():
    'botoes gigantes na frente do palco'
    G('filter="url(#s3)"')
    for x,gr,f in((96,'br',xis),(984,'bg',certo)):
        a(f'<ellipse cx="{x}" cy="1880" rx="176" ry="58" fill="url(#casco)" stroke="{OU}" stroke-width="10"/>'); rr(x-140,1822,280,52,'url(#metal)',24,OU,8); F(f'M{x-122},1838C{x-122},1712 {x+122},1712 {x+122},1838Z',f'url(#{gr})'); L(f'M{x-122},1838C{x-122},1712 {x+122},1712 {x+122},1838Z',OU,9); L(f'M{x-86},1788Q{x-60},1758 {x-22},1752','#fff',11,.8); f(x,1794,20)
    E()
for n,f in(('mito_fundo',programa),('mito_luz',fxi),('mito_frente',botoes)): i0=len(o); defs2(); f(); b=o[i0:]; del o[i0:]; salva(n,b,1080,1920)
