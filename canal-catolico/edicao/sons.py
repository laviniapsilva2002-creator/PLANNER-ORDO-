# sons originais do canal, criados por sintese (nenhuma amostra de sistemas reais)
import numpy as np,wave
SR=44100; D=20.4; N=int(SR*D); out=np.zeros((N+SR*2,2)); rg=np.random.default_rng(3)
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
T=np.arange(len(mus))/SR
aba=np.stack([lp(mus[:,k],60) for k in(0,1)],1); m=np.clip(np.interp(T,[7,7.6,15.2,15.9],[0,1,1,0]),0,1)[:,None]
g=np.interp(T,[0,.4,12.9,13.15,14.75,14.9,19.0,20.3],[0,1,1,.12,.12,.8,.8,0])[:,None]
out+=(mus*(1-m)+aba*m*.8)*g*.75
# acoes
abre(.35); 
for t in(3.0,3.18,6.75,8.05,8.95,14.75): click(t)
for k in range(14): som(3.45+k*.062,nota(700+60*(k%5)+k*22,.05,30,(1,.6,.4)),.09)
vento(4.4,.4); abre(4.7)
for i in range(6):
    for k in range(5): som(4.95+i*.2+k*.05,nota(1400+90*i,.02,90),.03)
abre(4.9); vento(6.9,.45)
for k,t in enumerate((7.25,8.2,9.1)): abre(t); som(t+.12,nota(1175+k*130,.3,10),.08)
for k,f in enumerate((1319,1760,1319)): som(10.05+k*.09,nota(f,.5,7),.15)
t=10.35
while t<12.5: tecla(t); t+=rg.uniform(.05,.1)
for k,f in enumerate((392,311)): som(13.15+k*.14,nota(f,.7,4.5,(1,.7,.5,.3)),.2)
for t in(14.9,15.0,15.05,15.12): fecha(t)
vento(15.3,.45,0); abre(15.9); abre(17.7); som(18.7,nota(523,1.4,2.2),.12); som(18.7,nota(784,1.4,2.2),.09)
x=np.tanh(out[:N]*1.25); x/=max(1,abs(x).max()/.92)
w=wave.open('edicao/build/som.wav','wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x*32767).astype('<i2').tobytes())
