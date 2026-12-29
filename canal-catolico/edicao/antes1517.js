// Episodio "Onde estava a Igreja antes de 1517?": planos, artes e atuacao. Tempos de antes1517_tempo.py; motor igual ao de igreja.js
const A=L.map(l=>l.a),B=L.map(l=>l.b),NZ=s=>s.normalize('NFD').replace(/[^\w ]/g,'').toLowerCase(),PL=L.map(l=>l.s.split(' '));
const w=(i,p,n=1)=>{const k=PL[i].findIndex(x=>NZ(x)==NZ(p)&&!--n);if(k<0)throw Error(i+' '+p);return L[i].w[k]};
const RC=[274,955,1.07],RH=[804,1000,1],SC=[238,727,.6],SH=[838,745,.585],K=1.8;
const TV=Math.round((A[3]-1.35)*30)/30,V0=TV-2.6,VIN=V0,TUN=V0,CLI=-9,OFF=1e9,VOL=1e9,FIM=1e9,SAI=A[7]-.35;
const et=(t,t0,y,s,cor=CR,z=60,x=540,c=OU)=>pop(t,t0,x,y,rr(x-s.length*z*.21-34,y-z*.72,s.length*z*.42+68,z*1.36,cor,22,OU,7)+T(x,y+z*.27,s,z,c));
// ---------- artes
const busca=t=>{const s='onde estava a Igreja?',n=Math.min(s.length,7+Math.floor(cl(t/1.5)*s.length));return jan(90,220,900,220,'santidade.com',rr(130,310,680,92,'#fff',46,OU,6)+rr(830,310,120,92,YE,46,OU,6)+`<circle cx="884" cy="350" r="17" fill="none" stroke="${OU}" stroke-width="8"/>`+pa('M897,363L913,380','none',OU,10)+T(170,374,s.slice(0,n)+(t%.8<.45?'|':''),62,OU,{a:'start'}),'#ff3f9e','#7a35d0')};
const placa=(x,y,a,b,cor,k=1)=>g(`translate(${x} ${y}) scale(${k})`,rr(-10,140,20,150,'#c9c6dc',6,OU,6)+rr(-190,-120,380,268,CR,28,OU,8)+pa('M-184,-10V-92Q-184,-114 -162,-114H162Q184,-114 184,-92V-10Z',cor)+T(0,-28,a,96,'#fff',{f:BW,s:OU,sw:18})+T(0,80,b,56,OU));
const antes=t=>{const q=w(0,'antes'),n=w(0,'1517'),z=back((t-n)/.35);let r='';for(let i=0;i<5;i++)r+=pop(t,w(0,'Onde')+.15+i*.2,130+i*205,330,rr(130+i*205-84,240,168,180,'#ffffff22',22,'#ffffff88',6)+T(130+i*205,372,'?',130,YE,{f:BW,s:OU,sw:16}));return r+et(t,q,500,'antes de',CY,72)+(t>n-.05?g(`translate(540 690) scale(${z})`,T(0,60,'1517',270,'#fff',{f:BW,s:OU,sw:34})):'')};
const lut=t=>g(`translate(540 600) scale(${2+.04*Math.sin(t)})`,busto('lutero'))+et(t,w(1,'Martinho'),1010,'MARTINHO LUTERO',YE,92)+et(t,w(1,'monge')-.1,1140,'monge católico, agostiniano',CR,62)+T(540,1240,'retrato simbólico',38,'#ffffffaa');
const teses=t=>{const q=w(1,'começou');let r=rr(210,240,660,900,'#6a3a1c',330,OU,14)+rr(210,560,660,640,'#6a3a1c',0,OU,14)+rr(224,552,632,60,'#6a3a1c');for(let i=0;i<5;i++)r+=pa(`M${320+i*110},${i==0||i==4?430:300}V1190`,'none','#4a2510',10);r+=rr(230,640,620,34,'#3a3450',6,OU,6)+rr(230,1060,620,34,'#3a3450',6,OU,6)+ci(790,860,30,'#c9c6dc',OU,8);
 const u=back((t-q+.05)/.3);r+=t>q-.05?g(`translate(520 800) rotate(${-3-(1-u)*14}) scale(${u})`,rr(-190,-250,380,480,'#fff4d6',8,OU,8)+T(0,-150,'95 TESES',72,'#8a3206',{f:BW})+Array.from({length:9},(_,i)=>rr(-150,-104+i*34,[300,270,290,240,300,280,250,290,180][i],12,'#c9a870',5)).join('')+ci(0,-226,15,'#d8344a',OU,5)):'';return r+et(t,w(1,'Reforma')-.1,340,'Reforma Protestante',PK,80,540,'#fff')+et(t,q+.2,1270,'31 de outubro de 1517',CR,62)};
const regua=(t,t0,t1,a,al,b,bl,m,c1=CY,c2=PK)=>{const u=io((t-t0)/(t1-t0));return pa('M150,690H930','none',OU,54)+pa('M150,690H930','none','#ffffff33',34)+(u>0?pa(`M150,690H${mix(151,930,u)}`,'none',YE,34):'')+placa(215,430,a,al,c1,.95)+(u>.9?g(`translate(865 430) scale(${back((u-.9)/.1)})`,placa(0,0,b,bl,c2,.95)):'')+(m&&u>.35?pop(t,t0+(t1-t0)*.5,540,690,rr(265,625,550,130,'#fff',34,OU,8)+T(540,713,m,70,OU,{f:BW})):'')};
const quase=t=>{const a=w(1,'A')-.05,b=w(1,'1500')+.3,n=Math.floor(io((t-a)/(b-a))*1487);let r=T(540,390,n>=1487?'quase 1500 anos':n+' anos',92,YE,{f:BW,s:OU,sw:18});for(let i=0;i<15;i++){const x=150+(i%5)*195,y=520+Math.floor(i/5)*150,on=t>a+i*(b-a)/15;r+=rr(x-82,y-58,164,116,on?['#35c8e8','#ff3f9e','#ffd02e'][i%3]:'#ffffff22',18,on?OU:'#ffffff66',6)+T(x,y+22,'séc. '+['I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII','XIII','XIV','XV'][i],i==7||i==12?40:46,on?OU:'#ffffff66')}return r};
const morreu=t=>{const Q=[[w(2,'morreu'),'morreu',330],[w(2,'ressuscitou'),'ressuscitou',700],[w(2,'subiu'),'subiu ao céu',1070]];const D_=[pa('M-70,95Q0,20 70,95Z','#6a5a9a',OU,7)+cruz(0,-10,150,'#c98a4a'),pa('M-110,95V10C-110,-110 110,-110 110,10V95Z','#8d86b8',OU,8)+pa('M-48,95V30C-48,-30 48,-30 48,30V95Z','#fff2b0',OU,7)+ci(118,48,50,'#6a6494',OU,8),pa('M0,-130L-50,30H50Z','#ffd02e66')+pa('M-110,80C-150,80 -150,20 -100,22C-90,-24 -30,-24 -16,10C10,-30 80,-20 78,22C130,16 140,80 100,80Z','#fff',OU,8)+pa('M0,4V-100M-34,-66L0,-104L34,-66','none',YE,18)];
 return Q.map(([q,s,y],i)=>pop(t,q-.05,540,y,rr(110,y-160,860,320,['#3a2a7a','#7a35d0','#2346d8'][i],36,OU,9)+g(`translate(300 ${y})`,D_[i])+T(680,y+30,s,s.length>8?78:92,'#fff',{s:OU,sw:12}))).join('')};
const vazios=t=>{const a=w(2,'deixou')-.05,b=w(2,'Igreja')+.1;let r=T(540,290,'15 séculos',104,'#fff',{f:BW,s:OU,sw:20,o:cl((t-w(2,'15')+.1)/.15)});for(let i=0;i<15;i++){const x=150+(i%5)*195,y=440+Math.floor(i/5)*215;r+=pop(t,a+i*(b-a)/17,x,y,rr(x-82,y-90,164,180,'#1a0a4a',20,'#8a7ac8',6)+T(x,y+34,'?',110,'#8a7ac8',{f:BW})+T(x,y+78,'vazio',40,'#8a7ac8'))}return r+et(t,w(2,'sem')-.05,1120,'sem Igreja?',PK,110,540,'#fff')};
const nasceu=t=>et(t,w(2,'Lutero')-.05,330,'Lutero nasceu em 1483',YE,74);
const mateus=t=>doc(t,w(3,'Ele')-.1,220,610,'Mateus 16, 18','«Tu és Pedro, e *sobre esta pedra edificarei a minha Igreja,* e *as portas do inferno não prevalecerão contra ela.»*',60,{t1:w(3,'sobre'),t2:w(3,'ela')+.2,fonte:'Evangelho de São Mateus'});
const minha=t=>{const q=w(3,'A',3);return pop(t,q-.05,540,400,T(540,370,'A MINHA',150,'#fff',{f:BW,s:OU,sw:26})+T(540,530,'IGREJA',190,YE,{f:BW,s:OU,sw:30}))+pop(t,w(3,'uma')-.05,540,690,g(`rotate(-4 540 690)`,rr(330,610,420,160,PK,34,OU,9)+T(540,728,'UMA SÓ',100,'#fff',{f:BW,s:OU,sw:16})))};
const arq=t=>rr(0,0,796,536,'#140a4c')+pa('M130,120h180l40,44h316v262q0,24 -24,24h-488q-24,0 -24,-24z','#ff8420',OU,10)+pa('M106,210H690L664,430Q660,452 636,452H160Q136,452 132,430Z',YE,OU,10)+T(398,350,'Arquivo',84,OU,{f:BW})+T(398,420,'Celestial',62,'#a03a00',{f:BW});
const perg=(t,t0,x,y,w_,h,s)=>pop(t,t0,x+w_/2,y+h/2,rr(x+10,y+22,w_,h,'#12052a88',20)+pa(`M${x},${y+20}Q${x+w_*.25},${y-10} ${x+w_*.5},${y+14}T${x+w_},${y+10}L${x+w_-14},${y+h*.5}L${x+w_+6},${y+h-10}Q${x+w_*.7},${y+h+16} ${x+w_*.45},${y+h-6}T${x+8},${y+h}L${x+16},${y+h*.4}Z`,'#f3dfae',OU,7)+[.18,.5,.83].map((k,i)=>pa(`M${x+30},${y+h*k}q${w_*.3},${8-i*6} ${w_-70},4`,'none','#cfae6a',3,'opacity=".5"')).join('')+s);
const carta=t=>perg(t,w(4,'já')-.1,80,230,920,940,g('translate(210 420) scale(.72)',busto('inacio'))+T(640,370,'Santo Inácio de Antioquia',50,'#8a4a1a')+T(640,430,'aos cristãos de Esmirna',50,'#8a4a1a')+T(640,490,'por volta do ano 107',46,'#8a4a1a')+texto(t,160,660,760,'«Onde está Jesus Cristo, *aí está a Igreja Católica.»*',80,{t1:w(4,'Igreja',2)-.1,t2:w(4,'Católica')+.5,mc:'#ffd02e',lh:1.4})+T(540,1105,'Carta aos Esmirnenses 8 · retrato simbólico',42,'#8a4a1a'));
const r1400=t=>regua(t,w(4,'1400')-.05,w(4,'antes')+.1,'107','Inácio','1517','Lutero','1400 anos');
const BI='Lino Anacleto Clemente Evaristo Alexandre Sisto Telésforo Higino Pio Aniceto Sotero Eleutério'.split(' ');
const lista=t=>{const a=w(5,'listou')+.1,b=w(5,'apóstolos')+.1;return g('translate(200 360) scale(.8)',busto('ireneu'))+T(660,330,'Santo Ireneu',84,YE,{s:OU,sw:12})+T(660,400,'Contra as Heresias III, 3',50,'#fff',{s:OU,sw:8})+BI.map((n,i)=>{const x=i%2?775:305,y=585+Math.floor(i/2)*122;return pop(t,a+i*(b-a)/12,x,y,rr(x-215,y-50,430,100,[CY,'#ff9ad0',YE][Math.floor(i/2)%3],24,OU,7)+ci(x-165,y,33,OU)+T(x-165,y+16,i+1,50,'#fff')+T(x+28,y+20,n,64,OU))}).join('')};
const tiara=pa('M-64,40C-84,-30 -50,-110 0,-140C50,-110 84,-30 64,40Z','#fff',OU,8)+pa('M-68,16H68V44H-68Z',YE,OU,7)+pa('M-16,-60V-86H16V-60H42V-28H16V6H-16V-28H-42V-60Z','#d8344a');
const papa=t=>{const q=w(5,'Pedro'),l=w(5,'Leão'),u=io((t-w(5,'Hoje'))/(l-w(5,'Hoje')));let r=pa('M540,640V980','none',OU,34)+pa(`M540,640V${mix(641,980,u)}`,'none',YE,18);for(let i=0;i<5;i++)r+=u>i/5+.1?ci(540,640+i*62,17,CR,OU,6):'';return g('translate(540 380) scale(1.05)',busto('pedro'))+r.replace('','')+et(t,w(5,'Hoje')-.05,590,'PEDRO',CR,70)+pop(t,l-.1,540,1090,rr(150,960,780,290,'#7a35d0',40,OU,10)+g(`translate(285 1130) scale(.95)`,tiara)+T(640,1100,'LEÃO XIV',92,'#fff',{f:BW,s:OU,sw:16})+T(640,1190,'267º Papa',84,YE,{s:OU,sw:11}))};
const estante=t=>{const N='Mateus Marcos Lucas João Atos Romanos 1Coríntios 2Coríntios Gálatas Efésios Filipenses Colossenses 1Tessal. 2Tessal. 1Timóteo 2Timóteo Tito Filêmon Hebreus Tiago 1Pedro 2Pedro 1João 2João 3João Judas Apocalipse'.split(' '),t0=w(6,'Foi')+.3,t1=w(6,'Testamento')+.1;let r=T(540,270,'27 livros',110,'#fff',{f:BW,s:OU,sw:20,o:cl((t-w(6,'27')+.1)/.15)});for(let s=0;s<3;s++)r+=rr(70,620+s*300,940,26,'#c96a2a',6,OU,6);N.forEach((n,i)=>{const s=Math.floor(i/9),k=i%9,q=t0+i*(t1-t0)/27,u=back((t-q)/.35);if(t<q)return;const h=200+R(i)*50,x=92+k*101,y=620+s*300,c=['#2346d8','#d8344a','#7a35d0','#2f9a66','#ff8420','#1c8aa8'][(i*5+s)%6];r+=g(`translate(${x} ${y-(1-u)*300}) rotate(${(1-cl(u))*-14})`,rr(0,-h,92,h,c,8,OU,6)+rr(10,-h+16,72,9,YE,4)+rr(10,-28,72,9,YE,4)+rr(12,-h+10,8,h-20,'#ffffff44',4)+`<g transform="translate(60 ${-h/2+4}) rotate(-90)">${T(0,0,n,n.length>9?36:42,'#fff',{s:OU,sw:6})}</g>`)});return r};
const r367=t=>regua(t,w(6,'mais')-.05,w(6,'Reforma')-.1,'367','os 27 livros','1517','Reforma','+1000 anos');
const raios=(t,x,y,c='#ffd02e',n=14,o=.16)=>Array.from({length:n},(_,i)=>pa('M0,0L-60,-1100L60,-1100Z',c,'',0,`opacity="${o}" transform="translate(${x} ${y}) rotate(${i*360/n+t*9})"`)).join('');
const livro=t=>{const q=w(6,'está')-.05,u=back((t-q)/.4),f=1+.015*Math.sin(t*4);return raios(t,540,720)+g(`translate(540 ${720+Math.sin(t*2)*8}) scale(${u*f})`,rr(-300,-390,620,800,'#3a0c1c',30,OU,12)+rr(-280,-372,40,764,'#fff4d6',6)+rr(-300,-400,590,780,'#a8203c',28,OU,12)+rr(-250,-352,490,684,'none',18,YE,8)+cruz(-5,-150,230,YE)+T(-5,120,'NOVO',96,YE,{f:BW,s:OU,sw:16})+T(-5,215,'TESTAMENTO',64,YE,{f:BW,s:OU,sw:12})+rr(232,-60,90,120,YE,16,OU,8)+ci(277,0,14,OU))+et(t,w(6,'guardou')-.25,1260,'a Igreja guardou',CR,84)};
const casa=t=>{const d=w(8,'dois')-.1,p=w(8,'portas')-.35,u=io((t-p)/1),n=w(8,'e',6),nome=t>n-.05;let r=raios(t,540,900,'#ffe9a0',14,.10+.16*u);
 r+=pa('M110,1300V760H250V1300Z','#e8dcf4',OU,10)+pa('M830,1300V760H970V1300Z','#e8dcf4',OU,10)+pa('M95,765L180,610L265,765ZM815,765L900,610L985,765Z','#d8344a',OU,10)+pa('M240,1300V720L540,480L840,720V1300Z','#fffaf2',OU,12)+pa('M205,745L540,475L875,745','none','#d8344a',34)+cruz(540,400,120,YE)+ci(540,745,72,'#2346d8',OU,10)+Array.from({length:8},(_,i)=>pa(`M540,745L${540+66*Math.cos(i*Math.PI/4+.39)},${745+66*Math.sin(i*Math.PI/4+.39)}`,'none',i%2?PK:YE,9)).join('')+ci(540,745,20,YE,OU,5)+[180,900].map(x=>pa(`M${x-28},960V880Q${x},840 ${x+28},880V960Z`,CY,OU,7)).join('');
 r+=pa('M410,1300V1030C410,860 670,860 670,1030V1300Z','#fff0a8',OU,12)+(u>0?pa('M430,1298V1040C430,890 650,890 650,1040V1298Z','#fffbe0','',0,`opacity="${u}"`)+pa(`M415,1300L${415-190*u},1420H${665+190*u}L665,1300Z`,'#ffe98a','',0,`opacity="${.75*u}"`)+cruz(540,1090,90*u+1,'#ffb52e'):'');
 const k=1-.78*u;r+=g(`translate(416 0) scale(${k} 1)`,pa('M0,1294V1030C0,930 60,905 124,902V1294Z','#8a4a22',OU,9)+ci(104,1120,9,YE,OU,4)+pa('M30,1010V1260M78,960V1260','none','#6a3414',7))+g(`translate(664 0) scale(${-k} 1)`,pa('M0,1294V1030C0,930 60,905 124,902V1294Z','#8a4a22',OU,9)+ci(104,1120,9,YE,OU,4)+pa('M30,1010V1260M78,960V1260','none','#6a3414',7));
 const N=20,b=w(8,'anos')+.2;if(!nome)for(let i=0;i<N;i++)r+=pop(t,d+i*(b-d)/N,81+i*48.3,250,rr(81+i*48.3-20,214,40,72,[CY,PK,YE][i%3],10,OU,6),.2);
 return r+(nome?pop(t,n-.05,540,250,rr(80,160,920,170,YE,40,OU,10)+T(540,278,'IGREJA CATÓLICA',88,OU,{f:BW})):et(t,d+.2,160,'2000 anos',CR,84))};
// ---------- mapas
const MK={inacio:[[w(4,'Por')-.1,...LL(36,36),1.4],[w(4,'caminho')-.3,...LL(35.4,36.2),1.4],[w(4,'já')+.1,...LL(23,39.4),.86]],liao:[[A[5]-.1,...LL(9,43),1.1],[w(5,'Ireneu'),...LL(5.2,45),1.6]]};
const seta=(p,u,s)=>{const r=rota(p,u);return r?r.s+g(`translate(${r.e[0]} ${r.e[1]})`,s):''};
const MP={inacio:t=>{const u=io((t-w(4,'caminho')+.1)/(w(4,'já')+.1-w(4,'caminho')));return pino(t,'antioquia',w(4,'Inácio'),1)+(u>.3?pino(t,'esmirna',0,.9,CY):'')+pino(t,'roma',w(4,'martírio')-.2,1,'#ff5a5a')+seta([CID.antioquia,CID.esmirna,CID.filipos,CID.roma],u,ci(0,0,24,'#fff',OU,8))},liao:t=>pino(t,'roma',0,.8,CY)+pino(t,'liao',w(5,'Ireneu'),1)};
const ano=t=>et(t,w(4,'107')-.1,250,'ano 107',YE,120);
const fundoG=t=>{let r='';for(let i=0;i<4;i++){const x=i*300-60-((t*6)%300);r+=pa(`M${x},1960V900Q${x+150},640 ${x+300},900V1960`,'none','#6a45d8',26,'opacity=".22"')}for(let i=0;i<22;i++){const y=((R(i)*2100-t*(14+R(i+7)*22))%2100+2100)%2100-90,x=R(i+3)*1080,s=12+R(i+5)*26;r+=i%3?rr(x,y,s,s,['#ff3f9e','#35c8e8','#ffd02e'][i%3],4,'',0,'opacity=".2"'):pa(`M${x-s},${y}H${x+s}M${x},${y-s}V${y+s}`,'none','#fff',5,'opacity=".16"')}return r};
const tlx=()=>0,estrada=()=>'';
const pl=(t,m,o)=>({t,m,...o}),CUc=(z=2,z2=z*1.07)=>[z,274,1075,z2,274,1070],CUh=(z=2,z2=z*1.07)=>[z,804,1105,z2,804,1100],SCc=(z=3.1,z2=z*1.07)=>[z,238,800,z2,238,797],SCh=(z=3.1,z2=z*1.07)=>[z,838,815,z2,838,812],GC=[540,1190,1.22];
const P=[
pl(0,'R',{ce:'c_firm',he:'h_dele',z:[1.75,300,1010,1.95,285,1005],gf:busca}),
pl(w(0,'me')-.08,'R',{ce:'c_cam',he:'h_dele',z:CUc(2.35,2.5)}),
pl(w(0,'Onde')-.1,'G',{c:GC,ce:'c_firm',gb:antes}),
pl(A[1]-.12,'R',{ce:'c_dela',he:'h_cam',z:CUh(1.7,1.85)}),
pl(w(1,'Martinho')-.1,'G',{gb:lut}),
pl(w(1,'começou')-.1,'G',{gb:teses}),
pl(w(1,'A',2)-.1,'G',{h:GC,he:'h_cam',gb:t=>g('translate(540 0) scale(.86) translate(-540 -80)',quase(t))}),
pl(A[2]-.12,'R',{ce:'c_cam',he:'h_dele',z:CUc(2.0,2.1)}),
pl(w(2,'morreu')-.1,'G',{gb:morreu}),
pl(w(2,'deixou')-.1,'G',{gb:vazios,frio:1}),
pl(w(2,'esperando')-.1,'R',{ce:'c_sobr',he:'h_ops',z:CUc(1.9,2.1),gf:nasceu}),
pl(TV,'S',{ce:'c_dela',he:'h_dele',z:[1.3,540,820,1.03,540,960],anda:1,tel:arq}),
pl(A[3]-.1,'S',{ce:'c_dela',he:'h_firm',z:SCh(2.9,3.1),tel:arq}),
pl(w(3,'Jesus')-.1,'S',{ce:'c_dela',he:'h_cam',z:SCh(2.0,2.15),tel:arq,nome:'h'}),
pl(w(3,'Ele')-.1,'G',{h:[760,1180,1.2],he:'h_ler',gb:mateus}),
pl(w(3,'A',3)-.1,'G',{h:GC,he:'h_firm',gb:t=>raios(t,540,560)+minha(t)}),
pl(w(3,'E',2)-.1,'S',{ce:'c_dela',he:'h_firm',z:SCh(3,3.3)}),
pl(A[4]-.12,'S',{ce:'c_cam',he:'h_dele',z:[1.9,270,860,2.1,255,850],tel:arq,nome:'c'}),
pl(w(4,'Por')-.1,'M',{k:'inacio',c:[300,1160,1.25],ce:'c_cam',gf:ano}),
pl(w(4,'já')-.1,'G',{gb:carta}),
pl(w(4,'1400')-.1,'G',{c:GC,ce:'c_firm',gb:r1400}),
pl(A[5]-.12,'M',{k:'liao',h:[770,1170,1.22],he:'h_cam'}),
pl(w(5,'listou')-.1,'G',{gb:lista}),
pl(w(5,'Essa')-.1,'S',{ce:'c_dela',he:'h_cam',z:SCh(2.4,2.6),tel:arq}),
pl(w(5,'Hoje')-.1,'G',{gb:papa}),
pl(A[6]-.12,'S',{ce:'c_cam',he:'h_dele',z:SCc(2.9,3.1),tel:arq}),
pl(w(6,'Foi')-.1,'G',{gb:estante}),
pl(w(6,'mais')-.1,'G',{c:GC,ce:'c_cam',gb:r367}),
pl(w(6,'Quem')-.1,'S',{ce:'c_firm',he:'h_dele',z:SCc(2.3,2.55),tel:arq}),
pl(w(6,'está')-.1,'G',{gb:livro}),
pl(SAI,'R',{ce:'c_cam',he:'h_dele',z:[1.55,340,1050,1.75,305,1050],esc:.38,noite:1}),
pl(w(7,'Estuda')-.12,'R',{ce:'c_firm',he:'h_dele',z:CUc(2.4,2.6),esc:.38,noite:1}),
pl(A[8]-.18,'R',{ce:'c_dela',he:'h_cam',z:CUh(1.7,1.85),esc:.38,noite:1}),
pl(w(8,'E',3)-.12,'R',{ce:'c_dela',he:'h_cam',z:CUh(2.3,2.5),esc:.38,noite:1}),
pl(w(8,'A',4)-.12,'G',{gb:casa}),
pl(w(8,'Vem')-.12,'R',{ce:'c_cam',he:'h_cam',z:[1.12,540,1020,1.2,540,1030],esc:.3,noite:1})];
const GL=[w(0,'Onde')-.1,w(3,'A',3)-.1,w(5,'Hoje')-.1,w(8,'A',4)-.12];
const CAP=[[w(3,'Jesus')+.1,'santidade.com › a promessa'],[A[4]+.1,'santidade.com › as provas']];
P.forEach((p,i)=>{p.f=(P[i+1]||{t:D}).t;if(p.f<=p.t)throw Error('ordem '+i+' '+p.t+' '+p.f)});
const plano=t=>{let k=P.length-1;while(k&&t<P[k].t)k--;return P[k]};
// ---------- atores
const POOL={R:{c:['solto','conversa','solto','explica'],h:['solto','explica','solto','cintura']},S:{c:['ce_solto','ce_abre','ce_solto','ce_aponta'],h:['cd_solto','cd_abre','cd_solto','cd_cintura']}},SER=t=>t>SAI;
const G_={};{const NV=new Set(['c_firm','c_sobr','c_trc','c_dela','h_firm','h_sobr','h_trc','h_ler','h_dele']);for(const q of['h','c']){const n=q=='c'?'carlo':'chiara',d=document.createElement('div');d.className='abs';d.style.cssText='left:0;top:0;transform-origin:0 0';$('elenco').appendChild(d);const I={};const im=(k,x,y,pasta)=>{if(I[k])return;const i=new Image();i.src=`build/${pasta}/${k}.png`;i.style.cssText='position:absolute;display:none;transform-origin:0 0;left:0;top:0';i._o=[x,y];d.appendChild(i);I[k]=i};
 const s=document.createElement('div');s.className='abs';s.style.cssText='left:-250px;top:1494px;width:500px;height:74px;border-radius:50%;background:radial-gradient(closest-side,#1a0440b0,#1a044000)';d.appendChild(s);if(q=='h')im('nuca_chiara',-230,-200,'rig');for(const l of'ed')im(`perna_${n}_${l}`,-260,600,'tv');const co=document.createElement('div');co.className='abs';co.innerHTML='<svg width="1" height="1" class="abs"></svg>';d.appendChild(co);
 const PO=[...new Set([...POOL.R[q],...POOL.S[q]])],EX=[...new Set(P.map(p=>p[q+'e']).filter(Boolean))];PO.forEach(p=>im(`corpo_${n}_${p}`,-440,60,p[1]=='e'||p[1]=='d'?'tv':'rig'));EX.forEach(e=>[...'cmab'].forEach(v=>im(`cab_${e}_${v}`,-230,-200,NV.has(e)?'ig':'rig')));PO.forEach(p=>im(`frente_${n}_${p}`,-440,60,p[1]=='e'||p[1]=='d'?'tv':'rig'));G_[q]={d,I,som:s,co:co.firstChild}}}
const FR=L.map((l,i)=>{const f=[l.a];PL[i].forEach((p,k)=>{if(/[.?!:]"?$/.test(p)&&PL[i][k+1]&&l.w[k+1]-f[f.length-1]>1.1)f.push(l.w[k+1]-.12)});return f});
const PIS={c:[],h:[]};for(const q in PIS)for(let t=1,i=q=='c'?3:60;t<D;t+=2+R(i++)*2.6)PIS[q].push(t);
function ator(q,t,pl_){const g_=G_[q],n=q=='c'?'carlo':'chiara',base=pl_[q]||(pl_.m=='R'?(q=='c'?RC:RH):pl_.m=='S'?(q=='c'?SC:SH):null),e=pl_[q+'e'];if(!ve(g_.d,!!(base&&e)))return;const pool=POOL[pl_.m=='R'?'R':'S'][q],pes=pl_.m=='S'||pl_.m=='L',s=q=='c'?0:1.7;
 const i=L.findIndex(l=>l.q==q&&t>=l.a&&t<l.b+.1);let p=pool[0],p0=p,d=9,ln=0,hr=0,ln0=0,hr0=0;const vir=e=='c_dela'?5:e=='h_dele'?-5:0;
 if(i>=0){let k=0;while(k<FR[i].length-1&&t>=FR[i][k+1])k++;const a=(k+i)%4;p=k||i%2?pool[a]:pool[(i+1)%4];d=t-FR[i][k];p0=k?pool[(k-1+i)%4]:pool[0];const f=(k,j)=>(R(i*31+k*7+j)-.5);ln=f(k,1)*5;hr=f(k,2)*8;ln0=k?f(k-1,1)*5:0;hr0=k?f(k-1,2)*8:0}else{const li=L.findIndex(l=>t<l.b);p=p0=pool[(li+3)%4==3?0:(li%3==1&&!pl_.senta?3:0)];if(p.includes('aponta'))p=p0=pool[0]}
 const u=back(d/.4),lean=mix(ln0,ln,u)*(pes?.5:.8)+Math.sin(t*.9+s)*.7;let v='c',fa=false;if(i>=0){const m=L[i].m;v=m[Math.floor((t-A[i]+.03)*15)]||'c';fa=/[am]/.test(m.slice(Math.max(0,Math.floor((t-A[i])*15)-3),Math.floor((t-A[i])*15)+4));if(v=='a'&&SER(t))v='m'}
 if(v=='c'&&PIS[q].some(b=>t>b&&t<b+.12))v='b';
 const an=pl_.anda?1-io((t-TV-1.25)/.4):pl_.m=='L'?cl(Math.abs(tlx(t+.05,pl_.Q)-tlx(t-.05,pl_.Q))/40):0,f=t*2*Math.PI*1.9+s,bob=-Math.abs(Math.cos(f))*26*an,sq=p!=p0&&d<.4?Math.sin(cl(d/.4)*Math.PI*2)*-.025*(1-d/.5):0,ac=i<0&&L.some(l=>t>l.a+1&&t<l.b)?Math.max(0,Math.sin(t*1.7+s))**6*Math.sin(t*9)*2.4:0,nx=q=='c'?4:2;
 let[X,Y,Z]=base;if(pl_.anda){const uu=1-Math.pow(1-cl((t-TV)/1.65),1.35);X=mix(X+(q=='c'?-430:430),X,uu)}g_.som.style.display=pes&&!pl_.senta?'':'none';
 g_.d.style.transform=`translate(${X}px,${Y+(pes?0:(fa?Math.sin(t*7.4+1)*2:0))}px) scale(${Z})`;for(const k in g_.I)g_.I[k].style.display='none';const mo=(k,tr)=>{const m=g_.I[k];if(!m)throw Error(k);m.style.display='';m.style.transform=`${tr||''} translate(${m._o[0]}px,${m._o[1]}px) scale(${1/K})`;return m};
 const tr=`translateY(${bob}px) translate(0,640px) rotate(${lean+an*Math.sin(f)*2.4+(fa?Math.sin(t*5.2+s)*.5:0)}deg) scale(${1-sq*.7},${1+sq+Math.sin(t*2.1+s)*.005}) translate(0,-640px) `,cb=tr+`translate(${nx}px,172px) rotate(${mix(hr0,hr,u)*.7+vir+Math.sin(t*1.3+s)*1.2+(fa?Math.sin(t*7.4)*1.7:0)+ac}deg) translate(${-nx}px,${-172-(fa?Math.abs(Math.sin(t*8))*2.5:0)}px)`;
 g_.co.innerHTML='';if(pes)for(const[l,sg]of[['e',1],['d',-1]]){if(pl_.senta){const m=mo(`perna_${n}_${l}`,`translate(${-sg*26}px,-330px)`);m.style.clipPath=`inset(${(1085-600)*K}px 0 0 0)`}else{const h=Math.max(0,Math.sin(f)*sg)*an,m=mo(`perna_${n}_${l}`,`translateY(${bob}px) translate(0,640px) rotate(${Math.sin(f)*3*an}deg) scale(1,${1-h*.09}) translate(0,-640px)`);m.style.clipPath=''}}
 if(pl_.senta){const c=q=='c'?['#2f4a86','#101d48','#7f9fe0']:['#1f7a7a','#0a3440','#7fe0d4'];g_.co.innerHTML=[-1,1].map(a=>pa(`M${a*8},632C${a*20},700 ${a*30},790 ${a*52},812C${a*90},836 ${a*160},826 ${a*176},780C${a*184},730 ${a*150},660 ${a*112},620Z`,c[0],OU,7)+pa(`M${a*60},806C${a*100},824 ${a*156},812 ${a*170},776`,'none',c[1],12,'opacity=".6"')+pa(`M${a*70},680C${a*110},690 ${a*140},720 ${a*150},752`,'none',c[2],9,'opacity=".7"')).join('')}
 if(q=='h')mo('nuca_chiara',cb);mo(`corpo_${n}_${p}`,tr);mo(`cab_${e}_${v}`,cb);mo(`frente_${n}_${p}`,tr+`translate(0,400px) rotate(${fa?Math.sin(t*6.3+s)*1.3:Math.sin(t*2+s)*.5}deg) translate(0,-400px)`)}
// ---------- legendas
const CH=[];L.forEach((l,i)=>{let b=[],n=0;const fecha=()=>{if(b.length)CH.push({q:l.q,i,ws:b});b=[];n=0};PL[i].forEach((p,k)=>{b.push([p,l.w[k]]);n+=p.length+1;const nx=PL[i][k+1]||'';if(/[.?!:]"?$/.test(p)||/,$/.test(p)&&n>16||n>25&&n+nx.length>31&&!/^(o|a|os|as|de|do|da|dos|das|e|que|em|por|para|com|um|uma|no|na|não|se|sem|é|dá|ou|mais|pelo|ele|ela|São|II)$/i.test(p)||n>36)fecha()});fecha()});
for(let j=CH.length-1;j>0;j--){const a=CH[j-1],b=CH[j],n=x=>x.ws.reduce((q,k)=>q+k[0].length+1,0);if(a.i==b.i&&(n(b)<11&&n(a)+n(b)<50&&!/[.?!]"?$/.test(a.ws[a.ws.length-1][0]))||a.i==b.i&&a.ws[a.ws.length-1][0]=='em'){a.ws.push(...b.ws);CH.splice(j,1)}}
CH.forEach((c,j)=>{c.a=c.ws[0][1]-.06;const n=CH[j+1];c.b=Math.min(n?n.ws[0][1]-.07:1e9,n&&n.i==c.i?1e9:B[c.i]+.25)});
// ---------- capitulos
const cx=0,CORES=[['#ff3f9e','#ff6fb8'],['#2346d8','#4a7aff'],['#ff8420','#ffb52e'],['#7a35d0','#a05aff']],TAG='Transmitindo do céu para a sua tela.';
function vinheta(t,t0,fim){const d=t-t0,c=CORES[(Math.floor(d/.55)+(fim?3:0))%4];$('vr').style.background=`repeating-conic-gradient(${c[0]} 0 10deg,${c[1]} 10deg 20deg)`;$('vr').style.transform=`rotate(${d*24}deg)`;
 let h='';for(let i=0;i<16;i++){const a=R(i)*6.28,v=(d*(.35+R(i+40)*.4)+R(i+9))%1,r=200+v*1200,x=540+Math.cos(a)*r,y=800+Math.sin(a)*r,s=30+v*70,k=i%4,co=['#ffd02e','#35c8e8','#ff3f9e','#fff'][(i*3)%4];h+=`<div class="abs" style="left:${x-s/2}px;top:${y-s/2}px;width:${s}px;height:${s}px;transform:rotate(${d*160+i*50}deg);${k==0?`background:${co};border-radius:50%`:k==1?`background:${co};border-radius:18%`:k==2?`border:${s*.2}px solid ${co};border-radius:50%`:`background:${co};clip-path:polygon(50% 0,63% 35%,100% 38%,71% 61%,80% 98%,50% 77%,20% 98%,29% 61%,0 38%,37% 35%)`}"></div>`}$('vb').innerHTML=h;
 const a=fim?1:back((d-.15)/.45),q=fim?.62:1,b=d>.5?Math.sin(d*5.7*2)*.012:0,ve_=$('vtv');ve_.style.transform=fim?`translateY(${-250}px) scale(${.6+b})`:`translateY(${(1-a)*-1300}px) scale(${1+b},${1-b-.12*Math.sin(cl((d-.45)/.3)*Math.PI)}) rotate(${Math.sin(d*3)*2}deg)`;
 const g=fim?1:back((d-.95)/.4);$('vha').style.transform=fim?`translateY(${-175+Math.sin(d*3)*8}px) scale(.6)`:`translateY(${(1-g)*-900+Math.sin(d*3)*10}px) rotate(${(1-g)*60}deg)`;
 const n=fim?back(d/.3):out((d-1.35)/.22),N=$('vno');N.style.opacity=fim?1:cl((d-1.35)/.06);N.style.transform=fim?`translateY(-190px) scale(${n})`:`scale(${mix(2.8,1,n)*(1+.06*Math.sin(cl((d-1.57)/.25)*Math.PI))}) rotate(${mix(-14,-2,n)}deg)`;
 const X=$('vtx'),sp=X.firstChild,tx=fim?'Até a próxima conexão!':TAG,m=Math.floor(cl((d-(fim?.25:1.8))/(fim?.6:.8))*tx.length);X.style.top=fim?'1150px':'1375px';sp.style.opacity=m?1:0;sp.style.whiteSpace='pre';sp.textContent=tx.slice(0,m)+(m<tx.length?'_':'')}

// cortes com efeito: tipo de transicao na entrada do plano
window.render=t=>{
 const p=plano(t),k=P.indexOf(p),u=io((t-p.t)/(p.f-p.t))*.5+cl((t-p.t)/(p.f-p.t))*.5,quarto=p.m=='R',est=p.m=='S',tun=t>=TUN&&t<VIN,vi=t>=VIN&&t<TV;
 let z=1,x=540,y=960;if(p.z){z=mix(p.z[0],p.z[3],u);x=mix(p.z[1],p.z[4],u);y=mix(p.z[2],p.z[5],u)}else if(!p.anda&&p.m!='L'){z=1+.02*u}
 // quique leve na entrada do plano
 const kk=Math.exp(-(t-p.t)*14)*.035*(p.esc>.4?0:1);z*=1+kk;let tx=540-x*z+Math.sin(t*.8)*2,ty=960-y*z+Math.sin(t*.63)*2;if(quarto||est){z=Math.max(z,1.012);tx=Math.min(0,Math.max(1080*(1-z),tx));ty=Math.min(0,Math.max(1920*(1-z),ty))}
 $('cam').style.transform=`translate(${tx}px,${ty}px) scale(${z})`;
 ve($('broom'),quarto&&!p.tras);ve($('fmesa'),quarto&&z<1.9&&!p.tras);ve($('best'),est);ve($('fest'),est&&z<1.45&&!p.senta);const bl=z>1.4?`blur(${Math.min(5,(z-1.4)*2.6)}px)`:'';$('broom').style.filter=bl;$('best').style.filter=p.senta?`blur(${1.5+(z-1)*2.5}px)`:bl;
 $('fundo').style.transform=`translate(${(tx-540*(1-z))*-.04-10}px,0) scale(1.02)`;
 if(est){ve($('idle'),!p.tel);$('tel').innerHTML=p.tel?p.tel(t):'';if(!p.tel){$('ir').style.transform=`rotate(${t*20}deg)`}$('eluz').style.opacity=(p.esc>.4?.3:.75)+.2*Math.sin(t*2)}
 $('sombra').style.opacity=p.m=='G'||p.m=='M'||p.m=='L'?0:(p.esc||0);ve($('sombra'),(quarto||est)&&!!p.esc);
 ator('c',t,p);ator('h',t,p);const esc=p.esc>.4;$('elenco').style.filter=esc?(p.noite?'brightness(.82) saturate(.85)':'brightness(.86) saturate(.85)'):'';
 $('vinh').style.background=p.noite?'radial-gradient(circle at 50% 46%,#7ff0ff0a,#0000 46%,#05021acc 100%)':esc||p.frio?'radial-gradient(circle at 50% 44%,#0000 38%,#05021acc 100%)':'radial-gradient(circle at 50% 46%,#0000 58%,#12052a88 100%)';
 if(ve($('pint'),!!p.pint))$('pimg').style.transform=`scale(${1.02+.3*u})`;ve($('desk'),!p.pint&&(p.m!='R'&&p.m!='S'||p.tras));$('desk').style.filter=p.frio?'brightness(.42) saturate(.7)':'';
 if(ve($('mapa'),p.m=='M')){const Q=MK[p.k];let i=0;while(i<Q.length-2&&t>=Q[i+1][0])i++;const v=io((t-Q[i][0])/(Q[i+1][0]-Q[i][0])),q=[1,2,3].map(j=>mix(Q[i][j],Q[i+1][j],v)),zz=q[2]*(1+.012*Math.sin(t*.5)),cy=p.c||p.h?640:860;const mxx=Math.min(0,Math.max(1080-3400*zz,540-q[0]*zz)),myy=Math.min(0,Math.max(1920-2200*zz,cy-q[1]*zz));$('mapa').style.transform=`translate(${mxx}px,${myy}px) scale(${zz})`;$('ms').innerHTML=MP[p.k](t)}
 const gz=p.m=='G'?1+.025*u:1;$('gb').innerHTML=p.m=='L'?estrada(t,tlx(t,p.Q)):p.gb?(p.tras||p.pint?'':fundoG(t))+g(`translate(540 700) scale(${gz}) translate(-540 -700)`,p.gb(t)):'';$('gf').innerHTML=p.gf?p.gf(t):'';
 // tarja com o nome na primeira aparicao no estudio
 if(p.nome){const s=p.nome=='c'?'CARLO':'CHIARA',v=t<p.t+2.6?back((t-p.t-.3)/.35):1-cl((t-p.t-2.6)/.2);if(t>p.t+.3&&v>0)$('gf').innerHTML+=g(`translate(${(v-1)*700} 0)`,pa(`M-10,1160H${s.length*62+110}Q${s.length*62+170},1160 ${s.length*62+170},1220T${s.length*62+110},1280H-10Z`,p.nome=='c'?LA:RX,OU,8)+T(70,1250,s,80,'#fff',{a:'start',f:BW,s:OU,sw:14}))}
 // entrada pela televisao
 const su=io((t-TUN+.25)/.5);$('tudo').style.transform=t<TUN+.3&&t>TUN-.3?`scale(${1+su*2.2})`:t>=TV&&t<TV+.4?`scale(${1+.25*(1-out((t-TV)/.4))})`:'';
 if(ve($('tun'),tun)){let s='';const d=t-TUN,Q=[];for(let i=0;i<15;i++){const f=(i+d*9)%15;Q.push([Math.pow(1.42,f)*9,i])}Q.sort((a,b)=>b[0]-a[0]);for(const[r,i]of Q)s+=`<rect x="${540-r*1.15}" y="${900-r*1.6}" width="${2.3*r}" height="${3.2*r}" rx="${r*.4}" fill="${['#ff3f9e','#7a35d0','#35c8e8','#ffd02e','#ff8420'][i%5]}" stroke="#2a1030" stroke-width="${Math.min(30,r*.09)}" transform="rotate(${d*50+i*7} 540 900)"/>`;$('tuns').innerHTML=s}
 if(ve($('vin'),vi)){vinheta(VIN+(t-VIN)*1.75,VIN,false);$('vz').style.transform=`scale(${1+io((t-TV+.3)/.3)*9})`;$('vco').style.display='none'}
 const o=t-OFF;if(ve($('crt'),o>=0&&t<VOL)){const Lr=$('crl'),a=cl(o/.16),b=cl((o-.2)/.16);Lr.style.height=mix(1920,8,out(a))+'px';Lr.style.width=mix(1080,6,out(b))+'px';Lr.style.left=540-mix(1080,6,out(b))/2+'px';Lr.style.top=900-mix(1920,8,out(a))/2+'px';Lr.style.opacity=1-cl((o-.34)/.12)}
 const f=Math.max(t>=VIN&&t<VIN+.2?1-(t-VIN)/.2:0,t>=TV&&t<TV+.25?1-(t-TV)/.25:0,...GL.map(q=>t>=q&&t<q+.14?.55*(1-(t-q)/.14):0));ve($('flash'),f>0);$('flash').style.opacity=f;
 const nt=io((t-FIM)/.9),en=t<.12?0:0;ve($('preto'),nt>0||t>=VOL&&t<VOL+.5);$('preto').style.opacity=nt>0?nt:1-(t-VOL)/.5;
 $('gt').innerHTML=nt>.5?T(540,900,'alguém teria motivo',72,'#fff',{f:MO,w:800,o:cl((t-FIM-.8)/.5)})+T(540,990,'para acreditar?',72,YE,{f:MO,w:800,o:cl((t-FIM-1.1)/.5)})+T(540,1140,'santidade.com',54,'#8a84c0',{o:cl((t-FIM-1.7)/.5)}):'';
 // barra de endereco dos capitulos
 const c0=CAP.find(c=>t>=c[0]&&t<c[0]+3),ba=$('barra');if(ve(ba,!!c0)){const d=t-c0[0],s=c0[1];ba.textContent=s.slice(0,Math.floor(cl(d/.9)*s.length))+(d%.6<.35?'|':'');ba.style.transform=`translateY(${(d<2.7?back(d/.3)-1:-cl((d-2.7)/.25)*1.3)*230}px)`}
 const c=CH.find(c=>t>=c.a&&t<c.b),K_=$('cap');if(ve(K_,!!c)){const cor=c.q=='c'?'#ffd02e':'#7ff0ff';K_.innerHTML=c.ws.map(([s,tw],i)=>{const n=c.ws[i+1]?c.ws[i+1][1]:c.b,on=t>=tw-.04&&t<n-.04;return`<span style="color:${on?cor:'#fff'};${t<tw-.04?'opacity:.72':''}">${s}</span>`}).join(' ');const s=.92+.08*back((t-c.a)/.16);K_.style.transform=`scale(${s})`}
 // cursor
 const C=$('cur'),cv=t>B[1]+.5&&t<CLI+.35;if(ve(C,cv)){const v=io((t-B[1]-.5)/(CLI-B[1]-.6)),X=mix(1130,640,v),Y=mix(1300,520,v)-Math.sin(v*Math.PI)*60;C.style.left=X+'px';C.style.top=Y+'px';C.style.transform=`scale(${Math.abs(t-CLI)<.07?1.05:1.3})`;$('suor').style.display='none'}
 const rp=$('rip');if(ve(rp,t>=CLI&&t<CLI+.35)){const v=(t-CLI)/.35;rp.style.left='540px';rp.style.top='420px';rp.innerHTML=Array.from({length:8},(_,i)=>{const a=i*Math.PI/4,q=26+50*out(v),l=24*(1-v);return`<line x1="${Math.cos(a)*q}" y1="${Math.sin(a)*q}" x2="${Math.cos(a)*(q+l)}" y2="${Math.sin(a)*(q+l)}" stroke="#ffd02e" stroke-width="9" stroke-linecap="round"/>`}).join('')}
};
window.PLANOS=P.map(p=>[p.t,p.f,p.m]);render(0);
