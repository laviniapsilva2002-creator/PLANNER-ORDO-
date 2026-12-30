# sons de cena do episodio 1 (sem vozes e sem musica) -> edicao/build/serie.wav
import sys; sys.path.insert(0,'serie')
from tempo import L,RUA,CHAT,CARD,D
import numpy as np,wave
from scipy.signal import butter,sosfilt
SR=44100; N=int((D+.02)*SR); y=np.zeros((N,2)); rg=np.random.default_rng(3); A=[l['a'] for l in L]; B=[l['b'] for l in L]; F=lambda x,f,k='lp':sosfilt(butter(2,f,k,fs=SR,output='sos'),x)
def poe(t,x,v=1,pan=0):
    i=int(t*SR); x=x[:max(0,N-i)]; y[i:i+len(x),0]+=x*v*(1-max(0,pan)); y[i:i+len(x),1]+=x*v*(1+min(0,pan))
u=lambda d:np.arange(int(d*SR))/SR
def env(d,a=.1,b=.2): t=u(d); return np.minimum(1,np.minimum(t/a,(d-t)/b)).clip(0)
def tecla(t,v=1): d=u(.07); poe(t,F(rg.normal(size=len(d)),[900,5200],'bp')*np.exp(-d*95)+.5*np.sin(2*np.pi*(150+rg.uniform(-20,20))*d)*np.exp(-d*70),.34*v,rg.uniform(-.15,.15))
def clique(t,v=1): tecla(t,.7*v); tecla(t+.08,.4*v)
def nota(f,d,k,a=.01): t=u(d); return np.sin(2*np.pi*f*t)*np.exp(-t*k)*np.minimum(1,t/a)
def bip(t,v=1): poe(t,nota(740,.22,14),.12*v); poe(t+.09,nota(988,.3,12),.1*v)
def baque(t,v=1): d=u(.9); poe(t,np.sin(2*np.pi*(48*d+14*(1-np.exp(-d*14))/14*3))*np.exp(-d*5),.6*v)
def ar(a,b,v,f=(120,700)): d=b-a; x=F(rg.normal(size=int(d*SR)),f,'bp'); poe(a,x*env(d,.4,.4),v)
# abertura: teclado
for k in range(16): tecla(.5+k*2/16.99+.02)
for k in range(16): tecla(3.35+k*.055,.6)
poe(4.28,nota(196,.7,5),.16); ar(0,5,.012)
# quarto: computador antigo ligado
S5=A[14]-.55; J0=B[14]+.55
for a,b in((A[0]-.5,S5),(J0-.4,A[19]+2)): t=u(b-a); poe(a,(F(rg.normal(size=len(t)),300)*.5+.10*np.sin(2*np.pi*120*t)+.05*np.sin(2*np.pi*240*t))*env(b-a,.4,.5),.075)
# tensao: nota grave da cena 2 ate a revelacao, e corte seco
a,b=A[2]-.3,A[10]+.2; t=u(b-a); g=(np.sin(2*np.pi*55*t)+.55*np.sin(2*np.pi*55.4*t)+.35*np.sin(2*np.pi*82.4*t)+.2*np.sin(2*np.pi*110.3*t))*(.35+.65*t/(b-a))*(1+.15*np.sin(2*np.pi*.4*t))*np.minimum(1,(b-a-t)/.05); poe(a,g*np.minimum(1,t/2),.13)
for t in(A[3]-.05,A[4]-.05,A[7]-.05,A[10]-.35): clique(t); bip(t+.12,.5)
for t in(A[3]+1.4,A[3]+2.9,A[4]+.1): clique(t,.7)
for t in(A[7]+1.35,A[7]+2.9,B[7]+.05): [poe(t+k*.05,nota(420+k*18,.04,60),.06) for k in range(8)]
baque(A[10]+1.0,.5); baque(B[12]+.55,.35); [tecla(B[13]+.12+k*.07) for k in range(5)]; baque(B[13]+.6,.9)
# lembranca: celular vibra
def vibra(t,d=.45,v=1): x=u(d); poe(t,np.sign(np.sin(2*np.pi*158*x))*(.6+.4*np.sin(2*np.pi*24*x))*env(d,.02,.05),.05*v); poe(t,F(rg.normal(size=len(x)),400)*env(d,.02,.05),.1*v)
vibra(A[14]-.15); vibra(A[14]+.45); ar(A[14]-.5,J0-.4,.02,(80,500)); d=.8; poe(A[14]+2.9,F(rg.normal(size=int(d*SR)),[500,2600],'bp')*env(d,.25,.45),.05)
# luz quente: acorde bem baixo
a,b=J0-.1,A[19]-.3; t=u(b-a); poe(a,sum(np.sin(2*np.pi*f*t+p)*w*(1+.2*np.sin(2*np.pi*.23*t+p)) for f,w,p in((146.8,1,0),(220,.8,1),(293.7,.5,2),(370,.28,3)))*env(b-a,1.6,2.2),.028)
# chamada
s=B[19]+.2; m=A[20]-1.15
for k in range(3):
    t0=s+k*1.3
    if t0<m-.3: d=min(.8,m-t0); t=u(d); poe(t0,(np.sin(2*np.pi*425*t)+.3*np.sin(2*np.pi*850*t))*env(d,.02,.03),.07); vibra(t0,min(.6,d),.7)
clique(m-.4,1.1)
def respira(t,d=.9,v=1): poe(t,F(rg.normal(size=int(d*SR)),[350,1500],'bp')*np.sin(np.pi*np.clip(u(d)/d,0,1))**2,.055*v)
respira(m+.1,.95); [respira(t,1.1,.7) for t in(B[20]-.2,A[21]+1.2,A[21]+2.4) ]; ar(m,A[22]-.3,.014,(200,900))
ar(A[22]-.3,RUA-.35,.014,(80,400))
# amanhecer
ar(RUA-.2,CHAT+.4,.05,(150,900))
def ave(t,f=3100,v=1,p=0):
    for k in range(rg.integers(3,6)): d=u(.11); poe(t+k*.15,np.sin(2*np.pi*(f*d+ (500+90*k)*np.sin(2*np.pi*9*d)/(2*np.pi*9)))*np.sin(np.pi*d/.11)**2,.05*v,p)
ave(RUA+1.3,3000,.8,-.5); ave(RUA+3.1,3500,.5,.5); ave(RUA+4.9,2900,1,-.2); ave(RUA+6.4,3300,.6,.4)
[tecla(CHAT+1.05+k*.2,.8) for k in range(4)]; bip(CHAT+1.9,.9); poe(CARD+.4,nota(146.8,3.5,1,.4)+.6*nota(220,3.5,1,.5)+.3*nota(293.7,3.5,1.1,.6),.1)
y=np.tanh(y*1.6); y*=.7/abs(y).max(); e=np.interp(np.arange(N)/SR,[0,D-.4,D],[1,1,0])[:,None]; w=wave.open('edicao/build/serie.wav','wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((y*e*32767).astype('<i2').tobytes()); print('som',N/SR)
