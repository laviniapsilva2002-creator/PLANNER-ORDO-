// turma do episodio 13: o padre, os dois ladroes e a igrejinha vista por dentro, com o forro la em cima
Object.assign(COR,{pad:{pele:COR.ren.pele,r:['#3a3448','#16121e','#7a7098'],c:['#3a3448','#16121e','#7a7098'],ch:'#6a3a1c',iris:['#2a4a2c','#6a9a5a'],sob:'#8a8090',cal:1},
 lad1:{pele:COR.mar.pele,r:['#fff','#a8b0c8','#fff'],c:['#3a4a6a','#1c2640','#8a9ac0'],ch:'#2a2440',iris:['#3a2412','#8a5a2c'],sob:'#2a1c1c',cal:1},
 lad2:{pele:COR.por.pele,r:['#fff','#a8b0c8','#fff'],c:['#6a4a3a','#3a241c','#b08a70'],ch:'#e8284a',iris:['#1c100a','#6a3a1c'],sob:'#1c1418',cal:1}});
const gorro=(c,l,pom)=>{vol('M-122,-46C-140,-150 -70,-216 4,-216C80,-216 148,-150 130,-46C80,-78 -70,-78 -122,-46Z',c,[['M-88,-96C-72,-150 -34,-178 6,-182',l,.9,11]],7);rr(-130,-84,266,46,18,l,OU,7);if(pom)el(4,-222,34,34,pom,OU,7)};
function cabecas13(){
 cabCanvas('pad',P=>{for(const s of[-1,1])for(const[x,y,r]of[[104,-44,32],[116,-8,32],[106,28,26]])el(4+s*x,y,r,r,'#b0a8b8',OU,6);cara(P);luz(36,-126,44,'rgba(255,255,255,.75)');L('M-4,-146q-20,-44 6,-60M10,-146q14,-34 34,-44',OU,6)});
 cabCanvas('lad1',P=>{cara(P);gorro('#2a2440','#4a4468','#e8284a')});cabCanvas('lad2',P=>{cara(P);gorro('#2a6a5a','#4a9a88')});
 maos([['pad','ren'],['lad1','mar'],['lad2','por']])}
EXT.pad=e=>{L('M-52,56Q-24,40 4,54Q32,40 60,56','#b0a8b8',14);for(const s of[-1,1])el(4+s*52,-4,46,42,null,'#c89a2a',8);L('M-6,-4H14','#c89a2a',8)};
const masc=()=>{X.globalCompositeOperation='multiply';for(const s of[-1,1])el(4+s*52,-4,62,50,'#cfcadf');X.globalCompositeOperation='source-over';for(const s of[-1,1])el(4+s*52,-4,60,50,null,OU,9);L('M-110,-12L-60,-6M118,-12L68,-6',OU,14)};
EXT.lad1=e=>{masc();if(e.bico)bico(e)};EXT.lad2=e=>{masc();L('M-20,64Q4,52 28,64','#1c1418',10);if(e.bico)bico(e)};
const bico=e=>{const o=(e.bico||0)*70;vol(`M-54,${74-o*.4}Q4,${30-o} 62,${74-o*.4}Q4,${96-o*.3} -54,${74-o*.4}Z`,'#ff9a2a',[],8);vol(`M-46,${88+o*.2}Q4,${100+o} 54,${88+o*.2}Q4,${110+o*1.5} -46,${88+o*.2}Z`,'#e8701a',[],8);if(o>20)el(4,84,34,o*.32,'#c0304a',OU,6)};
const listra=()=>vestTopo(()=>{for(let y=-350;y<90;y+=82)L(`M-230,${y}H240`,'#2a2440',38)});VEST.lad1=listra;VEST.lad2=listra;
VEST.pad=()=>{rr(-40,-416,84,36,8,'#fff',OU,6);for(let y=-340;y<60;y+=56)el(2,y,9,9,'#c0b8d0',OU,4);for(const s of[-1,1])vol(`M${s*70-22},-396H${s*70+24}L${s*84+26},40H${s*84-26}Z`,'#fff',[],6)};
// anjo improvisado: asas de espanador e aureola de tampa
const asas=(x,y,s,b)=>{for(const k of[-1,1])at(x,y,s,()=>{X.scale(k,1);X.rotate(b);for(let i=0;i<6;i++){const a=-.9+i*.34;vol(`M40,-10Q${150*cos(a)},${150*sin(a)-60} ${270*cos(a)},${250*sin(a)}Q${140*cos(a)+30},${150*sin(a)+40} 40,10Z`,i%2?'#fff':'#dce8ff',[],6)}L('M20,0H90','#c88a4a',18)})};
const aur=(x,y,s,r=0)=>at(x,y,s,()=>{L('M0,10V70',OU,6);el(0,0,96,26,null,OU,26);el(0,0,96,26,null,'#ffe24a',14)},r);
const fralda=(x,y,s)=>at(x,y,s,()=>{vol('M-170,-60Q0,-90 176,-60L150,60Q60,110 0,110Q-60,110 -146,60Z','#fff',[],8);for(const k of[-1,1])rr(k*120-24,-40,48,24,6,'#8ad0ff',OU,5)});
const venti=(x,y,s,t)=>at(x,y,s,()=>{L('M0,0V110',OU,18);rr(-60,100,120,26,10,'#8a98b0',OU,7);el(0,0,90,90,'#e8f4ff',OU,9);for(let i=0;i<4;i++)at(0,0,1,()=>el(0,-42,20,36,'#5ab0f0',OU,5),t+i*PI/2);el(0,0,16,16,'#fff',OU,5)});
const garrafa=(x,y,s,r=0)=>at(x,y,s,()=>{rr(-44,-90,88,180,20,'#e8284a',OU,8);rr(-34,-130,68,44,10,'#fff',OU,7);L('M44,-50q46,40 0,90',OU,14);mt('CAFÉ',0,14,30,'#fff')},r);
const YV=330; // altura da viga
const ninho=(x,y,s)=>at(x,y,s,()=>{for(let i=0;i<26;i++)L(`M${-210+i*16},${-10+30*rnd(i)}l${60-120*rnd(i+4)},${60*rnd(i+8)-10}`,i%2?'#a8743a':'#6a4420',12);L('M-220,-10Q0,120 220,-10',OU,10)});
function igreja(t,o={}){X.fillStyle='#fff0cc';X.fillRect(-1500,-1500,4500,2900);for(const x of[-380,250,880,1510]){vol(`M${x-90},900V480Q${x},330 ${x+90},480V900Z`,'#8ad0f0',[],10);L(`M${x},400V900M${x-90},640H${x+90}`,OU,9);for(const[a,b,c]of[[-45,560,'#ff9a5a'],[45,560,'#ffe24a'],[-45,770,'#8ae0a0'],[45,770,'#ff9ac0']])rr(x+a-32,b-60,64,130,10,c,OU,5)}
 for(let k=0;k<9;k++){X.fillStyle=k%2?'#8a5a34':'#7a4c2a';X.fillRect(-1500,-1500+k*110,4500,110)}L('M-1500,-512H3000',OU,12);for(const x of[-300,1380])rr(x-40,-512,80,830,8,'#a8703a',OU,9);
 X.fillStyle='#d8a868';X.fillRect(-1500,1240,4500,2000);L('M-1500,1240H3000',OU,10);F('M380,1240H700L1000,3000H80Z','#c0203a');L('M380,1240L80,3000M700,1240L1000,3000',OU,8);for(const x of[-140,1220])for(let k=0;k<3;k++)at(x+(x<0?-1:1)*k*60,1180+k*170,1+k*.16,()=>{rr(-230,-90,460,60,10,'#8a5a34',OU,8);rr(-230,-10,460,50,10,'#a8703a',OU,8);for(const s of[-200,180])rr(s,40,30,70,4,'#6a4420',OU,6)});
 if(o.porta)at(100,1240,1,()=>{rr(-220,-760,440,760,8,'#fff8d0',OU,12);luz(0,-380,420,'rgba(255,244,170,.7)');vol('M-220,-760L-420,-700V60L-220,0Z','#3a7ab0',[],10)})}
const viga=(x0=-1500,x1=3000)=>{rr(x0,YV,x1-x0,70,8,'#a8703a',OU,10);L(`M${x0+40},${YV+24}H${x1-40}`,'#d8a868',8)};
