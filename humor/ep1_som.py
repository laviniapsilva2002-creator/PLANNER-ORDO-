# mistura: audio original (intacto) + efeitos baixinhos -> build/ep1.wav ; uso: python3 ep1_som.py original.wav
import sys,wave,numpy as np
from scipy.signal import butter,sosfilt
from ep1_dados import D
SR=44100; N=int(D*SR); w=wave.open(sys.argv[1]); v=np.frombuffer(w.readframes(w.getnframes()),'<i2').reshape(-1,2)/32768; y=np.zeros((N,2)); rg=np.random.default_rng(1)
f_=lambda x,f,k='lp':sosfilt(butter(2,f,k,fs=SR,output='sos'),x); u=lambda d:np.arange(int(d*SR))/SR; rd=lambda d:rg.normal(size=int(d*SR))
def env(d,a=.02,b=.08): t=u(d); return np.minimum(1,np.minimum(t/a,(d-t)/b)).clip(0)
def poe(t,x,g=1): i=int(t*SR); x=x[:max(0,N-i)]; y[i:i+len(x)]+=(x*g)[:,None]
var=lambda f0,f1,d,g=1,t0=0:(poe(t0,np.sin(2*np.pi*np.cumsum(np.linspace(f0,f1,int(d*SR)))/SR)*env(d),g))
def pop(t,g=.25): var(300,900,.09,g,t)
def vuu(t,d=.3,g=.2): x=rd(d); poe(t,f_(x,[500,3500],'bp')*np.sin(np.pi*u(d)/d)**2,g)
def baque(t,g=.5): x=u(.35); poe(t,np.sin(2*np.pi*(60*x+3*(1-np.exp(-x*20))))*np.exp(-x*10),g)
def plof(t,g=.3): var(420,130,.16,g,t); poe(t+.05,f_(rd(.12),[300,1200],'bp')*np.exp(-u(.12)*30),g*.8)
def moto(t,d,f0,f1,g=.16): fr=np.linspace(f0,f1,int(d*SR)); poe(t,f_(np.sign(np.sin(2*np.pi*np.cumsum(fr)/SR)+.3*np.sin(np.pi*np.cumsum(fr)/SR)),900)*env(d,.08,.15),g)
def mosca(t,d,g=.03): x=u(d); poe(t,f_(np.sign(np.sin(2*np.pi*np.cumsum(190+25*np.sin(2*np.pi*3.1*x))/SR)),1800)*env(d,.1,.1)*(.6+.4*np.sin(2*np.pi*1.7*x)),g)
def sino(t,fs=(1047,1319,1568,2093),g=.09): [poe(t+k*.07,np.sin(2*np.pi*f*u(.5))*np.exp(-u(.5)*7),g) for k,f in enumerate(fs)]
def tapa(t,g=.35): poe(t,f_(rd(.08),[700,4000],'bp')*np.exp(-u(.08)*55),g); baque(t,g*.5)
for t in(.1,): sino(t,(784,988,1175),.05)
plof(3.0); plof(4.9); sino(4.95,(880,1175,1568),.08); vuu(5.6,.35); baque(5.95,.4); mosca(6.3,1.0); vuu(7.33,.12); pop(7.48,.35); sino(7.5,g=.06); mosca(8.1,1.4,.02)
moto(9.6,.7,150,60,.2); d=.55; poe(10.05,np.sin(2*np.pi*np.cumsum(np.linspace(1900,1300,int(d*SR))+rg.normal(size=int(d*SR))*90)/SR)*env(d,.03,.2),.09); baque(11.75,.35)
baque(12.78,.9); poe(12.78,f_(rd(.5),[200,2500],'bp')*np.exp(-u(.5)*8),.25); [var(700,700,.05,.05,14.1+k*.2) for k in range(3)]; pop(15.35); var(500,250,.3,.1,16.45); sino(17.0,(1047,1319,1568,2093,2637),.12); pop(17.45); pop(18.1,.2); mosca(17.6,1.9,.018)
vuu(19.62,.2); [var(1200,1200,.03,.07,20.2+k*.16) for k in range(7)]; sino(21.5,(523,659,784),.08); vuu(22.55,.2,.15); sino(23.35,g=.09); moto(24.15,2.0,70,240,.2); vuu(25.0,.9,.22); sino(26.06,(2093,2637),.08)
[vuu(26.2+k*.66,.3,.25) for k in range(3)]; vuu(28.15,.25,.25); f=15; [tapa(29.16+(k+.5)*np.pi/f,.3) for k in range(7)]; [var(380+k%2*80,520,.05,.06,30.85+k*.09) for k in range(13)]; vuu(32.0,.9,.12); var(300,700,.8,.03,32.05); poe(33.05,f_(rd(.9),[150,700],'bp')*env(.9,.05,.1),.14)
d=.5; poe(34.05,np.sin(2*np.pi*np.cumsum(np.linspace(1500,900,int(d*SR))+rg.normal(size=int(d*SR))*80)/SR)*env(d,.03,.2),.07); sino(35.5,(1319,1760,2217),.07); [pop(35.8+k*.02) for k in range(1)]; vuu(37.3,.25,.25)
for k,fr in enumerate((196,233,294)): x=u(1.6); poe(38.86,np.sign(np.sin(2*np.pi*fr*x))*0+np.sin(2*np.pi*fr*x+.4*np.sin(2*np.pi*5.5*x))*env(1.6,.05,.4),.06)
baque(38.86,.4); baque(41.22,.6); vuu(41.2,.3,.25); var(300,900,.3,.1,42.6); [baque(43.9+k*.42,.22) for k in range(2)]; baque(44.86,.5); mosca(45.0,1.2,.02); vuu(47.25,.4,.25); baque(47.65,.35); pop(48.3)
plof(50.05,.25); mosca(50.1,2.2,.025); poe(50.95,f_(rd(1.3),[2500,8000],'bp')*env(1.3,.2,.2),.08); d=.75; var(75,62,d,.25,52.52); poe(53.3,f_(rd(.07),[900,5000],'bp')*np.exp(-u(.07)*60),.5); baque(53.3,.4); vuu(56.48,.15); [var(980,980,.08,.07,57.4+k*.14) for k in range(2)]; sino(58.0,(784,1047),.09); pop(59.15); pop(59.5,.2)
d=1.15; var(170,210,d,.1,60.8); plof(61.95,.45); [var(600+k*140,600+k*140,.05,.07,62.05+k*.16) for k in range(6)]; sino(63.0,(1047,1568),.12)
# versao 2: absurdos e viradas
sino(.95,(523,659,784,1047),.1); d=.9; poe(2.95,f_(rd(d),700)*env(d,.05,.3),.5); var(200,1300,.8,.1,2.95); moto(9.5,.35,60,120,.2); var(900,1500,.5,.05,10.95); var(300,1300,.35,.16,13.5); baque(13.5,.4); [poe(14.44+k*.121,f_(rd(.1),[4000,11000],'bp')*np.exp(-u(.1)*35),.2) for k in range(3)]
vuu(21.25,.35,.25); vuu(24.05,.2,.35); var(500,1700,.55,.06,25.56); var(260,90,.2,.35,38.42); vuu(39.0,1.4,.06); [var(300+k*120,900-k*60,.09,.12,41.3+k*.1) for k in range(6)]; vuu(44.62,.25,.3); plof(44.88,.5); poe(51.42,f_(rd(1.0),500)*np.exp(-u(1.0)*3.5),.9); baque(51.42,.9); vuu(52.4,.2,.3); vuu(56.3,.4,.3)
moto(62.78,1.1,160,80,.25); [var(420,300,.16,.22,62.85+k*.19) for k in range(2)]; vuu(64.15,.3,.2); pop(64.75,.4)
e=np.convolve(np.abs(v).mean(1),np.ones(3000)/3000,'same')[:N]; e=np.pad(e,(0,N-len(e))); y*=.62*(.55-.33*np.clip(e/.06,0,1))[:,None]   # efeitos abaixam sob a voz
n=int(60.62*SR); voz=np.zeros((N,2)); voz[:n]=v[:n]*np.minimum(1,(n-np.arange(n))/(.08*SR))[:,None]; m=voz+y; p=np.abs(m).max(); m=np.tanh(m*2.6)*.93; m*=np.minimum(1,(N-np.arange(N))/(.1*SR))[:,None]
w=wave.open('build/ep1.wav','wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((m*32767).astype('<i2').tobytes()); print('pico',p,'voz/efeito dB',20*np.log10(np.sqrt((voz[:n]**2).mean())/np.sqrt((y[:n]**2).mean())))
