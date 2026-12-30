// EPISODIO 12: O UMBIGO. O audio original corre inteiro ate 12,23 s; depois o final e mudo.
const V=430,PASS=9.2; // passada
const dona=(q,x,t,o={})=>S(()=>{X.translate(x,0);X.scale(1.13,1);const f=t*PASS+(q=='jo'?.5:0),an=o.anda!==0;Ator(q,{x:0,y:1010-(an?16*abs(sin(f)):0),pisca:q=='jo'?2:4,pes:an?andar(0,f,74,54):undefined,esq:an?.06*sin(f):0,...o,cab:{r:(an?-.05*sin(f):0)+(o.cabr||0)}})});
const LU=310,JO=780,resp=t=>quem(t)=='b';
const duas=(t,a,b,o={})=>{const r=resp(t),f=t*PASS,mm=r?{me:{p:[-210,-440],m:'aberta'},md:{p:[210,-440],m:'aberta'}}:{me:{p:[-150-40*sin(f),-90],m:'solta'},md:{p:[150-40*sin(f),-90],m:'solta'}};
 dona('lu',LU,t,{fala:quem(t)=='m'||r,...mm,...o,e:{ab:1.3,...a}});dona('jo',JO,t,{fala:r,...mm,...o,e:{ab:1.3,...b}})};
function c1(t){QC(t,[[0,545,800,1,1],[.9,545,790,1.12],[1.55,545,760,1.25,1,.03],[2.5,545,750,1.38]]);calcadao(t,t*V);const r=t>1.5;duas(t,{m:'fala',mf:r?'grito':'fala',px:.5,lid:r?0:.2,br:[12,0]},{m:'sorri',mf:'grito',oculos:r?1:0,px:-.5,br:[12,0]});
 if(r){for(const[x,k]of[[LU,0],[JO,1]]){const u=cl((t-1.6)/.8);for(let i=0;i<3;i++)mosca1(x+60*sin(t*7+i*2),760-420*u-i*50,40);at(x,1080,1,()=>{vol('M-80,-20H80L64,80H-64Z',k?'#ffd23a':'#e8284a',[],8);vol('M-80,-20Q0,-60 80,-20Q0,16 -80,-20Z','#2a1c2c',[],7);mt('VAZIA',0,50,30,k?OU:'#fff')},.05*sin(t*20))}}
 pombo(545,1330,1.15,{});if(r)at(620,1240,1,()=>{el(0,0,30,30,'#ffd23a',OU,6);mt('5¢',0,10,24,OU)})}
function c2(t){const r=t>4.1;QC(t,[[2.5,545,820,1,1],[4.05,545,820,1.08],[4.1,545,900,1.1,1,r?-.03:0],[5.1,545,900,1.25]]);calcadao(t,2.5*V);const j=r?10*sin(t*60):0;
 at(545+j,1290,1,()=>{rr(-430,-40,860,90,20,r?'#e8284a':'#8a98b0',OU,10);rr(-120,-250,240,200,20,'#fff',OU,9);if(r){tx('SOCORRO',0,-140,46,'#e8284a');mt('uma de cada vez',0,-100,24,OU)}else{tx('PESE-SE',0,-140,48,OU);mt('é de graça',0,-100,26,'#e8284a')}for(const s of[-1,1])if(r)L(`M${s*380},50l20,30l-40,20l40,24l-40,22`,OU,11)});
 S(()=>{X.translate(j*.5,r?-40+16*abs(sin(t*9)):-46);duas(t,{mf:r?'grito':'fala',px:.5,br:[12,0]},{m:'sorri',mf:'grito',oculos:r?1:0,px:-.5,py:.3,br:[14,0]},{anda:0,cabr:r?.06*sin(t*14):0,pisca:null})});if(r)for(let i=0;i<9;i++){const u=(t*1.6+i*.11)%1;at(545+(i-4)*130*u*1.3,1300-420*sin(u*PI),1,()=>rr(-8,-8,16,16,3,'#c0c8d8',OU,4),t*9+i)}
 pombo(120,1420,1.1,{susto:r})}
const div=(x,y,s,t,r)=>at(x,y,s,()=>{for(const k of[-230,230])rr(k-16,60,32,60,8,'#6a3a1c',OU,7);rr(-280,-40,560,110,40,'#4a9a6a',OU,9);rr(-290,-150,150,190,44,'#5ab07a',OU,9)});
function c3(t){const r=t>7.7;QC(t,[[5.1,545,800,1,1],[6.0,545,800,1.05],[6.05,550,900,1.3,1],[7.65,540,890,1.45],[7.72,545,770,1.2,1,.03],[8.95,545,760,1.4]]);calcadao(t,t*V);
 // o psicologo desistiu: quem ta no diva e ele
 if(!r){const x=1300-(t-5.1)*330;div(x,1090,1,t);Ator('psi',{x:x-10,y:1070,s:.62,semperna:1,esq:-.5,e:{m:'grito',mo:.6,ab:1.7,lag:1,px:-.6,br:[8,-.6]},me:{p:[-150,-430],m:'aberta'},md:{p:[150,-430],m:'aberta'}});placa(x,1190,.9,'PSICÓLOGO DELAS',{c:'#fff'})}
 duas(t,{mf:r?'grito':'fala',m:'fala',ab:r?1.9:1.3,pr:r?.4:1,px:r?0:.5,br:[r?26:12,r?.3:0]},{m:'sorri',mf:'grito',ab:r?2:1.3,pr:r?.35:1,px:r?0:-.6,br:[r?26:12,0]},r?{cabr:.12*sin(t*24)}:{});
 if(r)for(const[x,k]of[[LU,0],[JO,1]])for(let i=0;i<5;i++){const a=t*5+i*1.257+k;at(x+230*cos(a),470+60*sin(a),1,()=>i%2?pombo(0,30,.4,{}):estrela(0,0,30))}
 pombo(545,1340,1.1,{fl:-1,susto:r})}
function c4(t){const z=t>9.84;QC(t,[[8.95,545,800,1,1],[9.8,545,790,1.12],[9.86,LU,945,2.1,1],[10.5,LU,945,2.5],[10.54,JO,945,2.1,1],[11.1,JO,945,2.6],[11.14,545,820,1,1],[12.3,545,820,1.12]]);calcadao(t,8.95*V);const p=z&&t>11.1;
 if(z){X.fillStyle='rgba(255,214,90,.35)';X.fillRect(-900,-900,3000,3000);luz(545,850,900,'rgba(255,255,220,.8)')}
 duas(t,{m:'sorri',px:z?0:.5,lid:z?.4:.1,br:[16,0]},{m:'sorri',oculos:z?1:0,px:0,br:[14,0]},{anda:0,me:{p:z?[-150,-150]:[-150,-90],m:z?'punho':'solta'},md:{p:z?[150,-150]:[190,-420],m:z?'punho':'aponta'}});
 if(z){umbigo('lu',LU,1010,.8,1,t);umbigo('jo',JO,1010,.8,1,-t)}pombo(545,1400,1.15,{susto:z});if(p)for(let i=0;i<14;i++)at(rnd(i)*1080,(rnd(i+9)*900+t*260)%1200,1,()=>el(0,0,9+6*rnd(i),9+6*rnd(i),'#fff4b0',OU,4))}
// final mudo: o umbigo e pra dentro MESMO
const nota=(x,y,s,r)=>at(x,y,s,()=>{rr(-80,-42,160,84,8,'#e8a03a',OU,7);el(0,0,28,28,'#ffe0a0',OU,4);tx('50',0,14,38,OU);mt('50',-60,-16,20,OU);mt('50',60,34,20,OU)},r);
function c5(t){QC(t,[[12.23,545,840,1.05,1],[13.2,LU+60,950,1.9,1],[14.9,LU+60,950,2.2],[14.95,545,860,1.1,1],[17.3,545,850,1.2],[17.35,LU,690,2.0,1],[18.2,LU,690,2.3],[18.25,545,820,1,1],[21,545,820,1.1]]);calcadao(t,8.95*V);
 const u=t-12.23,puxa=t>14.95&&t<17.3,rica=t>18.2,item=puxa?Math.min(3,(t-14.95)/.58|0):-1;
 const eL=rica?{m:'ri',mo:.5,ab:1.4,px:.4,br:[18,0]}:t<14.95?{m:'reta',ab:1.5,px:.3,py:.8,br:[18,-.2]}:puxa?{m:'dente',mw:50,ab:1.7,px:.2,py:.7,br:[24,-.2]}:{m:'grito',mo:.7,ab:2.1,pr:.4,px:0,br:[30,0]};
 const eJ=rica?{m:'ri',mo:.5,oculos:1,br:[16,0]}:t<14.95?{m:'reta',ab:1.5,px:-.9,py:.6,br:[16,0]}:{m:'grito',mo:.4+.3*sin(t*9),ab:1.9,pr:.5,px:-.9,py:.3,br:[26,-.2]};
 dona('lu',LU,t,{anda:0,pisca:null,e:eL,cabr:rica?.1*sin(t*11):0,me:{p:rica?[-210,-450+30*sin(t*11)]:[-150,-150],m:'punho'},md:{p:rica?[210,-450-30*sin(t*11)]:puxa?[60+170*((t-14.95)/.58%1),-90-230*((t-14.95)/.58%1)]:t>17.3?[230,-420]:[150,-150],m:'punho',d:1}});
 dona('jo',JO,t,{anda:0,pisca:null,e:eJ,cabr:rica?-.1*sin(t*11):0,me:{p:rica?[-210,-450-30*sin(t*11)]:[-90,-60],m:rica?'punho':'aberta'},md:{p:rica?[210,-450+30*sin(t*11)]:[130,-60],m:rica?'punho':'aberta'}});
 if(!rica)umbigo('lu',LU,1010,.8,0,t);
 if(t<14.95){const k=cl((t-13.2)/.5),d=t>13.9?60:0;S(()=>{X.beginPath();X.rect(LU+6,-900,2000,3000);X.clip();pombo(LU+190-d*1.6*cl((t-13.9)*4)-k*20,1040,.95,{fl:-1})});if(t>14.0)for(let i=0;i<3;i++){const w=(t-14)*1.2-i*.25;if(w>0&&w<1)mt('PRU',LU+90+w*150,900-w*130,30+22*w,'#fff')}}
 if(puxa){const v=(t-14.95)/.58%1,px=LU+(60+170*v)*.82,py=1010-(90+230*v)*.72;[()=>chave(px,py-10,.9,t*3),()=>at(px,py,.8,()=>{rr(-60,-110,120,220,20,'#2a2440',OU,8);rr(-48,-96,96,180,8,'#8ae0ff')},.3),()=>at(px,py,1,()=>{vol('M-90,20Q-90,-50 0,-60Q100,-50 100,20Z','#ff5a8a',[],7);rr(-100,14,220,26,12,'#fff',OU,6)},.2),()=>nota(px,py,1,.2)][item]()}
 const chao=Math.min(3,(t-14.95)/.58|0);if(t>14.95&&!rica){if(chao>0)chave(150,1330,.9,1.4);if(chao>1)at(330,1370,.7,()=>rr(-60,-110,120,220,20,'#2a2440',OU,8),1.5);if(chao>2)at(520,1370,1,()=>{vol('M-90,20Q-90,-50 0,-60Q100,-50 100,20Z','#ff5a8a',[],7);rr(-100,14,220,26,12,'#fff',OU,6)})}
 if(t>17.3&&!rica)nota(LU+230*.82,1010-460*.72,1.1,.1*sin(t*20));
 if(rica){for(let i=0;i<22;i++){const w=((t-18.2)*.5+rnd(i))%1;nota(rnd(i+30)*1080,-100+1500*w,.7,t*3+i)}placa(545,300,1.5,'NÃO TAMO MAIS LISA',{c:'#ffe24a',r:-.03})}
 if(t>14.95)pombo(545,1430,1.15,{susto:!rica})}
const CENAS=[[0,c1],[2.52,c2],[5.1,c3],[8.95,c4],[12.23,c5]];
filme(CENAS,()=>{T=10.5;S(()=>{cam(545,840,1);calcadao(T,900);luz(545,850,900,'rgba(255,255,220,.8)');dona('lu',LU,T,{anda:0,pisca:null,e:{m:'grito',mo:.5,ab:1.5,px:.4,br:[20,0]},me:{p:[-150,-150],m:'punho'},md:{p:[150,-150],m:'punho'}});dona('jo',JO,T,{anda:0,pisca:null,e:{m:'ri',mo:.4,oculos:1,br:[14,0]},me:{p:[-150,-150],m:'punho'},md:{p:[150,-150],m:'punho'}});umbigo('lu',LU,1010,.8,1,1);umbigo('jo',JO,1010,.8,1,2);pombo(545,1430,1.3,{susto:1})});tx('O QUE IMPORTA',540,205,104,'#fff',{s:'#160a24',sw:32});tx('É O UMBIGO',540,345,128,'#ffd23a',{s:'#160a24',sw:36})},cabecas12);
