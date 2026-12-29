// Episodio "Catolico adora imagem?" (Mito ou Verdade). Tempos de imagem_tempo.py; pecas em tv-base.js, motor em tv-motor.js
const TV=Math.round((A[2]-1.35)*30)/30,V0=TV-2.6,VIN=V0,TUN=V0,CLI=-9,OFF=1e9,VOL=1e9,FIM=1e9,SAI=A[8]-.35;
const bispo=(c,s,b)=>pa('M-62,150C-62,60 -40,40 0,40C40,40 62,60 62,150Z',c,OU,7)+pa('M-12,42V150H12V42Z',YE,OU,4)+ci(0,4,40,s,OU,7)+pa('M-38,2C-40,50 -20,72 0,76C20,72 40,50 38,2C26,16 14,12 0,12C-14,12 -26,16 -38,2Z',b,OU,5)+pa('M-9,26Q0,31 9,26','none','#8a2a30',5)+ci(-14,-6,5,OU)+ci(14,-6,5,OU)+pa('M-42,-22C-46,-70 -14,-104 0,-116C14,-104 46,-70 42,-22Z','#fff',OU,7)+pa('M0,-100V-26M-20,-60H20','none','#d8344a',9);

const RE='#ff4a5e',GR='#22c77a',OR='#ffc21a',BZ='#d98a3a';
const xis=(x,y,s)=>pa(`M${x-s},${y-s}L${x+s},${y+s}M${x+s},${y-s}L${x-s},${y+s}`,'none',OU,s*.95)+pa(`M${x-s},${y-s}L${x+s},${y+s}M${x+s},${y-s}L${x-s},${y+s}`,'none','#fff',s*.55);
const certo=(x,y,s)=>[[OU,.95],['#fff',.55]].map(([c,k])=>pa(`M${x-s*1.1},${y+s*.05}L${x-s*.3},${y+s*.85}L${x+s*1.1},${y-s*.75}`,'none',c,s*k)).join('');
// botao gigante; u = quanto esta apertado
const botao=(x,y,s,c,c2,f,u=0,on=0)=>g(`translate(${x} ${y}) scale(${s})`,(on?ci(0,-60,300+20*on,c+'44'):'')+`<ellipse cx="0" cy="70" rx="230" ry="74" fill="#3a2a90" stroke="${OU}" stroke-width="11"/>`+rr(-184,-8,368,72,'#cfc8f0',30,OU,10)+g(`translate(0 ${u*46}) scale(1 ${1-u*.42})`,pa('M-160,10C-160,-168 160,-168 160,10Z',on?c2:c,OU,11)+pa('M-116,-52Q-84,-96 -30,-104','none','#fff',14,'opacity=".8"')+f(0,-52,34)));
const duplo=(t,t0,t1,y=330)=>(t<t0?'':pop(t,t0,290,y,botao(290,y,.86,t<t1?'#ff8a94':RE,'',xis)+T(290,y+170,'MITO',92,'#fff',{f:BW,s:OU,sw:18})))+(t<t1?'':pop(t,t1,790,y,botao(790,y,.86,GR,'',certo)+T(790,y+170,'VERDADE',80,'#fff',{f:BW,s:OU,sw:18})));
const telaQ=t=>rr(0,0,398,536,RE)+rr(398,0,398,536,GR)+T(398,190,'CATÓLICO ADORA',74,'#fff',{f:BW,s:OU,sw:15,o:1})+T(398,340+6*Math.sin(t*3),'IMAGEM?',138,YE,{f:BW,s:OU,sw:24})+T(200,470,'mito',84,'#fff',{s:OU,sw:11})+T(596,470,'verdade',84,'#fff',{s:OU,sw:11});
const telaO=t=>rr(0,0,796,536,'#2346d8')+raios(t,398,268,'#fff',12,.12)+T(398,230,'A ACUSAÇÃO',92,'#fff',{f:BW,s:OU,sw:16})+T(398,370,'Êxodo 20',150,YE,{s:OU,sw:18});
// ---------- a Biblia aberta: uma metade acesa por vez
const linhas=(x,y,n,c='#c9b48a')=>Array.from({length:n},(_,i)=>rr(x,y+i*46,[300,276,310,250,296,284,220,300,262][i%9],13,c,6)).join('');
const biblia=(le,ld,a,b,q=0)=>g('translate(540 720)',rr(-470,-330,940,690,'#6a1f2e',26,OU,12)+pa('M0,-300C-120,-350 -330,-350 -440,-312V322C-330,290 -120,290 0,336Z','#fff6dc',OU,9)+pa('M0,-300C120,-350 330,-350 440,-312V322C330,290 120,290 0,336Z','#fff6dc',OU,9)
 +T(-222,-216,a,92,'#a8202e')+linhas(-382,-160,9)+T(222,-216,b,92,'#1a7a4a')+linhas(80,-160,9)+(q>0?pa(`M0,-300C${440*Math.cos(q*Math.PI)*.3},${-350-60*Math.sin(q*Math.PI)} ${440*Math.cos(q*Math.PI)*.75},${-350-90*Math.sin(q*Math.PI)} ${440*Math.cos(q*Math.PI)},${-312-80*Math.sin(q*Math.PI)}V${322-80*Math.sin(q*Math.PI)}C${440*Math.cos(q*Math.PI)*.75},${290-60*Math.sin(q*Math.PI)} ${440*Math.cos(q*Math.PI)*.3},290 0,336Z`,'#ffeec0',OU,9):'')
 +(le<1?pa('M0,-300C-120,-350 -330,-350 -440,-312V322C-330,290 -120,290 0,336Z','#12052a','',0,`opacity="${.86*(1-le)}"`):'')+(ld<1?pa('M0,-300C120,-350 330,-350 440,-312V322C330,290 120,290 0,336Z','#12052a','',0,`opacity="${.86*(1-ld)}"`)+T(222,60,'?',300,'#fff',{f:BW,o:.75*(1-ld)}):'')+pa('M0,-300V336','none','#c9a870',8));
const metade=t=>biblia(1,0,'Êxodo 20','')+et(t,w(0,'metade')-.05,1190,'metade da história',YE,88);
const outra=t=>{const u=io((t-w(1,'mesma')+.1)/.5);return raios(t,540,720,'#ffe9a0',14,.16*u)+biblia(1,u,'Êxodo 20','Êxodo 25')+et(t,w(1,'mesma')-.05,1190,'a mesma Bíblia',CR,88)};
const ex20=t=>pop(t,w(2,'em')-.1,540,720,rr(110,300,860,810,'#12052a66',26)+rr(100,286,860,810,'#fff6dc',26,OU,10)+rr(100,286,860,150,'#a8202e',26,OU,10)+T(530,392,'ÊXODO 20,4-5',96,'#fff',{f:VT})+texto(t,160,560,740,'Não fazer imagens *para se prostrar diante delas e adorar.*',74,{t1:w(2,'para')-.05,t2:w(2,'adorar')+.3,mc:YE,lh:1.36})+T(530,1050,'resumo do texto bíblico',42,'#8a6a4a'));
const vira=t=>{const q=w(3,'vira')-.05,u=io((t-q)/.8);return biblia(1,1,u>.5?'':'Êxodo 20',u>.02?'Êxodo 25':'',u>0&&u<1?u+.001:0)+et(t,w(3,'Êxodo')-.08,1190,'ÊXODO 25',YE,120)};
// ---------- Arca da Alianca
const querub=(s)=>g(`scale(${s} 1)`,pa('M-46,0C-70,-90 -58,-170 -24,-186C20,-170 34,-90 26,0Z','url(#oa)',OU,9)+ci(-16,-218,42,'url(#oa)',OU,8)+pa('M-2,-150C60,-250 150,-320 262,-316C236,-280 240,-262 214,-240C216,-222 190,-206 172,-200C168,-180 130,-160 110,-158C80,-140 40,-124 6,-118Z','url(#oa)',OU,9)+pa('M60,-190C110,-240 160,-270 214,-282M70,-160C110,-190 150,-206 184,-214','none','#a86208',6)+pa('M10,-90L64,-116','none',OU,26)+pa('M10,-90L64,-116','none','#ffd86a',13)+pa('M-28,-222Q-16,-212 -4,-222','none','#8a4a06',5));
const ouro='<defs><linearGradient id="oa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff2a8"/><stop offset=".5" stop-color="#ffc21a"/><stop offset="1" stop-color="#c9780a"/></linearGradient></defs>';
const arca=t=>{const a=w(3,'dois')-.1,b=w(3,'querubins')+.05,c=w(3,'Arca')-.05,o=t>c?1:.0;return ouro+raios(t,540,720,'#ffe08a',16,.16)+pa('M90,1010H990','none',OU,40)+pa('M90,1010H990','none','#e0a02a',22)+rr(250,830,580,270,'url(#oa)',12,OU,11)+rr(284,870,512,190,'none',8,'#a86208',7)+[0,1,2,3].map(i=>est6(348+i*128,965,38)).join('')+rr(220,790,640,54,'url(#oa)',12,OU,10)+rr(262,1096,60,40,'url(#oa)',6,OU,8)+rr(758,1096,60,40,'url(#oa)',6,OU,8)
 +pop(t,a,300,700,g('translate(300 792)',querub(1)))+pop(t,b,780,700,g('translate(780 792)',querub(-1)))+et(t,w(3,'querubins')-.05,330,'2 querubins de ouro',YE,92)+et(t,c,1250,'Arca da Aliança',CR,88)};
const est6=(x,y,r)=>g(`translate(${x} ${y})`,Array.from({length:6},(_,i)=>pa(`M0,0L-9,${-r*.6}L0,${-r}L9,${-r*.6}Z`,'#fff2a8','#a86208',3,`transform="rotate(${i*60})"`)).join(''));
// ---------- serpente de bronze
const deserto=(t,n=0)=>rr(-60,-300,1200,2400,n?'#ff9a5a':'#7fd4ff')+ci(160,500,96,n?'#ffe08a':'#ffe94a',OU,8)+pa('M-60,960Q200,800 470,930T1140,860V2200H-60Z','#f0b45a',OU,9)+pa('M-60,1090Q300,980 620,1080T1140,1040V2200H-60Z','#e09a3e',OU,9)+pa('M60,1180Q200,1150 330,1180M700,1200Q840,1170 980,1200','none','#b8742a',8);
const SP='M650,980C560,960 480,930 476,880C474,826 610,836 610,776C610,716 470,726 470,664C470,602 612,612 612,548C612,486 520,470 452,500';
const cobra=()=>pa(SP,'none',OU,64)+pa(SP,'none',BZ,44)+pa(SP,'none','#ffc88a',10,'stroke-dasharray="4 34"')+pa('M470,452C400,440 350,478 356,512C364,552 430,560 482,532Z','#e09a4a',OU,10)+ci(410,488,9,OU)+pa('M358,518L312,530M330,526L312,510','none','#d8202e',7);
const haste=()=>rr(524,430,34,760,'#8a5a2a',8,OU,9)+rr(508,418,66,30,'#a8743a',10,OU,8);
const pess=(x,y,s,c,p,cab=0)=>g(`translate(${x} ${y}) scale(${s})`,pa('M-74,190C-80,70 -52,38 0,38C52,38 80,70 74,190Z',c,OU,9)+g(`rotate(${cab})`,ci(0,-4,46,p,OU,8)+pa('M-50,-6C-54,-66 54,-66 50,-6C30,-26 -30,-26 -50,-6Z',c,OU,8)));
const serp=t=>{const q=w(4,'serpente')-.1,o=w(4,'olhava')-.1,k=w(4,'curado')-.1,u=back((t-q)/.5);return deserto(t)+(t>q?raios(t,540,700,'#fff2b0',14,.3*cl((t-o)/.4)):'')+haste()+(t>q?g(`translate(540 700) scale(${u}) translate(-540 -700)`,cobra()):'')+(t>o?sobe(t,o,(t>k?ci(210,1060,130,'#fff2b0aa')+ci(880,1080,130,'#fff2b0aa'):'')+pess(210,1070,1.1,'#2f9a66','#c48a64',14)+pess(880,1090,1.1,'#8a3fb0','#8a5a3a',-14),60):'')+(t>k?et(t,k,300,'CURADO',GR,116,540,'#fff'):et(t,q+.1,300,'Números 21',CR,88))};
const incenso=t=>{const q=w(5,'incenso')-.1;let r=deserto(t,1)+haste()+cobra();for(let i=0;i<9;i++){const v=(t*.32+i/9)%1,x=[250,540,830][i%3]+Math.sin(t*1.4+i)*36;if(t>q)r+=ci(x,1090-v*640,34+v*60,`rgba(255,255,255,${.42*(1-v)})`)}
 return r+[[170,1130,'#a8324a','#c48a64'],[400,1165,'#2346d8','#d9a27a'],[690,1165,'#2f9a66','#8a5a3a'],[920,1130,'#8a3fb0','#e2b08c']].map(([x,y,c,p],i)=>pess(x,y+16*Math.max(0,Math.sin(t*2.2+i)),1.05,c,p)).join('')+et(t,w(5,'séculos')-.1,300,'séculos depois',YE,96)};
const quebra=t=>{const q=w(5,'quebrou')-.05,d=Math.max(0,t-q),u=out(d/.5),j=d>0&&d<.35?Math.sin(t*80)*12:0;const parte=(id,y,h,tr)=>`<clipPath id="${id}"><rect x="200" y="${y}" width="700" height="${h}"/></clipPath>`+g(tr,`<g clip-path="url(#${id})">${haste()+cobra()}</g>`);
 return deserto(t,1)+g(`translate(${j} 0)`,parte('s1',400,250,`translate(${-190*u} ${330*u*u}) rotate(${-48*u} 540 560)`)+parte('s2',650,190,`translate(${210*u} ${250*u*u}) rotate(${40*u} 540 740)`)+parte('s3',840,400,''))+(d>0?Array.from({length:14},(_,i)=>{const a=R(i)*6.28,v=d*(260+R(i+20)*420);return rr(540+Math.cos(a)*v,700+Math.sin(a)*v+d*d*500,18+R(i+4)*22,16+R(i+7)*16,i%2?BZ:'#ffc88a',4,OU,4,`opacity="${1-cl((d-.7)/.5)}"`)}).join('')+(d<.18?ci(540,690,260,'#ffffffaa'):''):'')+et(t,w(5,'Ezequias')-.1,300,'rei Ezequias, 2 Reis 18',YE,84)};
const telaLugar=t=>{const q=w(5,'Deus')-.1;return rr(0,0,796,536,'#3a1a8a')+raios(t,398,250,YE,12,.18)+pa('M278,470V330H518V470ZM298,330V130Q398,60 498,130V330Z','#ffd86a',OU,11)+pa('M320,300V150Q398,100 476,150V300Z','#d8344a',OU,7)+cruz(398,104,60,YE)+(t>q?T(398,250,'só de',66,'#fff',{s:OU,sw:10})+T(398,420,'DEUS',104,'#fff',{f:BW,s:OU,sw:20}):'')};
const niceia=t=>et(t,A[6]+.02,280,'ano 787',PK,130,540,'#fff')+[0,1,2,3,4,5,6,7,8,9].map(i=>{const l=i<5?0:1,x=150+(i%5)*195,y=l?960:670,c=['#a8324a','#2f9a66','#2346d8','#8a3fb0','#ff8420'];return pop(t,w(6,'Concílio')-.1+i*.05,x,y,g(`translate(${x} ${y+4*Math.sin(t*2+i)}) scale(1.12)`,bispo(c[(i*2)%5],['#d9a27a','#b98058','#e2b08c','#8a5a3a'][i%4],['#e8e2f0','#5a3a24','#8a8498','#3a2a30'][(i*3)%4])))}).join('')+et(t,w(6,'Niceia')-.1,460,'Segundo Concílio de Niceia',YE,76)+et(t,w(6,'definido')-.1,1270,'DEFINIDO',CR,104);
// Maria: cor = pessoa, claro = imagem de gesso
const maria=(v=0)=>{const m=v?'#2f6fe0':'#dcd6ee',ve_=v?'#fff':'#f4f0fa',p=v?'#e0aa82':'#e8e0ee',ro=v?'#ffb8d4':'#ebe6f4';return pa('M-150,330C-160,120 -130,-20 -78,-90C-90,-190 90,-190 78,-90C130,-20 160,120 150,330Z',m,OU,10)+pa('M-66,330C-74,150 -56,60 0,40C56,60 74,150 66,330Z',ro,OU,7)+pa('M-66,-50C-74,-170 74,-170 66,-50C56,30 -56,30 -66,-50Z',ve_,OU,7)+pa('M-44,-66C-46,-10 -24,14 0,16C24,14 46,-10 44,-66C40,-112 -40,-112 -44,-66Z',p,OU,6)+(v?ci(-17,-52,5,OU)+ci(17,-52,5,OU):pa('M-25,-52Q-17,-46 -9,-52M9,-52Q17,-46 25,-52','none','#a89ac0',5))+pa('M-10,-18Q0,-10 10,-18','none',v?'#b03a50':'#a89ac0',5)+pa('M-20,150L0,84L20,150Q0,166 -20,150Z',p,OU,6)+(v?pa('M-110,300C-114,150 -96,40 -74,-10M110,300C114,150 96,40 74,-10','none','#ffd86a',7):'')};
const halo=(t,r=1)=>Array.from({length:12},(_,i)=>{const a=i*Math.PI/6+t*.2;return est5(190*Math.cos(a)*r,-70+190*Math.sin(a)*r,20,YE,4)}).join('');
const est5=(x,y,r,c,sw=9)=>{let d='';for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,q=i%2?r*.45:r;d+=(i?'L':'M')+(x+q*Math.cos(a)).toFixed(1)+','+(y+q*Math.sin(a)).toFixed(1)}return pa(d+'Z',c,OU,sw)};
const venera=t=>{const a=w(6,'imagem')-.1,b=w(6,'A',1)-.05,q=w(6,'adoração')-.1;return pop(t,a,290,720,rr(60,330,460,760,'#8ad8ff',34,OU,11)+rr(140,940,300,60,'#c9c0e8',10,OU,8)+g('translate(290 640) scale(.86)',maria(0))+T(290,1060,'imagem',72,OU))+(t>w(6,'venera')-.1?pop(t,w(6,'venera')-.1,290,1200,rr(60,1130,460,140,'#fff',28,OU,9)+T(290,1230,'VENERAR',82,'#2346d8',{f:BW})):'')
 +pop(t,q,790,720,rr(560,330,460,760,'#7a35d0',34,OU,11)+`<clipPath id="cv"><rect x="566" y="336" width="448" height="748" rx="28"/></clipPath><g clip-path="url(#cv)">`+raios(t,790,640,'#ffe9a0',16,.25)+'</g>'+custodia(790,640,.72,t)+T(790,1060,'só para Deus',72,'#fff',{s:OU,sw:10}))+(t>q?pop(t,q+.15,790,1200,rr(560,1130,460,140,YE,28,OU,9)+T(790,1230,'ADORAR',90,OU,{f:BW})):'')};
const custodia=(x,y,s,t)=>g(`translate(${x} ${y}) scale(${s*(1+.02*Math.sin(t*2))})`,Array.from({length:24},(_,i)=>pa(i%2?'M-13,-190L0,-280L13,-190Z':'M-16,-190L0,-320L16,-190Z',YE,OU,6,`transform="rotate(${i*15})"`)).join('')+ci(0,0,200,YE,OU,10)+ci(0,0,150,'#fffdf4',OU,8)+pa('M0,-80V80M-56,-24H56','none','#d8b060',14)+pa('M-34,196H34L24,360H-24Z',YE,OU,9)+pa('M-130,420C-110,350 -60,348 0,348C60,348 110,350 130,420Z',YE,OU,10));
// ---------- a foto de quem se ama
const coracao=(x,y,s,c=PK)=>g(`translate(${x} ${y}) scale(${s})`,pa('M0,34C-60,-6 -44,-50 -18,-46C-6,-44 0,-34 0,-28C0,-34 6,-44 18,-46C44,-50 60,-6 0,34Z',c,OU,8/Math.max(s,1)));
const vo=(op=1)=>pa('M-190,210C-180,90 -110,60 0,60C110,60 180,90 190,210Z','#8a3fb0',OU,10)+pa('M-70,64Q0,130 70,64','none','#fff',12)+ci(0,-40,104,'#e2b08c',OU,9)+pa('M-110,-30C-130,-170 130,-170 110,-30C96,-90 60,-104 0,-104C-60,-104 -96,-90 -110,-30Z','#eeeaf6',OU,9)+ci(0,-168,46,'#eeeaf6',OU,9)+ci(-40,-34,27,'#ffffff55',OU,6)+ci(40,-34,27,'#ffffff55',OU,6)+pa('M-13,-36Q0,-42 13,-36','none',OU,6)+ci(-40,-34,7,OU)+ci(40,-34,7,OU)+pa('M-34,18Q0,48 34,18','none','#a83a4a',8);
const foto=t=>{const q=w(7,'pessoa')-.15,u=io((t-q)/.6),b=w(7,'beija')-.05;return raios(t,540,680,'#ffb8d8',14,.18)+g(`translate(540 690) rotate(${-4*(1-u)})`,rr(-320,-350,640,760,'#fff',14,OU,11)+rr(-280,-310,560,590,'#8ad8ff',6,OU,7)+g(`translate(0 40) scale(${1.18+.34*u})`,vo()))+(t>b?[0,1,2,3,4].map(i=>{const v=((t-b)*.45+i*.2)%1;return t-b<i*.3?'':coracao((i%2?165:915)+Math.sin(i*2.3+t)*46,1090-v*720,1.1+R(i)*.7,i%2?PK:RE)}).join(''):'')+(t<q?et(t,w(7,'papel')-.45,1210,'não é para o papel',CR,86):et(t,q+.05,1210,'é para a PESSOA',YE,100))};
const honra=t=>{const q=w(7,'honra')-.1,u=io((t-q)/1.5),k=w(7,'representa')-.15,v=back((t-k)/.45);let r=rr(-60,-300,1200,2400,'#5ab8ff')+raios(t,770,560,'#fff',16,.2);r+=rr(110,1010,320,70,'#c9c0e8',10,OU,9)+rr(80,1076,380,50,'#a99ad4',10,OU,9)+g('translate(270 720) scale(.86)',maria(0));
 for(let i=0;i<6;i++){const p=cl(u*1.5-i*.1);if(p>0&&p<1)r+=coracao(mix(300,740,p),mix(620,520,p)-Math.sin(p*Math.PI)*170,1.3)}
 r+=pa('M560,980C520,960 540,900 600,910C620,860 700,860 720,900C760,860 850,870 860,915C920,900 960,960 920,985Z','#fff',OU,9);return r+(t>k?g(`translate(750 640) scale(${.98*v})`,ci(0,-60,170,'#fff2b0cc')+maria(1)+halo(t)):g('translate(750 640) scale(.98)',maria(1),.28))+et(t,w(7,'imagem')-.05,290,'com a imagem é igual',CR,84)+et(t,k,1220,'a honra vai para ELA',YE,88)};
const mito=t=>{const q=w(7,'Mito'),u=t<q-.12?0:t<q?(t-q+.12)/.12:1-.55*cl((t-q)/.25),on=t>q,j=on&&t<q+.3?Math.sin(t*90)*12*(1-(t-q)/.3):0;let r=(on?rr(-60,-300,1200,2400,'#c4162e'):rr(-60,-300,1200,2400,'#5a0f2e'))+raios(t*(on?4:1),540,940,on?YE:'#ff8a94',16,on?.4:.12)+g(`translate(${j} 0)`,botao(540,1130,1.75,RE,'#ff8a94',xis,u,on?1:0));
 if(on){for(let i=0;i<34;i++){const a=-Math.PI*R(i),d=t-q,v=700+R(i+9)*900;r+=g(`translate(${540+Math.cos(a)*v*d} ${1000+Math.sin(a)*v*d+900*d*d}) rotate(${d*400+i*40})`,rr(-14,-8,28,16,[YE,PK,CY,'#fff'][i%4],3,OU,3))}r+=g(`translate(540 560) scale(${2.4-1.4*back((t-q)/.28)}) rotate(-5)`,T(0,80,'MITO!',290,'#fff',{f:BW,s:OU,sw:46}),cl((t-q)/.06))}else r+=T(540,430,'Católico adora',110,'#fff',{f:VT,s:OU,sw:14})+T(540,550,'imagem?',130,YE,{f:VT,s:OU,sw:16});return r};
// ---------- conversa final
const celu=t=>{const a=w(8,'Pode')-.1,s=w(8,'senha')-.1,k=w(8,'primeira')-.1,x=250,y=360,tr=t>k&&t<k+1.2?Math.sin(t*60)*5:0;return pop(t,a,x,y,g(`translate(${x+tr} ${y}) rotate(-7)`,rr(-128,-226,256,452,'#2a2346',40,OU,10)+rr(-106,-196,212,392,t>k?'#ffb52e':'#3a6af0',20,OU,6)+(t<s?ci(0,0,52,'#ffffff33')+coracao(0,4,1.1,'#fff'):t<k?rr(-46,-30,92,76,YE,12,OU,8)+pa('M-28,-30V-58Q0,-100 28,-58V-30','none',OU,12)+[0,1,2,3].map(i=>ci(-54+i*36,96,t>s+.15+i*.12?12:7,'#fff')).join(''):T(0,-20,'6:00',108,OU)+T(0,50,'bom dia',54,OU))))};
const balo=t=>[['nossa, que roupa é essa?','opinião',330,250,CY,-.35],['vão rir de você','opinião',760,370,PK,0],['o que vão pensar?','outros',420,490,YE,-.3]].map(([s,p,x,y,c,d])=>et(t,w(9,p)+d,y,s,c,58,x,c==PK?'#fff':OU)).join('');
const aponta=t=>{const q=w(10,'aponta')-.1,u=io((t-q)/.6),k=w(10,'Jesus')-.1;return raios(t,740,560,YE,16,.2)+rr(120,1010,300,64,'#c9c0e8',10,OU,9)+g('translate(270 730) scale(.84)',maria(0))+(u>0?pa(`M400,700L${mix(401,540,u)},${mix(699,630,u)}`,'none',OU,44)+pa(`M400,700L${mix(401,540,u)},${mix(699,630,u)}`,'none',YE,24)+(u>.9?pa('M520,570L600,600L556,676Z',YE,OU,9):''):'')+(t>k?g(`translate(765 560) scale(${1.42*back((t-k)/.4)})`,busto('jesus')):'')+et(t,k,1210,'aponta para JESUS',YE,96)};
const MK={},MP={},N1={esc:.38,noite:1};
const P=[
pl(0,'R',{ce:'c_dela',he:'h_cam',z:CUh(1.5,1.6),gf:t=>duplo(t,w(0,'Mito')-.12,w(0,'verdade')-.12)}),
pl(w(0,'Se')-.12,'R',{ce:'c_dela',he:'h_firm',z:CUh(2.3,2.45)}),
pl(w(0,'leu',2)-.1,'G',{gb:metade}),
pl(A[1]-.1,'R',{ce:'c_cam',he:'h_dele',z:CUc(1.8,1.9)}),
pl(w(1,'está')-.1,'G',{gb:outra}),
pl(TV,'S',{ce:'c_dela',he:'h_dele',z:[1.25,540,820,1.03,540,960],anda:1,tel:telaQ}),
pl(A[2]-.1,'S',{ce:'c_dela',he:'h_cam',z:[1.1,555,950,1.2,585,940],tel:telaO,nome:'h'}),
pl(w(2,'Deus')-.12,'G',{gb:ex20}),
pl(w(2,'Está',2)-.12,'S',{ce:'c_dela',he:'h_firm',z:SCh(2,2.15),tel:telaO}),
pl(A[3]-.12,'G',{gb:vira}),
pl(w(3,'O')-.1,'S',{ce:'c_cam',he:'h_dele',z:SCc(1.7,1.85),tel:telaQ,nome:'c'}),
pl(w(3,'fazer')-.15,'G',{gb:arca}),
pl(A[4]-.12,'G',{gb:serp}),
pl(w(4,'Se')-.15,'S',{ce:'c_dela',he:'h_cam',z:SCh(1.75,1.95),tel:telaQ}),
pl(A[5]-.12,'G',{gb:incenso}),
pl(w(5,'E')-.12,'G',{gb:quebra}),
pl(w(5,'O',3)-.12,'S',{ce:'c_firm',he:'h_dele',z:[1.04,540,955,1.12,525,945],tel:telaLugar}),
pl(A[6]-.12,'G',{gb:niceia}),
pl(w(6,'imagem')-.12,'G',{gb:venera}),
pl(A[7]-.12,'S',{ce:'c_cam',he:'h_dele',z:SCc(1.9,2),tel:telaQ}),
pl(w(7,'beija')-.12,'G',{gb:foto}),
pl(w(7,'Com')-.12,'G',{gb:honra}),
pl(w(7,'Católico')-.15,'G',{gb:mito}),
pl(SAI,'R',{ce:'c_dela',he:'h_cam',z:CUh(1.55,1.7),...N1}),
pl(w(8,'Pode')-.15,'R',{ce:'c_dela',he:'h_cam',z:CUh(1.6,1.75),gf:celu,...N1}),
pl(A[9]-.15,'R',{ce:'c_firm',he:'h_dele',z:CUc(2,2.1),...N1}),
pl(w(9,'Às')-.12,'R',{ce:'c_cam',he:'h_dele',z:CUc(1.6,1.7),gf:balo,...N1}),
pl(A[10]-.15,'G',{gb:aponta}),
pl(w(10,'E')-.12,'R',{ce:'c_dela',he:'h_firm',z:CUh(2.3,2.5),...N1}),
pl(A[11]-.15,'R',{ce:'c_cam',he:'h_dele',z:CUc(1.75,1.9),...N1}),
pl(w(11,'fala')-.15,'R',{ce:'c_cam',he:'h_cam',z:[1.12,540,1020,1.22,540,1030],esc:.3,noite:1})];
const GL=[w(4,'serpente')-.1,w(5,'quebrou')-.05,w(7,'Mito')];
const CAP=[];
