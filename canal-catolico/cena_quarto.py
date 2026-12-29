# Quarto dos dois amigos (anos 2000), versao equilibrada
# Identidade visual oficial (anos 2000). Rostos, cabelos e proporcoes vem intactos de personagens.py
exec(open('base.py').read())
p=open('personagens.py').read()
def t(x,y,n=1):
    global p
    assert p.count(x)==n,(p.count(x),x[:60]); p=p.replace(x,y)
# Carlo: polo de rugby com faixa, fone laranja e relogio digital
t("    soft('M-240,230C-150,260 -140,460","    F('M-240,352C-100,372 100,372 240,352V424C100,444 -100,444 -240,424Z','#fbf6ee'); F('M-240,372C-100,392 100,392 240,372V404C100,424 -100,424 -240,404Z','#2346d8')\n    soft('M-240,230C-150,260 -140,460")
t("'#33457f' if s<0 else '#4761ad'","'#f07a1c' if s<0 else '#ff9a34'"); t("'#0c1233',.7,'s8'),(f'M{x+20}","'#8a2410',.7,'s8'),(f'M{x+20}"); t("'#b9caff',.8","'#fff0c0',.8")
t("R(222,333,30,30,'#8fe0dc',5,0); L('M237,340v9l7,4','#143a4a',2.6)","R(220,336,34,22,'#b8e08a',3,0); T(237,354,'10:08',17,'#22301a','VT323')")
# Carlo: colar de contas
t("    # gola marinho levantada\n","    [C(round(4+46*math.cos(q/12*math.pi),1),round(204+34*math.sin(q/12*math.pi),1),5,('#fff8ec','#e8d2b0')[q%2],2.6) for q in range(13)]\n    # gola marinho levantada\n")
# Chiara: jaqueta esportiva com listras brancas e um botton
t("    G('transform=\"translate(4 200) scale(0.84 1) translate(-4 -200)\"')\n    vol('M-40,92","    for d_ in('M172,286C226,350 232,420 206,470','M158,290C210,352 216,420 190,470'): L(d_,'#fff6e6',6,.95)\n    for d_ in('M-164,288C-216,352 -224,430 -194,474','M-150,292C-200,354 -208,430 -178,474'): L(d_,'#fffaf0',6,.95)\n    G('transform=\"translate(4 200) scale(0.84 1) translate(-4 -200)\"')\n    vol('M-40,92")
t("    vol('M-106,412C-86,406","    for d_ in('M168,494C96,522 6,512 -66,474','M172,480C100,507 10,497 -60,460'): L(d_,'#fff6e6',6,.95)\n    vol('M-106,412C-86,406")
t("    # rosto e cabelo\n","    estrela(-116,312,16,'#ff3f9e',10,'#fff',5)\n    # rosto e cabelo\n")
t("    for d in('M36,-152C10,-120","    borboleta(-92,-74,1.0,'#ff3f9e',-28); borboleta(-112,-28,.82,'#35c8e8',-16)\n    for d in('M36,-152C10,-120")
t("    L('M-108,414L-122,476','#1d5a58',11); L('M-108,414L-122,476','#36a39e',7); G('stroke-dasharray=\"5 6\"'); L('M-108,416L-122,476','#f3c35a',4); E()","""    for dx in(0,14):
        for k in range(9): q=k/8; C(round(-110+dx-14*q,1),round(413+63*q,1),5,('#ff3f9e','#ffd02e','#35c8e8','#2fb457','#fff','#7a35d0')[(k+dx)%6],2.4)""")
exec(p); exec(open('cenario.py').read()); exec(open('cenario_y2k.py').read()); exec(open('cenario_quarto.py').read())
def borboleta(x,y,s,c,r):
    G(f'transform="translate({x} {y}) rotate({r}) scale({s})"'); d='M0,0C-6,-22 -28,-22 -24,-4C-32,6 -16,18 0,3C16,18 32,6 24,-4C28,-22 6,-22 0,0Z'; soft('M-20,8C0,20 20,12 24,4','#14060c',.7,'s3',7); F(d,c); L(d,'#2a1030',2.6); L('M-17,-11C-12,-14 -8,-10 -6,-6M17,-11C12,-14 8,-10 6,-6','#fff',2.6,.9); L('M0,-6V9','#fff',4); E()
parede_q()
soft('M150,950C120,1200 60,1300 20,1600H560C540,1300 480,1100 440,900Z','#3a0650',.4,'s16'); soft('M620,960C590,1200 560,1300 540,1600H1060C1040,1300 980,1100 940,960Z','#3a0650',.4,'s16')
carlo(); chiara(); chiara_bracos(); carlo_braco(); mesa_q(); luz_y(); legenda_q('Carlo, ','sai da internet!')
a('</svg>'); open('cena-quarto.svg','w').write('\n'.join(o))
