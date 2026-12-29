# Episodio "Ele morreria no seu lugar?": corta as vozes, monta a conversa e gera os tempos -> build/kolbe-dados.js
import json,wave,numpy as np
V='edicao/build/vozes6/'; SRV=48000
le=lambda n:(lambda f:np.frombuffer(f.readframes(-1),'<i2')/32768)(wave.open(V+n+'.wav'))
A={'c':le('carlo'),'h':le('chiara')}; PAL={'c':json.load(open(V+'carlo.json')),'h':json.load(open(V+'chiara.json'))}
COR={'c':[(0,3.04),(3.52,16.9),(17.5,26.04),(26.46,37.08),(37.48,44.06),(44.5,50.1)],'h':[(0,3.86),(4.74,15.86),(16.76,28.52),(30.68,39.92),(41.44,46.8)]}
VIN=4.0; CHEGA=1.35  # vinheta e chegada no estudio, entre a pergunta e o "Nao"
R=[('c',.15,'Seu ídolo sabe o seu nome? E morreria no seu lugar?'),
('h',.3,'Este homem morreu. No lugar de um desconhecido.'),
('c',.3+VIN+CHEGA,'O nome dele é Maximiliano Kolbe. Polonês, frade franciscano e comunicador. A revista dele tinha centenas de milhares de exemplares, e ele ainda criou uma rádio. Se fosse hoje, eu aposto que ele teria um canal.'),
('h',.5,'Em 1941, os nazistas mandaram Kolbe para Auschwitz. No fim de julho, um prisioneiro fugiu. O castigo: dez homens condenados a morrer de fome.'),
('c',.45,'Um dos dez era pai de família. Kolbe saiu da fila e disse: eu sou padre católico. Quero ir no lugar dele, porque ele tem mulher e filhos.'),
('h',.5,'Trocaram. E da cela se ouviam orações, o terço e cânticos. Duas semanas depois, Kolbe ainda estava vivo. Então foi morto com uma injeção.'),
('c',.8,'E o homem que ele salvou? Viveu mais de 50 anos. Em 1982, ele estava no Vaticano, vendo João Paulo II declarar santo quem morreu por ele.'),
('h',.8,'Agora pense em quem você admira. Você copia a roupa, o jeito de falar, até a opinião. Mas essa pessoa te ensina a amar?'),
('c',.45,'Santo a gente não adora. Adoração é só para Deus. O santo mostra que dá para viver o Evangelho até o fim.'),
('h',.4,'E Kolbe só chegou até ali porque seguia quem deu a vida primeiro: Jesus Cristo.'),
('c',.5,'Talvez ninguém te peça a vida hoje. Mas alguém na sua casa precisa do seu tempo. Começa por aí.')]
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
open('edicao/build/kolbe-dados.js','w').write('const L='+json.dumps(L,ensure_ascii=False)+',D='+str(D)+';')
if __name__=='__main__': print('D',D)
