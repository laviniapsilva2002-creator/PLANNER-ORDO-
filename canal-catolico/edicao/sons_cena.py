# sons originais do canal, criados por sintese (nenhuma amostra de sistemas reais)
import numpy as np,wave
SR=44100; D=37.0; N=int(SR*D); out=np.zeros((N+SR*2,2)); rg=np.random.default_rng(3)
def env(n,a=.004,d=6): t=np.arange(n)/SR; return np.minimum(1,t/a)*np.exp(-d*t)
def som(t,x,v=1,pan=0):
    i=int(t*SR); x=x[:max(0,len(out)-i)]; out[i:i+len(x),0]+=x*v*(1-max(0,pan)); out[i:i+len(x),1]+=x*v*(1+min(0,pan))
def nota(f,d,dec=6,h=(1,.35,.12),a=.004): n=int(d*SR); t=np.arange(n)/SR; return sum(k*np.sin(2*np.pi*f*(i+1)*t) for i,k in enumerate(h))*env(n,a,dec)
def lp(x,k): return np.convolve(x,np.ones(k)/k,'same')
def clique():
    n=int(.03*SR); a=rg.normal(size=n)*np.exp(-np.arange(n)/SR*260); b=np.sin(2*np.pi*1900*np.arange(n)/SR)*np.exp(-np.arange(n)/SR*190); return a*.5+b*.5
def click(t): som(t,clique(),.42); som(t+.075,clique()*.6,.35)
def abre(t): 
    for k,f in enumerate((523,784,1047)): som(t+k*.045,nota(f,.35,12),.13)
def fecha(t): 
    for k,f in enumerate((880,587)): som(t+k*.05,nota(f,.25,15),.12)
def tecla(t): n=int(.02*SR); som(t,lp(rg.normal(size=n),3)*np.exp(-np.arange(n)/SR*240),rg.uniform(.16,.28))
def vento(t,d,sobe=1):
    n=int(d*SR); x=rg.normal(size=n); y=np.zeros(n); s=0; u=np.linspace(0,1,n); c=.02+.22*(u if sobe else 1-u)
    for i in range(n): s+=c[i]*(x[i]-s); y[i]=s
    som(t,y*np.sin(np.pi*u),.5)
# musica: pop leve 104 bpm em do
bt=60/104; ac=[(261.6,329.6,392,493.9),(196,246.9,293.7,392),(220,261.6,329.6,392),(174.6,220,261.6,329.6)]; mus=np.zeros((len(out),2)); guarda=out; out=mus
for b in range(int(D/bt)+1):
    t=b*bt; c=ac[(b//4)%4]
    if b%4==0:
        for f in c: som(t,nota(f,bt*4,1.1,(1,.2,.05),.05),.05)
    som(t,nota(c[0]/2,bt*.9,4,(1,.5,.1)),.16)
    for k in range(2): som(t+k*bt/2,nota(c[(b*2+k)%4]*2,.4,9,(1,.5,.25,.12)),.05,(-.4,.4)[k])
    n=int(.18*SR); tt=np.arange(n)/SR
    if b%2==0: som(t,np.sin(2*np.pi*(52*tt+9*(1-np.exp(-tt*30))))*np.exp(-tt*17),.34)
    else: som(t,lp(rg.normal(size=n),2)*np.exp(-tt*26),.13)
    for k in range(2): som(t+k*bt/2,np.diff(rg.normal(size=1600))*np.exp(-np.arange(1599)/SR*120),.035)
out=guarda
T_=np.arange(len(mus))/SR
aba=np.stack([lp(mus[:,k],70) for k in(0,1)],1)
# a musica abaixa quando a conversa fica seria, vira so acorde e some antes da pergunta final
m=np.clip(np.interp(T_,[10.4,10.7,11.8,12,18.9,19.4],[0,1,1,0,0,1]),0,1)[:,None]
g=np.interp(T_,[0,.3,10.4,10.6,11.9,12.1,16.4,16.7,17.1,19.0,19.5,21.0],[0,1,1,.2,.2,1,1,0,1,1,.3,0])[:,None]
out+=(mus*(1-m)+aba*m*.8)*g*.62
for k,(t,c) in enumerate(((21.1,(220,261.6,329.6)),(24.5,(174.6,220,261.6)),(27.0,(196,246.9,293.7)),(29.4,(130.8,196,261.6)),(31.8,(174.6,261.6,349.2)))):
    for f in c: som(t,nota(f,4.2,.75,(1,.18,.05),.5),.085)
    som(t,nota(c[2]*2,3,1.3,(1,.1),.02),.07)
# vozinhas provisorias: uma silaba por batida da boca
import re
FALA=[('c',.4,1.6,'Carlo, sai da internet.'),('m',2.1,3.3,'So mais cinco minutos.'),('m',5.7,7,'O Pedro ganhou o premio!'),('c',7.6,8.4,'Que demais!'),('m',8.9,10.2,'E... teve sorte.'),('c',12.1,12.9,'Sorte, Carlo?'),('m',13.25,14.6,'Eu to feliz por ele!'),('c',17.25,18.4,'Nem o mouse acreditou.'),('m',19.4,20.6,'Ta. Essa doeu.'),('m',21.4,23.6,'Por que a alegria dele me deixa triste?'),('c',24.7,26.4,'Porque voce parou de ver um amigo'),('c',27.1,28.7,'e comecou a ver um placar.')]
FO={'a':(800,1250),'e':(480,1900),'i':(320,2300),'o':(500,900),'u':(340,750)}
def voz(t,q,v,rel,perg,triste):
    n=int(.115*SR); tt=np.arange(n)/SR; f0=(128 if q=='m' else 226)*(1+.10*math_sin(rel*9)+(.22*rel if perg else -.12*rel))*(.93 if triste else 1); fz=f0*(1+.05*np.sin(np.pi*tt/.115)); ph=2*np.pi*np.cumsum(fz)/SR; x=np.zeros(n); a,b=FO[v]
    if q=='c': a*=1.15; b*=1.15
    for h in range(1,16): f=f0*h; amp=np.exp(-((f-a)/170)**2)+.55*np.exp(-((f-b)/260)**2)+.05; x+=amp/h**.35*np.sin(ph*h)
    som(t,x*np.sin(np.pi*tt/.115)**.7,.055 if triste else .07,(-.25 if q=='m' else .25))
from math import sin as math_sin
for j,(q,a,b,txt) in enumerate(FALA):
    vs=[w[0] for w in re.findall('[aeiou]+',txt.lower())]; d=(b-a-.1)/len(vs)
    for k,v in enumerate(vs): voz(a+.08+k*d,q,v,k/len(vs),txt[-1]=='?',j>=8)
# acoes
for t in(.4,2.1,5.7,7.6,8.9,12.1,13.25,17.25): som(t,nota(784,.2,18),.06)
for t in(4.0,4.16,10.6,11.4,19.25,30.0): click(t)
vento(4.3,.3); abre(4.4); som(5.0,clique(),.4); vento(5.0,.65); som(5.65,nota(150,.2,22),.3); abre(5.68)
for k in range(9): som(10.65+k*.055,nota(900+k*70,.04,50),.05)
som(11.45,nota(330,.5,7,(1,.6,.4)),.16); som(11.6,nota(262,.7,6,(1,.6,.4)),.16)
for k,f in enumerate((392,494)): som(15.1+k*.12,nota(f,.6,5,(1,.6,.4)),.15)
for k in range(11): som(15.92+k*.05,nota(620+(k%2)*160+k*18,.045,30,(1,.7,.5)),.06+.004*k)
n=int(.4*SR); u=np.linspace(0,1,n); som(16.5,np.sin(2*np.pi*np.cumsum(500+1500*u**2)/SR)*np.sin(np.pi*u),.16); vento(16.5,.4)
fecha(19.25); fecha(19.35)
for k,f in enumerate((659,880)): som(29.3+k*.1,nota(f,.6,5),.1)
t=30.2
while t<31.9: tecla(t); t+=rg.uniform(.055,.095)
for b in(33.4,34.4,35.4,36.3): som(b,nota(52,.22,16,(1,.3),.012),.42); som(b+.24,nota(48,.2,18,(1,.3),.012),.28)
som(35.05,nota(392,1.9,1.4,(1,.15),.05),.10); som(35.75,nota(523.3,1.6,1.6,(1,.15),.05),.10)
fim=np.interp(T_,[0,36.4,37],[1,1,0])[:,None]; out*=fim
x=np.tanh(out[:N]*1.3); x/=max(1,abs(x).max()/.92); print('pico',abs(x).max(),'rms por trecho',[round(float(np.sqrt((x[int(k*SR):int((k+4)*SR)]**2).mean())),3) for k in range(0,36,4)])
w=wave.open('edicao/build/som2.wav','wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x*32767).astype('<i2').tobytes())
