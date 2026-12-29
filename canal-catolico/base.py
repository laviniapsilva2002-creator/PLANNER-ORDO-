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
lg('pr',(0,'#c9303c',1),(1,'#8d1d30',1)); lg('pf',(0,'#dba07a',1),(.5,'#f3c39b',1),(1,'#e3a883',1)); lg('pf3',(0,'#d6946b',1),(.5,'#e9ab7f',1),(1,'#d99570',1)); lg('pf2',(0,'#efbd94',1),(.5,'#f4c49c',1),(1,'#dfa07c',1))
a('<filter id="b"><feGaussianBlur stdDeviation="5"/></filter><filter id="b2"><feGaussianBlur stdDeviation="16"/></filter></defs>')
