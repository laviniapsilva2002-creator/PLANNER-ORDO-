# Episodio "Ano novo nao perdoa pecado": corta as vozes, monta a conversa e gera os tempos -> build/ano-dados.js
import json,wave,numpy as np
V='edicao/build/vozes10/'; SRV=48000
le=lambda n:(lambda f:np.frombuffer(f.readframes(-1),'<i2')/32768)(wave.open(V+n+'.wav'))
A={'c':le('carlo'),'h':le('chiara')}; PAL={'c':json.load(open(V+'carlo.json')),'h':json.load(open(V+'chiara.json'))}
COR={'c':[(0,3.6),(4.24,10.4),(11.15,15.36),(15.9,24.05),(24.55,30.45),(31.08,38.0),(38.72,42.45),(43.12,48.9)],'h':[(0,8.2),(8.62,11.72),(12.1,21.72),(22.1,29.35),(29.72,37.05),(37.44,42.72),(43.08,46.77)]}
VIN=2.6; CHEGA=1.35  # vinheta e chegada no estudio, entre a pergunta e o "Nao"
R=[('c',.15,'Dia 1º de janeiro você vai acordar a mesma pessoa.'),
('h',.3,'Com o mesmo celular, a mesma preguiça e o mesmo pecado. A não ser que faça uma coisa que quase ninguém coloca na lista.'),
('c',.3+VIN+CHEGA,'Todo mundo faz meta para o corpo, para o dinheiro e para a viagem. E a alma? Ficou fora da lista.'),
('h',.45,'A gente quer virar o ano, mas não quer virar a vida.'),
('c',.5,'Só que calendário não perdoa pecado. Quem perdoa é Deus.'),
('h',.5,'E Jesus deixou um lugar para isso. Ele disse aos apóstolos: a quem perdoardes os pecados, serão perdoados. É a confissão.'),
('c',.5,'Ah, mas eu me confesso direto com Deus. Pedir perdão a Deus todo dia é certo. Mas foi Jesus quem deu esse poder aos apóstolos.'),
('h',.55,'Vergonha todo mundo tem. Mas o padre não está ali para se assustar com você. Está ali para te devolver a Deus.'),
('c',.6,'Então faz três coisas. Primeira: para 10 minutos e olha o seu ano com sinceridade.'),
('h',.4,'Segunda: procura um padre e se confessa. Se não der antes da virada, vai na primeira semana de janeiro.'),
('c',.4,'Terceira: escolhe uma coisa pequena para fazer todo dia. 10 minutos de oração, sem o celular na mão.'),
('h',.4,'Pequena mesmo. Não adianta prometer tudo em janeiro e largar tudo em fevereiro.'),
('c',.8,'Ano novo é uma data. Vida nova é uma decisão.'),
('h',.5,'E vida nova tem nome: Jesus Cristo.'),
('c',.7,'Qual pecado você não quer levar para 2027? Não comenta aqui. Conta no confessionário.')]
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
open('edicao/build/ano-dados.js','w').write('const L='+json.dumps(L,ensure_ascii=False)+',D='+str(D)+';')
if __name__=='__main__': print('D',D)
