# Trilha de "O plano dele deu errado" e montagem dos quadros -> build/inacio.wav + build/inacio/*.jpg
# uso: python3 edicao/inacio_som.py <pasta com reflexao.wav (fora do git)>
import sys,re,os,shutil,unicodedata; sys.path.insert(0,'edicao')
from inacio_tempo import clipes,L,D,VIN,CHEGA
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
TV=round((A[2]-1.35)*30)/30; V0=TV-2.6; SAI=A[11]-.35; G0=G1=-1
def rg_(a,b,v=.55): vento(a,b-a); pop(a,v,420); baque(b,.7)
vento(.02,w(0,'acabou')-.2,); baque(w(0,'acabou')-.12,1.4); papel(w(0,'acabou')+.1); pop(w(1,'2026')-.12); baque(w(1,'saiu')-.05,.6)
vento(V0-.1,.5); baque(V0+.88,.9); vento(TV-.2,.5); baque(A[2]-.05,1); sino(w(2,'fama')-.1,.8); [pop(w(2,'impressionar')+i*.16,.5,420+i*50) for i in range(4)]
baque(A[3]+.35,.8); vento(A[3]+.4,w(3,'quebrou')-A[3]-.55); baque(w(3,'quebrou')-.15,1.4); vento(A[4]-.4,.35); pop(w(4,'livros')-.1); baque(w(4,'Não')-.05,.7); papel(w(4,'Cristo')-.2); papel(w(4,'santos')-.35); sino(w(4,'Cristo')-.15,.7)
pop(w(5,'fama')-.1,.8); vento(w(5,'vazio')-.5,.9); baque(w(5,'depois')-.1,.6); sino(w(5,'Jesus')-.2,1.1); caneta(w(6,'latim')-.4,.5); pop(w(6,'não',2)-.1,.8,380)
sino(w(7,'33')-.1,.7); pop(w(7,'crianças')-.15); baque(w(8,'soldado')-.1,.6); pop(w(8,'zero')-.15,.7,380); sino(w(9,'Companhia')-.1,.8); vento(w(9,'Em')-.3,1.2); pop(w(9,'1549')-.1); sino(w(9,'Evangelho')-.1,.9)
papel(w(10,'fim')-.15); sino(w(10,'Deus')-.1,1); baque(w(11,'fechou')+.1,1); baque(w(11,'errado')-.15,.8); sino(w(12,'Deus')-.1,1); pop(w(13,'Repara'),.7); sino(w(13,'aproxima')-.15,.8); pop(w(14,'escola')-.1,.7)
# computador desligando + teclas da reflexao
RV0=.09; td=np.arange(int(1.1*SR))/SR; r7=np.random.default_rng(7); fz=60+2600*np.exp(-td*8.5); pc=.5*np.sin(2*np.pi*np.cumsum(fz)/SR)*np.exp(-td*4.2)+.7*np.sin(2*np.pi*58*td)*np.exp(-td*16)+.6*r7.normal(size=len(td))*np.exp(-td*160)
pc+=np.where(td>.42,.28*r7.normal(size=len(td))*np.exp(-np.clip(td-.42,0,9)*120),0); som(OFFP,pc,.2); tq=np.arange(int(.03*SR))/SR; [som(OFFP+3+j/17,r7.normal(size=len(tq))*np.exp(-tq*260),.03) for j in range(0,46,2)]
voz,ef=voz[:n],ef[:n]; t=np.arange(n)/SR; ip=lambda p,v:np.interp(t,p,v)[:,None]; r=lambda z,m:np.sqrt((z[m]**2).mean())
fal=uf((uf(np.abs(voz).max(1),int(.05*SR))>.012).astype(float),int(.35*SR)); fala=fal>.9; RV=r(voz,fala); prog=fala&(t<SAI)&((t<G0)|(t>G1))&((t<V0)|(t>TV)); rf=fala&(t>SAI+2)
def le(nm,a,d): f=wv.open(f'{M}/{nm}.wav'); f.setpos(int(a*SR)); return np.frombuffer(f.readframes(int(d*SR)),'<i2').reshape(-1,2)/32768
def poe(x,t0): y=np.zeros_like(voz); i=int(t0*SR); x=x[:len(y)-i]; y[i:i+len(x)]=x; return y
exec(open('edicao/trilha_unica.py').read())
x=(voz+fu+lo+ef)*ip([0,T-.3,T],[1,1,0]); x=np.tanh(x*1.05); f=wv.open('edicao/build/inacio.wav','wb'); f.setnchannels(2); f.setsampwidth(2); f.setframerate(SR); f.writeframes((x/max(1,abs(x).max())*32000).astype('<i2').tobytes())
P='edicao/build/inacio'; shutil.rmtree(P,ignore_errors=True); os.makedirs(P); N=round(OFFP*30); a,b=round(V0*30),round(TV*30)
for k in range(N): os.symlink(os.path.abspath(quadro(k,'inaciof')),f'{P}/{k:05d}.jpg')
for k in range(round(FD*30)): os.symlink(os.path.abspath(f'edicao/build/final_inacio/{k:03d}.jpg'),f'{P}/{N+k:05d}.jpg')
print('quadros',N,'vinheta',a,b)
