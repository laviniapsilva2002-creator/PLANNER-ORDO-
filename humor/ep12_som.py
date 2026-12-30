# episodio 12: a gravacao original corre inteira ate a vinheta do TikTok (12,23 s) -> build/ep12.wav ; uso: python3 ep12_som.py original.wav
EP='ep12'; D=21.0; FALA=12.23; G=1.32; EF=1.8
exec(open('som_a.py').read())
chiado(0,21,200,900,.05,.5,.5); [passaro(1+k*3.3,.05) for k in range(6)]
[mosca(1.7+k*.3,.4,.05) if False else vuu(1.7+k*.3,.2,.06) for k in range(2)]; toc(2.45,.3); toc(4.1,.7); baque(4.12,.6); [borracha(4.2+k*.2,500,200,.18,.08) for k in range(4)]; choro(6.1,500,350,.9,.05); [pru(7.9+k*.3,.06) for k in range(3)]; sino(9.86,(1047,1319,1568,2093),.10); sino(10.54,(1175,1480,1760,2349),.08)
vuu(13.2,.3,.3); toc(13.95,.3); [pru(14.05+k*.28,.12/(k+1)) for k in range(3)]; [borracha(14.95+k*.58,300,900,.3,.14) for k in range(4)]; [toc(15.5+k*.58,.5) for k in range(3)]; vuu(17.35,.3,.3); sino(17.45,(1319,1568),.12); sino(18.25,(1047,1319,1568,2093),.22); [bip(18.4+k*.15,(523,659,784,1047)[k%4],.13,.12) for k in range(14)]; chuac(18.27,.5); pru(20.3,.14)
exec(open('som_b.py').read())
