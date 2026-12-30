// capa do perfil (3000x1000) e foto de perfil (1080x1080): a turma inteira atras do Apollo, que fugiu com a sacola
const corre=(x,ey,f)=>[0,1].map(k=>{const a=f+k*PI;return[x+110*cos(a),G-12-120*Math.max(0,-sin(a)),.7*Math.max(0,-sin(a))]});
function capaPerfil(){cv.width=3000;cv.height=1000;T=3.3;ENV.fill(.7);cabecas();X.setTransform(1,0,0,1,0,0);X.scale(.9,.9);X.translate(1150,-335);
 ceuN(-90,560,120);const m=300;for(const k of[-1,0,1,2])X.drawImage(fileiraN(),0,0,1800,760,-m-1100+k*1800,430,1801,760);muro(0);chaoN(0);for(const x of[-700,440,1290])poste(x);
 const pq=(x,y,s,n)=>poeira(x,y,s,.45,n||5,'#d8c8f0');
 // cachorros
 for(const[i,x,m,f]of[[2,-1000,'lingua',1],[1,-770,'dente',3]]){sombra(x,1312,100);dog(i,{x,y:1310,s:.62,pose:'corre',fase:f,r:-.05,rabo:1.4,e:{m,ab:1.3,px:.6,bd:8}})}pq(-1120,1306,.8);
 // ladrao na moto
 sombra(-420,1312,250);motoqueiro({x:-420,y:1300,s:.86,fl:1,r:-.16,gira:1,cab:{r:.1},e:{olho:1,ab:1.4,px:.7,py:.1,bravo:1},md:{p:[330,-330],m:'aberta',d:1}});
 // vizinho a cavalo
 sombra(140,1312,240);cavalo({x:100,y:1306,s:.74,pose:'galopa',fase:.5,vento:.8,e:{m:'grito',mo:.7,ab:1.2,px:.7,veia:1},j:{e:{m:'dente',ab:1.3,px:.6,br:[14,.2]},mdp:[230,-250]},lanca:.55});
 // elas e o Renato
 const p=(q,x,f,o)=>{sombra(x,1312,110);return gente({q,s:.72,x,y:985,esq:.24,pes:corre(x,985,f),...o})};
 p('moca',650,1.2,{e:{m:'o',mo:.7,ab:1.8,br:[30,.2],px:.6},cab:{r:.06},me:{p:[-230,-150]},md:{p:[230,-330],m:'aberta'}});
 const[RM]=p('ren',1080,3.9,{e:{m:'grito',mo:.55,ab:1.8,pr:.6,br:[32,.3],px:.6,suor:1,chr:-.2},cab:{r:.02},me:{p:[-200,-250]},md:{p:[240,-260],m:'aberta'}});balao(RM[0],RM[1],945,452,.62,{m:'o',ab:1.4,px:.6,suor:1,r:-.35});
 p('ela',1480,.6,{e:{m:'grito',mo:.6,ab:1.75,pr:.6,br:[10,.42],px:.7},cab:{r:.05},me:{p:[-210,-130]},md:{p:[300,-280],m:'aberta'}});
 // Apollo com a sacola
 sombra(1880,1312,110);pq(1710,1306,.6,4);dog(0,{letra:'A',x:1860,y:1250,s:.78,pose:'corre',fase:.4,r:-.12,rabo:1.8,hr:.1,hs:1.25,e:{m:'ri',ab:1.25,pe:-.7,pd:-.7,bd:14,or:-.5}});sacola(2005,1110,.95,-.45);moscas(2030,1180,70,3,.9);
 pombo(1945,985,.62,{fl:-1,susto:1,maos:1})}
function fotoPerfil(){cv.width=1080;cv.height=1080;T=3.3;cabecas();X.setTransform(1,0,0,1,0,0);X.fillStyle='#ffd23a';X.fillRect(0,0,1080,1080);X.fillStyle='#ffb82a';for(let i=0;i<14;i++){const a=i*PI/7,b=a+PI/14;X.beginPath();X.moveTo(540,560);X.lineTo(540+1200*cos(a),560+1200*sin(a));X.lineTo(540+1200*cos(b),560+1200*sin(b));X.fill()}
 at(540,560,3.15,()=>{vol('M-86,60C-120,120 -130,200 -130,260H130C130,200 120,120 86,60Z',CA[0],[['M30,60H140V260H60Z',CA[1],.35]],6);rr(-84,76,168,28,14,'#e83a4a',OU,5);el(0,112,19,19,'#ffd23a',OU,4);mt('A',0,120,24,'#8a3a10');cabCao({m:'dente',ab:1.35,R:1.12,pe:.75,pd:-.75,pr:.75,bd:14,bs:-.8,or:-.2})});
 pombo(560,214,1.05,{});sacola(884,700,1.5,.18);moscas(890,830,110,3,1.6)}
