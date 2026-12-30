# episodio 13: a gravacao original corre inteira ate a vinheta do TikTok (33,88 s) -> build/ep13.wav ; uso: python3 ep13_som.py original.wav
EP='ep13'; D=44.0; FALA=33.88; G=.7; EF=1.8
exec(open('som_a.py').read())
amb(0,44,[120,900],.01); borracha(.05,200,320,.5,.05); [toc(.15+k*.33,.2) for k in range(3)]; borracha(1.35,300,700,.35,.05); vuu(1.84,.2,.12); toc(2.7,.3); grilo(3.05,); [plof(4.5+k*.2,.10) for k in range(4)]; baque(5.4,.5); chiado(6.35,.6,100,900,.2); [toc(6.4+k*.07,.12) for k in range(8)]
toc(9.92,.5); borracha(9.95,800,300,.3,.10); grilo(12.35); [vuu(13.2+k*.28,.2,.09) for k in range(5)]; sino(14.96,(1047,1319,1568,2093),.10); plast(16.6,.2,.1); pru(17.4,.10); vuu(20.28,.4,.12); vuu(23.42,.7,.18); [borracha(26.5+k*.45,900,1300,.15,.05) for k in range(3)]; pru(30.7,.10)
[vuu(31.95+k*.25,.2,.12) for k in range(5)]; plof(33.9,.4); pru(34.1,.2); pru(34.8,.2); borracha(35.65,500,200,.6,.12); [toc(36.75+k*.18,.35) for k in range(4)]; toc(37.5,.9); vuu(37.62,.45,.4); baque(38.08,1.1); chiado(38.1,.5,100,2500,.3); [plast(38.3+k*.1,.05,.12) for k in range(5)]
[chiado(38.9+k*.45,.25,1500,6000,.09) for k in range(10)]; sino(38.7,(1319,1568,2093),.12); passaro(40,.1); pru(41.6,.14); sino(42.1,(2093,),.15); borracha(43.0,250,350,.3,.06)
exec(open('som_b.py').read())
