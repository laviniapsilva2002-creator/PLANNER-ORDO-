# Abre espaco para a entrada (nomes, quadro e clique) logo antes da vinheta; usada com exec por trilha_unica.py
import json as js_
# a pagina do computador e a propria vinheta: os 2,6 s da vinheta antiga (NV quadros) saem
NE=0; NV=78; KA=round(V0*30); QE={'papo':'papo','ano':'papo','branco':'mito','imagem':'mito','kolbe':'idolos','inacio':'idolos','conexao':'conexao','maria':'conexao'}.get(os.path.basename(sys.argv[0])[:-7],'arquivo'); PE=f'edicao/build/entrada_{QE}f'
if os.path.isdir(PE) and os.environ.get('ENTRADA','1')=='1':
    NE=len(os.listdir(PE)); E_=NE/30; i0=round(V0*30)*SR//30; ne=int(E_*SR); vazio=np.zeros((ne,2))
    e_=ef[:i0].copy(); V1=V0; i1=i0+NV*SR//30; voz=np.concatenate([voz[:i0],vazio,voz[i1:]]); ef=np.concatenate([ef[:i0],vazio,ef[i1:]]); E_-=NV/30
    V0,TV,SAI,OFFP,T=[v+E_ for v in(V0,TV,SAI,OFFP,T)]; B=B[:-1]+[B[-1]+E_]; n=len(voz); t=np.arange(n)/SR
    z_=np.load(f'edicao/build/entrada_{QE}.npz'); out=voz
    for k in range(3): som(i0/SR+float(z_[f't{k}']),sosfilt(butter(2,80,'hp',fs=SR,output='sos'),resample_poly(z_[f'x{k}'],147,160)),1,.06 if k==1 else -.06)
    out=ef; TE=TV-2.5; V0=TE+.95  # TE: comeco do computador; V0 a TV: musica mais alta
    def clique(t0): [som(t0+k,np.random.default_rng(3).normal(size=int(.012*SR))*np.exp(-np.arange(int(.012*SR))/SR*420),.5) for k in(0,.085)]
    vento(TE-.05,.45); clique(TE+.84); vento(TE+.92,.35); [pop(TE+1.18+k*.09,.5,620+k*130) for k in range(8)]; sino(TE+1.95,.8); vento(TE+2.05,.5); baque(TV,.8)
    fal=uf((uf(np.abs(voz).max(1),int(.05*SR))>.012).astype(float),int(.35*SR)); fala=fal>.9
def quadro(k,F):
    if NE: return f'edicao/build/{F}/{k:05d}.jpg' if k<KA else f'{PE}/{k-KA:05d}.jpg' if k<KA+NE else f'edicao/build/{F}/{k-NE+NV:05d}.jpg'
    return f'edicao/build/vinheta/{round((k-KA)*119/77):03d}.jpg' if KA<=k<KA+NV else f'edicao/build/{F}/{k:05d}.jpg'
