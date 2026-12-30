# luz da serie ja aplicada nas pecas: f=noite fria, q=noite fria + contorno quente, j=Jesus quente, a=quarto do Davi, d=amanhecer
import numpy as np,os
from PIL import Image
from scipy.ndimage import gaussian_filter as gf,shift
from concurrent.futures import ProcessPoolExecutor as PP
O='edicao/build/serieluz/'; A,B,R='edicao/build/serie/','edicao/build/serie2/','edicao/build/rig/'
M={'f':((.64,.70,.88),(0,.01,.06)),'q':((.66,.70,.84),(.01,.01,.05)),'j':((.97,.90,.78),(.02,0,0)),'a':((.42,.52,.80),(0,.02,.08)),'d':((.62,.6,.68),(.02,.01,.06)),'m':((.5,.5,.74),(0,.01,.05)),'n':((1,1,1),(0,0,0))}
RIM={'f':((127,230,255),.32,0,-20),'q':((255,184,104),.85,None,8),'j':((255,192,112),.8,0,-8),'a':((130,220,255),.5,0,-24),'d':((255,176,110),.95,0,9)}
def faz(x):
    n,d,v=x; im=np.asarray(Image.open(d+n+'.png').convert('RGBA')).astype(np.float32)/255; al=im[...,3]; c=im[...,:3]*np.array(M[v][0])+np.array(M[v][1])
    if v in RIM:
        cor,op,dx,dy=RIM[v]; h='h_' in n or 'chiara' in n
        if dx is None: dx=14 if h else -14
        e=al*(1-shift(al,(dy*1.8/1.8,dx),order=1)); e=np.clip(gf(e,6 if v in 'fa' else 4)*1.15,0,1)[...,None]*op; c=c*(1-e)+np.array(cor)/255*e
    Image.fromarray((np.clip(np.dstack([c,al]),0,1)*255).astype('uint8')).save(O+f'{n}~{v}.png',compress_level=1)
T=[]
H4=lambda e:[f'{e}_{k}' for k in 'cmab']
for e in ('cab_c_tela','cab_c_desv','cab_c_ler','cab_c_doeu','cab_c_ela'): T+=[(n,R,'f') for n in H4(e)]
for e in ('c_baixo','c_fugi'): T+=[(n,A,v) for n in H4(e) for v in 'fq']
T+=[(n,A,'q') for n in H4('c_jes')]
for e in ('cab_h_tedio','cab_h_desc','cab_h_terna','cab_h_cam','cab_h_verg'): T+=[(n,R,v) for n in H4(e) for v in 'fq']
T+=[('nuca_chiara',R,v) for v in 'fq']+[('corpo_chiara_solto',R,v) for v in 'fq']+[('corpo_carlo_solto',R,v) for v in 'fq']+[(n,B,v) for n in('corpo_c_fone','frente_c_fone','corpo_h_fone','frente_h_fone') for v in 'fq']
T+=[(n,A,'j') for n in ['j_nuca','j_corpo','j_braco']+H4('j_sereno')+H4('j_carlo')+H4('j_chi')]
T+=[(n,A,'a') for n in('d_corpo','d_vazio','d_ouve','d_fecha')]+[('co_'+q,B,'d') for q in 'cdj']+[('ck_'+q,B,'d') for q in 'cdj']+[('mesa',R,'m')]+[(n,A,'n') for n in('f_davi','f_bia','f_leo','f_nina')]+[(n,R,'a') for n in H4('cab_c_ela')+H4('cab_c_tela')]+[('corpo_carlo_solto',R,'n')]
if __name__=='__main__':
    os.makedirs(O,exist_ok=True)
    with PP(4) as p: list(p.map(faz,T,chunksize=4))
    import json; open('edicao/build/serie-imgs.js','w').write('const IMGS='+json.dumps([f'{n}~{v}' for n,_,v in T])+';'); print(len(T))
