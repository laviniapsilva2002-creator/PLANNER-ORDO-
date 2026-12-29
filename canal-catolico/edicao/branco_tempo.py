# Episodio "Roupa branca traz paz?" (Mito ou Verdade, virada 2027) -> build/branco-dados.js
import json,wave,numpy as np
V='edicao/build/vozes11/'; SRV=48000
le=lambda n:(lambda f:np.frombuffer(f.readframes(-1),'<i2')/32768)(wave.open(V+n+'.wav'))
A={'c':le('carlo'),'h':le('chiara')}; PAL={'c':json.load(open(V+'carlo.json')),'h':json.load(open(V+'chiara.json'))}
COR={'h':[(0.1,4.42),(6.35,15.97),(17.95,22.05),(23.92,30.92),(32.72,35.76),(37.52,44.1),(45.96,57.55),(59.45,63.8)],'c':[(0,5.78),(5.86,9.48),(9.5,17.8),(17.87,19.68),(19.72,25.5),(25.6,29.2),(29.24,35.3)]}
VIN=2.6; CHEGA=1.35  # vinheta e chegada no estudio, entre a pergunta e o "Nao"
R=[('h',.15,'Roupa branca na virada traz paz. Mito ou verdade?'),
('c',.3,'Antes de responder, olha a cena: a roupa já está separada, e a missa ninguém lembrou.'),
('h',.3+VIN+CHEGA,'O costume do branco no Réveillon do Brasil tem raiz na Umbanda e no Candomblé. Era roupa de culto. Depois virou moda, e muita gente nem sabe de onde veio.'),
('c',.45,'A gente respeita quem tem essa fé. Só que a nossa é outra.'),
('h',.4,'E a cor não é o problema. Branco também é a cor da roupa do batismo.'),
('c',.45,'O problema é achar que a roupa faz alguma coisa por você. Amarelo para dinheiro, vermelho para amor, sete ondas para dar sorte.'),
('h',.45,'A Igreja chama isso de superstição. E o Catecismo manda rejeitar também horóscopo e previsão do futuro.'),
('c',.45,'Ah, mas é só brincadeira.'),
('h',.4,'Se é só brincadeira, por que dá medo de não fazer?'),
('c',.7,'Quem pula onda para ter sorte coloca a confiança no mar. A gente confia em quem fez o mar.'),
('h',.6,'Paz não vem do tecido. Jesus disse: deixo-vos a paz, a minha paz vos dou.'),
('c',.6,'Então, roupa branca na virada traz paz? Mito.'),
('h',1.1,'Quer começar 2027 do jeito certo? Dia primeiro é o dia de Santa Maria, Mãe de Deus. É dia de missa. E a missa da noite do dia 31 já vale.'),
('c',.5,'É também o Dia Mundial da Paz. Você procurando paz na roupa, e ela te esperando no altar.'),
('h',.6,'Vai de branco, vai de azul, vai de amarelo. Mas vai.')]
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
open('edicao/build/branco-dados.js','w').write('const L='+json.dumps(L,ensure_ascii=False)+',D='+str(D)+';')
if __name__=='__main__': print('D',D)
