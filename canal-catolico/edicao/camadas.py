# separa a cena em camadas (parede, Carlo, Chiara, braco, mesa) com olhos e bocas para animar
import sys,os
BOCA=int(sys.argv[1]); OLHO=int(sys.argv[2]); OUT='edicao/build/'
c=open('cena_quarto.py').read(); ini=c[:c.index("parede_q()\n")]
i=ini.index("exec(p);")
ini=ini[:i]+'''
def boca_troca(marca,n,nova):
    global p
    L_=p.split("\\n"); k=[q for q,x in enumerate(L_) if marca in x]; assert len(k)==1; k=k[0]
    corpo='; '.join(x.strip() for x in L_[k:k+n]); L_[k:k+n]=["    if BOCA: "+nova,"    else: "+corpo]; p="\\n".join(L_)
boca_troca("F('M-24,92C-8,86 4,84",2,"boca(16,97,1)")
boca_troca("F('M-56,80C-34,82",2,"boca(-6,92,1.08)")
'''+ini[i:]
exec(ini)
def boca(x,y,s):
    G(f'transform="translate({x} {y}) scale({s})"')
    if BOCA==1:
        d='M-36,-10C-18,-17 -8,-13 0,-11C8,-13 18,-17 36,-10C34,14 18,26 0,26S-34,14 -36,-10Z'; F(d,'#5a1a24'); recorte(d); rr(-30,-16,60,14,'#fbf1e6',5); C(2,26,16,'#d9606a'); E(); L(d,'#c4665c',6); L(d,'#5a2028',1.4,.6)
    else: F('M-28,-2C-14,-9 -6,-6 0,-5C6,-6 14,-9 28,-2C14,1 -14,1 -28,-2Z','#b5584f'); F('M-27,-1C-12,2 12,2 27,-1C16,13 -16,13 -27,-1Z','#cf7564'); L('M-31,-1C-14,1 14,1 31,-3','#6d2c30',3)
    E()
if OLHO:
    def olho(x,y,cor,claro,s=1,look=4,cil=0):
        G(f'transform="translate({x} {y}) scale({s})"'); soft('M-34,-8C-20,-20 20,-20 34,-6C20,10 -20,10 -34,-8Z',SD,.35,'s3'); L('M-29,3C-14,13 14,13 29,1','#1d0c12',5); L('M-26,-9C-12,-17 12,-18 28,-9',SD,2.4,.7); E()
base=o[:]
def salva(nome,*fs):
    i0=len(o); [f() for f in fs]; corpo=o[i0:]; open(OUT+nome+'.svg','w').write('\n'.join(base+corpo+['</svg>']))
def sombras():
    soft('M150,950C120,1200 60,1300 20,1600H560C540,1300 480,1100 440,900Z','#3a0650',.4,'s16'); soft('M620,960C590,1200 560,1300 540,1600H1060C1040,1300 980,1100 940,960Z','#3a0650',.4,'s16')
salva('parede',parede_q,sombras); salva(f'carlo{BOCA}{OLHO}',carlo); salva(f'chiara{BOCA}{OLHO}',chiara,chiara_bracos); salva('braco',carlo_braco); salva('mesa',mesa_q)
if BOCA==0 and OLHO==0:
    for n in('praia','festa','viagem','show'): salva('f_'+n,lambda:fotod(20,20,640,0,n,{'praia':'12 01 03','festa':'28 06 03','viagem':'19 07 02','show':'04 10 03'}[n]))
