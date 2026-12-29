# Episodio "Catolico adora imagem?": corta as vozes, monta a conversa e gera os tempos -> build/imagem-dados.js
import json,wave,numpy as np
V='edicao/build/vozes7/'; SRV=48000
le=lambda n:(lambda f:np.frombuffer(f.readframes(-1),'<i2')/32768)(wave.open(V+n+'.wav'))
A={'c':le('carlo'),'h':le('chiara')}; PAL={'c':json.load(open(V+'carlo.json')),'h':json.load(open(V+'chiara.json'))}
COR={'c':[(0.26,2.84),(3.28,12.22),(12.88,24.36),(25.04,37.32),(38.05,43.94),(44.56,48.1)],'h':[(0,7.34),(7.84,17.45),(18.0,27.8),(28.3,37.95),(38.26,47.65),(48.27,54.98)]}
VIN=4.0; CHEGA=1.35  # vinheta e chegada no estudio, entre a pergunta e o "Nao"
R=[('h',.15,'Católico adora imagem. Mito ou verdade? Se você só leu Êxodo 20, leu metade da história.'),
('c',.2,'E a outra metade está na mesma Bíblia.'),
('h',.3+VIN+CHEGA,'A acusação é esta: em Êxodo 20, Deus proíbe fazer imagens para se prostrar diante delas e adorar. Está escrito, e a Igreja obedece.'),
('c',.4,'Agora vira a página. Êxodo 25. O mesmo Deus manda Moisés fazer dois querubins de ouro para a Arca da Aliança.'),
('h',.4,'E no deserto, Deus manda fazer uma serpente de bronze. Quem olhava para ela ficava curado. Se toda imagem fosse pecado, Deus teria mandado pecar.'),
('c',.4,'Só que, séculos depois, o povo começou a queimar incenso para a serpente. E o rei Ezequias quebrou. O problema nunca foi a imagem. Foi dar a ela o lugar de Deus.'),
('h',.4,'Em 787, no Segundo Concílio de Niceia, a Igreja deixou definido: imagem a gente venera. A adoração é só para Deus.'),
('c',.4,'Quando você beija a foto de alguém que ama, o carinho não é para o papel. É para a pessoa. Com a imagem é igual: a honra vai para quem ela representa. Católico adora imagem? Mito.'),
('h',1.0,'Agora uma pergunta para você. Ídolo não precisa ser de gesso. Pode caber no bolso, ter senha e ser a primeira coisa que você olha quando acorda.'),
('c',.4,'Ídolo é tudo o que ocupa o lugar de Deus. Às vezes, é até a opinião dos outros.'),
('h',.4,'A imagem de um santo aponta para Jesus. E aquilo que você não larga, te aproxima dele ou te afasta?'),
('c',.45,'Amanhã, antes de pegar o celular, fala com Deus primeiro.')]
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
open('edicao/build/imagem-dados.js','w').write('const L='+json.dumps(L,ensure_ascii=False)+',D='+str(D)+';')
if __name__=='__main__': print('D',D)
