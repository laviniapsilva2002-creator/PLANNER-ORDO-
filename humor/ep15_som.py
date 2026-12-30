# episodio 15: a gravacao original corre inteira ate a vinheta do TikTok (96,04 s) -> build/ep15.wav ; uso: python3 ep15_som.py original.wav
import os
EP='ep15'; D=104.0; FALA=96.04; G=float(os.environ.get('G','1')); EF=1.0
exec(open('som_a.py').read())
baque(.05,.4); vuu(2.3,.2,.2); vuu(4.68,.2,.2); borracha(9.95,700,300,.6,.06); borracha(10.95,200,900,1.0,.10); [bip(12.35+k*.17,(523,659,784,659)[k%4],.14,.06) for k in range(8)]; pop(15.05,.25); borracha(17.15,300,900,.4,.10); poe(18.2,f_(rd(.9),900)*env(.9,.2,.4),.10)
sino(19.5,(1047,1319,1568),.08); toc(21.2,.4); sino(23.2,(2093,2637),.09); vuu(23.8,.4,.2); sino(25.45,(1568,2093),.09); [plast(26.9+k*.2,.03,.15) for k in range(4)]; [toc(29.75+k*.1,.12) for k in range(8)]; poe(31.0,f_(np.sign(sen(80,1.6)),700)*env(1.6,.2,.3),.10); bip(31.6,600,.3,.05)
sino(35.0,(784,988,1175),.06); [toc(38.4+k*.17,.35) for k in range(16)]; [bip(39+k*.6,250,.1,.05) for k in range(4)]; vuu(43.5,.5,.15); pop(45.8,.35); sino(45.85,(1319,1760),.08); vuu(48.2,.3,.3); baque(48.95,.6); chiado(49.0,.6,800,4000,.10); toc(51.7,.5); sino(51.75,(880,1320),.08); sino(55.75,(1047,1568),.08); [borracha(57.5+k*.4,500,350,.3,.05) for k in range(3)]
borracha(61.1,300,600,.5,.05); [sino(61.6+k*.7,(2093+k*60,),.04) for k in range(5)]; vuu(65.35,1.2,.2); baque(68.35,.5); grilo(69.0); vuu(69.65,.2,.2); borracha(71.1,600,250,1.6,.05); [plast(73.15+k*.2,.03,.2) for k in range(7)]; toc(77.25,.6); chiado(77.3,.4,3000,9000,.12); [passo(79.5+k*.11,.35) for k in range(17)]; vuu(81.55,.2,.2)
sino(83.6,(1319,1760,2093),.07); [toc(84.75+k*.22,.45) for k in range(11)]; borracha(87.6,350,900,.5,.07); [toc(89.65+k*.1,.12) for k in range(17)]; baque(91.45,.4); vuu(94.75,.2,.2)
[passo(96.2+k*.18,.35) for k in range(5)]; toc(97.5,.4); toc(98.0,.4); toc(98.5,.4); grilo(98.7); baque(99.5,.9); borracha(99.6,700,250,.9,.10); poe(100.7,f_(np.sign(sen(80,3.2)),700)*env(3.2,.3,.6),.09); toc(100.9,.3); choro(101.1,500,300,.9,.08); [passo(102.1+k*.13,.3) for k in range(13)]
exec(open('som_b.py').read())
