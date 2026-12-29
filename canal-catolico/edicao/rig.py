# Marionete: corpo por pose, cabeca por expressao (boca fechada/meia/aberta e piscada) e bracos da frente, em pecas separadas
import json
SO_FUNCOES=1; exec(open('cena_refinada.py').read())
OUT='edicao/build/rig/'; base=o[:]; ESC=1.8
_G,_E=G,E; pilha=[]
def G(x=''):
    m=any(k in x for k in(' 4 172)',' 2 172)',' 0 130)')) and 'rotate(' in x; pilha.append(m)
    if m: o.append('<!--CORTE-->')
    _G(x)
def E():
    _E()
    if pilha and pilha.pop(): o.append('<!--CORTE-->')
_boca=boca
def boca(x,y,s,lado):
    if EX.get('meia'): _G(f'transform="translate({x} {y}) scale(.82 .5) translate({-x} {-y})"'); _boca(x,y,s,lado); _E()
    else: _boca(x,y,s,lado)
EXPR.update({
 'c_tela':ex('canto',.85,.8,-9,6,(-3,0),(-3,0)), 'c_surp':ex('o',1.5,1.4,3,-7,(-21,-6),(-21,6),ir=.84), 'c_desv':ex('torta',.7,.5,-10,2,(4,6),(-10,8)),
 'c_indi':ex('brava',1.12,.75,9,0,(5,15),(5,-15)), 'c_doeu':ex('reta',.72,.9,-3,7,(-2,-15),(-2,15)), 'c_foto':ex('reta',1,.95,6,-8,(-7,-14),(-7,14)), 'c_ela':ex('reta',.98,.95,10,0,(-6,-13),(-6,13)),
 'c_leve':ex('sorriso',.9,.9,4,-6,(-5,-8),(-5,8)), 'c_cam':ex('reta',1,.95,-4,0,(-4,-8),(-4,8)),
 'c_medo':ex('reta',1.22,1.12,5,-6,(-15,-17),(-15,17)), 'c_anima':ex('sorriso',1.08,1,9,-1,(-11,-4),(-11,4)), 'c_ler':ex('reta',.95,.9,5,-10,(-3,-6),(-3,6)),
 'h_verg':ex('reta',.7,.75,-2,9,(-3,-14),(-3,14)), 'h_tedio':ex('reta',.62,.8,-10,2,(4,0),(-8,6)), 'h_rola':ex('torta',.8,.9,8,-10,(-6,0),(-6,0)), 'h_foto':ex('sorriso',1.15,1,-7,-8,(-10,-4),(-10,4)), 'h_feliz':ex('gargalhada',f=1,be=(-10,-5),bd=(-10,5)),
 'h_desc':ex('torta',.62,.4,-10,1,(6,8),(-15,8)), 'h_prov':ex('canto',.66,.55,-10,0,(-15,-9),(3,-5)), 'h_ri':ex('gargalhada',f=1,be=(-9,-5),bd=(-9,5)), 'h_ops':ex('o',1.35,1.3,-9,3,(-18,-8),(-18,8),ir=.88),
 'h_terna':ex('reta',.92,.9,-10,1,(-6,-11),(-6,11)), 'h_cam':ex('reta',1,.95,4,0,(-4,-7),(-4,7))})
itens=[]
def salva(n,corpo,w,h): open(OUT+n+'.svg','w').write('\n'.join(base+corpo+['</svg>'])); itens.append([n,w,h])
def pecas(q,e_,p_,**k):
    global EX,PO,TF
    EX=dict(EXPR[e_],r=3 if q=='chiara' else 0,**k); PO=p_; TF=''; rnd.seed(11); _n[0]=0; i0=len(o); (carlo if q=='carlo' else chiara)(); bl=o[i0:]; del o[i0:]
    seg=[[]]
    for x in bl:
        if x=='<!--CORTE-->': seg.append([])
        else: seg[-1].append(x)
    return seg
def caixa(c,x0,y0): return [f'<g transform="scale({ESC}) translate({-x0} {-y0})">']+c+['</g>']
CB=(-440,60,880,640); CC=(-230,-200,460,480)
POSE={'carlo':['solto','aponta','susto','cintura','abre','coracao','pensa','conversa','explica','ri'],'chiara':['cruza','explica','susto','abre','provoca','coracao','ri','cintura','pensa','solto']}
for q in POSE:
    for p_ in POSE[q]:
        seg=pecas(q,'neutro',p_)
        if q=='carlo': corpo=seg[0]+seg[2]
        else: corpo=seg[0]+seg[2]+seg[4]
        salva(f'corpo_{q}_{p_}',caixa(corpo,*CB[:2]),CB[2]*ESC,CB[3]*ESC)
        i0=len(o)
        if q=='chiara' and p_=='cruza': TF=''; chiara_bracos()
        else: frente(q)
        b=[x for x in o[i0:] if x!='<!--CORTE-->']; del o[i0:]; salva(f'frente_{q}_{p_}',caixa(b,*CB[:2]),CB[2]*ESC,CB[3]*ESC)
seg=pecas('chiara','neutro','cruza'); salva('nuca_chiara',caixa(seg[1],*CC[:2]),CC[2]*ESC,CC[3]*ESC)
for n in list(EXPR):
    if n[:2] not in('c_','h_'): continue
    q='carlo' if n[0]=='c' else 'chiara'; al=dict(EXPR[n])
    for v in 'cmab':
        EXPR['_t']=dict(al); 
        if v in 'ma' and al['b']!='gargalhada': EXPR['_t']['b']='fala'
        if v=='b': EXPR['_t']['f']=1
        kk={"meia":1} if v=="m" else {}
        seg=pecas(q,'_t','solto' if q=='carlo' else 'cruza',**kk); salva(f'cab_{n}_{v}',caixa(seg[1] if q=='carlo' else seg[3],*CC[:2]),CC[2]*ESC,CC[3]*ESC)
def cap(n,f): i0=len(o); f(); b=[x for x in o[i0:] if x!='<!--CORTE-->']; del o[i0:]; salva(n,b,1080,1920)
cap('fundo',lambda:(fundo_r(),raios(.6),poeira())); cap('mesa',lambda:(mesa_q(),frente_r()))
def pedro():
    G('transform="scale(1.6875)"'); rr(0,0,640,486,'#4a1a9a'); [F(f'M{q},0L{q-90},486H{q+90}Z',c,.4) for q,c in((130,PK),(320,'#7ff0ff'),(520,YE))]; [rr(R0.randint(10,620),R0.randint(10,300),12,18,R0.choice([PK,YE,'#7ff0ff',OR]),2) for _ in range(34)]
    rr(0,380,640,110,'#1c0c4a'); L('M0,380H640',YE,8); rr(150,30,340,62,'#fffaf2',10,OU,5); T(320,76,'FEIRA DE GAMES 2003',36,OU,VT)
    gente(300,232,4.1,'#8a5638','#1c1210','#2fb457'); tubo('M400,400C450,380 470,330 468,290',42,'#2fb457',4,4); C(468,268,26,'#8a5638',5)
    F('M418,120H518C518,190 500,222 482,228V248H506V266H430V248H454V228C436,222 418,190 418,120Z',YE); L('M418,120H518C518,190 500,222 482,228V248H506V266H430V248H454V228C436,222 418,190 418,120Z',OU,6); L('M418,136C390,136 392,184 428,188M518,136C546,136 544,184 508,188',OU,7); estrela(468,168,24,'#fff',0,OU,4); T(622,466,'16 11 03',40,'#ffb03a',VT,'end',st='#5a2000',sw=5); E()
i0=len(o); pedro(); b=o[i0:]; del o[i0:]; salva('pedro',b,1080,820)
json.dump(itens,open(OUT+'itens.json','w'))
