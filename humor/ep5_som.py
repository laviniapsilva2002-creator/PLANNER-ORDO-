# episodio 5: a gravacao original corre inteira ate a vinheta do TikTok (73,40 s) -> build/ep5.wav ; uso: python3 ep5_som.py original.wav
EP='ep5'; D=82.0; FALA=73.40; G=.45; EF=2.2
exec(open('som_a.py').read())
amb(0,12.1,[250,1400],.008); amb(12.1,59.4,[60,260],.02); amb(59.4,77.3,[90,500],.02); amb(77.3,82,[250,1400],.02)
sino(.1,(1047,1319,1568),.08); toc(5.25,.3); chiado(5.3,.6,1500,6000,.12); borracha(5.25,300,1100,.3,.08); vuu(8.1,.3,.1); plast(8.5,.12,.15); plof(8.95,.3); late(9.3,520,.1)
[passo(12.3+k*.35,.25) for k in range(5)]; sino(15.25,(1319,1568),.07); borracha(16.95,900,300,.4,.06); grilo(17.2); [toc(23.0+k*.57,.35) for k in range(5)]
[passo(27.1+k*.35,.2) for k in range(4)]; plof(28.5,.25); sino(29.6,(1047,1319,1568,2093),.08); toc(34.98,.3); vuu(41.6,.6,.12); [vuu(45.12+k*.16,.15,.14) for k in range(6)]; plof(46.4,.25); [vuu(47.6+k*.285,.2,.09) for k in range(9)]
[baque(51.1+k*.285,.22) for k in range(8)]; vuu(51.9,.35,.18); plof(52.35,.6); toc(53.4,.25); toc(54.26,.3)
[chuac(t,.4) for t in(57.0,57.75,58.12,58.68)]; vuu(59.45,.4,.2); chuac(59.85,.6); chiado(59.85,.6,100,900,.2); [passaro(60.0+k*.15,.05) for k in range(3)]; chiado(60.6,.6,900,3000,.10)
[chuac(t,.3) for t in(62.95,63.35,63.95,64.3,64.75,65.05,65.4,65.7,66.0)]; borracha(67.7,300,900,.25,.05)
grilo(73.6); grilo(74.1); grilo(74.55); toc(74.75,.5); borracha(74.8,900,250,.5,.12); [chuac(75.55+k*.12,.5) for k in range(7)]; vuu(76.4,.7,.5); borracha(76.45,300,1500,.7,.2); chiado(75.5,1.8,80,420,.5)
sino(77.4,(784,988),.1); [toc(77.7+k*.7,.6) for k in range(6)]; choro(79.4,620,420,.6,.12); choro(80.4,640,420,.6,.12); late(81.2,520,.18)
exec(open('som_b.py').read())
