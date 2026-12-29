// Episodio "O plano dele deu errado" (Idolos do Ceu, Santo Inacio de Loyola). Tempos de inacio_tempo.py; pecas em tv-base.js, motor em tv-motor.js
const TV=Math.round((A[2]-1.35)*30)/30,V0=TV-2.6,VIN=V0,TUN=V0,CLI=-9,OFF=1e9,VOL=1e9,FIM=1e9,SAI=A[11]-.35;
const est5=(x,y,r,c,sw=9)=>{let d='';for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,q=i%2?r*.45:r;d+=(i?'L':'M')+(x+q*Math.cos(a)).toFixed(1)+','+(y+q*Math.sin(a)).toFixed(1)}return pa(d+'Z',c,OU,sw)};
const au=(x,y,r)=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*.28}" fill="none" stroke="${OU}" stroke-width="${r*.34}"/><ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*.28}" fill="none" stroke="${YE}" stroke-width="${r*.19}"/>`;
const raiosT=(t,c1,c2)=>rr(0,0,796,536,c1)+Array.from({length:12},(_,i)=>pa('M0,0L-90,-900L90,-900Z',c2,'',0,`transform="translate(398 268) rotate(${i*30+t*10})"`)).join('');
const ceu=(c1,c2,id='ci')=>`<defs><linearGradient id="${id}" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs>`+rr(-300,-300,1680,2600,`url(#${id})`);
const nuv=(x,y,s,c='#fff',o=1)=>g(`translate(${x} ${y}) scale(${s})`,pa('M-90,30C-130,30 -130,-20 -86,-20C-76,-64 -20,-64 -8,-28C14,-60 74,-44 70,-6C110,-8 112,30 80,30Z',c),o);
const bala=(x,y,r)=>ci(x,y,r,'#2c2a40',OU,Math.max(5,r*.09))+ci(x-r*.32,y-r*.34,r*.24,'#6a6888');
// gente pequena: k = corpo, p = pele, h = cabelo, b = barba
const pess=(x,y,s,o={})=>g(`translate(${x} ${y}) scale(${s})`,pa('M-84,230C-92,96 -60,46 0,46C60,46 92,96 84,230Z',o.k||PK,OU,9)+(o.gola?pa('M-30,50L0,84L30,50','none','#fff',12):'')+ci(0,-10,54,o.p||'#d9a27a',OU,8)+(o.b?pa('M-52,-10C-50,62 -24,78 0,80C24,78 50,62 52,-10C38,16 24,10 0,10C-24,10 -38,16 -52,-10Z',o.h,OU,6)+pa('M-14,28Q0,36 14,28','none','#fff3e6',6):pa(o.triste?'M-14,24Q0,14 14,24':'M-16,14Q0,28 16,14','none','#7a2a30',6))+(o.cal?pa('M-56,-6C-64,-40 -52,-52 -44,-50C-48,-30 -46,-14 -46,-6ZM56,-6C64,-40 52,-52 44,-50C48,-30 46,-14 46,-6Z',o.h,OU,5):pa('M-58,-6C-72,-92 72,-92 58,-6C44,-34 -44,-34 -58,-6Z',o.h||'#3a2418',OU,8))+[-1,1].map(d=>ci(d*18,-12,6,OU)).join(''));
const LOY=(x,y,s,o={})=>pess(x,y,s,{k:'#33304a',h:'#3a2418',b:1,cal:1,gola:1,...o});
const planilha=(s,z=66)=>rr(-210,-280,440,580,'#1a0a4a55',20)+rr(-220,-290,440,580,'#fffaf2',20,OU,11)+rr(-220,-290,440,110,'#35c8e8',20,OU,11)+T(0,-212,s,z,OU)+[0,1,2,3].map(i=>rr(-176,-130+i*96,46,46,'#fff',8,OU,7)+pa(`M-104,${-106+i*96}H${150-i*22}`,'none','#b8aee0',16)).join('');
const castelo=(k='#8d86b8')=>pa('M-60,900V470H40V420H90V470H140V420H190V470H240V420H290V900Z',k,OU,10)+pa('M250,900V600H330V560H390V600H450V560H510V600H570V900Z','#7a72a8',OU,10)+rr(100,560,60,110,'#2a2050',30,OU,8)+pa('M380,900V780C380,720 470,720 470,780V900Z','#2a2050',OU,8);
const fogo=(x,y,u,R0=230)=>u<=0||u>=1?'':g(`translate(${x} ${y}) scale(${.35+u})`,Array.from({length:12},(_,i)=>pa('M-30,0L0,-'+(R0+(i%2)*70)+'L30,0Z',i%2?YE:LA,OU,6,`transform="rotate(${i*30})"`)).join('')+ci(0,0,R0*.42,'#fff6c0',OU,7),1-cl((u-.65)/.35));
// gancho: a bala vem na direcao de quem assiste e fura o plano
const tiro=t=>{const q=w(0,'acabou')-.12,u=cl(t/Math.max(.3,q)),v=cl((t-q)/.7);let r=ceu('#2a1468','#ff7a5a')+[0,1,2,3].map(i=>nuv(120+i*280+t*10,260+(i%2)*170,.9,'#ff9ac0',.45)).join('');
 r+=pa('M-100,1130C200,1040 800,1060 1200,1120V2300H-100Z','#4a2a7a',OU,9)+g(`translate(${t<q?540:540+Math.sin(t*60)*14*(1-v)} 760) rotate(${-4+v*5}) scale(1.35)`,planilha('MEUS PLANOS')+(t>q?pa('M-70,-60L-30,-110L30,-74L88,-100L84,-20L128,30L64,70L30,128L-30,84L-100,96L-84,24L-126,-20Z','#2a1468',OU,9)+pa('M-84,24L-220,90M64,70L160,250M30,-74L60,-180M128,30L220,20','none',OU,7):''));
 return r+(t<q?bala(mix(980,560,u*u),mix(300,740,u*u),mix(26,170,u*u)):fogo(545,750,v,260))+(t>q?et(t,q+.25,1290,'planos cancelados',YE,96):'')};
const cal26=t=>pop(t,w(1,'2026')-.12,300,420,g(`translate(300 430) rotate(-6) scale(.62)`,rr(-250,-250,520,520,'#12052a55',30)+rr(-260,-260,520,520,CR,30,OU,13)+rr(-260,-260,520,130,PK,30,OU,13)+T(0,130,'2026',190,OU,{f:BW}))+(t>w(1,'saiu')-.05?g('translate(300 440)',pa('M-90,-60L90,110M90,-60L-90,110','none',OU,52)+pa('M-90,-60L90,110M90,-60L-90,110','none','#e8283c',30)):''));
const telaL=t=>raiosT(t,'#e8283c','#ff6a5a')+g('translate(205 262) scale(1.2)',busto('loyola'))+T(570,140,'INÁCIO',96,'#fff',{f:BW,s:OU,sw:18})+T(570,232,'DE LOYOLA',78,YE,{s:OU,sw:15})+T(570,300,'1491 a 1556',58,'#fff',{s:OU,sw:11});
const sonho=t=>{const q=w(2,'impressionar')-.1;let r=ceu('#3a1a90','#ff5aa8')+raios(t,540,720,YE,16,.22)+[[150,330],[930,360],[210,900],[880,860],[540,240]].map(([x,y],i)=>est5(x,y+Math.sin(t*3+i)*12,46+8*Math.sin(t*4+i),YE,7)).join('');
 r+=pa('M260,1240L330,1040H750L820,1240Z','#ffd02e',OU,10)+g('translate(540 800) scale(1.25)',pa('M-100,190C-110,70 -70,40 0,40C70,40 110,70 100,190Z','#b9c4e0',OU,9)+pa('M0,44V190M-70,96H70','none','#7a86ac',9)+ci(0,-14,56,'#d9a27a',OU,8)+pa('M-62,-4C-76,-104 76,-104 62,-4L44,-22H-44Z','#b9c4e0',OU,8)+pa('M0,-82C10,-150 70,-150 90,-110C60,-120 40,-104 20,-76Z','#e8283c',OU,7)+[-1,1].map(d=>ci(d*18,-6,6,OU)).join('')+pa('M-14,18Q0,30 14,18','none','#7a2a30',6)+pa('M118,170V-90M84,96H152','none',OU,30)+pa('M118,170V-90M84,96H152','none','#f0f4ff',14));
 for(let i=0;i<6;i++){const x=70+i*188,y=1330-(t>q?Math.abs(Math.sin(t*6+i))*34:0);r+=t>q?ci(x,y,52,['#d9a27a','#8a5a3a','#e2b08c'][i%3],OU,8)+pa(`M${x-86},${y+190}C${x-86},${y+60} ${x+86},${y+60} ${x+86},${y+190}Z`,[PK,CY,LA,RX][i%4],OU,8):''}
 return r+et(t,w(2,'fama')-.1,250,'FAMA',YE,124)};
const c1521=t=>{const q=w(3,'quebrou')-.15,u=cl((t-A[3]-.4)/Math.max(.4,q-A[3]-.4)),v=cl((t-q)/.8),k=t>q?Math.sin(t*55)*16*(1-v):0;return ceu('#ff9a5a','#ffe0a0')+[0,1,2].map(i=>nuv(160+i*360+t*12,330+(i%2)*120,1,'#fff',.7)).join('')+g(`translate(${470+k} 180)`,castelo())+pa('M-100,1080C260,1000 820,1010 1200,1070V2300H-100Z','#4a9a5a',OU,9)
 +g('translate(150 1060)',pa('M-90,20L150,-70L176,-6L-60,80Z','#3a3854',OU,9)+ci(-20,60,56,'#a8672f',OU,10)+ci(-20,60,14,OU))+(u>0&&u<1?bala(mix(330,740,u),970-Math.sin(u*Math.PI)*330-u*60,34):'')+fogo(330,970,cl((t-A[3]-.35)/.5),90)+fogo(745,910,v,170)+T(540,400,'1521',190,'#fff',{f:BW,s:OU,sw:36,o:cl((t-A[3])/.3)})+et(t,w(3,'Espanha')-.1,500,'Espanha',CR,84)+et(t,q+.15,1280,'a perna quebrada',YE,104)};
const livro=(x,y,c,a,b,s=1,rot=0)=>g(`translate(${x} ${y}) rotate(${rot}) scale(${s})`,rr(-130,-170,280,350,'#12052a55',12)+rr(-140,-180,280,350,c,12,OU,10)+rr(-140,-180,34,350,'#00000033',8)+T(16,-70,a,58,'#fff',{s:OU,sw:11})+T(16,-8,b,58,'#fff',{s:OU,sw:11}));
const quartoI=t=>ceu('#6a4a8a','#c98a6a')+rr(660,250,260,330,'#8fd0ff',120,OU,12)+pa('M790,250V580M660,420H920','none',OU,10)+rr(-100,1210,1300,1000,'#7a4a34',0,OU,9)
 +rr(90,800,56,480,'#8a5230',14,OU,9)+rr(930,900,50,380,'#8a5230',14,OU,9)+rr(130,1040,820,130,'#fff4d6',20,OU,9)+rr(140,930,250,130,'#fff',40,OU,9)+LOY(300,860,1.05,{k:'#fff4d6',gola:0})+pa('M330,1160C330,990 480,960 640,980H940V1180H330Z','#e8283c',OU,10)+g(`rotate(${Math.sin(t*1.2)*.8} 800 900)`,pa('M620,1010L850,900','none',OU,92)+pa('M620,1010L850,900','none','#fffaf2',72)+pa('M660,950l40,76M716,922l40,76M772,896l40,76','none','#c9c0dc',9)+pa('M846,866V250','none',OU,8));
const cama=t=>{const n=w(4,'Não')-.05,d=w(4,'Deram')-.1;let r=quartoI(t);
 if(t<d)r+=pop(t,w(4,'livros')-.1,420,470,ci(250,700,20,CR,OU,7)+ci(290,650,32,CR,OU,7)+`<ellipse cx="420" cy="460" rx="330" ry="180" fill="${CR}" stroke="${OU}" stroke-width="10"/>`+livro(300,470,'#7a35d0','CAVA-','LEIROS',.72,-6)+livro(530,470,'#2346d8','AVEN-','TURA',.72,6))+(t>n?pop(t,n,420,460,pa('M300,350L540,580M540,350L300,580','none',OU,62)+pa('M300,350L540,580M540,350L300,580','none','#e8283c',36)):'');
 else r+=raios(t,520,480,'#fff2b0',14,.25)+pop(t,w(4,'Cristo')-.2,330,480,livro(330,480,'#2f9a66','VIDA DE','CRISTO',1.12,-5)+cruz(346,570,90,YE))+pop(t,w(4,'santos')-.35,730,480,livro(730,480,'#e8283c','VIDA DOS','SANTOS',1.12,5)+au(740,580,46));
 return r};
// bateria do coracao: a fama enche e esvazia; Jesus enche e fica
const cor2=(x,y,s,f,c)=>g(`translate(${x} ${y}) scale(${s})`,`<clipPath id="cf${c.slice(1)}"><rect x="-140" y="${100-220*f}" width="280" height="400"/></clipPath>`+pa('M0,110C-150,10 -110,-110 -44,-104C-14,-100 0,-74 0,-60C0,-74 14,-100 44,-104C110,-110 150,10 0,110Z','#ffffff33',OU,12)+g('',`<g clip-path="url(#cf${c.slice(1)})">`+pa('M0,110C-150,10 -110,-110 -44,-104C-14,-100 0,-74 0,-60C0,-74 14,-100 44,-104C110,-110 150,10 0,110Z',c)+'</g>')+pa('M0,110C-150,10 -110,-110 -44,-104C-14,-100 0,-74 0,-60C0,-74 14,-100 44,-104C110,-110 150,10 0,110Z','none',OU,12));
const vazio=t=>{const a=w(5,'fama')-.2,b=w(5,'vazio')-.5,f=cl((t-a)/.8)*(1-.94*io((t-b)/1.1));return ceu(f>.4?'#7a2ab8':'#2a2458',f>.4?'#ff7ab0':'#5a5088')+(f>.4?raios(t,540,760,YE,14,.2):'')+cor2(540,760,3+(f>.6?.12*Math.sin(t*9):0),f,'#ff3f9e')+et(t,w(5,'fama')-.1,270,'sonhar com fama',YE,104)+(t<b?et(t,w(5,'animado')-.1,1250,'animado na hora',CR,96):et(t,w(5,'vazio')-.1,1250,'vazio depois',CR,104))};
const fica=t=>{const a=w(5,'Jesus')-.3,f=cl((t-a)/.8);return ceu('#1c6ac8','#ffd88a')+raios(t,540,760,'#fff2b0',18,.3*f)+cor2(540,760,3.1+.08*Math.sin(t*3),f,'#ffb52e')+(f>.5?cruz(540,745,190,'#fffaf2'):'')+et(t,w(5,'seguir')-.1,270,'seguir Jesus',YE,112)+et(t,w(5,'ficava')-.15,1250,'a alegria ficava',CR,104)};
const lousa=(t,s)=>rr(60,270,960,620,'#8a5230',18,OU,11)+rr(92,302,896,556,'#1f6a54',8,OU,7)+s;
const latim=t=>ceu('#ffc26a','#ffe6b0')+rr(-100,1160,1300,900,'#a8672f',0,OU,9)+lousa(t,T(540,460,'LATIM',150,'#fff',{f:BW})+T(540,600,'rosa, rosae, rosae...',84,'#d8ffe8')+T(540,730,'?  ?  ?',130,YE,{f:BW}))+LOY(540,1020+Math.sin(t*3)*5,1.35)+rr(330,1230,420,52,'#c98a4a',10,OU,9)+rr(370,1282,34,150,'#a8672f',6,OU,8)+rr(676,1282,34,150,'#a8672f',6,OU,8)+pop(t,w(6,'não',2)-.1,770,980,T(790,1040,'?',170,YE,{f:BW,s:OU,sw:26}));
const sala=(t,i,o={})=>{const K=[['#e2b08c','#7a4420',CY],['#8a5a3a','#2a1a14',YE],['#d9a27a','#3a2418',PK],['#c48a64','#5a3018',LA]],m=(x,y,c,j)=>rr(x-112,y+120,224,40,'#c98a4a',10,OU,8)+rr(x-88,y+156,26,130,'#a8672f',6,OU,7)+rr(x+62,y+156,26,130,'#a8672f',6,OU,7);
 let r=ceu('#8fd0ff','#ffe6b0')+rr(-100,1130,1300,1000,'#c98a5a',0,OU,9)+lousa(t,T(540,430,o.l||'a  e  i  o  u',120,'#fff')+T(540,560,o.l2||'aula de latim',90,YE));
 [[150,960],[930,960]].forEach(([x,y],j)=>{const c=K[j];r+=pess(x,y+Math.sin(t*4+j)*6,.78,{k:c[2],p:c[0],h:c[1]})+m(x,y)});
 r+=LOY(540,860+Math.sin(t*2)*4,1.5)+rr(350,1130,380,48,'#c98a4a',10,OU,9);
 [[260,1120],[820,1120]].forEach(([x,y],j)=>{const c=K[j+2];r+=pess(x,y+Math.sin(t*4+j+2)*6,.8,{k:c[2],p:c[0],h:c[1]})+m(x,y)});return r};
const aula=t=>sala(t)+et(t,w(7,'33')-.1,200,'33 anos',YE,120)+et(t,w(7,'crianças')-.15,1330,'colegas: crianças',CR,92);
const zero=t=>g(`translate(540 860) scale(${1.05+.03*(t-w(8,'soldado'))}) translate(-540 -860)`,sala(t))+et(t,w(8,'soldado')-.1,200,'o soldado',YE,112)+et(t,w(8,'zero')-.15,1330,'começando do zero',CR,96);
const telaJ=t=>raiosT(t,'#2346d8','#4a7aff')+g('translate(398 330) scale(.84)',Array.from({length:24},(_,i)=>pa(i%2?'M-9,-140L0,-196L9,-140Z':'M-11,-140L0,-216L11,-140Z',YE,OU,5,`transform="rotate(${i*15+t*5})"`)).join('')+ci(0,0,142,YE,OU,9)+ci(0,0,118,'#fffaf2',OU,6)+T(0,34,'IHS',104,'#e8283c',{f:BW})+cruz(0,-68,64,'#e8283c'))+T(398,100,'COMPANHIA DE JESUS',88,'#fff',{s:OU,sw:15});
const nau=(t,x,y,s)=>g(`translate(${x} ${y}) rotate(${Math.sin(t*1.6)*3}) scale(${s})`,pa('M0,60V-330M-150,60V-210M150,60V-200','none',OU,20)+pa('M-110,-290C-60,-240 -60,-140 -110,-90H110C150,-140 150,-240 110,-290Z','#fffaf2',OU,9)+cruz(10,-190,120,'#e8283c')+pa('M-226,-180C-196,-140 -196,-80 -226,-40H-94C-70,-80 -70,-140 -94,-180ZM94,-170C120,-130 120,-80 94,-40H216C240,-80 240,-130 216,-170Z','#fff0c8',OU,8)+pa('M-270,20H270L210,150H-200Z','#a8672f',OU,10)+pa('M-250,64H250','none','#7a4420',9)+pa('M0,-330L70,-306L0,-282Z','#e8283c',OU,6));
const brasil=t=>{const u=out((t-w(9,'Em'))/6),k=w(9,'Evangelho')-.15;return ceu('#4ab0ff','#ffe6b0')+ci(200,420,96,'#ffe27a',OU,8)+[0,1].map(i=>nuv(480+i*320+t*8,330+i*90,1)).join('')+pa('M640,1010C760,900 900,880 1200,860V1200H640Z','#2f9a66',OU,9)+[[820,890,1],[940,860,1.2]].map(([x,y,s],i)=>g(`translate(${x} ${y}) scale(${s}) rotate(${Math.sin(t*1.4+i)*2})`,pa('M0,0C10,-60 -6,-120 6,-180','none',OU,30)+pa('M0,0C10,-60 -6,-120 6,-180','none','#a8672f',16)+[-150,-110,-70,-30].map(a=>pa('M0,0C40,-30 90,-20 116,24C80,4 40,10 0,0Z','#35b86a',OU,6,`transform="translate(6 -180) rotate(${a+60})"`)).join(''))).join('')
 +pa('M600,1040C780,990 960,990 1200,1000V1240H600Z','#ffe0a0',OU,8)+nau(t,mix(120,400,u),960+Math.sin(t*2)*10,1)+[0,1,2].map(i=>pa(`M-200,${1080+i*90}${Array.from({length:9},(_,j)=>`q90,${-36+Math.sin(t*2+i)*10} 180,0`).join('')}V2300H-200Z`,['#2346d8','#2a5af0','#3a72ff'][i],OU,8,`transform="translate(${Math.sin(t+i)*40} 0)"`)).join('')+et(t,w(9,'1549')-.1,220,'1549',YE,124)+et(t,w(9,'Brasil')-.1,1300,t<k?'Brasil':'o Evangelho no Brasil',CR,t<k?112:92)};
const fimc=t=>{const q=w(10,'Deus')-.15,v=out((t-q)/.6);return ceu(t<q?'#2a2458':'#ff7a5a',t<q?'#5a5088':'#ffe08a')+(t>q?raios(t,540,740,'#fff2b0',18,.3*v):'')+g(`translate(540 740) scale(${1.02+.01*Math.sin(t*2)})`,pa('M0,-240C-130,-310 -330,-300 -420,-250V230C-330,180 -130,180 0,250C130,180 330,180 420,230V-250C330,-300 130,-310 0,-240Z','#fffaf2',OU,12)+pa('M0,-240V250','none',OU,9)+[0,1,2,3,4].map(i=>pa(`M-360,${-170+i*68}Q-200,${-200+i*68} -56,${-160+i*68}`,'none','#c9bfe8',13)).join('')+(t<q?T(214,40,'FIM',150,OU,{f:BW}):g(`scale(${.8+.2*v})`,T(214,-90,'capítulo',84,'#7a35d0')+T(214,120,'2',200,'#e8283c',{f:BW,s:OU,sw:22}))))+et(t,w(10,'Parecia')+.1,260,t<q?'parecia o fim':'Deus começando outra',t<q?CR:YE,96)};
const porta_=t=>{const u=1-io((t-w(11,'Aquela')-.1)/1.1);return ceu('#241a5a','#4a3a8a')+rr(-100,1240,1300,1000,'#1a1240',0,OU,8)+(u>0?pa(`M350,1240L${330-240*u},1700H${750+240*u}L730,1240Z`,'#ffe27a','',0,`opacity="${.5*u}"`):'')+rr(320,380,440,870,'#5a3420',14,OU,12)+rr(352,412,376,838,'#ffe9a0',6)+g(`translate(352 0) scale(${1-.72*u} 1)`,rr(0,412,376,838,'#a8672f',6,OU,10)+rr(46,470,284,300,'#8a5230',8,OU,7)+rr(46,840,284,340,'#8a5230',8,OU,7)+ci(322,810,20,YE,OU,7))};
const amass=t=>{const q=w(11,'errado')-.15,v=cl((t-q)/.4);return ceu('#241a5a','#4a3a8a')+g(`translate(540 760) rotate(${3-v*7}) scale(1.4)`,planilha('PLANO 2026')+(t>q?g(`scale(${1.7-.7*out(v)})`,pa('M-140,-100L140,190M140,-100L-140,190','none',OU,66)+pa('M-140,-100L140,190M140,-100L-140,190','none','#e8283c',40),v*3):''))};
const leme=t=>ceu('#1c6ac8','#ffd88a')+raios(t,540,740,'#fff2b0',16,.28)+g(`translate(540 740) rotate(${Math.sin(t*1.1)*16})`,Array.from({length:8},(_,i)=>g(`rotate(${i*45})`,rr(-20,-400,40,400,'#a8672f',18,OU,9)+rr(-28,-420,56,110,'#c98a4a',26,OU,9))).join('')+`<circle r="250" fill="none" stroke="${OU}" stroke-width="84"/><circle r="250" fill="none" stroke="#c98a4a" stroke-width="62"/>`+ci(0,0,110,YE,OU,11))+cruz(540,725,150,'#fffaf2')+et(t,w(12,'comando')-.2,1290,'Deus no comando',YE,112);
const duas=t=>{const a=w(13,'vazio')-.3,b=w(13,'aproxima')-.2;return ceu('#4a2a9a','#ff8ab0')+pop(t,w(13,'Repara'),540,500,rr(80,280,920,430,'#2a2458',36,OU,12)+T(690,470,'me deixa',90,'#cfc6f0')+T(690,580,'vazio',130,'#fff',{f:BW,s:OU,sw:20})+cor2(270,500,1.35,.08,'#8a7ac0'))+pop(t,b,540,980,rr(80,760,920,430,YE,36,OU,12)+T(690,950,'me aproxima',88,OU)+T(690,1070,'de Deus',112,'#e8283c',{f:BW,s:'#fff',sw:16})+cor2(270,980,1.35+.08*Math.sin(t*6),1,'#ff5a4a'))};
const volta=t=>sala(t,0,{l:'RECOMEÇO',l2:'aula 1'})+et(t,w(14,'escola')-.1,200,'de volta à escola',YE,104);
const MK={},MP={},N1={esc:.38,noite:1};
const P=[
pl(0,'G',{gb:tiro}),
pl(w(0,'E')-.1,'R',{ce:'c_firm',he:'h_dele',z:CUc(2,2.15)}),
pl(A[1]-.12,'R',{ce:'c_dela',he:'h_cam',z:CUh(1.6,1.72),gf:cal26}),
pl(TV,'S',{ce:'c_dela',he:'h_dele',z:[1.3,540,820,1.03,540,960],anda:1,tel:telaL}),
pl(w(2,'Ele')-.12,'G',{gb:sonho}),
pl(A[3]-.12,'G',{gb:c1521}),
pl(A[4]-.15,'G',{gb:cama}),
pl(A[5]-.15,'S',{ce:'c_cam',he:'h_dele',z:[1.06,530,950,1.16,500,940],tel:telaL}),
pl(w(5,'Quando')-.12,'G',{gb:vazio}),
pl(w(5,'Quando',2)-.12,'G',{gb:fica}),
pl(A[6]-.15,'S',{ce:'c_dela',he:'h_cam',z:[1.06,550,950,1.16,580,940],tel:telaL}),
pl(w(6,'Para')-.12,'G',{gb:latim}),
pl(A[7]-.12,'G',{gb:aula}),
pl(A[8]-.15,'S',{ce:'c_dela',he:'h_cam',z:[1.08,560,950,1.16,580,940],tel:telaL}),
pl(w(8,'O')-.12,'G',{gb:zero}),
pl(A[9]-.15,'S',{ce:'c_cam',he:'h_dele',z:[1.04,540,960,1.14,540,950],tel:telaJ}),
pl(w(9,'Em')-.12,'G',{gb:brasil}),
pl(A[10]-.15,'G',{gb:fimc}),
pl(SAI,'R',{ce:'c_cam',he:'h_dele',z:CUc(1.75,1.9),...N1}),
pl(w(11,'Aquela')-.12,'G',{gb:porta_}),
pl(w(11,'aquele')-.12,'G',{gb:amass}),
pl(w(11,'Já')-.15,'R',{ce:'c_firm',he:'h_dele',z:CUc(2.2,2.4),...N1}),
pl(A[12]-.15,'R',{ce:'c_dela',he:'h_cam',z:CUh(1.8,1.95),...N1}),
pl(w(12,'Precise')-.12,'G',{gb:leme}),
pl(A[13]-.15,'R',{ce:'c_cam',he:'h_dele',z:CUc(1.75,1.85),...N1}),
pl(w(13,'Repara')-.12,'G',{gb:duas}),
pl(A[14]-.15,'R',{ce:'c_dela',he:'h_cam',z:CUh(1.7,1.8),...N1}),
pl(w(14,'Ele')-.12,'G',{gb:volta}),
pl(w(14,'aos')-.1,'R',{ce:'c_cam',he:'h_cam',z:[1.12,540,1020,1.22,540,1030],...N1})];
const GL=[w(0,'acabou')-.12,A[3]-.12];
const CAP=[];
