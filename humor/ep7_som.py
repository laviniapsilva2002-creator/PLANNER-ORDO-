# episodio 7: a gravacao original corre inteira ate a vinheta do TikTok (60,07 s) -> build/ep7.wav ; uso: python3 ep7_som.py original.wav
EP='ep7'; D=69.5; FALA=60.07; G=.88; EF=1.8
exec(open('som_a.py').read())
for a,b in((13.95,24.6),(31.9,42.9),(49.6,60.1)): chiado(a,b-a,200,900,.03,.3,.3); [passaro(a+1+k*3.1,.05) for k in range(int((b-a)/3.1))]   # lago
chiado(60.1,9.4,200,900,.10,.3,.3); [bip(t,1320,.09,.06) for t in(.02,5.02,13.97,24.62,31.92,44.88,49.62)]
grilo(3.9); vuu(6.2,.4,.12); toc(9.9,.2); baque(12.4,.3); vuu(15.8,.2,.12); vuu(20.9,.2,.12); vuu(26.35,.3,.15); borracha(26.5,400,900,.3,.06); sino(31.3,(1319,1568),.08)
borracha(33.9,900,300,.5,.05); vuu(37.05,.4,.15); sino(37.45,(1047,1319,1568,2093),.10); toc(42.35,.5); borracha(42.4,250,120,.5,.12); toc(42.97,.4); [toc(43.2+k*.45,.25) for k in range(4)]; sino(44.9,(2093,),.10); vuu(45.0,.25,.12)
vuu(50.4,.25,.2); baque(50.55,.3); [plast(50.8+k*.13,.03,.12) for k in range(24)]; plof(58.98,.3); sino(59.5,(1568,2093),.05)
passaro(60.4,.1); poe(61.0,f_(rd(1.1),[50,170],'bp')*env(1.1,.6,.2),.8); toc(61.45,.5)
[poe(62.1+k*.17,f_(rd(.14),[200,1400],'bp')*env(.14,.02,.08),.35) for k in range(22)]; [bip(62.4+k*.9,220,.3,.16) for k in range(4)]; vuu(65.3,.5,.5); chuac(65.9,1.1); chiado(65.95,.5,300,4000,.4); late(66.3,520,.2)
[plast(66.5+k*.23,.05,.2) for k in range(12)]; pru(67.0,.14); pru(68.2,.14); sino(66.9,(1319,1568,2093),.12)
exec(open('som_b.py').read())
