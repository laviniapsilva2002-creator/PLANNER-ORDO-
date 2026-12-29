# efeitos baixos dos memes em video (a musica entra no TikTok) -> <saida>.wav | uso: memes_som.py calorv|panquecav saida.wav
import sys,wave,numpy as np
SR=48000; c,o=sys.argv[1:3]; D={'calorv':9.2,'panquecav':10}[c]; x=np.zeros(int(D*SR)+SR); g=np.random.default_rng(2)
def poe(t,y,v): i=int(t*SR); y=y[:len(x)-i]; x[i:i+len(y)]+=y*v
T=lambda d:np.arange(int(d*SR))/SR
def ruido(d,n): y=g.normal(size=int(d*SR)); return np.convolve(y,np.ones(n)/n,'same')*np.sqrt(n)
def gota(t): u=T(.09); poe(t,np.sin(2*np.pi*(700*u+5200*u*u))*np.exp(-u*45),.10)
def ploft(t,v=.5): u=T(.3); poe(t,ruido(.3,60)*np.exp(-u*22)*.5+np.sin(2*np.pi*(150*u-160*u*u))*np.exp(-u*16),v)
def vuu(t,d=.25,v=.05): u=T(d); poe(t,ruido(d,14)*np.sin(np.pi*u/d)**2,v)
if c=='calorv':
    [gota(t) for t in(.55,1.3,1.75,2.3,2.75,3.1)]; vuu(3.4,.35); ploft(4.0,.4); vuu(6.25,.6,.08)
    u=T(.5); poe(6.87,np.sin(2*np.pi*70*u)*np.exp(-u*11)+ruido(.5,30)*np.exp(-u*40)*.6,.75); u=T(.3); poe(7.0,ruido(.3,4)*np.exp(-u*30)*.4,.12)
else:
    fr=ruido(D,2); u=T(D); x[:len(fr)]+=fr*.006*(u<6.6)*(1+.6*np.sin(2*np.pi*7*u)*np.sin(2*np.pi*1.3*u))
    for k in range(4): vuu(k*1.2+.26,.4,.05); ploft(k*1.2+1.1,.14)
    vuu(5.02,.45,.09); u=T(.9); poe(5.7,np.sin(2*np.pi*(1300*u-430*u*u))*np.sin(np.pi*u/.9)**.6,.05); ploft(6.6,.8)
x=np.tanh(x[:int(D*SR)]); f=wave.open(o,'wb'); f.setnchannels(1); f.setsampwidth(2); f.setframerate(SR); f.writeframes((x*30000).astype('<i2').tobytes())
