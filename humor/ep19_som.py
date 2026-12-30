# episodio 19: a gravacao original (com a risada do fim) corre inteira ate a vinheta do TikTok (70,31 s) -> build/ep19.wav ; uso: python3 ep19_som.py original.wav
import os
EP='ep19'; D=79.0; FALA=70.31; G=float(os.environ.get('G','1')); EF=1.1
exec(open('som_a.py').read())
def moedas(t,n=26,d=1.0,v=.05):
    for k in range(n): sino(t+d*k/n+.013*(k*7%5),(2100+170*(k*5%9),3150+210*(k*3%7)),v)
[passo(.3+k*.15,.3) for k in range(5)]; moedas(5.7,5,.9,.025); vuu(7.0,.2,.2); moedas(7.15,8,1.0,.03); pop(9.48,.45); vuu(10.7,.25,.3); moedas(11.1,30,1.0,.05); moedas(15.5,4,1.2,.03)
toc(17.1,.5); [passo(17.4+k*.15,.3) for k in range(6)]; moedas(22.2,5,1.6,.025); moedas(24.25,6,.9,.03); vuu(25.75,.25,.3); moedas(26.2,30,1.0,.05); borracha(30.3,300,1300,1.0,.08); chiado(31.2,1.0,2500,8000,.06); moedas(33,4,1.3,.03); late(34.0,.2)
toc(34.9,.5); [passo(35.2+k*.15,.3) for k in range(6)]; plast(40.45,.12,.35); sino(41.7,(1047,1319,1568,2093),.12); chiado(46.6,1.0,2500,8000,.05); moedas(51.5,6,1.5,.025); vuu(53.36,.2,.25); moedas(53.5,8,1.2,.03); vuu(55.8,.25,.4); moedas(56.2,36,1.1,.06); grilo(61.0); pop(64.95,.4); pop(65.2,.4)
moedas(70.5,16,2.2,.07); borracha(72.9,900,260,.6,.10); toc(72.87,.5); vuu(74.45,.45,.3); toc(75.02,.5); moedas(75.17,3,.4,.10); pru(75.5,.5); grilo(76.3); toc(77.55,.6); choro(77.8,500,320,.9,.07); sino(78.5,(1047,1319),.06)
exec(open('som_b.py').read())
