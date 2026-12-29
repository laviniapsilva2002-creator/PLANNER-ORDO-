# Episodio "Onde estava a Igreja antes de 1517?": corta as vozes, monta a conversa e gera os tempos -> build/1517-dados.js
import json,wave,numpy as np
V='edicao/build/vozes4/'; SRV=48000
le=lambda n:(lambda f:np.frombuffer(f.readframes(-1),'<i2')/32768)(wave.open(V+n+'.wav'))
A={'c':le('carlo'),'h':le('chiara')}; PAL={'c':json.load(open(V+'carlo.json')),'h':json.load(open(V+'chiara.json'))}
COR={'c':[(.3,8.5),(9.1,17.12),(17.86,31.58),(32.2,45.64),(46.18,51.96)],'h':[(0,8.14),(8.49,23.62),(24.04,35.38),(35.82,50.5)]}
VIN=4.0; CHEGA=1.35  # vinheta e chegada no estudio, entre a pergunta e o "Nao"
R=[('c',.15,'Se a Igreja Católica não é a Igreja de Cristo, me responde uma coisa: onde estava a Igreja de Cristo antes de 1517?'),
('h',.3,'Foi nesse ano que Martinho Lutero, um monge católico, começou a Reforma Protestante. A Igreja já tinha quase 1500 anos.'),
('c',.2,'Então Jesus morreu, ressuscitou, subiu ao céu e deixou todo mundo 15 séculos sem Igreja, esperando o Lutero nascer?'),
('h',.25+VIN+CHEGA,'Não. Jesus prometeu o contrário. Ele disse a Pedro: sobre esta pedra edificarei a minha Igreja, e as portas do inferno não prevalecerão contra ela. A minha Igreja. Uma só. E Jesus não quebra promessa.'),
('c',.35,'E essa Igreja deixou prova escrita. Por volta do ano 107, Santo Inácio de Antioquia, a caminho do martírio, já escrevia o nome dela: Igreja Católica. 1400 anos antes de Lutero.'),
('h',.3,'No século II, Santo Ireneu listou os bispos de Roma, um por um, desde os apóstolos. Essa sucessão continua. Hoje, o sucessor de Pedro é o Papa Leão XIV.'),
('c',.3,'E a Bíblia? Foi essa mesma Igreja que reconheceu os 27 livros do Novo Testamento, mais de mil anos antes da Reforma. Quem usa o Novo Testamento contra a Igreja Católica está usando o livro que ela guardou.'),
('c',.7,'Se você é católico, para de pedir desculpa pela sua fé. Estuda, vive e defende.'),
('h',.35,'E, se você é de outra igreja, a gente te respeita. E é por respeito que a gente fala a verdade. A Igreja que Jesus fundou tem dois mil anos, tem nome e está de portas abertas. É a Igreja Católica. Vem pra casa.')]
t=0; k={'c':0,'h':0}; L=[]; clipes=[]
import re,difflib,unicodedata
nz=lambda w: re.sub(r'[^a-z0-9]','',unicodedata.normalize('NFD',w.lower()))
for q,g,txt in R:
    a,b=COR[q][k[q]]; k[q]+=1; t+=g; x=A[q][int(a*SRV):int(b*SRV)].copy(); f=int(.012*SRV); x[:f]*=np.linspace(0,1,f); x[-f*2:]*=np.linspace(1,0,f*2)
    H=SRV//15; r=np.array([np.sqrt((x[i:i+H]**2).mean()) for i in range(0,len(x),H)]); p=np.percentile(r,88); boca=''.join('a' if v>.62*p else 'm' if v>.2*p else 'c' for v in r)
    at=r[r>.2*p]; clipes.append((t,q,x*.13/np.sqrt((at**2).mean())))
    W=[w if w[2] not in('14.','14') else (w[0],w[1],'XIV') for w in PAL[q] if a-.2<=w[0]<b-.05 and w[1]>a+.05]; pal=txt.split(); m=difflib.SequenceMatcher(None,[nz(w) for w in pal],[nz(w[2]) for w in W],autojunk=False)
    T=[None]*len(pal)
    for i,j,n in m.get_matching_blocks():
        for d in range(n): T[i+d]=max(0,W[j+d][0]-a)
    ok=sum(v is not None for v in T); xs=[i for i,v in enumerate(T) if v is not None]; T=np.maximum.accumulate(np.interp(range(len(T)),xs,[T[i] for i in xs]))
    L.append(dict(q=q,a=round(t,3),b=round(t+b-a,3),w=[round(t+float(v),2) for v in T],m=boca,s=txt)); t+=b-a
    if __name__=='__main__': print(f"{len(L)-1:2} {q} {t-b+a:7.2f} {t:7.2f} {ok}/{len(pal)}",' '.join(f'{i}:{w}@{T[i]+t-b+a:.1f}' for i,w in enumerate(pal) if i%3==0 or w[-1] in '.:?'))
D=round(t+1.1,2)
open('edicao/build/1517-dados.js','w').write('const L='+json.dumps(L,ensure_ascii=False)+',D='+str(D)+';')
if __name__=='__main__': print('D',D)
