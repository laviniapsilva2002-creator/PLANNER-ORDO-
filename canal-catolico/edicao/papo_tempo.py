# Episodio "Tenho fe, mas nao vou a missa": corta as vozes, monta a conversa e gera os tempos -> build/papo-dados.js
import json,wave,numpy as np
V='edicao/build/vozes8/'; SRV=48000
le=lambda n:(lambda f:np.frombuffer(f.readframes(-1),'<i2')/32768)(wave.open(V+n+'.wav'))
A={'c':le('carlo'),'h':le('chiara')}; PAL={'c':json.load(open(V+'carlo.json')),'h':json.load(open(V+'chiara.json'))}
COR={'c':[(0,4.56),(5.02,10.56),(10.95,13.72),(14.17,24.68),(25.13,29.08),(29.68,35.38),(35.8,39.64)],'h':[(0,4.62),(4.86,15.8),(16.08,28.7),(29.0,39.74),(39.96,51.6),(51.76,58.4)]}
VIN=2.6; CHEGA=1.35  # vinheta e chegada no estudio, entre a pergunta e o "Nao"
R=[('c',.15,'Eu tenho fé, mas não preciso ir à missa. Quem nunca ouviu isso?'),
('h',.25,'49 pessoas morreram porque não aceitaram viver sem ela.'),
('c',.3+VIN+CHEGA,'Papo reto. Muita gente fala: Deus está em todo lugar, eu rezo no meu quarto.'),
('h',.4,'E tem que rezar mesmo. Jesus mandou rezar no quarto. Mas, na Última Ceia, Ele também mandou: fazei isto em memória de mim. Isso ninguém faz sozinho.'),
('c',.45,'Aí vem outra: mas a missa não me diz nada.'),
('h',.4,'Missa não é show para dar nota. É o sacrifício de Cristo. Na Eucaristia, Ele está ali de verdade. O problema não é falta de emoção. É esquecer diante de quem você está.'),
('c',.6,'Os cristãos de Abitene não esqueceram. No ano 304, celebrar a missa dava pena de morte. Eles foram presos num domingo, reunidos dentro de uma casa.'),
('h',.45,'Perguntaram por que desobedeceram ao imperador. Um deles, Emérito, respondeu: sem o domingo, não podemos viver. Os 49 foram mortos.'),
('c',.7,'Eles arriscaram a vida para ir. E tem gente que falta porque choveu.'),
('h',.45,'Por isso a Igreja é clara: faltar à missa de domingo de propósito, sem motivo sério, é pecado grave. Doença e cuidar de um bebê são motivos sérios. Preguiça não é.'),
('c',.9,'Ninguém fala: eu amo minha mãe, só não preciso ver ela nunca. Quem ama quer estar perto.'),
('h',.45,'Se você está longe faz tempo, não fica com vergonha. Volta. Procura um padre, se confessa e recomeça.'),
('c',.5,'Domingo, Ele vai estar lá te esperando. E você, vai estar onde?')]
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
open('edicao/build/papo-dados.js','w').write('const L='+json.dumps(L,ensure_ascii=False)+',D='+str(D)+';')
if __name__=='__main__': print('D',D)
