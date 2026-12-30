# tempos do CASO 001 (sem vozes) -> edicao/build/caso1-dados.js. p = pensamento do Caio
import json
F=[('p','Hoje não. Amanhã eu resolvo.'),('c','Mesma rua. Mesma hora. Vinte minutos. Há um ano.'),('h','E esse relógio?'),
('c','Não sei. Mas homem escondido de madrugada, com dinheiro no envelope? Tem mulher nessa história.'),('h','Quem vai ver a amante não chora no volante.'),('c','Quem tem culpa chora.'),
('h','Você está procurando um crime. Eu estou vendo alguém sofrer.'),('h','Olha esta. Faz um ano que ele organiza a fila. E não entra nela.'),
('k','Pela família do Denis. Ele é entregador. Amanhã, às nove, tem audiência. Dizem que ele atropelou um homem e fugiu. A mãe dele escreveu aqui: "Meu filho não fez isso."'),('k','Senhor... cuida do... do Denis.'),
('c','Amanhã, às nove. É isso que o relógio está contando.'),('h','Quem é o homem atropelado?'),('c','Seu Nilo. Mora na casa dos envelopes.'),('h','Carlo. Um farol é mais novo que o outro.'),
('c','Não era bondade. Era parcela.'),('h','E eu fiquei com pena da pessoa errada.'),('c','Não. Você só viu metade. Eu também.'),
('p','Se eu falar, o grupo acaba. Tem gente que acredita por minha causa. É melhor para eles que eu fique quieto.'),
('h','Se ele falou, agora alguém sabe.'),('c','E não pode contar para ninguém.'),('h','Então só falta ele.'),('n','Hoje você desceu.')]
G_={}; L=[]; t=9.6
def fala(antes=0,extra=0):
    global t
    q,x=F[len(L)]; t+=antes; d=max(1.25,.5+len(x)*.055)+extra; L.append(dict(q=q,x=x,a=round(t,2),b=round(t+d,2))); t+=d
def marca(n,antes=0,dur=0):
    global t
    t+=antes; G_[n]=round(t,2); t+=dur
fala(); marca('PAI',.15,1.7); marca('VIN',.45,4.3); marca('FIC',0,3.3)
fala(.2); fala(.25); fala(.2); fala(.2); fala(.15); fala(.35); marca('MUR',.4,1.0); fala(0); marca('GRU',1.5,3.6)
fala(.2); marca('MAO',.5,2.9); fala(0,1.4); marca('CE2',1.4,.5)
fala(.2); fala(.2); fala(.25); marca('FAR',.9,1.5); fala(0); marca('FLA',.45,3.0); fala(.7); fala(.4); fala(.4); marca('IGR',1.0,5.2)
fala(0); marca('DES',.5,1.7); marca('POR',0,2.5); marca('APG',0,8.6); marca('VOL',0,1.0)
fala(0); fala(.25); fala(.6); marca('TRA',1.0,1.9); marca('ESP',0,2.1); marca('NOI',0,6.4); marca('CLI',0,7.2); marca('CAS',0,3.4); marca('ABR',0,2.6); marca('GAV',0,2.0); marca('OLH',0,1.7)
fala(.2,.5); marca('BOC',.35,1.5); marca('FIM',.6,4.6); marca('AVI',0,3.4); D=round(t,2)
if __name__=='__main__': open('edicao/build/caso1-dados.js','w').write('const L='+json.dumps(L,ensure_ascii=False)+',M='+json.dumps(G_)+f',D={D};'); print('duracao',D,G_)
