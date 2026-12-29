# Kit visual do canal: quarto dos anos 2000 (Y2K) + fe no cotidiano
import base64
R0=Random(33); OU='#2a1030'
PK,RY,YE,RE,PU,OR,GR='#ff3f9e','#2346d8','#ffd02e','#ea2f3c','#7a35d0','#ff8420','#2fb457'
MK,SH,VT,BW,CV="Permanent Marker","Shrikhand","VT323","Bowlby One","Caveat"
lg('ypar',(0,'#ff5fae',1),(.55,'#f2459b',1),(1,'#b02a92',1)); lg('ydesk',(0,'#ffb35a',1),(.35,'#ec8338',1),(1,'#9c3f3a',1)); lg('ysol',(0,'#ff4f8f',1),(.5,'#ff9a3c',1),(1,'#ffe04a',1)); lg('ynoi',(0,'#2a1a8a',1),(.6,'#7a35d0',1),(1,'#ff5fae',1))
lg('ycd',(0,'#f6f4ff',1),(.2,'#a8e8ff',1),(.4,'#d9b0ff',1),(.6,'#ffc2dc',1),(.8,'#fff0a8',1),(1,'#c9d4ee',1),v='x1="0" y1="0" x2="1" y2="1"'); lg('yprata',(0,'#fbfbff',1),(.5,'#b9bfd6',1),(1,'#7f86a8',1)); lg('ycap',(0,RY,1),(.6,PU,1),(1,PK,1),v='x1="0" y1="0" x2="1" y2="0"')
lg('ytela',(0,'#7fe4ff',1),(.5,'#2f8fe8',1),(1,'#1c3fb8',1)); lg('ypainel',(0,'#3a63f0',1),(1,'#1b2f9c',1)); rg('ysolar',(0,'#fff2c0',.85),(.5,'#ffc06a',.3),(1,'#ff8a5a',0)); rg('yvig',(.6,'#3a0a4a',0),(1,'#2a063c',.6))
a('<pattern id="pt" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="4.5" cy="4.5" r="2.1" fill="#fff"/></pattern><pattern id="ptd" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="4" cy="4" r="1.8" fill="#2a1030"/></pattern><pattern id="xad" width="22" height="22" patternUnits="userSpaceOnUse"><rect width="11" height="11" fill="#2a1030"/><rect x="11" y="11" width="11" height="11" fill="#2a1030"/></pattern>')
a('<filter id="papel" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".035 .05" numOctaves="4" seed="6"/><feColorMatrix values="0 0 0 0 .2  0 0 0 0 .05  0 0 0 0 .2  0 0 0 1.9 -.85"/><feComposite in2="SourceGraphic" operator="in"/></filter>')
def T(x,y,t,s,c='#fff',f=MK,an='middle',rot=0,st=None,sw=0,x_=''):
    k=f'stroke="{st}" stroke-width="{sw}" paint-order="stroke" stroke-linejoin="round"' if st else ''
    a(f'<text x="{x}" y="{y}" font-family="{f}" font-size="{s}" fill="{c}" text-anchor="{an}" transform="rotate({rot} {x} {y})" {k} {x_}>{t}</text>')
def rr(x,y,w,h,f,r=0,s=None,sw=0,e=''): a(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{f}" '+(f'stroke="{s}" stroke-width="{sw}"' if s else '')+f' {e}/>')
def estrela(x,y,r,c,rot=0,st='#fff',sw=0,k=.45,n=5):
    p=[(x+(r if i%2==0 else r*k)*math.sin(math.radians(rot+i*180/n)),y-(r if i%2==0 else r*k)*math.cos(math.radians(rot+i*180/n))) for i in range(2*n)]
    a(f'<path d="{ln(p)}Z" fill="{c}" stroke="{st}" stroke-width="{sw}" stroke-linejoin="round" paint-order="stroke"/>')
def coracao(x,y,s,c,rot=0,st='#fff',sw=0): a(f'<path transform="translate({x} {y}) rotate({rot}) scale({s})" d="M0,10C-26,-8 -16,-26 0,-13C16,-26 26,-8 0,10Z" fill="{c}" stroke="{st}" stroke-width="{sw}" stroke-linejoin="round" paint-order="stroke"/>')
def cruzinha(x,y,s,c,rot=0,st='#fff',sw=0): a(f'<path transform="translate({x} {y}) rotate({rot}) scale({s})" d="M-4,-20h8v11h10v8h-10v21h-8v-21h-10v-8h10z" fill="{c}" stroke="{st}" stroke-width="{sw}" stroke-linejoin="round" paint-order="stroke"/>')
def flor(x,y,s,c,m=YE):
    G(f'transform="translate({x} {y}) scale({s})"')
    d=''.join(f'M0,0C{14*math.cos(t-.6):.1f},{14*math.sin(t-.6):.1f} {30*math.cos(t-.45):.1f},{30*math.sin(t-.45):.1f} {24*math.cos(t):.1f},{24*math.sin(t):.1f}C{30*math.cos(t+.45):.1f},{30*math.sin(t+.45):.1f} {14*math.cos(t+.6):.1f},{14*math.sin(t+.6):.1f} 0,0Z' for t in [k*2*math.pi/5-1.57 for k in range(5)])
    a(f'<path d="{d}" fill="{c}" stroke="#fff" stroke-width="5" paint-order="stroke" stroke-linejoin="round"/>'); C(0,0,6,m); E()
def fita(x,y,w,rot,c='#fff6c8'): G(f'transform="translate({x} {y}) rotate({rot})"'); rr(-w/2,-11,w,22,c,1,e='opacity=".82"'); rr(-w/2,-11,w,22,'url(#pt)',e='opacity=".25"'); L(f'M{-w/2},-11l3,4l-3,4l3,4l-3,5l3,5M{w/2},-11l-3,4l3,4l-3,4l3,5l-3,5','#fff',1.2,.7); E()
def papel(x,y,w,h,rot,cor='#fff',sombra=.5):
    G(f'transform="translate({x} {y}) rotate({rot} {w/2} {h/2})"'); soft(f'M8,12H{w+7}V{h+13}H8Z','#3a0640',sombra,'s8'); soft(f'M3,4H{w+3}V{h+5}H3Z','#3a0640',sombra*.7,'s3'); rr(0,0,w,h,cor)
def fimpapel(w,h,brilho=True):
    rr(0,0,w,h,'#000',e='filter="url(#papel)" opacity=".28"')
    if brilho: F(f'M0,0H{w*.55}L{w*.15},{h}H0Z','#fff',.1)
    L(f'M0,0H{w}V{h}H0Z',OU,1.6,.75); L(f'M1.5,{h}V1.5H{w}','#fff',2,.6); E()
def raios(x,y,r,c,n=12,op=1): F(''.join(f'M{x},{y}L{x+r*math.cos(2*math.pi*k/n):.1f},{y+r*math.sin(2*math.pi*k/n):.1f}L{x+r*math.cos(2*math.pi*(k+.5)/n):.1f},{y+r*math.sin(2*math.pi*(k+.5)/n):.1f}Z' for k in range(n)),c,op)
def recorte(d): U[0]+=1; clip(f'q{U[0]}',d); G(f'clip-path="url(#q{U[0]})"')
def cd(x,y,r,sq=1,rot=0):
    G(f'transform="translate({x} {y}) rotate({rot}) scale(1 {sq})"'); soft(f'M{-r+6},8a{r},{r} 0 1 0 {2*r},0a{r},{r} 0 1 0 {-2*r},0Z','#3a0640',.5,'s5')
    a(f'<circle r="{r}" fill="url(#ycd)" stroke="{OU}" stroke-width="1.8"/>')
    for k,c in((0,'#ff8ac8'),(35,'#8af0ff'),(180,'#ffe98a'),(215,'#b49aff')): t=math.radians(k); u=math.radians(k+24); F(f'M0,0L{r*math.cos(t):.1f},{r*math.sin(t):.1f}A{r},{r} 0 0 1 {r*math.cos(u):.1f},{r*math.sin(u):.1f}Z',c,.6)
    for q in(.9,.75,.6): a(f'<circle r="{r*q:.1f}" fill="none" stroke="#fff" stroke-width=".9" opacity=".6"/>')
    a(f'<circle r="{r*.32:.1f}" fill="#eef0ff" opacity=".9"/><circle r="{r*.14:.1f}" fill="#8b2a86" stroke="{OU}" stroke-width="1.3"/>'); E()
def foto(arq,x,y,w,rot,nome,cor):
    h=w*1.2; papel(x,y,w,h,rot,'#fffaf2'); m=w*.06; iw=w-2*m; ih=iw*1.086
    b=base64.b64encode(open(arq,'rb').read()).decode(); a(f'<image x="{m}" y="{m}" width="{iw}" height="{ih}" preserveAspectRatio="xMidYMin slice" href="data:image/jpeg;base64,{b}"/>'); a(f'<rect x="{m}" y="{m}" width="{iw}" height="{ih}" fill="#ff9a5a" opacity=".1"/>'); L(f'M{m},{m}h{iw}v{ih}h{-iw}Z',OU,1.2,.6)
    rr(0,h-1,w,w*.1,'#fffaf2'); T(w/2,h+w*.045,nome,w*.16,cor,CV); L(f'M0,0H{w}V{h+w*.1:.1f}H0Z',OU,1.6,.75); E()
def silh(x,y,s,c,tipo=0):
    """musicos e amigos em silhueta"""
    G(f'transform="translate({x} {y}) scale({s})"'); C(0,-62,13,c); F('M-15,-46C-20,-20 -16,0 -14,8L-20,60H-6L0,18L8,60H21L14,6C17,-14 18,-30 14,-46C6,-51 -8,-51 -15,-46Z',c)
    if tipo==1: F('M-12,-68C-16,-86 16,-86 13,-66C18,-54 18,-50 14,-48L10,-66Z',c); F('M-34,2C-46,-6 -36,-26 -22,-18L36,-46L39,-40L-14,-8C-14,8 -26,12 -34,2Z',c); L('M-13,-40L-28,-18L-16,-10M13,-40L26,-24L22,-34',c,7)
    elif tipo==2: L('M-13,-40L-30,-66L-26,-88M13,-40L26,-20L14,-52',c,7); L('M12,-56V60',c,2.4)
    elif tipo==3: F('M-15,-60C-18,-82 18,-82 15,-60L20,-34H-20Z',c); L('M-13,-40L-34,-58M13,-40L34,-62',c,7)
    E()
def lombada_cd(x,y,w,c,t): rr(x,y,w,13,c,2,OU,1.3); T(x+8,y+10.5,t,11,'#fff',VT,'start'); L(f'M{x+3},{y+2.5}H{x+w-3}','#fff',1.2,.6)
def recortes(txt,x,y,s,seed):
    """letras recortadas de revista"""
    q=Random(seed); cs=[('#fff','#ea2f3c'),(YE,OU),(RY,'#fff'),('#fff',OU),(OU,YE),(GR,'#fff'),(OR,'#fff'),('#fffaf0',PU)]; ant=None
    for ch in txt:
        if ch==' ': x+=s*.42; continue
        c=q.choice([z for z in cs if z!=ant]); ant=c; w=s*q.uniform(.8,.98); h=s*q.uniform(1.05,1.25); papel(round(x,1),round(y+q.uniform(-5,5),1),round(w,1),round(h,1),round(q.uniform(-8,8),1),c[0],.4)
        T(round(w/2,1),round(h*.8,1),ch,round(s*.86),c[1],q.choice([BW,SH,MK,BW])); fimpapel(round(w,1),round(h,1),False); x+=w*.97
def parede():
    a('<rect x="-20" y="-20" width="1120" height="1960" fill="#b02a92"/>'); G('filter="url(#s1)"'); a('<rect x="-20" y="-20" width="1120" height="1240" fill="url(#ypar)"/><rect x="-20" y="-20" width="1120" height="1240" fill="url(#pt)" opacity=".09"/><rect x="-20" y="-20" width="1120" height="1240" fill="#000" filter="url(#papel)" opacity=".16"/>')
    # rodape azul royal com adesivos
    rr(-20,1120,1120,520,'url(#ypainel)')
    for x in range(-20,1100,74): rr(x,1140,70,500,'url(#ypainel)',4); L(f'M{x+3},1144V1600','#8fb0ff',2.5,.55); L(f'M{x+70},1142V1600','#0e1a60',4,.7)
    rr(-20,1112,1120,30,'#ffe04a',0,OU,2.5); a('<rect x="-20" y="1116" width="1120" height="22" fill="url(#xad)" opacity=".0"/>'); L('M-20,1118H1100','#fff8c0',3,.9); soft('M-20,1150H1100','#0a1040',.6,'s5',12)
    # --- esquerda: poster da banda
    papel(26,150,262,350,-4,'url(#ysol)'); recorte('M0,0H262V350H0Z'); raios(131,214,330,'#fff2a0',16,.35); a('<rect y="160" width="262" height="190" fill="url(#ptd)" opacity=".18"/>'); C(131,196,78,'#ffe94a'); C(131,196,78,'url(#pt)',0,'opacity=".3"')
    silh(62,246,1.12,'#5a1286',2); silh(202,248,1.12,'#5a1286',3); silh(131,254,1.45,'#2a0a5a',1); F('M0,318C60,300 200,300 262,318V350H0Z','#2a0a5a'); E()
    T(131,62,'MARÉ ALTA',45,'#fff',SH,rot=-3,st='#5a1286',sw=9); T(131,342,'AO VIVO • VERÃO 2003',22,YE,VT); fimpapel(262,350); fita(56,158,74,-38,'#7ff0e0'); fita(272,140,74,34,'#ffe98a')
    # --- fotos dos inspiradores
    foto('refs/foto-carlo-acutis.jpg',314,136,184,5,'Carlo Acutis',RY); fita(420,132,80,8,'#ff9ad0')
    foto('refs/foto-chiara-badano.jpg',520,150,176,-5,'Chiara Badano',PK); fita(598,146,80,-10,'#a8f08a')
    # --- poster de filme
    papel(728,126,238,330,4,'url(#ynoi)'); recorte('M0,0H238V330H0Z')
    for _ in range(40): C(round(R0.uniform(4,234)),round(R0.uniform(4,150)),R0.choice([.8,1.2,1.8]),'#fff')
    C(119,206,58,'#ffd02e'); C(119,206,58,'url(#pt)',0,'opacity=".35"'); F('M0,236C50,212 90,232 130,220S200,214 238,230V330H0Z','#3a1470'); F('M0,262C70,244 150,270 238,250V330H0Z','#22094e'); silh(98,216,.72,'#16063a',0); silh(140,216,.7,'#16063a',3); L('M60,330L110,256M182,330L132,256','#ffd02e',3,.8); E()
    T(119,52,'A ÚLTIMA',34,YE,BW,st='#3a0a5a',sw=7); T(119,92,'FITA',46,PK,BW,st='#fff',sw=6); T(119,312,'uma história de amizade',23,'#fff',CV); fimpapel(238,330); fita(850,124,90,8,'#ffd02e')
    # --- cd colado e recorte lateral direito
    cd(1022,236,62,1,20); cd(1046,392,46,1,80)
    # --- letras recortadas
    recortes('DEUS É',300,404,62,5); recortes('FIEL',348,486,74,8); T(668,470,'1 Cor 1,9',31,'#fff',MK,rot=-6,st='#7a1a7a',sw=6)
    # --- Sagrado Coracao pop
    papel(30,528,186,240,3,YE); recorte('M0,0H186V240H0Z'); raios(93,118,220,OR,18,.75); a('<rect width="186" height="240" fill="url(#pt)" opacity=".25"/>'); E()
    for k in range(20): t=k*math.pi/10; L(f'M{93+62*math.cos(t):.1f},{124+62*math.sin(t):.1f}L{93+(76 if k%2 else 86)*math.cos(t):.1f},{124+(76 if k%2 else 86)*math.sin(t):.1f}','#fff',3)
    F('M93,74C74,58 82,46 90,32C92,44 104,48 100,34C116,52 110,64 93,74Z',OR); L('M93,74C74,58 82,46 90,32C92,44 104,48 100,34C116,52 110,64 93,74Z',OU,2.5); cruzinha(95,38,.72,'#fff',0,OU,2.5)
    vol('M93,176C36,134 40,82 72,82C84,82 91,90 93,98C95,90 102,82 114,82C146,82 150,134 93,176Z',RE,[('M120,80C160,100 140,150 93,182L150,170Z','#7a0a2a',.7,'s8'),('M62,96C54,108 56,122 62,132','#ffc0c8',.9,'s3',7)],3.4,OU); L('M50,120C70,110 80,126 96,116S124,110 137,122M52,126l-5,-7M70,117l1,-9M88,121l7,6M112,115l-2,-9M130,117l7,-6','#5a2a10',4); T(93,222,'Eu confio em Vós',25,'#7a1040',CV); fimpapel(186,240); fita(120,530,80,2,'#a8f0ff')
    # --- crucifixo no centro da composicao
    G('transform="translate(-34 40)"'); cruz(); E()
    # --- polaroides dos amigos entre os dois
    for x,y,r_,c1,c2,leg in((470,866,-7,'#8fe0ff','#4fc06a','retiro 2002!'),(516,1000,6,'#ffb0d8','#ffd86a','melhor dupla')):
        papel(x,y,118,132,r_,'#fffaf2'); rr(8,8,102,92,c1); recorte('M8,8H110V100H8Z'); F('M8,74C40,60 80,78 110,64V100H8Z',c2); C(44,56,14,'#f3c39b'); C(76,60,13,'#e9ab7f'); F('M29,56C26,32 62,32 59,56C54,46 34,46 29,56Z','#33201a'); F('M61,78C54,38 98,38 91,78L88,58C82,50 70,50 65,58Z','#3a2018'); F('M20,102C22,68 66,68 68,102Z',RE); F('M54,104C56,74 96,74 100,104Z','#f0b030'); L('M39,57v1M49,57v1M72,61v1M81,61v1',OU,3); L('M40,63q5,4 9,0M72,67q5,4 9,0',OU,1.8); E(); T(59,122,leg,20,PU,CV); fimpapel(118,132); G(f'transform="translate({x+59} {y+2})"'); rr(-6,-16,12,28,YE,3,OU,1.8); E()
    # --- prateleira laranja
    soft('M640,836H1100V870H640Z','#3a0640',.6,'s8'); 
    # radio boombox
    vol('M884,694H1096V806H884C872,806 866,798 866,786V714C866,702 872,694 884,694Z','#c9cede',[('M860,770H1100V812H860Z','#5a5f86',.7,'s8'),('M872,700H1096','#fff',.95,'s3',7)],2.8,OU); L('M890,694V668H1100',OU,13); L('M890,694V668H1100','#8f97b8',8)
    for x in(912,1058): C(x,756,35,'#3a3f63',5); C(x,756,28,'url(#ptd)'); C(x,756,28,'url(#pt)',0,'opacity=".3"'); C(x,756,12,PK,4); C(x-4,752,3,'#fff')
    rr(952,708,68,30,'#a8f060',4,OU,2.4); T(986,731,'98.7 FM',20,OU,VT); 
    for k in range(5): rr(951+k*14,778,11,12,(RY,YE,PK,GR,OR)[k],2,OU,1.4)
    # Nossa Senhora
    G('transform="translate(-22 246)"'); C(738,480,104,'url(#ysolar)',0,'opacity=".95"')
    vol('M704,560C700,520 712,480 718,452C716,428 726,412 738,412C750,412 760,428 758,452C764,480 776,520 772,560Z','#4f8fea',[('M750,410C770,470 780,520 776,562H752C756,510 750,460 750,410Z','#152a8c',.7,'s5'),('M720,440C712,490 708,520 708,556','#dff0ff',.8,'s3',6)],2.6,OU)
    F('M724,560C726,520 730,492 731,466H745C746,492 750,520 752,560Z','#fff8ee'); a('<ellipse cx="738" cy="440" rx="10.5" ry="13" fill="#f3c9a6"/>'); L('M733,440h3M740,440h3M735,447q3,2 6,0','#6a3a34',1.4); F('M725,440C726,424 750,424 751,440C750,430 744,428 738,428S726,430 725,440Z','#eef4fb'); F('M731,472L738,460L745,472L738,488Z','#f3c9a6'); L('M738,462V486','#a5604e',1.2)
    for k in range(9): t=math.pi*(1+k/8); estrela(738+30*math.cos(t),424+28*math.sin(t),4.6,YE,0,OU,1.4)
    E()
    # livros catolicos deitados e cds
    for k,(c,t,w) in enumerate(((RY,'BÍBLIA SAGRADA',122),(GR,'CATECISMO',114),(PU,'VIDA DOS SANTOS',120))): y=782-k*24; rr(742+k*3,y,w-8,24,c,3,OU,2); L(f'M{745+k*3},{y+4}h{w-16}','#fff',2,.45); T(742+k*3+(w-8)/2,y+18,t,17,'#fff3c0',VT)
    for k,(c,t) in enumerate(((PK,'hits 2001'),(OR,'louvor vol.2'),(RY,'mix da chi'))): lombada_cd(752,721-k*13-0,92,c,t)
    rr(640,806,470,24,OR,3,OU,2.8); L('M644,811H1100','#ffe0a0',3,.9); rr(640,830,470,9,'#a83a20',2,OU,2)
    # --- lado esquerdo baixo: recorte de revista e bilhete
    papel(8,800,150,188,-5,'#7ff0e0'); a('<rect width="150" height="188" fill="url(#pt)" opacity=".4"/>'); T(75,56,'FÉ',50,PK,BW,st='#fff',sw=6); T(75,86,'não sai',28,OU,MK); T(75,114,'de moda',28,OU,MK); estrela(42,152,20,YE,-10,OU,2.4); coracao(98,158,1.05,RE,12,OU,2.2); fimpapel(150,188); fita(150,806,64,38,'#ffd02e')
    # capa de revista
    papel(240,562,196,226,-4,'#1f9fe8'); recorte('M0,0H196V226H0Z'); raios(98,150,240,'#8ff0ff',14,.55); a('<rect width="196" height="226" fill="url(#pt)" opacity=".2"/>'); estrela(98,142,74,YE,8,'#fff',8); silh(76,166,.95,PU,3); silh(122,166,.95,'#c01a6a',1); E()
    T(98,46,'GIRA!',52,'#fff',SH,rot=-2,st=PK,sw=10); T(188,72,'nº 27 • R$ 3,90',16,'#fff',VT,'end',st='#123a8a',sw=4); rr(0,186,196,40,PK); T(98,213,'AMIZADE QUE LEVA A DEUS',21,'#fff',VT); fimpapel(196,226); fita(330,566,72,6,'#ffe98a')
    # ingresso, santinho e fita cassete
    G('transform="translate(690 520) rotate(-7)"'); soft('M6,10H158V84H6Z','#3a0640',.6,'s5'); F('M0,0H152V28a10,10 0 0 0 0,20V76H0V48a10,10 0 0 0 0,-20Z','#7ff0e0'); L('M0,0H152V28a10,10 0 0 0 0,20V76H0V48a10,10 0 0 0 0,-20Z',OU,2.2); G('stroke-dasharray="4 5"'); L('M112,6V70',OU,2); E(); T(56,34,'ACAMPAMENTO',22,OU,VT); T(56,58,'JOVEM 2004',23,PK,VT); cruzinha(132,38,.95,PU); E()
    papel(862,486,112,158,5,'#fff4d0'); rr(7,7,98,122,RY,4); recorte('M7,129V56C7,-6 105,-6 105,56V129Z'); raios(56,54,120,YE,16,.9); C(56,50,25,'#fff6c0'); F('M22,132C24,92 36,76 56,76S88,92 90,132Z','#8a5a34'); F('M40,86C46,98 66,98 72,86L66,76H46Z','#6b4022'); L('M50,96V130','#fff4d0',3); C(56,54,16,'#f0c49c'); F('M39,56C36,30 76,30 73,56C70,46 64,43 56,43S42,46 39,56Z','#4a2c1c'); F('M43,60C46,76 66,76 69,60C64,66 48,66 43,60Z','#4a2c1c'); L('M50,54v1M62,54v1',OU,3); F('M76,96c10,-10 18,-6 20,-2l8,-3l-7,8c-4,8 -14,8 -21,-3z','#fff'); L('M76,96c10,-10 18,-6 20,-2l8,-3l-7,8c-4,8 -14,8 -21,-3z',OU,1.6); E(); L('M7,7H105V129H7Z','#d99a20',4); T(56,151,'São Francisco',19,'#8a3a1a',CV); fimpapel(112,158); fita(922,490,56,12,'#ff9ad0')
    G('transform="translate(986 560) rotate(9)"'); soft('M4,10H104V74H4Z','#3a0640',.6,'s5'); rr(0,0,100,66,GR,6,OU,2.6); rr(9,8,82,34,'#fff8e0',3,OU,1.8); T(50,20,'p/ Carlo',13,PU,CV); rr(22,24,56,15,'#2a1030',7)
    for x in(33,67): C(x,31.5,5.5,'#fff',2)
    F('M22,66L28,50H72L78,66Z','#1c7a38'); L('M22,66L28,50H72L78,66',OU,2); E()
    L('M452,640l26,-10l-8,26M478,632c-26,30 -30,60 -14,92','#fff',5,.95); L('M694,640C704,626 720,626 728,640',YE,0.01)
    for x,y,r,c,ro in((302,398,17,YE,12),(650,640,16,'#fff',8),(1050,652,0,YE,0),(30,1046,20,YE,5),(1056,876,22,YE,12),(622,868,16,'#fff',-10)): estrela(x,y,r,c,ro,OU if c!=RY else '#fff',2.4 if c!=RY else 7)
    for x,y,s,c,ro in((1010,930,1.4,RE,-10),(452,836,.95,'#fff',10)): coracao(x,y,s,c,ro,'#fff' if c!='#fff' else OU,5 if c!='#fff' else 2.4)
    flor(640,540,.95,'#fff'); coracao(1034,474,1.2,RE,12,'#fff',5); flor(182,1040,1.0,RY); flor(1040,1040,1.15,OR); cruzinha(286,830,1.1,YE,-10,OU,4); T(1002,998,'Jesus ♥',36,'#fff',MK,rot=-8,st='#7a1a7a',sw=6)
    # adesivos no rodape
    cruzinha(596,1258,0,'#fff'); estrela(1050,1210,24,PK,10,'#fff',7); flor(30,1196,1.0,PK)
    # luzinhas coloridas
    L('M-10,46C200,140 400,120 560,64S900,120 1090,40','#5a1070',5); cs=[YE,'#7ff0ff','#fff','#b6ff7a','#ffb03a']
    for k in range(15):
        x=18+k*74; y=46+66*math.sin(min(1,x/560)*math.pi)+18*x/560 if x<560 else 64+42*math.sin((x-560)/530*math.pi)-20*(x-560)/530
        c=cs[k%5]; a(f'<circle cx="{x}" cy="{y+20:.0f}" r="46" fill="url(#ysolar)" opacity=".75"/>'); rr(x-4,y-1,8,9,'#5a1070',2); (estrela(x,y+22,16,c,8,OU,2.2) if k%2==0 else coracao(x,y+25,.85,c,0,OU,2.6)); C(x-3,y+17,2.6,'#fff')
    E()
def bubble():
    """computador antigo, visto por tras"""
    soft('M10,1618H352','#4a0a2a',.8,'s8',24)
    d='M34,1606C16,1560 18,1450 44,1404C60,1374 100,1364 176,1364C252,1364 292,1374 308,1404C334,1450 338,1560 320,1606C300,1616 54,1616 34,1606Z'
    vol(d,'#22b8d8',[('M230,1350H350V1620H250Z','#0b3a9a',.75,'s16'),('M20,1560H340V1620H20Z','#0b3a9a',.6,'s16'),('M58,1420C46,1460 44,1510 46,1550','#eaffff',.95,'s5',16),('M100,1380H230','#fff',.8,'s3',7)],3.6,OU)
    recorte(d); 
    for k in range(9): L(f'M20,{1410+k*24}C120,{1396+k*24} 230,{1396+k*24} 336,{1410+k*24}','#fff',3,.16)
    E(); vol('M96,1440C96,1424 108,1416 122,1416H230C244,1416 256,1424 256,1440V1536C256,1550 246,1558 232,1558H120C106,1558 96,1550 96,1536Z','#f4f6ff',[('M200,1410H262V1560H220Z','#8a94c4',.7,'s8'),('M112,1428H226','#fff',1,'s3',5)],2.8,OU)
    for k in range(5): L(f'M126,{1534+k*4.6}h100','#8a94c4',2.2)
    vol('M130,1364C130,1346 222,1346 222,1364L212,1378H140Z','#fff',[('M190,1350H226V1380H196Z','#8a94c4',.6,'s3')],2.8,OU)
    cruzinha(150,1476,1.35,RE,-8,OU,3); estrela(204,1466,24,YE,12,OU,2.6); coracao(178,1512,1.0,PK,8,OU,2.6); flor(68,1572,.85,YE,RE); G('transform="rotate(8 288 1500)"'); rr(262,1482,54,36,PK,18,'#fff',4); T(289,1508,'paz!',24,'#fff',CV); E()
def mesa_y():
    a(f'<rect x="-10" y="1592" width="1100" height="340" fill="url(#ydesk)"/><rect x="-10" y="1592" width="1100" height="340" fill="#7a1a2a" filter="url(#veio)" opacity=".6"/>'); rr(-10,1590,1100,15,'#ffd27a'); L('M-10,1590H1090',OU,3); L('M-10,1594H1090','#fff3c8',3,.9)
    a('<ellipse cx="575" cy="1680" rx="460" ry="70" fill="#fff0a8" opacity=".5" filter="url(#s16)"/>')
    # adesivos na mesa
    estrela(52,1880,30,PK,-12,'#fff',8); flor(1020,1872,1.4,RY); coracao(980,1770,1.5,GR,-14,'#fff',5); cruzinha(66,1772,1.35,YE,10,'#fff',7); estrela(118,1822,18,GR,14,'#fff',7); C(946,1872,24,YE,3); L('M938,1866v4M954,1866v4M934,1876q12,12 24,0',OU,3.4)
    bubble()
    # discman + cd
    G('transform="translate(96 1668)"'); soft('M-88,14C-60,44 70,44 96,10Z','#4a0a2a',.8,'s8'); vol('M-92,0C-92,-44 92,-44 92,0V12C92,52 -92,52 -92,12Z','#aab2cc',[('M20,0H100V50H40Z','#4a5080',.7,'s8')],2.8,OU); a(f'<ellipse cy="-2" rx="91" ry="33" fill="url(#yprata)" stroke="{OU}" stroke-width="2"/><ellipse cy="-4" rx="68" ry="23" fill="{RY}" stroke="{OU}" stroke-width="2"/><ellipse cy="-5" rx="58" ry="18.5" fill="url(#ycd)" opacity=".85"/><ellipse cy="-5" rx="12" ry="4.4" fill="#fff" stroke="{OU}" stroke-width="1.4"/>'); T(0,38,'DISC PLAYER',15,OU,VT); E()
    
    # mp3 player com fio
    L('M396,1650C420,1600 372,1590 366,1622C352,1690 340,1640 330,1650','#fff',7); L('M396,1650C420,1600 372,1590 366,1622C352,1690 340,1640 330,1650','#c8cce0',2)
    G('transform="translate(396 1674) rotate(-8)"'); soft('M-30,8H36V44H-26Z','#4a0a2a',.7,'s5'); vol('M-24,-46H24C30,-46 33,-43 33,-37V34C33,40 30,43 24,43H-24C-30,43 -33,40 -33,34V-37C-33,-43 -30,-46 -24,-46Z',GR,[('M10,-50H40V46H16Z','#0c5a3a',.6,'s5'),('M-26,-38V34','#d8ffd8',.9,'s3',5)],2.6,OU); rr(-23,-36,46,30,'#d8f8ff',3,OU,2); T(0,-16,'♪ 03:16',15,OU,VT); C(0,18,16,'#fff',3); C(0,18,6,GR,2.4); E()
    # biblia, terco e caneca do kit
    i0=len(o); mesa(); bl=o[i0:]; del o[i0:]
    ini=next(k for k,x in enumerate(bl) if 'M432,1642C488' in x); q=[k for k,x in enumerate(bl) if 'M978,1536' in x][0]
    G('transform="translate(18 0)"'); o.extend(bl[ini-0:q]); E(); 
    G('transform="translate(14 0)"'); o.extend(bl[q:]); E()
    # celular de abrir
    G('transform="translate(262 1650) rotate(-7)"'); soft('M-30,44H44V58H-30Z','#4a0a2a',.8,'s5'); vol('M-24,-2H24C29,-2 31,1 31,6V46C31,52 28,54 24,54H-24C-28,54 -31,52 -31,46V6C-31,1 -29,-2 -24,-2Z','#ff6ab8',[('M10,-4H36V58H14Z','#9a1a6a',.6,'s5')],2.6,OU)
    for r_ in range(3):
        for c_ in range(3): rr(-22+c_*15.5,10+r_*13,12.5,9.5,'#fff',3,OU,1.2)
    vol('M-24,-74H24C29,-74 31,-71 31,-66V-6H-31V-66C-31,-71 -28,-74 -24,-74Z','#ff4fa8',[('M12,-76H36V0H14Z','#9a1a6a',.6,'s5'),('M-25,-66V-12','#ffd8ec',.9,'s3',4)],2.6,OU); rr(-22,-63,44,42,'url(#ytela)',3,OU,2); cruzinha(0,-40,.62,'#fff'); L('M-31,-4H31',OU,4); E()
    # camera digital
    G('transform="translate(996 1694) rotate(5)"'); soft('M-64,20H76V46H-60Z','#4a0a2a',.8,'s5'); vol('M-58,-30H-30L-24,-40H14L20,-30H58C64,-30 67,-27 67,-21V26C67,33 63,36 58,36H-58C-64,36 -67,33 -67,26V-21C-67,-27 -63,-30 -58,-30Z','#c4a0f4',[('M20,-34H72V40H34Z','#4a1a8a',.65,'s8'),('M-58,-22H56','#fff',.9,'s3',5)],2.8,OU); C(6,4,28,'#eef0ff',4); C(6,4,20,'#2a2a5a',3.4); C(6,4,11,'#3a6af0'); C(0,-3,4.6,'#fff'); rr(38,-20,20,11,'#fff8c8',2,OU,1.8); T(-42,22,'3.2MP',15,'#fff',VT); E()
def luz_y():
    a('<g style="mix-blend-mode:screen"><circle cx="560" cy="640" r="700" fill="url(#ysolar)" opacity=".34"/></g><path d="M-20,300L470,-20H700L-20,900Z" fill="#fff0b0" opacity=".10" filter="url(#s16)"/><path d="M-20,1090L820,-20H930L-20,1330Z" fill="#fff0b0" opacity=".08" filter="url(#s16)"/>')
    for _ in range(46): a(f'<circle cx="{R0.uniform(20,1060):.0f}" cy="{R0.uniform(120,1560):.0f}" r="{R0.choice([1,1.4,2,2.6])}" fill="#fff6d0" opacity="{R0.uniform(.2,.6):.2f}"/>')
    a('<ellipse cx="540" cy="930" rx="1020" ry="1330" fill="url(#yvig)"/><rect width="1080" height="1920" filter="url(#grao)" opacity=".10" style="mix-blend-mode:overlay"/>')
def legenda(t1,t2,x=170,w=740,y=1744):
    """assinatura do canal: legenda em janela de computador antigo"""
    soft(f'M{x+8},{y+12}h{w}v124h{-w}Z','#3a0640',.7,'s8'); rr(x,y,w,130,'#fffaf2',12,OU,5); a(f'<path d="M{x+3},{y+38}V{y+14}C{x+3},{y+6} {x+8},{y+3} {x+14},{y+3}H{x+w-14}C{x+w-8},{y+3} {x+w-3},{y+6} {x+w-3},{y+14}V{y+38}Z" fill="url(#ycap)"/>'); L(f'M{x},{y+39}h{w}',OU,3.4); cruzinha(x+24,y+22,.62,YE); T(x+42,y+30,'carlo_e_chiara.exe',28,'#fff',VT,'start')
    for k,(c,g) in enumerate(((YE,'M-5,4h10'),('#7ff0e0','M-5,-5h10v10h-10z'),(PK,'M-5,-5l10,10M5,-5l-10,10'))): X=x+w-94+k*32; rr(X-12,y+9,24,23,c,5,OU,2.4); G(f'transform="translate({X} {y+20.5})"'); L(g,OU,2.6); E()
    a(f'<text x="{x+w/2}" y="{y+103}" text-anchor="middle" font-family="Montserrat" font-weight="800" font-size="51" fill="{OU}">{t1}<tspan fill="#e0217f">{t2}</tspan></text>')
