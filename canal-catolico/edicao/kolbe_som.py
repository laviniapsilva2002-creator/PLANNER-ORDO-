# Trilha de "Ele morreria no seu lugar?" e montagem dos quadros -> build/kolbe.wav + build/kolbe/*.jpg
# uso: python3 edicao/kolbe_som.py <pasta com reflexao.wav (fora do git)>
import sys,re,os,shutil,unicodedata; sys.path.insert(0,'edicao')
from kolbe_tempo import clipes,L,D,VIN,CHEGA
import numpy as np, wave as wv
M=sys.argv[1]; FD=10.2; OFFP=round(D*30)/30; T=OFFP+FD; DB,DBV,DBF=-22,-9,-11  # volumes em relacao a voz: programa, vinheta, reflexao no computador
fonte=open('edicao/sons_cena.py').read(); exec(fonte[:fonte.index('# musica:')].replace('D=37.0',f'D={T}'))
from scipy.ndimage import uniform_filter1d as uf
from scipy.signal import resample_poly,butter,sosfilt
A=[l['a'] for l in L]; B=[l['b'] for l in L]; nz=lambda s:re.sub(r'[^\w ]','',re.sub('[\u0300-\u036f]','',unicodedata.normalize('NFD',s))).lower()
def w(i,p,n=1): return L[i]['w'][[k for k,x in enumerate(L[i]['s'].split()) if nz(x)==nz(p)][n-1]]
n=int(T*SR); ef=np.zeros((len(out),2)); voz=np.zeros_like(ef); out=voz
for t0,q,x in clipes: som(t0,sosfilt(butter(2,80,'hp',fs=SR,output='sos'),resample_poly(x,147,160)),1,-.06 if q=='c' else .06)
out=ef
def pop(t,v=1,f=520): n=int(.09*SR); u=np.arange(n)/SR; som(t,np.sin(2*np.pi*(f*u+f*4*u*u))*np.exp(-u*42),.16*v)
def caneta(t,d): n=int(d*SR); x=np.diff(lp(rg.normal(size=n+1),5)); u=np.arange(n)/SR; som(t,x*(.55+.45*np.sin(2*np.pi*7*u))*np.minimum(1,np.minimum(u/.03,(d-u)/.05)),.24)
def papel(t): vento(t-.08,.28); som(t+.1,nota(170,.1,40),.14)
def baque(t,v=1): som(t,nota(62,.5,9,(1,.4,.1),.004),.4*v)
def sino(t,v=1): [som(t,nota(f,2.6,1.6,(1,.5,.3,.2)),.07*v) for f in(392,493.9,784)]
TV=round((A[2]-1.35)*30)/30; V0=TV-2.6; SAI=A[7]-.35; G0,G1=A[3]-.35,A[6]-.2  # G0-G1: Auschwitz, sem musica do programa e sem efeitos alegres
def rg_(a,b,v=.55): vento(a,b-a); pop(a,v,420); baque(b,.7)
[papel(.12+i*.22) for i in range(3)]; vento(w(0,'E')-.12,.4); baque(w(0,'morreria')-.1,.9); baque(A[1]-.12,1.2); baque(w(1,'morreu'),1)
vento(V0-.1,.5); baque(V0+.88,.9); vento(TV-.2,.5); baque(A[2]-.05,1); sino(w(2,'Maximiliano')-.05,.8)
[pop(w(2,p)-.03,1,440+i*60) for i,p in enumerate(('Polonês','frade','comunicador'))]
a,b=w(2,'A')-.05,w(2,'exemplares'); [papel(a+i*(b-a)/14) for i in range(14)]; pop(w(2,'centenas')-.05); [som(w(2,'criou')+k*.3,nota(880,.14,14),.06) for k in range(4)]; pop(w(2,'canal')-.1)
baque(G0+.15,1.3); baque(w(3,'castigo'),1.1); baque(w(5,'Trocaram')-.05,1); [baque(w(5,'Duas')+i*.07,.18) for i in range(14)]; vento(w(5,'injeção')-.05,.7)
vento(G1-.1,.6); sino(G1+.05,.9); rg_(w(6,'Viveu')-.1,w(6,'50')); vento(w(6,'Em')-.1,.5); sino(w(6,'santo')-.05,1.3); pop(w(6,'santo')-.05)
[pop(w(7,p)-.08,.6,440+i*60) for i,p in enumerate(('roupa','jeito','opinião'))]; sino(w(8,'Deus')-.1,1); sino(w(9,'Jesus')-.05,1.1)
# computador desligando + teclas da reflexao
RV0=.09; td=np.arange(int(1.1*SR))/SR; r7=np.random.default_rng(7); fz=60+2600*np.exp(-td*8.5); pc=.5*np.sin(2*np.pi*np.cumsum(fz)/SR)*np.exp(-td*4.2)+.7*np.sin(2*np.pi*58*td)*np.exp(-td*16)+.6*r7.normal(size=len(td))*np.exp(-td*160)
pc+=np.where(td>.42,.28*r7.normal(size=len(td))*np.exp(-np.clip(td-.42,0,9)*120),0); som(OFFP,pc,.2); tq=np.arange(int(.03*SR))/SR; [som(OFFP+3+j/17,r7.normal(size=len(tq))*np.exp(-tq*260),.03) for j in range(0,46,2)]
voz,ef=voz[:n],ef[:n]; t=np.arange(n)/SR; ip=lambda p,v:np.interp(t,p,v)[:,None]; r=lambda z,m:np.sqrt((z[m]**2).mean())
fal=uf((uf(np.abs(voz).max(1),int(.05*SR))>.012).astype(float),int(.35*SR)); fala=fal>.9; RV=r(voz,fala); prog=fala&(t<SAI)&((t<G0)|(t>G1))&((t<V0)|(t>TV)); rf=fala&(t>SAI+2)
def le(nm,a,d): f=wv.open(f'{M}/{nm}.wav'); f.setpos(int(a*SR)); return np.frombuffer(f.readframes(int(d*SR)),'<i2').reshape(-1,2)/32768
def poe(x,t0): y=np.zeros_like(voz); i=int(t0*SR); x=x[:len(y)-i]; y[i:i+len(x)]=x; return y
exec(open('edicao/trilha_unica.py').read())
x=(voz+fu+lo+ef)*ip([0,T-.3,T],[1,1,0]); x=np.tanh(x*1.05); f=wv.open('edicao/build/kolbe.wav','wb'); f.setnchannels(2); f.setsampwidth(2); f.setframerate(SR); f.writeframes((x/max(1,abs(x).max())*32000).astype('<i2').tobytes())
P='edicao/build/kolbe'; shutil.rmtree(P,ignore_errors=True); os.makedirs(P); N=round(OFFP*30); a,b=round(V0*30),round(TV*30)
for k in range(N): os.symlink(os.path.abspath(f'{PE}/{k-a+NE:05d}.jpg' if a-NE<=k<a else f'edicao/build/vinheta/{round((k-a)*119/77):03d}.jpg' if a<=k<b else f'edicao/build/kolbef/{k if k<a else k-NE:05d}.jpg'),f'{P}/{k:05d}.jpg')
for k in range(round(FD*30)): os.symlink(os.path.abspath(f'edicao/build/final/{k:03d}.jpg'),f'{P}/{N+k:05d}.jpg')
print('quadros',N,'vinheta',a,b)
