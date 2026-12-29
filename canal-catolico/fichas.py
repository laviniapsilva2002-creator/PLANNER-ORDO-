import sys
exec(open('elenco.py').read())
QUEM,FOLHA=sys.argv[1],sys.argv[2]
def fundo_ficha(c1,c2):
    lg('ff',(0,c1,1),(1,c2,1)); a('<rect width="1080" height="1920" fill="url(#ff)"/><rect width="1080" height="1920" fill="url(#pt)" opacity=".10"/>')
def janela(x,y,w,h,tit,cor,fn=None,cor2='#fff'):
    soft(f'M{x+8},{y+14}h{w}v{h}h{-w}Z','#3a0640',.55,'s8'); rr(x,y,w,h,cor,12); a(f'<clipPath id="j{x}_{y}"><rect x="{x}" y="{y+38}" width="{w}" height="{h-38}" rx="10"/></clipPath>'); G(f'clip-path="url(#j{x}_{y})"')
    a(f'<radialGradient id="g{x}_{y}" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="#fff" stop-opacity=".75"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient><rect x="{x}" y="{y}" width="{w}" height="{h}" fill="url(#g{x}_{y})"/><rect x="{x}" y="{y+h*.45:.0f}" width="{w}" height="{h*.55:.0f}" fill="url(#pt)" opacity=".28"/>')
    if fn: fn()
    E(); a(f'<path d="M{x},{y+40}V{y+12}a12,12 0 0 1 12,-12H{x+w-12}a12,12 0 0 1 12,12V{y+40}Z" fill="url(#ycap)"/>'); L(f'M{x+10},{y+4}H{x+w-10}','#fff',2.5,.5); L(f'M{x},{y+40}h{w}',OU,3.4); rr(x,y,w,h,'none',12,OU,5); T(x+18,y+30,tit,30,'#fff',VT,'start')
    for k,(c,g) in enumerate(((YE,'M-5,4h10'),('#7ff0e0','M-5,-5h10v10h-10z'),(PK,'M-5,-5l10,10M5,-5l-10,10'))): X=x+w-88+k*31; rr(X-11,y+9,22,22,c,5,OU,2.4); G(f'transform="translate({X} {y+20})"'); L(g,OU,2.6); E()
N={'carlo':'Carlo','chiara':'Chiara'}[QUEM]
fundo_ficha(*(('#4f7bff','#7a35d0') if QUEM=='carlo' else ('#ff6fb8','#ff9a3c')))
T(48,112,N,104,'#fff',SH,'start',st=OU,sw=16); 
def selo(t): w=len(t)*20+50; rr(1080-48-w,54,w,62,YE,14,OU,5); T(1080-48-w/2,97,t,42,OU,VT)
if FOLHA=='expressoes':
    selo('expressões')
    LS={'carlo':[('rindo','ri','#ffd86a'),('surpreso','susto','#8fe6ff'),('desconfiado','cintura','#c9b0ff'),('pensativo','pensa','#ffc0dc'),('indignado','abre','#ffb07a'),('explicando','explica','#a8eeb0')],
        'chiara':[('rindo','ri','#ffd86a'),('surpreso','susto','#8fe6ff'),('desconfiado','cruza','#c9b0ff'),('pensativo','pensa','#ffc0dc'),('indignado','abre','#ffb07a'),('provocando','provoca','#a8eeb0')]}[QUEM]
    fem={'surpreso':'surpresa','desconfiado':'desconfiada','pensativo':'pensativa','indignado':'indignada'}
    for k,(e_,p_,c) in enumerate(LS):
        x=40+k%2*510; y=156+k//2*586; nome=e_ if QUEM=='carlo' else fem.get(e_,e_)
        if QUEM=='chiara' and e_=='rindo': nome='sorriso_espontâneo'
        ES={'abre':.64,'cintura':.70,'explica':.70,'provoca':.68,'cruza':.72,'ri':.74}.get(p_,.84)
        cx={'explica':x+232,'ri':x+238,'provoca':x+240,'pensa':x+240}.get(p_,x+243)
        janela(x,y,490,560,nome+'.png',c,lambda:figura(QUEM,e_,p_,cx,y+(218 if ES>.8 else 190),ES))
else:
    selo('corpo e poses')
    janela(40,156,480,1330,N.lower()+'_inteiro.png','#bfe8ff' if QUEM=='carlo' else '#ffe0b0',lambda:(pernas(QUEM,280,340,.74 if QUEM=='carlo' else .70),figura(QUEM,'neutro','solto',280,340,.74 if QUEM=='carlo' else .70)))
    PS={'carlo':[('falando','aponta','#ffd86a','tive uma ideia'),('triste','coracao','#c9b0ff','essa doeu'),('provocando','abre','#ffc0dc','e daí?')],'chiara':[('provocando','cruza','#ffd86a','sei...'),('falando','coracao','#c9b0ff','falando sério'),('explicando','explica','#a8eeff','tá, mas e na vida real?')]}[QUEM]
    for k,(e_,p_,c,t_) in enumerate(PS):
        y=156+k*450; janela(550,y,490,430,t_,c,lambda:figura(QUEM,e_,p_,793,y+(166 if p_ not in('abre','cruza') else 150),.66 if p_ not in('abre','cruza') else .60))
    # paleta e marcas
    janela(40,1518,1000,362,'nunca_muda.txt','#fffaf2')
    PL={'carlo':[('#c22f39','vermelho'),('#22305e','marinho'),('#ff9a34','laranja'),('#2346d8','azul royal'),('#3d251c','cabelo'),('#efbb93','pele')],'chiara':[('#eab036','mostarda'),('#5b98c8','azul listra'),('#f8f5ee','creme'),('#1f7a7a','petróleo'),('#3a2018','cabelo'),('#e2a37a','pele')]}[QUEM]
    for k,(c,n) in enumerate(PL): X=122+k*167; C(X,1622,42,c,8); C(X-13,1608,8,'#fff',0,'opacity=".6"'); T(X,1696,n,28,OU,VT); T(X,1722,c.upper(),24,'#7a35d0',VT)
    for k,t_ in enumerate({'carlo':['cabelo cacheado alto, sobrancelhas grossas, sorriso de canto','polo vermelha com faixa, gola marinho, fone laranja no pescoço','colar de contas e relógio digital'],'chiara':['cabelo castanho liso no ombro, sardas, duas presilhas de borboleta','jaqueta mostarda com listras brancas, blusa listrada azul','cruz no pescoço, pulseiras de miçanga, botton de estrela']}[QUEM]): estrela(84,1762+k*42,12,PK,8,OU,2.4); T(108,1773+k*42,t_,34,OU,VT,'start')
a('</svg>'); open(f'edicao/build/ficha-{QUEM}-{FOLHA}.svg','w').write('\n'.join(o))
