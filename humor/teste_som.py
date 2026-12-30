# teste: som de cena, discreto e so do que se ve -> build/teste.wav
import sys,wave,numpy as np
from scipy.signal import butter,sosfilt
D=17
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
A=9.65; g_=lambda t:t-A; hu=lambda a,b,f,g:moto(g_(a),b-a,f,f*1.04,g)
x=u(D); y+=(f_(rd(D),[300,1100],'bp')*.012)[:,None]                                  # ar do campo
for k in range(3): poe(.12+k*.37,f_(rd(.06),[200,1200],'bp')*np.exp(-u(.06)*50),.25)  # passos
moto(g_(9.72),.75,150,70,.22); d=.4; poe(g_(10.12),np.sin(2*np.pi*np.cumsum(np.linspace(1700,1250,int(d*SR))+rg.normal(size=int(d*SR))*90)/SR)*env(d,.03,.15),.06)
hu(10.45,23.9,38,.05); poe(g_(12.86),np.sin(2*np.pi*np.cumsum(np.linspace(700,420,int(.12*SR)))/SR)*env(.12,.004,.06),.3)      # dedo no nariz
for t in(14.0,14.45): [poe(g_(t)+k*.045,np.sin(2*np.pi*4200*u(.03))*env(.03,.004,.01),.05) for k in range(4)]                # grilo
for t in(14.95,15.1,15.3,15.55): poe(g_(t),(np.sin(2*np.pi*3100*u(.12))+.6*np.sin(2*np.pi*4700*u(.12)))*np.exp(-u(.12)*38),.09)  # chave
for t in(16.45,18.25,21.6): poe(g_(t),f_(rd(.35),[2500,8000],'bp')*env(.35,.05,.15)*(.5+.5*np.abs(np.sin(2*np.pi*9*u(.35)))),.07)  # plastico
def choro(t,a,b,d,g=.09): z=u(d); poe(g_(t),np.sin(2*np.pi*np.cumsum(np.linspace(a,b,len(z))+18*np.sin(2*np.pi*7*z))/SR)*env(d,.05,.12),g)
choro(18.8,900,620,.5); choro(21.55,700,980,.7,.08); poe(g_(22.6),f_(rd(.06),[900,5000],'bp')*np.exp(-u(.06)*60),.4)
for k in range(4): choro(22.7+k*.285,180,260+k*30,.2,.12); poe(g_(22.7+k*.285),f_(rd(.2),[1500,5000],'bp')*env(.2,.04,.06),.09)     # cabo de guerra
var(300,1100,.12,.2,g_(23.84)); poe(g_(24.12),np.sin(2*np.pi*(80*u(.2)))*np.exp(-u(.2)*20),.5); moto(g_(24.25),1.5,75,230,.24)
mosca(g_(25.0),1.02,.05); choro(25.85,820,560,.6,.07)
e=np.convolve(np.abs(v[int(A*SR):int(25.0*SR)]).mean(1),np.ones(3000)/3000,'same'); e=np.pad(e,(0,N-len(e))); y*=.5*(.62-.3*np.clip(e/.06,0,1))[:,None]
n=int((25.0-A)*SR); voz=np.zeros((N,2)); voz[:n]=v[int(A*SR):int(A*SR)+n]*np.minimum(1,np.minimum(np.arange(n)/(.02*SR),(n-np.arange(n))/(.04*SR)))[:,None]
print('voz/efeito dB',20*np.log10(np.sqrt((voz[:n]**2).mean())/np.sqrt((y[:n]**2).mean()))); m=np.tanh((voz+y)*2.6)*.93; m*=np.minimum(1,(N-np.arange(N))/(.15*SR))[:,None]
w=wave.open('build/teste.wav','wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((m*32767).astype('<i2').tobytes())
