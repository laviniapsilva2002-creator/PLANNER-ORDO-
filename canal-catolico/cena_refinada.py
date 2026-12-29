# Cenario oficial refinado: mesma identidade do quarto, com janela, luz lateral, planos de profundidade e personagens em acao
import re,sys
exec(open('elenco.py').read())
src=open('cenario_quarto.py').read(); f_=src[src.index('def parede_q'):src.index('def mesa_q')].replace('def parede_q','def parede_r')
def r(x,y):
    global f_
    assert f_.count(x)==1,(f_.count(x),x[:50]); f_=f_.replace(x,y)
r("poster_friends(46,166)","janela_real(); G('transform=\"translate(206 176) scale(.85)\"'); poster_friends(0,0); E(); G('transform=\"translate(150 50) scale(.84)\"')")
r("    poster_spn(764,150)","    E(); G('transform=\"translate(810 168) scale(.86)\"'); poster_spn(0,0); E()")
r("guitarra(98,908,5,1.04)","soft('M20,1090C60,1070 170,1080 220,1110L200,900Z','#3a0640',.55,'s16'); guitarra(92,952,7,.80)")
i=f_.index("    G('filter=\"url(#s5)\" opacity=\".34\"')"); j=f_.index("    rr(-20,1120"); f_=f_[:i]+'''    G('filter="url(#s5)" opacity=".42"')
    for d in('M392,560L520,528V700L392,742Z','M536,524L664,492V654L536,696Z','M392,762L520,720V892L392,944Z','M536,715L664,673V835L536,887Z'): F(d,'#ffe08a')
    E(); a('<rect x="-20" y="-20" width="1120" height="1240" fill="url(#caiR)"/>')
'''+f_[j:]
r("L('M250,596C266,582 278,596 268,606C254,614 254,634 274,632','#fff',4.5,.95); ","")
r("coracao(716,566,1.1,'#fff',-10,OU,2.4)","coracao(728,578,1.0,'#fff',-10,OU,2.4)"); r("estrela(352,566,17","estrela(330,556,15")
def janela_real():
    soft('M-20,120H188V668H-20Z','#3a0640',.5,'s8'); rr(-40,110,212,540,'#fff4e0',8,OU,4)
    recorte('M-30,126H156V634H-30Z'); a('<rect x="-30" y="120" width="200" height="520" fill="url(#ceuR)"/>'); a('<circle cx="40" cy="300" r="120" fill="url(#ysolar)"/>'); C(40,300,34,'#fff6c8')
    for x,y,s in((96,210,1),(20,420,1.3)): a(f'<ellipse cx="{x}" cy="{y}" rx="{46*s}" ry="{13*s}" fill="#fff" opacity=".8"/><ellipse cx="{x+14}" cy="{y-10}" rx="{24*s}" ry="{13*s}" fill="#fff" opacity=".8"/>')
    F('M-30,640V540L10,520L40,548L70,500L110,538L170,510V640Z','#a65ac8'); F('M-30,640V580H20V560H58V590H100V566H170V640Z','#6d3aa8'); [rr(x,y,7,9,'#ffe27a') for x,y in((-6,596),(30,580),(44,602),(74,606),(116,586),(136,604))]; E()
    rr(66,124,12,512,'#fff4e0',0,OU,2.4); rr(-32,372,190,12,'#fff4e0',0,OU,2.4); L('M166,118V644','#c8a4b8',4,.8); vol('M-40,646H190V674H-40Z','#fff4e0',[('M-40,664H190V680H-40Z','#b08aa8',.6,'s3')],3,OU)
    # cortina clara
    d='M-30,86H66C62,240 40,380 -30,520Z'; vol(d,'#ffb8dc',[('M30,90C28,240 10,380 -30,470L-10,90Z','#d0408c',.5,'s8'),('M52,92C48,230 34,340 -6,450','#fff0f8',.8,'s3',7),('M10,92C8,200 -4,300 -24,380','#fff0f8',.6,'s3',6)],3,OU); L('M-20,86H200','#ffd84a',11); L('M-20,80H200','#fff6c0',3); L('M-20,92H200',OU,2.5); C(202,86,11,'#ffd84a',3)
exec(f_)
a('''<defs><linearGradient id="ceuR" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#58b8ff"/><stop offset=".55" stop-color="#ffd0a0"/><stop offset="1" stop-color="#ff9ab8"/></linearGradient>
<linearGradient id="caiR" x1="0" y1="0" x2="1" y2=".25"><stop offset="0" stop-color="#fff0a0" stop-opacity=".28"/><stop offset=".45" stop-color="#ff6ab0" stop-opacity="0"/><stop offset="1" stop-color="#4a0a78" stop-opacity=".42"/></linearGradient>
<linearGradient id="raioR" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff2b0" stop-opacity=".55"/><stop offset="1" stop-color="#fff2b0" stop-opacity="0"/></linearGradient>
<filter id="foco" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation=".9"/></filter><filter id="perto" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="4.5"/></filter>
<filter id="luzR" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB">
<feOffset in="SourceAlpha" dx="10" dy="5" result="o1"/><feComposite in="SourceAlpha" in2="o1" operator="out" result="b1"/><feGaussianBlur in="b1" stdDeviation="5" result="b1"/><feFlood flood-color="#ffc27a" flood-opacity=".5"/><feComposite in2="b1" operator="in"/><feComposite in2="SourceAlpha" operator="in" result="luz"/>
<feOffset in="SourceAlpha" dx="-46" dy="-14" result="o2"/><feComposite in="SourceAlpha" in2="o2" operator="out" result="b2"/><feGaussianBlur in="b2" stdDeviation="20" result="b2"/><feFlood flood-color="#4a1078" flood-opacity=".5"/><feComposite in2="b2" operator="in"/><feComposite in2="SourceAlpha" operator="in" result="som"/>
<feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="som"/><feMergeNode in="luz"/></feMerge></filter>
<filter id="sombraP" x="-20%" y="-10%" width="150%" height="130%"><feGaussianBlur in="SourceAlpha" stdDeviation="18"/><feOffset dx="62" dy="26"/><feColorMatrix values="0 0 0 0 .20 0 0 0 0 .02 0 0 0 0 .30 0 0 0 .5 0"/></filter></defs>''')
POSES['conversa']={'e':((-206,500),(-196,660),'solta',0,1,0),'d':((240,492),(282,318),'aberta',6,-1,0)}
def fundo_r(): G('filter="url(#foco)"'); parede_r(); E()
def dupla(q1='explicando',p1='conversa',q2='provocando',p2='cruza'):
    i0=len(o); figura('chiara',q2,p2,804,1000,1.0); figura('carlo',q1,p1,274,955,1.07); bl=o[i0:]; del o[i0:]
    a('<g filter="url(#sombraP)">'); o.extend(bl); E(); a('<g filter="url(#luzR)">'); o.extend(bl); E()
def raios(k_=.62):
    G('style="mix-blend-mode:screen" filter="url(#s16)"')
    for d in('M150,150L190,150L760,1500L470,1500Z','M150,330L176,360L560,1590L300,1590Z','M160,130L200,130L1080,1330L920,1420Z'): a(f'<path d="{d}" fill="url(#raioR)" opacity="{k_}"/>')
    E()
def poeira():
    import random; g=random.Random(4)
    for k in range(34): x=g.uniform(200,800); y=x*1.1+g.uniform(60,560); a(f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{g.uniform(1.4,3.6):.1f}" fill="#fff4c0" opacity="{g.uniform(.35,.8):.2f}"/>')
def frente_r():
    # pilha de CDs fora de foco, bem perto da camera
    G('filter="url(#perto)"')
    for k,c in enumerate((PU,'#7ff0e0',PK,YE)): rr(948+(k%2)*12,1884-k*34,190,32,c,5,OU,4)
    a(f'<ellipse cx="1060" cy="1762" rx="104" ry="34" fill="url(#yprata)" stroke="{OU}" stroke-width="4"/><ellipse cx="1060" cy="1760" rx="96" ry="30" fill="url(#ycd)" opacity=".9"/><ellipse cx="1060" cy="1760" rx="20" ry="7" fill="#fff" stroke="{OU}" stroke-width="3"/>'); E()
def seta(x,y,s=1): G(f'transform="translate({x} {y}) scale({s})"'); soft('M8,12V84L26,68L40,98L54,92L42,62L68,60Z','#3a0640',.6,'s5'); F('M0,0V78L19,61L32,92L47,86L34,56L60,54Z','#fff'); L('M0,0V78L19,61L32,92L47,86L34,56L60,54Z',OU,6); E()
if __name__=='__main__' and not globals().get('SO_FUNCOES'):
    fundo_r(); raios(.6); dupla(); mesa_q(); raios(.13); poeira(); luz_y(); frente_r(); legenda_q('Só mais ','cinco minutos!'); seta(176,1474,.9)
    a('</svg>'); open('edicao/build/cena-refinada.svg','w').write('\n'.join(o))
