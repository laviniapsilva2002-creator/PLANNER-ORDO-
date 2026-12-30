# som do CASO 001 (sem vozes): cena, tensao e silencio -> edicao/build/caso1.wav. Musica opcional: argumento = wav do instrumental enviado pela Lavinia
import sys; sys.path.insert(0,'serie')
from caso1_tempo import L,G_ as M,D
import numpy as np,wave
from scipy.signal import butter,sosfilt
SR=44100; N=int((D+.02)*SR); y=np.zeros((N,2)); rg=np.random.default_rng(3); A=[l['a'] for l in L]; B=[l['b'] for l in L]; f_=lambda x,f,k='lp':sosfilt(butter(2,f,k,fs=SR,output='sos'),x)
def poe(t,x,v=1,pan=0):
    i=int(t*SR); x=x[:max(0,N-i)]; y[i:i+len(x),0]+=x*v*(1-max(0,pan)); y[i:i+len(x),1]+=x*v*(1+min(0,pan))
u=lambda d:np.arange(int(d*SR))/SR; rd=lambda d:rg.normal(size=int(d*SR))
def env(d,a=.1,b=.2): t=u(d); return np.minimum(1,np.minimum(t/a,(d-t)/b)).clip(0)
def nota(f,d,k,a=.01): t=u(d); return np.sin(2*np.pi*f*t)*np.exp(-t*k)*np.minimum(1,t/a)
def tecla(t,v=1): d=u(.07); poe(t,f_(rg.normal(size=len(d)),[900,5200],'bp')*np.exp(-d*95)+.5*np.sin(2*np.pi*(150+rg.uniform(-20,20))*d)*np.exp(-d*70),.3*v,rg.uniform(-.15,.15))
def baque(t,v=1,f=44): d=u(1.1); poe(t,np.sin(2*np.pi*(f*d+3*(1-np.exp(-d*14))))*np.exp(-d*4.2),.6*v)
def bip(t,f=880,v=1,d=.14): poe(t,(np.sin(2*np.pi*f*u(d))+.3*np.sin(4*np.pi*f*u(d)))*env(d,.006,.03),.1*v)
def chuva(a,b,v=1,ab=0):   # ab=1: abafada dentro do carro
    d=b-a; e=env(d,.12,.12); poe(a,f_(rd(d),[200,1500] if ab else [600,7000],'bp')*e,(.10 if ab else .05)*v,-.1); poe(a,f_(rd(d),[200,1500] if ab else [700,8000],'bp')*e,(.10 if ab else .05)*v,.1)
    for _ in range(int(d*(26 if ab else 9))): t=a+rg.uniform(.05,max(.06,d-.1)); poe(t,nota(rg.uniform(420,1500),.05,90),.035*v*rg.uniform(.3,1),rg.uniform(-.6,.6))
def respira(t,d=.9,v=1): poe(t,f_(rd(d),[350,1500],'bp')*np.sin(np.pi*np.clip(u(d)/d,0,1))**2,.07*v)
def central(a,b,v=1):
    d=b-a; t=u(d); poe(a,(f_(rd(d),300)*.5+.10*np.sin(2*np.pi*120*t)+.05*np.sin(2*np.pi*240*t))*env(d,.25,.05),.08*v)
    for k in range(int(d/2.6)): bip(a+.8+k*2.6,1320,.16,.06)
def tique(a,b,p0,p1,v=1):
    t=a
    while t<b: d=u(.09); poe(t,(np.sin(2*np.pi*92*d)*np.exp(-d*42)+.25*f_(rg.normal(size=len(d)),[1500,4000],'bp')*np.exp(-d*160)),.26*v); q=(t-a)/(b-a); t+=p0+(p1-p0)*q
def grave(a,b,v=1,f=55,fim=.05): d=b-a; t=u(d); poe(a,(np.sin(2*np.pi*f*t)+.55*np.sin(2*np.pi*f*1.007*t)+.35*np.sin(2*np.pi*f*1.498*t)+.2*np.sin(2*np.pi*f*2.005*t))*(.35+.65*t/d)*(1+.15*np.sin(2*np.pi*.4*t))*np.minimum(1,t/1.2)*np.minimum(1,(d-t)/fim).clip(0),.12*v)
def coracao(a,b,p,v=1):
    t=a
    while t<b: baque(t,.3*v,52); baque(t+.2,.2*v,48); t+=p
def asas(t,d=1.8,v=1): x=u(d); poe(t,f_(rd(d),[70,520],'bp')*np.sin(np.pi*x/d)**2*(1+.5*np.sin(2*np.pi*1.3*x)),.34*v)
def brilho(t,v=1): [poe(t+k*.13,nota(f,2.2,2.4,.05),.022*v,(-1)**k*.4) for k,f in enumerate((1174.7,1480,1760,2349))]
def vibra(t,d=.34,v=1): x=u(d); poe(t,np.sign(np.sin(2*np.pi*158*x))*(.6+.4*np.sin(2*np.pi*24*x))*env(d,.02,.05),.04*v); poe(t,f_(rd(d),400)*env(d,.02,.05),.08*v)
def passo(t,v=1): d=.13; poe(t,f_(rd(d),[180,1400],'bp')*np.exp(-u(d)*38),.5*v)
# 1 carro
P1=M['PAI']; chuva(0,3.5,1,1); chuva(3.5,8.1,1.1); chuva(8.1,P1+1.75,.8,1); [poe(k*1.0+.2,f_(rd(.4),[300,900],'bp')*env(.4,.15,.2),.05) for k in range(3)]
grave(0,3.5,.8,49); baque(1.2,.8); poe(1.15,nota(196,.6,6),.05); poe(1.5,f_(rd(.3),[200,1200],'bp')*env(.3,.02,.2),.2); respira(2.1,.35,1.4); respira(2.7,.35,1.2); coracao(1.7,3.4,.62)
tecla(5.38,.8); [passo(5.95+k*.21,.4) for k in range(3)]; poe(6.7,f_(rd(.35),[900,4200],'bp')*env(.35,.05,.1),.1); poe(7.15,nota(310,.5,14)+.6*nota(733,.5,18),.16); respira(8.4,.9,1.2); respira(9.5,1.1,.8); brilho(P1+.2,.9)
# 2 vinheta
V=M['VIN']; poe(V,f_(rd(.12),[1000,9000],'bp')*np.exp(-u(.12)*40),.4); poe(V,nota(15600/4,.5,5),.02); baque(V+.03,.8); grave(V+.1,V+4.25,1.1,41,.6); poe(V+.4,sum(nota(f,1.0,3,.2) for f in(587,880,1174)),.018); [bip(V+1.35+k*.24,880,1.2) for k in range(3)]; baque(V+2.1,1.1,38); baque(V+2.78,1.0); tecla(V+2.8,1.4)
# 3 impressora vira chuva / central
F0=M['FIC']; central(F0,M['MUR']); central(M['MUR'],M['GRU'],.7)
for k in range(5):
    for j in range(16): poe(F0+k*.42+j*.021,f_(rd(.016),[1400,5200],'bp'),.10)
    poe(F0+k*.42+.36,f_(rd(.05),[300,1600],'bp'),.2)
grave(A[1],M['GRU'],.6); tique(A[2]-.05,M['GRU'],1.0,.96,.8); baque(A[2]-.05,.4); poe(M['MUR']+.45,f_(rd(.06),[500,3000],'bp'),.35); baque(M['MUR']+.47,.4)
# 4 grupo: risos de fundo viram silencio
g=M['GRU']; d=A[8]-g; t=u(d); poe(g,f_(rd(d),[300,1900],'bp')*(.5+.5*np.abs(np.sin(2*np.pi*2.7*t)*np.sin(2*np.pi*.9*t+1)))*env(d,.15,.9),.06)
for _ in range(16): q=g+rg.uniform(.1,2.6); f=rg.uniform(170,330); [poe(q+k*.13,nota(f*(1-.03*k),.10,26,.02)+.5*nota(2.1*f,.10,30,.02),.03,rg.uniform(-.6,.6)) for k in range(4)]
poe(g+2.4,f_(rd(.3),[1500,6000],'bp')*env(.3,.05,.1),.06); d=M['CE2']-A[8]; poe(A[8],f_(rd(d),[100,500],'bp')*env(d,.6,.3),.02); grave(A[8]+4.5,M['CE2'],.9,46); coracao(M['MAO'],A[9]+1.5,.9,.8); respira(M['MAO']+.3,1.0,1.1); asas(A[9]+1.6,1.5,.35)
# 5 central, farol, acidente
c=M['CE2']; central(c,M['FLA']); tique(c,M['FLA'],.9,.6); grave(A[11],M['FLA'],1,52); baque(c+.05,.6); q=M['FAR']; [poe(q+1.6,f_(rd(.4),[400,2600],'bp')*env(.4,.2,.1),.08),poe(q+3.0,f_(rd(.4),[400,2600],'bp')*env(.4,.2,.1),.08)]; baque(q+2.1,.6); baque(q+3.4,.9)
f=M['FLA']; chuva(f,f+3,1.7); d=.95; t=u(d); poe(f+.25,(np.sin(2*np.pi*(1500*t-230*t*t))+.6*np.sin(2*np.pi*(1910*t-260*t*t)))*(.6+.4*rg.random(len(t)))*env(d,.12,.12),.07); baque(f+.76,1.5,38); poe(f+.75,f_(rd(.35),[200,3500],'bp')*np.exp(-u(.35)*12),.55); [poe(f+1.0+k*.05*(1+k*.05),nota(2100,.03,120),.05) for k in range(15)]; coracao(f+1.8,f+2.4,.4,1.4); d=1.0; t=u(d); poe(f+2.0,f_(np.sign(np.sin(2*np.pi*(55*t+45*t*t))),420)*env(d,.1,.5),.16)
central(A[14]-.05,M['IGR']-.35,.8); tique(A[14]-.05,M['IGR']-.35,.9,.8,.7)
# 6 igreja: passos, celular, pressa
i=M['IGR']; ig=M['APG']-i; poe(i,f_(rd(ig),[60,320],'bp')*env(ig,.6,.05),.05)
for k in range(4): [passo(i+.15+k*.47+e,.5*v) for e,v in((0,1),(.09,.35),(.2,.15))]
for k in range(5): vibra(i+2.6+k*.42,.2,1.1); bip(i+2.6+k*.42,1568+rg.integers(-1,2)*120,.5,.07)
t0=A[17]+.6
while t0<M['DES']+.2: vibra(t0,.25,.8); bip(t0,1568,.3,.06); t0+=max(.55,1.6-(t0-A[17])*.13)
grave(A[17],M['DES']+.75,1.2,49,.03); tique(A[17],M['DES']+.75,.7,.32,.9); tecla(M['DES']+.75,1.2); respira(M['DES']+1.0,1.1,1.3); poe(M['POR']+.75,f_(rd(.2),[100,700],'bp')*np.exp(-u(.2)*22),.5); d=.8; t=u(d); poe(M['POR']+1.7,f_(np.sign(np.sin(2*np.pi*(70+30*np.sin(2*np.pi*3*t))*t)),500)*env(d,.2,.2),.045)
# 7 apagao: os sons morrem em camadas e fica o nada
p=M['APG']; central(p,p+.8,1); central(p,p+1.5,.6); tique(p,p+1.4,.5,.5)
for k in(.15,.8,1.5): dd=.3; t=u(dd); poe(p+k,np.sin(2*np.pi*(1800*t-2600*t*t))*np.exp(-t*9),.08); poe(p+k,f_(rd(.1),[800,8000],'bp')*np.exp(-u(.1)*50),.3); baque(p+k,.4)
v=M['VOL']-.35; [poe(v+k*.2,f_(rd(.1),[800,8000],'bp')*np.exp(-u(.1)*45),.3) for k in range(3)]; central(v,M['TRA']-.4,.9); baque(v+.5,.7); tique(v+.5,M['TRA']-.4,.55,.5)
# 8 rua, noites, anjo
r=M['TRA']; chuva(r,M['ESP'],1); chuva(M['ESP'],M['NOI'],.9,1); d=1.6; t=u(d); poe(r,f_(np.sign(np.sin(2*np.pi*(62-14*t)*t)),300)*env(d,.1,.4),.12); respira(M['ESP']+.8,1.1,.8)
n=M['NOI']; [baque(n+k*1.6,.55) for k in range(4)]; t=u(1.55)
poe(n,np.sin(2*np.pi*4300*t)*(np.sin(2*np.pi*17*t)>0)*(np.sin(2*np.pi*1.8*t)>-.2)*env(1.55,.05,.05),.012,.4); poe(n+1.6,f_(rd(1.55),[150,600],'bp')*env(1.55,.1,.1),.07); poe(n+3.2,f_(rd(1.55),[500,1300],'bp')*(1+.6*np.sin(2*np.pi*.9*t))*env(1.55,.1,.1),.04); chuva(n+4.8,M['CLI'],.9,1); [asas(n+k*1.6+.1,1.3,.4) for k in range(4)]
q=M['CLI']; chuva(q,M['CAS'],.45); poe(q,f_(rd(.2),[200,1200],'bp')*np.exp(-u(.2)*25),.4); asas(q+.7,2.4,1.5); asas(q+3.0,2.2,1.0); asas(q+5.1,1.9,.7); d=M['CAS']-q; t=u(d); poe(q,sum(np.sin(2*np.pi*f*t+k)*w*(1+.2*np.sin(2*np.pi*.21*t+k)) for k,(f,w) in enumerate(((73.4,1),(146.8,.9),(220,.7),(293.7,.45),(440,.2))))*env(d,1.8,.9),.045); baque(q+.9,.8,36)
# 9 campainha
s=M['CAS']; chuva(s,M['FIM']-.6,.75); [passo(s+.1+k*.42,.45) for k in range(4)]; b_=s+2.2; poe(b_,nota(659,1.3,3)+.4*nota(1318,1.3,5),.12); poe(b_+.42,nota(523,1.6,2.6)+.4*nota(1046,1.6,5),.12); tecla(s+2.62,.9)
a=M['ABR']; poe(a+.35,f_(rd(.1),[400,2500],'bp')*np.exp(-u(.1)*40),.4); d=.9; t=u(d); poe(a+.6,f_(np.sign(np.sin(2*np.pi*(85+22*np.sin(2*np.pi*2.2*t))*t)),650)*env(d,.2,.3),.035); [passo(a+.9+k*.5,.25) for k in range(2)]; poe(M['GAV']+.05,nota(147,2.4,1.3,.3)+.6*nota(220,2.4,1.4,.4),.05); respira(M['BOC']+.45,.7,1.6)
e=M['FIM']; central(e,M['AVI'],.8); tique(e,M['AVI'],1,1,.9); baque(e+1.72,1.1); tecla(e+1.72,1.3); poe(M['AVI']+.4,nota(146.8,2.9,1,.4)+.6*nota(220,2.9,1,.5),.08)
y=np.tanh(y*1.5)
if len(sys.argv)>1:
    f=wave.open(sys.argv[1]); a,b=M['NOI']-.2,M['CAS']+2.1; x=np.frombuffer(f.readframes(int((b-a)*SR)),'<i2').reshape(-1,2)/32768; r=np.sqrt((x**2).mean()); g=env(b-a,1.2,1.4)[:len(x),None]; i=int(a*SR); y[i:i+len(x)]+=x*g*(.085/r)
y*=.7/abs(y).max()
for a,b in((M['PAI']+1.75,M['VIN']),(p+1.95,v),(M['FLA']+3,A[14]-.06),(M['FIM']-.55,M['FIM'])): i,j=int(a*SR),int(b*SR); k=min(900,(j-i)//2); y[i:j]*=0
fim=np.interp(np.arange(N)/SR,[0,D-.4,D],[1,1,0])[:,None]; w=wave.open('edicao/build/caso1.wav','wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((y*fim*32767).astype('<i2').tobytes()); print('som',N/SR)
