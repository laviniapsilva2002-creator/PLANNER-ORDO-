# Versao curta (ate 2 min) de "A minha Igreja": recorta os quadros ja filmados e refaz a trilha continua por baixo.
# uso: python3 edicao/ig_curto.py [pasta com louvor.wav e anos2000.wav] -> edicao/build/curto/*.jpg + edicao/build/curto.wav
import sys,os,shutil
C=[(0,22.6),(24.28,44.0),(82.76,88.15),(122.55,143.8),(212.2,213.8),(249.8,262.5),(198.4,202.45),(206.45,211.8),(301.9,307.95),(308.45,325.0)]; FIMX=1.5
M=sys.argv[1] if len(sys.argv)>1 else None
C=[(round(a*30),round(b*30)) for a,b in C]; H=[0,0,4,4,2,0,4,4,2,2]; F=[max(i,a+h) for (a,b),h in zip(C,H) for i in range(a,b)]  # H: segura o 1o quadro limpo do corte
F=F+[9750]*round(FIMX*30)
P='edicao/build/curto'; shutil.rmtree(P,ignore_errors=True); os.makedirs(P)
for k,i in enumerate(F): os.symlink(os.path.abspath(f'edicao/build/igf/{i:05d}.jpg'),f'{P}/{k:05d}.jpg')
T=len(F)/30; N0=[]; k=0
for a,b in C: N0.append(k/30); k+=b-a
print('duracao',round(T,2),[round(x,2) for x in N0])
os.environ.pop('MUS',None); s=open('edicao/ig_som.py').read(); s=s[:s.index('if MUS:\n    import wave')]
s=s.replace('out=g0; duck','out=g0; _d=0; duck').replace('out+=(mus*g1','_m=(mus*g1').replace('if not MUS:\n for k,f','if 0:\n for k,f').replace('for f in() if MUS else','for f in() if 1 else')
exec(s); fx=out
def corta(x):
    y=np.zeros((int(T*SR),2)); f=int(.012*SR)
    for (a,b),t in zip(C,N0):
        z=x[int(a/30*SR):int(b/30*SR)].copy(); e=np.linspace(0,1,f)[:,None]; z[:f]*=e; z[-f:]*=e[::-1]; i=int(t*SR); y[i:i+len(z)]+=z[:len(y)-i]
    return y
vz,ef=corta(voz),corta(fx); t=np.arange(len(vz))/SR; U=lambda q,s:N0[q]+s-C[q][0]/30; ip=lambda p,v:np.interp(t,p,v)[:,None]
from scipy.ndimage import uniform_filter1d as uf
fal=uf((uf(np.abs(vz).max(1),int(.05*SR))>.012).astype(float),int(.35*SR)); du=(1-.5*np.clip(fal,0,1))[:,None]
ini=U(1,A[2]); fim=N0[4]; pal=U(9,B[18]); fq=U(0,w(0,'Foi'))
mz=hk[:len(t)]*ip([0,.3,fq-.05,fq,A[1],A[1]+.6,C[0][1]/30-.3,C[0][1]/30],[.4,1,1,0,0,.9,.9,0])*.5+mus[:len(t)]*ip([0,ini-.3,ini+.8,N0[2]-.05,N0[2],U(2,86),fim-.2,fim+.5],[0,0,.8,.8,.25,.8,.8,0])*.62
i0=int((A[12]-.4)*SR); c_=np.zeros_like(vz); j=int((fim-.3)*SR); c_[j:]=cal[i0:i0+len(t)-j]
mz+=c_*ip([0,fim-.3,fim+.4,pal-2.5,pal-.5],[0,0,1,1,0])*.75
if M:
    import wave as wv
    def poe(n,t0,p,v): f=wv.open(f'{M}/{n}.wav'); x=np.frombuffer(f.readframes(f.getnframes()),'<i2').reshape(-1,2)/32768; i=int(t0*SR); x=x[:len(mz)-i]; mz[i:i+len(x)]+=x*np.interp(np.arange(len(x))/SR+t0,p,v)[:,None]
    v0=U(1,VIN); poe('anos2000',v0,[v0,v0+.1,ini-.35,ini+.1,ini+5,ini+8],[0,1.15,1.15,.2,.14,0])
    l0=pal-4.2; poe('louvor',l0,[l0,l0+2,pal+.05,pal+.8,T-1.8,T-.1],[0,.4,.5,2.3,2.3,0])
fd=mz*du+ef; x=(fd+vz)*ip([0,T-.5,T],[1,1,0]); m=fal>.9; r=lambda z:np.sqrt((z[m]**2).mean()); print('voz acima do fundo',round(20*np.log10(r(vz)/r(fd)),1),'dB')
x=np.tanh(x*1.05); f=wave.open('edicao/build/curto.wav','wb'); f.setnchannels(2); f.setsampwidth(2); f.setframerate(SR); f.writeframes((x/max(1,abs(x).max())*32000).astype('<i2').tobytes())
from PIL import Image
q=[i for a,b in C for i in(a,a+4,b-1)]; s=Image.new('RGB',(len(q)//2*130,464))
for k,i in enumerate(q): s.paste(Image.open(f'edicao/build/igf/{i:05d}.jpg').resize((130,232)),(k%(len(q)//2)*130,k//(len(q)//2)*232))
s.save('edicao/build/curto-cortes.jpg')
