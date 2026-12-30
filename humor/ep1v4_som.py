# versao 4: a gravacao original corre inteira e intacta (so ganho constante); efeitos baixinhos por baixo -> build/v4.wav ; uso: python3 ep1v4_som.py original.wav
import json,re
_b=open('ep1_som.py').read(); _b=_b[:_b.index('for t in(.1,)')].replace('from ep1_dados import D','')
D=64.9; JAN={13.926:(13.9,.88),19.672:(19.36,.5),25.896:(25.1,.73),40.344:(40.5,.47),44.01:(43.9,.64),46.306:(45.5,.967),52.53:(51.35,1.0),6.22:(6.2,.3)}
exec(_b)
F=lambda a,z=None: a if z is None else JAN[a][0]+z*JAN[a][1]     # z = instante dentro da janela de reacao
sen=lambda f,d:np.sin(2*np.pi*f*u(d))
def choro(t,a,b,d,g=.09): z=u(d); poe(t,np.sin(2*np.pi*np.cumsum(np.linspace(a,b,len(z))+18*np.sin(2*np.pi*7*z))/SR)*env(d,.05,.12),g)
def freio(t,d=.45,a=1700,b=1200,g=.07): poe(t,np.sin(2*np.pi*np.cumsum(np.linspace(a,b,int(d*SR))+rg.normal(size=int(d*SR))*90)/SR)*env(d,.03,.15),g)
def plast(t,d=.35,g=.09): poe(t,f_(rd(d),[2500,8000],'bp')*env(d,.05,.1)*(.5+.5*np.abs(np.sin(2*np.pi*9*u(d)))),g)
def chaves(t): [poe(t+k,(sen(3100,.12)+.6*sen(4700,.12))*np.exp(-u(.12)*38),.1) for k in(0,.15,.35)]
def grilo(t,g=.05): [poe(t+k*.045,sen(4200,.03)*env(.03,.004,.01),g) for k in range(4)]
def passo(t,g=.3): poe(t,f_(rd(.06),[200,1400],'bp')*np.exp(-u(.06)*50),g)
def passaro(t,g=.035): [poe(t+k*.13,np.sin(2*np.pi*np.cumsum(np.linspace(2600+300*k,3300,int(.09*SR)))/SR)*env(.09,.01,.03),g) for k in range(3)]
def toc(t,g=.35): poe(t,sen(900,.05)*np.exp(-u(.05)*70),g); baque(t,g*.4)
def pru(t,g=.16): [poe(t+k*.24,np.sin(2*np.pi*np.cumsum(330+30*np.sin(2*np.pi*22*u(.2)))/SR)*env(.2,.04,.07),g) for k in range(2)]
# ambiente por lugar
def amb(a,b,fx,g): d=F(b)-F(a); poe(F(a),f_(rd(d),fx,'bp')*env(d,.15,.15),g)
amb(0,8.42,[250,1200],.012); amb(8.42,26.2,[300,1100],.012); amb(26.2,34,[250,900],.014); amb(34,49.58,[200,1200],.012); amb(49.58,52.54,[80,300],.03); amb(52.54,54.82,[300,1100],.012); amb(54.82,64.8,[200,1200],.012)
# rua
[passo(F(.12+k*.33)) for k in range(6)]; passaro(F(.5)); freio(F(1.95),.2,900,600,.05); vuu(F(2.02),.3,.14)
[poe(F(a),np.sin(2*np.pi*np.cumsum(np.linspace(150,215,int(d*SR))+6*np.sin(2*np.pi*13*u(d)))/SR)*env(d,.1,.05),.13) for a,d in((2.45,.52),)]; plof(F(3.0),.4); plof(F(4.95),.4)
for z,a,b in((0,1500,1750),(.2,1750,1500)): var(a,b,.17,.035,F(2.95)+.25+z)                                # assobio de quem nao viu nada
[plof(F(5.68+k*.095),.2+.03*k) for k in range(5)]; passaro(F(6.22,.2)); plast(F(6.3),.3); var(700,180,.6,.13,F(6.45)); plof(F(7.08),.3); plast(F(7.36),.25,.12); [var(500+200*k,900+200*k,.07,.13,F(7.42)+k*.09) for k in(0,1)]; [passo(F(8.0+k*.33),.25) for k in range(7)]; mosca(F(7.4),1.3,.02)
# campo
moto(F(9.72),.75,150,70,.24); freio(F(10.12)); moto(F(10.45),F(23.9)-F(10.45),38,38,.045); poe(F(12.86),np.sin(2*np.pi*np.cumsum(np.linspace(700,420,int(.12*SR)))/SR)*env(.12,.004,.06),.32)
[poe(F(10.75)+k*.09,sen(1800,.02)*np.exp(-u(.02)*150),.05) for k in range(18)]                               # joelho batendo
grilo(F(13.926,.15)); grilo(F(13.926,.6)); chaves(F(14.95)); plast(F(16.45)); plast(F(18.25)); choro(F(18.8),900,620,.55); grilo(F(19.672,.12)); toc(F(19.7),.2); plast(F(21.9)); choro(F(21.55),700,980,.7,.08)
poe(F(22.6),f_(rd(.06),[900,5000],'bp')*np.exp(-u(.06)*60),.45)
for k in range(4): choro(F(22.7+k*.285),180,260+k*30,.2,.13); plast(F(22.7+k*.285),.2,.1)
var(300,1100,.12,.22,F(23.84)); poe(F(24.12),sen(80,.2)*np.exp(-u(.2)*20),.5); moto(F(24.25),1.5,75,230,.24); mosca(F(25.05),1.0,.04); choro(F(25.896,.85),820,560,.55,.08)
# blocos
vuu(F(26.2),.35,.25); [passo(F(26.4)+k*.18,.25) for k in range(11)]; [freio(F(26.7)+k*.5,.35,1100,900,.025) for k in range(3)]; choro(F(26.9),650,950,.6,.05)
[tapa(F(k*np.pi/13),.32) for k in range(119,128)]
[passo(F(30.85)+k*.14,.25) for k in range(8)]; [vuu(F(a),.22,.15) for a in(30.95,31.3,31.7)]; toc(F(31.38),.4); poe(F(31.6),f_(rd(3.6),[300,1500],'bp')*env(3.6,.1,.5),.05); [passo(F(32.1)+k*.33,.22) for k in range(6)]; choro(F(33.5),620,480,.5,.05)
# parada
freio(F(34.42),.3,1000,700,.06); [poe(F(34.7)+k*.35,f_(rd(.2),[600,2400],'bp')*env(.2,.06,.08),.09) for k in range(7)]; toc(F(35.3),.35); [poe(F(35.4+k*.42),sen(2400,.03)*np.exp(-u(.03)*120),.12) for k in range(1,5)]
vuu(F(38.12),.15,.2); vuu(F(38.3),.15,.18); toc(F(38.6),.2); [vuu(F(38.9)+k*.24,.12,.08) for k in range(6)]; grilo(F(40.344,.15)); grilo(F(40.344,.55)); poe(F(40.7),f_(rd(.5),[500,2000],'bp')*np.linspace(0,1,int(.5*SR))*env(.5),.09); poe(F(41.24),f_(rd(1.0),[200,1600],'bp')*env(1.0,.05,.3),.13)
[poe(F(44.01,.15)+k*.18,sen(1300-200*k,.05)*env(.05,.01,.02),.05) for k in range(3)]; tapa(F(44.5),.15); grilo(F(46.306,.15)); grilo(F(46.306,.55)); plast(F(46.306,.75),.15,.05); pru(F(46.306,.95)); [tapa(F(46.95)+k*np.pi/13,.09) for k in range(10)]; plast(F(47.25),.2,.07); vuu(F(49.3),.3,.18)
# casa do ladrao
[poe(F(49.6)+k*.13,f_(rd(.09),[1500,5000],'bp')*env(.09,.03,.03),.06) for k in range(6)]; plast(F(50.4),.35,.12); plof(F(50.8),.28); mosca(F(50.95),1.4,.03); poe(F(51.2),f_(rd(.4),[1500,6000],'bp')*env(.4,.1,.2),.05); poe(F(52.53,.35),f_(rd(.4),[700,2600],'bp')*env(.4,.05,.05),.12); freio(F(52.53,.37),.36,760,980,.05); moto(F(52.53,.75),.45,45,60,.15)
# morder
[(poe(F(a),f_(rd(.05),[900,5000],'bp')*np.exp(-u(.05)*70),.4),choro(F(a)+.03,170,230,.16,.13)) for a in(52.7,53.2,53.45,53.75,54.02,54.3)]; freio(F(52.6),.3,700,600,.03); moto(F(52.55),1.85,40,40,.045)
# banco e devolucao
[vuu(F(54.9)+k*.21,.18,.07) for k in range(7)]; vuu(F(55.0),.35,.1); chaves(F(59.4)); moto(F(60.62),.55,170,60,.24); freio(F(60.95),.3); moto(F(61.2),1.2,38,38,.05); plast(F(61.3),.3,.1); plof(F(61.95),.35); plast(F(62.0),.2,.1); moto(F(62.35),1.3,70,220,.2)
choro(F(62.68),600,1100,.25,.1); choro(F(62.95),900,1200,.25,.08); mosca(F(63.0),1.0,.045); grilo(F(64.05)); grilo(F(64.4))
vuu(5.75,.2,.1); vuu(6.3,.3,.08); baque(21.6,.3); [tapa(27.05,.2),freio(27.1,.3,1300,900,.04)]; pru(32.3,.1)
[poe(34.36,sen(fr,.9)*np.exp(-u(.9)*5),g) for fr,g in((392,.28),(1040,.16),(2170,.08))]; baque(34.36,.5)
moto(56.35,1.25,62,48,.3); poe(56.4,f_(rd(1.2),[150,900],'bp')*np.sin(np.pi*u(1.2)/1.2)**2,.25); pru(57.62,.08)
# voz: copia exata da gravacao ate o silencio depois da ultima palavra (60.95 s); dali em diante o arquivo so tem a vinheta do TikTok
n=int(60.95*SR); voz=np.zeros((N,2)); voz[:n]=v[:n]; G=.97/max(1e-9,np.abs(voz).max()); G=min(G,3.0); voz*=G
e=np.convolve(np.abs(voz).max(1),np.ones(8820)/8820,'same'); amp=np.sqrt(np.convolve((voz**2).mean(1),np.ones(2205)/2205,'same')); efe=np.sqrt(np.convolve((y**2).mean(1),np.ones(2205)/2205,'same'))
y*=(.62-.5*np.clip(e/.045,0,1))[:,None]
lim=np.where(amp>.018,np.minimum(1,amp*.22/np.maximum(efe*(.62-.5*np.clip(e/.045,0,1)),1e-6)),1.); from scipy.ndimage import minimum_filter1d,uniform_filter1d
y*=uniform_filter1d(minimum_filter1d(lim,5300),2600)[:,None]      # efeito nunca chega a menos de 13 dB da voz, nem nas pontas das palavras      # efeito quase some enquanto ha fala
y*=np.minimum(1,(N-np.arange(N))/(.25*SR)).clip(0)[:,None]; m=voz+y; fala=e>.03
print('ganho',round(G,3),'pico',np.abs(m).max(),'voz/efeito dB (na fala)',20*np.log10(np.sqrt((voz[fala]**2).mean())/np.sqrt((y[fala]**2).mean())))
over=np.abs(m).max(1)>.98; print('amostras no limite',over.sum()); m=np.clip(m,-.99,.99)
for nome,x in(('v4',m),('v4-voz',voz),('v4-efeitos',y)):
    w=wave.open(f'build/{nome}.wav','wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(x,-1,1)*32767).astype('<i2').tobytes())
