# pausas de comedia: [ponto do audio, duracao]; o corte cai no ponto mais silencioso ao redor -> build/v3-dados.js
import wave,json,sys,numpy as np
from ep1_dados import L,env
P=[(6.16,.5),(13.92,1.0),(19.66,.6),(25.88,1.5),(40.36,1.0),(43.92,.7),(46.3,1.5),(52.44,1.2)]; FIM=64.9
def pausas(f):
    w=wave.open(f); sr=w.getframerate(); v=np.frombuffer(w.readframes(w.getnframes()),'<i2').reshape(-1,w.getnchannels()).mean(1)/32768; r=[]
    for p,d in P:
        k=np.arange(int((p-.09)*sr),int((p+.09)*sr),88); e=[np.sqrt((v[i-441:i+441]**2).mean()) for i in k]; j=int(np.argmin(e)); r.append([round(k[j]/sr,3),d]); print(p,'->',r[-1][0],round(20*np.log10(e[j]+1e-9)),'dB')
    return r
if __name__=='__main__':
    p=pausas(sys.argv[1]); D=FIM+sum(d for _,d in p); print('duracao',D)
    open('build/v3-dados.js','w').write('const LEG='+json.dumps(L,ensure_ascii=False)+',PAUSAS='+json.dumps(p)+',D='+str(D)+',ENV='+json.dumps([round(float(x),2) for x in env(sys.argv[2])]))
