# Episodio "2027 anos desde o que?" (Arquivo Celestial, virada 2027) -> build/data-dados.js
import json,wave,numpy as np
V='edicao/build/vozes12/'; SRV=48000
le=lambda n:(lambda f:np.frombuffer(f.readframes(-1),'<i2')/32768)(wave.open(V+n+'.wav'))
A={'c':le('carlo'),'h':le('chiara')}; PAL={'c':json.load(open(V+'carlo.json')),'h':json.load(open(V+'chiara.json'))}
COR={'h':[(0.2,2.72),(3.3,9.22),(9.72,15.56),(16.16,22.76),(23.38,28.3),(28.9,38.0),(38.5,42.4)],'c':[(0,7.36),(8.1,14.5),(14.98,21.04),(21.48,27.72),(28.3,37.7),(38.32,42.76),(43.24,48.6)]}
VIN=2.6; CHEGA=1.35  # vinheta e chegada no estudio, entre a pergunta e o "Nao"
R=[('h',.15,'2027 anos desde o quê?'),
('c',.3,'O mundo inteiro vai comemorar esse número. Até quem não acredita em Deus. E ele foi contado a partir de Jesus.'),
('c',.3+VIN+CHEGA,'Ano 525. Em Roma, um monge chamado Dionísio calcula as datas da Páscoa.'),
('h',.4,'Muita gente contava os anos a partir do imperador Diocleciano. O mesmo que mandou perseguir os cristãos.'),
('c',.45,'Dionísio não quis guardar a memória de um perseguidor. Preferiu contar os anos a partir de Jesus Cristo.'),
('h',.5,'Só que ele errou a conta. Jesus nasceu alguns anos antes, quando o rei Herodes ainda estava vivo.'),
('c',.45,'O Papa Bento XVI escreveu sobre esse erro num livro. O erro está na conta, não no nascimento.'),
('h',.6,'Mil anos depois, outro problema. O calendário não batia mais com o sol, e a Páscoa estava saindo do lugar.'),
('c',.4,'Em 1582, o Papa Gregório XIII corrigiu. Na Espanha, as pessoas foram dormir no dia 4 de outubro e acordaram no dia 15.'),
('h',.5,'Foi nessa noite que morreu Santa Teresa de Ávila. Por isso a festa dela é no dia 15.'),
('c',.5,'Esse é o calendário do seu celular. Um monge contou, um papa corrigiu.'),
('h',.8,'Então, quando todo mundo gritar feliz 2027, lembra do que esse número diz. A história foi dividida em antes e depois de uma pessoa.'),
('c',.6,'E a sua história? Tem um antes e depois de Jesus? Ou Ele só aparece na data?'),
('h',.8,'O ano já é contado a partir dele. Falta você entregar o seu.')]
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
open('edicao/build/data-dados.js','w').write('const L='+json.dumps(L,ensure_ascii=False)+',D='+str(D)+';')
if __name__=='__main__': print('D',D)
