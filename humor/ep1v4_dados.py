# legendas + energia da voz, no tempo exato do audio original (sem nenhuma pausa inserida) -> build/v4-dados.js ; uso: python3 ep1v4_dados.py original16k.wav
import json,sys
from ep1_dados import L,env
D=64.9
open('build/v4-dados.js','w').write('const LEG='+json.dumps(L,ensure_ascii=False)+',D='+str(D)+',ENV='+json.dumps([round(float(x),2) for x in env(sys.argv[1])]))
