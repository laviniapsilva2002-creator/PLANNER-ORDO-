// Episodio "Ele morreria no seu lugar?" (Idolos do Ceu, Sao Maximiliano Kolbe). Tempos de kolbe_tempo.py; pecas em tv-base.js, motor em tv-motor.js
const TV=Math.round((A[2]-1.35)*30)/30,V0=TV-2.6,VIN=V0,TUN=V0,CLI=-9,OFF=1e9,VOL=1e9,FIM=1e9,SAI=A[7]-.35;
const est5=(x,y,r,c,sw=9)=>{let d='';for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,q=i%2?r*.45:r;d+=(i?'L':'M')+(x+q*Math.cos(a)).toFixed(1)+','+(y+q*Math.sin(a)).toFixed(1)}return pa(d+'Z',c,OU,sw)};
const au=(x,y,r)=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*.28}" fill="none" stroke="${OU}" stroke-width="${r*.34}"/><ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*.28}" fill="none" stroke="${YE}" stroke-width="${r*.19}"/>`;
const raiosT=(t,c1,c2)=>rr(0,0,796,536,c1)+Array.from({length:12},(_,i)=>pa('M0,0L-90,-900L90,-900Z',c2,'',0,`transform="translate(398 268) rotate(${i*30+t*10})"`)).join('');
const tela=t=>raiosT(t,'#7a35d0','#9a5af0')+est5(398,300,170+5*Math.sin(t*3),YE,12)+au(398,84,92);
const telaK=t=>raiosT(t,'#e0389a','#ff7ac0')+g('translate(205 215) scale(1.18)',busto('kolbe'))+T(570,130,'MAXIMILIANO',72,'#fff',{s:OU,sw:12})+T(570,220,'KOLBE',84,YE,{f:BW,s:OU,sw:17})+T(570,288,'1894 a 1941',54,'#fff',{s:OU,sw:10});
// revistas de fa que caem atras da pergunta
const capaR=(x,y,r,c,s)=>g(`translate(${x} ${y}) rotate(${r})`,rr(-108,-140,232,300,'#12052a77',10)+rr(-116,-150,232,300,c,10,OU,8)+T(0,-96,s,54,'#fff',{f:BW,s:OU,sw:11})+ci(0,10,42,'#2a1030')+pa('M-80,146C-76,72 -40,58 0,58C40,58 76,72 80,146Z','#2a1030')+est5(70,-20,24,YE,5));
const fas=t=>{const q=w(0,'E')-.1,f=cl((t-q)/.3);return [[180,300,-9,PK,'ÍDOLO'],[540,235,3,CY,'FÃ'],[900,305,8,LA,'STAR']].map((a,i)=>g(`translate(0 ${-f*f*700})`,pop(t,.05+i*.22,a[0],a[1],capaR(...a)))).join('')};
const vulto=t=>{const q=w(1,'desconhecido')-.1,s=1+.02*(t-A[1]);return ci(540,640,400+12*Math.sin(t*2),'#ffb52e33')+ci(540,640,300,'#ffd02e44')+`<g transform="translate(540 700) scale(${3.1*s})" style="filter:brightness(.09)">`+pa('M-150,170C-140,84 -80,72 -30,62H30C80,72 140,84 150,170Z','#fff')+pa('M-20,24V70H20V24Z','#fff')+pa('M-52,-46C-54,20 -30,46 0,48C30,46 54,20 52,-46C54,-108 -54,-108 -52,-46Z','#fff')+'</g>'+g(`translate(540 700) scale(${3.1*s})`,ci(-20,-24,16,'none','#ffe9a0',3)+ci(20,-24,16,'none','#ffe9a0',3)+pa('M-5,-26Q0,-30 5,-26','none','#ffe9a0',3))+et(t,w(1,'lugar')-.1,1290,'no lugar de um desconhecido',YE,72)};
const linha=(t,t0,y,a,b)=>sobe(t,t0,rr(470,y-66,500,104,'#fff',16,OU,5)+T(494,y-22,a,40,'#8a3fb0',{a:'start'})+T(494,y+24,b,54,OU,{a:'start'}),24,.3);
const ficha=t=>pop(t,w(2,'Polonês')-.1,540,730,jan(70,230,940,960,'ficha do ídolo',g('translate(265 540) scale(1.12)',busto('kolbe'))+T(265,760,'retrato simbólico',36,'#8a7aa8')+est5(170,900,60,YE,7)+est5(300,900,60,YE,7)+T(235,1050,'fã-clube:',46,'#8a3fb0')+T(235,1110,'o céu',72,OU)+linha(t,w(2,'Polonês')-.05,410,'nome','Maximiliano Kolbe')+linha(t,w(2,'Polonês')+.15,560,'país','Polônia')+linha(t,w(2,'frade')-.05,710,'missão','frade franciscano')+linha(t,w(2,'comunicador')-.05,860,'talento','comunicador')+(t>w(2,'comunicador')+.1?linha(t,w(2,'comunicador')+.1,1010,'fez','revista e rádio'):''),'#ff3f9e','#ff8420'));
const rev=(x,y,r,s=1)=>g(`translate(${x} ${y}) rotate(${r}) scale(${s})`,rr(-122,-160,260,340,'#12052a66',8)+rr(-130,-170,260,340,'#fff4d6',8,OU,8)+rr(-130,-170,260,70,'#2346d8',8,OU,6)+T(0,-122,'RYCERZ',58,'#fff')+est5(0,20,84,'#7fc4ff',7)+T(0,50,'M',84,'#fff',{f:BW,s:OU,sw:11})+T(0,146,'1922',44,OU));
const revista=t=>{const a=w(2,'A')-.05,b=w(2,'exemplares');let r='';for(let i=0;i<14;i++){const q=a+i*(b-a)/14,u=out((t-q)/.4),x=170+(i*247)%760,y=470+(i%4)*185;if(t>q)r+=g(`translate(0 ${(1-u)*-700})`,rev(x,y,-18+R(i)*36,.92))}return r+et(t,w(2,'centenas')-.05,270,'centenas de milhares',YE,92)+et(t,w(2,'centenas')+.5,1270,'“O Cavaleiro da Imaculada”',CR,66)};
const radio=t=>{const q=w(2,'criou')-.05;let r='';for(let i=0;i<4;i++){const v=((t*.8+i/4)%1);r+=`<circle cx="540" cy="370" r="${60+v*420}" fill="none" stroke="${[YE,PK,CY][i%3]}" stroke-width="16" opacity="${1-v}"/>`}
 return r+pa('M540,370L390,1180M540,370L690,1180','none',OU,34)+pa('M540,370L390,1180M540,370L690,1180','none','#d8dcf8',18)+pa('M516,500L590,640L464,780L640,920L430,1060L664,1130M564,500L490,640L616,780L440,920L650,1060L416,1130','none',OU,20)+pa('M516,500L590,640L464,780L640,920L430,1060L664,1130M564,500L490,640L616,780L440,920L650,1060L416,1130','none','#a9a2d8',9)+ci(540,370,34,'#ff3a4a',OU,9)+et(t,q+.3,1250,'Rádio Niepokalanów, 1938',CR,76)};
// ---------- Auschwitz: sem cor, silhuetas, nada de violencia
const CZ='#0b0b10',fundoC=(k=1)=>rr(-200,-200,1480,2400,'#17171d')+`<defs><radialGradient id="ng" cx=".5" cy=".3" r=".7"><stop offset="0" stop-color="#6a6a76"/><stop offset="1" stop-color="#17171d"/></radialGradient></defs>`+rr(-200,-200,1480,2400,'url(#ng)','',0,0,`opacity="${.75*k}"`);
const cerca=(y,h,o=1)=>{let r='';for(let i=0;i<5;i++){const x=60+i*240;r+=pa(`M${x},${y+h}V${y+50}Q${x},${y} ${x+50},${y-10}`,'none',CZ,26)}for(let k=0;k<6;k++){const yy=y+70+k*(h-110)/5;r+=pa(`M-60,${yy}H1140`,'none',CZ,6);for(let i=0;i<20;i++)r+=pa(`M${i*60-8},${yy-13}l16,26M${i*60+8},${yy-13}l-16,26`,'none',CZ,4)}return g('',r,o)};
const hom=(x,y,s,c=CZ,o=1,ocu=0)=>g(`translate(${x} ${y}) scale(${s})`,pa('M-54,-46C-56,-92 56,-92 54,-46Z',c)+ci(0,-28,46,c)+pa('M-18,10V44H18V10Z',c)+pa('M-84,380C-96,200 -100,60 -34,38H34C100,60 96,200 84,380Z',c)+(ocu?ci(-17,-28,14,'none','#ffe9a0',4)+ci(17,-28,14,'none','#ffe9a0',4)+pa('M-3,-29H3','none','#ffe9a0',4):''),o);
const chao=(y=1230)=>rr(-200,y,1480,900,'#0b0b10');
const c1941=t=>fundoC()+T(540,470,'1941',260,'#f4f4f8',{f:BW,o:cl((t-A[3])/.4)})+T(540,580,'Auschwitz, Polônia ocupada',62,'#d8d8e0',{o:cl((t-w(3,'Auschwitz')+.1)/.4)})+cerca(700,560)+chao();
const fila=(t,o)=>{let r='';for(let i=0;i<11;i++)r+=hom(100+i*88,610+(i%2)*14,.68,CZ,i==7&&o.some?1-o.some:1);return r};
const fugiu=t=>{const q=w(3,'prisioneiro');return fundoC()+cerca(420,820,.3)+fila(t,{some:cl((t-q)/.6)})+rr(-200,850,1480,1300,'#0b0b10')+T(540,350,'fim de julho',96,'#f4f4f8',{o:cl((t-w(3,'No'))/.3)})+T(716,690,'?',130,'#ffe9a0',{f:BW,o:cl((t-w(3,'fugiu')+.1)/.3)})};
const dezP=i=>[150+(i%5)*195,i<5?520:845],dez=(t,o={})=>Array.from({length:10},(_,i)=>{const[x,y]=dezP(i),on=o.t0==null||t>o.t0+i*.09;return hom(x,y,.6,i==7&&o.pai?'#d8d8e0':CZ,on?1:.0)}).join('');
const castigo=t=>fundoC()+T(540,390,'dez homens',120,'#f4f4f8',{o:cl((t-w(3,'dez')+.1)/.2),f:BW})+dez(t,{t0:w(3,'dez')-.1})+rr(-200,1070,1480,1200,'#0b0b10');
const pai=t=>fundoC()+dez(t,{pai:1})+rr(-200,1070,1480,1200,'#0b0b10')+pop(t,w(4,'pai')-.05,540,390,rr(250,330,580,124,'#ffe9a0',18)+T(540,415,'pai de família',84,'#17171d'));
// Kolbe sai da fila e ocupa o lugar do outro
const saiu=t=>{const u=io((t-w(4,'saiu')+.1)/1.3);return fundoC()+g('',Array.from({length:8},(_,i)=>i==3?'':hom(110+i*123,560,.7,'#3a3a44')).join(''))+ci(mix(479,540,u),mix(620,700,u),330*u,'#ffe9a022')+hom(mix(479,540,u),mix(560,690,u),mix(.7,1.35,u),CZ,1,u>.3)+rr(-200,1200,1480,1200,'#0b0b10')};
const troca=t=>{const q=w(4,'lugar'),u=io((t-q)/1.4),x1=mix(300,780,u),x2=mix(780,300,u);return fundoC()+ci(x1,800,330,'#ffe9a022')+hom(x2,740-60*Math.sin(u*Math.PI),1.15,'#d8d8e0')+hom(x1,740+60*Math.sin(u*Math.PI),1.15,CZ,1,1)+rr(-200,1180,1480,1200,'#0b0b10')+pop(t,w(4,'mulher')-.05,540,390,rr(170,320,740,130,'#ffe9a0',18)+T(540,410,'tem mulher e filhos',84,'#17171d'))+(t<w(4,'mulher')-.05?T(540,390,'“no lugar dele”',96,'#f4f4f8',{o:cl((t-q+.1)/.3)}):'')};
const porta=(t,lz)=>fundoC(.45)+rr(310,330,460,850,'#07070a',10)+rr(330,350,420,830,'#33333c',6)+[0,1,2].map(i=>rr(330,450+i*270,420,30,'#22222a')).join('')+rr(440,520,200,110,'#07070a',8)+rr(450,530,180,90,`rgba(255,226,150,${.85*lz})`,6)+pa('M490,520V630M540,520V630M590,520V630','none','#07070a',12)+ci(700,790,18,'#07070a')+pa('M330,1180H750L960,1420H120Z',`rgba(255,226,150,${.32*lz})`)+rr(330,1170,420,14,`rgba(255,236,180,${lz})`);
const cela=t=>porta(t,.85+.15*Math.sin(t*3))+[['orações',156,470],['terço',920,560],['cânticos',156,760]].map(([s,x,y],i)=>{const q=w(5,s);return t<q?'':T(x,y-20*(t-q),s,76,'#ffe9a0',{o:cl((t-q)/.35)})}).join('');
const semanas=t=>porta(t,.7+.12*Math.sin(t*3))+Array.from({length:14},(_,i)=>{const q=w(5,'Duas')+i*.07;return t<q?'':(i%5==4?pa(`M${140+Math.floor(i/5)*300-10},300l150,-70`,'none','#f4f4f8',10):pa(`M${140+Math.floor(i/5)*300+(i%5)*34},310v-90`,'none','#f4f4f8',10))}).join('');
const vela=t=>{const q=w(5,'injeção'),f=1-cl((t-q)/.5),z=1+.08*Math.sin(t*11);return fundoC(.2+.3*f)+ci(540,600,420,`rgba(255,226,150,${.16*f})`)+rr(480,700,120,430,'#e8e4da',14)+pa('M540,700V668','none','#33333c',8)+(f>0?g(`translate(540 668) scale(${z*f} ${f*(2-z)})`,pa('M0,0C-46,-10 -44,-70 0,-140C44,-70 46,-10 0,0Z','#ffb52e')+pa('M0,-8C-20,-14 -20,-46 0,-80C20,-46 20,-14 0,-8Z','#fff6c0')):pa(`M540,660C520,610 560,580 540,${520-20*Math.sin(t*2)}`,'none','#8a8a96',7,'opacity=".7"'))+rr(-200,1130,1480,1200,'#0b0b10')+T(540,1240,'14 de agosto de 1941',84,'#f4f4f8',{o:cl((t-w(5,'morto'))/.4)})};
// ---------- a cor volta
const telaF=t=>raiosT(t,'#1c8aa8','#35c8e8')+g('translate(398 310) scale(1.1)',busto('francisco'))+rr(60,26,676,96,YE,20,OU,7)+T(398,94,'FRANCISZEK GAJOWNICZEK',64,OU);
const r50=t=>regua(t,w(6,'Viveu')-.1,w(6,'50'),'1941','Auschwitz','1995','Franciszek','53 anos')+T(540,870,'de Auschwitz até o fim da vida',50,'#ffffffcc');
const pedro=t=>{const q=w(6,'santo')-.05,on=t>q;let r=rr(-50,-50,1180,1300,'#6fc8ff')+[[180,260,1],[880,330,1.2],[560,190,.8]].map(([x,y,s],i)=>g(`translate(${x+Math.sin(t*.4+i)*14} ${y}) scale(${s})`,pa('M-90,30C-130,30 -130,-20 -86,-20C-76,-64 -20,-64 -8,-28C14,-60 74,-44 70,-6C110,-8 112,30 80,30Z','#fff'))).join('');
 r+=pa('M400,560C400,380 680,380 680,560Z','#9db4d8',OU,9)+pa('M470,560C480,440 500,410 520,404M610,560C600,440 580,410 560,404','none',OU,5)+rr(506,350,68,54,'#fff4d6',4,OU,7)+cruz(540,320,64,YE)+rr(60,560,960,440,'#fff4d6',6,OU,10)+rr(40,540,1000,46,'#f0dcae',6,OU,8)+pa('M330,540L540,450L750,540Z','#f0dcae',OU,9)+Array.from({length:9},(_,i)=>i==4?'':rr(96+i*104,600,46,400,'#fff',6,OU,6)).join('')+rr(470,760,140,240,'#8a4a22',8,OU,7);
 r+=g(`translate(540 750) scale(${1.2})`,rr(-160,-176,320,352,'#a8203c',10,OU,9)+(on?ci(0,0,150,'#fff2b0'):'')+g('scale(.92)',busto('kolbe')))+(on?Array.from({length:12},(_,i)=>{const a=i*Math.PI/6+t*.4;return pa(`M${540+225*Math.cos(a)},${750+225*Math.sin(a)}L${540+290*Math.cos(a)},${750+290*Math.sin(a)}`,'none',YE,14)}).join(''):'')+rr(-50,1000,1180,1100,'#d8c49a');
 for(let l=0;l<3;l++)for(let i=0;i<13;i++){const x=-20+i*90+(l%2)*45,y=1060+l*80-(on?Math.abs(Math.sin(t*5+i+l))*12:0);r+=ci(x,y,32,['#d9a27a','#8a5a3a','#e2b08c','#c48a64'][(i+l)%4],OU,6)+pa(`M${x-52},${y+130}C${x-52},${y+46} ${x+52},${y+46} ${x+52},${y+130}Z`,[PK,CY,YE,LA,RX][(i*2+l)%5],OU,6)}
 return r+rr(-50,1300,1180,800,'#2a1060')+et(t,w(6,'1982')-.1,200,'Vaticano, 1982',YE,96)+et(t,q,1340,'SANTO',PK,120,540,'#fff')};
const copia=t=>[['a roupa','roupa',170,240,PK],['o jeito de falar','jeito',640,330,CY],['a opinião','opinião',300,470,YE]].map(([s,p,x,y,c])=>et(t,w(7,p)-.08,y,s,c,78,x+90,c==PK?'#fff':OU)).join('');
const deus=t=>raios(t,540,600,'#ffe9a0',18,.2)+g(`translate(540 600) scale(${1.05+.02*Math.sin(t*2)})`,Array.from({length:24},(_,i)=>pa(i%2?'M-13,-190L0,-300L13,-190Z':'M-16,-190L0,-350L16,-190Z',YE,OU,6,`transform="rotate(${i*15})"`)).join('')+ci(0,0,200,YE,OU,10)+ci(0,0,150,'#fffdf4',OU,8)+pa('M0,-80V80M-56,-24H56','none','#d8b060',14)+pa('M-34,196H34L24,400H-24Z',YE,OU,9)+ci(0,290,42,YE,OU,9)+pa('M-150,470C-130,400 -60,396 0,396C60,396 130,400 150,470Z',YE,OU,10))+et(t,w(8,'Deus')-.1,1230,'só para Deus',CR,110);
const jesus=t=>raios(t,540,640,YE,16,.18)+g(`translate(540 640) scale(${2.15+.03*Math.sin(t*2)})`,busto('jesus'))+et(t,w(9,'Jesus')-.05,1080,'JESUS CRISTO',YE,110);
const MK={},MP={},N1={esc:.38,noite:1};
const P=[
pl(0,'R',{ce:'c_cam',he:'h_dele',z:[1.55,330,985,1.65,320,985],gf:fas}),
pl(w(0,'E')-.08,'R',{ce:'c_firm',he:'h_dele',z:CUc(2.35,2.55),gf:t=>t<w(0,'E')+.25?fas(t):''}),
pl(A[1]-.12,'G',{gb:vulto,frio:1}),
pl(TV,'S',{ce:'c_dela',he:'h_dele',z:[1.3,540,820,1.03,540,960],anda:1,tel:tela}),
pl(A[2]-.1,'S',{ce:'c_cam',he:'h_dele',z:[1.06,530,950,1.16,500,940],tel:telaK,nome:'c'}),
pl(w(2,'Polonês')-.12,'G',{gb:ficha}),
pl(w(2,'A')-.1,'G',{gb:revista}),
pl(w(2,'e',3)-.1,'G',{gb:radio}),
pl(w(2,'Se')-.1,'S',{ce:'c_cam',he:'h_dele',z:[1.04,540,960,1.14,540,950],tel:telaK}),
pl(A[3]-.3,'G',{gb:c1941,frio:1}),
pl(w(3,'No')-.1,'G',{gb:fugiu,frio:1}),
pl(w(3,'O')-.1,'G',{gb:castigo,frio:1}),
pl(A[4]-.12,'G',{gb:pai,frio:1}),
pl(w(4,'Kolbe')-.1,'G',{gb:saiu,frio:1}),
pl(w(4,'Quero')-.1,'G',{gb:troca,frio:1}),
pl(w(5,'E')-.15,'G',{gb:cela,frio:1}),
pl(w(5,'Duas')-.1,'G',{gb:semanas,frio:1}),
pl(w(5,'Então')-.15,'G',{gb:vela,frio:1}),
pl(A[6]-.2,'S',{ce:'c_cam',he:'h_dele',z:[1.05,535,950,1.12,515,945],tel:telaF}),
pl(w(6,'Viveu')-.12,'G',{c:GC,ce:'c_cam',gb:r50}),
pl(w(6,'Em')-.1,'G',{gb:pedro}),
pl(SAI,'R',{ce:'c_dela',he:'h_cam',z:CUh(1.55,1.7),...N1}),
pl(w(7,'Você',2)-.1,'R',{ce:'c_dela',he:'h_cam',z:CUh(1.8,1.9),gf:copia,...N1}),
pl(w(7,'Mas')-.15,'R',{ce:'c_dela',he:'h_firm',z:CUh(2.35,2.55),...N1}),
pl(A[8]-.15,'R',{ce:'c_firm',he:'h_dele',z:CUc(2,2.1),...N1}),
pl(w(8,'Adoração')-.1,'G',{gb:deus}),
pl(w(8,'O')-.1,'R',{ce:'c_cam',he:'h_dele',z:CUc(2.2,2.35),...N1}),
pl(A[9]-.15,'R',{ce:'c_dela',he:'h_cam',z:CUh(2,2.15),...N1}),
pl(w(9,'quem')-.1,'G',{gb:jesus}),
pl(A[10]-.15,'R',{ce:'c_cam',he:'h_dele',z:CUc(1.75,1.9),...N1}),
pl(w(10,'Começa')-.15,'R',{ce:'c_cam',he:'h_cam',z:[1.12,540,1020,1.22,540,1030],esc:.3,noite:1})];
const GL=[A[1]-.12,A[6]-.2,w(6,'santo')-.05];
const CAP=[];
