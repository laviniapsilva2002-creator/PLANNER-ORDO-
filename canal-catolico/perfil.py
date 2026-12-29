# Foto de perfil: selfie da dupla (1080x1080, pensada para o recorte redondo)
SO_FUNCOES=1; exec(open('cena_refinada.py').read())
# piscada: fecha so um olho da Chiara
_olho=olho
def olho(x,y,cor,claro,s=1,look=4,cil=0):
    f=EX['f']; EX['f']=1 if f or (EX.get('pisca') and cil>0 and x!=0) else 0; _olho(x,y,cor,claro,s,look,cil); EX['f']=f
_mao=mao
def mao(x,y,rot,tipo,quem,fl=1,s=1):
    if tipo!='paz': return _mao(x,y,rot,tipo,quem,fl,s)
    sk,sd,sl,un=TOM[quem]; w=17
    G(f'transform="translate({x} {y}) rotate({rot}) scale({fl*s} {s})"'); d=lambda p,w_=w: tubo(p,w_,sk,3,3,sd,sl)
    d('M-14,-44L-34,-116'); d('M4,-46L18,-120')
    P='M-22,8C-25,-10 -32,-30 -28,-50C-14,-62 20,-60 30,-46C33,-30 25,-10 22,8Z'; F(P,sk); L('M-22,8C-25,-10 -32,-30 -27,-48M30,-46C33,-30 25,-10 22,8','#4a2026',3.4)
    d('M24,-52C27,-42 22,-34 14,-30',w-1); d('M10,-54C14,-44 10,-36 2,-32',w-1); d('M-23,-14C-20,-28 -8,-34 8,-30',w+1)
    a(f'<ellipse cx="5" cy="-31" rx="6" ry="4.4" fill="{un}"/>'); L('M-27,-88l10,-3M8,-88l10,-1',sd,2,.6); E()
POSES['self']={'e':((-206,500),(-196,660),'solta',0,1,0),'d':((210,500),(200,660),'solta',0,-1,0)}
POSES['paz']={'e':((-206,500),(-196,660),'solta',0,1,0),'d':((236,470),(112,262),'paz',8,-1,1)}
EXPR['selfie1']=ex('gargalhada',.95,.72,0,0,(-9,-5),(-9,5),r=8); EXPR['selfie2']=dict(ex(be=(-4,-4),bd=(-6,4),r=-9),pisca=1)
def fundo_p():
    a('<rect width="1080" height="1080" fill="#ff4fa8"/><rect width="1080" height="1080" fill="url(#ypar)" opacity=".6"/><circle cx="540" cy="470" r="560" fill="url(#ysolar)" opacity=".75"/>')
    G('filter="url(#foco)"'); rr(-20,806,1120,300,'url(#ypainel)'); rr(-20,790,1120,26,'#ffd84a',0,OU,3)
    L('M-10,120C240,190 420,60 560,70S900,170 1090,90','#5a1070',5)
    for x,y,c in((170,166,0),(352,114,1),(540,78,0),(730,112,1),(910,140,0)): a(f'<circle cx="{x}" cy="{y+24}" r="80" fill="url(#ysolar)"/>'); estrela(x,y+26,27,('#fff2a8','#ffd8f0')[c],8,OU,3)
    estrela(78,560,28,YE,-12,OU,3.4); coracao(1004,430,1.6,'#fff',12,OU,2.6); estrela(545,232,20,'#7ff0e0',10,OU,3); E()
def cena_p():
    G('transform="translate(548 186) scale(1.12) translate(-606 -310) rotate(-4 540 540)"'); a('<g filter="url(#luzR)">')
    G('transform="rotate(-3 780 700)"'); figura('chiara','selfie2','paz',776,452,1.5); E()
    G('transform="rotate(4 360 700)"'); figura('carlo','selfie1','self',352,432,1.5)
    E(); E(); E()
if __name__=='__main__':
    fundo_p(); cena_p(); a('</svg>'); open('edicao/build/perfil.svg','w').write('\n'.join(o))
