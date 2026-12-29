// Episodio "Constantino fundou a Igreja Catolica?": planos e artes. Tempos de constantino_tempo.py; pecas em tv-base.js, motor em tv-motor.js
const TV=Math.round((A[2]-1.35)*30)/30,V0=TV-2.6,VIN=V0,TUN=V0,CLI=-9,OFF=1e9,VOL=1e9,FIM=1e9,SAI=A[7]-.35;
const X_=(t,t0,x,y,s=1)=>t<t0?'':g(`translate(${x} ${y}) rotate(-8) scale(${s*(2.2-1.2*back((t-t0)/.22))})`,pa('M-90,-90L90,90M90,-90L-90,90','none',OU,64)+pa('M-90,-90L90,90M90,-90L-90,90','none','#ff3a4a',38),cl((t-t0)/.08));
// comentario de rede social, com o X quando a frase cai
const coment=(t,t0,ls,tx)=>pop(t,t0,540,330,rr(78,186,940,300,'#12052a88',40)+rr(70,170,940,300,CR,40,OU,8)+ci(160,262,52,'#b9b4d8',OU,6)+ci(160,246,20,'#7d76a8')+pa('M124,298Q160,250 196,298','#7d76a8')+T(236,238,'comentário',46,'#7d76a8',{a:'start'})+ls.map((l,i)=>T(236,312+i*68,l,54,OU,{a:'start',f:MO,w:800})).join(''))+(tx?X_(t,tx,925,268,.62):'');
const retr=(t,t0,k,n,s,y=680)=>g(`translate(540 ${y}) scale(${2+.03*Math.sin(t)})`,busto(k))+et(t,t0,y+400,n,YE,92)+(s?T(540,y+500,s,54,'#fff',{s:OU,sw:9}):'')+T(540,y+565,'retrato simbólico',38,'#ffffffaa');
// 32 bispos de Roma ate o Edito de Milao
const NP='Pedro Lino Anacleto Clemente Evaristo Alexandre Sisto_I Telésforo Higino Pio Aniceto Sotero Eleutério Vítor Zeferino Calisto Urbano Ponciano Antero Fabiano Cornélio Lúcio Estêvão Sisto_II Dionísio Félix Eutiquiano Caio Marcelino Marcelo Eusébio Melquíades'.split(' ').map(s=>s.replace('_',' '));
const papas=(t,a,b,n,fim)=>NP.slice(0,n).map((s,i)=>{const x=165+(i%4)*250,y=440+Math.floor(i/4)*104,m=i==31;return pop(t,a+i*(b-a)/n,x,y,rr(x-119,y-45,238,90,m?'#fff':[CY,'#ff9ad0',YE][Math.floor(i/4)%3],18,OU,6)+T(x-108,y+13,i+1,38,m?'#d8344a':'#6a2a5a',{a:'start'})+T(x+16,y+15,s,s.length>9?42:46,OU),.22)}).join('');
const trinta=t=>{const q=w(0,'trigésimo')-.05;return T(540,320,'a Igreja já tinha Papa',84,YE,{s:OU,sw:14})+papas(t,w(0,'já')-.1,q,32)+(t>q?pop(t,q,540,790,rr(110,600,860,390,'#7a35d0',44,OU,12)+T(540,790,'32º PAPA',150,'#fff',{f:BW,s:OU,sw:26})+T(540,900,'São Melquíades, ano 313',72,YE,{s:OU,sw:11})):'')};
const antesd=t=>T(540,300,'os Papas antes dele',88,YE,{s:OU,sw:14})+papas(t,w(9,'quem')-.1,w(9,'dele')+.1,31);
const igreja=(t,u=0,o={})=>{const c=o.c||'#fffaf2',d='#d8344a';let r=pa('M110,1300V760H250V1300Z','#e8dcf4',OU,10)+pa('M830,1300V760H970V1300Z','#e8dcf4',OU,10)+pa('M95,765L180,610L265,765ZM815,765L900,610L985,765Z',d,OU,10)+pa('M240,1300V720L540,480L840,720V1300Z',c,OU,12)+pa('M205,745L540,475L875,745','none',d,34)+cruz(540,400,120,YE)+ci(540,745,72,'#2346d8',OU,10)+Array.from({length:8},(_,i)=>pa(`M540,745L${540+66*Math.cos(i*Math.PI/4+.39)},${745+66*Math.sin(i*Math.PI/4+.39)}`,'none',i%2?PK:YE,9)).join('')+ci(540,745,20,YE,OU,5)+[180,900].map(x=>pa(`M${x-28},960V880Q${x},840 ${x+28},880V960Z`,CY,OU,7)).join('');
 r+=pa('M410,1300V1030C410,860 670,860 670,1030V1300Z','#fff0a8',OU,12)+(u>0?pa(`M415,1300L${415-190*u},1420H${665+190*u}L665,1300Z`,'#ffe98a','',0,`opacity="${.75*u}"`)+cruz(540,1090,90*u+1,'#ffb52e'):'');const k=1-.78*u,P_=pa('M0,1294V1030C0,930 60,905 124,902V1294Z','#8a4a22',OU,9)+ci(104,1120,9,YE,OU,4)+pa('M30,1010V1260M78,960V1260','none','#6a3414',7);return r+g(`translate(416 0) scale(${k} 1)`,P_)+g(`translate(664 0) scale(${-k} 1)`,P_)};
const chama=(t,x,y,s,i)=>{const h=1+.16*Math.sin(t*13+i*2);return g(`translate(${x} ${y}) scale(${s} ${s*h})`,pa('M0,0C-90,-10 -96,-100 -40,-150C-44,-110 -20,-104 -10,-130C-6,-190 20,-220 40,-240C34,-180 96,-130 84,-60C78,-14 40,0 0,0Z','#ff7a1a',OU,7)+pa('M2,-6C-46,-14 -46,-66 -10,-100C-6,-70 14,-70 20,-120C50,-80 58,-14 2,-6Z',YE))};
const dioc=t=>retr(t,w(2,'imperador')-.05,'diocleciano','DIOCLECIANO','imperador de Roma')+et(t,A[2]+.15,235,'ano 303',PK,120,540,'#fff');
const destroi=t=>{const q=w(2,'destruir'),k=cl((t-q)/.9),j=t>q&&k<1?Math.sin(t*70)*9*(1-k):0;return g(`translate(${540+j} ${780+k*26}) rotate(${-5*io(k)}) scale(.86) translate(-540 -780)`,igreja(t)+(k>0?pa('M540,500L500,620L570,700L510,860L590,980','none',OU,16*k+2)+pa('M300,760L370,850L330,960L400,1080M800,740L740,860L800,1000','none',OU,13*k+1)+pa('M95,765L180,610L265,765L200,700Z','#2a1030'):'')+Array.from({length:12},(_,i)=>{const d=t-q-R(i)*.5;return d<0?'':rr(120+i*75+Math.sin(i)*40,650+R(i+4)*200+d*d*900,34+R(i)*30,30+R(i+2)*24,'#cbbfe0',5,OU,5,`transform="rotate(${d*120} ${120+i*75} 800)"`)}).join(''))+[150,340,760,950].map((x,i)=>t>q+.15+i*.1?chama(t,x,1240,1.05*back((t-q-.15-i*.1)/.3),i):'').join('')};
const queima=t=>{const q=w(2,'queimar')-.1;return et(t,q,260,'queimar as Escrituras',CR,84)+g(`translate(540 760) rotate(${Math.sin(t*2)*1.5})`,rr(-330,-230,660,440,'#f3dfae',10,OU,10)+rr(-390,-270,90,520,'#d8b878',40,OU,10)+rr(300,-270,90,520,'#d8b878',40,OU,10)+Array.from({length:8},(_,i)=>rr(-250,-170+i*44,[480,440,500,400,470,500,380,430][i],15,'#b08a50',6)).join('')+cruz(0,0,150,'#d8344a'))+[190,370,540,710,890].map((x,i)=>chama(t,x,1190,(i%2?1.25:1.6)*back((t-q-i*.07)/.35),i)).join('')};
const r300=t=>regua(t,w(1,'uma')-.1,w(1,'300')-.1,'33','Jesus','313','Constantino','quase 300')+T(540,870,'datas aproximadas',42,'#ffffffaa');
const r10=t=>regua(t,A[3],w(3,'313')-.1,'303','Diocleciano','313','Constantino','10 anos');
const edito=t=>perg(t,w(3,'Edito')-.15,110,240,860,820,cruz(540,370,110,'#d8344a')+T(540,560,'EDITO DE MILÃO',80,'#8a3206',{f:BW})+T(540,640,'ano 313',72,'#8a4a1a')+texto(t,200,770,700,'Liberdade para *os cristãos* seguirem a sua fé.',62,{t1:w(3,'Milão')-.1,t2:w(3,'Milão')+.5,mc:YE,lh:1.35})+T(540,1010,'resumo do que o edito garantiu',40,'#8a4a1a'));
const elo=(x,y,a)=>`<ellipse cx="${x}" cy="${y}" rx="74" ry="42" transform="rotate(${a} ${x} ${y})" fill="none" stroke="${OU}" stroke-width="42"/><ellipse cx="${x}" cy="${y}" rx="74" ry="42" transform="rotate(${a} ${x} ${y})" fill="none" stroke="#b9b4d8" stroke-width="24"/>`;
const livre=t=>{const q=w(3,'liberdade'),u=out((t-q)/.6),lado=s=>g(`translate(${s*u*170} ${u*u*150}) rotate(${s*u*22} 540 800)`,[0,1,2,3].map(i=>elo(540+s*(70+i*112),800,i%2?0:s*14)).join(''));return raios(t,540,760,YE,14,.05+.13*u)+lado(-1)+lado(1)+(u>0?cruz(540,770,330*back((t-q)/.35),YE):'')+et(t,q,330,'LIBERDADE',PK,140,540,'#fff')+et(t,w(3,'cristãos')-.05,1190,'para os cristãos',CR,90)};
const respira=t=>{const q=w(3,'deixou'),u=io((t-q)/.8),f=.84*(1+.022*Math.sin((t-q)*4.2));return raios(t,540,800,'#ffe9a0',14,.08+.16*u)+g(`translate(540 1240) scale(${f} ${f*(1+.02*Math.sin((t-q)*4.2))}) translate(-540 -1300)`,igreja(t,u))};
const just=t=>retr(t,w(4,'São')-.05,'justino','SÃO JUSTINO','Primeira Apologia, capítulo 67')+et(t,w(4,'155')-.3,235,'ano 155',PK,120,540,'#fff');
const IC=[pa('M-60,-34Q-30,-52 0,-30Q30,-52 60,-34V40Q30,24 0,44Q-30,24 -60,40Z','#fff',OU,7)+pa('M0,-30V44','none',OU,6),pa('M-62,-40H62V28H-8L-36,56V28H-62Z','#fff',OU,7)+pa('M-36,-14H36M-36,8H14','none',OU,7),pa('M-8,52C-40,30 -34,-10 -10,-54L0,-30L10,-54C34,-10 40,30 8,52Z','#f0c09a',OU,7)+pa('M0,-30V50','none',OU,5),ci(0,0,50,'#fff4d6',OU,7)+pa('M0,-28V28M-28,0H28','none','#c9a870',9),pa('M-42,-52H42Q42,6 0,8Q-42,6 -42,-52Z',YE,OU,7)+pa('M0,8V44M-28,50H28','none',OU,12)+pa('M-34,-36H34Q28,-8 0,-6Q-28,-8 -34,-36Z','#a8203c'),pa('M-42,-10H42Q42,40 0,42Q-42,40 -42,-10Z',YE,OU,7)+ci(0,-30,26,'#fff',OU,6)+pa('M0,42V56M-26,58H26','none',OU,10)];
const missa=t=>T(540,290,'a missa de domingo',98,YE,{s:OU,sw:15})+[['leituras','leituras'],['homilia','homilia'],['preces','preces'],['pão','pão'],['vinho','vinho'],['comunhão','comunhão']].map(([p,s],i)=>{const x=i%2?775:305,y=510+Math.floor(i/2)*300;return pop(t,w(4,p)-.08,x,y,rr(x-215,y-125,430,250,[CY,'#ff9ad0',YE][Math.floor(i/2)],34,OU,9)+g(`translate(${x} ${y-32}) scale(1.15)`,IC[i])+T(x,y+100,s,74,OU))}).join('');
const r155=t=>regua(t,w(4,'Constantino')-.1,w(4,'tinha'),'155','São Justino','272','Constantino','+100 anos')+T(540,870,'nascimento por volta de 272',44,'#ffffffcc');
const teod=t=>retr(t,w(5,'Teodósio')-.08,'teodosio','TEODÓSIO','imperador, Edito de Tessalônica')+et(t,w(5,'380')-.1,235,'ano 380',PK,120,540,'#fff');
const r380=t=>regua(t,w(5,'Constantino')-.1,w(5,'mais'),'337','Constantino','380','Teodósio','+40 anos')+T(540,870,'Constantino morreu em 337',44,'#ffffffcc');
const bispo=(c,s,b)=>pa('M-62,150C-62,60 -40,40 0,40C40,40 62,60 62,150Z',c,OU,7)+pa('M-12,42V150H12V42Z',YE,OU,4)+ci(0,4,40,s,OU,7)+pa('M-38,2C-40,50 -20,72 0,76C20,72 40,50 38,2C26,16 14,12 0,12C-14,12 -26,16 -38,2Z',b,OU,5)+pa('M-9,26Q0,31 9,26','none','#8a2a30',5)+ci(-14,-6,5,OU)+ci(14,-6,5,OU)+pa('M-42,-22C-46,-70 -14,-104 0,-116C14,-104 46,-70 42,-22Z','#fff',OU,7)+pa('M0,-100V-26M-20,-60H20','none','#d8344a',9);
const niceia=t=>{const q=w(6,'ensinou')-.1,on=t>q;let r=et(t,w(6,'Constantino')-.05,260,'Niceia, ano 325',YE,100);const C=['#a8324a','#2f9a66','#2346d8','#8a3fb0','#ff8420'],S=['#d9a27a','#b98058','#e2b08c','#c48a64','#8a5a3a'];
 [[5,560,.95],[6,790,1.02],[5,1040,1.12]].forEach(([n,y,s],l)=>{for(let i=0;i<n;i++){const k=l*6+i,x=540+(i-(n-1)/2)*(l==1?168:196);r+=pop(t,w(6,'Constantino')+.05+k*.045,x,y,g(`translate(${x} ${y-(on?Math.abs(Math.sin(t*4+k))*9:0)}) scale(${s})`,(on?ci(0,-6,92,'#fff2b055'):'')+bispo(C[k%5],S[(k*2)%5],['#e8e2f0','#5a3a24','#8a8498','#3a2a30'][(k*3)%4])),.25)}});return r+(on?et(t,w(6,'bispos')-.1,1270,'os bispos',CR,100):'')};
const achou=t=>{const q=w(7,'encontrou'),u=io((t-q)/.7);return raios(t,540,800,'#ffe9a0',14,.08+.18*u)+g('translate(540 780) scale(.86) translate(-540 -860)',igreja(t,u))};
const jesus=t=>{const q=w(8,'Jesus');return raios(t,540,640,YE,16,.18)+g(`translate(540 640) scale(${2.15+.03*Math.sin(t*2)})`,busto('jesus'))+et(t,q-.05,1070,'JESUS CRISTO',YE,110)+et(t,w(8,'na')-.05,1210,'fundou a Igreja',CR,80)};
const MK={},MP={};
const CF=['“Constantino fundou','a Igreja Católica.”'],CM=['“Foi ele que','inventou a missa.”'],CO=['“Ele fez a religião','oficial do Império.”'];
const P=[
pl(0,'R',{ce:'c_firm',he:'h_ler',z:CUh(1.62,1.72),gf:t=>coment(t,.12,CF)}),
pl(w(0,'Essa')-.1,'R',{ce:'c_firm',he:'h_firm',z:CUh(2.3,2.5),gf:t=>coment(t,-1,CF,w(0,'problema')-.05)}),
pl(w(0,'quando')-.1,'G',{gb:t=>retr(t,w(0,'Constantino',2)-.05,'constantino','CONSTANTINO','imperador de Roma')+et(t,w(0,'liberdade')-.1,235,'ano 313',PK,120,540,'#fff')}),
pl(w(0,'a',2)-.08,'G',{gb:trinta}),
pl(A[1]-.12,'R',{ce:'c_cam',he:'h_dele',z:CUc(2,2.15)}),
pl(w(1,'uma')-.1,'G',{c:GC,ce:'c_firm',gb:r300}),
pl(TV,'S',{ce:'c_dela',he:'h_dele',z:[1.3,540,820,1.03,540,960],anda:1,tel:arq}),
pl(A[2]-.1,'G',{gb:dioc}),
pl(w(2,'mandou')-.1,'G',{gb:destroi,frio:1}),
pl(w(2,'queimar')-.15,'G',{gb:queima,frio:1}),
pl(w(2,'Ninguém')-.1,'S',{ce:'c_dela',he:'h_cam',z:SCh(2.1,2.3),tel:arq,nome:'h'}),
pl(A[3]-.12,'G',{c:GC,ce:'c_cam',gb:r10}),
pl(w(3,'veio')-.1,'G',{gb:edito}),
pl(w(3,'E')-.1,'S',{ce:'c_cam',he:'h_dele',z:SCc(2.1,2.25),tel:arq,nome:'c'}),
pl(w(3,'Deu')-.1,'G',{gb:livre}),
pl(w(3,'Ele')-.1,'S',{ce:'c_firm',he:'h_dele',z:SCc(3,3.2),tel:arq}),
pl(w(3,'Ele',2)-.1,'G',{gb:respira}),
pl(A[4]-.12,'S',{ce:'c_dela',he:'h_ler',z:SCh(2.0,2.1),tel:arq,gf:t=>coment(t,A[4],CM,w(4,'Também')-.05)}),
pl(w(4,'Por')-.1,'G',{gb:just}),
pl(w(4,'já')-.1,'G',{gb:missa}),
pl(w(4,'Constantino')-.1,'G',{h:GC,he:'h_firm',gb:r155}),
pl(A[5]-.12,'S',{ce:'c_cam',he:'h_dele',z:SCc(2.0,2.1),tel:arq,gf:t=>coment(t,A[5],CO,w(5,'Errado')-.05)}),
pl(w(5,'Foi',2)-.1,'G',{gb:teod}),
pl(w(5,'Constantino')-.1,'G',{c:GC,ce:'c_firm',gb:r380}),
pl(A[6]-.12,'S',{ce:'c_dela',he:'h_cam',z:SCh(2.5,2.65),tel:arq}),
pl(w(6,'Constantino')-.1,'G',{gb:niceia}),
pl(w(6,'E',2)-.1,'S',{ce:'c_dela',he:'h_firm',z:SCh(2.3,2.6),tel:arq}),
pl(SAI,'R',{ce:'c_cam',he:'h_dele',z:[1.55,340,1050,1.75,305,1050],esc:.38,noite:1}),
pl(w(7,'Ele')-.1,'G',{gb:achou}),
pl(w(7,'Viva')-.12,'R',{ce:'c_firm',he:'h_dele',z:CUc(2.3,2.5),esc:.38,noite:1}),
pl(A[8]-.15,'R',{ce:'c_dela',he:'h_cam',z:CUh(1.8,1.95),esc:.38,noite:1}),
pl(w(8,'Eles')-.1,'R',{ce:'c_dela',he:'h_firm',z:CUh(2.5,2.6),esc:.38,noite:1}),
pl(w(8,'Jesus')-.12,'G',{gb:jesus}),
pl(A[9]-.15,'R',{ce:'c_cam',he:'h_dele',z:CUc(1.9,2.1),esc:.38,noite:1}),
pl(w(9,'então')-.1,'G',{gb:antesd}),
pl(B[9]+.35,'R',{ce:'c_cam',he:'h_cam',z:[1.12,540,1020,1.2,540,1030],esc:.3,noite:1})];
const GL=[w(0,'trigésimo')-.05,w(3,'liberdade'),w(7,'encontrou'),w(8,'Jesus')-.12];
const CAP=[[w(2,'Ninguém')+.1,'santidade.com › os fatos']];
