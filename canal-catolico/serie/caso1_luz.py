# luz do CASO 001 -> edicao/build/caso1luz/  n=noite no carro s=salao i=igreja/porta (contorno quente) p=casa do Seu Nilo f=central l=anjo
import sys,os,json; sys.path.insert(0,'serie')
import luz,numpy as np
from luz import faz,R,H4,PP
from PIL import Image
from scipy.ndimage import gaussian_filter as gf,shift
luz.O=O='edicao/build/caso1luz/'; Q='edicao/build/caso1/'; os.makedirs(O,exist_ok=True)
luz.M.update({'n':((.56,.62,.90),(0,.01,.05)),'s':((.94,.84,.86),(.01,0,.02)),'i':((.62,.58,.80),(.01,.0,.04)),'p':((.92,.84,.76),(.02,.0,.0)),'v':((.3,.32,.5),(0,.01,.05))})
luz.RIM.update({'n':((120,190,255),.6,0,9),'s':((255,214,150),.55,0,8),'i':((255,190,110),.85,-9,7),'p':((255,214,140),.8,9,6)})
T=[]; h=lambda e,v:T.extend((n,Q,v) for n in H4(e)); h2=lambda e,v:T.extend((f'{e}_{k}',Q,v) for k in 'cb')
for e in('k_medo','k_vazio','k_firme'): h(e,'n')
h2('k_abaixa','n'); h2('k_espelho','n'); h2('k_ri','s')
for e in('k_sorri','k_le','k_trava','k_ora'): h(e,'s')
for e in('k_trava','k_vazio','k_ora','k_firme','k_sorri'): h(e,'i')
for e in('n_olha','n_carro'): h(e,'p')
T+=[(n,Q,v) for n,vs in(('k_corpo','nsi'),('k_volante','n'),('k_papel','s'),('k_cel','i'),('co_k','ni'),('ck_k','ni'),('m_aberta','i'),('m_aponta','i'),('m_solta','n'),('n_corpo','p'),('cp_1','i'),('cp_2','i'),('cp_3','i')) for v in vs]+[(f'g_{q}_{x}',Q,'s') for q in('davi','bia','leo','nina') for x in('ri','ora')]
for e in('cab_c_tela','cab_c_desv','cab_c_ler','cab_c_doeu','cab_c_ela','cab_c_cam','cab_c_surp','cab_c_foto','cab_h_cam','cab_h_desc','cab_h_terna','cab_h_verg','cab_h_foto','cab_h_tedio'): T+=[(n,R,'f') for n in H4(e)]
T+=[(n,R,'f') for n in('nuca_chiara','corpo_chiara_cruza','frente_chiara_cruza','corpo_chiara_solto','corpo_carlo_solto')]
def anj(n):
    im=np.asarray(Image.open(Q+n+'.png').convert('RGBA')).astype(np.float32)/255; al=im[...,3:]; c=im[...,:3]; l=c.mean(-1,keepdims=True)
    esc=np.clip((.42-l)/.42,0,1)*(1 if n!='an_busto' else .75)*(c[...,2:]>c[...,:1]+.02); pele=(c[...,:1]-c[...,2:]>.13)*1.; c=c*(1-esc*.5*(1-pele))+np.array([.80,.74,.86])*esc*.5*(1-pele); c=c*(1-pele)*.94+c*pele*np.array([.74,.80,1.04])+np.array([.05,.04,.01])
    e=al[...,0]*(1-shift(al[...,0],(9,0),order=1)); e=np.clip(gf(e,5)*1.5,0,1)[...,None]*.75; c=c*(1-e)+np.array([1,.9,.66])*e; im=Image.fromarray((np.clip(np.dstack([c,al]),0,1)*255).astype('uint8'))
    if n!='an_busto':   # visto de baixo: cabeca longe, pes perto
        W,H=im.size; H0=int(1900*.9); C=Image.new('RGBA',(W,1818)); C.paste(im,(0,0)); H=1818; k=.72; q=[(W*(1-k)/2,H*.0),(W*(1+k)/2,H*.0),(W*1.10,H),(-W*.10,H)]; src=[(0,0),(W,0),(W,H),(0,H)]
        A=[]; 
        for (x,y),(u,v) in zip(q,src): A+=[[x,y,1,0,0,0,-u*x,-u*y],[0,0,0,x,y,1,-v*x,-v*y]]
        co=np.linalg.solve(np.array(A),np.array([v for s in src for v in s])); im=C.transform((W,H),Image.PERSPECTIVE,co,Image.BICUBIC)
    im.save(O+n+'~l.png',compress_level=1)
if __name__=='__main__':
    T=list(dict.fromkeys(T))
    with PP(4) as p: a=p.map(anj,['an_busto','an_asas','an_corpo']); list(p.map(faz,T,chunksize=4)); list(a)
    open('edicao/build/caso1-imgs.js','w').write('const IMGS='+json.dumps([f'{n}~{v}' for n,_,v in T]+['an_busto~l','an_asas~l','an_corpo~l'])+';'); print(len(T))
