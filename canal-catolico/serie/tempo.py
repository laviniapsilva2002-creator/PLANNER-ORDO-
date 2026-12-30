# tempos do episodio 1 (sem vozes): fala, texto, pausa antes. Gera edicao/build/serie-dados.js
import json
F=[('abre',4.9),
('h','Alguém escreveu isso ontem, às três e doze da manhã. E apagou.',.5),
('c','Em onze segundos. Deve ter sido brincadeira.',.1),
('h','Às três da manhã, ninguém brinca de estar sozinho.',.45),
('c','É um grupo de cinco amigos. A Bia terminou o namoro. O Léo perdeu o emprego. Deve ser um deles.',.15),
('h','Não foi nenhum dos dois. Foi o Davi.',.1),
('c','O Davi não. O Davi é quem anima todo mundo.',.1),
('h','Então me mostra a última vez que ele falou dele mesmo.',.3),
('c','Faltou ao futebol. Faltou ao aniversário do Léo. Faz dois meses que ele só manda figurinha.',.2),
('h','E alguém perguntou por quê?',1.0),
('c','Não.',.7),
('h','Carlo, uma pessoa viu a mensagem antes de ele apagar. Tinha alguém acordado.',.6),
('c','Eu sei.',.5),
('h','Como você sabe?',.5),
('c','Porque era eu.',1.9),
('c','O celular acendeu. Eu li, achei que era mais uma piada e virei para o lado.',1.5),
('j','Eu também pedi aos meus amigos que ficassem acordados comigo.',3.0),
('c','E eles dormiram.',.3),
('j','Dormiram. E eu voltei para chamá-los.',.35),
('c','O Senhor não está com raiva de mim?',.5),
('j','O Davi está acordado agora, Carlo. Levanta.',.7),
('c','Davi? Não desliga. Eu vi a sua mensagem ontem e não respondi. Me perdoa.',5.0),
('c','Hoje você não precisa me fazer rir. Eu estou indo aí. E amanhã a gente procura ajuda. Eu vou com você.',.45),
('h','Eu ia brigar com ele. Aí abri o meu celular. Tem três pessoas esperando uma resposta minha.',.5),
('j','Começa por uma.',.45)]
t=F[0][1]; L=[]
for q,x,p in F[1:]: t+=p; d=max(1.15,.45+len(x)*.054); L.append(dict(q=q,x=x,a=round(t,2),b=round(t+d,2))); t+=d
RUA=round(t+.7,2); CHAT=RUA+7.6; CARD=CHAT+3.6; D=round(CARD+4.8,2)
if __name__=='__main__': open('edicao/build/serie-dados.js','w').write('const L='+json.dumps(L,ensure_ascii=False)+f',RUA={RUA},CHAT={CHAT},CARD={CARD},D={D};'); print('duracao',D,[ (i,l['a']) for i,l in enumerate(L)])
