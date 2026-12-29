# Episodio "A minha Igreja": corta as vozes, monta a conversa e gera os tempos -> build/ig-dados.js
import json,numpy as np
V='edicao/build/vozes3/'; SRV=48000
A={'c':np.load(V+'carlo.npy').astype(float),'h':np.load(V+'chiara.npy').astype(float)}; PAL={'c':json.load(open(V+'carlo.json')),'h':json.load(open(V+'chiara.json'))}
COR={'c':[(0.0, 9.34), (9.51, 25.73), (25.86, 46.17), (46.39, 61.78), (62.11, 83.03), (83.32, 107.16), (107.31, 133.84), (134.17, 145.52), (145.91, 151.66)],
 'h':[(0.34,12.5),(12.97,28.22),(28.6,36.27),(36.95,55.1),(55.62,75.46),(76.08,98.8),(99.62,110.02),(110.68,132.75),(133.46,148.45),(149.3,160.92)]}
R=[('c',.5,'Jesus disse "a minha Igreja". No singular. Hoje existem milhares de igrejas com o nome dele na porta. Foi Ele quem fundou todas?'),
('h',.35,'A Igreja Católica dá uma resposta que incomoda muita gente: a única Igreja de Cristo permanece nela. Ou isso é uma arrogância enorme, ou precisa ter um motivo muito sério.'),
('c',5.2,'Então vamos investigar. Se Jesus fundou mesmo uma Igreja, ela deixou rastro. A primeira pista está em Mateus 16. Jesus diz a Simão: tu és Pedro, e sobre esta pedra edificarei a minha Igreja. Depois promete a ele as chaves do Reino.'),
('h',.3,'Só que tem um problema. No texto grego, o nome é Petros e a pedra é petra. Muitos protestantes entendem que são duas coisas diferentes: Pedro seria a pessoa, e a pedra seria a fé que ele confessou, ou o próprio Cristo.'),
('c',.35,'É uma objeção honesta. Mas o Evangelho de João guarda o nome que Jesus deu a Simão em aramaico: Cefas, que quer dizer pedra. Em aramaico, o nome e a pedra são a mesma palavra. E a Igreja não separa as duas coisas. O Catecismo fala da fé de Pedro e fala da pessoa dele. A fé é a rocha, e as chaves vão para as mãos de alguém.'),
('h',.4,'Certo, Jesus escolheu Pedro. Mas Pedro morreu. Quem garante que a missão continuou, e não virou outra coisa pelo caminho?'),
('c',.5,'Vamos para o fim do primeiro século, pouco depois do ano 96. A igreja de Corinto, na Grécia, está em crise: um grupo derrubou os líderes da comunidade. E quem escreve para restaurar a paz é a Igreja de Roma, por meio de Clemente, terceiro sucessor de Pedro.'),
('h',.3,'Pouco tempo depois, Inácio, bispo de Antioquia, é levado para morrer em Roma. No caminho, ele escreve cartas. E é o primeiro autor cristão que conhecemos a chamar a Igreja de católica. Não era o nome de um grupo entre outros. Queria dizer universal, inteira.'),
('c',.3,'E tem Ireneu, bispo de Lião, no século dois. Ele aprendeu com Policarpo. Policarpo foi discípulo do apóstolo João. E João caminhou com Jesus. Entre Jesus e Ireneu existem só duas pessoas. E, para reconhecer o ensino verdadeiro, Ireneu apontava para os bispos que vinham dos apóstolos e, de modo especial, para a Igreja de Roma.'),
('h',.4,'Percebe o que isso significa? Antes de existir uma lista fechada dos livros do Novo Testamento, já existia uma comunidade visível, com bispos e com Eucaristia. Foi a tradição dos apóstolos, viva nessa Igreja, que levou a reconhecer quais livros fariam parte da Bíblia.'),
('h',.7,'No Credo, a gente chama essa Igreja de una, santa, católica e apostólica. Santa. Essa palavra trava na garganta de quem viu um escândalo de perto. Teve corrupção. Teve abuso. Teve gente da Igreja traindo quem confiava nela. Isso não é detalhe, e não se responde com desculpa.'),
('c',.5,'Não mesmo. Crime se denuncia, e vítima se protege. A Igreja reconhece que tem pecadores dentro dela, inclusive entre os ministros, e que precisa se purificar sempre. Ela é santa por causa de Cristo, não por mérito dos católicos. Um dos doze traiu Jesus. O próprio Pedro negou que o conhecia. Jesus não prometeu líderes sem pecado. Prometeu que o inferno não venceria a Igreja.'),
('h',.7,'E os outros cristãos? Os ortodoxos também têm bispos que vêm dos apóstolos. E existem evangélicos que levam o Evangelho mais a sério do que muito católico.'),
('c',.3,'E a Igreja não nega isso. O Concílio Vaticano II diz que fora dela existem muitos elementos de santificação e de verdade, e chama esses cristãos batizados de irmãos. Nos ortodoxos, ela reconhece verdadeiros sacramentos e a sucessão dos apóstolos. O que falta é a comunhão plena com o sucessor de Pedro. Já as comunidades que nasceram da Reforma, segundo a doutrina católica, não conservaram essa sucessão.'),
('h',.35,'Então a Igreja não ensina que Deus só age dentro dela. Ensina que a plenitude do que Cristo deixou permanece nela: a fé dos apóstolos, todos os sacramentos e a sucessão. E o Catecismo diz que quem, sem culpa, não conhece Cristo e a sua Igreja, mas procura Deus de coração sincero, também pode se salvar.'),
('c',.8,'A história mostra os sinais. Reconhecer que eles vêm de Cristo é um passo de fé, e ninguém dá esse passo empurrado. Mas dizer que tanto faz, sem nunca ter olhado, também não é uma resposta.'),
('h',2.2,'E agora a parte que muito católico não conhece. O mesmo Concílio que afirma tudo isso diz que não se salva, mesmo estando na Igreja, quem não persevera na caridade. Está nela com o corpo, mas não com o coração.'),
('c',.7,'Então pertencer à Igreja de Cristo não é um troféu para ganhar discussão. É uma responsabilidade.'),
('h',.8,'Porque, se esta é a Igreja que Jesus fundou, a pergunta não é só por que os outros não acreditam nisso. É se, olhando para o jeito que a gente vive, alguém teria motivo para acreditar.')]
t=0; k={'c':0,'h':0}; L=[]; clipes=[]
import re,difflib,unicodedata
nz=lambda w: re.sub(r'[^a-z0-9]','',unicodedata.normalize('NFD',w.lower()))
for q,g,txt in R:
    a,b=COR[q][k[q]]; k[q]+=1; t+=g; x=A[q][int(a*SRV):int(b*SRV)].copy(); f=int(.012*SRV); x[:f]*=np.linspace(0,1,f); x[-f*2:]*=np.linspace(1,0,f*2)
    H=SRV//15; r=np.array([np.sqrt((x[i:i+H]**2).mean()) for i in range(0,len(x),H)]); p=np.percentile(r,88); boca=''.join('a' if v>.62*p else 'm' if v>.2*p else 'c' for v in r)
    at=r[r>.2*p]; clipes.append((t,q,x*.13/np.sqrt((at**2).mean())))
    W=[w for w in PAL[q] if a-.2<=w[0]<b-.05 and w[1]>a+.05]; pal=txt.split(); m=difflib.SequenceMatcher(None,[nz(w) for w in pal],[nz(w[2]) for w in W],autojunk=False)
    T=[None]*len(pal)
    for i,j,n in m.get_matching_blocks():
        for d in range(n): T[i+d]=max(0,W[j+d][0]-a)
    ok=sum(v is not None for v in T); xs=[i for i,v in enumerate(T) if v is not None]; T=np.maximum.accumulate(np.interp(range(len(T)),xs,[T[i] for i in xs]))
    L.append(dict(q=q,a=round(t,3),b=round(t+b-a,3),w=[round(t+float(v),2) for v in T],m=boca,s=txt)); t+=b-a
    if __name__=='__main__': print(f"{len(L)-1:2} {q} {t-b+a:7.2f} {t:7.2f} {ok}/{len(pal)}",' '.join(f'{i}:{w}@{T[i]+t-b+a:.1f}' for i,w in enumerate(pal) if i%3==0 or w[-1] in '.:?'))
D=round(t+5.2,2)
open('edicao/build/ig-dados.js','w').write('const L='+json.dumps(L,ensure_ascii=False)+',D='+str(D)+';')
if __name__=='__main__': print('D',D)
