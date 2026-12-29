# Episodio "O plano dele deu errado" (Idolos do Ceu, Santo Inacio de Loyola): corta as vozes e gera os tempos -> build/inacio-dados.js
import json,wave,numpy as np
V='edicao/build/vozes14/'; SRV=48000
le=lambda n:(lambda f:np.frombuffer(f.readframes(-1),'<i2')/32768)(wave.open(V+n+'.wav'))
A={'c':le('carlo'),'h':le('chiara')}; PAL={'c':json.load(open(V+'carlo.json')),'h':json.load(open(V+'chiara.json'))}
COR={'c':[(0.1,6.32),(7.05,12.62),(13.03,23.52),(24.15,27.9),(28.42,38.12),(38.87,48.3),(48.9,55.12)],'h':[(0.05,4.82),(5.7,11.5),(12.28,19.52),(20.28,25.6),(26.15,30.8),(31.42,34.8),(35.55,40.7),(41.28,45.2)]}
VIN=2.6; CHEGA=1.35  # vinheta e chegada no estudio, entre a pergunta e o "Nao"
R=[('c',.12,'Uma bala de canhão acabou com os planos dele. E foi ali que a vida dele começou.'),
('h',.35,'Se 2026 não saiu como você queria, essa história é para você.'),
('h',.3+VIN+CHEGA,'O nome dele é Inácio de Loyola. Ele sonhava com fama e com impressionar gente importante.'),
('c',.45,'Em 1521, na Espanha, uma bala de canhão quebrou a perna dele.'),
('h',.5,'De cama, ele pediu livros de aventura de cavaleiros. Não tinha. Deram para ele a vida de Cristo e a vida dos santos.'),
('c',.5,'E ele reparou numa coisa. Quando sonhava com fama, ficava animado na hora e vazio depois. Quando pensava em seguir Jesus, a alegria ficava.'),
('h',.55,'Só que mudar de vida não foi mágica. Para estudar, ele precisava de latim, e não sabia.'),
('c',.4,'Com 33 anos, foi para a sala de aula com crianças.'),
('h',.45,'Imagina a vergonha. O soldado no meio da criançada, começando do zero.'),
('c',.55,'Esse homem fundou a Companhia de Jesus, os jesuítas. Em 1549, eles já estavam no Brasil anunciando o Evangelho.'),
('h',.5,'Parecia o fim da história. Deus estava começando outra.'),
('c',.9,'Olha para o seu 2026. Aquela porta que fechou, aquele plano que deu errado. Já perguntou para Deus o que Ele quer fazer com isso?'),
('h',.7,'Talvez 2027 não precise de um plano maior. Precise de Deus no comando.'),
('c',.55,'Faz o que Inácio fez. Repara no que te deixa vazio e no que te aproxima de Deus.'),
('h',.5,'Dá para recomeçar. Ele voltou para a escola aos 33.')]
t=0; k={'c':0,'h':0}; L=[]; clipes=[]
import re,difflib,unicodedata
nz=lambda w: re.sub(r'[^a-z0-9]','',unicodedata.normalize('NFD',w.lower()))
for q,g,txt in R:
    a,b=COR[q][k[q]]; k[q]+=1; t+=g; x=A[q][int(a*SRV):int(b*SRV)].copy(); f=int(.012*SRV); x[:f]*=np.linspace(0,1,f); x[-f*2:]*=np.linspace(1,0,f*2)
    H=SRV//15; r=np.array([np.sqrt((x[i:i+H]**2).mean()) for i in range(0,len(x),H)]); p=np.percentile(r,88); boca=''.join('a' if v>.62*p else 'm' if v>.2*p else 'c' for v in r)
    at=r[r>.2*p]; clipes.append((t,q,x*.13/np.sqrt((at**2).mean())))
    W=[w[1:]+w[:1] for w in PAL[q] if a-.35<=w[1]<b-.05 and w[2]>a+.05]; pal=txt.split(); m=difflib.SequenceMatcher(None,[nz(w) for w in pal],[nz(w[2]) for w in W],autojunk=False)
    T=[None]*len(pal)
    for i,j,n in m.get_matching_blocks():
        for d in range(n): T[i+d]=max(0,W[j+d][0]-a)
    ok=sum(v is not None for v in T); xs=[i for i,v in enumerate(T) if v is not None]; T=np.maximum.accumulate(np.interp(range(len(T)),xs,[T[i] for i in xs]))
    L.append(dict(q=q,a=round(t,3),b=round(t+b-a,3),w=[round(t+float(v),2) for v in T],m=boca,s=txt)); t+=b-a
    if __name__=='__main__': print(f"{len(L)-1:2} {q} {t-b+a:7.2f} {t:7.2f} {ok}/{len(pal)}",' '.join(f'{i}:{w}@{T[i]+t-b+a:.1f}' for i,w in enumerate(pal) if i%3==0 or w[-1] in '.:?'))
D=round(t+1.1,2)
open('edicao/build/inacio-dados.js','w').write('const L='+json.dumps(L,ensure_ascii=False)+',D='+str(D)+';')
if __name__=='__main__': print('D',D)
