import random
random.seed(4)
K='#170f2b'; o=[]
def a(s): o.append(s)
def P(d,f,w=9,s=K,x=''):
    w=w*.5 if s==K else w
    a(f'<path d="{d}" fill="{f}" stroke="{s}" stroke-width="{w}" stroke-linejoin="round" stroke-linecap="round" {x}/>')
def F(d,f,op=1,x=''): a(f'<path d="{d}" fill="{f}" opacity="{op}" {x}/>')
def L(d,s=K,w=6,op=1): a(f'<path d="{d}" fill="none" stroke="{s}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round" opacity="{op}"/>')
def tube(d,w,c): L(d,K,w+17); L(d,c,w)
def clip(i,d): a(f'<clipPath id="{i}"><path d="{d}"/></clipPath>')
def G(x=''): a(f'<g {x}>')
def E(): a('</g>')
def R(x,y,w,h,f,r=0,sw=0,e=''):
    sw*=.5
    a(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{f}" stroke="{K}" stroke-width="{sw}" {e}/>')
def C(x,y,r,f,sw=0,e=''): a(f'<circle cx="{x}" cy="{y}" r="{r}" fill="{f}" stroke="{K}" stroke-width="{sw}" {e}/>')
def lg(i,*st,v='x1="0" y1="0" x2="0" y2="1"'): a(f'<linearGradient id="{i}" {v}>'+''.join(f'<stop offset="{p}" stop-color="{c}" stop-opacity="{q}"/>' for p,c,q in st)+'</linearGradient>')
def rg(i,*st): a(f'<radialGradient id="{i}">'+''.join(f'<stop offset="{p}" stop-color="{c}" stop-opacity="{q}"/>' for p,c,q in st)+'</radialGradient>')
a('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1920" width="1080" height="1920"><defs>')
lg('wall',(0,'#141a47',1),(.55,'#2b2f6e',1),(1,'#1a1740',1)); lg('sky',(0,'#0b1238',1),(.7,'#27458f',1),(1,'#5a6fc0',1))
lg('wood',(0,'#a9653a',1),(1,'#4a2434',1)); lg('cur',(0,'#a3293f',1),(1,'#5a1637',1)); lg('cone',(0,'#ffd98a',.55),(1,'#ffb35c',0))
rg('glow',(0,'#ffe2a0',.95),(.3,'#ffb45a',.42),(1,'#ff9440',0)); rg('mg',(0,'#dfe9ff',.85),(.35,'#8fb0ff',.3),(1,'#6d8cff',0))
rg('vig',(.55,'#070416',0),(1,'#070416',.72)); rg('ic',(0,'#b8743a',1),(1,'#4a2413',1)); rg('ih',(0,'#d9a441',1),(1,'#6d5a1f',1))
lg('hc',(0,'#5a3527',1),(1,'#2c1722',1)); lg('hh',(0,'#a4603a',1),(1,'#5c2c2c',1))
lg('ye',(0,'#f3b838',1),(1,'#c9801f',1)); lg('nv',(0,'#34508a',1),(1,'#1c2b57',1)); lg('rd',(0,'#d24a3c',1),(1,'#9c2a35',1))
for n,v in(('s1',.6),('s3',2.2),('s5',4.5),('s8',8),('s16',17),('foco',1.7)): a(f'<filter id="{n}" filterUnits="userSpaceOnUse" x="-500" y="-500" width="2100" height="2900"><feGaussianBlur stdDeviation="{v}"/></filter>')
a('<filter id="tec" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".9 .5" numOctaves="2" seed="3"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 2.4 -1"/><feComposite in2="SourceGraphic" operator="in"/></filter>')
a('<filter id="veio" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".004 .13" numOctaves="4" seed="8"/><feColorMatrix values="0 0 0 0 .13  0 0 0 0 .04  0 0 0 0 .06  0 0 0 3.4 -1.5"/><feComposite in2="SourceGraphic" operator="in"/></filter>')
a('<filter id="grao" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="5"/><feColorMatrix type="saturate" values="0"/></filter>')
lg('pr',(0,'#c9303c',1),(1,'#8d1d30',1)); lg('pf',(0,'#c98560',1),(.5,'#e2a277',1),(1,'#d08a66',1)); lg('pf2',(0,'#d08c64',1),(.5,'#e6a679',1),(1,'#d48c68',1))
a('<filter id="b"><feGaussianBlur stdDeviation="5"/></filter><filter id="b2"><feGaussianBlur stdDeviation="16"/></filter></defs>')
# ---- quarto
R(0,0,1080,1920,'#14183f')
G('filter="url(#foco)"')
R(-40,-40,1160,2000,'url(#wall)')
for x in range(0,1080,72): R(x,0,3,1600,'#0f1238',0,0,'opacity=".35"')
# janela
R(48,250,430,610,'url(#sky)',8,0)
G('clip-path="url(#win)"'); clip('win','M48,250H478V860H48Z')
for _ in range(46): C(random.randint(55,470),random.randint(255,640),random.choice([1.5,2,3]),'#fff',0,f'opacity="{random.uniform(.4,1):.2f}"')
C(175,400,210,'url(#mg)'); C(175,400,58,'#f4f1df'); C(158,384,11,'#d6d3c4'); C(194,418,15,'#d6d3c4'); C(186,376,6,'#d6d3c4')
for x,h,c in [(40,190,'#1d2c68'),(110,130,'#22347a'),(250,150,'#22347a'),(330,210,'#1d2c68'),(410,140,'#22347a')]: R(x,860-h,85,h,c)
F('M190,860V700h26v-34l26,-52l26,52v34h40v160z','#172354'); L('M242,614v-34M231,592h22','#172354',6); R(232,712,20,40,'#ffcf73',10)
for x,h in [(40,190),(110,130),(250,120),(330,210),(410,140)]:
  for yy in range(860-h+16,850,26):
    for xx in range(x+12,x+72,22):
      if random.random()<.42: R(xx,yy,9,13,'#ffcf73',1,0,'opacity=".85"')
E()
L('M263,250V860M48,540H478','#7a4530',18); L('M48,250H478V860H48Z',K,34); L('M48,250H478V860H48Z','#94573a',18); L('M58,256H470','#d08a58',4,.8)
P('M6,215C40,420 20,700 0,930H-20V215Z','url(#cur)'); P('M10,215H120C128,430 70,650 98,935H-10Z','url(#cur)')
P('M412,215H540C520,420 575,700 552,935H452C480,690 420,430 412,215Z','url(#cur)')
for d in ['M45,235C55,450 25,680 40,915','M88,235C90,430 52,640 66,915','M455,235C465,430 512,690 494,915','M500,235C500,430 545,690 524,915']: L(d,'#5a1230',7,.8)
R(-10,196,576,24,'#c98a4c',12,8)
# estante
for y in (330,560,790):
  x=690
  while x<1050:
    w=random.randint(20,38); h=random.randint(105,165)
    if random.random()<.13: x+=26
    if x+w>1060: break
    c=random.choice(['#8c2f47','#2f5f86','#c98b3a','#35706e','#6b4a8c','#b5553a','#d8c9a0'])
    R(x,y-h,w,h,c,3,6); R(x+5,y-h+18,w-10,6,'#f6deA0',0,0,'opacity=".7"'); R(x+5,y-h+32,w-10,4,'#f6deA0',0,0,'opacity=".5"'); x+=w+1
  R(668,y,440,24,'url(#wood)',3,8); R(668,y+28,440,22,'#0b0a26',0,0,'opacity=".45"')
P('M960,290h74l-10,44h-54z','#c5673f',8)
for d in ['M997,290C960,240 930,250 915,205C960,205 990,235 997,290','M997,290C1000,225 1010,205 1040,180C1055,225 1035,260 997,290','M997,290C975,230 980,190 990,150C1020,190 1015,240 997,290']: P(d,'#3f8f6a',7)
# cordao de luzes
L('M-10,70C250,190 420,150 545,95S900,190 1090,60','#0b0a26',6)
for x,y in [(60,103),(170,135),(280,149),(395,140),(500,113),(620,95),(740,113),(860,125),(975,103)]:
  C(x,y+22,60,'url(#glow)',0,'opacity=".6"'); C(x,y+18,11,'#ffe9b0',4)
# crucifixo
C(583,690,170,'url(#glow)',0,'opacity=".3"')
R(572,600,24,190,'#b8763f',4,8); R(530,652,108,24,'#b8763f',4,8); L('M578,608v170','#eab273',4,.8)
# luminaria pendente
L('M583,0V300',K,8); F('M520,385L170,1560H1000L646,385Z','url(#cone)',.55); P('M583,290C530,300 505,345 495,392H671C661,345 636,300 583,290Z','#d6a03c'); F('M520,384C528,345 548,315 575,302C555,330 548,360 546,384Z','#ffe39a',.8)
a('<ellipse cx="583" cy="394" rx="86" ry="13" fill="#fff3cf" stroke="#170f2b" stroke-width="6"/>'); C(583,410,260,'url(#glow)',0,'opacity=".8"')
E()
exec(open('personagens.py').read())
carlo(); chiara(); chiara_bracos(); carlo_braco()
# ---- mesa
P('M-20,1592H1100V1940H-20Z','url(#wood)',10); R(0,1598,1080,12,'#ffc27c',0,0,'opacity=".65"')
R(-20,1612,1120,330,'#000',0,0,'filter="url(#veio)" opacity=".75"')
for y in (1660,1735,1830): L(f'M-10,{y}C250,{y-14} 520,{y+16} 1090,{y-6}','#3a1a2c',4,.4)
a('<ellipse cx="575" cy="1665" rx="420" ry="66" fill="#ffc87a" opacity=".32" filter="url(#b2)"/>')
P('M28,1598L64,1440H300L318,1598Z','#39426f',9); F('M44,1590L76,1452H120L96,1590Z','#7f8fd0',.5); C(182,1520,15,'#e9ecff'); P('M8,1598H346V1620H8Z','#232a50',8)
# biblia
P('M420,1628C480,1594 545,1598 583,1622C622,1598 690,1594 748,1628V1666C690,1640 622,1642 583,1664C545,1642 480,1640 420,1666Z','#6b2436',9); P('M434,1616C490,1586 548,1590 583,1614C620,1590 678,1586 734,1616V1646C680,1624 620,1626 583,1648C548,1626 490,1624 434,1646Z','#fff1d2',7); L('M583,1614V1646',K,5)
for y in (1610,1622): L(f'M462,{y+6}C500,{y-8} 535,{y-6} 562,{y+8}M604,{y+8}C632,{y-6} 668,{y-8} 706,{y+6}','#b08d72',3.5)
P('M602,1600l-4,72l12,-9l11,10l3,-74z','#d24a3c',4)
# caneca
P('M868,1512H976L966,1622C940,1634 904,1634 878,1622Z','#2b8a88',9); L('M974,1534C1024,1530 1020,1594 968,1588',K,24); L('M974,1534C1024,1530 1020,1594 968,1588','#2b8a88',9); F('M886,1524h22l4,94c-10,-1 -18,-3 -24,-6z','#8fe0d2',.6); a(f'<ellipse cx="922" cy="1513" rx="54" ry="12" fill="#4a2434" stroke="{K}" stroke-width="7"/>')
# ---- luz final
a('<g style="mix-blend-mode:screen"><circle cx="583" cy="720" r="620" fill="url(#glow)" opacity=".2"/><circle cx="60" cy="760" r="560" fill="url(#mg)" opacity=".24"/></g>')
for _ in range(60): C(random.randint(240,920),random.randint(420,1500),random.choice([2,3,4]),'#ffe3a8',0,f'opacity="{random.uniform(.15,.6):.2f}"')
a('<ellipse cx="540" cy="930" rx="1000" ry="1320" fill="url(#vig)"/>')
a('<rect width="1080" height="1920" filter="url(#grao)" opacity=".10" style="mix-blend-mode:overlay"/>')
a(f'<rect x="222" y="1716" width="636" height="100" rx="24" fill="#0d0b26" stroke="#f3cf7a" stroke-width="4"/><text x="540" y="1784" text-anchor="middle" font-family="Montserrat,Poppins,DejaVu Sans,sans-serif" font-weight="800" font-size="49" fill="#fff">Carlo, <tspan fill="#f7cf74">fecha a aba.</tspan></text></svg>')
open('cena-realista.svg','w').write('\n'.join(o))
