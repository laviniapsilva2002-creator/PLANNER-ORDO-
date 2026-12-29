# Abre espaco para a entrada (nomes, quadro e clique) logo antes da vinheta; usada com exec por trilha_unica.py
import json as js_
NE=0; PE='edicao/build/entradaf'
if os.path.isdir(PE) and os.environ.get('ENTRADA','1')=='1':
    NE=len(os.listdir(PE)); E_=NE/30; i0=round(V0*30)*SR//30; ne=int(E_*SR); vazio=np.zeros((ne,2))
    e_=ef[:i0].copy(); V1=V0; voz=np.concatenate([voz[:i0],vazio,voz[i0:]]); ef=np.concatenate([ef[:i0],vazio,ef[i0:]])
    V0,TV,SAI,OFFP,T=[v+E_ for v in(V0,TV,SAI,OFFP,T)]; B=B[:-1]+[B[-1]+E_]; n=len(voz); t=np.arange(n)/SR
    if os.path.exists('edicao/build/entrada.npy'): v_=np.load('edicao/build/entrada.npy')[:ne]; voz[i0:i0+len(v_)]+=v_
    out=ef; TE=V0-2.0  # TE: comeco do computador
    def clique(t0): [som(t0+k,np.random.default_rng(3).normal(size=int(.012*SR))*np.exp(-np.arange(int(.012*SR))/SR*420),.5) for k in(0,.085)]
    vento(TE-.05,.45); clique(TE+.84); vento(TE+.92,.35); [pop(TE+1.18+k*.09,.5,620+k*130) for k in range(4)]; vento(TE+1.55,.5)
    fal=uf((uf(np.abs(voz).max(1),int(.05*SR))>.012).astype(float),int(.35*SR)); fala=fal>.9
