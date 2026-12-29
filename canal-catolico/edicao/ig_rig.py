# Expressoes novas (olhar direto para a camera, serias) e mapa do Mediterraneo -> edicao/build/ig/
import json,math
rg_=open('edicao/rig.py').read(); exec(rg_[:rg_.index("POSE={")]); OUT='edicao/build/ig/'; itens=[]
N={'c_firm':ex('reta',.92,.9,-4,0,(3,6),(3,-6)),'c_sobr':ex('reta',1.08,1,-4,0,(-14,-6),(-3,3)),'c_trc':ex('reta',.95,.95,-4,0,(-2,-12),(-2,12)),'c_dela':ex('reta',.95,.92,10,1,(-3,-9),(-3,9)),
 'h_firm':ex('reta',.92,.9,4,0,(3,5),(3,-5)),'h_sobr':ex('reta',1.08,1,4,0,(-3,-3),(-14,6)),'h_trc':ex('reta',.92,.95,4,0,(-3,-13),(-3,13)),'h_ler':ex('reta',1.05,.95,-6,-9,(-5,-5),(-5,5)),'h_dele':ex('reta',1,.95,-10,0,(-10,-4),(-3,3))}
EXPR.update(N)
for n in N:
    q='carlo' if n[0]=='c' else 'chiara'
    for v in 'cmab':
        EXPR['_t']=dict(N[n])
        if v in 'ma': EXPR['_t']['b']='fala'
        if v=='b': EXPR['_t']['f']=1
        seg=pecas(q,'_t','solto' if q=='carlo' else 'cruza',**({'meia':1} if v=='m' else {})); salva(f'cab_{n}_{v}',caixa(seg[1] if q=='carlo' else seg[3],*CC[:2]),CC[2]*ESC,CC[3]*ESC)
json.dump(itens,open(OUT+'itens.json','w'))
# mapa: Natural Earth (dominio publico); x=(lon+8)*65.4  y=(52-lat)*84
X=lambda lo:(lo+8)*65.4; Y=lambda la:(52-la)*84
P=[]
for f in json.load(open('edicao/build/doc/land.json'))['features']:
    g=f['geometry']; ps=g['coordinates'] if g['type']=='MultiPolygon' else [g['coordinates']]
    for p in ps:
        for r in p:
            if not any(-12<a<48 and 22<b<56 for a,b in r): continue
            q=[(X(max(-20,min(56,a))),Y(max(16,min(62,b)))) for a,b in r]; s=[q[0]]
            for z in q[1:]:
                if abs(z[0]-s[-1][0])+abs(z[1]-s[-1][1])>5: s.append(z)
            if len(s)>3: P.append('M'+'L'.join(f'{a:.0f},{b:.0f}' for a,b in s)+'Z')
d=''.join(P)
open(OUT+'mapa.svg','w').write(f'''<svg xmlns="http://www.w3.org/2000/svg" width="3400" height="2200" viewBox="0 0 3400 2200"><defs><linearGradient id="t" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8a4fe0"/><stop offset=".55" stop-color="#c63fa8"/><stop offset="1" stop-color="#ff8a4a"/></linearGradient><linearGradient id="m" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#123a9e"/><stop offset="1" stop-color="#0c1a5c"/></linearGradient><pattern id="g" width="65.4" height="84" patternUnits="userSpaceOnUse"><path d="M0,0H65.4M0,0V84" stroke="#7fd8ff" stroke-opacity=".16" stroke-width="2"/></pattern><pattern id="p" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="2" fill="#fff" fill-opacity=".10"/></pattern><filter id="b"><feGaussianBlur stdDeviation="14"/></filter><clipPath id="c"><path d="{d}"/></clipPath></defs>
<rect width="3400" height="2200" fill="url(#m)"/><path d="{d}" fill="none" stroke="#5fc8ff" stroke-opacity=".35" stroke-width="44" stroke-linejoin="round"/><path d="{d}" fill="none" stroke="#5fc8ff" stroke-opacity=".3" stroke-width="22" stroke-linejoin="round"/><rect width="3400" height="2200" fill="url(#g)"/><path d="{d}" transform="translate(0 14)" fill="#2a1030"/><path d="{d}" fill="url(#t)"/><rect width="3400" height="2200" fill="url(#p)" clip-path="url(#c)"/><g clip-path="url(#c)"><path d="{d}" fill="none" stroke="#3a0a60" stroke-width="40" stroke-opacity=".5" filter="url(#b)"/></g><path d="{d}" fill="none" stroke="#2a1030" stroke-width="7" stroke-linejoin="round"/></svg>''')
