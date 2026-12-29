# Trilha de "Constantino fundou a Igreja Catolica?" e montagem dos quadros -> build/constantino.wav + build/constantino/*.jpg
# uso: python3 edicao/constantino_som.py <pasta com fundo_tv.wav e reflexao.wav (fora do git)>
import sys,re,os,shutil,unicodedata; sys.path.insert(0,'edicao')
from constantino_tempo import clipes,L,D,VIN,CHEGA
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
TV=round((A[2]-1.35)*30)/30; V0=TV-4; SAI=A[7]-.35
def rg_(a,b,v=.55): vento(a,b-a); pop(a,v,420); baque(b,.7)
def erro(t): baque(t,1.1); som(t,nota(196,.16,14,(1,.6,.4)),.12); som(t+.13,nota(147,.28,9,(1,.6,.4)),.14)
pop(.12,1.1); [tecla(.2+k*.09) for k in range(12)]; erro(w(0,'problema')); papel(w(0,'quando')-.1); pop(w(0,'liberdade')-.1)
a,b=w(0,'já')-.1,w(0,'trigésimo')-.05; [pop(a+i*(b-a)/32,.45,380+i*14) for i in range(32)]; sino(b,1.1); baque(b,1)
rg_(w(1,'uma')-.1,w(1,'300')-.1)
vento(V0-.1,.5); baque(V0+1.35,.9); vento(TV-.2,.5); baque(A[2]+.15,1); papel(w(2,'imperador')-.05)
q=w(2,'destruir'); baque(q,1.4); baque(q+.3,1); baque(q+.62,.8); vento(w(2,'queimar')-.15,.9); vento(w(2,'as')+.1,.8)
rg_(A[3],w(3,'313')-.1); papel(w(3,'Edito')-.15); caneta(w(3,'Milão')-.1,.55); q=w(3,'liberdade'); som(q,nota(1180,.5,9,(1,.7,.5,.3)),.12); baque(q,1); sino(q+.05,.8); pop(w(3,'cristãos')-.05); vento(w(3,'deixou')-.1,1.1); sino(w(3,'respirar'),.7)
pop(A[4],1.1); erro(w(4,'Também')-.05); pop(w(4,'155')-.3); papel(w(4,'São')-.05)
[pop(w(4,p)-.08,1,440+i*60) for i,p in enumerate(('leituras','homilia','preces','pão','vinho','comunhão'))]; rg_(w(4,'Constantino')-.1,w(4,'tinha'))
pop(A[5],1.1); erro(w(5,'Errado')-.05); papel(w(5,'Teodósio')-.08); pop(w(5,'380')-.1); rg_(w(5,'Constantino')-.1,w(5,'mais'))
[pop(w(6,'Constantino')+.05+k*.045,.5,380+k*22) for k in range(16)]; sino(w(6,'bispos')-.1,.6)
vento(w(7,'encontrou')-.1,1); sino(w(7,'encontrou'),1); sino(w(8,'Jesus')-.05,1.1); pop(w(8,'na')-.05,.7)
a,b=w(9,'quem')-.1,w(9,'dele')+.1; [pop(a+i*(b-a)/31,.4,380+i*14) for i in range(31)]
# computador desligando + teclas da reflexao
RV0=.09; td=np.arange(int(1.1*SR))/SR; r7=np.random.default_rng(7); fz=60+2600*np.exp(-td*8.5); pc=.5*np.sin(2*np.pi*np.cumsum(fz)/SR)*np.exp(-td*4.2)+.7*np.sin(2*np.pi*58*td)*np.exp(-td*16)+.6*r7.normal(size=len(td))*np.exp(-td*160)
pc+=np.where(td>.42,.28*r7.normal(size=len(td))*np.exp(-np.clip(td-.42,0,9)*120),0); som(OFFP,pc,.2); tq=np.arange(int(.03*SR))/SR; [som(OFFP+3+j/17,r7.normal(size=len(tq))*np.exp(-tq*260),.03) for j in range(0,54,2)]
voz,ef=voz[:n],ef[:n]; t=np.arange(n)/SR; ip=lambda p,v:np.interp(t,p,v)[:,None]; r=lambda z,m:np.sqrt((z[m]**2).mean())
fal=uf((uf(np.abs(voz).max(1),int(.05*SR))>.012).astype(float),int(.35*SR)); fala=fal>.9; RV=r(voz,fala); prog=fala&(t<SAI)&((t<V0)|(t>TV)); rf=fala&(t>SAI+2)
def le(nm,a,d): f=wv.open(f'{M}/{nm}.wav'); f.setpos(int(a*SR)); return np.frombuffer(f.readframes(int(d*SR)),'<i2').reshape(-1,2)/32768
def poe(x,t0): y=np.zeros_like(voz); i=int(t0*SR); x=x[:len(y)-i]; y[i:i+len(x)]=x; return y
DL=78.0; o=(-V0)%2.0; lpz=le('fundo_tv',16,DL+.05); m=int(DL*SR); e=np.linspace(0,1,len(lpz)-m)[:,None]; q=lpz[:m].copy(); q[:len(e)]=q[:len(e)]*e+lpz[m:]*(1-e); fu=q[(np.arange(n)+int(o*SR))%m]
VI=10**((DBV-DB)/20); fu=fu*RV/r(fu,prog)*10**(DB/20)*ip([0,.25,V0-.15,V0+.05,TV-.35,TV+.25,SAI-.5,SAI+.6],[0,1,1,VI,VI,1,1,0])
X=23.4; tr=T-X; ant=tr-SAI+1.0; assert 0<ant<X; lo=poe(le('reflexao',X-ant,ant),SAI)*ip([SAI,SAI+1.2,tr-.2,tr+1],[0,1,1,0])+poe(le('reflexao',0,X),tr)*ip([tr,tr+1],[0,1])
FN=10**((DBF-DB)/20); lo=lo*RV/r(lo,rf)*10**(DB/20)*ip([B[9],B[9]+.6,OFFP-.03,OFFP+.05,OFFP+.7,OFFP+2,T-1.6,T-.05],[1,1.3,1.3,.5,.5,FN,FN,0])
print('dB abaixo da voz: programa',round(20*np.log10(RV/r(fu,prog)),1),'conversa final',round(20*np.log10(RV/r(lo,rf)),1),'efeitos na fala',round(20*np.log10(RV/r(ef*.5,fala)),1),'duracao',round(T,2))
x=(voz+fu+lo+ef*.5)*ip([0,T-.3,T],[1,1,0]); x=np.tanh(x*1.05); f=wv.open('edicao/build/constantino.wav','wb'); f.setnchannels(2); f.setsampwidth(2); f.setframerate(SR); f.writeframes((x/max(1,abs(x).max())*32000).astype('<i2').tobytes())
P='edicao/build/constantino'; shutil.rmtree(P,ignore_errors=True); os.makedirs(P); N=round(OFFP*30); a,b=round(V0*30),round(TV*30)
for k in range(N): os.symlink(os.path.abspath(f'edicao/build/vinheta/{k-a:03d}.jpg' if a<=k<b else f'edicao/build/constantinof/{k:05d}.jpg'),f'{P}/{k:05d}.jpg')
for k in range(round(FD*30)): os.symlink(os.path.abspath(f'edicao/build/final/{k:03d}.jpg'),f'{P}/{N+k:05d}.jpg')
print('quadros',N,'vinheta',a,b)
