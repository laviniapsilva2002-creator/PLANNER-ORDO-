# Episodio "Constantino fundou a Igreja Catolica?": corta as vozes, monta a conversa e gera os tempos -> build/constantino-dados.js
import json,wave,numpy as np
V='edicao/build/vozes5/'; SRV=48000
le=lambda n:(lambda f:np.frombuffer(f.readframes(-1),'<i2')/32768)(wave.open(V+n+'.wav'))
A={'c':le('carlo'),'h':le('chiara')}; PAL={'c':json.load(open(V+'carlo.json')),'h':json.load(open(V+'chiara.json'))}
COR={'h':[(.33,13.4),(14.02,23.95),(24.64,40.68),(41.5,51.97),(52.56,60.6)],'c':[(0,5.06),(5.68,17.1),(17.84,28.07),(28.73,35.49),(36.13,42.62)]}
VIN=2.6; CHEGA=1.35  # vinheta e chegada no estudio, entre a pergunta e o "Nao"
R=[('h',.15,'"Constantino fundou a Igreja Católica." Essa frase tem um problema: quando o Constantino deu liberdade aos cristãos, a Igreja já tinha Papa. E não era o primeiro. Era o trigésimo segundo.'),
('c',.25,'Então me explica: como alguém funda uma coisa que já estava lá fazia quase 300 anos?'),
('h',.25+VIN+CHEGA,'No ano 303, o imperador Diocleciano mandou destruir igrejas e queimar as Escrituras. Ninguém manda destruir uma Igreja que ainda não existe.'),
('c',.3,'Dez anos depois, em 313, veio o Edito de Milão. E o que Constantino fez? Deu liberdade aos cristãos. Ele não fundou a Igreja. Ele deixou a Igreja respirar.'),
('h',.35,'"Ah, mas foi ele que inventou a missa." Também não. Por volta do ano 155, São Justino já descrevia a missa de domingo: leituras, homilia, preces, pão, vinho e comunhão. Constantino nem tinha nascido.'),
('c',.3,'"Então foi ele que fez do cristianismo a religião oficial." Errado. Foi Teodósio, no ano 380. Constantino já tinha morrido fazia mais de 40 anos.'),
('h',.3,'E o Concílio de Niceia? Constantino convocou, sim. Mas quem ensinou a fé ali foram os bispos. E, se já existiam bispos para chamar, a Igreja já existia.'),
('c',.7,'Constantino não criou a Igreja. Ele encontrou a Igreja. Viva, depois de perseguições e mártires.'),
('h',.35,'E mártir nenhum deu a vida por invenção de imperador. Eles morreram por Jesus Cristo, na Igreja que Ele fundou.'),
('c',.35,'Da próxima vez que alguém disser que foi Constantino, responde com uma pergunta: então quem eram os Papas antes dele?')]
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
open('edicao/build/constantino-dados.js','w').write('const L='+json.dumps(L,ensure_ascii=False)+',D='+str(D)+';')
if __name__=='__main__': print('D',D)
