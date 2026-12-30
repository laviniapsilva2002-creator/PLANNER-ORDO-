# junta legendas + energia da voz de um episodio ; uso: python3 dados_ep.py N original16k.wav  (le epN_leg.py: LEG, D, FALA)
import json,wave,sys
import numpy as np
n=sys.argv[1]; exec(open(f'ep{n}_leg.py').read())
w=wave.open(sys.argv[2]); x=np.frombuffer(w.readframes(w.getnframes()),'<i2')/32768; k=w.getframerate()/30
e=np.array([np.sqrt((x[int(i*k):int(i*k+k)]**2).mean()) if i<FALA*30 else 0 for i in range(int(D*30)+2)]); e=np.clip(e/np.percentile(e[e>.01],85),0,1)**.8
open(f'build/ep{n}-dados.js','w').write('const LEG='+json.dumps(LEG,ensure_ascii=False)+',D='+str(D)+',ENV='+json.dumps([round(float(v),2) for v in e]))
