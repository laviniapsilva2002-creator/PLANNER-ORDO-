# Dados provisorios da entrada (sem voz ainda): nomes, quadro e clique -> build/entrada-dados.js
# uso: python3 edicao/entrada_teste.py "E esse é o Papo Reto." "PAPO RETO"
import sys,json
L=[];t=.15
for q,s,d in(('c','Eu sou o Carlo Acutis.',1.35),('h','Eu sou a Chiara Badano.',1.45),('c',sys.argv[1],1.35)):
    p=s.split(); n=len(s); w=[]; k=0
    for x in p: w.append(round(t+d*k/n,2)); k+=len(x)+1
    L.append(dict(q=q,a=round(t,3),b=round(t+d,3),w=w,m='mamaacmaamcmaamaacmama'[:int(d*15)],s=s)); t+=d+.15
D=round((t-.05+2.5)*30)/30
open('edicao/build/entrada-dados.js','w').write('const L='+json.dumps(L,ensure_ascii=False)+f',D={D},QUADRO={json.dumps(sys.argv[2],ensure_ascii=False)};'); print('D',D,'quadros',round(D*30))
