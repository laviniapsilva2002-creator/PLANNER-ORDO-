# Conexao com a Palavra, 1 de janeiro: Lucas 2, 16-21 (Maria guardava no coracao) -> build/maria-dados.js
import json,wave,numpy as np
V='edicao/build/vozes13/'; SRV=48000
le=lambda n:(lambda f:np.frombuffer(f.readframes(-1),'<i2')/32768)(wave.open(V+n+'.wav'))
A={'c':le('carlo'),'h':le('chiara')}; PAL={'c':json.load(open(V+'carlo.json')),'h':json.load(open(V+'chiara.json'))}
COR={'c':[(0.1,4.3),(4.55,11.6),(12.0,21.95),(22.12,33.12),(33.44,40.93)],'h':[(0.12,12.98),(13.72,17.98),(18.88,25.72),(26.62,32.5),(33.72,42.0)]}
VIN=2.6; CHEGA=1.35  # vinheta e chegada no estudio, entre a pergunta e o "Nao"
R=[('c',.15,'No meio da maior notícia do mundo, ela ficou em silêncio.'),
('h',.3+VIN+CHEGA,'Está em Lucas, capítulo 2. Os pastores chegam correndo e encontram Maria, José e o menino deitado na manjedoura. Contam tudo o que ouviram sobre ele, e todos ficam admirados.'),
('c',.45,'Mas Lucas repara em Maria. Ele diz que ela guardava todas essas coisas e meditava sobre elas no coração.'),
('h',.5,'Maria não sabia tudo o que vinha pela frente. Ela guardou com Deus.'),
('c',.55,'A gente entra no ano querendo saber o final. Vai dar certo? Vou passar? Essa pessoa vai ficar? Maria entrou no desconhecido com Jesus no colo.'),
('h',.6,'Fecha os olhos. Pensa numa coisa de 2026 que você não entendeu. Agora entrega para Deus.'),
('c',4.2,'Senhor, eu não sei o que 2027 vai trazer. Mas eu quero passar por ele contigo. Maria, Mãe de Deus, me ensina a guardar e a confiar. Amém.'),
('h',.8,'Fica em silêncio com esta frase: Maria guardava todas essas coisas no coração.'),
('c',6.0,'O Evangelho termina com um nome. Deram ao menino o nome de Jesus. Que essa seja a primeira palavra do seu ano.'),
('h',3.6,'Hoje é dia de missa. Vai, e leva alguém com você. Feliz 2027. Amanhã a gente te espera aqui.')]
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
open('edicao/build/maria-dados.js','w').write('const L='+json.dumps(L,ensure_ascii=False)+',D='+str(D)+';')
if __name__=='__main__': print('D',D)
