# Sala do Mapa da Central 99. python3 serie/central.py -> edicao/build/central.svg
exec(open('elenco.py').read()); r_=random.Random(12); HORA='02:14'; POSES['mapa']={'e':POSES['solto']['e'],'d':((262,476),(318,338),'aponta',6,-1,0)}
EXPR['m_c']=ex('reta',1.1,.95,9,-2,(-4,2),(-6,-2),r=4); EXPR['m_h']=ex('torta',.8,.6,-10,1,(3,8),(-13,8),r=-3)
def tx(x,y,t,z,c,f='VT323',an='middle',w=400,e=''): a(f'<text x="{x}" y="{y}" text-anchor="{an}" font-family="{f}" font-weight="{w}" font-size="{z}" fill="{c}" {e}>{t}</text>')
def ret(x,y,w,h,c,r=0,s='',lw=0,e=''): a(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{c}"'+(f' stroke="{s}" stroke-width="{lw}"' if s else '')+f' {e}/>')
def halo(x,y,rx,ry,g,op=1): a(f'<ellipse cx="{x}" cy="{y}" rx="{rx}" ry="{ry}" fill="url(#z{g})" opacity="{op}" style="mix-blend-mode:screen"/>')
K='#0a0720'
a('<defs>')
for i,c0,c1 in(('gc','#8ff4ff','#2a7cff'),('gr','#ff6a6a','#ff1a3a'),('go','#ffe09a','#ff9a30'),('gv','#b48aff','#5a2aff')): a(f'<radialGradient id="z{i}"><stop offset="0" stop-color="{c0}" stop-opacity=".85"/><stop offset=".4" stop-color="{c1}" stop-opacity=".3"/><stop offset="1" stop-color="{c1}" stop-opacity="0"/></radialGradient>')
a('<linearGradient id="zpr" x2="0" y2="1"><stop offset="0" stop-color="#0d0b2c"/><stop offset=".5" stop-color="#221c56"/><stop offset="1" stop-color="#0c0a28"/></linearGradient><linearGradient id="zmp" x2="0" y2="1"><stop offset="0" stop-color="#071a4a"/><stop offset="1" stop-color="#0a2a6a"/></linearGradient><linearGradient id="zms" x2="0" y2="1"><stop offset="0" stop-color="#3b3472"/><stop offset=".12" stop-color="#262050"/><stop offset="1" stop-color="#0c0926"/></linearGradient><linearGradient id="zcz" x2="0" y2="1"><stop offset="0" stop-color="#cfc8dc"/><stop offset="1" stop-color="#6a6288"/></linearGradient><radialGradient id="zvg" cy=".5" r=".8"><stop offset=".5" stop-color="#04021a" stop-opacity="0"/><stop offset="1" stop-color="#04021a" stop-opacity=".85"/></radialGradient><pattern id="zsc" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="2" fill="#00001a" opacity=".28"/></pattern>')
for i,dx in(('lc',-9),('lh',9)): a(f'''<filter id="{i}" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feColorMatrix in="SourceGraphic" values=".74 0 0 0 0  0 .76 0 0 .01  0 0 .92 0 .05  0 0 0 1 0" result="g"/><feOffset in="SourceAlpha" dx="{dx}" dy="10" result="o"/><feComposite in="SourceAlpha" in2="o" operator="out" result="b"/><feGaussianBlur in="b" stdDeviation="5"/><feComposite in2="SourceAlpha" operator="in" result="b"/><feFlood flood-color="#7fe8ff" flood-opacity=".75"/><feComposite in2="b" operator="in" result="l"/>
<feOffset in="SourceAlpha" dx="{-dx*1.1}" dy="-3" result="o"/><feComposite in="SourceAlpha" in2="o" operator="out" result="b"/><feGaussianBlur in="b" stdDeviation="8"/><feComposite in2="SourceAlpha" operator="in" result="b"/><feFlood flood-color="{'#ffb050' if i=='lc' else '#ff5a6a'}" flood-opacity=".6"/><feComposite in2="b" operator="in" result="l2"/><feMerge><feMergeNode in="g"/><feMergeNode in="l"/><feMergeNode in="l2"/></feMerge></filter>''')
a('</defs>'); ret(0,0,1080,1920,'url(#zpr)')
# teto: dutos, vigas e luz de alerta
for y,h,c in((0,60,'#0a0822'),(78,26,'#2c265e'),(112,16,'#1c1846')): ret(-10,y,1100,h,c,0,K,5)
for x in range(60,1080,190): ret(x,54,30,86,'#3a3270',5,K,5)
for x in range(-20,1100,60): L(f'M{x},140V1400','#0d0a2e',3,.5)
# arquivo com gavetas (esquerda) e corredor da capela (direita)
def gavetas(x,y,w,n,h=74):
    ret(x-8,y-10,w+16,n*h+20,'#191340',6,K,6)
    for k in range(n):
        yy=y+k*h; ab=k==4; ret(x,yy,w,h-8,'#4a3f86' if not ab else '#5f52a4',5,K,4); ret(x,yy,w,8,'#7a6cc0',4,'',0,'opacity=".6"'); ret(x+w/2-26,yy+20,52,24,'#e9e2f4',3,K,3); tx(x+w/2,yy+39,f'{k*11+1:03d}',22,'#2a1f55'); L(f'M{x+w/2-20},{yy+54}h40','#d9a63c',6)
        if r_.random()<.55 or ab: ret(x+4,yy+h-12,w-8,6,'#ffd27a',2); halo(x+w/2,yy+h-8,w*.8,34,'go',.55)
gavetas(14,214,116,13)
ret(942,290,150,960,'#0d0826',0,K,8); AR='M956,1250V470Q956,392 1017,380Q1078,392 1078,470V1250Z'; a(f'<path d="{AR}" fill="#3a1a34" stroke="{K}" stroke-width="7"/>'); halo(1017,800,150,420,'go',1); halo(1017,900,90,160,'go',.8)
L('M1017,520V700M985,570H1049',K,18); L('M1017,520V700M985,570H1049','#e8bb4c',10)
ret(972,960,90,290,'#5a3428',0,K,5); ret(964,944,106,26,'#f2eadc',3,K,4); ret(987,852,60,92,'#e8bb4c',8,K,5); ret(995,861,44,74,'#c8902c',5); L('M1017,874V922M1003,890H1031','#fff0b4',5)
L('M976,404V716','#d9a63c',3); a(f'<path d="M962,716H990L985,756H967Z" fill="#ff2a3a" stroke="{K}" stroke-width="4"/>'); halo(976,736,90,90,'gr',1); halo(976,736,34,34,'gr',1)
tx(1017,350,'CAPELA',36,'#ffd79a')
# telao do mapa
ret(150,176,780,800,'#171238',22,K,9); ret(162,188,756,776,'#3a3274',16); ret(180,206,720,740,'url(#zmp)',8,K,5)
a('<clipPath id="tm"><rect x="183" y="209" width="714" height="734" rx="7"/></clipPath><g clip-path="url(#tm)">')
for k in range(0,740,37): L(f'M180,{206+k}H900M{180+k},206V946','#3a8aff',1.4,.22)
R1=random.Random(5); rios='M150,860C300,780 330,700 460,690S640,560 720,470S860,380 940,340'; L(rios,'#1c5ad8',34,.55); L(rios,'#5ab8ff',3,.6)
for d in('M180,330C340,360 420,300 560,340S760,300 900,250','M240,206C260,360 340,480 330,620S400,820 380,946','M560,206C520,380 600,520 640,640S700,820 760,946','M180,540C320,520 420,560 560,540S780,600 900,580','M760,206C740,330 800,440 900,470','M180,760C300,800 520,850 900,780'): L(d,'#2f86ff',5,.55); L(d,'#9ad8ff',1.6,.7)
for _ in range(120):
    x,y=R1.uniform(186,880),R1.uniform(212,930); w,h=R1.uniform(12,40),R1.uniform(10,32); ret(round(x),round(y),round(w),round(h),'#2a7cff',2,'',0,f'opacity="{R1.uniform(.07,.2):.2f}"')
for _ in range(430):
    x,y=R1.uniform(190,890),R1.uniform(300,936)
    if math.hypot(x-598,y-560)<74: continue
    q=R1.random(); C(round(x,1),round(y,1),round(R1.uniform(1.6,4.4),1),'#fff3c4' if q<.5 else '#8ff4ff' if q<.9 else '#ffd27a',0)
for _ in range(26): halo(R1.uniform(200,880),R1.uniform(310,930),26,26,'go' if R1.random()<.6 else 'gc',.8)
halo(598,560,190,190,'gr',.95)
for q,op in((26,1),(50,.8),(78,.5),(110,.25)): a(f'<circle cx="598" cy="560" r="{q}" fill="none" stroke="#ff4a5e" stroke-width="5" opacity="{op}"/>')
C(598,560,11,'#ffe0e0',0); L('M598,430V486M598,634V690M468,560H524M672,560H728','#ff4a5e',5)
ret(183,209,714,78,'#0a1238',0,'',0,'opacity=".85"'); tx(206,264,'CENTRAL 99',58,'#fff',an='start'); tx(876,262,'1 LUZ FORA DO MAPA',42,'#ff6a7a',an='end')
a('</g>'); ret(183,209,714,734,'url(#zsc)',7); a('<path d="M190,214H560L330,940H190Z" fill="#fff" opacity=".045"/>')
# janela do caso
L('M598,586L598,690','#ff4a5e',4); ret(424,700,452,226,'#04021a',12,'',0,'opacity=".55"'); ret(414,690,452,226,'#120a30',12,'#ff4a5e',5); ret(417,693,446,52,'#c8203e',8); tx(434,732,'CASO 001',44,'#fff',an='start'); tx(846,732,'ABERTO',40,'#ffd0d6',an='end')
for k,(p,v,c) in enumerate((('NOME','Caio, 26','#fff'),('HORA','02:00, toda noite','#fff'),('MOTIVO','ACESSO RESTRITO','#ffd27a'))): tx(436,786+k*46,p,38,'#8a9ae0',an='start'); tx(560,786+k*46,v,42,c,an='start')
halo(540,560,640,560,'gc',.34)
# luz de alerta giratoria
a('<path d="M96,176L-200,520V120ZM96,176L700,60V0H330Z" fill="#ff2a44" opacity=".16" filter="url(#s8)"/>'); ret(66,150,60,18,'#2c265e',4,K,4); a(f'<path d="M72,168Q72,206 96,206Q120,206 120,168Z" fill="#ff3a50" stroke="{K}" stroke-width="4"/>'); halo(96,186,150,130,'gr',1)
# bancada de monitores atras dos dois
def tubo_tv(x,y,w,h,f,c='#a9a2c4',g='gc'):
    ret(x,y,w,h,'url(#zcz)',16,K,6); ret(x+14,y+12,w-28,h-46,'#06102e',12,K,5); a(f'<g transform="translate({x+14} {y+12})">'); f(w-28,h-46); E(); ret(x+14,y+12,w-28,h-46,'url(#zsc)',12); C(x+w-26,y+h-17,5,'#7dff9a',2); L(f'M{x+20},{y+h-17}h{w*.4:.0f}','#4a4268',5); halo(x+w/2,y+h/2,w*.8,h*.7,g,.5)
def onda(w,h): L('M8,'+f'{h/2}'+''.join(f'L{8+k*(w-16)/24:.0f},{h/2+math.sin(k*1.7)*h*.32*math.sin(k/24*math.pi):.0f}' for k in range(25)),'#7dff9a',4)
def linhas(w,h): [L(f'M12,{16+k*17}h{(w-24)*u:.0f}','#8ff4ff' if k%3 else '#ffd27a',5,.85) for k,u in enumerate((.8,.5,.9,.35,.7,.6)) if 16+k*17<h-6]
def barras(w,h): [ret(12+k*18,h-10-v*h*.7,11,v*h*.7,'#ff5a6e' if v>.8 else '#5ab8ff',2) for k,v in enumerate((.3,.5,.42,.7,.55,.95,.35,.6)) if 12+k*18<w-16]
def rua(w,h): ret(3,3,w-6,h-6,'#0c1440',8); a(f'<path d="M{w*.2},{h}L{w*.45},{h*.5}H{w*.6}L{w*.95},{h}Z" fill="#22306a"/><rect x="{w*.1}" y="{h*.22}" width="{w*.3}" height="{h*.4}" fill="#2c2050"/><rect x="{w*.2}" y="{h*.34}" width="{w*.08}" height="{h*.14}" fill="#ffd27a"/>'); ret(w*.52,h*.56,w*.24,h*.17,'#8f98c0',5); tx(w-8,22,'02:00',26,'#ff6a7a',an='end')
ret(-20,1190,1120,60,'#2a2358',0,K,6)
for x,y,w,h,f,g in((10,1040,170,160,barras,'gv'),(424,1010,232,190,rua,'gc')): tubo_tv(x,y,w,h,f,g=g)
for d in('M120,1250C160,1330 260,1300 300,1420','M540,1250C520,1330 600,1340 580,1460','M960,1250C920,1330 860,1310 830,1420'): L(d,K,12); L(d,'#4a3f86',6)
# os dois
G('filter="url(#lh)"'); figura('chiara','m_h','cruza',806,1036,.93); E()
G('filter="url(#lc)"'); figura('carlo','m_c','mapa',256,1016,.95); E()
# mesa da frente
ret(-20,1560,1120,400,'url(#zms)',0,K,8); L('M0,1570H1080','#8a7ce0',6,.7)
def teclado(x,y,w,ro):
    a(f'<g transform="translate({x} {y}) rotate({ro})">'); ret(0,8,w,92,K,12,'',0,'opacity=".5"'); ret(0,0,w,88,'url(#zcz)',12,K,5)
    for l in range(4):
        for k in range(int((w-24)//24)): ret(13+k*24,10+l*18,19,13,'#f0ecf8' if (k*7+l*3)%11 else '#ff5a6e',3,'#4a4268',1.6)
    E()
teclado(70,1650,372,-3)
# monitor de tubo de costas + luz da tela
a(f'<path d="M-40,1500Q-40,1440 30,1436H190Q246,1440 250,1500L262,1640H-40Z" fill="url(#zcz)" stroke="{K}" stroke-width="7"/>'); [L(f'M{0+k*4},{1476+k*22}H{212+k*2}','#4a4268',7,.8) for k in range(5)]; ret(60,1598,110,34,'#fff6d8',4,K,4); tx(115,1625,'CARLO',30,'#2a1f55'); halo(270,1500,250,170,'gc',.75)
# pasta do caso com foto
a(f'<g transform="translate(560 1626) rotate(4)">'); ret(6,12,400,206,K,10,'',0,'opacity=".5"'); a(f'<path d="M0,0H130L150,-26H270L286,0H400V200H0Z" fill="#d9a860" stroke="{K}" stroke-width="6"/>'); ret(20,16,250,168,'#f6f1e4',4,K,4); [L(f'M40,{70+k*24}h{u}','#8a7fa8',6,.8) for k,u in enumerate((190,150,200,110))]; tx(40,52,'CASO 001',44,'#c8203e',an='start'); a('<g transform="translate(262 20) rotate(9)">'); ret(0,0,118,140,'#fff',3,K,4); ret(9,9,100,98,'#0c1440',2); a('<path d="M20,107L46,62H66L104,107Z" fill="#22306a"/>'); ret(56,66,34,20,'#8f98c0',5); tx(59,130,'02:00',28,'#2a1f55'); L('M52,-14V22','#8a94b8',7); E(); E()
# telefone vermelho, disquetes, caneca
for k,c in enumerate(('#3a7cff','#ff9a34','#2fb47a')): a(f'<g transform="translate({478+k*8} {1776-k*18}) rotate({-14+k*9})">'); ret(-44,-44,88,88,c,7,K,5); ret(-24,-44,48,30,'#dfe3f0',3,K,3); ret(-30,4,60,40,'#fff',3,K,3); E()
a(f'<g transform="translate(958 1520)"><path d="M-46,0H46L38,104Q0,118 -38,104Z" fill="#1f7a7a" stroke="{K}" stroke-width="6"/><path d="M44,20Q88,24 74,62Q62,82 40,78" fill="none" stroke="{K}" stroke-width="20"/><path d="M44,20Q88,24 74,62Q62,82 40,78" fill="none" stroke="#1f7a7a" stroke-width="9"/><ellipse rx="46" ry="12" fill="#3a1c14" stroke="{K}" stroke-width="5"/></g>'); tx(954,1590,'99',46,'#fff')
halo(690,1680,360,180,'go',.35); halo(960,1700,240,240,'gr',.3)
ret(0,0,1080,1920,'url(#zvg)')
for _ in range(50): C(round(r_.uniform(140,940)),round(r_.uniform(300,1500)),round(r_.uniform(1,2.6),1),'#bfe8ff',0)
a('<rect width="1080" height="1920" filter="url(#grao)" opacity=".09" style="mix-blend-mode:overlay"/></svg>'); open('edicao/build/central.svg','w').write('\n'.join(o))
