# Trilha do episodio 1: vozes gravadas + musica e efeitos originais (sintese), nos tempos de ep1_tempo.py
import sys,re; sys.path.insert(0,'edicao')
from ep1_tempo import clipes,S,F,E as EV,L
fonte=open('edicao/sons_cena.py').read(); D0=EV['D']
exec(fonte[:fonte.index('# musica:')].replace('D=37.0',f'D={D0}'))
from scipy.signal import resample_poly,butter,sosfilt
# vozes
voz_=np.zeros((len(out),2)); guarda=out; out=voz_
for t,q,x in clipes:
    y=resample_poly(x,147,160); y=sosfilt(butter(2,80,'hp',fs=SR,output='sos'),y); som(t,y,1,(-.1 if q=='c' else .1))
out=guarda
e=np.abs(voz_).max(1); n=int(.05*SR); e=np.convolve(e,np.ones(n)/n,'same'); fala=np.convolve((e>.012).astype(float),np.ones(int(.25*SR))/int(.25*SR),'same')
T_=np.arange(len(out))/SR
# musica alegre ate o mouse fugir
bt=60/104; ac=[(261.6,329.6,392,493.9),(196,246.9,293.7,392),(220,261.6,329.6,392),(174.6,220,261.6,329.6)]; mus=np.zeros((len(out),2)); out=mus
for b in range(int(EV['foge']/bt)+1):
    t=b*bt; c=ac[(b//4)%4]
    if b%4==0:
        for f in c: som(t,nota(f,bt*4,1.1,(1,.2,.05),.05),.05)
    som(t,nota(c[0]/2,bt*.9,4,(1,.5,.1)),.16)
    for k in range(2): som(t+k*bt/2,nota(c[(b*2+k)%4]*2,.4,9,(1,.5,.25,.12)),.05,(-.4,.4)[k])
    n=int(.18*SR); tt=np.arange(n)/SR
    if b%2==0: som(t,np.sin(2*np.pi*(52*tt+9*(1-np.exp(-tt*30))))*np.exp(-tt*17),.3)
    else: som(t,lp(rg.normal(size=n),2)*np.exp(-tt*26),.11)
    for k in range(2): som(t+k*bt/2,np.diff(rg.normal(size=1600))*np.exp(-np.arange(1599)/SR*120),.03)
s1,s2=EV['sel'],S[7]
g=np.interp(T_,[0,.25,s1-.1,s1+.1,s2-.1,s2+.1,EV['foge'],EV['foge']+.05],[0,1,1,.3,.3,1,1,0])
# parte seria: acordes longos com notas de caixinha de musica; some antes da pergunta
ser=np.zeros((len(out),2)); out=ser; pr=[(220,261.6,329.6),(174.6,220,261.6),(130.8,196,261.6),(196,246.9,293.7)]; t=S[9]-.6; k=0; fimser=EV['pousa']+.3
while t<fimser:
    c=pr[k%4]
    for f in c: som(t,nota(f,5.4,.55,(1,.16,.04),.7),.075); som(t,nota(f/2,5.2,.6,(1,.2),.6),.03)
    for j,m in enumerate((2,1,0,1) if k%2 else (0,1,2)): som(t+.6+j*.75,nota(c[m]*2,2.4,1.9,(1,.12,.05),.012),.045,(-.3,.3)[j%2])
    t+=3.6; k+=1
g2=np.interp(T_,[S[9]-.6,S[9],EV['pasta'],EV['msg'],EV['dig'],fimser,fimser+1.4],[0,.8,1,1,1.25,1,0])
out=guarda; duck=1-.5*np.clip(fala,0,1)
out+=(mus*g[:,None]*.36+ser*g2[:,None]*.75)*duck[:,None]
# efeitos (um para cada acao da tela)
def aviso(t,fs=(784,1047)):
    for k,f in enumerate(fs): som(t+k*.09,nota(f,.5,7,(1,.4,.15)),.09)
def enter(t): som(t,clique(),.5); som(t,nota(170,.09,45),.22)
def caneta(t,d):
    n=int(d*SR); x=np.diff(lp(rg.normal(size=n+1),5)); u=np.arange(n)/SR; som(t,x*(.55+.45*np.sin(2*np.pi*7*u))*np.minimum(1,np.minimum(u/.03,(d-u)/.05)),.42)
legenda=[l['a'] for l in L[:9]]
for t in legenda: som(t-.03,nota(784,.12,28),.025)
c=EV['clk']; click(c); click(c+.16); vento(EV['brow']-.1,.32); abre(EV['brow']); click(EV['arr']); vento(EV['arr'],.6); som(EV['solta'],nota(150,.2,22),.28); enter(EV['solta'])
click(EV['sel']); [som(EV['sel']+.03+k*.05,nota(900+k*70,.04,50),.045) for k in range(8)]; enter(EV['bate']); som(EV['bate']+.05,nota(330,.4,8,(1,.6,.4)),.12); som(EV['bate']+.2,nota(262,.5,7,(1,.6,.4)),.12)
aviso(EV['dlg'],(392,494))
for k in range(14): som(EV['treme']+.03+k*.05,nota(620+(k%2)*160+k*18,.045,30,(1,.7,.5)),.05+.004*k)
n=int(.4*SR); u=np.linspace(0,1,n); som(EV['foge'],np.sin(2*np.pi*np.cumsum(500+1500*u**2)/SR)*np.sin(np.pi*u),.15); vento(EV['foge'],.4)
click(EV['fecha']); fecha(EV['fecha']+.02); vento(EV['fecha'],.4,0)
aviso(EV['pasta'],(587,)); click(EV['clk2']); click(EV['clk2']+.16); vento(EV['cat']-.1,.35); abre(EV['cat'])
caneta(EV['grifo'],1.0); caneta(EV['grifo']+1.12,max(.4,F[12]-EV['grifo']-1.12)); click(EV['catfim']); fecha(EV['catfim']+.02)
som(EV['volta']-.1,nota(150,.2,22),.12); aviso(EV['msg'],(659,880)); click(EV['msg']+1)
t=EV['dig']-.1
while t<EV['dig']+1.65: tecla(t); t+=rg.uniform(.055,.095)
b=EV['pousa']+.9
while b<D0-.7:
    v=1 if b>F[22] else .6
    som(b,nota(52,.22,16,(1,.3),.012),.4*v); som(b+.24,nota(48,.2,18,(1,.3),.012),.27*v); b+=1.0
som(EV['fim']+.05,nota(392,1.9,1.4,(1,.15),.05),.10); som(EV['fim']+.75,nota(523.3,2.2,1.4,(1,.15),.05),.10)
out+=voz_; out*=np.interp(T_,[0,D0-.7,D0],[1,1,0])[:,None]
v,m=[float(np.sqrt((a[(fala>.9)&(T_<EV['foge']),:]**2).mean())) for a in (voz_,out-voz_)]; print('voz acima do fundo (dB, parte alegre):',round(20*np.log10(v/m),1))
v,m=[float(np.sqrt((a[(fala>.9)&(T_>S[9]),:]**2).mean())) for a in (voz_,out-voz_)]; print('voz acima do fundo (dB, parte seria):',round(20*np.log10(v/m),1))
x=out[:N]; x=np.tanh(x*1.05); w=wave.open('edicao/build/ep1.wav','wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x/max(1,abs(x).max())*32000).astype('<i2').tobytes()); print('ok',D0,abs(x).max())
