# Trilha do episodio "A minha Igreja": vozes + musica e efeitos originais (sintese)
import sys,re,unicodedata; sys.path.insert(0,'edicao')
from ig_tempo import clipes,L,D as D0
import os; MUS=os.environ.get('MUS')  # pasta com musicas enviadas pela Lavinia (fora do git): versao so para o TikTok
if MUS: D0+=8.2
import numpy as np
fonte=open('edicao/sons_cena.py').read(); exec(fonte[:fonte.index('# musica:')].replace('D=37.0',f'D={D0}'))
from scipy.ndimage import uniform_filter1d
from scipy.signal import resample_poly,butter,sosfilt
A=[l['a'] for l in L]; B=[l['b'] for l in L]; nz=lambda s:re.sub(r'[^\w ]','',re.sub('[\u0300-\u036f]','',unicodedata.normalize('NFD',s))).lower()
def w(i,p,n=1): return L[i]['w'][[k for k,x in enumerate(L[i]['s'].split()) if nz(x)==nz(p)][n-1]]
voz=np.zeros((len(out),2)); g0=out; out=voz
for t,q,x in clipes: y=resample_poly(x,147,160); som(t,sosfilt(butter(2,80,'hp',fs=SR,output='sos'),y),1,-.06 if q=='c' else .06)
e=np.abs(voz).max(1); n=int(.05*SR); e=uniform_filter1d(e,n,mode='constant'); n=int(.3*SR); fala=uniform_filter1d((e>.012).astype(float),n,mode='constant'); T_=np.arange(len(out))/SR
TV,CLI,TUN,VIN=A[2]-1.75,A[2]-4.35,A[2]-4.0,A[2]-3.25; OFF=B[15]+.75; VOL=OFF+.5; FIM=B[18]+2.1; SAN=w(10,'Santa',2)
# 1) investigacao: baixo abafado, marimba e chimbal leve, 96 bpm, la menor
mus=np.zeros((len(out),2)); out=mus; bt=60/96; ac=[(220,261.6,329.6),(174.6,220,261.6),(196,246.9,293.7),(164.8,196,246.9)]; AR=[0,2,1,2,0,1,2,1]
for b in range(int(D0/bt)):
    t=b*bt; c=ac[(b//8)%4]
    if b%8==0:
        for f in c: som(t,nota(f,bt*8,.35,(1,.15,.04),.4),.045)
    if b%8 in(0,3,4,6): som(t,nota(c[0]/4 if c[0]/4>50 else c[0]/2,bt*.8,5,(1,.6,.25,.1)),.2)
    for k in range(2):
        if (b*2+k)%8 not in(3,7): som(t+k*bt/2,nota(c[AR[(b*2+k)%8]]*2,.35,11,(1,.1,.3,.05)),.05,(-.35,.35)[k])
        som(t+k*bt/2,np.diff(rg.normal(size=1300))*np.exp(-np.arange(1299)/SR*150),.02)
    if b%4==2: som(t,lp(rg.normal(size=int(.1*SR)),3)*np.exp(-np.arange(int(.1*SR))/SR*40),.09)
g1=np.interp(T_,[0,TV-.05,TV,A[4],w(8,'Ele')-.3,w(8,'Ele'),A[9]-.3,A[9],SAN-.05,SAN+.02],[0,0,0 if MUS else .9,.8,.8,.55,.55,.8,.8,0])
# 2) gancho: pulso grave e tique
hk=np.zeros_like(mus); out=hk
for k in range(int(B[1]/.75)+1): som(k*.75,nota(55,.5,9,(1,.5,.2),.01),.3); som(k*.75+.375,clique(),.05)
qf=w(0,'Foi'); g2=np.interp(T_,[0,.3,qf-.05,qf,A[1],A[1]+.6,B[1]+.6,CLI],[.4,1,1,0,0,.9,.9,0])
# 3) serio: so um grave distante; 4) acordes calmos com caixinha
gr=np.zeros_like(mus); out=gr; t=SAN+1.2
while t<A[12]-1: [som(t,nota(f,6.5,.3,(1,.3,.1),1.6),.06) for f in(55,82.4,110)]; t+=5
cal=np.zeros_like(mus); out=cal; pr=[(174.6,220,261.6),(130.8,164.8,196),(146.8,174.6,220),(196,246.9,293.7)]; t=A[12]-.4; k=0
while t<OFF-.2:
    c=pr[k%4]
    for f in c: som(t,nota(f,5.2,.5,(1,.16,.04),.6),.07); som(t,nota(f/2,5,.6,(1,.2),.5),.03)
    if t<A[15]-1: [som(t+.5+j*.7,nota(c[m]*4,2,2.2,(1,.12,.05),.01),.03,(-.3,.3)[j%2]) for j,m in enumerate((0,2,1,2))]
    t+=4; k+=1
g4=np.interp(T_,[A[12]-.4,A[12]+.3,OFF-.05,OFF],[0,1,1,0])
out=g0; duck=1-.5*np.clip(fala,0,1); out+=(mus*g1[:,None]*.62+hk*g2[:,None]*.5+gr*.5+cal*g4[:,None]*.75)*duck[:,None]
# efeitos
def pop(t,v=1,f=520): n=int(.09*SR); u=np.arange(n)/SR; som(t,np.sin(2*np.pi*(f*u+f*4*u*u))*np.exp(-u*42),.16*v)
def caneta(t,d): n=int(d*SR); x=np.diff(lp(rg.normal(size=n+1),5)); u=np.arange(n)/SR; som(t,x*(.55+.45*np.sin(2*np.pi*7*u))*np.minimum(1,np.minimum(u/.03,(d-u)/.05)),.24)
def papel(t): vento(t-.08,.28); som(t+.1,nota(170,.1,40),.14)
def baque(t,v=1): som(t,nota(62,.5,9,(1,.4,.1),.004),.4*v)
a,b=w(0,'a'),w(0,'Igreja')+.35
for k in range(14): tecla(a+(b-a)*k/14)
baque(w(0,'No'),.8)
for i in range(20): pop(w(0,'existem')+.05+i*.115,.75,380+(i*83)%420)
for i in range(20):
    if i!=6: som(A[1]+.9+((i*7)%19)*.15,nota(300-((i*7)%19)*6,.07,35),.09)
abre(w(1,'única')); papel(w(1,'Ou')-.08); baque(w(1,'ou',2)-.05,.8); abre(B[1]+.35); click(CLI); vento(CLI+.05,.6); vento(TUN,.85)
n=int(.75*SR); u=np.linspace(0,1,n); som(TUN,np.sin(2*np.pi*np.cumsum(180+900*u**2)/SR)*u*np.sin(np.pi*u),.14)
if not MUS:
 for k,f in enumerate((523.3,659.3,784,1046.5)): som(VIN+.12+k*.13,nota(f,.9,4,(1,.5,.3,.15)),.15)
 [som(VIN+.72,nota(f,1.3,2.6,(1,.4,.2,.1)),.09) for f in(523.3,659.3,784,1318.5)]
baque(VIN+.3); vento(TV-.15,.4)
for t in(w(2,'A')-.1,A[6]-.2,w(9,'Foi')-.1,w(6,'A')-.1,A[7]-.12,A[8]-.12,w(8,'E',4)-.1): vento(t-.12,.35)
for t in(w(2,'pista'),w(2,'A')+.5,w(6,'igreja'),w(6,'quem'),A[7]+.3,w(7,'Roma'),w(8,'Ireneu'),w(8,'Ireneu',3)): pop(t,1.1)
for t in(w(2,'Jesus',2),w(4,'Mas'),w(4,'Catecismo'),w(4,'fala',2),w(7,'No'),w(8,'de',2)-.15,w(11,'Igreja'),w(11,'Prometeu'),w(13,'O'),w(13,'chama'),w(14,'Catecismo')-.1,w(16,'O')): papel(t-.1)
for p,q in((w(2,'sobre'),w(2,'Igreja',2)+.5),(w(4,'fala')+.1,w(4,'Pedro')+.4),(w(4,'pessoa')-.3,w(4,'dele')+.5),(w(7,'chamar'),w(7,'católica')+.5),(w(8,'modo'),w(8,'Roma')),(w(11,'tem'),w(11,'sempre')+.2),(w(11,'inferno'),B[11]+.1),(w(13,'fora'),w(13,'verdade')+.4),(w(13,'cristãos'),w(13,'irmãos')+.5),(w(14,'sem'),w(14,'procura')+.6),(w(16,'quem')-.1,w(16,'caridade')+.5)): caneta(p,q-p)
[som(w(2,'Depois')+.45+k*.06,nota(1500+k*370,.5,9,(1,.5,.4)),.06) for k in range(4)]; [som(w(4,'chaves')+.45+k*.06,nota(1500+k*370,.5,9,(1,.5,.4)),.06) for k in range(4)]
for t in(w(3,'Petros'),w(3,'petra'),w(3,'pessoa'),w(3,'fé'),w(3,'próprio'),w(4,'nome'),w(4,'deu'),w(4,'pedra'),w(4,'mesma')+.25,w(7,'universal'),w(7,'inteira'),w(8,'Ele')-.1,w(8,'Policarpo'),w(8,'João'),w(8,'Jesus'),w(8,'duas'),w(9,'visível')-.2,w(9,'bispos'),w(9,'Eucaristia'),w(13,'ortodoxos')+.4,w(13,'sacramentos'),w(13,'sucessão'),w(13,'plena')-.1,w(13,'Reforma'),w(14,'fé'),w(14,'todos'),w(14,'sucessão')): pop(t,.9)
baque(w(4,'Cefas'),1.1); [pop(w(6,'Clemente')-1.1+k*.32,1,420+k*60) for k in range(4)]; vento(w(6,'escreve'),1.6)
for a,b in((A[6]+.6,w(6,'ano')),(w(9,'Antes')+.4,w(9,'lista')+.2),(w(9,'já')-.35,w(9,'comunidade'))):
    t=a+.1
    while t<b-.1: som(t,nota(95,.06,60),.13); som(t,lp(rg.normal(size=500),9)*np.exp(-np.arange(500)/SR*150),.12); t+=.263
t0,t1=w(9,'tradição'),w(9,'Bíblia')-.3
for i in range(27): som(t0+i*(t1-t0)/27+.18,nota(130+(i*37)%50,.08,45),.15)
baque(SAN,1.3)
for k in(1,2,3): baque(w(10,'Teve',k),.75)
[pop(w(11,'dos',2)-.15+i*.05,.5,300+i*20) for i in range(12)]; baque(w(11,'traiu'),.9)
tf=w(11,'O')-.1; n=int((w(11,'Jesus',2)-.1-tf)*SR); x=lp(rg.normal(size=n),14)*.5; x+=np.where(rg.random(n)<.0006,rg.normal(size=n)*2.4,0); som(tf,lp(x,3),.13)
for k in range(3): baque(w(11,'negou')+k*.42,.6)
som(OFF,clique(),.6); n=int(.5*SR); u=np.arange(n)/SR; som(OFF,np.sin(2*np.pi*np.cumsum(2400*np.exp(-u*9)+60)/SR)*np.exp(-u*9),.12)
for f in() if MUS else(130.8,196,261.6,329.6): som(FIM+.7,nota(f,3,.9,(1,.15,.04),.3),.06)
# ambiente quase inaudivel do quarto na parte final
n=int((D0-VOL)*SR); som(VOL,lp(rg.normal(size=n),60),.02)
if MUS:
    import wave as wv
    def le(n): f=wv.open(f'{MUS}/{n}.wav'); return np.frombuffer(f.readframes(f.getnframes()),'<i2').reshape(-1,2)/32768
    def poe(x,t0,pt,pv): n=min(len(x),len(out)-int(t0*SR)); i=int(t0*SR); out[i:i+n]+=x[:n]*np.interp(np.arange(n)/SR+t0,pt,pv)[:,None]
    poe(le('anos2000'),VIN+.05,[VIN,VIN+.15,A[2]-.35,A[2]+.1,A[2]+5.5,A[2]+8.5],[0,1.15,1.15,.2,.14,0])
    lv=B[18]-4.0; poe(le('louvor'),lv,[lv,lv+2,B[18]+.1,B[18]+.9,D0-2.6,D0-.2],[0,.5,.6,2.3,2.3,0])
fundo=out.copy(); out+=voz; out*=np.interp(T_,[0,D0-.8,D0],[1,1,0])[:,None]
for nome,a,b in(('gancho',0,B[1]),('investigacao',A[2],A[10]),('serio',A[10],B[11]),('calmo',A[12],B[15]),('final',A[16],B[18])):
    m=(fala>.9)&(T_>a)&(T_<b); r=lambda z:np.sqrt((z[m]**2).mean()); print(nome,'voz acima do fundo:',round(20*np.log10(r(voz)/r(fundo)),1),'dB')
x=np.tanh(out[:N]*1.05); f=wave.open('edicao/build/ig-mus.wav' if MUS else 'edicao/build/ig.wav','wb'); f.setnchannels(2); f.setsampwidth(2); f.setframerate(SR); f.writeframes((x/max(1,abs(x).max())*32000).astype('<i2').tobytes()); print('ok',D0,round(float(abs(out).max()),2))
