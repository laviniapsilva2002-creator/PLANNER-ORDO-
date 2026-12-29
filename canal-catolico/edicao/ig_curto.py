# Versao curta (ate 2 min) de "A minha Igreja": recorta os quadros ja filmados e refaz a trilha continua por baixo.
# uso: python3 edicao/ig_curto.py <pasta com fundo_tv.wav e reflexao.wav> -> edicao/build/curto/*.jpg + edicao/build/curto.wav
import sys,os,shutil
V=(-2.6,0)  # lugar da entrada (nomes, quadro e computador), posta por entrada_som.py
C=[(0,22.6),V,(25.8,44.0),(82.76,88.15),(122.55,143.8),(212.2,213.8),(249.8,262.5),(301.9,307.95),(308.45,325.0)]; FIMX=0
FD=10.2; DB=-22; DBV=-9  # segundos do final (edicao/final_pc.cjs -> edicao/build/final/*.jpg) e volume do fundo em relacao a voz
M=sys.argv[1]
C=[(round(a*30),round(b*30)) for a,b in C]; H=[0,0,0,4,4,2,0,2,2]; F=[max(i,a+h) for (a,b),h in zip(C,H) for i in range(a,b)]  # H: segura o 1o quadro limpo do corte
CF=C[-1][0]+round((float(os.environ.get('FIMFALA','12.4')))*30); F=F[:len(F)-(C[-1][1]-CF)]; C[-1]=(C[-1][0],CF); NF=len(F)
OFFP=NF/30; T=OFFP+FD; N0=[]; k=0
for a,b in C: N0.append(k/30); k+=b-a
print('duracao',round(T,2),[round(x,2) for x in N0])
os.environ.pop('MUS',None); s=open('edicao/ig_som.py').read(); s=s[:s.index('if MUS:\n    import wave')]
s=s.replace('out=g0; duck','out=g0; _d=0; duck').replace('out+=(mus*g1','_m=(mus*g1').replace('if not MUS:\n for k,f','if 0:\n for k,f').replace('for f in() if MUS else','for f in() if 1 else')
exec(s); fx=out
def corta(x):
    y=np.zeros((int(T*SR),2)); f=int(.012*SR)
    for (a,b),t in zip(C,N0):
        if a<0: continue
        z=x[int(a/30*SR):int(b/30*SR)].copy(); e=np.linspace(0,1,f)[:,None]; z[:f]*=e; z[-f:]*=e[::-1]; i=int(t*SR); y[i:i+len(z)]+=z[:len(y)-i]
    return y
vz,ef=corta(voz),corta(fx); t=np.arange(len(vz))/SR; U=lambda q,s:N0[q]+s-C[q][0]/30; ip=lambda p,v:np.interp(t,p,v)[:,None]
from scipy.ndimage import uniform_filter1d as uf
fal=uf((uf(np.abs(vz).max(1),int(.05*SR))>.012).astype(float),int(.35*SR)); du=(1-.5*np.clip(fal,0,1))[:,None]
v0,ini,sai=N0[1],N0[2],N0[7]; pal=U(8,B[18]); fq=U(0,w(0,'Foi')); r=lambda z,m:np.sqrt((z[m]**2).mean()); prog=(fal>.9)&(t>ini)&(t<sai); RV=r(vz,prog)
import wave as wv
def le(n,a,d): f=wv.open(f'{M}/{n}.wav'); f.setpos(int(a*SR)); return np.frombuffer(f.readframes(int(d*SR)),'<i2').reshape(-1,2)/32768
def poe(x,t0): y=np.zeros_like(voz); i=int(t0*SR); x=x[:len(y)-i]; y[i:i+len(x)]=x; return y
voz=vz
k=int((OFF-.02)*SR); ef+=poe(fx[k:k+int(.55*SR)],sai-.12); ef*=ip([OFFP-.02,OFFP],[1,0])
# computador desligando: botao, tubo murchando e estalo; depois as teclas da reflexao
td=np.arange(int(1.1*SR))/SR; rg=np.random.default_rng(7); fz=60+2600*np.exp(-td*8.5); pc=.5*np.sin(2*np.pi*np.cumsum(fz)/SR)*np.exp(-td*4.2)+.7*np.sin(2*np.pi*58*td)*np.exp(-td*16)+.6*rg.normal(size=len(td))*np.exp(-td*160)
pc+=np.where(td>.42,.28*rg.normal(size=len(td))*np.exp(-np.clip(td-.42,0,9)*120),0); ef+=poe(np.repeat(pc[:,None],2,1)*RV*2.0,OFFP)
tq=np.arange(int(.03*SR))/SR
for j in range(int(os.environ.get('LETRAS','64'))): ef+=poe(np.repeat((rg.normal(size=len(tq))*np.exp(-tq*260)*RV*.32)[:,None],2,1),OFFP+3.0+j/17) if j%2==0 else 0
voz,out=vz,ef;  V0,TV,SAI=v0,ini,sai; B=[pal]; n=len(voz); fala=fal>.9; RV=r(voz,fala)
def sino(t,v=1): [som(t,nota(f,2.6,1.6,(1,.5,.3,.2)),.07*v) for f in(392,493.9,784)]
exec(open('edicao/trilha_unica.py').read())
x=(voz+fu+ef)*ip([0,T-.3,T],[1,1,0]); x=np.tanh(x*1.05); f=wv.open('edicao/build/curto.wav','wb'); f.setnchannels(2); f.setsampwidth(2); f.setframerate(SR); f.writeframes((x/max(1,abs(x).max())*32000).astype('<i2').tobytes())
P='edicao/build/curto'; shutil.rmtree(P,ignore_errors=True); os.makedirs(P); N=round(OFFP*30)
F=F[:KA]+[f'{PE}/{q:05d}.jpg' for q in range(NE)]+F[KA+NV:]; assert len(F)==N,(len(F),N)
for k,i in enumerate(F): os.symlink(os.path.abspath(i if isinstance(i,str) else f'edicao/build/igf/{i:05d}.jpg'),f'{P}/{k:05d}.jpg')
for k in range(round(FD*30)): os.symlink(os.path.abspath(f'edicao/build/final_curto/{k:03d}.jpg'),f'{P}/{N+k:05d}.jpg')
print('quadros',N,'duracao',round(T,2),'cortes',[round(v+(E_ if v>v0+.1 else 0),2) for v in N0])
