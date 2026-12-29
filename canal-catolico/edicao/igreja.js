// Episodio "A minha Igreja": planos, atuacao, legendas. Tempos vindos de ig_tempo.py
const A=L.map(l=>l.a),B=L.map(l=>l.b),NZ=s=>s.normalize('NFD').replace(/[^\w ]/g,'').toLowerCase(),PL=L.map(l=>l.s.split(' '));
const w=(i,p,n=1)=>{const k=PL[i].findIndex(x=>NZ(x)==NZ(p)&&!--n);if(k<0)throw Error(i+' '+p);return L[i].w[k]};
const RC=[274,955,1.07],RH=[804,1000,1],SC=[238,727,.6],SH=[838,745,.585],K=1.8;
const TV=A[2]-1.75,CLI=A[2]-4.35,TUN=A[2]-4.0,VIN=A[2]-3.25,OFF=B[15]+.75,VOL=B[15]+1.25,FIM=B[18]+2.1;
// ---------- quadros graficos: (t) => svg
const nuvem=[[90,300],[560,420],[250,640],[620,760],[60,900],[430,1040],[120,1210],[600,1290],[330,250],[40,560],[640,560],[300,860],[20,1090],[560,930],[180,470],[480,1180],[350,1370],[60,1390],[640,1130],[230,1010]];
const igrejinha=(x,y,s,c,v)=>g(`translate(${x} ${y}) scale(${s})`,(v%3==1?pa('M-50,60V-10L-20,-34V-70H20V-34L50,-10V60Z',c,OU,7):v%3==2?pa('M-60,60V-4H60V60ZM-60,-4L0,-56L60,-4Z',c,OU,7):pa('M-46,60V0L0,-44L46,0V60Z',c,OU,7))+rr(-13,18,26,42,OU,6)+cruz(0,v%3==1?-86:-72,30,YE));
const janelinha=(i,x,y)=>jan(x,y,380,250,'igreja '+(i+1),igrejinha(x+88,y+160,1,['#ff9ad0','#7ff0ff','#ffd98a','#c9a6ff','#a8eeb0'][i%5],i)+[0,1,2].map(k=>rr(x+170,y+96+k*42,[170,130,150][(k+i)%3],20,'#d9d0ea',10)).join(''),...[['#ff3f9e','#ff8420'],['#2346d8','#35c8e8'],['#7a35d0','#ff3f9e'],['#2f9a66','#35c8e8']][i%4]);
const TJ=nuvem.map((_,i)=>w(0,'existem')+.05+i*.115),un=w(1,'única');
function fbusca(t){let r='';if(t>w(0,'existem'))nuvem.forEach(([x,y],i)=>{const f=A[1]+.9+((i*7)%19)*.15,main=i==6,dx=main?io((t-un+.2)/.7):0,X=mix(x,350,dx),Y=mix(y,190,dx);if(!main&&t>f+.16)return;const s=t>f&&!main?1-.6*cl((t-f)/.16):1;r+=pop(t,TJ[i],X+190,Y+125,g(`translate(${X+190} ${Y+125}) scale(${s}) translate(${-X-190} ${-Y-125})`,janelinha(i,X,Y),t>f&&!main?1-cl((t-f)/.16):1),.24)});return r}
const barraBusca=t=>{const s='a minha Igreja',n=Math.floor(cl((t-w(0,'a'))/(w(0,'Igreja')+.35-w(0,'a')))*s.length),q=w(0,'No');return jan(90,250,900,220,'santidade.com',rr(130,340,680,92,'#fff',46,OU,6)+rr(830,340,120,92,YE,46,OU,6)+`<circle cx="884" cy="380" r="17" fill="none" stroke="${OU}" stroke-width="8"/>`+pa('M897,393L913,410','none',OU,10)+(t>q?rr(168+2*0+44,358,154,58,'#ffe94a',8):'')+T(170,404,s.slice(0,n)+(t%.8<.45?'|':''),66,OU,{a:'start'}),'#ff3f9e','#7a35d0')};
const mateus=t=>doc(t,w(2,'Jesus',2)-.1,230,600,'Mateus 16, 18','«Tu és Pedro: *sobre esta pedra edificarei a minha Igreja* e as portas do inferno não prevalecerão contra ela.»',58,{t1:w(2,'sobre'),t2:w(2,'Igreja',2)+.5,fonte:'como citado no Catecismo, 552'});
const chaves=t=>{const u=back((t-w(2,'Depois'))/.6),z=Math.sin(t*2)*4;let r='';for(let i=0;i<14;i++)r+=pa('M0,0L-46,-900L46,-900Z','#ffd02e','',0,`opacity=".10" transform="translate(540 560) rotate(${i*360/14+t*9})"`);return r+g(`translate(540 ${560-400*(1-u)}) rotate(${-34+z}) scale(1.05)`,chave('#e8e6f4','#8a86a8'))+g(`translate(540 ${560-400*(1-u)}) rotate(${34+z}) scale(1.05)`,chave())+pop(t,w(2,'chaves'),540,1040,rr(200,985,680,96,CR,20,OU,6)+T(540,1054,'as chaves do Reino · Mt 16, 19',52,OU))};
const grego=t=>{const a=w(3,'Petros'),b=w(3,'petra'),p=w(3,'pessoa'),f=w(3,'fé'),c=w(3,'próprio');const bl=(x,y,G_,l,cor,t0)=>pop(t,t0,x,y,rr(x-215,y-150,430,300,cor,26,OU,8)+rr(x-201,y-136,402,60,'#ffffff44',18)+T(x,y+22,G_,96,'#fff',{f:SE,w:700,s:OU,sw:16})+T(x,y+112,l,64,YE,{s:OU,sw:10}));const lb=(x,y,s,t0,cor)=>pop(t,t0,x,y,pa(`M${x},${y-118}V${y-52}`,'none',CR,10)+pa(`M${x-20},${y-70}L${x},${y-46}L${x+20},${y-70}`,'none',CR,10)+rr(x-s.length*17-34,y-40,s.length*34+68,88,cor,20,OU,6)+T(x,y+24,s,66,'#fff',{s:OU,sw:9}));
 return T(540,240,'o texto grego de Mateus',56,CY,{s:OU,sw:10,o:cl((t-w(3,'texto'))/.3)})+bl(275,450,'Πέτρος','Petros','#2346d8',a)+bl(805,450,'πέτρα','petra','#ff3f9e',b)+pop(t,w(3,'diferentes'),540,450,ci(540,450,54,YE,OU,8)+T(540,482,'≠',96,OU,{f:MO,w:800}))+lb(275,730,'a pessoa',p,'#2346d8')+lb(655,730,'a fé',f,'#ff3f9e')+lb(900,730,'Cristo',c,'#d8344a')};
const simao=t=>doc(t,w(4,'Evangelho')-.1,200,600,'Evangelho de João 1, 42','',50,{fonte:'o encontro com André e Simão'})+pop(t,w(4,'Evangelho')+.02,540,410,T(540,430,'SIMÃO',120,OU,{f:BW}))+pop(t,w(4,'deu'),540,560,pa('M540,470V560','none',PK,16)+pa('M505,530L540,570L575,530','none',PK,16)+T(540,690,t%.9<.6?'?':' ',130,PK,{f:BW}));
const cefas=t=>{const c=w(4,'Cefas'),m=w(4,'mesma')-.5,u=io((t-m)/.8),pd=w(4,'pedra');let r=sobe(t,w(4,'Mas')-.1,rr(210,190,660,80,CR,20,OU,6)+T(540,246,'Evangelho de João 1, 42',54,OU));
 r+=pop(t,c,540,520,g(`translate(540 640) scale(.98)`,rocha(1.15))+T(540,640,'כיפא',230,'#fff',{f:SE,w:700,s:OU,sw:24,dir:1})+T(540,770,'Cefas (aramaico)',68,YE,{s:OU,sw:12}));
 r+=pop(t,pd-.05,540,860,rr(300,812,480,90,PK,22,OU,6)+T(540,878,'= pedra',70,'#fff',{s:OU,sw:9}));
 const n=w(4,'nome',2);if(t>n&&u<1)r+=[[-1,'nome','#2346d8',n],[1,'pedra','#ff3f9e',w(4,'pedra',2)]].map(([s,x,co,q])=>pop(t,q,540+s*330,1020,g(`translate(${540+s*mix(300,0,u)} 1020) scale(${1-.3*u})`,rr(-150,-52,300,104,co,24,OU,7)+T(0,24,x,76,'#fff',{s:OU,sw:9}),1-cl((u-.8)/.2)))).join('');if(u>=.9)r+=pop(t,m+.72,540,1020,rr(240,966,600,106,YE,26,OU,7)+T(540,1044,'a mesma palavra',78,OU));return r};
const catec=t=>doc(t,w(4,'Catecismo')-.1,270,530,'Catecismo 424','«Foi sobre o *rochedo desta fé, confessada por Pedro,* que Cristo edificou a sua Igreja.»',57,{t1:w(4,'fala')+.1,t2:w(4,'Pedro')+.4})+doc(t,w(4,'fala',2)-.15,860,530,'Catecismo 881','«Foi só de *Simão, a quem deu o nome de Pedro,* que o Senhor fez a pedra da sua Igreja.»',57,{t1:w(4,'pessoa')-.3,t2:w(4,'dele')+.5,c1:'#ff3f9e',c2:'#ff8420'});
const rochaChave=t=>{const k=w(4,'chaves'),u=back((t-k)/.6);return T(540,250,'a fé é a rocha',84,'#fff',{s:OU,sw:14,o:cl((t-w(4,'fé',2))/.3)})+g('translate(540 860)',rocha(1.25))+cruz(540,650,150,'#e8e6f4')+(t>k?g(`translate(${mix(1200,770,u)} 420) rotate(${28+Math.sin(t*2)*5}) scale(.8)`,chave()):'')+T(540,1180,'e as chaves têm mãos',70,YE,{s:OU,sw:12,o:cl((t-w(4,'mãos')+.1)/.3)})};
const sucessao=t=>{const N=[['PEDRO','morto em Roma','#2346d8'],['LINO','1º sucessor','#7a35d0'],['ANACLETO','2º sucessor','#ff3f9e'],['CLEMENTE','3º sucessor','#ff8420']],t0=w(6,'Clemente')-1.1;return T(540,250,'bispos de Roma',62,CY,{s:OU,sw:12})+N.map(([n,s,c],i)=>pop(t,t0+i*.32,540,390+i*200,(i?pa(`M540,${290+i*200}V${330+i*200}`,'none',YE,14):'')+rr(200,330+i*200,680,140,c,30,OU,8)+rr(214,342+i*200,652,40,'#ffffff33',18)+T(540,408+i*200,n,66,'#fff',{f:BW,s:OU,sw:12})+T(540,452+i*200,s,46,YE,{s:OU,sw:7}))).join('')+T(540,1150,'lista de Santo Ireneu, século II',44,'#fff',{o:cl((t-t0-1.4)/.3)})};
const pergaminho=(t,t0,x,y,w_,h,s)=>pop(t,t0,x+w_/2,y+h/2,rr(x+10,y+22,w_,h,'#12052a88',20)+pa(`M${x},${y+20}Q${x+w_*.25},${y-10} ${x+w_*.5},${y+14}T${x+w_},${y+10}L${x+w_-14},${y+h*.5}L${x+w_+6},${y+h-10}Q${x+w_*.7},${y+h+16} ${x+w_*.45},${y+h-6}T${x+8},${y+h}L${x+16},${y+h*.4}Z`,'#f3dfae',OU,7)+[.18,.5,.83].map((k,i)=>pa(`M${x+30},${y+h*k}q${w_*.3},${8-i*6} ${w_-70},4`,'none','#cfae6a',3,'opacity=".5"')).join('')+s);
const carta=t=>pergaminho(t,w(7,'No')-.1,90,240,900,860,T(540,340,'Inácio aos cristãos de Esmirna',54,'#8a4a1a')+T(540,392,'c. 107 d.C.',44,'#8a4a1a')+(t<(w(7,'primeiro')-.45)?Array.from({length:7},(_,i)=>{const u=cl((t-w(7,'escreve')-i*.16)/.3);return pa(`M170,${500+i*72}`+Array.from({length:Math.ceil(24*u)},(_,k)=>`q8,${k%2?-20:20} 15,0q8,${(k*7+i)%3*10-14} 15,0`).join(''),'none','#5a3010',6)}).join(''):sobe(t,(w(7,'primeiro')-.45),texto(t,170,540,760,'«Onde está Jesus Cristo, *aí está a Igreja Católica.»*',78,{t1:w(7,'chamar'),t2:w(7,'católica')+.5,mc:'#ffd02e',lh:1.4})))+T(540,1010,'Carta aos Esmirnenses 8, 2 · Catecismo 830',42,'#8a4a1a')+T(540,1060,'(ilustração: a carta original não chegou até nós)',36,'#8a4a1a'));
const universal=t=>T(540,330,'καθολική',150,'#fff',{f:SE,w:700,s:OU,sw:20,o:cl((t-w(7,'Não'))/.3)})+T(540,410,'katholikē (grego)',56,CY,{s:OU,sw:9,o:cl((t-w(7,'Não')-.2)/.3)})+pop(t,w(7,'universal'),540,540,rr(200,470,680,130,YE,30,OU,8)+T(540,560,'UNIVERSAL',86,OU,{f:BW}))+pop(t,w(7,'inteira'),540,700,rr(260,630,560,130,PK,30,OU,8)+T(540,720,'INTEIRA',86,'#fff',{f:BW,s:OU,sw:12}));
const CO=[['jesus','JESUS',300,330],['joao','JOÃO',760,650],['policarpo','POLICARPO',300,970],['ireneu','IRENEU',760,1290]];
const corrente=t=>{const T0=[w(8,'Jesus'),w(8,'João')-.1,w(8,'Policarpo')-.1,w(8,'Ele')-.15],d=w(8,'duas'),lig=[w(8,'caminhou'),w(8,'discípulo'),w(8,'aprendeu')];let r='';lig.forEach((q,i)=>{const a=CO[i+1],b=CO[i],u=io((t-q)/.6);if(t>q){const X=mix(a[2],b[2],u),Y=mix(a[3],b[3],u);r+=pa(`M${a[2]},${a[3]}L${X},${Y}`,'none',OU,26)+pa(`M${a[2]},${a[3]}L${X},${Y}`,'none',YE,13)}});
 CO.forEach(([k,n,x,y],i)=>{const m=t>d&&(i==1||i==2),z=(m?1.06+.03*Math.sin(t*8):t>d?.92:1),W=n.length*38+70;r+=pop(t,T0[i],x,y,g(`translate(${x} ${y}) scale(${z})`,(m?ci(0,0,176+6*Math.sin(t*6),'#ffd02e88'):'')+busto(k))+rr(x-W/2,y+128,W,78,m?YE:CR,20,OU,6)+T(x,y+186,n,66,OU))});return g('translate(540 230) scale(.9) translate(-540 -190)',r)};
const contagem=t=>pop(t,w(8,'duas'),200,650,rr(60,540,370,170,PK,30,OU,8)+T(245,652,'2 pessoas',80,'#fff',{s:OU,sw:10}))+T(1010,1440,'retratos simbólicos',36,'#ffffffaa',{a:'end'});
const ireneu=t=>doc(t,w(8,'de',2)-.25,300,760,'Santo Ireneu, sobre a Igreja de Roma','«Com *esta Igreja,* mais excelente por causa da sua origem, deve necessariamente estar de acordo *toda a Igreja,* isto é, os fiéis de toda a parte.»',58,{t1:w(8,'modo'),t2:w(8,'Roma'),fonte:'citado no Catecismo, 834'});
const estante=t=>{const N='Mateus Marcos Lucas João Atos Romanos 1Coríntios 2Coríntios Gálatas Efésios Filipenses Colossenses 1Tessal. 2Tessal. 1Timóteo 2Timóteo Tito Filêmon Hebreus Tiago 1Pedro 2Pedro 1João 2João 3João Judas Apocalipse'.split(' '),t0=w(9,'tradição'),t1=w(9,'Bíblia')-.3;let r=T(540,270,'27 livros reconhecidos',74,'#fff',{s:OU,sw:12,o:cl((t-w(9,'reconhecer'))/.3)});for(let s=0;s<3;s++)r+=rr(70,620+s*300,940,26,'#c96a2a',6,OU,6);N.forEach((n,i)=>{const s=Math.floor(i/9),k=i%9,q=t0+i*(t1-t0)/27,u=back((t-q)/.35);if(t<q)return;const h=200+R(i)*50,x=92+k*101,y=620+s*300,c=['#2346d8','#d8344a','#7a35d0','#2f9a66','#ff8420','#1c8aa8'][(i*5+s)%6];r+=g(`translate(${x} ${y-(1-u)*300}) rotate(${(1-cl(u))*-14})`,rr(0,-h,92,h,c,8,OU,6)+rr(10,-h+16,72,9,YE,4)+rr(10,-28,72,9,YE,4)+rr(12,-h+10,8,h-20,'#ffffff44',4)+`<g transform="translate(60 ${-h/2+4}) rotate(-90)">${T(0,0,n,n.length>9?36:42,'#fff',{s:OU,sw:6})}</g>`)});return r};
const credo=t=>{const P=[['UNA','una',CY],['SANTA','santa',YE],['CATÓLICA','católica','#ff9ad0'],['APOSTÓLICA','apostólica','#a8eeb0']],s=w(10,'Santa',2),u=io((t-s+.05)/.5);return P.map(([n,k,c],i)=>{const q=w(10,k),y=330+i*160,si=i==1;return sobe(t,q-.05,g(`translate(540 ${si?mix(y,520,u):y}) scale(${si?mix(1,1.75,u):1})`,T(0,30,n,96,si&&u>.5?'#fff':c,{f:BW,s:OU,sw:18}),si?1:1-u))}).join('')+T(540,200,'Credo niceno-constantinopolitano',46,'#ffffffcc',{o:1-u})};
const cic827=t=>doc(t,w(11,'Igreja')-.1,300,1000,'Catecismo 827','«A Igreja, que *no seu próprio seio encerra pecadores,* é simultaneamente santa e *chamada a purificar-se.»* «Todos os membros da Igreja, *inclusive os seus ministros,* devem reconhecer-se pecadores.»',58,{t1:w(11,'tem'),t2:w(11,'sempre')+.2});
const homem=(x,y,s,c,v)=>g(`translate(${x} ${y}) scale(${s})`,pa('M-62,190C-70,70 -50,20 -24,8H24C50,20 70,70 62,190Z',c,OU,7)+pa('M-30,14C-20,60 -40,120 -52,188','none','#00000033',10)+ci(0,-30,38,'#c98f68',OU,6)+pa(v%3?'M-40,-30C-48,-86 48,-86 40,-30C24,-52 -24,-52 -40,-30Z':'M-42,-16C-56,-90 56,-90 42,-16C36,-52 -36,-52 -42,-16Z',['#3a2418','#5a3a20','#2a1a14','#7a5a3a'][v%4],OU,6)+(v%2?pa('M-36,-24C-34,22 -12,30 0,30C12,30 34,22 36,-24C20,-8 -20,-8 -36,-24Z',['#3a2418','#5a3a20','#2a1a14','#7a5a3a'][v%4],OU,5):''));
const doze=t=>{const q=w(11,'traiu'),u=io((t-q)/1.4);let r=T(540,330,'os Doze',90,'#fff',{f:BW,s:OU,sw:14});for(let i=0;i<12;i++){const s=i<5?0:1,k=s?i-5:i,x=s?120+k*140:240+k*150,y=s?800:600,j=i==11;r+=pop(t,w(11,'dos',2)-.15+i*.05,x,y,j?g(`translate(${-u*90} ${u*270})`,homem(x,y,1.05*(1+u*.25),u>.3?'#7a1020':'#5a4a8a',i)):homem(x,y,1.05,['#5a4a8a','#6a5a9a','#4a5a9a'][i%3],i))}return r+(t>q?pop(t,q+.5,800,1240,rr(620,1190,400,90,'#d8344a',20,OU,6)+T(820,1254,'Judas o traiu',60,'#fff',{s:OU,sw:8})):'')};
const negacao=t=>{const q=w(11,'negou');return T(540,300,'“Não conheço esse homem.”',68,YE,{s:OU,sw:14})+[0,1,2].map(i=>pop(t,q+i*.36,300+i*240,1270,ci(300+i*240,1270,80,'#d8344a',OU,8)+T(300+i*240,1298,'não',76,'#fff',{s:OU,sw:10}))).join('')+T(540,1212,'A negação de São Pedro, Caravaggio, 1610 · The Met',38,'#fff',{s:OU,sw:8,o:1-cl((t-q+.2)/.2)})+T(540,362,'Mateus 26, 69-75',44,'#fff',{s:OU,sw:8})};
const portas=t=>doc(t,w(11,'Prometeu')-.1,400,700,'Mateus 16, 18','«…edificarei a minha Igreja e *as portas do inferno não prevalecerão contra ela.»*',68,{t1:w(11,'inferno'),t2:B[11]+.1,fonte:'como citado no Catecismo, 552'});
const lg8=t=>doc(t,w(13,'O')-.1,270,530,'Vaticano II · Lumen Gentium 8','«…embora, *fora da sua comunidade,* se encontrem *muitos elementos de santificação e de verdade.»*',55,{t1:w(13,'fora'),t2:w(13,'verdade')+.4})+doc(t,w(13,'chama')-.15,860,530,'Vaticano II · Unitatis Redintegratio 3','«…justamente são reconhecidos pelos filhos da Igreja católica *como irmãos no Senhor.»*',55,{t1:w(13,'cristãos'),t2:w(13,'irmãos')+.5,c1:'#2f9a66',c2:'#35c8e8'});
const ramos=t=>{const o=w(13,'Nos')-.1,a=io((t-o)/1),b=io((t-w(13,'ortodoxos'))/.9),c=io((t-w(13,'comunidades')+.2)/1.1),lin=(d,u,co)=>pa(d,'none',OU,40,`pathLength="1" stroke-dasharray="${u} 2"`)+pa(d,'none',co,24,`pathLength="1" stroke-dasharray="${u} 2"`),et=(x,y,W,s,co,t0,z=52)=>pop(t,t0,x,y,rr(x-W/2,y-44,W,84,co,20,OU,6)+T(x,y+16,s,z,OU));
 return lin('M540,1200V330',a,YE)+(b>0?lin('M540,900C540,760 250,800 250,640V470',b,CY):'')+(c>0?lin('M540,700C540,580 830,620 830,500V420',c,'#a8eeb0'):'')+ci(540,1200,34,'#fff',OU,8)+et(540,1270,460,'Igreja dos apóstolos',CR,o)+et(540,290,420,'Igreja Católica',YE,o+.7)+et(250,430,400,'Igrejas ortodoxas',CY,w(13,'ortodoxos')+.5)+et(700,960,250,'séc. XI',CR,w(13,'ortodoxos')+.1)+(c>0?et(850,390,380,'Reforma',"#a8eeb0",w(13,'Reforma'))+et(330,690,0,'',CR,1e9)+et(770,720,250,'séc. XVI',CR,w(13,'nasceram')):'')+(t<w(13,'comunidades')?pop(t,w(13,'sacramentos'),250,540,rr(60,506,380,72,'#fff',18,OU,5)+T(250,556,'✓ sacramentos',50,'#1c7a4a'))+pop(t,w(13,'sucessão'),250,630,rr(60,596,380,72,'#fff',18,OU,5)+T(250,646,'✓ sucessão',50,'#1c7a4a'))+pop(t,w(13,'plena')-.2,250,720,rr(40,686,420,72,'#ffe0b0',18,OU,5)+T(250,736,'falta: comunhão plena',45,'#8a3206')):'')};
const plenitude=t=>{const P=[['a fé dos','apóstolos',w(14,'fé'),'#2346d8',-90],['todos os','sacramentos',w(14,'todos'),PK,30],['a','sucessão',w(14,'sucessão'),LA,150]],c=[540,575];let r=T(540,225,'a plenitude',80,'#fff',{f:BW,s:OU,sw:14,o:cl((t-w(14,'plenitude'))/.3)});P.forEach(([a,b,q,co,an])=>{const p=n=>[c[0]+268*Math.cos((an+n)*Math.PI/180),c[1]+268*Math.sin((an+n)*Math.PI/180)],[x1,y1]=p(-58),[x2,y2]=p(58),m=an*Math.PI/180,u=back((t-q+.1)/.5),dx=Math.cos(m)*300*(1-u),dy=Math.sin(m)*300*(1-u);if(t<q-.1)return;r+=g(`translate(${dx} ${dy})`,pa(`M${c[0]},${c[1]}L${x1},${y1}A268,268 0 0 1 ${x2},${y2}Z`,co,OU,10)+T(c[0]+165*Math.cos(m),c[1]+165*Math.sin(m)-6,a,44,'#fff',{s:OU,sw:8})+T(c[0]+165*Math.cos(m),c[1]+165*Math.sin(m)+42,b,54,'#fff',{s:OU,sw:8}),cl((t-q+.1)/.15))});return r+(t>w(14,'sucessão')+.2?pop(t,w(14,'sucessão')+.2,540,575,ci(540,575,66,YE,OU,9)+cruz(540,568,76,'#fff')):'')};
const cic847=t=>doc(t,w(14,'Catecismo')-.1,330,900,'Catecismo 847','«…podem conseguir a salvação eterna aqueles que, *ignorando sem culpa o Evangelho de Cristo e a sua Igreja,* no entanto *procuram Deus com um coração sincero…»*',60,{t1:w(14,'sem'),t2:w(14,'procura')+.6});
const lg14=t=>doc(t,w(16,'O')-.1,340,900,'Vaticano II · Lumen Gentium 14','«Não se salva, porém, embora incorporado à Igreja, *quem não persevera na caridade:* permanecendo na Igreja pelo “corpo”, não está nela com o coração.»',62,{t1:w(16,'quem')-.1,t2:w(16,'caridade')+.5,c1:'#3a2a7a',c2:'#7a35d0'});
// telao
const tl=(a,b,c=YE)=>t=>rr(0,0,796,536,'#140a4c')+pa('M0,90H796M0,180H796M0,270H796M0,360H796M0,450H796','none','#ffffff18',3)+T(398,b?250:300,a,a.length>9?92:120,c,{f:BW,s:OU,sw:18})+(b?T(398,370,b,72,'#fff',{s:OU,sw:10}):'');
const arq=t=>rr(0,0,796,536,'#140a4c')+pa('M130,120h180l40,44h316v262q0,24 -24,24h-488q-24,0 -24,-24z','#ff8420',OU,10)+pa('M106,210H690L664,430Q660,452 636,452H160Q136,452 132,430Z',YE,OU,10)+T(398,350,'Arquivo',84,OU,{f:BW})+T(398,420,'Celestial',62,'#a03a00',{f:BW});
// linha do tempo
const MA=[[0,'c. 30','Jesus, Pedro e os Doze',CY],[1300,'c. 64–67','Pedro é morto em Roma',PK],[2500,'c. 96','Roma escreve a Corinto',YE],[3500,'c. 107','Inácio: “Igreja católica”',CY],[4500,'c. 180','Ireneu, bispo de Lião',PK],[5900,'ano 367','lista com os 27 livros',YE]];
let mx=0;const fundoG=t=>{let r='';for(let i=0;i<4;i++){const x=i*300-60-((t*6)%300);r+=pa(`M${x},1960V900Q${x+150},640 ${x+300},900V1960`,'none','#6a45d8',26,'opacity=".22"')}for(let i=0;i<22;i++){const y=((R(i)*2100-t*(14+R(i+7)*22))%2100+2100)%2100-90,x=R(i+3)*1080,s=12+R(i+5)*26;r+=i%3?rr(x,y,s,s,['#ff3f9e','#35c8e8','#ffd02e'][i%3],4,'',0,'opacity=".2"'):pa(`M${x-s},${y}H${x+s}M${x},${y-s}V${y+s}`,'none','#fff',5,'opacity=".16"')}return r};
const estrada=(t,X)=>{let r='';for(let i=-1;i<9;i++){const x=i*300-((X*.35)%300);r+=pa(`M${x+20},1240V760Q${x+150},600 ${x+280},760V1240`,'none','#5a35b8',34,'opacity=".55"')+pa(`M${x-20},1240V700`,'none','#4a2aa0',40,'opacity=".55"')}r+=rr(-100,1240,1280,700,'#3a1a8a')+pa('M-100,1240H1180','none',OU,10);for(let i=-14;i<24;i++){const x=540+(i*150-(X%300))*1,d=(x-540)*2.6;r+=(i&1)?'':pa(`M${x},1244L${x+150},1244L${540+(x+150-540)*2.6},1920L${540+d},1920Z`,'#5a2ab8')}
 r+=rr(-100,1400,1280,16,YE,0,OU,5);MA.forEach(([x,a,s,c])=>{const q=x-X+540;if(q<-500||q>1600)return;const W=Math.max(a.length*62,s.length*24)+70;r+=rr(q-12,560,24,850,'#c9c6dc',6,OU,6)+rr(q-W/2+8,276,W,300,'#12052a77',28)+rr(q-W/2,260,W,300,CR,28,OU,8)+pa(`M${q-W/2+4},420V288Q${q-W/2+4},264 ${q-W/2+28},264H${q+W/2-28}Q${q+W/2-4},264 ${q+W/2-4},288V420Z`,c)+T(q,384,a,104,'#fff',{f:BW,s:OU,sw:18})+T(q,510,s,56,OU)});return r};
// posicao na linha do tempo: [t, x]
const TL6=[[A[6]-.2,1300],[A[6]+.6,1300],[w(6,'ano'),2500],[1e9,2500]],q9=w(9,'Antes'),TL9=[[q9-.1,4700],[q9+.4,4700],[w(9,'lista')+.2,5900],[w(9,'já')-.35,5900],[w(9,'comunidade'),3500],[1e9,3500]];
const tlx=(t,Q)=>{let k=0;while(k<Q.length-2&&t>=Q[k+1][0])k++;return mix(Q[k][1],Q[k+1][1],io((t-Q[k][0])/(Q[k+1][0]-Q[k][0])))};
const comun=t=>{const ic=(x,q,s,d)=>pop(t,q,x,730,g('translate(0 -62)',ci(x,790,96,CR,OU,8)+d+rr(x-130,880,260,66,YE,16,OU,5)+T(x,928,s,50,OU)));return ic(230,w(9,'visível')-.2,'comunidade',homem(190,790,.36,PK,1)+homem(270,790,.36,'#2346d8',2)+homem(230,800,.42,'#2f9a66',3))+ic(540,w(9,'bispos')-.1,'bispos',pa('M540,730C500,770 496,800 504,840H576C584,800 580,770 540,730Z',YE,OU,7)+pa('M540,752V838M508,812H572','none','#d8344a',9))+ic(850,w(9,'Eucaristia')-.1,'Eucaristia',ci(850,764,32,'#fff',OU,6)+pa('M806,790H894C890,822 866,832 858,832V848H878V858H822V848H842V832C834,832 810,822 806,790Z',YE,OU,6)+cruz(850,766,28,'#d8344a'))};
// mapas: camera [t,cx,cy,z]
const MK={cesareia:[[w(2,'A')-.1,2100,1250,.62],[w(2,'está')+.3,...LL(35.7,33.0),1.5]],corinto:[[w(6,'A')-.1,...LL(20.5,38.6),.92],[w(6,'está'),...LL(22.4,38.4),1.5],[w(6,'quem')-.2,...LL(22.4,38.4),1.5],[w(6,'escreve')+.6,...LL(17.6,39.4),1.12]],inacio:[[A[7]-.1,...LL(36,36),1.5],[w(7,'levado'),...LL(35,36.4),1.35],[B[7],...LL(35,36.4),1.35],],liao:[[A[8]-.1,...LL(9,43),1.1],[w(8,'Lião'),...LL(5.2,45),1.6]],roma:[[w(8,'E',4)-.1,...LL(16,39),.9],[B[8],...LL(12.5,41),1.15]]};
MK.inacio=[[A[7]-.1,...LL(36,36),1.5],[w(7,'levado')-.3,...LL(35.4,36.2),1.5],[w(7,'Roma')+.1,...LL(23,39.4),.86]];
const seta=(p,u,s,k=1,rot=0)=>{const r=rota(p,u);return r?r.s+g(`translate(${r.e[0]} ${r.e[1]}) rotate(${rot}) scale(${k})`,s):''};
const MP={cesareia:t=>pino(t,'jerusalem',w(2,'A')+.5,.8,CY)+pino(t,'cesareia',w(2,'pista'),.95),
 corinto:t=>{const q=w(6,'quem'),e=w(6,'escreve');let r=pino(t,'corinto',w(6,'igreja')-.05,.95,t>w(6,'crise')&&t<w(6,'paz')?'#ff5a5a':YE);if(t>w(6,'crise')&&t<q)r+=[0,1,2].map(i=>{const[x,y]=CID.corinto,k=(t*1.1+i/3)%1;return`<circle cx="${x}" cy="${y}" r="${40+k*170}" fill="none" stroke="#ff5a5a" stroke-width="9" opacity="${1-k}"/>`}).join('');return r+pino(t,'roma',q,.95)+seta([CID.roma,CID.corinto],io((t-e)/2),envelope,.8+.1*Math.sin(t*6),Math.sin(t*4)*8)},
 inacio:t=>{const u=io((t-w(7,'levado'))/(w(7,'Roma')+.5-w(7,'levado')));return pino(t,'antioquia',A[7]+.3,1)+(u>.3?pino(t,'esmirna',0,.9,CY):'')+(u>.55?pino(t,'filipos',0,.8,CY):'')+pino(t,'roma',w(7,'Roma')-.1,1,'#ff5a5a')+seta([CID.antioquia,CID.esmirna,CID.filipos,CID.roma],u,ci(0,0,24,'#fff',OU,8))},
 liao:t=>pino(t,'roma',0,.8,CY)+pino(t,'liao',w(8,'Ireneu'),1),
 roma:t=>['liao','corinto','esmirna','antioquia'].map((c,i)=>{const r=rota([CID[c],CID.roma],io((t-w(8,'bispos')-i*.2)/1.3),YE,'2 22',10);return(r?r.s:'')+pino(t,c,0,.8,CY)}).join('')+pino(t,'roma',w(8,'Ireneu',3),1.15)};
// ---------- PLANOS: m = lugar; c,h = [x,y,escala]; ce,he = expressao; z = camera [z,x,y -> z,x,y]
const pl=(t,m,o)=>({t,m,...o}),CUc=(z=2,z2=z*1.07)=>[z,274,1075,z2,274,1070],CUh=(z=2,z2=z*1.07)=>[z,804,1105,z2,804,1100],SCc=(z=3.1,z2=z*1.07)=>[z,238,800,z2,238,797],SCh=(z=3.1,z2=z*1.07)=>[z,838,815,z2,838,812],PC=[320,1150,1.25],PH=[790,1110,.97],AMP=[1.04,540,980,1.12,540,960];
const P=[
pl(0,'R',{ce:'c_cam',he:'h_dele',z:[1.75,300,1010,1.9,290,1010],gf:barraBusca}),
pl(w(0,'No')-.08,'R',{ce:'c_firm',he:'h_dele',z:[2.35,274,960,2.45,274,955],gf:barraBusca}),
pl(w(0,'existem')-.1,'R',{ce:'c_ler',he:'h_ops',z:[1.25,540,1000,1.02,540,960],gf:fbusca}),
pl(w(0,'Foi')-.08,'R',{ce:'c_sobr',he:'h_dele',z:CUc(2.3),tras:1,gb:t=>g('translate(0 -40)',fbusca(t),.6)}),
pl(A[1]-.12,'R',{ce:'c_dela',he:'h_cam',z:CUh(1.7,1.85),tras:1,gb:t=>g('',fbusca(t),.95)}),
pl(w(1,'Ou')-.08,'R',{ce:'c_dela',he:'h_sobr',z:CUh(2.05,2.2),gf:t=>doc(t,w(1,'Ou'),210,300,'Lumen Gentium 8','«…subsiste na Igreja Católica»',50,{wd:860,x:110})}),
pl(w(1,'ou',2)-.08,'R',{ce:'c_dela',he:'h_firm',z:CUh(2.55,2.8)}),
pl(B[1]+.15,'R',{ce:'c_dela',he:'h_dele',z:[1.12,540,1010,1.05,540,980],gf:t=>pop(t,B[1]+.35,540,430,jan(140,260,800,330,'uma pista encontrada',T(540,420,'Investigar a origem?',72,OU)+rr(330,462,420,94,t>CLI-.05&&t<CLI+.15?'#ffb52e':YE,22,OU,7)+T(540,530,'ABRIR ARQUIVO',60,OU),'#ff3f9e','#ff8420'))}),
pl(TV,'S',{ce:'c_dela',he:'h_dele',z:[1.3,540,820,1.03,540,960],anda:1,tel:arq}),
pl(w(2,'Se')-.1,'S',{ce:'c_cam',he:'h_dele',z:[2.0,270,860,2.2,255,850],tel:arq,nome:'c'}),
pl(w(2,'A')-.1,'M',{k:'cesareia'}),
pl(w(2,'Jesus',2)-.12,'G',{c:PC,ce:'c_ler',gb:mateus}),
pl(w(2,'Depois')-.1,'G',{gb:chaves}),
pl(A[3]-.12,'S',{ce:'c_dela',he:'h_dele',z:SCh(2.1,2.3),tel:arq,nome:'h'}),
pl(w(3,'No')-.1,'G',{h:[540,1150,1.22],he:'h_ler',gb:grego}),
pl(w(3,'Muitos')-.05,'G',{h:[540,1150,1.22],he:'h_sobr',gb:grego}),
pl(A[4]-.15,'S',{ce:'c_dela',he:'h_dele',z:[1.75,470,850,1.85,440,850],tel:tl('Petros','petra')}),
pl(w(4,'Mas')-.1,'G',{c:[540,1160,1.25],ce:'c_cam',gb:simao}),
pl(w(4,'Cefas')-.1,'G',{gb:cefas}),
pl(w(4,'Igreja')-.35,'S',{ce:'c_firm',he:'h_dele',z:SCc(2.7),tel:tl('CEFAS','= pedra')}),
pl(w(4,'Catecismo')-.2,'G',{gb:catec}),
pl(w(4,'fé',2)-.25,'G',{gb:rochaChave}),
pl(A[5]-.15,'S',{ce:'c_dela',he:'h_dele',z:[1.28,600,860,1.36,620,860],tel:tl('PEDRO','e depois?')}),
pl(w(5,'Quem')-.1,'S',{ce:'c_dela',he:'h_sobr',z:SCh(2.9,3.15),tel:tl('PEDRO','e depois?')}),
pl(A[6]-.2,'L',{Q:TL6,c:[250,700,.6],h:[600,715,.585],ce:'c_ela',he:'h_dele'}),
pl(w(6,'A')-.1,'M',{k:'corinto',c:[300,1160,1.25],ce:'c_cam'}),
pl(w(6,'E')-.1,'M',{k:'corinto'}),
pl(w(6,'por')-.1,'G',{gb:sucessao}),
pl(A[7]-.12,'M',{k:'inacio',h:[770,1170,1.22],he:'h_cam'}),
pl(w(7,'No')-.1,'G',{gb:carta}),
pl(w(7,'Não')-.1,'S',{ce:'c_dela',he:'h_cam',z:SCh(2.8,3),tel:tl('católica','não é um grupo',CY)}),
pl(w(7,'Queria')-.1,'G',{h:[540,1150,1.22],he:'h_cam',gb:universal}),
pl(A[8]-.12,'M',{k:'liao',c:[300,1160,1.25],ce:'c_cam'}),
pl(w(8,'Ele')-.15,'G',{gb:corrente,gf:contagem}),
pl(w(8,'E',4)-.1,'M',{k:'roma',c:[300,1160,1.25],ce:'c_cam'}),
pl(w(8,'de',2)-.25,'M',{k:'roma',gf:ireneu}),
pl(A[9]-.12,'S',{ce:'c_dela',he:'h_sobr',z:SCh(3,3.3),tel:tl('entre','eles: 2',CY)}),
pl(q9-.1,'L',{Q:TL9,c:[330,715,.6],h:[760,700,.6],ce:'c_dela',he:'h_cam'}),
pl(w(9,'já')-.4,'L',{Q:TL9,h:[540,1190,1.22],he:'h_cam',gf:comun}),
pl(w(9,'Foi')-.1,'G',{gb:estante}),
pl(A[10]-.2,'G',{h:[540,1170,1.22],he:'h_cam',gb:credo,esc:.25,frio:1}),
pl(w(10,'Essa',2)-.1,'S',{ce:'c_trc',he:'h_trc',z:SCh(2.5,2.9),esc:.62,frio:1,tel:tl('SANTA','','#fff')}),
pl(w(10,'Teve')-.1,'S',{ce:'c_trc',he:'h_firm',z:[1.5,680,840,1.55,690,840],esc:.68,frio:1,tel:tl('SANTA','?','#fff')}),
pl(w(10,'Teve',2)-.1,'S',{ce:'c_trc',he:'h_firm',z:[2.2,820,820,2.25,820,820],esc:.68,frio:1,tel:tl('SANTA','?','#fff')}),
pl(w(10,'Teve',3)-.1,'S',{ce:'c_trc',he:'h_firm',z:[3.0,838,800,3.2,838,797],esc:.68,frio:1}),
pl(w(10,'Isso')-.1,'S',{ce:'c_trc',he:'h_firm',z:[3.9,838,770,4.2,838,768],esc:.6,frio:1}),
pl(A[11]-.2,'S',{ce:'c_firm',he:'h_dele',z:SCc(2.9,3.1),esc:.6,frio:1}),
pl(w(11,'A')-.1,'G',{gb:cic827,esc:.2,frio:1}),
pl(w(11,'Ela')-.1,'S',{ce:'c_cam',he:'h_dele',z:[1.1,540,900,1.22,510,890],esc:.5,frio:1,tel:tl('SANTA','por Cristo')}),
pl(w(11,'Um')-.1,'G',{gb:doze,esc:.2}),
pl(w(11,'O')-.1,'G',{pint:1,gb:negacao}),
pl(w(11,'Jesus',2)-.1,'S',{ce:'c_firm',he:'h_dele',z:SCc(3.3,3.5),esc:.45,frio:1}),
pl(w(11,'Prometeu')-.1,'G',{gb:portas}),
pl(A[12]-.3,'S',{senta:1,c:[330,1010,.8],h:[765,1030,.78],ce:'c_dela',he:'h_dele',z:[1.02,540,1010,1.1,540,1040],esc:.15,tel:tl('OUTROS','cristãos',CY)}),
pl(w(12,'E',2)-.1,'S',{senta:1,c:[330,1010,.8],h:[765,1030,.78],ce:'c_dela',he:'h_sobr',z:[2.1,765,1110,2.25,765,1105],esc:.15}),
pl(A[13]-.12,'S',{senta:1,c:[330,1010,.8],h:[765,1030,.78],ce:'c_dela',he:'h_dele',z:[1.6,430,1100,1.65,430,1100],esc:.15}),
pl(w(13,'O')-.1,'G',{gb:lg8}),
pl(w(13,'Nos')-.1,'G',{gb:ramos}),
pl(w(13,'não',2)-.1,'S',{senta:1,c:[330,1010,.8],h:[765,1030,.78],ce:'c_cam',he:'h_dele',z:[2.1,330,1095,2.2,330,1090],esc:.15}),
pl(A[14]-.15,'S',{senta:1,c:[330,1010,.8],h:[765,1030,.78],ce:'c_dela',he:'h_cam',z:[2.0,765,1110,2.15,765,1105],esc:.15}),
pl(w(14,'Ensina',2)-.1,'G',{h:[540,1190,1.2],he:'h_cam',gb:plenitude}),
pl(w(14,'Catecismo')-.35,'G',{gb:cic847}),
pl(w(14,'também')-.1,'S',{senta:1,c:[330,1010,.8],h:[765,1030,.78],ce:'c_dela',he:'h_cam',z:[2.3,765,1100,2.4,765,1095],esc:.15}),
pl(A[15]-.55,'S',{ce:'c_cam',he:'h_dele',z:[1.7,250,850,2.35,238,815],esc:.55}),
pl(w(15,'Mas')-.1,'S',{ce:'c_sobr',he:'h_dele',z:[2.9,238,795,3.5,238,785],esc:.55}),
pl(VOL,'R',{ce:'c_dela',he:'h_cam',z:CUh(1.6,1.75),esc:.5,noite:1}),
pl(w(16,'O')-.1,'G',{gb:lg14,esc:.35,frio:1}),
pl(w(16,'Está')-.1,'R',{ce:'c_trc',he:'h_trc',z:CUh(2.5,2.75),esc:.5,noite:1}),
pl(A[17]-.2,'R',{ce:'c_cam',he:'h_dele',z:[1.55,340,1050,1.7,310,1050],esc:.5,noite:1}),
pl(w(17,'É',2)-.12,'R',{ce:'c_firm',he:'h_dele',z:CUc(2.4,2.5),esc:.5,noite:1}),
pl(A[18]-.25,'R',{ce:'c_dela',he:'h_cam',z:CUh(1.9,2.15),esc:.5,noite:1}),
pl(w(18,'olhando')-.55,'R',{ce:'c_cam',he:'h_trc',z:[2.6,804,1080,3.0,804,1072],esc:.5,noite:1}),
pl(B[18]+.35,'R',{ce:'c_cam',he:'h_cam',z:[1.12,540,1020,1.18,540,1030],esc:.5,noite:1})];
P.forEach((p,i)=>{p.f=(P[i+1]||{t:D}).t;if(p.f<=p.t)throw Error('ordem '+i+' '+p.t+' '+p.f)});
const plano=t=>{let k=P.length-1;while(k&&t<P[k].t)k--;return P[k]};
// ---------- atores
const POOL={R:{c:['solto','conversa','solto','explica'],h:['solto','explica','solto','cintura']},S:{c:['ce_solto','ce_abre','ce_solto','ce_aponta'],h:['cd_solto','cd_abre','cd_solto','cd_cintura']}},SER=(t)=>t>A[10]&&t<A[12]-.3||t>A[15]-.5;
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
const CAP=[[A[2]-.1,'santidade.com › a primeira pista'],[A[5]-.1,'santidade.com › o rastro'],[A[10]+.1,'santidade.com › santa?'],[A[12]-.1,'santidade.com › os outros cristãos'],[A[16]-.3,'santidade.com › e eu?']];
const cx=0,CORES=[['#ff3f9e','#ff6fb8'],['#2346d8','#4a7aff'],['#ff8420','#ffb52e'],['#7a35d0','#a05aff']],TAG='Transmitindo do céu para a sua tela.';
function vinheta(t,t0,fim){const d=t-t0,c=CORES[(Math.floor(d/.55)+(fim?3:0))%4];$('vr').style.background=`repeating-conic-gradient(${c[0]} 0 10deg,${c[1]} 10deg 20deg)`;$('vr').style.transform=`rotate(${d*24}deg)`;
 let h='';for(let i=0;i<16;i++){const a=R(i)*6.28,v=(d*(.35+R(i+40)*.4)+R(i+9))%1,r=200+v*1200,x=540+Math.cos(a)*r,y=800+Math.sin(a)*r,s=30+v*70,k=i%4,co=['#ffd02e','#35c8e8','#ff3f9e','#fff'][(i*3)%4];h+=`<div class="abs" style="left:${x-s/2}px;top:${y-s/2}px;width:${s}px;height:${s}px;transform:rotate(${d*160+i*50}deg);${k==0?`background:${co};border-radius:50%`:k==1?`background:${co};border-radius:18%`:k==2?`border:${s*.2}px solid ${co};border-radius:50%`:`background:${co};clip-path:polygon(50% 0,63% 35%,100% 38%,71% 61%,80% 98%,50% 77%,20% 98%,29% 61%,0 38%,37% 35%)`}"></div>`}$('vb').innerHTML=h;
 const a=fim?1:back((d-.15)/.45),q=fim?.62:1,b=d>.5?Math.sin(d*5.7*2)*.012:0,ve_=$('vtv');ve_.style.transform=fim?`translateY(${-250}px) scale(${.6+b})`:`translateY(${(1-a)*-1300}px) scale(${1+b},${1-b-.12*Math.sin(cl((d-.45)/.3)*Math.PI)}) rotate(${Math.sin(d*3)*2}deg)`;
 const g=fim?1:back((d-.95)/.4);$('vha').style.transform=fim?`translateY(${-175+Math.sin(d*3)*8}px) scale(.6)`:`translateY(${(1-g)*-900+Math.sin(d*3)*10}px) rotate(${(1-g)*60}deg)`;
 const n=fim?back(d/.3):out((d-1.35)/.22),N=$('vno');N.style.opacity=fim?1:cl((d-1.35)/.06);N.style.transform=fim?`translateY(-190px) scale(${n})`:`scale(${mix(2.8,1,n)*(1+.06*Math.sin(cl((d-1.57)/.25)*Math.PI))}) rotate(${mix(-14,-2,n)}deg)`;
 const X=$('vtx'),sp=X.firstChild,tx=fim?'Até a próxima conexão!':TAG,m=Math.floor(cl((d-(fim?.25:1.8))/(fim?.6:.8))*tx.length);X.style.top=fim?'1150px':'1375px';sp.style.opacity=m?1:0;sp.style.whiteSpace='pre';sp.textContent=tx.slice(0,m)+(m<tx.length?'_':'')}

// cortes com efeito: tipo de transicao na entrada do plano
const GL=[w(2,'A')-.1,A[6]-.2,w(9,'Foi')-.1];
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
