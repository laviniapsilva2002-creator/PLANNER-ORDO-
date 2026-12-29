// Episodio "Ano novo nao perdoa pecado" (Papo Reto, virada para 2027). Tempos de ano_tempo.py
const TV=Math.round((A[2]-1.35)*30)/30,V0=TV-2.6,VIN=V0,TUN=V0,CLI=-9,OFF=1e9,VOL=1e9,FIM=1e9,SAI=A[12]-.35;
const RE='#ff4a5e',GR='#22c77a',OR='#ffc21a',BZ='#d98a3a';
const xis=(x,y,s)=>pa(`M${x-s},${y-s}L${x+s},${y+s}M${x+s},${y-s}L${x-s},${y+s}`,'none',OU,s*.95)+pa(`M${x-s},${y-s}L${x+s},${y+s}M${x+s},${y-s}L${x-s},${y+s}`,'none','#fff',s*.55);
const certo=(x,y,s)=>[[OU,.95],['#fff',.55]].map(([c,k])=>pa(`M${x-s*1.1},${y+s*.05}L${x-s*.3},${y+s*.85}L${x+s*1.1},${y-s*.75}`,'none',c,s*k)).join('');
const bola=(x,y,w_,h,s,z,c=CR,dx=-1)=>rr(x-w_/2,y-h/2,w_,h,c,40,OU,9)+pa(`M${x+dx*w_*.28},${y+h/2-5}L${x+dx*w_*.4},${y+h/2+62}L${x+dx*w_*.12},${y+h/2-5}Z`,c,OU,9)+pa(`M${x+dx*w_*.27},${y+h/2-9}H${x+dx*w_*.13}`,'none',c,14)+s.map((l,i)=>T(x,y+z*.28+(i-(s.length-1)/2)*z*1.05,l,z,OU,{f:MO,w:800})).join('');
const telaP=t=>rr(0,0,796,536,'#ff6a1a')+raios(t,398,268,'#ffb52e',14,.35)+g(`translate(398 268) scale(${1+.015*Math.sin(t*4)}) rotate(-3)`,T(0,-20,'PAPO',210,'#fff',{f:BW,s:OU,sw:34})+T(0,180,'RETO',210,'#35e0f0',{f:BW,s:OU,sw:34}));
const telaB=(s,z,c='#7a35d0')=>t=>rr(0,0,796,536,c)+raios(t,398,268,'#fff',12,.08)+g('translate(398 190)',bola(0,0,690,270,s,z,CR,-1));
const telaT=(a,b,c,d=YE)=>t=>rr(0,0,796,536,c)+raios(t,398,268,'#fff',12,.12)+T(398,220,a,96,'#fff',{f:BW,s:OU,sw:18})+T(398,360,b,118,d,{f:BW,s:OU,sw:22});
const apo=(x,y,i)=>{const s=['#d9a27a','#c48a64','#e2b08c','#b98058'][i%4],h=['#4a2c1a','#e8e2f0','#2a1a14','#7a4a22'][(i*3)%4],r=['#a8324a','#2f9a66','#2346d8','#ff8420','#8a3fb0','#c9780a'][(i*5)%6];return g(`translate(${x} ${y}) scale(.92)`,pa('M-62,150C-66,70 -44,42 0,42C44,42 66,70 62,150Z',r,OU,7)+ci(0,0,42,s,OU,7)+pa('M-40,6C-40,52 -18,66 0,68C18,66 40,52 40,6C24,20 -24,20 -40,6Z',h,OU,5)+pa('M-44,-2C-50,-60 50,-60 44,-2C24,-26 -24,-26 -44,-2Z',h,OU,6)+ci(-14,-6,4.5,OU)+ci(14,-6,4.5,OU))};
const igreja=(t,u=0,o={})=>{const c=o.c||'#fffaf2',d='#d8344a';let r=pa('M110,1300V760H250V1300Z','#e8dcf4',OU,10)+pa('M830,1300V760H970V1300Z','#e8dcf4',OU,10)+pa('M95,765L180,610L265,765ZM815,765L900,610L985,765Z',d,OU,10)+pa('M240,1300V720L540,480L840,720V1300Z',c,OU,12)+pa('M205,745L540,475L875,745','none',d,34)+cruz(540,400,120,YE)+ci(540,745,72,'#2346d8',OU,10)+Array.from({length:8},(_,i)=>pa(`M540,745L${540+66*Math.cos(i*Math.PI/4+.39)},${745+66*Math.sin(i*Math.PI/4+.39)}`,'none',i%2?PK:YE,9)).join('')+ci(540,745,20,YE,OU,5)+[180,900].map(x=>pa(`M${x-28},960V880Q${x},840 ${x+28},880V960Z`,CY,OU,7)).join('');
 r+=pa('M410,1300V1030C410,860 670,860 670,1030V1300Z','#fff0a8',OU,12)+(u>0?pa(`M415,1300L${415-190*u},1420H${665+190*u}L665,1300Z`,'#ffe98a','',0,`opacity="${.75*u}"`)+cruz(540,1090,90*u+1,'#ffb52e'):'');const k=1-.78*u,P_=pa('M0,1294V1030C0,930 60,905 124,902V1294Z','#8a4a22',OU,9)+ci(104,1120,9,YE,OU,4)+pa('M30,1010V1260M78,960V1260','none','#6a3414',7);return r+g(`translate(416 0) scale(${k} 1)`,P_)+g(`translate(664 0) scale(${-k} 1)`,P_)};
const quarto=(t,q0)=>rr(-60,-300,1200,2400,'#3a2a8a')+rr(-60,1010,1200,1100,'#241a5a')+rr(610,330,300,350,'#ffe9a0',12,OU,11)+pa('M760,330V680M610,505H910','none',OU,11)+ci(840,410,34,'#fff',OU,6)+pa('M610,680L300,1240H760L910,680Z','#ffe9a0','',0,'opacity=".16"')+rr(60,860,470,170,'#ff3f9e',22,OU,11)+rr(60,800,130,130,'#fff',26,OU,10)+rr(40,1000,510,50,'#8a4a22',10,OU,9)
 +g('translate(660 850)',pa('M-70,300C-90,170 -60,60 10,60C80,60 96,150 84,220L150,240Q170,300 130,300Z','#2f9a66',OU,10)+ci(6,0,62,'#d9a27a',OU,9)+pa('M-58,-6C-64,-84 74,-88 68,-14C40,-40 0,-44 -20,-30C-30,-10 -44,0 -58,-6Z','#4a2c1a',OU,8)+pa('M-60,150L-130,90','none',OU,48)+pa('M-60,150L-130,90','none','#2f9a66',30)+pa('M-122,104C-150,80 -150,40 -140,16C-126,30 -112,70 -104,92Z','#d9a27a',OU,7))+cruz(300,470,170,YE);
const confessa=(t,q,e='')=>{const u=io((t-q)/.6);return raios(t,540,620,'#ffe9a0',16,.1+.2*u)+rr(130,330,820,820,'#8a4a22',30,OU,12)+rr(170,370,340,740,'#4a2412',14,OU,9)+rr(570,370,340,740,'#4a2412',14,OU,9)+g('translate(340 700) scale(1.15)',pa('M-120,300C-130,120 -80,60 0,60C80,60 130,120 120,300Z','#1c1826',OU,9)+pa('M-46,70L-60,300H-16L0,130L16,300H60L46,70L0,120Z','#8a3fb0',OU,7)+ci(0,0,66,'#d9a27a',OU,8)+pa('M-62,-6C-70,-86 70,-86 62,-6C40,-36 -40,-36 -62,-6Z','#a9a2b8',OU,7)+ci(-22,-2,6,OU)+ci(22,-2,6,OU)+pa('M-20,26Q0,42 20,26','none','#8a2a30',6))+g('translate(740 720) scale(1.1)',(u>0?ci(0,40,150*u,'#fff2b066'):'')+pa('M-110,300C-120,120 -76,60 0,60C76,60 120,120 110,300Z','#35c8e8',OU,9)+ci(0,0,64,'#c48a64',OU,8)+pa('M-62,4C-74,-90 74,-90 62,4C44,-34 -44,-34 -62,4Z','#2a1a14',OU,7)+(u>.5?ci(-22,0,6,OU)+ci(22,0,6,OU)+pa('M-24,24Q0,50 24,24','none','#8a2a30',7):pa('M-30,2Q-22,8 -14,2M14,2Q22,8 30,2M-14,32Q0,26 14,32','none',OU,6)))+cruz(540,250,130,YE)+e};
const icS=rr(-96,-6,192,60,'#7a35d0',16,OU,9)+rr(-96,-40,64,52,'#fff',14,OU,8)+ci(-46,-22,30,'#d9a27a',OU,7)+T(40,-40,'Zz',90,OU);
const fone=(on=1)=>rr(-56,-96,112,192,'#2a2346',20,OU,9)+rr(-44,-78,88,146,on?'#3a6af0':'#0e0c22',10)+(on?T(0,20,'♥',80,'#ff8ac8'):'');
const mancha=(x,y,s,t)=>g(`translate(${x} ${y}) scale(${s}) rotate(${Math.sin(t)*3})`,pa('M-70,10C-96,-40 -44,-78 -10,-60C20,-96 84,-66 74,-20C104,10 70,66 26,56C0,86 -60,70 -70,10Z','#3a2030',OU,8)+ci(-22,-14,10,'#5a3848')+ci(26,14,14,'#5a3848'));
const folha=(x,y,m,d,s=1,rot=0)=>g(`translate(${x} ${y}) rotate(${rot}) scale(${s})`,rr(-290,-330,600,680,'#12052a55',34)+rr(-300,-340,600,680,'#fffaf2',34,OU,12)+rr(-300,-340,600,170,'#ff3f9e',34,OU,12)+T(0,-222,m,120,'#fff',{s:OU,sw:12})+T(0,190,d,330,OU,{f:BW})+[-190,0,190].map(q=>rr(q-14,-384,28,92,'#c9c6dc',12,OU,7)).join(''));
const fogos=(t,t0)=>[[200,330,PK],[850,260,CY],[540,200,YE],[260,620,'#7a35ff'],[860,640,'#ff8420']].map(([x,y,c],i)=>{const d=(t-t0-i*.22)%1.7;if(t<t0+i*.22)return'';const u=out(cl(d/.9)),o=1-cl((d-.7)/.7);return Array.from({length:14},(_,k)=>{const a=k*Math.PI/7;return pa(`M${x+Math.cos(a)*60*u},${y+Math.sin(a)*60*u}L${x+Math.cos(a)*170*u},${y+Math.sin(a)*170*u}`,'none',c,11,`opacity="${o}"`)}).join('')}).join('');
const gancho=t=>pop(t,.25,540,330,folha(540,340,'JANEIRO','1',.62,-3));
const ic3=(t,t0,x,y,ic,s)=>pop(t,t0,x,y,rr(x-430,y-135,860,270,'#fff',36,OU,11)+g(`translate(${x-270} ${y}) scale(1.05)`,ic)+T(x-130,y+28,s,84,OU,{a:'start'}));
const mesmo=t=>ic3(t,w(1,'mesmo')-.15,540,430,fone(),'o mesmo celular')+ic3(t,w(1,'preguiça')-.3,540,740,icS,'a mesma preguiça')+ic3(t,w(1,'mesmo',2)-.12,540,1050,mancha(0,0,1.1,t),'o mesmo pecado');
// caderno de metas: q = [texto, tempo, marcado]
const caderno=(t,t0,ls,tit='METAS 2027')=>pop(t,t0,540,720,rr(130,270,840,900,'#12052a55',30)+rr(116,256,840,900,'#fffaf2',30,OU,12)+pa('M250,262V1150','none','#ff9ac0',7)+Array.from({length:6},(_,i)=>pa(`M130,${500+i*120}H942`,'none','#c9d8f4',6)).join('')+Array.from({length:7},(_,i)=>ci(116,350+i*120,20,'#c9c6dc',OU,7)).join('')+T(590,400,tit,120,'#2346d8')+ls.map(([s,q,ok],i)=>t<q?'':g('',rr(284,532+i*140,72,72,'#fff',12,OU,8)+(ok?certo(322,566+i*140,22).replace(/#fff/g,GR):'')+T(390,594+i*140,s,s.length>12?80:96,OU,{a:'start'}),cl((t-q)/.15))).join(''));
const lista=t=>{const q=w(1,'coisa')-.1;return raios(t,540,700,'#fff',14,.08)+caderno(t,w(1,'A',2)-.05,[['corpo',0,1],['dinheiro',0,1],['viagem',0,1]])+(t>q?g(`translate(0 ${Math.sin(t*5)*4})`,rr(276,940,620,110,YE,18,OU,9)+T(586,1026,'? ? ? ?',110,OU)):'')};
const metas=t=>{const q=w(2,'E',1)>w(2,'viagem')?w(2,'E',1):w(2,'E',2),f=w(2,'fora')-.12;return raios(t,540,700,'#fff',14,.08)+caderno(t,w(2,'corpo')-.45,[['corpo',w(2,'corpo')-.05,1],['dinheiro',w(2,'dinheiro')-.05,1],['viagem',w(2,'viagem')-.05,1]])+(t>q-.05?pop(t,q-.05,590,1030,rr(276,950,620,120,'#ffd0e4',18,OU,9)+T(586,1042,'alma?',112,OU)):'')+et(t,f,1300,'fora da lista',PK,110,540,'#fff')};
const vira=t=>{const q=A[4]+.55,u=cl((t-q)/.5);return rr(-60,-300,1200,2400,'#1c1560')+fogos(t,q+.25)+folha(540,740,u<.5?'DEZEMBRO':'JANEIRO',u<.5?'31':'1',1,0).replace('scale(1)',`scale(1 ${Math.max(.04,Math.abs(1-2*u))})`)+mancha(770,1000,1.5,t)+et(t,w(4,'pecado')-.2,1290,'a mancha continua',CR,88)};
const perdoa=t=>{const u=io((t-w(4,'Quem')-.1)/.9);return raios(t,540,640,'#ffe9a0',18,.12+.24*u)+ci(540,640,330+90*u,'#ffe9a044')+g('translate(540 640) scale(2.1)',busto('jesus'))+et(t,w(4,'Deus')-.15,1130,'só Deus perdoa',YE,118)};
const doze=(t,luz)=>[0,1,2,3,4].map(i=>{const x=130+i*205,y=990+(i%2)*34;return(luz>0?ci(x,y,120,`rgba(255,226,140,${.55*luz})`):'')+g(`translate(${x} ${y}) scale(1.35) translate(${-x} ${-y})`,apo(x,y,i))}).join('');
const joao=t=>{const q=w(5,'perdoardes')-.35;return rr(-60,-300,1200,2400,'#4a2a6a')+raios(t,540,480,'#ffe9a0',18,.2)+g('translate(540 480) scale(1.5)',busto('jesus'))+doze(t,cl((t-q)/.8))+et(t,q,1230,'“a quem perdoardes os pecados,',CR,64)+et(t,w(5,'serão')-.1,1330,'serão perdoados” · João 20,23',CR,64)};
const poder=t=>{const q=w(6,'poder')-.15,u=cl((t-q)/.7);return rr(-60,-300,1200,2400,'#4a2a6a')+raios(t,540,480,'#ffe9a0',18,.22)+g('translate(540 480) scale(1.5)',busto('jesus'))+(u>0?[0,1,2,3,4].map(i=>pa(`M540,660L${mix(540,130+i*205,u)},${mix(660,920,u)}`,'none','#ffe9a0',16,'opacity=".75"')).join(''):'')+doze(t,u)+et(t,q,1290,'foi Jesus quem deu',YE,100)};
const conf1=t=>confessa(t,w(5,'confissão'),et(t,w(5,'confissão')-.15,1240,'a confissão',YE,120));
const conf2=t=>confessa(t,w(7,'devolver')-.1,et(t,w(7,'devolver')-.1,1240,'de volta para Deus',YE,100));
const reza=t=>quarto(t)+et(t,w(6,'todo')-.1,1290,'todo dia, sim',YE,100);
// tres passos
const num=(t,t0,n,c)=>pop(t,t0,190,300,g(`rotate(${Math.sin(t*2)*4} 190 300)`,ci(190,300,120,c,OU,13)+T(190,362,n,170,'#fff',{f:BW,s:OU,sw:22})));
const relogio=(x,y,s,u)=>{const a=u*2*Math.PI-Math.PI/2;return g(`translate(${x} ${y}) scale(${s})`,rr(-26,-196,52,50,'#c9c6dc',10,OU,9)+ci(0,0,150,'#fff',OU,13)+(u>0?pa(`M0,0V-120A120,120 0 ${u>.5?1:0} 1 ${120*Math.cos(a)},${120*Math.sin(a)}Z`,'#ffd86a'):'')+T(0,24,'10',120,OU,{f:BW})+T(0,88,'min',62,OU))};
const p1=t=>{const q=w(8,'olha')-.1;return raios(t,540,700,'#fff',14,.08)+(t<q?relogio(540,720,1.75,cl((t-w(8,'para')+.1)/1.6)*.99):pop(t,q,540,740,caderno(9,0,[['onde eu amei?',0,0],['onde eu falhei?',0,0],['onde Deus agiu?',0,0]],'MEU 2026')))+num(t,w(8,'Primeira')-.1,'1',PK)+et(t,q+.5,1300,'com sinceridade',YE,100)};
const p2=t=>raios(t,540,800,'#ffe9a0',16,.14)+g('translate(540 800) scale(.86) translate(-540 -860)',igreja(t,io((t-w(9,'padre'))/1)))+num(t,w(9,'Segunda')-.1,'2','#ff8420')+et(t,w(9,'confessa')-.15,1310,'se confessa',YE,110);
const sem=t=>{const q=w(9,'primeira')-.15;return raios(t,540,700,'#fff',14,.08)+rr(110,360,860,780,'#fffaf2',34,OU,12)+rr(110,360,860,170,'#ff3f9e',34,OU,12)+T(540,480,'JANEIRO 2027',118,'#fff',{s:OU,sw:12})+Array.from({length:12},(_,i)=>{const x=210+(i%4)*220,y=640+Math.floor(i/4)*180,h=i<7&&t>q+i*.07;return(h?rr(x-88,y-76,176,150,YE,22,OU,8):'')+T(x,y+32,i+1,84,OU,{f:BW,o:i<7?1:.35})}).join('')+et(t,q+.4,1290,'primeira semana',YE,104)};
const p3=t=>{const q=w(10,'10')-.1,k=w(10,'sem')-.1;return raios(t,540,700,'#ffe9a0',14,.1)+(t<q?pop(t,A[10]+.1,540,740,g(`translate(540 1010)`,pa('M-150,0H150L110,190H-110Z','#d9743a',OU,12)+pa(`M0,0V${-240*cl((t-w(10,'pequena')+.1)/1.1)}`,'none',OU,t>w(10,'pequena')-.1?34:0)+pa(`M0,0V${-240*cl((t-w(10,'pequena')+.1)/1.1)}`,'none','#2fa85a',18)+(t>w(10,'pequena')+.7?pa('M0,-150C-90,-230 -150,-190 -160,-150C-110,-110 -50,-110 0,-150ZM0,-210C90,-300 150,-260 160,-210C110,-170 50,-170 0,-210Z','#4ac86a',OU,10):''))):relogio(330,760,1.35,cl((t-q)/2.6)*.99)+g('translate(750 770) scale(2.1)',fone(t<k?1:0)+(t>k?xis(0,-4,46).replace(/#fff/g,RE):'')))+num(t,w(10,'Terceira')-.1,'3','#2346d8')+(t<q?et(t,w(10,'todo')-.15,1310,'pequena, todo dia',YE,100):et(t,k,1290,'sem celular na mão',CR,92))};
const larga=t=>{const q=w(11,'fevereiro')-.75,u=cl((t-q)/.6);return raios(t,540,700,'#fff',14,.08)+['ler 50 livros','acordar às 5h','treinar todo dia','rezar 3 horas','não errar nunca'].map((s,i)=>{const t0=w(11,'prometer')-.1+i*.17,y=430+i*150,ro=(R(i+3)-.5)*8;return pop(t,t0,540,y,g(`translate(${540+(R(i)-.5)*90+u*(R(i+7)-.5)*500} ${y+u*u*(1500-i*80)}) rotate(${ro+u*(R(i+2)-.5)*160})`,rr(-330,-62,660,124,['#ffe58a','#ffb8d4','#b8f0ff','#d8c8ff','#c8f4c0'][i],10,OU,9)+T(0,28,s,88,OU)))}).join('')+(t<q?et(t,w(11,'janeiro')-.15,250,'JANEIRO',YE,120):et(t,q+.1,700,'FEVEREIRO',PK,150,540,'#fff'))};
const nome=t=>raios(t,540,640,'#ffe9a0',18,.26)+ci(540,640,420,'#ffe9a044')+g(`translate(540 640) scale(${2.15+.03*Math.sin(t*2)})`,busto('jesus'))+et(t,w(13,'Jesus')-.08,1130,'JESUS CRISTO',YE,130);
const MK={},MP={},N1={esc:.38,noite:1},GL=[A[8]-.15],CAP=[];
const P=[
pl(0,'R',{ce:'c_cam',he:'h_dele',z:CUc(1.45,1.6),gf:gancho}),
pl(A[1]-.12,'R',{ce:'c_dela',he:'h_cam',z:CUh(2,2.1)}),
pl(w(1,'mesmo')-.2,'G',{gb:mesmo}),
pl(w(1,'A',2)-.15,'G',{gb:lista}),
pl(TV,'S',{ce:'c_cam',he:'h_dele',z:[1.25,540,820,1.03,540,960],anda:1,tel:telaP}),
pl(w(2,'corpo')-.5,'G',{gb:metas}),
pl(A[3]-.12,'S',{ce:'c_dela',he:'h_cam',z:[1.1,560,950,1.22,590,940],tel:t=>rr(0,0,796,536,RX)+raios(t,398,200,'#fff',12,.12)+T(398,130,'VIRAR O ANO',84,'#fff',{f:BW,s:OU,sw:18})+T(398,245,'OU A VIDA?',92,YE,{f:BW,s:OU,sw:20})}),
pl(A[4]-.12,'G',{gb:vira}),
pl(w(4,'Quem')-.12,'G',{gb:perdoa}),
pl(A[5]-.12,'S',{ce:'c_dela',he:'h_cam',z:SCh(1.85,2),tel:telaP}),
pl(w(5,'Ele')-.12,'G',{gb:joao}),
pl(w(5,'É',2)-.15,'G',{gb:conf1}),
pl(A[6]-.12,'S',{ce:'c_firm',he:'h_dele',z:[1.05,540,950,1.14,515,945],tel:telaB(['“Eu me confesso','direto com Deus.”'],64)}),
pl(w(6,'Pedir')-.12,'G',{gb:reza}),
pl(w(6,'Mas',2)-.12,'G',{gb:poder}),
pl(A[7]-.15,'S',{ce:'c_dela',he:'h_cam',z:SCh(2,2.15),tel:telaT('VERGONHA?','NORMAL','#2346d8')}),
pl(w(7,'Mas')-.12,'G',{gb:conf2}),
pl(A[8]-.15,'S',{ce:'c_cam',he:'h_dele',z:SCc(1.8,1.95),tel:telaT('FAZ','3 COISAS','#ff6a1a')}),
pl(w(8,'Primeira')-.12,'G',{gb:p1}),
pl(A[9]-.12,'G',{gb:p2}),
pl(w(9,'Se',2)-.12,'G',{gb:sem}),
pl(A[10]-.12,'G',{gb:p3}),
pl(A[11]-.12,'S',{ce:'c_dela',he:'h_cam',z:SCh(1.9,2),tel:telaT('PEQUENA','MESMO','#c4162e')}),
pl(w(11,'Não')-.12,'G',{gb:larga}),
pl(SAI,'R',{ce:'c_cam',he:'h_dele',z:CUc(1.6,1.72),...N1}),
pl(w(12,'Vida')-.12,'R',{ce:'c_cam',he:'h_dele',z:CUc(2.2,2.35),...N1}),
pl(A[13]-.15,'R',{ce:'c_dela',he:'h_cam',z:CUh(1.9,2),...N1}),
pl(w(13,'Jesus')-.12,'G',{gb:nome}),
pl(A[14]-.2,'R',{ce:'c_cam',he:'h_dele',z:CUc(1.8,1.95),...N1}),
pl(w(14,'Não',2)-.12,'R',{ce:'c_cam',he:'h_cam',z:[1.12,540,1020,1.22,540,1030],esc:.3,noite:1})];
