exec(open('base.py').read()); exec(open('personagens.py').read()); exec(open('cenario.py').read())
o[:]=[x.replace('stdDeviation="1.7"','stdDeviation="0.9"') for x in o]
fundo()
soft('M150,1000C120,1200 60,1300 20,1600H560C540,1300 480,1100 440,900Z','#080418',.5,'s16'); soft('M620,980C590,1200 560,1300 540,1600H1060C1040,1300 980,1100 940,980Z','#080418',.5,'s16')
carlo(); chiara(); chiara_bracos(); carlo_braco(); mesa(); luz()
open('cena-premium.svg','w').write('\n'.join(o))
