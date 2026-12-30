# episodio 17: a gravacao original (com a risada do fim) corre inteira ate a vinheta do TikTok (63,18 s) -> build/ep17.wav ; uso: python3 ep17_som.py original.wav
import os
EP='ep17'; D=71.5; FALA=63.18; G=float(os.environ.get('G','1')); EF=1.2
exec(open('som_a.py').read())
poe(0,f_(rd(1.4),500)*env(1.4,.2,.4),.10); pru(.5,.3); [vuu(x,.15,.15) for x in (1.38,2.3,3.4,4.06)]; toc(4.1,.4)
sino(8.6,(784,),.08); sino(8.72,(988,),.08); [bip(9.0+k*.3,(700,560)[k%2],.2,.04) for k in range(4)]; borracha(10.25,1200,250,1.35,.10); poe(10.25,f_(rd(1.35),700)*env(1.35,.1,.2),.14); [pop(11.72+k*.18,.35) for k in range(3)]; [bip(12.5+k*.3,(700,560)[k%2],.2,.04) for k in range(5)]
[toc(14.05+k*.19,.35) for k in range(10)]; borracha(14.1,700,400,.6,.06); plast(16.02,.15,.4); vuu(16.0,.2,.25); poe(17.45,f_(rd(3.1),600)*env(3.1,.2,.3),.07); toc(18.88,.45); grilo(21.2); sino(22.7,(1047,1319,1568,2093),.10); poe(22.7,f_(rd(2.8),[500,2500],'bp')*env(2.8,.3,.4),.05)
pop(25.7,.35); vuu(26.1,.45,.35); poe(26.75,f_(rd(.95),600)*env(.95,.1,.2),.09); baque(26.8,.4)
[passo(28.3+k*.12,.35) for k in range(8)]; [bip(29.55+k*.22,1100,.08,.06) for k in range(3)]; plast(30.42,.2,.5); vuu(30.4,.2,.25); sino(33.1,(1568,2093,2637),.08); baque(35.52,.4); pop(37.45,.35); vuu(37.7,.45,.35); poe(38.34,f_(rd(.75),800)*env(.75,.1,.1),.12); borracha(38.35,900,500,.7,.06)
vuu(41.2,.35,.2); plast(41.6,.12,.4); [poe(42.95+k*.43,f_(np.sign(sen((523,494,440)[k%3],.42)),1500)*env(.42,.08,.12),.035) for k in range(8)]; toc(44.32,.5)
[toc(46.7+k*.1,.2) for k in range(15)]; sino(47.35,(1568,2093),.08); [plast(50.95+k*.12,.1,.4) for k in range(2)]; borracha(52.7,300,700,.6,.08); vuu(55.46,.15,.2); poe(56.05,f_(rd(2.4),800)*env(2.4,.1,.2),.11); toc(56.95,.6); [plast(57.05+k*.08,.06,.35) for k in range(9)]; borracha(57.1,400,1100,.9,.10)
poe(60.45,f_(rd(2.7),700)*env(2.7,.1,.3),.07); [plast(61.0+k*.6,.05,.25) for k in range(4)]
poe(63.3,f_(rd(1.6),900)*env(1.6,.3,.5),.05); baque(64.6,.35); borracha(65.15,1300,300,.6,.12); baque(65.78,.95); chiado(65.8,.7,1500,7000,.16); grilo(66.6); plast(67.45,.08,.3); [toc(67.7+k*.21,.35) for k in range(17)]; borracha(67.7,700,420,.7,.06); choro(69.7,520,330,.9,.07); sino(70.6,(1047,1319),.05)
exec(open('som_b.py').read())
