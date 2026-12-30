# episodio 9: a gravacao original corre inteira ate a vinheta do TikTok (143,94 s) -> build/ep9.wav ; uso: python3 ep9_som.py original.wav
import os
EP='ep9'; D=152.5; FALA=143.94; G=float(os.environ.get('G','1')); EF=1.5
exec(open('som_a.py').read())
[toc(.1+k*.3,.14) for k in range(5)]; [bip(1.7+k*.35,900+200*(k%2),.2,.05) for k in range(3)]; vuu(8.0,.3,.12); pop(17.45,.2); pop(18.78,.2); pop(19.88,.2); poe(20.7,f_(np.sign(sen(70,.9)),700)*env(.9,.1,.3),.08)
poe(21.8,f_(np.sign(sen(64,1.3)),700)*env(1.3,.1,.3),.10); [bip(23.3+k*.42,(440,370,520)[k%3],.3,.06) for k in range(5)]; [toc(24.8+k*.12,.1) for k in range(7)]; sino(26.0,(1568,2093),.07); poe(33.75,f_(np.sign(sen(110,1.3)),1200)*env(1.3,.3,.3),.09)
[toc(37.2+k*.13,.12) for k in range(24)]; chiado(41.3,1.2,1200,5000,.05); baque(44.15,.7); toc(44.4,.5); borracha(46.0,300,700,.8,.06); vuu(45.86,.3,.2); sino(54.0,(784,988),.05); borracha(70.75,900,1300,.4,.06); [plast(72.12+k*.05,.05,.12) for k in range(6)]
borracha(77.1,200,420,1.3,.05); pop(80.7,.25); pop(81.2,.25); [toc(82.9+k*.13,.16) for k in range(8)]; plof(85.7,.25); [toc(86.75+k*.16,.25) for k in range(6)]; plof(88.1,.2); [toc(89.95+k*.12,.15) for k in range(7)]; borracha(90.9,300,1300,.35,.12); chiado(90.95,.9,1500,7000,.10)
[toc(94.6+k*.25,.4) for k in range(5)]; baque(94.55,.5); [baque(97.6+k*.16,.35) for k in range(4)]; vuu(98.4,.3,.2); sino(105.95,(1047,1319,1568,2093),.10); borracha(118.7,250,600,2.4,.04); chuac(123.2,.5); [plast(124.7+k*.24,.05,.2) for k in range(11)]
sino(129.15,(1047,1319,1568),.09); chiado(131.6,3.1,120,900,.08); [chiado(135+k*.35,.25,1500,6000,.10) for k in range(9)]; baque(142.7,.4)
grilo(144.1); grilo(145.3); borracha(146.3,250,700,1.3,.16); toc(148.0,.35); vuu(147.95,.2,.2); plast(148.2,.2,.3); borracha(149.8,500,350,.5,.10); chiado(150.2,1.2,2000,7000,.12); late(151.2,.3)
exec(open('som_b.py').read())
