# Versao curta (ate 2 min) de "A minha Igreja": recorta os quadros ja filmados e refaz a trilha continua por baixo.
# uso: python3 edicao/ig_curto.py <pasta com vinheta.wav, fundo_tv.wav e louvor.wav> -> edicao/build/curto/*.jpg + edicao/build/curto.wav
import sys,os,shutil
V=(-4,0)  # vinheta nova: 120 quadros de edicao/build/vinheta
C=[(0,22.6),V,(25.8,44.0),(82.76,88.15),(122.55,143.8),(212.2,213.8),(249.8,262.5),(198.4,202.45),(206.45,211.8),(301.9,307.95),(308.45,325.0)]; FIMX=1.1
M=sys.argv[1]
C=[(round(a*30),round(b*30)) for a,b in C]; H=[0,0,0,4,4,2,0,4,4,2,2]; F=[max(i,a+h) for (a,b),h in zip(C,H) for i in range(a,b)]  # H: segura o 1o quadro limpo do corte
F=F+[9750]*round(FIMX*30)
P='edicao/build/curto'; shutil.rmtree(P,ignore_errors=True); os.makedirs(P)
for k,i in enumerate(F): os.symlink(os.path.abspath(f'edicao/build/igf/{i:05d}.jpg' if i>=0 else f'edicao/build/vinheta/{i+120:03d}.jpg'),f'{P}/{k:05d}.jpg')
T=len(F)/30; N0=[]; k=0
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
mz=hk[:len(t)]*ip([0,.3,fq-.05,fq,A[1],A[1]+.6,v0-.3,v0],[.4,1,1,0,0,.9,.9,0])*.5
# programa: "fundo_tv" do primeiro ao ultimo segundo no estudio, no mesmo compasso da vinheta
fu=poe(le('fundo_tv',16,sai-ini+.5),ini)*ip([ini-.01,ini,sai-.05,sai+.25],[0,1,1,0]); fu*=RV/r(fu*du,prog)*10**(-15/20)
vi=poe(le('vinheta',52,4.35),v0)*ip([v0,v0+.02,ini,ini+.3],[0,1,1,0]); vi*=RV*1.15/r(vi,(t>v0)&(t<ini))
mz+=fu; k=int((OFF-.02)*SR); ef+=poe(fx[k:k+int(.55*SR)],sai-.12)
# final no quarto: acordes calmos e louvor
i0=int((A[12]-.4)*SR); mz+=poe(cal[i0:i0+int((T-sai)*SR)],sai+.3)*ip([sai+.3,sai+1,pal-2.5,pal-.5],[0,1,1,0])*.75
l0=pal-4.2; mz+=poe(le('louvor',0,T-l0),l0)*ip([l0,l0+2,pal+.05,pal+.8,T-1.8,T-.1],[0,.4,.5,2.3,2.3,0])
fd=mz*du+ef; x=(fd+vi+vz)*ip([0,T-.5,T],[1,1,0]); print('voz acima do fundo no programa',round(20*np.log10(RV/r(fd,prog)),1),'dB')
x=np.tanh(x*1.05); f=wave.open('edicao/build/curto.wav','wb'); f.setnchannels(2); f.setsampwidth(2); f.setframerate(SR); f.writeframes((x/max(1,abs(x).max())*32000).astype('<i2').tobytes())
from PIL import Image
q=[i for a,b in C if a>=0 for i in(a,a+4,b-1)]; s=Image.new('RGB',(len(q)//2*130,464))
for k,i in enumerate(q): s.paste(Image.open(f'edicao/build/igf/{i:05d}.jpg').resize((130,232)),(k%(len(q)//2)*130,k//(len(q)//2)*232))
s.save('edicao/build/curto-cortes.jpg')
