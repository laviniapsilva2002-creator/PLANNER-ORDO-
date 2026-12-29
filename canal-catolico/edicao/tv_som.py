# Trilha do piloto SANTIDADE.COM TV: tudo original, por sintese
import json,re
E_=json.loads(re.search(r'\{.*\}',open('edicao/tv-tempos.js').read()).group()); f_=open('edicao/sons_cena.py').read(); exec(f_[:f_.index('# musica:')].replace('D=37.0',f"D={E_['D']}")); EV=E_
def saw(f,d,dec=5,v=.3): n=int(d*SR); t=np.arange(n)/SR; x=sum(np.sin(2*np.pi*f*h*t)/h for h in range(1,9))*env(n,.005,dec); return x*v
def bumbo(t,v=.4): n=int(.2*SR); u=np.arange(n)/SR; som(t,np.sin(2*np.pi*(50*u+10*(1-np.exp(-u*30))))*np.exp(-u*15),v)
def caixa_(t,v=.2): n=int(.17*SR); u=np.arange(n)/SR; som(t,lp(rg.normal(size=n),2)*np.exp(-u*24)+.5*np.sin(2*np.pi*190*u)*np.exp(-u*30),v)
def prato(t,v=.05,d=120): som(t,np.diff(rg.normal(size=2400))*np.exp(-np.arange(2399)/SR*d),v)
def acorde(t,fs,d,v=.05,dec=3): [som(t,saw(f*k,d,dec),v,p) for f in fs for k,p in((.997,-.5),(1.003,.5))]
def groove(a,b,bpm,v=1):
    bt=60/bpm; pr=[(261.6,329.6,392),(349.2,440,523.3),(220,261.6,329.6),(196,246.9,293.7)]; k=0; t=a
    while t<b-.05:
        c=pr[(k//4)%4]; (bumbo if k%2==0 else caixa_)(t,(.34 if k%2==0 else .17)*v); prato(t,.05*v); prato(t+bt/2,.07*v,60)
        if k%2==0: bumbo(t+bt*.75*2,.2*v) if t+bt*1.5<b else None
        som(t,saw(c[0]/4,bt*.45,5),.32*v); som(t+bt/2,saw(c[0]/4,bt*.4,7),.26*v)
        if k%4 in(0,1): acorde(t+(bt/2 if k%4 else 0),c,bt*.7,.055*v,6)
        som(t+bt/2,nota(c[(k*2)%3]*2,.3,9,(1,.5,.3,.2)),.06*v,(-.4,.4)[k%2]); t+=bt; k+=1
# quarto: musica baixinha
i=0
while i*.577<EV['glitch']-.1:
    som(i*.577,nota((392,329.6,440,392)[i%4],.5,6,(1,.3,.1)),.05); som(i*.577,nota((130.8,110,87.3,98)[(i//4)%4],.5,5),.07); i+=1
for k,f in enumerate((659,880,1319)): som(EV['notif']+k*.09,nota(f,.6,6,(1,.4,.15)),.12)
som(EV['nao'],nota(196,.25,14,(1,.7,.5)),.12); click(EV['clk']); som(EV['clk']+.02,nota(1047,.3,10),.1)
# interferencia e carregamento
t=EV['glitch']
while t<EV['suga']+.3:
    n=int(rg.uniform(.05,.16)*SR); q=int(rg.integers(6,40)); x=np.repeat(rg.normal(size=n//q+1),q)[:n]; som(t,x*np.hanning(n)**.3,rg.uniform(.05,.11),rg.uniform(-.6,.6)); t+=rg.uniform(.13,.42)
n=int((EV['suga']-EV['glitch'])*SR); u=np.arange(n)/SR; som(EV['glitch'],np.sin(2*np.pi*60*u)*(1+.5*np.sin(2*np.pi*120*u))*np.minimum(1,u/.4),.06)
for k in range(18): b=EV['barra']+.2+k*(EV['cem']-EV['barra']-.2)/18; som(b,nota(440*2**(k/12),.08,28,(1,.6,.4,.3)),.07)
for k in range(12): som(EV['barra']+.1+k*.07,np.sign(np.sin(2*np.pi*rg.choice((980,1180,1650,2100))*np.arange(int(.06*SR))/SR))*np.hanning(int(.06*SR)),.022)
for k,f in enumerate((523,659,784,1047)): som(EV['cem']+k*.05,nota(f,.4,8,(1,.4)),.1)
# tunel
d=EV['vin']-EV['suga']; n=int(d*SR); u=np.linspace(0,1,n); som(EV['suga'],np.sin(2*np.pi*np.cumsum(120+1500*u**2.4)/SR)*u*(.7+.3*np.sin(2*np.pi*11*u*d)),.13); vento(EV['suga']-.2,d+.2); vento(EV['suga']+.4,d-.4)
# abertura: tema proprio (sol la do mi / re do la do)
v0=EV['vin']; bumbo(v0,.55); prato(v0,.16,7); groove(v0,EV['est']-.15,138,.95); q=60/138
mel=[(0,392),(.5,440),(1,523.3),(2,659.3),(3,587.3),(3.5,523.3),(4,440),(5,523.3),(6,659.3),(6.5,784),(7,880),(7.5,1046.5)]
for b,f in mel: som(v0+b*q,saw(f,.42,4),.085,-.15); som(v0+b*q,nota(f*2,.4,6,(1,.3)),.05,.2)
som(v0+.5,nota(90,.3,12),.5); som(v0+.95,nota(1568,.9,4,(1,.5,.2)),.12); som(v0+1.55,nota(65,.4,9),.6); caixa_(v0+1.55,.3); prato(v0+1.55,.16,8)
for k in range(12): tecla(v0+1.85+k*.065)
click(EV['tvclk']); vento(EV['tvclk']+.05,.65)
# estudio
prato(EV['est'],.15,7); groove(EV['est'],EV['enc']-.1,116,.62)
for c in('ca','ch','geral'): vento(EV[c]-.12,.25)
for c in('ca','ch'): som(EV[c]+.22,nota(587,.25,14,(1,.5)),.12); som(EV[c]+.36,nota(880,.35,10,(1,.5)),.12)
for k,c in enumerate(('q1','q2','q3','q4')): vento(EV[c]-.05,.25,0); som(EV[c]+.12,nota((523,587,659,784)[k],.5,7,(1,.5,.25)),.13)
# plateia sintetica no riso final do estudio
n=int(1.5*SR); x=np.zeros(n)
for _ in range(260): a=int(rg.uniform(0,1.3)*SR); m=int(.012*SR); x[a:a+m]+=rg.normal(size=m)*np.exp(-np.arange(m)/SR*300)*rg.uniform(.3,1)
som(EV['ri']-.1,lp(x,3)*np.hanning(n)**.5,.22)
# encerramento
e0=EV['enc']; prato(e0,.15,7)
for b,f in((0,523.3),(.4,659.3),(.8,784)): som(e0+b,saw(f,.5,4),.08); som(e0+b,nota(f/2,.6,4),.12)
acorde(e0,(261.6,329.6,392),1.2,.05,2)
for c,f in(('c3',659),('c2',659),('c1',988)): som(EV[c],nota(f,.4,7,(1,.6,.3)),.2); bumbo(EV[c],.35)
o=EV['off']; n=int(.45*SR); u=np.arange(n)/SR; som(o,np.sin(2*np.pi*np.cumsum(2400*np.exp(-u*9)+60)/SR)*np.exp(-u*5),.18); som(o,nota(60,.3,14),.4)
b=EV['volta']; som(b,nota(70,.35,11),.55); som(b+.02,lp(rg.normal(size=int(.15*SR)),6)*np.exp(-np.arange(int(.15*SR))/SR*25),.3)
for k,f in enumerate((392,494,587,784)): som(b+1.3+k*.11,nota(f,.9,3.5,(1,.3)),.1)
for k in range(5): som(b+1.95+k*.13,nota((784,880)[k%2],.12,16,(1,.3)),.06)
T_=np.arange(len(out))/SR; out*=np.interp(T_,[0,.1,EV['D']-.6,EV['D']],[0,1,1,0])[:,None]; x=np.tanh(out[:N]*1.15); x/=max(1,abs(x).max()/.93)
print('nivel por trecho',{k:round(float(np.sqrt((x[int(a*SR):int(b*SR)]**2).mean())),3) for k,(a,b) in dict(quarto=(0,3.4),glitch=(3.5,6),tunel=(6,7.4),abertura=(7.4,11.2),estudio=(11.2,22.9),fim=(22.9,26.2),volta=(26.7,29.5)).items()})
w=wave.open('edicao/build/tv.wav','wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x*32767).astype('<i2').tobytes())
