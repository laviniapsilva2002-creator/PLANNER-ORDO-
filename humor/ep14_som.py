# episodio 14: a gravacao original corre inteira ate a vinheta do TikTok (63,74 s) -> build/ep14.wav ; uso: python3 ep14_som.py original.wav
EP='ep14'; D=73.0; FALA=63.74; G=.66; EF=1.2
exec(open('som_a.py').read())
passaro(4.6,.06); passaro(5.8,.05); [toc(6.6+k*.13,.07) for k in range(14)]; [borracha(8.7+k*.75,120,170,.6,.06) for k in range(3)]; baque(12.55,.5); passaro(12.8,.07); vuu(14.5,.2,.12); sino(19.05,(1568,),.06); sino(19.84,(1568,2093),.10)
plof(21.1,.5); [plof(21.25+k*.12,.15) for k in range(5)]; vuu(23.0,.2,.1); sino(25.95,(1568,),.08); passaro(28.1,.06); sino(29.9,(523,659,784,1047),.09); vuu(37.4,.2,.08); sino(38.62,(1568,),.08)
[toc(42.75+k*.2,.13) for k in range(8)]; [passaro(43.4+k*.9,.04) for k in range(3)]; [chiado(44.9+k*.6,.2,2000,8000,.08) for k in range(3)]; baque(50.84,.25); plast(54.55,.2,.12); borracha(57.85,300,900,1.0,.05); vuu(60.85,1.2,.12); [passaro(61.0+k*.45,.05) for k in range(4)]
grilo(64.0); plast(64.7,.2,.15); toc(65.6,.3); passaro(66.2,.08); pru(67.7,.3); borracha(68.95,600,300,.3,.10); [plof(69.4+k*.4,.35) for k in range(6)]; pru(69.9,.25); choro(70.5,500,800,1.6,.10); sino(70.45,(1047,1319,1568),.12); pru(72.2,.25)
exec(open('som_b.py').read())
