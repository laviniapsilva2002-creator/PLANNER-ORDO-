# episodio 6: a gravacao original corre inteira ate a vinheta do TikTok (73,12 s) -> build/ep6.wav ; uso: python3 ep6_som.py original.wav
EP='ep6'; D=81.5; FALA=73.12; G=.8; EF=1.6
exec(open('som_a.py').read())
amb(0,7.1,[250,1400],.01); amb(12.3,15.8,[250,1400],.01); amb(73.1,75.9,[90,500],.02); amb(75.9,81.5,[250,1400],.02)
for a,b in((7.2,12.2),(15.9,24.9),(24.95,33.6)): chiado(a,b-a,400,2500,.03,.2,.3)   # torcida na TV
vuu(1.7,.3,.2); plof(3.7,.4); late(4.0,520,.1); vuu(5.95,.25,.12); toc(9.0,.3); baque(10.85,.4); grilo(12.6); grilo(13.1); [toc(12.4+k*.12,.12) for k in range(10)]
[plast(16.3+k*.75,.08,.12) for k in range(3)]; vuu(20.95,.35,.18); plof(21.38,.6); borracha(21.4,300,1000,.35,.1); toc(23.02,.4)
chiado(25.2,1.6,100,600,.2); [borracha(27+k*.8,200,420,.4,.04) for k in range(3)]; chiado(29.5,3.4,500,3500,.10,.3,.5); [toc(29.6+k*.11,.14) for k in range(30)]; sino(30.7,(1319,1568),.08); toc(33.05,.3)
[passo(34.65+k*.196,.35) for k in range(5)]; vuu(40.1,.25,.2); sino(40.2,(1047,1319,1568,2093),.10); plof(41.5,.6); borracha(41.6,500,200,.4,.08); [plast(42.6+k*.35,.1,.12) for k in range(5)]; plof(44.75,.5); tapa(45.8,.35)
borracha(48.75,200,900,1.0,.07); plof(49.8,.8); vuu(49.85,.5,.3); toc(50.38,.5); borracha(50.4,900,400,.25,.08); [passo(52.3+k*.196,.35) for k in range(7)]; [plast(54.4+k*.28,.1,.09) for k in range(12)]
sino(62.7,(1047,1319,1568,2093),.12); plof(67.7,.3); toc(69.7,.5); grilo(70.1); grilo(70.55); toc(71.55,.3); borracha(71.6,700,250,1.2,.06)
late(74.0,520,.2); chiado(74.4,.3,1500,5000,.25); plof(74.8,.5); baque(75.15,.9); borracha(75.2,120,240,.6,.2); [passo(75.95+k*.105,.5) for k in range(20)]; vuu(76.4,.3,.4); vuu(77.2,.3,.4); poe(78.05,f_(rd(.3),[300,3000],'bp')*env(.3,.01,.2),.3)
grilo(78.6); grilo(79.1); grilo(79.7); [plast(80.4+k*.2,.05,.2) for k in range(4)]
exec(open('som_b.py').read())
