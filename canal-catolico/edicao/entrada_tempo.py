# Entrada com as vozes reais (gravadas uma vez, em build/vozes_nomes): um conjunto por quadro
# -> build/entrada-<q>.js (tempos), build/entrada_<q>.npz (vozes) e edicao/entrada-<q>.html (temporario, para filmar)
import json,wave,numpy as np
V='edicao/build/vozes_nomes/'; SV=48000
le=lambda n:(lambda f:np.frombuffer(f.readframes(-1),'<i2')/32768)(wave.open(V+n+'.wav')); C,H=le('carlo'),le('chiara')
Q=dict(papo=(2.45,3.9,'E esse é o Papo Reto.','PAPO RETO'),mito=(4.6,6.38,'E esse é o Mito ou Verdade?','MITO OU VERDADE?'),idolos=(7.07,8.67,'E esse é o Ídolos do Céu.','ÍDOLOS DO CÉU'),arquivo=(9.38,11.27,'E esse é o Arquivo Celestial.','ARQUIVO CELESTIAL'),conexao=(11.9,14.16,'E essa é a Conexão com a Palavra.','CONEXÃO COM A PALAVRA'))
html=open('edicao/entrada.html').read()
for k,(a,b,s,tit) in Q.items():
    L=[];cl={};t=.12
    for i,(q,x,a_,b_,s_) in enumerate((('c',C,.25,1.77,'Eu sou o Carlo Acutis.'),('h',H,.25,1.74,'Eu sou a Chiara Badano.'),('c',C,a,b,s))):
        y=x[int(a_*SV):int(b_*SV)].copy(); f=int(.012*SV); y[:f]*=np.linspace(0,1,f); y[-f*2:]*=np.linspace(1,0,f*2); h=SV//15
        r=np.array([np.sqrt((y[j:j+h]**2).mean()) for j in range(0,len(y),h)]); p=np.percentile(r,88); m=''.join('a' if v>.62*p else 'm' if v>.2*p else 'c' for v in r); at=r[r>.2*p]; cl[f'x{i}']=y*.13/np.sqrt((at**2).mean()); cl[f't{i}']=t
        w=[];n=0
        for z in s_.split(): w.append(round(t+(b_-a_-.1)*n/len(s_),2)); n+=len(z)+1
        L.append(dict(q=q,a=round(t,3),b=round(t+b_-a_,3),w=w,m=m,s=s_)); t+=b_-a_+.1
    D=round((t-.05+2.5)*30)/30; np.savez(f'edicao/build/entrada_{k}.npz',**cl)
    open(f'edicao/build/entrada-{k}.js','w').write('const L='+json.dumps(L,ensure_ascii=False)+f',D={D},QUADRO={json.dumps(tit,ensure_ascii=False)};')
    open(f'edicao/entrada-{k}.html','w').write(html.replace('build/entrada-dados.js',f'build/entrada-{k}.js')); print(k,round(D*30))
