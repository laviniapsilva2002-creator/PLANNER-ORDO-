# Carlo, Chiara e Jesus juntos. python3 serie/trio.py -> edicao/build/trio-ficha.svg e trio-cena.svg
import re,sys,base64
exec(open('elenco.py').read()); exec(open('jesus.py').read()); base=o[:]
EXPR['c_tela']=ex('reta',.9,.9,8,9,(-3,-8),(-3,8),r=4); EXPR['h_ele']=ex('reta',1.02,.95,-10,-6,(-6,-10),(-6,10),r=-5); EXPR['calmo']=ex('canto',1,.95,0,0,(-3,-3),(-3,3))
POSES['parado']={'e':((-200,500),(-190,660),'solta',0,1,0),'d':((204,500),(194,660),'solta',0,-1,0)}
def grava(n): a('</svg>'); open(f'edicao/build/trio-{n}.svg','w').write('\n'.join(o)); o[:]=base
def tx(x,y,t,z,c,f='Montserrat',an='middle',w=800,e=''): a(f'<text x="{x}" y="{y}" text-anchor="{an}" font-family="{f}" font-weight="{w}" font-size="{z}" fill="{c}" {e}>{t}</text>')
# ---------- ficha
a('<defs><linearGradient id="fd" x2="0" y2="1"><stop offset="0" stop-color="#2a2452"/><stop offset=".62" stop-color="#4a3a78"/><stop offset="1" stop-color="#241a44"/></linearGradient><radialGradient id="qj"><stop offset="0" stop-color="#ffd79a" stop-opacity=".55"/><stop offset="1" stop-color="#ffb060" stop-opacity="0"/></radialGradient></defs>')
a('<rect width="1080" height="1920" fill="url(#fd)"/>'); a('<rect y="1392" width="1080" height="528" fill="#1a1236"/><rect y="1392" width="1080" height="5" fill="#7a68b8" opacity=".6"/>')
for k in range(9): y=1392-k*124; a(f'<path d="M0,{y}H1080" stroke="#a898e0" stroke-width="2" opacity=".14"/>')
a('<ellipse cx="540" cy="700" rx="400" ry="640" fill="url(#qj)"/>')
tx(540,112,'SANTIDADE.COM',72,'#fff','Shrikhand',w=400); tx(540,166,'os três no mesmo universo',42,'#c9b8ff','VT323',w=400)
sc=.70; cj=1420
fig_jesus('j_sereno',540,cj-1532*sc,sc,True)
for q,x,e_,z in(('carlo',186,'calmo',.655),('chiara',894,'calmo',.625)): pernas(q,x,1428-1532*z,z); figura(q,e_,'parado',x,1428-1532*z,z)
for x,n,l1,l2,P in((186,'CARLO','vermelho, laranja','e azul-marinho',['#c22f39','#ff9a34','#22305e','#efbb93']),(540,'JESUS','linho cru','e azul profundo',['#efe4d0','#3d5470','#311b13','#cf966c']),(894,'CHIARA','mostarda, listras','e petróleo',['#eab036','#5b98c8','#1f7a7a','#e2a37a'])):
    tx(x,1524,n,50,'#fff'); [a(f'<circle cx="{x-99+k*66}" cy="1582" r="26" fill="{c}" stroke="#0e0824" stroke-width="5"/>') for k,c in enumerate(P)]
    tx(x,1658,l1,34,'#d8ccff','VT323',w=400); tx(x,1692,l2,34,'#d8ccff','VT323',w=400)
tx(540,1782,'O mesmo traço, os mesmos olhos, a mesma textura de tecido.',30,'#fff',w=700); tx(540,1830,'Carlo e Chiara recebem a luz da tela. Jesus traz a luz quente.',30,'#ffd79a',w=700)
grava('ficha')
# ---------- cena
a('''<defs><linearGradient id="nt" x2="0" y2="1"><stop offset="0" stop-color="#0c0a2c"/><stop offset=".5" stop-color="#2c2468"/><stop offset="1" stop-color="#141040"/></linearGradient>
<radialGradient id="q1"><stop offset="0" stop-color="#ffcf8a" stop-opacity=".8"/><stop offset=".45" stop-color="#ff9a50" stop-opacity=".3"/><stop offset="1" stop-color="#ff8040" stop-opacity="0"/></radialGradient>
<radialGradient id="tl"><stop offset="0" stop-color="#8ff0ff" stop-opacity=".75"/><stop offset="1" stop-color="#3a90ff" stop-opacity="0"/></radialGradient>
<radialGradient id="vg" cy=".46" r=".78"><stop offset=".5" stop-color="#04021a" stop-opacity="0"/><stop offset="1" stop-color="#04021a" stop-opacity=".85"/></radialGradient><linearGradient id="tp" x2="0" y2="1"><stop offset="0" stop-color="#06031c" stop-opacity=".9"/><stop offset="1" stop-color="#06031c" stop-opacity="0"/></linearGradient>''')
def luz(i,esc,cb,ob,dx,dy,lad,ol): a(f'''<filter id="{i}" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feColorMatrix in="SourceGraphic" values="{esc}" result="g"/>
<feOffset in="SourceAlpha" dx="{dx}" dy="{dy}" result="o"/><feComposite in="SourceAlpha" in2="o" operator="out" result="b"/><feGaussianBlur in="b" stdDeviation="11"/><feComposite in2="SourceAlpha" operator="in" result="b"/><feFlood flood-color="{cb}" flood-opacity="{ob}"/><feComposite in2="b" operator="in" result="l1"/>
<feOffset in="SourceAlpha" dx="{lad}" dy="10" result="o"/><feComposite in="SourceAlpha" in2="o" operator="out" result="b"/><feGaussianBlur in="b" stdDeviation="5"/><feComposite in2="SourceAlpha" operator="in" result="b"/><feFlood flood-color="#ffb868" flood-opacity="{ol}"/><feComposite in2="b" operator="in" result="l2"/><feMerge><feMergeNode in="g"/><feMergeNode in="l1"/><feMergeNode in="l2"/></feMerge></filter>''')
frio='.62 0 0 0 .0  0 .68 0 0 .01  0 0 .86 0 .06  0 0 0 1 0'
luz('lc',frio,'#7fe6ff',.3,0,-26,-9,.8); luz('lh',frio,'#7fe6ff',.3,0,-26,9,.8); luz('lj','.96 0 0 0 .02  0 .88 0 0 .0  0 0 .76 0 .0  0 0 0 1 0','#ffc070',.0,0,0,-9,.85); luz('lm','.5 0 0 0 0  0 .5 0 0 .01  0 0 .74 0 .05  0 0 0 1 0','#7fe6ff',.3,0,10,0,0)
a('</defs>')
im=lambda f,x,y,w,h,e='': a(f'<image href="{f}" x="{x}" y="{y}" width="{w}" height="{h}" {e}/>')
im('rig/fundo.png',-60,-20,1200,2133); a('<rect width="1080" height="1920" fill="url(#nt)" opacity=".5"/><rect width="1080" height="1920" fill="#2a2478" style="mix-blend-mode:multiply"/>')
a('<ellipse cx="540" cy="800" rx="560" ry="700" fill="url(#q1)" style="mix-blend-mode:screen"/>')
G('filter="url(#lj)"'); fig_jesus('j_sereno',540,690,1.12,True); E()
G('filter="url(#lc)"'); figura('carlo','c_tela','solto',212,985,1.0); E()
G('filter="url(#lh)"'); figura('chiara','h_ele','solto',872,1015,.98); E()
G('filter="url(#lm)"'); im('rig/mesa.png',-30,-86,1140,2027); E(); 
a('<g style="mix-blend-mode:screen"><ellipse cx="400" cy="1330" rx="520" ry="330" fill="url(#tl)" opacity=".5"/></g><rect width="1080" height="1920" fill="url(#vg)"/><rect width="1080" height="620" fill="url(#tp)"/>')
r_=random.Random(3)
for _ in range(46): a(f'<circle cx="{r_.uniform(220,860):.0f}" cy="{r_.uniform(420,1300):.0f}" r="{r_.uniform(1.2,3.4):.1f}" fill="#ffd9a0" opacity="{r_.uniform(.2,.7):.2f}"/>')
tx(540,190,'SANTIDADE.COM',92,'#fff','Shrikhand',w=400,e='style="paint-order:stroke" stroke="#0a0424" stroke-width="16" stroke-linejoin="round"')
tx(540,262,'Você apagou. Ele leu.',46,'#ffd79a',w=700)
# janela da mensagem apagada
a('<g transform="translate(140 1512)"><rect x="10" y="14" width="800" height="250" rx="16" fill="#04021a" opacity=".6"/><rect width="800" height="250" rx="16" fill="#ece8fa" stroke="#140a2c" stroke-width="7"/><path d="M4,58V18a14,14 0 0 1 14,-14H782a14,14 0 0 1 14,14V58Z" fill="#4a3ad0"/><path d="M0,60H800" stroke="#140a2c" stroke-width="6"/><rect x="28" y="84" width="744" height="98" rx="8" fill="#fff" stroke="#140a2c" stroke-width="5"/>')
tx(26,44,'mensagem_não_enviada.txt',40,'#fff','VT323','start',400); tx(774,44,'_ □ x',40,'#fff','VT323','end',400)
tx(54,150,'alguém acordado?',54,'#a79fc0',an='start',w=700); a('<path d="M50,134H590" stroke="#e0386a" stroke-width="7" stroke-linecap="round"/><rect x="604" y="104" width="6" height="58" fill="#140a2c"/>')
tx(28,226,'apagada às 03:12',38,'#4a3a78','VT323','start',400); E()
a('<rect width="1080" height="1920" filter="url(#grao)" opacity=".10" style="mix-blend-mode:overlay"/>')
grava('cena')
