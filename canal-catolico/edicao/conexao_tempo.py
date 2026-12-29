# Episodio "Conexao com a Palavra, 30/12": corta as vozes, monta a conversa e gera os tempos -> build/conexao-dados.js
import json,wave,numpy as np
V='edicao/build/vozes9/'; SRV=48000
le=lambda n:(lambda f:np.frombuffer(f.readframes(-1),'<i2')/32768)(wave.open(V+n+'.wav'))
A={'c':le('carlo'),'h':le('chiara')}; PAL={'c':json.load(open(V+'carlo.json')),'h':json.load(open(V+'chiara.json'))}
COR={'c':[(.04,12.88),(13.18,23.58),(23.84,32.12),(32.5,39.19)],'h':[(.15,7.62),(8.33,18.66),(19.36,27.14),(27.94,33.87),(34.69,42.96)]}
VIN=2.6; CHEGA=1.35  # vinheta e chegada no estudio, entre a pergunta e o "Nao"
R=[('h',.15,'Ela ficou viúva cedo e passou a vida no Templo. Aos 84 anos, viu Deus chegar no colo de uma mãe.'),
('c',.3+VIN+CHEGA,'A mulher dessa história se chama Ana. Está em Lucas, capítulo 2. Ela servia a Deus dia e noite, com jejuns e orações. E chegou bem na hora em que Maria e José estavam ali com Jesus.'),
('h',.45,'Quem olhava via só um bebê no meio do movimento. Dava para passar direto. Ana parou, louvou a Deus e falou do menino para todos os que esperavam.'),
('c',.5,'A gente espera muito mal. Quando Deus parece demorar, a gente acha que Ele esqueceu. Ana não recebeu o marido de volta. Recebeu mais: ela viu o Salvador.'),
('h',.55,'O ano está acabando, e tem coisa que não veio. Fecha os olhos. Diz para Deus o nome do que você ainda está esperando.'),
('c',4.2,'Senhor, não deixa a demora endurecer o meu coração. Me dá os olhos de Ana, que te reconheceu tão pequeno. Amém.'),
('h',.8,'Agora fica em silêncio com esta frase: a graça de Deus estava com ele.'),
('c',6.0,'Hoje, manda mensagem para alguém que está cansado de esperar. Pergunta como a pessoa está. E reza por ela.'),
('h',.5,'O ano pode terminar sem a resposta que você queria. Só não deixa ele terminar sem Jesus. Amanhã a gente te espera aqui.')]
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
open('edicao/build/conexao-dados.js','w').write('const L='+json.dumps(L,ensure_ascii=False)+',D='+str(D)+';')
if __name__=='__main__': print('D',D)
