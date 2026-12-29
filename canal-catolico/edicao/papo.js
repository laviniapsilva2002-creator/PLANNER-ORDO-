// Episodio "Tenho fe, mas nao vou a missa" (Papo Reto). Tempos de papo_tempo.py; pecas em tv-base.js, motor em tv-motor.js
const TV=Math.round((A[2]-1.35)*30)/30,V0=TV-2.6,VIN=V0,TUN=V0,CLI=-9,OFF=1e9,VOL=1e9,FIM=1e9,SAI=A[10]-.35;
const RE='#ff4a5e',GR='#22c77a',OR='#ffc21a',BZ='#d98a3a';
const xis=(x,y,s)=>pa(`M${x-s},${y-s}L${x+s},${y+s}M${x+s},${y-s}L${x-s},${y+s}`,'none',OU,s*.95)+pa(`M${x-s},${y-s}L${x+s},${y+s}M${x+s},${y-s}L${x-s},${y+s}`,'none','#fff',s*.55);
const certo=(x,y,s)=>[[OU,.95],['#fff',.55]].map(([c,k])=>pa(`M${x-s*1.1},${y+s*.05}L${x-s*.3},${y+s*.85}L${x+s*1.1},${y-s*.75}`,'none',c,s*k)).join('');
const custodia=(x,y,s,t)=>g(`translate(${x} ${y}) scale(${s*(1+.02*Math.sin(t*2))})`,Array.from({length:24},(_,i)=>pa(i%2?'M-13,-190L0,-280L13,-190Z':'M-16,-190L0,-320L16,-190Z',YE,OU,6,`transform="rotate(${i*15})"`)).join('')+ci(0,0,200,YE,OU,10)+ci(0,0,150,'#fffdf4',OU,8)+pa('M0,-80V80M-56,-24H56','none','#d8b060',14)+pa('M-34,196H34L24,360H-24Z',YE,OU,9)+pa('M-130,420C-110,350 -60,348 0,348C60,348 110,350 130,420Z',YE,OU,10));
const CZ='#0b0b10',fundoC=(k=1)=>rr(-200,-200,1480,2400,'#17171d')+`<defs><radialGradient id="ng" cx=".5" cy=".3" r=".7"><stop offset="0" stop-color="#6a6a76"/><stop offset="1" stop-color="#17171d"/></radialGradient></defs>`+rr(-200,-200,1480,2400,'url(#ng)','',0,0,`opacity="${.75*k}"`);
const chao=(y=1230)=>rr(-200,y,1480,900,'#0b0b10');
const igreja=(t,u=0,o={})=>{const c=o.c||'#fffaf2',d='#d8344a';let r=pa('M110,1300V760H250V1300Z','#e8dcf4',OU,10)+pa('M830,1300V760H970V1300Z','#e8dcf4',OU,10)+pa('M95,765L180,610L265,765ZM815,765L900,610L985,765Z',d,OU,10)+pa('M240,1300V720L540,480L840,720V1300Z',c,OU,12)+pa('M205,745L540,475L875,745','none',d,34)+cruz(540,400,120,YE)+ci(540,745,72,'#2346d8',OU,10)+Array.from({length:8},(_,i)=>pa(`M540,745L${540+66*Math.cos(i*Math.PI/4+.39)},${745+66*Math.sin(i*Math.PI/4+.39)}`,'none',i%2?PK:YE,9)).join('')+ci(540,745,20,YE,OU,5)+[180,900].map(x=>pa(`M${x-28},960V880Q${x},840 ${x+28},880V960Z`,CY,OU,7)).join('');
 r+=pa('M410,1300V1030C410,860 670,860 670,1030V1300Z','#fff0a8',OU,12)+(u>0?pa(`M415,1300L${415-190*u},1420H${665+190*u}L665,1300Z`,'#ffe98a','',0,`opacity="${.75*u}"`)+cruz(540,1090,90*u+1,'#ffb52e'):'');const k=1-.78*u,P_=pa('M0,1294V1030C0,930 60,905 124,902V1294Z','#8a4a22',OU,9)+ci(104,1120,9,YE,OU,4)+pa('M30,1010V1260M78,960V1260','none','#6a3414',7);return r+g(`translate(416 0) scale(${k} 1)`,P_)+g(`translate(664 0) scale(${-k} 1)`,P_)};

const AZN='#12205c';
const bola=(x,y,w_,h,s,z,c=CR,dx=-1)=>rr(x-w_/2,y-h/2,w_,h,c,40,OU,9)+pa(`M${x+dx*w_*.28},${y+h/2-5}L${x+dx*w_*.4},${y+h/2+62}L${x+dx*w_*.12},${y+h/2-5}Z`,c,OU,9)+pa(`M${x+dx*w_*.27},${y+h/2-9}H${x+dx*w_*.13}`,'none',c,14)+s.map((l,i)=>T(x,y+z*.28+(i-(s.length-1)/2)*z*1.05,l,z,OU,{f:MO,w:800})).join('');
const frase=t=>pop(t,.1,540,340,bola(540,330,900,270,['“Eu tenho fé, mas não','preciso ir à missa.”'],64));
const telaP=t=>rr(0,0,796,536,'#ff6a1a')+raios(t,398,268,'#ffb52e',14,.35)+g(`translate(398 268) scale(${1+.015*Math.sin(t*4)}) rotate(-3)`,T(0,-20,'PAPO',210,'#fff',{f:BW,s:OU,sw:34})+T(0,180,'RETO',210,'#35e0f0',{f:BW,s:OU,sw:34}));
const telaB=(s,z,c='#7a35d0')=>t=>rr(0,0,796,536,c)+raios(t,398,268,'#fff',12,.08)+g('translate(398 190)',bola(0,0,690,270,s,z,CR,-1));
const telaT=(a,b,c,d=YE)=>t=>rr(0,0,796,536,c)+raios(t,398,268,'#fff',12,.12)+T(398,220,a,96,'#fff',{f:BW,s:OU,sw:18})+T(398,360,b,118,d,{f:BW,s:OU,sw:22});
// silhueta simples; luz = chama na mao
const sil=(x,y,s,c=CZ,o=1)=>g(`translate(${x} ${y}) scale(${s})`,ci(0,-28,46,c)+pa('M-84,190C-92,90 -60,34 0,34C60,34 92,90 84,190Z',c),o);
const g49=(t,t0,f=()=>[0,1,'#0b0b10'])=>Array.from({length:49},(_,i)=>{const x=162+(i%7)*126,y=420+Math.floor(i/7)*118,q=t0+i*.018,[dy,o,c]=f(i);return t<q?'':sil(x,y+dy,.56,c,o)}).join('');
const abre=t=>{const q=w(1,'morreram')-.1,u=cl((t-q)/.7);return fundoC(.8)+ci(540,780,620,`rgba(255,196,80,${.42*(1-u*.7)})`)+g49(t,A[1]-.1,i=>[0,1,u>R(i)*.8?'#17171d':'#5a3a1a'])+T(540,300,'49 pessoas',118,'#ffe9a0',{f:BW,o:cl((t-A[1])/.2)})+(t>w(1,'sem')-.1?et(t,w(1,'sem')-.1,1290,'por causa da missa',YE,88):'')};
// quarto: rezar sozinho
const quarto=(t,q0)=>rr(-60,-300,1200,2400,'#3a2a8a')+rr(-60,1010,1200,1100,'#241a5a')+rr(610,330,300,350,'#ffe9a0',12,OU,11)+pa('M760,330V680M610,505H910','none',OU,11)+ci(840,410,34,'#fff',OU,6)+pa('M610,680L300,1240H760L910,680Z','#ffe9a0','',0,'opacity=".16"')+rr(60,860,470,170,'#ff3f9e',22,OU,11)+rr(60,800,130,130,'#fff',26,OU,10)+rr(40,1000,510,50,'#8a4a22',10,OU,9)
 +g('translate(660 850)',pa('M-70,300C-90,170 -60,60 10,60C80,60 96,150 84,220L150,240Q170,300 130,300Z','#2f9a66',OU,10)+ci(6,0,62,'#d9a27a',OU,9)+pa('M-58,-6C-64,-84 74,-88 68,-14C40,-40 0,-44 -20,-30C-30,-10 -44,0 -58,-6Z','#4a2c1a',OU,8)+pa('M-60,150L-130,90','none',OU,48)+pa('M-60,150L-130,90','none','#2f9a66',30)+pa('M-122,104C-150,80 -150,40 -140,16C-126,30 -112,70 -104,92Z','#d9a27a',OU,7))+cruz(300,470,170,YE);
const mt=t=>raios(t,540,620,YE,16,.18)+g(`translate(540 620) scale(${2+.03*Math.sin(t*2)})`,busto('jesus'))+et(t,w(3,'rezar',2)-.1,1060,'“entra no teu quarto e reza”',CR,72)+T(540,1190,'Mateus 6,6',64,YE,{s:OU,sw:9});
// Ultima Ceia
const apo=(x,y,i)=>{const s=['#d9a27a','#c48a64','#e2b08c','#b98058'][i%4],h=['#4a2c1a','#e8e2f0','#2a1a14','#7a4a22'][(i*3)%4],r=['#a8324a','#2f9a66','#2346d8','#ff8420','#8a3fb0','#c9780a'][(i*5)%6];return g(`translate(${x} ${y}) scale(.92)`,pa('M-62,150C-66,70 -44,42 0,42C44,42 66,70 62,150Z',r,OU,7)+ci(0,0,42,s,OU,7)+pa('M-40,6C-40,52 -18,66 0,68C18,66 40,52 40,6C24,20 -24,20 -40,6Z',h,OU,5)+pa('M-44,-2C-50,-60 50,-60 44,-2C24,-26 -24,-26 -44,-2Z',h,OU,6)+ci(-14,-6,4.5,OU)+ci(14,-6,4.5,OU))};
const calice=(x,y,s)=>g(`translate(${x} ${y}) scale(${s})`,pa('M-46,-90H46C46,-20 20,0 0,2C-20,0 -46,-20 -46,-90Z',YE,OU,8)+pa('M-9,0H9V44H-9Z',YE,OU,6)+pa('M-42,70Q0,34 42,70Z',YE,OU,8)+pa('M-28,-76V-50','none','#fff',8));
const pao=(x,y,s)=>g(`translate(${x} ${y}) scale(${s})`,`<ellipse rx="70" ry="34" fill="#d98a3a" stroke="${OU}" stroke-width="8"/>`+pa('M-34,-14L-20,10M0,-20V6M30,-14L20,10','none','#8a4a1a',7));
const ceia=t=>{const q=w(3,'fazei')-.1;let r=rr(-60,-300,1200,2400,'#4a2a1a')+rr(-60,-300,1200,1250,'#7a4a2a')+[180,540,900].map(x=>rr(x-90,300,180,300,'#2a3a8a',90,OU,10)).join('')+ci(540,600,300,'#ffe9a044');
 r+=[0,1,2,3,4,5].map(i=>apo(78+i%3*136+(i>2?492:0),720,i)).join('')+[0,1,2,3,4,5].map(i=>apo(128+i%3*136+(i>2?506:0)-(i<3?22:0),830,i+6)).join('')+g('translate(540 700) scale(1.06)',busto('jesus'));
 r+=rr(-60,930,1200,90,'#fff',0,OU,10)+rr(-60,1020,1200,300,'#e8e0f4',0,OU,8)+Array.from({length:9},(_,i)=>pa(`M${60+i*120},1024V1310`,'none','#c9bce0',6)).join('')+calice(660,930,1.05)+pao(420,935,1.1)+pao(180,950,.7)+pao(900,950,.7);
 return r+et(t,w(3,'Última')-.1,250,'Última Ceia',YE,110)+et(t,q,1130,'“fazei isto em memória de mim”',CR,68)+(t>q+.4?pop(t,q+.4,540,1232,T(540,1250,'Lucas 22,19',58,OU)):'')};
// missa nao e show
const show=t=>{const q=w(5,'nota')-.15;let r=rr(-60,-300,1200,2400,'#3a0a4a')+pa('M200,-100L-100,1300H420ZM880,-100L660,1300H1180Z','#ffd02e22')+rr(140,380,800,560,'#ff3f9e',40,OU,12)+T(540,520,'QUE NOTA?',110,'#fff',{f:BW,s:OU,sw:20});
 for(let i=0;i<5;i++)r+=est5(260+i*140,700,64,t>A[5]+.15+i*.13?YE:'#7a1a5a',8);r+=T(540,870,'avalie a apresentação',58,'#fff');return r+(t>q?g(`translate(540 660) rotate(-6) scale(${2-1*back((t-q)/.25)})`,pa('M-330,-230L330,230M330,-230L-330,230','none',OU,96)+pa('M-330,-230L330,230M330,-230L-330,230','none',RE,62),cl((t-q)/.07)):'')+et(t,A[5]+.02,230,'missa não é show',CR,100)};
const est5=(x,y,r,c,sw=9)=>{let d='';for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,q=i%2?r*.45:r;d+=(i?'L':'M')+(x+q*Math.cos(a)).toFixed(1)+','+(y+q*Math.sin(a)).toFixed(1)}return pa(d+'Z',c,OU,sw)};
const altar=(s='')=>rr(120,990,840,60,'#fff',8,OU,10)+rr(180,1050,720,230,'#e8dcf4',6,OU,10)+cruz(540,1165,120,YE)+pa('M120,1050L160,1110H920L960,1050Z','#fff',OU,8)+[230,850].map(x=>rr(x-16,860,32,130,'#fffdf0',6,OU,7)+pa(`M${x},856C${x-18},836 ${x-10},816 ${x},796C${x+10},816 ${x+18},836 ${x},856Z`,'#ffb52e',OU,5)).join('')+s;
const hostia=(x,y,r)=>ci(x,y,r,'#fffdf4',OU,9)+pa(`M${x},${y-r*.55}V${y+r*.55}M${x-r*.4},${y-r*.15}H${x+r*.4}`,'none','#d8b060',r*.1);
const sacri=t=>{const q=w(5,'Eucaristia')-.1,v=w(5,'verdade')-.35,u=io((t-q)/.8);return raios(t,540,560,'#ffe9a0',18,.1+.2*u)+pa('M500,300H580V430H700V505H580V850H500V505H380V430H500Z','#8a4a22',OU,10,`opacity="${1-.75*u}"`)+altar(calice(540,920,1.25))+g(`translate(0 ${120*(1-u)})`,ci(540,590,190*u,'#fff2b088')+hostia(540,590,130),u)+(t<q?et(t,w(5,'sacrifício')-.08,230,'o sacrifício de Cristo',YE,92):et(t,q,230,'Eucaristia',YE,110))+et(t,v,1330,'Ele está ali DE VERDADE',CR,82)};
const quem=t=>{const q=w(5,'diante')-.1,u=io((t-q)/.7);return raios(t,540,640,YE,18,.12+.2*u)+hostia(540,640,330)+g(`translate(540 640) scale(${2.15})`,busto('jesus'),u)+et(t,q+.5,1080,'JESUS',YE,130)};
// ---------- Abitene, ano 304
const abit=[1171,1294];
const lei=t=>{const q=w(6,'morte')-.35;return fundoC(.7)+pop(t,w(6,'No')-.1,540,720,g('rotate(-2 540 720)',rr(170,330,740,800,'#e8d8b0',8,OU,12)+rr(130,290,820,80,'#c9b080',36,OU,10)+rr(130,1090,820,80,'#c9b080',36,OU,10)+T(540,520,'ANO 304',118,'#4a2a10',{f:BW})+T(540,660,'proibido',92,'#4a2a10')+T(540,760,'celebrar a missa',92,'#4a2a10')))+(t>q?g(`translate(540 950) rotate(-7) scale(${2-back((t-q)/.25)})`,rr(-330,-70,660,140,'#ffffff00',14,'#b8202e',12)+T(0,24,'PENA DE MORTE',68,'#b8202e',{f:BW}),cl((t-q)/.07)):'')};
const casa=t=>{const q=w(6,'reunidos')-.1,k=w(6,'presos')-.1,u=io((t-k)/1.6);return fundoC(.5)+ci(150,480,66,'#e8e4da')+pa('M180,1150V700L540,470L900,700V1150Z','#26262e',CZ,14)+pa('M140,720L540,455L940,720','none',CZ,40)+rr(330,760,420,250,t>q?'#ffd98a':'#4a4438',10,CZ,12)+(t>q?`<clipPath id="jn"><rect x="336" y="766" width="408" height="238"/></clipPath><g clip-path="url(#jn)">`+sil(390,900,.7)+sil(480,890,.7)+sil(600,890,.7)+sil(690,900,.7)+hostia(540,820,28)+'</g>':'')+pa('M540,760V1010M330,885H750','none',CZ,10)+chao(1150)
 +[-1,1].map(s=>[0,1].map(i=>{const x=540+s*mix(760+i*130,390+i*110,u);return pa(`M${x+s*-54},1200V640`,'none',CZ,14)+pa(`M${x+s*-54-16},650L${x+s*-54},590L${x+s*-54+16},650Z`,'#9a9aa6',CZ,5)+sil(x,900,1.3,'#08080c')+pa(`M${x-50},862Q${x},790 ${x+50},862M${x},826V780`,'none','#8a3a3a',16)}).join('')).join('')+et(t,k+.2,300,'presos num domingo','#e8e4da',88)};
const juiz=t=>{const q=w(7,'Emérito')-.15,u=io((t-q)/.5);return fundoC(.9)+rr(60,900,330,260,'#33333c',6,CZ,10)+pa('M40,900H410','none',CZ,30)+sil(225,740,1.25)+pa('M180,680Q225,640 270,680','none','#c9a24a',14)+[0,1,2,3,4].map(i=>i==1?'':sil(560+i*112,840+(i%2)*30,1,'#33333e')).join('')+(u>0?ci(672,790,230*u,'#ffe9a033'):'')+sil(672,820,1+.18*u,u>.5?'#ffd98a':'#33333e')+chao(1080)+(t<q?et(t,A[7]+.1,360,'“por que desobedeceram?”','#e8e4da',84):et(t,q,360,'Emérito',YE,120))};
const resp=t=>{const q=w(7,'Sem')-.1;return fundoC(.35)+ci(540,720,560,'#ffb52e1c')+T(540,560,'“Sem o domingo,',90,'#ffe9a0',{f:BW,o:cl((t-q)/.25)})+T(540,730,'não podemos',104,'#ffe9a0',{f:BW,o:cl((t-w(7,'não')+.1)/.25)})+T(540,900,'viver.”',170,'#fff',{f:BW,o:cl((t-w(7,'viver')+.1)/.25)})+T(540,1060,'Sine dominico non possumus',62,'#c9c4d8',{o:cl((t-w(7,'viver')-.2)/.4)})};
const luzes=t=>{const q=w(7,'mortos')-.25,d=Math.max(0,t-q);return fundoC(.5)+(d>0?ci(540,420,200+d*260,'#ffe9a022'):'')+g49(t,-1,i=>[0,1-.75*cl(d/.5),'#0b0b10'])+(d>0?Array.from({length:49},(_,i)=>{const x=162+(i%7)*126,y=400+Math.floor(i/7)*118,v=out(d/1.6);return ci(x+(540-x)*.25*v,y-v*(260+R(i)*200),26,'#ffe9a033')+ci(x+(540-x)*.25*v,y-v*(260+R(i)*200),10,'#fff2b0')}).join(''):'')+T(540,1330,'49 mártires',108,'#ffe9a0',{f:BW,o:cl(d/.4)})};
const telaC=t=>{let r=rr(0,0,796,536,'#5a6a9a');for(let i=0;i<34;i++){const y=((R(i)*560+t*620)%600)-40,x=R(i+40)*820;r+=pa(`M${x},${y}l-12,44`,'none','#bfe0ff',6)}return r+g('translate(398 230) scale(1.25)',pa('M0,-120V120Q0,160 40,160T80,124','none',OU,22)+pa('M0,-120V120Q0,160 40,160T80,124','none','#c9c4d8',9)+pa('M-190,20C-190,-150 190,-150 190,20Q160,-14 126,20Q96,-14 63,20Q32,-14 0,20Q-32,-14 -63,20Q-96,-14 -126,20Q-160,-14 -190,20Z','#ff3f9e',OU,10)+pa('M-63,20C-60,-70 -20,-104 0,-108C20,-104 60,-70 63,20','none',OU,6))+T(398,492,'“ah, choveu...”',84,'#fff',{s:OU,sw:12})};
const cic=t=>pop(t,w(9,'faltar')-.12,540,720,rr(110,310,860,820,'#12052a66',26)+rr(100,296,860,820,'#fff6dc',26,OU,10)+rr(100,296,860,140,'#2346d8',26,OU,10)+T(530,396,'O QUE A IGREJA ENSINA',82,'#fff')+texto(t,160,560,750,'Faltar à missa de domingo de propósito, sem motivo sério, *é pecado grave.*',74,{t1:w(9,'pecado')-.15,t2:w(9,'grave')+.2,mc:'#ffb0b8',lh:1.34})+T(530,1070,'resumo do Catecismo, 2181',44,'#8a6a4a'));
const cartao=(t,t0,y,ic,s,ok)=>pop(t,t0,540,y,rr(110,y-135,860,270,'#fff',36,OU,11)+g(`translate(270 ${y})`,ic)+T(400,y+28,s,86,OU,{a:'start'})+g(`translate(880 ${y})`,ci(0,0,56,ok?GR:RE,OU,9)+(ok?certo(0,0,20):xis(0,0,20))));
const icT=g('rotate(38)',rr(-22,-96,44,150,'#fff',22,OU,9)+ci(0,62,36,RE,OU,9)+rr(-9,-40,18,90,RE,8)),icB=ci(0,0,78,'#ffd8b8',OU,9)+pa('M-6,-78C10,-104 34,-92 22,-72','none','#7a4a22',10)+ci(-26,-8,7,OU)+ci(26,-8,7,OU)+ci(0,30,24,PK,OU,7)+ci(0,30,9,'#fff'),icS=rr(-96,-6,192,60,'#7a35d0',16,OU,9)+rr(-96,-40,64,52,'#fff',14,OU,8)+ci(-46,-22,30,'#d9a27a',OU,7)+T(40,-40,'Zz',90,OU);
const motivos=t=>cartao(t,w(9,'Doença')-.1,430,icT,'doença',1)+cartao(t,w(9,'cuidar')-.1,740,icB,'bebê',1)+cartao(t,w(9,'Preguiça')-.1,1050,icS,'preguiça',0);
// ---------- conversa final
const volta=t=>{const q=w(11,'Volta')-.1;return t<q?'':g(`translate(330 330) rotate(-6) scale(${back((t-q)/.35)})`,T(0,40,'VOLTA.',116,YE,{f:BW,s:OU,sw:28}))};
const confessa=t=>{const u=io((t-w(11,'recomeça')+.2)/.6);return raios(t,540,620,'#ffe9a0',16,.1+.2*u)+rr(130,330,820,820,'#8a4a22',30,OU,12)+rr(170,370,340,740,'#4a2412',14,OU,9)+rr(570,370,340,740,'#4a2412',14,OU,9)+g('translate(340 700) scale(1.15)',pa('M-120,300C-130,120 -80,60 0,60C80,60 130,120 120,300Z','#1c1826',OU,9)+pa('M-46,70L-60,300H-16L0,130L16,300H60L46,70L0,120Z','#8a3fb0',OU,7)+ci(0,0,66,'#d9a27a',OU,8)+pa('M-62,-6C-70,-86 70,-86 62,-6C40,-36 -40,-36 -62,-6Z','#a9a2b8',OU,7)+ci(-22,-2,6,OU)+ci(22,-2,6,OU)+pa('M-20,26Q0,42 20,26','none','#8a2a30',6))+g('translate(740 720) scale(1.1)',(u>0?ci(0,40,150*u,'#fff2b066'):'')+pa('M-110,300C-120,120 -76,60 0,60C76,60 120,120 110,300Z','#35c8e8',OU,9)+ci(0,0,64,'#c48a64',OU,8)+pa('M-62,4C-74,-90 74,-90 62,4C44,-34 -44,-34 -62,4Z','#2a1a14',OU,7)+(u>.5?ci(-22,0,6,OU)+ci(22,0,6,OU)+pa('M-24,24Q0,50 24,24','none','#8a2a30',7):pa('M-30,2Q-22,8 -14,2M14,2Q22,8 30,2M-14,32Q0,26 14,32','none',OU,6)))+cruz(540,250,130,YE)+et(t,w(11,'confessa')-.1,1230,t<w(11,'recomeça')-.15?'se confessa':'e recomeça',t<w(11,'recomeça')-.15?CR:YE,100)};
const espera=t=>{const u=io((t-A[12])/1.6);return rr(-60,-300,1200,2400,'#2a3aa8')+raios(t,540,900,'#ffe9a0',16,.1+.22*u)+g('translate(540 800) scale(.9) translate(-540 -860)',igreja(t,u))+(u>.3?g('translate(540 1035) scale(.62)',busto('jesus'),cl((u-.3)/.5)):'')+et(t,A[12]+.05,250,'DOMINGO',YE,130)};
const MK={abitene:[[A[6]-.15,...LL(12,39),1],[w(6,'esqueceram'),...LL(9.6,36.9),1.7]]},N1={esc:.38,noite:1};CID.abitene=[...LL(9.7,36.6),'ABITENE',1];
const MP={abitene:t=>pino(t,'roma',0,.8,CY)+pino(t,'abitene',w(6,'Abitene')-.1,.95)};
const P=[
pl(0,'R',{ce:'c_cam',he:'h_dele',z:CUc(1.45,1.55),gf:frase,nome:'c',ta:.35,ty:1180}),
pl(w(0,'Quem')-.12,'R',{ce:'c_cam',he:'h_dele',z:CUc(2.2,2.35)}),
pl(A[1]-.12,'G',{gb:abre,frio:1}),
pl(TV,'S',{ce:'c_dela',he:'h_dele',z:[1.25,540,820,1.03,540,960],anda:1,tel:telaP}),
pl(A[2]-.1,'S',{ce:'c_cam',he:'h_dele',z:[1.12,520,950,1.22,490,940],tel:telaP}),
pl(w(2,'Muita')-.12,'S',{ce:'c_cam',he:'h_dele',z:[1.05,540,950,1.12,520,945],tel:telaB(['“Deus está em','todo lugar.”'],82)}),
pl(w(2,'eu')-.12,'G',{gb:quarto}),
pl(A[3]-.12,'S',{ce:'c_dela',he:'h_cam',z:SCh(1.8,1.95),tel:telaT('E TEM QUE','REZAR',RX),nome:'h'}),
pl(w(3,'Jesus')-.12,'G',{gb:mt}),
pl(w(3,'Mas')-.12,'G',{gb:ceia}),
pl(w(3,'Isso')-.12,'S',{ce:'c_dela',he:'h_firm',z:SCh(2,2.15),tel:telaT('SOZINHO?','NÃO DÁ','#c4162e')}),
pl(A[4]-.12,'S',{ce:'c_firm',he:'h_dele',z:[1.05,540,950,1.14,515,945],tel:telaB(['“A missa não','me diz nada.”'],86,'#2346d8')}),
pl(A[5]-.12,'G',{gb:show}),
pl(w(5,'É',2)-.12,'G',{gb:sacri}),
pl(w(5,'O',2)-.12,'S',{ce:'c_dela',he:'h_cam',z:SCh(2,2.15),tel:telaP}),
pl(w(5,'esquecer')-.15,'G',{gb:quem}),
pl(A[6]-.15,'M',{k:'abitene'}),
pl(w(6,'No')-.12,'G',{gb:lei,frio:1}),
pl(w(6,'Eles')-.12,'G',{gb:casa,frio:1}),
pl(A[7]-.12,'G',{gb:juiz,frio:1}),
pl(w(7,'sem')-.12,'G',{gb:resp,frio:1}),
pl(w(7,'Os')-.12,'G',{gb:luzes,frio:1}),
pl(A[8]-.15,'S',{ce:'c_firm',he:'h_dele',z:SCc(1.9,2.05),tel:telaP}),
pl(w(8,'E')-.12,'S',{ce:'c_cam',he:'h_dele',z:[1.05,540,950,1.14,515,945],tel:telaC}),
pl(A[9]-.12,'S',{ce:'c_dela',he:'h_cam',z:SCh(1.9,2),tel:telaT('A IGREJA','É CLARA','#2346d8')}),
pl(w(9,'faltar')-.15,'G',{gb:cic}),
pl(w(9,'Doença')-.15,'G',{gb:motivos}),
pl(SAI,'R',{ce:'c_cam',he:'h_dele',z:CUc(1.6,1.72),...N1}),
pl(w(10,'Quem')-.15,'R',{ce:'c_cam',he:'h_dele',z:CUc(2.2,2.35),...N1}),
pl(A[11]-.15,'R',{ce:'c_dela',he:'h_cam',z:CUh(1.9,2),...N1}),
pl(w(11,'Volta')-.15,'R',{ce:'c_dela',he:'h_cam',z:CUh(1.55,1.62),gf:volta,...N1}),
pl(w(11,'Procura')-.15,'G',{gb:confessa}),
pl(A[12]-.15,'G',{gb:espera}),
pl(w(12,'E')-.15,'R',{ce:'c_cam',he:'h_cam',z:[1.12,540,1020,1.22,540,1030],esc:.3,noite:1})];
const GL=[A[1]-.12,A[8]-.15];
const CAP=[];
