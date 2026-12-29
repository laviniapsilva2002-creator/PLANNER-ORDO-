# Guias visuais: python3 guia.py interface | cenario
import sys
SO_FUNCOES=1; exec(open('cena_refinada.py').read())
FX=open('fichas.py').read(); exec(FX[FX.index('def fundo_ficha'):FX.index("N={'carlo'")])
def selo(t): w=len(t)*20+50; rr(1080-48-w,54,w,62,YE,14,OU,5); T(1080-48-w/2,97,t,42,OU,VT)
def titulo(t): T(48,112,t,92,'#fff',SH,'start',st=OU,sw=16)
def bt(x,y,w,h,t,c='#eeeafc',f=32): soft(f'M{x+4},{y+8}h{w}v{h}h{-w}Z','#3a0640',.4,'s3'); rr(x,y,w,h,c,10,OU,4); L(f'M{x+10},{y+6}H{x+w-10}','#fff',3,.8); L(f'M{x+8},{y+h-6}H{x+w-8}',OU,3,.25); T(x+w/2,y+h/2+f*.35,t,f,OU,'Montserrat')
def pasta(x,y,c,t): soft(f'M{x-50},{y+34}h108v14h-108z','#3a0640',.5,'s5'); vol(f'M{x-54},{y-36}h36l12,14h60v62h-108z',c,[],3.4,OU); vol(f'M{x-58},{y-12}h116l-8,54h-100z',c,[(f'M{x+10},{y-16}h60v70h-44z',OU,.25,'s8'),(f'M{x-50},{y-7}h98','#fff',.8,'s3',4)],3.4,OU); T(x,y+76,t,30,OU,VT)
def nota_(x,y,t,q='middle',c='#fff',s=32): T(x,y,t,s,c,VT,q)
F_=sys.argv[1]
if F_=='interface':
    fundo_ficha('#7a35d0','#ff3f9e'); titulo('Interface'); selo('assinatura do canal')
    def j1():
        for k,(x,t) in enumerate(((84,'apontar'),(228,'clicar'),(374,'arrastar'))):
            if k==1:
                for i in range(8): g=i*math.pi/4+.2; L(f'M{x+30*math.cos(g):.0f},{258+30*math.sin(g):.0f}L{x+48*math.cos(g):.0f},{258+48*math.sin(g):.0f}',(PK,YE)[i%2],7)
            if k==2: rr(x-34,226,62,50,'#7ff0e0',6,OU,3); L(f'M{x-60},236h16M{x-66},252h22M{x-60},268h16',PU,4)
            seta(x,256,.92); nota_(x+16,386,t,c=OU)
    janela(40,156,490,256,'cursor.cur','#fffaf2',j1)
    def j2():
        nota_(580,246,'abrindo a vida dos outros','start',OU,34); rr(578,266,424,56,'#fff',10,OU,4)
        for k in range(14): rr(586+k*29.3,274,24,40,(PK,YE,'#35c8e8',PU)[k%4] if k<10 else '#eee6f8',4)
        nota_(790,372,'71%',c=PU,s=44)
    janela(550,156,490,256,'carregando...','#fffaf2',j2)
    def j3():
        nota_(66,514,'chiara diz:','start',PU,34); T(66,556,'Tá comparando de novo?',32,OU,'Montserrat','start'); nota_(66,610,'carlo diz:','start','#e0217f',34); T(66,652,'...talvez.',32,OU,'Montserrat','start'); rr(64,684,442,50,'#fff',8,OU,3.4); nota_(80,720,'chiara está digitando...','start','#7a6a90',32)
    janela(40,436,490,322,'conversa','#fffaf2',j3)
    def j4():
        rr(574,496,442,104,'#1a1238',12,OU,3.4); nota_(594,540,'faixa 03','start','#7ff0e0',36); nota_(996,540,'02:14','end','#7ff0e0',36)
        for k in range(26): h=8+26*abs(math.sin(k*1.7)); rr(594+k*15.6,588-h,11,h,(PK,YE,'#7ff0e0')[k%3],2)
        rr(574,618,442,12,'#d9d4f4',6,OU,2.6); C(720,624,13,YE,3.4)
        for k,(d) in enumerate(('M10,-14L-10,0L10,14Z','M-10,-16L16,0L-10,16Z','M-12,-14h8v28h-8zM4,-14h8v28h-8z','M-10,-14L10,0L-10,14Z')): x=644+k*98; C(x,694,32,('#eeeafc',PK,YE,'#eeeafc')[k],4); G(f'transform="translate({x} 694)"'); F(d,OU); E()
    janela(550,436,490,322,'player de música','#fffaf2',j4)
    def j5(): [pasta(130+k*164,880+(j)*150,c,t) for j,l in enumerate(((('#ffd02e','fotos'),('#7fd8ff','vídeos'),('#ff9ad0','diário')),(('#a8eeb0','orações'),('#c9b0ff','músicas'),('#ffb07a','perguntas')))) for k,(c,t) in enumerate(l)]
    janela(40,782,560,360,'pastas e arquivos','#fffaf2',j5)
    def j6():
        C(686,888,38,YE,4); T(686,906,'!',50,OU,BW); T(740,884,'Fechar sem',29,OU,'Montserrat','start'); T(740,922,'responder ela?',29,OU,'Montserrat','start'); bt(652,1000,160,66,'Sim'); bt(836,1000,160,66,'Não','#ffc2e0'); seta(940,1040,.8)
    janela(620,782,420,360,'aviso','#fffaf2',j6)
    def j7():
        soft('M74,1244h420v96h-420z','#3a0640',.4,'s8'); rr(66,1226,420,100,'#fffaf2',14,OU,4); C(118,1276,30,PK,3.4); coracao(118,1276,1.0,'#fff',0,OU,2.4); T(164,1268,'Chiara entrou',30,OU,'Montserrat','start'); nota_(164,1304,'agora mesmo','start',PU,30)
        rr(66,1346,420,60,'#fffaf2',14,OU,4); estrela(100,1376,16,YE,8,OU,2.6); nota_(130,1387,'lembrete: rezar às 21h','start',OU,34)
    janela(40,1166,490,270,'notificações','#bfe8ff',j7)
    def j8():
        for k in range(4): s=1-.2*k; a(f'<g transform="translate({604+k*104} {1240+k*34}) scale({s:.2f})" opacity="{1-.18*k:.2f}">'); rr(0,0,130,104,'#fffaf2',9,OU,4); rr(2,2,126,22,(PK,PU,RY,'#35c8e8')[k],7); E()
        L('M610,1392C700,1420 860,1424 980,1394M960,1384L984,1392L970,1412',OU,5)
    janela(550,1166,490,270,'transição: minimizar','#ffe98a',j8)
    def j9():
        i0=len(o); E_=None
        for k,(t,d) in enumerate((('1','o cursor sempre clica em algo que a história pede'),('2','uma janela por ideia, no máximo três na tela'),('3','cada clique, abrir e fechar tem o seu som'),('4','depois da janela, a cena volta para Carlo e Chiara'),('5','tela cheia de interface: até 1/3 do vídeo'))): C(92,1540+k*62,22,(PK,YE,'#7ff0e0',OR,'#c9b0ff')[k],3.4); T(92,1550+k*62,t,28,OU,'Montserrat'); nota_(134,1551+k*62,d,'start',OU,38)
    janela(40,1460,1000,400,'regras.txt','#fffaf2',j9)
else:
    fundo_ficha('#2346d8','#ff3f9e'); titulo('Cenário'); selo('luz, planos e cores')
    def mini(x,y,w,sel):
        k=w/1080; G(f'transform="translate({x} {y}) scale({k})"'); sel(); E()
    def plano(n,x,y,t,sel,c):
        def f(): mini(x,y+40,320,sel)
        janela(x,y,320,609,f'{n} {t}',c,f)
    plano('1',40,156,'fundo suave',fundo_r,'#ffd0e8'); plano('2',380,156,'personagens',lambda:dupla(),'#fff0c0'); plano('3',720,156,'mesa e perto',lambda:(mesa_q(),frente_r()),'#c8f0ff')
    def j2():
        G('transform="translate(40 830) scale(.4815)"'); fundo_r(); raios(.6); dupla(); mesa_q(); raios(.13); luz_y(); frente_r(); E()
        G('transform="translate(150 960) rotate(38)"'); soft('M0,-14H190V-34L250,0L190,34V14H0Z','#3a0640',.6,'s5'); F('M0,-14H190V-34L250,0L190,34V14H0Z',YE); L('M0,-14H190V-34L250,0L190,34V14H0Z',OU,5); E(); 
    janela(40,790,520,962,'4 tudo junto + luz','#fff',j2)
    def j3():
        for k,t in enumerate(('a luz vem da janela, à esquerda','brilho quente na borda esquerda','sombra roxa, nunca preta','sombra caindo para a direita','fundo desfocado de leve')): estrela(608,872+k*52,13,PK,8,OU,2.4); nota_(632,883+k*52,t,'start',OU,31)
    janela(580,790,460,330,'luz.txt','#fffaf2',j3)
    def j4():
        for k,(c,t) in enumerate(((PK,'rosa parede'),(RY,'azul painel'),(YE,'amarelo'),(PU,'roxo'),(OR,'laranja'),('#35c8e8','ciano'),('#2fb457','verde'),(OU,'contorno'))): x=640+k%4*113; y=1240+k//4*134; C(x,y,36,c,6); C(x-11,y-12,7,'#fff',0,'opacity=".6"'); nota_(x,y+66,t,c=OU,s=24); nota_(x,y+88,c.upper(),c=PU,s=23)
    janela(580,1142,460,334,'cores.txt','#fffaf2',j4)
    def j5():
        for k,t in enumerate(('dois pôsteres, quatro fotos','uma prateleira com até 3 grupos','até 6 objetos na mesa','fé discreta: 2 ou 3 sinais','sempre um respiro na parede')): estrela(608,1582+k*44,12,YE,8,OU,2.4); nota_(632,1592+k*44,t,'start',OU,31)
    janela(580,1498,460,304,'organização.txt','#fffaf2',j5)
    nota_(540,1862,'o quarto é sempre o mesmo; só mudam a hora e a bagunça do dia',s=36)
a('</svg>'); open(f'edicao/build/guia-{F_}.svg','w').write('\n'.join(o))
