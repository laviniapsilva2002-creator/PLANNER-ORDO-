# episodio 11: a gravacao original corre inteira ate a vinheta do TikTok (61,72 s) -> build/ep11.wav ; uso: python3 ep11_som.py original.wav
EP='ep11'; D=71.0; FALA=61.72; G=.8; EF=1.8
exec(open('som_a.py').read())
sino(.1,(523,392),.12); grilo(.5); [plast(4.1+k*.18,.05,.1) for k in range(5)]; borracha(5.05,400,900,.4,.06); poe(5.95,f_(np.sign(sen(70,1.6)),700)*env(1.6,.1,.3),.10); [bip(6.0+k*.8,440,.25,.08) for k in range(2)]; baque(7.5,.5)
plof(11.0,.2); vuu(13.6,.4,.12); [toc(14.7+k*.24,.2) for k in range(5)]; chiado(16.1,3.2,500,3000,.05); [plof(16.4+k*.4,.12) for k in range(7)]; borracha(20.05,1200,1500,.5,.05)
borracha(20.9,260,200,.5,.05); borracha(22,220,270,.6,.05); vuu(23.3,.3,.2); baque(23.6,.9); sino(23.7,(1568,2093),.08); [toc(24.5+k*.35,.35) for k in range(3)]; [borracha(26.5+k*.9,120,160,.5,.05) for k in range(2)]; vuu(31.4,1.2,.12); sino(31.5,(1047,1319,1568,2093),.07); toc(33.05,.4); pru(33.6,.06)
[toc(36.4+k*.6,.2) for k in range(2)]; plof(38.3,.2); baque(40.2,.4); mosca(44.9,1.6,.05); [toc(46.8+k*.22,.25) for k in range(4)]; vuu(50.74,.2,.12); [sino(52.5+k*.5,(1568,),.05) for k in range(3)]; chuac(56.5,.4); vuu(60.0,.25,.15); baque(60.05,.5)
baque(61.75,.8); [borracha(62.4+k*.14,300,500,.1,.12) for k in range(8)]; vuu(62.4,.9,.3); toc(63.2,.4); vuu(63.95,.25,.25); sino(64.0,(2093,2637),.16); borracha(65.2,700,250,.8,.14); [toc(65.4+k*.12,.12) for k in range(8)]; vuu(66.5,.3,.35); plof(66.8,.5); baque(67.33,1.0); chiado(67.33,.2,100,2000,.3); pru(68.2,.14); sino(69.6,(1319,1568),.12); toc(70.1,.3)
exec(open('som_b.py').read())
