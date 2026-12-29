# Cenario do quadro IDOLOS DO CEU: palco de show com cortina, letreiro, caixas de som, calcada da fama e plateia
# -> edicao/build/tv/idolos_{fundo,luz,frente}.svg   (o telao fica no mesmo lugar do estudio principal)
s_=open('tv.py').read(); exec(s_[:s_.index("_mao=mao")]); exec(s_[s_.index("# --- cenario"):s_.index("aq('logo_tv'")])
VM,VE,OR_='#d3203c','#6a0a24','#c9820e'
def defs2():
    defs(); grad('ouro',(0,'#fff6c0'),(.25,'#ffd02e'),(.55,'#e08a10'),(.75,'#ffe27a'),(1,'#b86a08')); grad('ouroh',(0,'#b86a08'),(.25,'#fff0a8'),(.5,'#ffc21a'),(.8,'#d9820e'),(1,'#8a4a06'),v='x1="0" y1="0" x2="1" y2="0"')
    grad('palco',(0,'#ffb52e'),(.4,'#ff8420'),(1,'#a8202e')); grad('ceuid',(0,'#4a0a3a'),(.5,'#b01a4a'),(1,'#ff7a2a')); grad('tapete',(0,'#a80f30'),(1,'#f0324e')); grad('caixa',(0,'#4a3f78'),(1,'#1c1440'))
def alto(x,y,w,h):
    'caixa de som'
    rr(x+10,y+12,w,h,'#1a0420',16,e='opacity=".5" filter="url(#s8)"'); rr(x,y,w,h,'url(#caixa)',16,OU,8); L(f'M{x+18},{y+10}H{x+w-18}','#a99ae0',5,.8); m=x+w/2
    for cy,r in((y+h*.25,w*.19),(y+h*.67,w*.31)):
        C(m,cy,r+9,'url(#ouro)'); a(f'<circle cx="{m}" cy="{cy}" r="{r+9}" fill="none" stroke="{OU}" stroke-width="5"/>'); C(m,cy,r,'#140c30'); C(m,cy,r*.74,'#2c2358'); C(m,cy,r*.34,PK); a(f'<circle cx="{m}" cy="{cy}" r="{r*.34}" fill="none" stroke="{OU}" stroke-width="5"/>'); C(m-r*.1,cy-r*.12,r*.09,'#fff')
def cortina(sg):
    G(f'transform="translate({0 if sg<0 else 1080} 0) scale({-sg} 1)"'); d='M-20,110H330C318,420 250,640 120,800C140,980 150,1160 158,1345H-20Z'; soft('M0,120H350C340,440 270,660 140,820C160,1000 170,1180 176,1350H0Z','#2a0420',.6,'s16'); vol(d,VM,[],8,OU); clip(f'co{sg}',d); G(f'clip-path="url(#co{sg})"')
    for k in range(6): x=18+k*58; F(f'M{x},100h26C{x+20},420 {x*.62+14},640 {x*.4+12},800C{x*.42+16},980 {x*.46+16},1160 {x*.48+16},1350h-14C{x*.46},1160 {x*.42},980 {x*.4-4},800C{x*.62-8},640 {x-2},420 {x},100Z',VE,.55); L(f'M{x+38},110C{x+32},420 {x*.62+30},640 {x*.4+24},800','#ff7a8a',6,.5)
    E(); vol('M-20,770Q60,850 132,786L140,832Q60,900 -20,824Z','url(#ouro)',[],6,OU); estrela(70,832,34,YE,0,OU,6); E()
def palco():
    rr(0,0,1080,1400,'url(#ceuid)'); G('transform="translate(540 600)"'); F(''.join(f'M0,0L{1300*math.cos(k*math.pi/14):.0f},{1300*math.sin(k*math.pi/14):.0f}L{1300*math.cos((k+.5)*math.pi/14):.0f},{1300*math.sin((k+.5)*math.pi/14):.0f}Z' for k in range(28)),'#ffb52e',.3); E()
    a('<rect width="1080" height="1400" fill="url(#pt)" opacity=".2"/>'); estrela(540,630,640,'#ffd02e',0,OU,9); estrela(540,630,570,PK,0,OU,7); estrela(540,630,500,'#ff8420',0,OU,7)
    # palco e calcada da fama
    rr(0,1330,1080,590,'url(#palco)'); [L(f'M{540+k*96},1334L{540+k*290},1920','#7a1020',5,.45) for k in range(-6,7)]; L('M0,1330H1080',OU,9)
    F('M420,1334H660L960,1920H120Z','url(#tapete)'); L('M420,1334L120,1920M660,1334L960,1920',OU,8); L('M432,1334L146,1920M648,1334L934,1920',YE,8)
    for y,r in((1405,30),(1500,46),(1640,70),(1840,104)): G(f'transform="translate(540 {y}) scale(1 .46)"'); estrela(0,0,r*1.35,'url(#ouro)',0,OU,7); estrela(0,0,r*.72,'#fff2b8',0,None,0) if 0 else C(0,0,r*.42,'#fff2b8'); E()
    cortina(-1); cortina(1)
    # sanefa
    for k in range(7): x=-20+k*160; vol(f'M{x},86H{x+160}Q{x+150},204 {x+80},214Q{x+10},204 {x},86Z',VM,[(f'M{x+92},90H{x+160}V220H{x+92}Z',VE,.55,'s8')],6,OU); L(f'M{x+10},150Q{x+80},236 {x+150},150','url(#ouro)',11)
    rr(-10,28,1100,66,'url(#ouro)',0,OU,8); [lamp(30+k*60,61,9,'#fff3b0') for k in range(18)]
    # telao de lampadas douradas
    soft('M126,330h860v600h-860z','#2a0420',.75,'s16'); rr(110,300,860,600,'url(#ouro)',54,OU,8); rr(126,316,828,568,VM,42,OU,5); rr(140,330,800,540,'#0c0830',32,OU,6); [lamp(165+k*50,(308),6,'#fff') for k in range(16)]; [lamp(165+k*50,892,6,'#fff') for k in range(16)]; [(lamp(118,365+k*52,6,'#fff'),lamp(962,365+k*52,6,'#fff')) for k in range(10)]
    # caixas de som
    alto(4,1118,190,262); alto(20,930,158,186); alto(886,1118,190,262); alto(902,930,158,186)
    # pedestais com corda de veludo
    for x0,x1 in((16,226),(854,1064)):
        L(f'M{x0+20},1452Q{(x0+x1)/2},1560 {x1-6},1452',OU,26); L(f'M{x0+20},1452Q{(x0+x1)/2},1560 {x1-6},1452',PK,15)
        for x in(x0+10,x1): a(f'<ellipse cx="{x}" cy="1590" rx="38" ry="12" fill="url(#ouroh)" stroke="{OU}" stroke-width="6"/>'); rr(x-9,1448,18,140,'url(#ouroh)',4,OU,5); C(x,1436,19,'url(#ouro)'); a(f'<circle cx="{x}" cy="1436" r="19" fill="none" stroke="{OU}" stroke-width="5"/>')
    # letreiro
    G('transform="translate(540 238) rotate(-2)"'); rr(-352,-74,704,150,'#1a0838',36,e='opacity=".55" filter="url(#s8)"'); rr(-360,-86,720,150,PK,36,OU,9); rr(-344,-70,688,118,'#5a0a5a',26,'url(#ouro)',6); T(0,14,'ÍDOLOS DO CÉU',72,YE,'Bowlby One',st=OU,sw=16); [lamp(-330+k*60,-79,6,'#fff') for k in range(12)]; [lamp(-330+k*60,57,6,'#fff') for k in range(12)]; E(); aureola(540,128,74)
def fxi():
    for x,c,dx in((90,'fa',330),(990,'fa',-330),(300,'fp',120),(780,'fo',-120)): F(f'M{x-20},120H{x+20}L{x+dx+170},1660H{x+dx-170}Z',f'url(#fx{c[1]})' if 0 else f'url(#fx{c})',.26)
    for k in range(34): x=(k*173)%1080; y=140+(k*311)%1100; G(f'transform="translate({x} {y}) rotate({k*47})"'); rr(-7,-4,14,8,(YE,PK,CY,'#fff')[k%4],2,e='opacity=".75"'); E()
def plateia():
    'fas em silhueta na frente do palco'
    G('filter="url(#s3)"')
    for k,(x,y,s) in enumerate(((36,1862,1.05),(210,1908,.9),(885,1908,.92),(1046,1858,1.1))):
        G(f'transform="translate({x} {y}) scale({s})"'); c='#2a0a34'
        if k in(0,3):
            sg=1 if k==0 else -1; G(f'transform="translate({sg*70} -150) rotate({sg*7})"'); L('M0,60V230',OU,20); rr(-86,-66,172,136,'#fffaf2',14,OU,8); (coracao(0,6,2.5,PK,0,OU,2.6) if k==0 else (estrela(0,8,44,YE,0,OU,7),aureola(0,-40,24))); E()
        F('M-112,190C-108,80 -56,52 0,52C56,52 108,80 112,190Z',c); C(0,0,60,c); L('M-46,-34A58,58 0 0 1 -4,-56','#ff9a4a',6,.7); E()
    E()
for n,f in(('idolos_fundo',palco),('idolos_luz',fxi),('idolos_frente',plateia)): i0=len(o); defs2(); f(); b=o[i0:]; del o[i0:]; salva(n,b,1080,1920)
json.dump([i for i in itens if 'idolos' in str(i)],open(OUT+'idolos_itens.json','w'))
