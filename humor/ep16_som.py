# episodio 16: a gravacao original corre inteira ate a vinheta do TikTok (62,09 s) -> build/ep16.wav ; uso: python3 ep16_som.py original.wav
import os
EP='ep16'; D=70.5; FALA=62.09; G=float(os.environ.get('G','1')); EF=1.0
exec(open('som_a.py').read())
poe(.02,f_(np.sign(sen(140,.35)),900)*env(.35,.1,.2),.08); vuu(2.0,.25,.2); [bip(4.1+k*.25,(880,660)[k%2],.18,.05) for k in range(4)]; toc(5.2,.5); baque(7.72,.7); [toc(7.72+k*.35,.6) for k in range(3)]; chiado(7.8,.8,2000,7000,.08)
[toc(8.62+k*.56,.5) for k in range(4)]; [vuu(8.62+k*.56,.2,.15) for k in range(4)]; pru(9.25,.3); sino(11.05,(1568,2093),.08); [sino(11.6+k*.45,(2093,),.05) for k in range(3)]; chiado(13.2,2.1,1500,6000,.09); borracha(13.2,200,900,1.2,.06)
bip(15.5,700,.12,.06); chiado(15.6,.9,600,2500,.05); [baque(16.75+k*.294,.6) for k in range(4)]; baque(17.8,.9); [toc(17.95+k*.08,.4) for k in range(5)]; vuu(18.85,.2,.3); [baque(18.95+k*.26,.35) for k in range(3)]; late(20.5,.3)
[vuu(21.3+k*.42,.2,.1) for k in range(6)]; chiado(23.88,.12,2000,6000,.2); pru(25.3,.3); [pop(27.8+k*.13,.3) for k in range(6)]; [pop(30.68+k*.16,.35) for k in range(4)]; choro(32.4,700,500,.8,.05); [baque(34.5+k*.417,.4) for k in range(6)]; [bip(37.0+k*.17,1200,.05,.05) for k in range(8)]
[toc(39.5+k*.08,.25) for k in range(5)]; bip(39.4,1000,.12,.07); sino(39.95,(1319,1760),.07); [toc(41.0+k*.4,.3) for k in range(5)]; [bip(44+k*.5,(880,1100)[k%2],.2,.045) for k in range(5)]; passo(49.1,.4); [passo(49.1+k*.24,.4) for k in range(5)]; [vuu(49.1+k*.25,.15,.1) for k in range(5)]; borracha(50.6,400,150,.7,.08)
[poe(51.45+k*.35,f_(np.sign(sen(70+18*(k%2),.16)),500)*env(.16,.01,.12),.14) for k in range(10)]; grilo(56.2); sino(57.62,(1568,2093),.08); [sino(58.0+k*.41,(2093,2637),.05) for k in range(3)]; [toc(59.3+k*.08,.25) for k in range(14)]; pop(60.35,.3); toc(60.88,.6); sino(61.05,(1047,1319),.08); baque(61.06,.5)
sino(62.45,(784,),.14); sino(62.75,(622,),.14); poe(63.35,f_(np.sign(sen(130,.4)),900)*env(.4,.1,.2),.08); borracha(63.6,900,300,.7,.12); vuu(64.6,.4,.3); chiado(65.05,.5,2500,9000,.22); [toc(65.1+k*.07,.4) for k in range(5)]; borracha(65.5,500,200,1.0,.07); grilo(66.7); pru(67.3,.4); pru(68.1,.4); sino(69.0,(2093,2637),.08)
exec(open('som_b.py').read())
