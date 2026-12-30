# episodio 3: a gravacao original corre inteira ate a ultima fala (66,15 s; depois dela o arquivo so tem a vinheta do TikTok); efeitos baixinhos por baixo -> build/ep3.wav ; uso: python3 ep3_som.py original.wav
_b=open('ep1_som.py').read(); _b=_b[:_b.index('for t in(.1,)')].replace('from ep1_dados import D','')
D=74.2; FALA=66.15; exec(_b)
_c=open('ep1v4_som.py').read(); exec(_c[_c.index('sen=lambda'):_c.index('# ambiente por lugar')])
_e=open('ep2_som.py').read(); exec(_e[_e.index('def late'):_e.index('amb(0,57.9')])
amb(0,71.25,[120,600],.010); amb(71.25,74,[250,1100],.012); [toc(t,.05) for t in np.arange(6.9,11,1.0)]
vuu(1.1,.2,.16); pop(1.18,.3); [toc(2.3+k*.21,.1) for k in range(4)]; vuu(3.45,.3,.16); plast(3.7,.25,.08); sino(6.75,(1319,1760),.05); borracha(6.95,500,180,.6,.05)
[(vuu(7.6+i*.18,.14,.2),baque(7.72+i*.18,.25)) for i in range(3)]; plast(8.1,.2,.1); vuu(8.25,.2,.25); baque(8.45,.4); mosca(8.45,.6,.07); grilo(8.75,.06); baque(9.02,.4); poe(10.0,sen(1500,.03)*np.exp(-u(.03)*90),.1); late(9.85,560,.1); late(10.35,560,.1); grilo(10.6)
var(700,1100,.12,.08,13.3); late(13.4,560,.08); [toc(16.8+k*.09,.25) for k in range(4)]; [var(180,170,.13,.22,17.14+k*.16) for k in range(2)]
vuu(18.2,.3,.16); poe(19.1,f_(rd(.9),[300,2200],'bp')*env(.9,.1,.3),.12); [plast(20.3+k*.22,.14,.07) for k in range(6)]; vuu(22.0,.3,.18); pru(22.4,.08); borracha(22.8,400,600,.3,.05)
sino(24.2,(784,988,1175,1568),.08); passaro(24.5); passaro(25.1); vuu(26.72,.2,.16); plast(27.0,.15,.08); pru(27.7,.08); toc(28.45,.2); vuu(28.92,.2,.14)
late(31.45,560,.12); plast(31.6,.3,.12); vuu(31.95,.2,.16); baque(32.25,.2); [passo(35.55+k*.26,.25) for k in range(6)]; sino(35.7,(1047,1319,1568,2093),.07); pru(36.4,.1)
borracha(39.6,420,130,1.1,.10); poe(39.7,f_(rd(1.0),[200,900],'bp')*env(1.0,.2,.4),.05); grilo(40.85); vuu(43.0,.35,.2); baque(43.3,.5); plof(44.5,.3)
[tapa(t,.13) for t in np.arange(46.85,48.8,np.pi/15)]; [tapa(t,.10) for t in np.arange(50.0,51.7,np.pi/15)]; choro(50.6,700,520,.5,.03); vuu(52.42,.15,.12); baque(53.44,.45)
[poe(53.98+k*.08,sen(1900,.02)*np.exp(-u(.02)*150),.06) for k in range(10)]; borracha(54.0,900,1200,.75,.04); choro(55.0,600,430,.5,.03); vuu(58.35,.3,.12); plof(58.95,.25); [tapa(59.3,.08)]
vuu(62.78,.2,.16); sino(63.6,(1047,1568,2093),.06); [passo(64.2+k*.35,.25) for k in range(6)]
[poe(66.4+k*.32,f_(np.sign(sen(150,.24)),600)*env(.24,.02,.04),.22) for k in range(3)]; sino(67.35,(1047,1319,1568,2093),.16); [cora_ for cora_ in ()]; [pop(67.8+k*.17,.12) for k in range(7)]
baque(69.0,.5); late(69.15,560,.22); plof(69.5,.35); borracha(70.0,300,1100,1.0,.08); grilo(70.55); grilo(70.9); vuu(71.2,.15,.2); [grilo(71.4+k*.55) for k in range(5)]; passaro(72.75,.05); plof(73.25,.35); choro(73.45,520,330,.45,.06)
voz=np.zeros((N,2)); n=int(FALA*SR); voz[:n]=v[:n]; pk=np.abs(voz).max(); G=.80; voz*=G; y[:n]*=2.2; print('pico original',pk)
_p='FALA*SR'; _d=_e[_e.index("_d=open"):].replace('118.6*SR',_p).replace("'ep2","'ep3"); exec(_d)
