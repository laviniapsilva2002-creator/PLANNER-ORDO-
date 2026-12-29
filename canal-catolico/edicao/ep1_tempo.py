# Episodio 1: corta as vozes, monta a conversa e gera os tempos (falas, palavras, boca e acoes) -> build/ep1-dados.js
import json,wave,numpy as np
V='edicao/build/vozes/'
def le(p):
    w=wave.open(V+p+'.wav'); return np.frombuffer(w.readframes(w.getnframes()),'<i2').astype(float)/32768
SRV=48000; A={'c':le('carlo'),'h':le('chiara')}; PAL={'c':json.load(open(V+'carlo.json')),'h':json.load(open(V+'chiara.json'))}
# [inicio, fim] de cada fala dentro do audio gravado
COR={'c':[(0,1.68),(2.35,4.33),(4.97,6.54),(7.03,8.81),(9.51,13.24),(13.78,15.8),(16.62,22.31),(22.93,27.22),(27.75,30.75),(31.47,32.73),(33.39,34.7),(35.34,40.28),(40.96,42.8)],
 'h':[(0,2.21),(4.05,5.29),(6.93,8.22),(9.86,11.85),(13.43,15.3),(16.86,18.07),(19.68,23.43),(25.01,33.03),(34.61,37.94),(39.53,41.93)]}
# quem, pausa antes, legenda (| troca a legenda, * destaca)
R=[('h',.4,'Carlo, *sai da internet.*'),('c',.3,'Só mais *cinco minutos.*'),('c',2.35,'Nossa... o Pedro *ganhou o prêmio!*'),('h',.12,'*Que demais!*'),('c',.4,'É... *teve sorte.*'),('h',1.2,'Sorte, *Carlo?*'),('c',.15,'Que foi? *Eu tô feliz* por ele!'),('h',.45,'Então dá parabéns. *Agora.*'),('h',1.9,'Nem o mouse *acreditou.*'),
('c',1.8,'Eu também mandei um jogo *pra essa feira.*|Não passei nem da *primeira fase.*'),('h',.6,'Por que você *não me contou?*'),('c',.75,'Porque aí eu ia ter que dizer *que doeu.*'),
('c',2.1,'*Olha isso.*|O Catecismo diz que inveja é|*"a tristeza que se sente* perante o bem alheio".'),('c',1.0,'Eu achava que era *querer o troféu.*|Mas eu só queria que ele *não tivesse ganhado.*'),('c',.75,'Ele é *meu amigo.*|Por que a alegria dele *me deixa triste?*'),('h',1.0,'Porque você parou de *ver um amigo...*|e começou a ver *um placar.*'),('c',.8,'Tá. *Essa doeu.*'),
('h',.9,'Doeu em mim *também.*|A Bia passou na prova *que eu não passei.*|Eu *curti a foto...*|e fiquei a noite toda *com raiva dela.*'),('c',.9,'E o que *a gente faz* com isso?'),('h',.6,'A pontada a gente *não escolhe.*|O que faz *depois,* sim.'),('c',.6,'E o Catecismo fala de lutar *com benevolência.*|É querer o bem dele *de propósito.*'),('c',1.5,'E se eu mandar *sem sentir nada?*'),('h',1.0,'Então manda *por ele.*|Não *por você.*')]
t=0; k={'c':0,'h':0}; L=[]; clipes=[]
for q,g,txt in R:
    a,b=COR[q][k[q]]; k[q]+=1; t+=g; x=A[q][int(a*SRV):int(b*SRV)].copy(); f=int(.012*SRV); x[:f]*=np.linspace(0,1,f); x[-f*2:]*=np.linspace(1,0,f*2)
    H=SRV//15; r=np.array([np.sqrt((x[i:i+H]**2).mean()) for i in range(0,len(x),H)]); p=np.percentile(r,88); boca=''.join('a' if v>.6*p else 'm' if v>.17*p else 'c' for v in r)
    at=r[r>.2*p]; ganho=.13/np.sqrt((at**2).mean()); clipes.append((t,q,x*ganho))
    # palavras: tempo do reconhecimento, distribuido pelas letras do roteiro
    W=[w for w in PAL[q] if w[0]>=a-.15 and w[1]<=b+.35 and w[0]<b]; n=[len(w[2].strip()) for w in W]; tot=sum(n); xs=[];ys=[];c=0
    for w,m in zip(W,n): xs+=[c/tot,(c+m)/tot-1e-6]; ys+=[w[0]-a,w[1]-a]; c+=m
    pal=[w for w in txt.replace('*','').replace('|',' ').split()]; T=sum(map(len,pal)); c=0; pt=[]
    for w in pal: pt.append(round(t+max(0,float(np.interp(c/T,xs,ys))),3)); c+=len(w)
    L.append(dict(q=q,a=round(t,3),b=round(t+b-a,3),w=pt,m=boca,s=txt)); t+=b-a
S=[l['a'] for l in L]; F=[l['b'] for l in L]
E=dict(clk=F[1]+.6,brow=F[1]+.95,arr=F[1]+1.45,solta=F[1]+2.1,sel=F[4]+.25,bate=F[4]+.8,dlg=S[7]+.3,treme=F[7]+.55,foge=F[7]+1.3,fecha=F[8]+.75,pasta=F[11]+.25,clk2=F[11]+1.05,cat=F[11]+1.35,grifo=L[12]['w'][8],catfim=F[12]+.7,volta=S[14],msg=F[18]+.15,dig=L[20]['w'][8],pousa=F[20]+.5,fim=F[22]+1.7)
E['D']=round(E['fim']+4.6,2)
open('edicao/build/ep1-dados.js','w').write('const L='+json.dumps(L,ensure_ascii=False)+',E='+json.dumps({k:round(float(v),3) for k,v in E.items()})+';')
if __name__=='__main__':
    print(json.dumps(E,default=float)); [print(f"{l['a']:6.2f} {l['b']:6.2f} {l['q']} {l['s'][:50]:50} {l['m'][:40]}") for l in L]
