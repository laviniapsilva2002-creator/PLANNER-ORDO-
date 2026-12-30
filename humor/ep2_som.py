# episodio 2: a gravacao original corre inteira e intacta (so ganho constante); efeitos baixinhos por baixo -> build/ep2.wav ; uso: python3 ep2_som.py original.wav
_b=open('ep1_som.py').read(); _b=_b[:_b.index('for t in(.1,)')].replace('from ep1_dados import D','')
D=124.6; exec(_b)
_c=open('ep1v4_som.py').read(); _c=_c[_c.index('sen=lambda'):_c.index('# ambiente por lugar')]; exec(_c)
def casco(t,g=.3): poe(t,(sen(620,.05)+.6*sen(980,.05))*np.exp(-u(.05)*75),g); poe(t,f_(rd(.05),[300,1500],'bp')*np.exp(-u(.05)*60),g*.5)
def galope(a,b,g=.28,p=.42):
    t=a
    while t<b: [casco(t+k,g) for k in(0,.09,.2)if t+k<b]; t+=p
def relincha(t,d=.8,g=.2): z=u(d); fr=np.interp(z/d,[0,.2,1],[700,1250,480])+90*np.sin(2*np.pi*13*z); f=2*np.pi*np.cumsum(fr)/SR; poe(t,(np.sin(f)+.5*np.sin(2*f)+.25*np.sin(3*f))*env(d,.04,.25)*(.7+.3*np.sin(2*np.pi*13*z)),g)
def bufa(t,g=.2): poe(t,f_(rd(.35),[200,1800],'bp')*env(.35,.03,.2)*(.5+.5*np.abs(np.sin(2*np.pi*16*u(.35)))),g)
def mastiga(a,b,g=.09):
    t=a
    while t<b: poe(t,f_(rd(.09),[900,4000],'bp')*env(.09,.01,.05),g); t+=.38
def late(t,f=420,g=.16): z=u(.13); poe(t,np.sign(np.sin(2*np.pi*np.cumsum(np.linspace(f*1.5,f*.7,len(z)))/SR))*.4*env(.13,.01,.07)+f_(rd(.13),[400,2000],'bp')*env(.13,.01,.08)*.4,g)
def borracha(t,a=300,b=520,d=.25,g=.07): z=u(d); poe(t,np.sin(2*np.pi*np.cumsum(np.linspace(a,b,len(z))+14*np.sin(2*np.pi*24*z))/SR)*env(d,.03,.08),g)
amb=lambda a,b,fx,g:poe(a,f_(rd(b-a),fx,'bp')*env(b-a,.2,.2),g)
amb(0,57.9,[250,1100],.010); amb(57.9,69,[120,700],.012); amb(69,72.55,[2000,6000],.006); amb(72.55,124.4,[120,700],.012)
[passo(.1+k*.37) for k in range(5)]; var(420,180,.14,.2,1.5); [pop(3.05+i*.24,.28) for i in range(3)]; [passo(4.05+k*.28) for k in range(3)]
[toc(t,.22) for t in(5.3,5.8,6.3,6.7)]; var(1200,1200,.09,.16,7.05); vuu(7.38,.25,.2); baque(7.6,.8); poe(7.6,(sen(311,.9)+.6*sen(823,.9))*np.exp(-u(.9)*5),.2); borracha(7.9); borracha(8.7,420,300); pru(8.35,.14); [passo(10.0+k*.28,.25) for k in range(2)]
[passo(10.6+k*.37,.25) for k in range(7)]; var(300,900,.5,.1,13.1); [plof(13.4+k*.3,.2) for k in range(4)]; freio(13.4,.7,900,500,.04)
[casco(14.7+k*.3,.12) for k in range(6)]; pru(15.7,.08); vuu(16.45,.2,.16); sino(16.6,(1568,2093),.05)
for f in(98,147,196): poe(17.08,sen(f,1.5)*env(1.5,.3,.6),.07)
sino(17.4,(784,988,1175,1568),.08); vuu(17.72,.18,.2); bufa(18.0,.14); sino(18.95,(2637,3136),.06); vuu(19.5,.25,.16); vuu(20.02,.2,.14); poe(20.4,sen(196,.5)*np.exp(-u(.5)*6),.12)
vuu(21.75,.3,.18); plof(22.1,.35); baque(22.2,.2); [poe(22.85+k*.08,sen(1900,.02)*np.exp(-u(.02)*150),.05) for k in range(14)]; borracha(24.0,500,900,.4,.06); borracha(24.8,700,1100,.9,.05)
[tapa((np.pi/2+k*np.pi)/13,.3) for k in range(108,113)]; mastiga(27.4,30.0)
[toc(28.9+k*.48,.1) for k in range(8)]; plast(30.15,.3,.1); [plast(30.9+k*.48,.15,.05) for k in range(4)]; bufa(32.0,.16); mastiga(32.4,33.0); borracha(33.2,300,900,.3,.08); borracha(34.25,900,600,.4,.07); pru(34.4,.07)
[casco(35.0+k*.3,.12) for k in range(3)]; [bufa(35.95+k*.33,.13) for k in range(2)]; [sino(36.68+k*.33,(1047,1319,1568),.05) for k in range(3)]; bufa(37.75,.12)
plast(37.92,.2,.1); [toc(38.15+k*.2,.1) for k in range(9)]; [passo(40.1+k*.37,.25) for k in range(2)]
relincha(41.44,.75,.26); baque(41.44,.6); poe(42.1,f_(rd(1.1),[300,1500],'bp')*np.linspace(0,1,int(1.1*SR))*env(1.1,.1,.03),.05); [poe(42.2+k*.09,sen(1800,.02)*np.exp(-u(.02)*150),.04) for k in range(11)]
galope(43.4,47.5,.34); relincha(43.4,.6,.13); vuu(44.84,.3,.2); borracha(46.08,600,1200,1.2,.05)
galope(47.6,57.85,.24); [passo(47.62+k*np.pi/16,.2) for k in range(52)]; choro(49.65,700,1000,.8,.07); choro(50.64,800,1300,1.0,.08); relincha(51.85,.7,.13)
for t,f in((52.98,420),(53.15,520),(53.6,350),(54.1,600),(54.4,420),(54.9,350),(55.05,420),(55.2,430),(55.48,600),(55.65,620),(55.92,340),(56.1,350),(56.6,420),(56.9,600),(57.2,350),(57.5,430)): late(t,f)
moto(56.4,1.4,55,80,.16); var(330,330,.25,.13,57.0)
freio(58.05,.3); baque(58.35,.8); tapa(58.35,.3); borracha(58.5,500,250,.4,.07); poe(58.85,f_(rd(1.3),[2500,8000],'bp')*env(1.3,.2,.4),.05); pop(59.27,.2); vuu(61.94,.18,.14); vuu(62.7,.15,.12); vuu(63.96,.15,.12)
borracha(65.9,500,900,.4,.05); late(68.2); late(68.5,340)
sino(69.0,(1047,1047,1319,1568),.1); poe(69.0,f_(rd(.12),[1500,8000],'bp')*env(.12),.15); pru(69.6,.09); pru(71.2,.09); pru(72.1,.09)
[toc(72.55+k*.16,.2) for k in range(6)]; [poe(a,f_(rd(.05),[2500,9000],'bp')*np.exp(-u(.05)*60),.2) for a in(73.5,74.1)]; [poe(72.8+k*.21,f_(rd(.04),[2000,7000],'bp')*env(.04,.005,.02),.07) for k in range(12)]; mosca(73.0,1.4,.02); mastiga(73.4,75.3,.07)
poe(76.6,f_(rd(.65),[500,2200],'bp')*env(.65,.3,.2),.08); vuu(77.34,.15,.1); grilo(79.45); grilo(79.8); borracha(80.3,160,260,1.5,.06); freio(82.0,.25,500,650,.025); grilo(83.3); grilo(83.75); grilo(85.45); grilo(85.8); pru(85.6,.08); [tapa(86.45+k*.35,.1) for k in range(5)]
[plof(89.25,.3)]; vuu(90.05,.35,.16); vuu(90.95,.12,.2); baque(91.1,.8); tapa(91.1,.3); borracha(91.3,650,250,.7,.07); sino(92.2,(1568,2093),.05)
[casco(93.6+k*.25,.2) for k in range(5)]; relincha(94.8,.85,.22); bufa(96.9,.12)
pop(97.95,.25); [passo(97.95+k*.26,.2) for k in range(11)]; plof(98.8,.3); baque(99.8,.2); mastiga(98.95,99.8); mastiga(99.95,100.95)
vuu(101.0,.6,.12); moto(101.3,2.05,62,70,.09); [toc(101.4+k*.2,.07) for k in range(10)]; baque(103.35,.35); sino(103.45,(784,988,1175,1568),.08); vuu(104.15,.15,.14); baque(105.65,.3)
vuu(106.44,.15,.1); vuu(108.24,.15,.12); vuu(111.72,.15,.12); vuu(112.74,.12,.14); vuu(113.24,.12,.14); sino(112.8,(2637,),.07); poe(113.3,f_(rd(.3),[2500,8000],'bp')*env(.3,.05,.1),.06)
[vuu(114.1+k*.33,.16,.15) for k in range(6)]; var(500,300,.2,.1,115.3); choro(115.1,600,450,.6,.05); vuu(116.0,.15,.12); baque(117.45,.4)
# final mudo: aqui nao ha voz, os efeitos contam a piada
[passo(118.7+k*.39,.4) for k in range(6)]; [borracha(118.75+k*.39,240,300,.14,.06) for k in range(6)]; plast(120.0,.25,.18); pop(120.05,.4); vuu(121.05,.4,.26); baque(121.5,.6); bufa(121.55,.22); relincha(121.75,.55,.13)
t=122.25
while t<124.3: casco(t,.3*(1-(t-122.2)/3)); casco(t+.14,.22*(1-(t-122.2)/3)); t+=.29
[late(a,f,.13) for a,f in((122.45,420),(122.7,560),(123.0,420))]; borracha(122.3,620,220,1.4,.06); grilo(123.0); grilo(123.35); plof(123.95,.3)
voz=np.zeros((N,2)); n=min(N,len(v)); voz[:n]=v[:n]; G=.93; voz*=G; y[:int(118.6*SR)]*=2.2
_d=open('ep1v4_som.py').read(); _d=_d[_d.index("e=np.convolve"):_d.index("over=")]; exec(_d.replace('amp>.018','amp>.0035').replace('1e-6)),1.)','1e-6)),1.); lim[int(118.6*SR):]=1'))
_r=np.sqrt(np.convolve((y**2).mean(1),np.ones(2205)/2205,'same')); y*=uniform_filter1d(minimum_filter1d(np.minimum(1,np.where(np.arange(N)<118.6*SR,.06,.2)/np.maximum(_r,1e-6)),5300),2600)[:,None]; m=voz+y   # teto: nenhum susto nas pausas
print('acima do teto:',(np.abs(m).max(1)>.985).sum()); ex=np.maximum(0,np.abs(m)-.985)/np.maximum(np.abs(y),1e-9); k=1-uniform_filter1d(np.maximum(0,minimum_filter1d(-ex.clip(0,1).max(1),600)*-1),300); y*=k[:,None]; m=np.clip(voz+y,-1,1)
for nome,x in(('ep2',m),('ep2-voz',voz),('ep2-efeitos',y)):
    w=wave.open(f'build/{nome}.wav','wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(x,-1,1)*32767).astype('<i2').tobytes())
