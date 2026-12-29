# Trilha de "Ano novo nao perdoa pecado" e montagem dos quadros -> build/ano.wav + build/ano/*.jpg
# uso: python3 edicao/ano_som.py <pasta com reflexao.wav (fora do git)>
import sys,re,os,shutil,unicodedata; sys.path.insert(0,'edicao')
from ano_tempo import clipes,L,D,VIN,CHEGA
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
TV=round((A[2]-1.35)*30)/30; V0=TV-2.6; SAI=A[12]-.35
def plim(t,v=1,f=660): [som(t+i*.07,nota(f*k,.35,9),.09*v) for i,k in enumerate((1,1.26,1.5))]
def erro(t,v=1): n=int(.55*SR); u=np.arange(n)/SR; som(t,(np.sign(np.sin(2*np.pi*150*u))+np.sign(np.sin(2*np.pi*113*u)))*np.minimum(1,(.55-u)/.06),.05*v)
def folha(t): vento(t,.5); som(t+.35,nota(150,.12,34),.16)
G0=G1=1e9
pop(.25,1,520); [pop(w(1,x,k)-.12,.9,440+z*70) for z,(x,k) in enumerate((('mesmo',1),('preguiça',1),('mesmo',2)))]; papel(w(1,'A',2)-.1); plim(w(1,'coisa')-.05,.5)
vento(V0-.1,.5); [pop(w(2,x)-.05,.8,560+z*60) for z,x in enumerate(('corpo','dinheiro','viagem'))]; pop(w(2,'alma')-.1,1,380); baque(w(2,'fora')-.1,1)
folha(A[4]+.4); [baque(A[4]+.85+z*.32,.35) for z in range(4)]; pop(w(4,'pecado')-.2); sino(w(4,'Quem')-.1,1.1); sino(w(5,'perdoardes')-.3,.8); sino(w(5,'confissão')-.1,.9)
pop(A[6]); sino(w(6,'poder')-.15,1); vento(w(7,'Mas')-.15,.4); sino(w(7,'devolver')-.1,1)
[plim(w(i,x)-.1,.6,620+z*70) for z,(i,x) in enumerate(((8,'Primeira'),(9,'Segunda'),(10,'Terceira')))]; [som(w(8,'para')+z*.25,nota(1500,.04,90),.05) for z in range(6)]; papel(w(8,'olha')-.1); vento(w(9,'padre')-.1,.4); [pop(w(9,'primeira')-.15+z*.07,.35,480+z*30) for z in range(7)]
sino(w(10,'10')-.1,.6); pop(w(10,'sem')-.1,1,330); [pop(w(11,'prometer')-.1+z*.17,.5,460+z*50) for z in range(5)]; vento(w(11,'fevereiro')-.75,.7); baque(w(11,'fevereiro')-.2,1); sino(w(13,'Jesus')-.1,1.1)
# computador desligando + teclas da reflexao
RV0=.09; td=np.arange(int(1.1*SR))/SR; r7=np.random.default_rng(7); fz=60+2600*np.exp(-td*8.5); pc=.5*np.sin(2*np.pi*np.cumsum(fz)/SR)*np.exp(-td*4.2)+.7*np.sin(2*np.pi*58*td)*np.exp(-td*16)+.6*r7.normal(size=len(td))*np.exp(-td*160)
pc+=np.where(td>.42,.28*r7.normal(size=len(td))*np.exp(-np.clip(td-.42,0,9)*120),0); som(OFFP,pc,.2); tq=np.arange(int(.03*SR))/SR; [som(OFFP+3+j/17,r7.normal(size=len(tq))*np.exp(-tq*260),.03) for j in range(0,36,2)]
voz,ef=voz[:n],ef[:n]; t=np.arange(n)/SR; ip=lambda p,v:np.interp(t,p,v)[:,None]; r=lambda z,m:np.sqrt((z[m]**2).mean())
fal=uf((uf(np.abs(voz).max(1),int(.05*SR))>.012).astype(float),int(.35*SR)); fala=fal>.9; RV=r(voz,fala); prog=fala&(t<SAI)&((t<G0)|(t>G1))&((t<V0)|(t>TV)); rf=fala&(t>SAI+2)
def le(nm,a,d): f=wv.open(f'{M}/{nm}.wav'); f.setpos(int(a*SR)); return np.frombuffer(f.readframes(int(d*SR)),'<i2').reshape(-1,2)/32768
def poe(x,t0): y=np.zeros_like(voz); i=int(t0*SR); x=x[:len(y)-i]; y[i:i+len(x)]=x; return y
exec(open('edicao/trilha_unica.py').read())
x=(voz+fu+lo+ef)*ip([0,T-.3,T],[1,1,0]); x=np.tanh(x*1.05); f=wv.open('edicao/build/ano.wav','wb'); f.setnchannels(2); f.setsampwidth(2); f.setframerate(SR); f.writeframes((x/max(1,abs(x).max())*32000).astype('<i2').tobytes())
P='edicao/build/ano'; shutil.rmtree(P,ignore_errors=True); os.makedirs(P); N=round(OFFP*30); a,b=round(V0*30),round(TV*30)
for k in range(N): os.symlink(os.path.abspath(quadro(k,'anof')),f'{P}/{k:05d}.jpg')
for k in range(round(FD*30)): os.symlink(os.path.abspath(f'edicao/build/final_ano/{k:03d}.jpg'),f'{P}/{N+k:05d}.jpg')
print('quadros',N,'vinheta',a,b)
