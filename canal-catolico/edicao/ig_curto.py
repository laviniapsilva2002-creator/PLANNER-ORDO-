# Versao curta (ate 2 min) de "A minha Igreja": recorta os quadros ja filmados e refaz a trilha continua por baixo.
# uso: python3 edicao/ig_curto.py <pasta com vinheta.wav, fundo_tv.wav e louvor.wav> -> edicao/build/curto/*.jpg + edicao/build/curto.wav
import sys,os,shutil
V=(-4,0)  # vinheta nova: 120 quadros de edicao/build/vinheta
C=[(0,22.6),V,(25.8,44.0),(82.76,88.15),(122.55,143.8),(212.2,213.8),(249.8,262.5),(198.4,202.45),(206.45,211.8),(301.9,307.95),(308.45,325.0)]; FIMX=0
FD=10.2; DB=-22; LV=float(os.environ.get('LOUVOR','16.9'))  # segundos do final (edicao/final_pc.cjs -> edicao/build/final/*.jpg) e volume do fundo em relacao a voz
M=sys.argv[1]
C=[(round(a*30),round(b*30)) for a,b in C]; H=[0,0,0,4,4,2,0,4,4,2,2]; F=[max(i,a+h) for (a,b),h in zip(C,H) for i in range(a,b)]  # H: segura o 1o quadro limpo do corte
CF=C[-1][0]+round((float(os.environ.get('FIMFALA','13.25')))*30); F=F[:len(F)-(C[-1][1]-CF)]; C[-1]=(C[-1][0],CF); NF=len(F)
P='edicao/build/curto'; shutil.rmtree(P,ignore_errors=True); os.makedirs(P)
for k in range(round(FD*30)): os.symlink(os.path.abspath(f'edicao/build/final/{k:03d}.jpg'),f'{P}/{NF+k:05d}.jpg')
for k,i in enumerate(F): os.symlink(os.path.abspath(f'edicao/build/igf/{i:05d}.jpg' if i>=0 else f'edicao/build/vinheta/{i+120:03d}.jpg'),f'{P}/{k:05d}.jpg')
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
v0,ini,sai=N0[1],N0[2],N0[9]; pal=U(10,B[18]); fq=U(0,w(0,'Foi')); r=lambda z,m:np.sqrt((z[m]**2).mean()); prog=(fal>.9)&(t>ini)&(t<sai); RV=r(vz,prog)
import wave as wv
def le(n,a,d): f=wv.open(f'{M}/{n}.wav'); f.setpos(int(a*SR)); return np.frombuffer(f.readframes(int(d*SR)),'<i2').reshape(-1,2)/32768
def poe(x,t0): y=np.zeros_like(vz); i=int(t0*SR); x=x[:len(y)-i]; y[i:i+len(x)]=x; return y
# fundo do primeiro segundo ate o computador desligar, no compasso da vinheta (que toca sozinha por 4 s)
D=78.0; o=(-v0)%2.0; lp=le('fundo_tv',16,D+.05); n=int(D*SR); e=np.linspace(0,1,len(lp)-n)[:,None]; q=lp[:n].copy(); q[:len(e)]=q[:len(e)]*e+lp[n:]*(1-e); fu=q[(np.arange(len(vz))+int(o*SR))%n]
fu=fu*(.75+.25*du/du.max())*ip([0,.25,v0-.1,v0,ini-.02,ini+.1],[0,1,1,0,0,1]); g=RV/r(fu,prog)*10**(DB/20); fu*=g
 fu=fu*ip([OFFP,OFFP+.12],[1,0])
lo=poe(le('louvor',LV,FD-.7),OFFP+.7); lo*=RV*.6/r(lo,t>OFFP+2)*ip([OFFP+.7,OFFP+2.4,T-1.5,T-.05],[0,1,1,0])  # reflexao: louvor
vi=poe(le('vinheta',52,4.35),v0)*ip([v0,v0+.02,ini,ini+.3],[0,1,1,0]); vi*=RV*1.0/r(vi,(t>v0)&(t<ini))
k=int((OFF-.02)*SR); ef+=poe(fx[k:k+int(.55*SR)],sai-.12); ef*=ip([OFFP-.02,OFFP],[1,0])
# computador desligando: botao, tubo murchando e estalo; depois as teclas da reflexao
td=np.arange(int(1.1*SR))/SR; rg=np.random.default_rng(7); fz=60+2600*np.exp(-td*8.5); pc=.5*np.sin(2*np.pi*np.cumsum(fz)/SR)*np.exp(-td*4.2)+.7*np.sin(2*np.pi*58*td)*np.exp(-td*16)+.6*rg.normal(size=len(td))*np.exp(-td*160)
pc+=np.where(td>.42,.28*rg.normal(size=len(td))*np.exp(-np.clip(td-.42,0,9)*120),0); ef+=poe(np.repeat(pc[:,None],2,1)*RV*2.0,OFFP)
tq=np.arange(int(.03*SR))/SR
for j in range(int(os.environ.get('LETRAS','64'))): ef+=poe(np.repeat((rg.normal(size=len(tq))*np.exp(-tq*260)*RV*.32)[:,None],2,1),OFFP+3.0+j/17) if j%2==0 else 0
fd=fu*1; print('fim da fala',round(pal,2),'desliga',round(OFFP,2),'fundo abaixo da voz',round(20*np.log10(RV/r(fu,prog)),1),'dB'); x=(fu+ef+vi+vz+lo)*ip([0,T-.3,T],[1,1,0])
x=np.tanh(x*1.05); f=wave.open('edicao/build/curto.wav','wb'); f.setnchannels(2); f.setsampwidth(2); f.setframerate(SR); f.writeframes((x/max(1,abs(x).max())*32000).astype('<i2').tobytes())
from PIL import Image
q=[i for a,b in C if a>=0 for i in(a,a+4,b-1)]; s=Image.new('RGB',(len(q)//2*130,464))
for k,i in enumerate(q): s.paste(Image.open(f'edicao/build/igf/{i:05d}.jpg').resize((130,232)),(k%(len(q)//2)*130,k//(len(q)//2)*232))
s.save('edicao/build/curto-cortes.jpg')
