# cenario "premium": quarto-estudio a noite
R0=Random(21)
lg('dob',(0,'#12020c',.75),(.3,'#ff9a86',.32),(.5,'#ffb79c',.12),(1,'#12020c',.8),v='x1="0" y1="0" x2="1" y2="0"')
lg('cil',(0,'#08041a',.6),(.28,'#fff',.26),(.45,'#fff',.05),(1,'#08041a',.62),v='x1="0" y1="0" x2="1" y2="0"')
lg('ouro',(0,'#7d4d16',1),(.25,'#ffdf8f',1),(.5,'#c98a2e',1),(1,'#5e3410',1),v='x1="0" y1="0" x2="1" y2="0"'); lg('tb',(0,'#c98350',1),(.18,'#8d5031',1),(1,'#4d2822',1))
lg('ceu',(0,'#0a1036',1),(.45,'#1f3a80',1),(.8,'#5474c4',1),(1,'#c79ab0',1)); lg('par',(0,'#171a44',1),(.5,'#33306a',1),(1,'#1d1838',1)); lg('neb',(0,'#8aa3e6',0),(1,'#a9b4e6',.6))
rg('vela',(0,'#fff6cf',1),(.2,'#ffcf70',.6),(1,'#ff9a3a',0)); lg('ped',(0,'#5b6596',1),(1,'#262c58',1)); lg('gb',(0,'#0a0720',.8),(1,'#0a0720',0)); lg('gr',(0,'#0a0720',0),(1,'#0a0720',.7),v='x1="0" y1="0" x2="1" y2="0"')
a('<filter id="nuv" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".006 .016" numOctaves="5" seed="12"/><feColorMatrix values="0 0 0 0 .72  0 0 0 0 .78  0 0 0 0 .98  0 0 0 3.2 -1.5"/><feComposite in2="SourceGraphic" operator="in"/></filter>')
a('<filter id="reb" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="4" seed="4"/><feColorMatrix values="0 0 0 0 .03  0 0 0 0 .02  0 0 0 0 .12  0 0 0 2.6 -1.1"/><feComposite in2="SourceGraphic" operator="in"/></filter>')
a('<filter id="ven" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".12 .006" numOctaves="4" seed="9"/><feColorMatrix values="0 0 0 0 .1  0 0 0 0 .03  0 0 0 0 .05  0 0 0 3.2 -1.4"/><feComposite in2="SourceGraphic" operator="in"/></filter>')
OU='#1a0e22'
def madeira(x,y,w,h,vert=False,r=2):
    a(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="url(#{"ouro" if False else "tb"})" stroke="{OU}" stroke-width="2.5"/><rect x="{x}" y="{y}" width="{w}" height="{h}" fill="#000" filter="url(#{"ven" if vert else "veio"})" opacity=".7"/>')
    if vert: a(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="url(#cil)"/>')
    else: a(f'<rect x="{x+2}" y="{y+2}" width="{w-4}" height="2.5" fill="#ffc890" opacity=".7"/>')
def janela():
    clip('jw','M48,250H478V860H48Z'); G('clip-path="url(#jw)"'); a('<rect x="48" y="250" width="430" height="610" fill="url(#ceu)"/>')
    for _ in range(130): a(f'<circle cx="{R0.uniform(50,476):.0f}" cy="{R0.uniform(252,600):.0f}" r="{R0.choice([.7,.9,1.2,1.8])}" fill="#fff" opacity="{R0.uniform(.3,1):.2f}"/>')
    C(178,392,230,'url(#mg)'); a('<circle cx="178" cy="392" r="56" fill="#f7f2dc"/>'); clip('lua','M122,392a56,56 0 1 0 112,0a56,56 0 1 0 -112,0Z'); G('clip-path="url(#lua)"'); a('<rect x="118" y="332" width="120" height="120" fill="#000" filter="url(#reb)" opacity=".45"/>')
    for x,y,r in[(158,376,13),(196,410,17),(190,366,8),(166,418,8),(212,384,6),(146,400,6)]: a(f'<circle cx="{x}" cy="{y}" r="{r}" fill="#b9b7ac" opacity=".55" filter="url(#s3)"/>')
    soft('M210,330C250,370 250,420 200,452L260,460V320Z','#53609c',.55,'s8'); E()
    a('<rect x="48" y="300" width="430" height="360" fill="#000" filter="url(#nuv)" opacity=".5"/>')
    # morros e cidade em camadas
    F('M40,690C110,640 170,665 230,640S380,610 480,650V870H40Z','#3b4f94',.9)
    for cam,(cor,y0,l,fr) in enumerate([('#33458a',690,30,.3),('#253472',725,44,.4),('#18224f',775,58,.45)]):
        x=36
        while x<486:
            w=R0.randint(l-10,l+14); h=R0.randint(20,85)+cam*8; y=y0-h
            if R0.random()<.5: F(f'M{x-3},{y}L{x+w/2},{y-R0.randint(14,26)}L{x+w+3},{y}Z',cor)
            else: a(f'<rect x="{x+6}" y="{y-12}" width="{w*.3:.0f}" height="12" fill="{cor}"/>')
            a(f'<rect x="{x}" y="{y}" width="{w}" height="300" fill="{cor}"/>'); L(f'M{x+w},{y}V860','#0c1238',1.5,.6); L(f'M{x},{y}H{x+w}','#7d95dc',1.6,.5)
            for yy in range(int(y)+9,850,15):
                for xx in range(int(x)+6,int(x+w)-7,11):
                    if R0.random()<fr: a(f'<rect x="{xx}" y="{yy}" width="5" height="8" fill="{R0.choice(["#ffd27a","#ffb95c","#fff0b8"])}" opacity="{R0.uniform(.55,1):.2f}"/>')
            x+=w+1
        a(f'<rect x="48" y="{y0-50}" width="430" height="170" fill="url(#neb)" opacity="{.42-.1*cam}"/>')
    # igreja iluminada
    C(362,650,150,'url(#glow)',0,'opacity=".45"')
    for x in(306,392):
        a(f'<rect x="{x}" y="566" width="44" height="320" fill="url(#ped)" stroke="{OU}" stroke-width="2"/>'); F(f'M{x-5},566L{x+22},476L{x+49},566Z','#39427a'); L(f'M{x-5},566L{x+22},476L{x+49},566Z',OU,2); F(f'M{x+22},476L{x+49},566H{x+26}Z','#151b45',.6); L(f'M{x+22},478v-26M{x+13},460h18','#ffe2a0',3)
        for yy in(584,640): F(f'M{x+13},{yy+36}V{yy+14}C{x+13},{yy} {x+31},{yy} {x+31},{yy+14}V{yy+36}Z','#ffd27a'); L(f'M{x+22},{yy+4}V{yy+36}M{x+13},{yy+20}h18','#7a4a2a',1.6)
        for yy in range(576,860,12): L(f'M{x+2},{yy}h40','#1c2350',.9,.6)
    a(f'<rect x="350" y="610" width="42" height="280" fill="#4b5689"/>'); F('M346,612L371,572L396,612Z','#2c3569'); C(371,642,15,'#ffcf78',2)
    for k in range(8): L(f'M371,642L{371+14*math.cos(k*math.pi/4):.1f},{642+14*math.sin(k*math.pi/4):.1f}','#8a3f4a',1.6)
    F('M356,730V692C356,672 386,672 386,692V730Z','#ffb95c'); soft('M306,566V860','#ffd9a0',.5,'s3',5)
    a('<rect x="48" y="250" width="430" height="610" fill="#a9c4ff" opacity=".05"/>'); F('M60,250H180L48,520V290Z','#dce8ff',.07); F('M300,250H350L120,860H66Z','#dce8ff',.06); E()
    # esquadria
    for x,y,w,h,v in[(252,250,22,610,1),(48,530,430,22,0),(30,232,20,646,1),(476,232,20,646,1),(30,232,466,22,0),(14,858,500,30,0)]: madeira(x,y,w,h,v)
    soft('M54,256H474','#05031a',.7,'s5',10); soft('M56,556H250M276,556H474','#05031a',.5,'s3',6)
def cortina(A,B,n,cor):
    F(between(A,B),cor)
    for k in range(n):
        t0,t1=k/n,(k+1)/n; j=R0.uniform(-.25,.25)/n; F(between(mix(A,B,max(0,t0+j)),mix(A,B,min(1,t1+j))),'url(#dob)',.95)
    U[0]+=1; clip(f'ct{U[0]}',between(A,B)); G(f'clip-path="url(#ct{U[0]})"'); F(between(A,B),'#000',.3,'filter="url(#tec)"')
    for dy in(0,9): L('M%g,%gC%g,%g %g,%g %g,%g'%(A[3][0]-10,A[3][1]-26-dy,A[3][0]+20,A[3][1]-20-dy,B[3][0]-20,B[3][1]-20-dy,B[3][0]+10,B[3][1]-26-dy),'#f0c25c',3 if dy else 5,.85)
    E(); L(between(A,B),OU,2.5)
def livro(x,y,w,h,c,inc=0):
    G(f'transform="rotate({inc} {x+w} {y})"'); a(f'<rect x="{x}" y="{y-h}" width="{w}" height="{h}" rx="2.5" fill="{c}" stroke="{OU}" stroke-width="2"/>')
    for q in(.1,.16,.82,.88): a(f'<rect x="{x+1}" y="{y-h+h*q:.1f}" width="{w-2}" height="2.2" fill="#f0c668" opacity=".85"/>')
    t=R0.randint(0,3)
    if t==0: a(f'<rect x="{x+w*.2:.1f}" y="{y-h*.72:.1f}" width="{w*.6:.1f}" height="{h*.3:.1f}" rx="2" fill="#f4e2b4" opacity=".85"/>'); L(f'M{x+w/2},{y-h*.68:.1f}v{h*.22:.1f}','#5a3a2a',1.6)
    elif t==1: L(f'M{x+w/2},{y-h*.7:.1f}v{h*.3:.1f}M{x+w*.28:.1f},{y-h*.6:.1f}h{w*.44:.1f}','#f0c668',2.4)
    else:
        for k in range(R0.randint(4,8)): L(f'M{x+w*.35:.1f},{y-h*.7+k*6:.1f}h{w*R0.uniform(.15,.35):.1f}','#f4dfa6',1.6,.8)
    a(f'<rect x="{x}" y="{y-h}" width="{w}" height="{h}" rx="2.5" fill="url(#cil)"/>'); a(f'<rect x="{x}" y="{y-h}" width="{w}" height="{h}" fill="#000" filter="url(#tec)" opacity=".28"/>'); L(f'M{x+2},{y-h+1.5}h{w-4}','#ffe9c0',1.6,.55); E()
def folha(x,y,an,t,c):
    G(f'transform="translate({x} {y}) rotate({an}) scale({t})"'); F('M0,0C-13,-16 -12,-40 0,-58C12,-40 13,-16 0,0Z',c); F('M0,0C13,-16 12,-40 0,-58Z','#0b2b24',.4); L('M0,0V-52M0,-14l7,-7M0,-26l7,-7M0,-14l-7,-7M0,-26l-7,-7M0,-38l5,-6M0,-38l-5,-6','#bfe39a',1.1,.6); L('M0,0C-13,-16 -12,-40 0,-58C12,-40 13,-16 0,0Z','#0c1d22',1.6); E()
def estante():
    a('<rect x="664" y="150" width="440" height="690" fill="#24133a"/><rect x="664" y="150" width="440" height="690" fill="#000" filter="url(#ven)" opacity=".8"/>')
    cs=['#7d2740','#28527a','#b9792e','#2c635e','#5a3b7e','#9c4530','#c9b483','#3a4a24','#1f2f5c','#8f5a34']
    for y,ini,fim in((330,700,880),(560,800,1100),(790,700,930)):
        x=ini
        while x<fim:
            w=R0.randint(17,36); h=R0.randint(108,160)
            if x+w>fim: break
            livro(x,y,w,h,R0.choice(cs)); x+=w+.5
        if y!=560: livro(x+16,y,24,132,R0.choice(cs),9)
        a(f'<rect x="684" y="{y-196}" width="420" height="60" fill="url(#gb)"/>')
    # planta
    vol('M962,276H1046L1034,330H974Z','#b9603c',[('M1010,270H1060V340H1010Z','#4a1a24',.7,'s8'),('M976,284L984,324','#ffc79a',.8,'s3',6)],2.5,OU); a(f'<rect x="956" y="268" width="96" height="14" rx="4" fill="#cd7448" stroke="{OU}" stroke-width="2.5"/>')
    for k in range(34): an=R0.uniform(-88,88); folha(1004+an*.3,270-R0.uniform(0,46),an+R0.uniform(-14,14),R0.uniform(.75,1.25),R0.choice(['#2f7a58','#3f9468','#266650','#5aa873']))
    # Nossa Senhora
    C(738,480,96,'url(#glow)',0,'opacity=".45"')
    vol('M704,560C700,520 712,480 718,452C716,428 726,412 738,412C750,412 760,428 758,452C764,480 776,520 772,560Z','#5f93cf',[('M750,410C770,470 780,520 776,562H752C756,510 750,460 750,410Z','#152454',.75,'s5'),('M720,440C712,490 708,520 708,556','#dff0ff',.8,'s3',6)],2.4,OU)
    F('M724,560C726,520 730,492 731,466H745C746,492 750,520 752,560Z','#f6efe2'); a('<ellipse cx="738" cy="440" rx="10.5" ry="13" fill="#f0c9a6"/>'); L('M733,440h3M740,440h3M735,447q3,2 6,0','#6a3a34',1.4); F('M725,440C726,424 750,424 751,440C750,430 744,428 738,428S726,430 725,440Z','#eef4fb'); F('M731,472L738,460L745,472L738,488Z','#f0c9a6'); L('M738,462V486','#a5604e',1.2); L('M722,470C726,500 726,530 720,556M754,470C750,500 750,530 756,556','#2f5c9c',2,.8); L('M716,412C722,398 754,398 760,412','#ffdf8f',3)
    a(f'<rect x="700" y="554" width="76" height="8" rx="3" fill="url(#ouro)" stroke="{OU}" stroke-width="1.5"/>')
    # foto dos amigos e vela
    a(f'<rect x="968" y="686" width="96" height="104" rx="3" fill="url(#ouro)" stroke="{OU}" stroke-width="2.5"/><rect x="979" y="697" width="74" height="82" fill="#f2c98e"/>'); F('M979,752C1000,736 1030,744 1053,730V779H979Z','#5c8a6a'); C(1003,738,10,'#f0c49c'); C(1029,742,9.5,'#f0c49c'); F('M991,738C990,722 1016,722 1015,738C1008,730 998,730 991,738Z','#33201a'); F('M1018,752C1014,726 1044,726 1040,752C1036,738 1022,738 1018,752Z','#4a2a1c'); F('M988,779C988,754 1018,754 1018,779Z','#b22a34'); F('M1016,779C1016,758 1044,758 1044,779Z','#e9ae33'); F('M979,697H1010L985,779H979Z','#fff',.18)
    for y in(330,560,790): madeira(664,y,440,24); a(f'<rect x="684" y="{y+24}" width="420" height="46" fill="url(#gb)"/>')
    madeira(660,138,22,706,True); a('<rect x="664" y="140" width="440" height="700" fill="url(#gr)" opacity=".7"/>')
def cruz():
    soft('M596,600V800M540,672H648','#05031a',.7,'s8',22)
    madeira(572,590,24,210,True,3); madeira(528,644,112,24,False,3)
    F('M582,632C579,632 578,636 579,640C570,650 552,650 537,650L537,655C556,657 572,658 577,664L578,700L575,738L579,760H589L592,738L589,700L591,664C596,658 612,657 631,655V650C616,650 598,650 589,640C590,636 588,632 584,632Z','url(#ouro)'); L('M582,632C579,632 578,636 579,640C570,650 552,650 537,650L537,655C556,657 572,658 577,664L578,700L575,738L579,760H589L592,738L589,700L591,664C596,658 612,657 631,655V650C616,650 598,650 589,640C590,636 588,632 584,632Z','#3a1c10',1.6); L('M577,690C582,698 588,698 591,690M583,666v18','#6a3c14',1.8); a('<rect x="574" y="598" width="20" height="13" fill="#f4e2b4" stroke="#3a1c10" stroke-width="1"/>')
def luminaria():
    L('M-10,60C200,190 420,160 560,92S900,190 1090,64','#07051a',4)
    for k in range(17):
        x=24+k*66; y=(lambda t:(1-t)**3*60+3*(1-t)**2*t*190+3*(1-t)*t*t*160+t**3*92)(max(0,min(1,(x+10)/570))) if x<560 else 92+math.sin((x-560)/530*math.pi)*40-(x-560)*.03
        C(x,round(y+16),54,'url(#glow)',0,'opacity=".7"'); a(f'<rect x="{x-4}" y="{y-1:.0f}" width="8" height="8" fill="#2a1a2a"/><ellipse cx="{x}" cy="{y+16:.0f}" rx="8" ry="10.5" fill="#fff1c2" stroke="#c98a3a" stroke-width="1.5"/>')
    a('<path d="M516,392L130,1620H1040L650,392Z" fill="url(#cone)" opacity=".55" filter="url(#s16)"/>')
    L('M583,0V282','#07051a',5); L('M581,0V282','#8a7aa0',1.2,.7); a(f'<rect x="570" y="270" width="26" height="26" rx="5" fill="url(#ouro)" stroke="{OU}" stroke-width="2.5"/>')
    d='M583,290C528,300 503,346 494,392H672C663,346 638,300 583,290Z'; F(d,'url(#ouro)'); clip('lum',d); G('clip-path="url(#lum)"'); soft('M640,290C670,330 680,370 676,400H620C640,370 646,330 610,296Z','#3a1a0c',.7,'s8'); soft('M528,384C532,350 546,322 566,306','#fff6d8',.95,'s3',9); a('<rect x="490" y="285" width="190" height="110" fill="#000" filter="url(#reb)" opacity=".3"/>'); E(); L(d,OU,3)
    a(f'<ellipse cx="583" cy="393" rx="89" ry="13" fill="#fff4cf" stroke="#7d4d16" stroke-width="4"/>'); C(583,404,300,'url(#glow)',0,'opacity=".75"')
def fundo():
    a('<rect width="1080" height="1920" fill="#14183f"/>'); G('filter="url(#foco)"')
    a('<rect x="-20" y="-20" width="1120" height="1960" fill="url(#par)"/><rect x="-20" y="-20" width="1120" height="1960" fill="#000" filter="url(#reb)" opacity=".55"/>')
    for x in range(-10,1100,54):
        if x%108: continue
    for k in range(9): # filetes de papel de parede
        for j in range(16):
            x=22+k*132+(66 if j%2 else 0); y=40+j*98; L(f'M{x},{y+16}V{y-16}M{x-9},{y-4}H{x+9}','#8d86c9',1.8,.17); L(f'M{x-22},{y}Q{x},{y-34} {x+22},{y}Q{x},{y+34} {x-22},{y}Z','#8d86c9',1.4,.13)
    soft('M583,420C760,520 820,900 780,1200H380C340,900 400,520 583,420Z','#e89a5c',.32,'s16')
    # lambri de madeira
    a('<rect x="-20" y="1130" width="1120" height="600" fill="#3a2034"/>')
    for x in range(-20,1100,92): madeira(x,1150,88,560,True)
    madeira(-20,1126,1120,28); a('<rect x="-20" y="1154" width="1120" height="560" fill="#140a2a" opacity=".45"/>')
    soft('M640,150V850M20,900H520','#05031a',.55,'s16',34); estante(); janela()
    cortina([(-22,210),(16,420),(-10,700),(-24,1010)],[(138,210),(128,440),(60,700),(104,1010)],7,'#a02740'); cortina([(408,210),(420,440),(484,700),(446,1010)],[(560,210),(524,430),(574,700),(556,1010)],7,'#a02740')
    a(f'<rect x="-14" y="194" width="592" height="20" rx="10" fill="url(#ouro)" stroke="{OU}" stroke-width="2.5"/>'); L('M-10,199H570','#ffe9b0',3,.8); C(582,204,17,'url(#ouro)',5)
    for x in list(range(4,150,24))+list(range(420,560,23)): a(f'<rect x="{x}" y="188" width="8" height="32" rx="4" fill="#e0b050" stroke="{OU}" stroke-width="1.5"/>')
    cruz(); E(); luminaria()
def mesa():
    a(f'<rect x="-10" y="1592" width="1100" height="340" fill="url(#wood)"/><rect x="-10" y="1592" width="1100" height="340" fill="#000" filter="url(#veio)"/>')
    for y in(1648,1742,1850): L(f'M-10,{y}H1090','#1c0c18',3,.7); L(f'M-10,{y+3}H1090','#d8935c',1.4,.45)
    a('<rect x="-10" y="1590" width="1100" height="16" fill="#d58a52"/><rect x="-10" y="1590" width="1100" height="4" fill="#ffdca8"/>'); L('M-10,1590H1090',OU,2.5)
    a('<ellipse cx="575" cy="1690" rx="430" ry="70" fill="#ffcf86" opacity=".42" filter="url(#s16)"/>')
    soft('M20,1628H372M430,1684H750M852,1640H1010','#0d0418',.85,'s8',24)
    # notebook com adesivos
    d='M28,1598L62,1446C63,1440 67,1437 73,1437H292C298,1437 302,1440 303,1446L322,1598Z'
    vol(d,'#59648f',[('M28,1598L64,1440H150L90,1598Z','#c9d6ff',.55,'s16'),('M230,1430H330V1600H270Z','#141a3c',.6,'s16'),('M70,1441H296','#fff',.8,'s3',3)],3,OU)
    C(182,1516,13,'#dfe6ff'); F('M96,1470h8v11h11v8h-11v22h-8v-22h-11v-8h11z','#ffe2a0'); G('transform="rotate(-10 252 1556)"'); a(f'<rect x="222" y="1540" width="62" height="32" rx="6" fill="#d24a4a" stroke="#fff" stroke-width="3"/>'); L('M234,1556h38M234,1563h24','#fff',3); E(); F('M250,1488c-8,-14 -26,-4 -16,10l16,16l16,-16c10,-14 -8,-24 -16,-10z','#ff8a7a'); L('M250,1488c-8,-14 -26,-4 -16,10l16,16l16,-16c10,-14 -8,-24 -16,-10z','#fff',2.5); C(116,1556,17,'#4fae96'); L('M116,1546v20M108,1552h16','#fff',3.4)
    a(f'<rect x="8" y="1596" width="342" height="15" rx="6" fill="#8d99c9" stroke="{OU}" stroke-width="2.5"/>'); L('M14,1599H344','#eef2ff',2,.8)
    # vela
    C(390,1556,130,'url(#vela)',0,'opacity=".6"'); vol('M364,1572H416L412,1632C400,1638 380,1638 368,1632Z','#f0b27a',[('M396,1570H420V1640H400Z','#7a3420',.6,'s5'),('M372,1576L375,1626','#fff3d8',.9,'s3',5)],2.4,OU); a(f'<ellipse cx="390" cy="1572" rx="26" ry="6" fill="#ffe7b8" stroke="{OU}" stroke-width="2"/>'); L('M390,1570v-8','#2a1420',2.4); F('M390,1564C380,1554 384,1544 391,1530C398,1544 401,1554 390,1564Z','#ffb23e'); F('M390,1563C385,1556 387,1550 391,1543C394,1550 396,1556 390,1563Z','#fff7cf')
    # Biblia
    vol('M432,1642C488,1606 548,1610 590,1636C632,1610 692,1606 748,1642V1676C692,1648 632,1652 590,1676C548,1652 488,1648 432,1676Z','#6b2032',[('M432,1670C488,1642 548,1646 590,1670','#e0a04a',.8,'s1',3),('M590,1670C632,1646 692,1642 748,1670','#e0a04a',.8,'s1',3)],2.6,OU)
    for k in range(5): d=k*3.4; L(f'M{442+d*.4},{1658-d}C492,{1628-d} 548,{1632-d} 590,{1654-d}C632,{1632-d} 688,{1628-d} {738-d*.4},{1658-d}','#c9ab84' if k%2 else '#f7e8c8',3.4)
    vol('M446,1628C492,1598 550,1602 590,1628V1652C550,1628 492,1624 446,1644Z','#fff4dc',[('M560,1600L594,1620V1660L570,1640Z','#8a5a4a',.6,'s5')],1.8,'#5a3430'); vol('M590,1628C630,1602 688,1598 734,1628V1644C688,1624 630,1628 590,1652Z','#fdf0d4',[('M586,1620L612,1606V1640L586,1660Z','#8a5a4a',.6,'s5')],1.8,'#5a3430')
    for k in range(5): d=k*4.6; L(f'M{468+d*.3},{1621+d}C500,{1607+d} 540,{1608+d} 570,{1622+d}M612,{1622+d}C642,{1608+d} 682,{1607+d} {712-d*.3},{1621+d}','#6a4a44',1.5,.65)
    F('M606,1622L616,1700L624,1688L634,1698L622,1616Z','#c9303c'); L('M606,1622L616,1700L624,1688L634,1698L622,1616','#4a0c1c',1.8)
    # terco
    for k in range(34):
        t=k/33; x=690+80*math.cos(t*6.28)*1.15; y=1688+17*math.sin(t*6.28); r=5.4 if k%11 else 7.4; soft(f'M{x},{y+6}h1','#0d0418',.7,'s3',9); a(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r}" fill="{"#7a4a9c" if k%11 else "#e0b050"}" stroke="{OU}" stroke-width="1.3"/><circle cx="{x-1.6:.1f}" cy="{y-2:.1f}" r="1.6" fill="#fff" opacity=".9"/>')
    for k in range(4): a(f'<circle cx="{792+k*13}" cy="{1690+k*2}" r="5" fill="#7a4a9c" stroke="{OU}" stroke-width="1.3"/><circle cx="{790+k*13}" cy="{1688+k*2}" r="1.5" fill="#fff"/>')
    G('transform="translate(846 1699) rotate(8)"'); F('M0,-4h14v-12h8v12h24v8h-24v12h-8v-12h-14z','url(#ouro)'); L('M0,-4h14v-12h8v12h24v8h-24v12h-8v-12h-14z',OU,1.6); E()
    # caneca
    L('M978,1536C1026,1532 1022,1594 970,1590',OU,21); L('M978,1536C1026,1532 1022,1594 970,1590','#2b8a88',16); L('M982,1532C1010,1530 1016,1550 1014,1562','#a5efe2',3.5,.8)
    vol('M868,1512H982L972,1626C944,1638 906,1638 878,1626Z','#2f9390',[('M944,1505H990V1640H936Z','#07292e',.7,'s8'),('M886,1520L893,1620','#d4fff4',.85,'s5',10)],2.8,OU); F('M868,1512H982L972,1626C944,1638 906,1638 878,1626Z','#000',.16,'filter="url(#tec)"'); L('M925,1546v44M910,1560h30','#fff4d8',6,.92)
    a(f'<ellipse cx="925" cy="1512" rx="57" ry="13" fill="#57b8b0" stroke="{OU}" stroke-width="2.6"/><ellipse cx="925" cy="1514" rx="48" ry="9" fill="#3a1a14"/><ellipse cx="910" cy="1512" rx="18" ry="3" fill="#d9a070" opacity=".8"/>')
def luz():
    a('<g style="mix-blend-mode:screen"><circle cx="583" cy="720" r="640" fill="url(#glow)" opacity=".2"/><circle cx="60" cy="740" r="560" fill="url(#mg)" opacity=".22"/></g>')
    for _ in range(90): a(f'<circle cx="{R0.gauss(585,210):.0f}" cy="{R0.uniform(420,1560):.0f}" r="{R0.choice([1,1.4,2,3])}" fill="#ffe9b8" opacity="{R0.uniform(.12,.5):.2f}"/>')
    a('<ellipse cx="540" cy="930" rx="1020" ry="1330" fill="url(#vig)"/><rect width="1080" height="1920" filter="url(#grao)" opacity=".09" style="mix-blend-mode:overlay"/>')
    a('<rect x="212" y="1728" width="656" height="104" rx="26" fill="#0d0b26" fill-opacity=".93" stroke="#f3cf7a" stroke-width="3.5"/><text x="540" y="1798" text-anchor="middle" font-family="Montserrat,sans-serif" font-weight="800" font-size="50" fill="#fff">Carlo, <tspan fill="#f7cf74">fecha a aba.</tspan></text></svg>')
