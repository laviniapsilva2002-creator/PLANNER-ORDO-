# Mistura padrao do canal (pedido de 29/12/2026): o instrumental da reflexao toca o video todo, em volta;
# mais alto na vinheta, um pouco mais presente na conversa final e na tela do computador; efeitos sempre abaixo da voz.
# usada com exec pelos *_som.py, depois de voz, ef, RV, fala, V0, TV, SAI, B, OFFP e T.
exec(open('edicao/entrada_som.py').read())
MU=dict(programa=-22,vinheta=-10,conversa=-19,tela=-11); EFV=.32; TETO_FALA,TETO=-15,-9
CIC,CRU=21.4,1.8; tr=T-23.4; mu=np.zeros_like(voz); q0=tr
while q0>-23.2:
    a0=max(0,-q0); d=(26.8 if q0==tr else CIC+CRU)-a0; c0=max(0.,q0); s=np.arange(int(d*SR))/SR+a0
    g=np.sin(np.pi/2*np.clip(s/CRU,0,1)) if q0>0 else np.ones_like(s)
    if q0!=tr: g=g*np.cos(np.pi/2*np.clip((s-CIC)/CRU,0,1))
    x=le('reflexao',a0,d); mu+=poe(x*g[:len(x),None],c0); q0-=CIC
db=lambda v:10**(v/20); base=RV/r(mu,fala); f1=B[-1]
vol=ip([0,.3,V0-.3,V0+.1,TV-.4,TV+.4,SAI-1,SAI+1.5,f1,f1+.6,OFFP-.03,OFFP+.05,OFFP+.7,OFFP+2,T-1.6,T-.05],
 [0]+[db(MU[k]) for k in('programa','programa','vinheta','vinheta','programa','programa','conversa','conversa')]+[db(-16)]*2+[db(-26)]*2+[db(MU['tela'])]*2+[0])
mu=mu*base*vol
for a_,b_ in globals().get('SIL',[]): a_,b_=[v+(E_ if NE else 0) for v in(a_,b_)]; mu=mu*ip([a_,a_+.8,b_-.6,b_],[1,db(6),db(6),1])
# efeitos: mais baixos no geral; os picos que passariam por cima da fala sao segurados
ef=ef*EFV; en=np.sqrt(np.maximum(uf((ef**2).mean(1),int(.06*SR)),0))+1e-9; perto=np.clip(uf(fala.astype(float),int(.2*SR)),0,1)
teto=RV*10**((TETO+(TETO_FALA-TETO)*perto)/20); ef=ef*uf(np.minimum(1,teto/en),int(.02*SR))[:,None]
en=np.sqrt(np.maximum(uf((ef**2).mean(1),int(.06*SR)),0)); ab=lambda v:round(20*np.log10(RV/v),1)
conv=fala&(t>SAI+2)&(t<f1); print('dB abaixo da voz: programa',ab(r(mu,fala&(t<SAI-1)&((t<V0)|(t>TV)))),'conversa',ab(r(mu,conv)),'vinheta',ab(r(mu,(t>V0+.2)&(t<TV-.5))),'efeito mais forte sob a fala',ab(en[fala].max()),'e fora dela',ab(en.max()),'duracao',round(T,2))
fu,lo=mu,0
