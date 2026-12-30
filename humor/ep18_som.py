# episodio 18: a gravacao original (com a risada do fim) corre inteira ate a vinheta do TikTok (143,92 s) -> build/ep18.wav ; uso: python3 ep18_som.py original.wav
import os
EP='ep18'; D=153.0; FALA=143.92; G=float(os.environ.get('G','1')); EF=1.1
exec(open('som_a.py').read())
[passo(.45+k*.15,.3) for k in range(6)]; sino(3.2,(1047,1319,1568,2093),.08); plast(13.7,.12,.35); borracha(14.9,900,300,1.2,.06); [pop(15.2+k*.4,.3) for k in range(4)]; [passo(19.5+k*.15,.3) for k in range(7)]
sino(26.7,(523,622,784),.10); plast(28.4,.12,.35); [passaro(36.5+k*.5,.25) for k in range(4)]; sino(38.4,(1568,2093),.07); [passaro(40.7+k*.7,.2) for k in range(4)]; borracha(44.55,300,1300,.5,.10); borracha(45.7,500,1200,1.6,.05)
[passo(48.05+k*.17,.35) for k in range(11)]; toc(50.0,.45); sino(51.85,(784,988,1175),.08); pop(53.4,.4); [bip(53.5+k*.18,1300,.08,.04) for k in range(4)]; [passaro(54.4+k*.35,.2) for k in range(3)]; [pop(55.65+k*.2,.4) for k in range(4)]; [vuu(57.46+k*.32,.12,.2) for k in range(4)]
pop(60.65,.4); [passo(62.7+k*.16,.35) for k in range(26)]; late(65.5,.25); late(65.9,.25); [passo(67+k*.13,.3) for k in range(5)]
vuu(78.0,.4,.25); pop(78.45,.4); [passaro(80.1+k*.3,.25) for k in range(4)]; plast(86.8,.12,.35); borracha(92.4,900,300,.6,.10); baque(93.05,.3); [sino(99.6+k*.7,(392+k*60,),.05) for k in range(3)]; toc(104.85,.35); plast(110.7,.08,.3); toc(112.5,.35)
passaro(119.6,.25); pop(120.65,.4); [toc(124.2+k*.25,.3) for k in range(13)]; grilo(125.6); borracha(129.6,300,900,.5,.06); borracha(132.08,400,2100,.5,.16); baque(132.1,.8); chiado(132.1,.3,1500,7000,.12); [vuu(132.4+k*.2,.12,.2) for k in range(3)]; borracha(137.3,1500,600,.3,.06)
[passo(141.7+k*.42,.25) for k in range(5)]
[passo(144.05+k*.2,.35) for k in range(6)]; grilo(145.2); borracha(146.5,700,300,.6,.09); toc(147.68,.6); sino(148.0,(523,622,784),.12); [passaro(149.6+k*.45,.28) for k in range(3)]; choro(149.8,560,380,1.0,.08); pop(150.6,.45); choro(151.2,480,300,1.1,.07); sino(152.2,(392,),.05)
exec(open('som_b.py').read())
