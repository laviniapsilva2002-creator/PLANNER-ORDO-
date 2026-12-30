# caixa de sons comum (episodios 5 em diante) ; o epN_som.py define D e FALA antes do exec
_b=open('ep1_som.py').read(); exec(_b[:_b.index('for t in(.1,)')].replace('from ep1_dados import D',''))
_c=open('ep1v4_som.py').read(); exec(_c[_c.index('sen=lambda'):_c.index('# ambiente por lugar')])
_e=open('ep2_som.py').read(); exec(_e[_e.index('def late'):_e.index('amb(0,57.9')])
def chiado(t,d,lo,hi,v,a=.05,r=.2): poe(t,f_(rd(d),[lo,hi],'bp')*env(d,a,r),v)
def bip(t,f,d=.16,v=.09): poe(t,f_(np.sign(sen(f,d)),1800)*env(d,.01,.04),v)
def chuac(t,v=.3): tapa(t,v); baque(t,v*.8)
