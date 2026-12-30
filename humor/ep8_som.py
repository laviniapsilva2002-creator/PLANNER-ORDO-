# episodio 8: a gravacao original corre inteira ate a vinheta do TikTok (37,92 s) -> build/ep8.wav ; uso: python3 ep8_som.py original.wav
EP='ep8'; D=48.0; FALA=37.92; G=.6; EF=1.8
exec(open('som_a.py').read())
def fone_(t,v=.12,d=.7): [poe(t+k*.05,sen(1400 if k%2 else 1150,.05)*env(.05,.004,.01),v) for k in range(int(d/.05))]
amb(0,29,[250,1400],.012); amb(37.9,48,[250,1400],.02); grilo(1.6); plast(2.0,.1,.1); sino(6.5,(1568,2093),.05); chiado(7.75,.8,1500,6000,.12); pru(8.4,.06); [toc(12.05+k*.35,.25) for k in range(3)]; toc(14.35,.4)
[plast(16.35+k*.18,.12,.08) for k in range(10)]; sino(17.3,(1047,1319,1568,2093),.08); borracha(18.3,600,200,.4,.08); [vuu(19.6+k*.3,.15,.08) for k in range(3)]; sino(24.1,(1319,1568),.07)
vuu(26.66,.35,.25); vuu(27.4,.45,.25); chuac(27.88,.8); borracha(29.1,200,600,.5,.08); borracha(29.9,200,800,.6,.08); plof(30.65,.5)
poe(30.87,f_(np.sign(sen(95,1.8)),900)*env(1.8,.1,.3),.10); chiado(30.9,1.8,600,4000,.10); vuu(32.8,.3,.12); choro(33.45,900,1300,.45,.08); vuu(35.6,.25,.2); [baque(35.1+k*.35,.3) for k in range(8)]
sino(37.95,(1047,1319,1568,2093),.2); chuac(37.97,.5); [bip(38.2+k*.16,(523,659,784,1047)[k%4],.14,.14) for k in range(12)]; fone_(40.6,.22); borracha(41.2,300,180,.4,.1); fone_(41.75,.22); toc(42.65,.6); fone_(42.9,.22); vuu(43.95,.25,.4); plof(44.05,.4); fone_(44.2,.22)
toc(45.35,.5); vuu(45.4,.3,.35); sino(45.7,(1319,1568),.15); [plast(46.0+k*.35,.06,.15) for k in range(5)]; borracha(46.7,900,250,.8,.14); pru(47.3,.12)
exec(open('som_b.py').read())
