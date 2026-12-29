// Memes do SANTIDADE.COM (1080x1920): cena comum + frase no alto. node edicao/memes.cjs [escala] [nomes]
const im=(h,x,y,w,ht,ex='')=>`<image href="${h}" x="${x}" y="${y}" width="${w}" height="${ht}" ${ex}/>`;
const gr=(id,a,b,v=1)=>`<linearGradient id="${id}" x2="${v?0:1}" y2="${v?1:0}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
const DEF=`<defs>${gr('arm','#fbf3e8','#d9c8b8')}${gr('bnc','#4a4458','#1f1a2c')}${gr('mad','#d89a5c','#a8683a',0)}${gr('par','#f4ece4','#d8c4bc')}${gr('chao','#e8cfc0','#b89484')}${gr('gel','#ffffff','#cfd8ec',0)}${gr('int','#f2fbff','#bfe2f8')}${gr('porta','#e4e9f6','#aab4d0',0)}${gr('par2','#ffd9a0','#f0a070')}${gr('chao2','#c47a50','#8a4a38')}${gr('jns','#5a86c8','#31538e')}${gr('sho','#3a3450','#191424')}
<radialGradient id="flash" cx=".5" cy=".42" r=".75"><stop offset="0" stop-color="#fff" stop-opacity=".2"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#1a0a30" stop-opacity=".5"/></radialGradient>
<radialGradient id="pq" cx=".42" cy=".38" r=".7"><stop offset="0" stop-color="#ffd98a"/><stop offset=".65" stop-color="#f0a848"/><stop offset="1" stop-color="#b8682a"/></radialGradient>
<radialGradient id="frio"><stop offset="0" stop-color="#e8faff" stop-opacity=".95"/><stop offset="1" stop-color="#bfeaff" stop-opacity="0"/></radialGradient>
<filter id="b4" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4"/></filter><filter id="b14" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="14"/></filter><filter id="mov" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="1 7"/></filter>
<filter id="som" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="16" dy="14" stdDeviation="9" flood-color="#1a0530" flood-opacity=".42"/></filter>
<filter id="grao" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="2" seed="3"/><feColorMatrix values="0 0 0 0 .5  0 0 0 0 .45  0 0 0 0 .5  0 0 0 .9 -.36"/></filter>
<pattern id="lis" width="40" height="27" patternUnits="userSpaceOnUse"><rect width="40" height="27" fill="#f4f1ec"/><rect width="40" height="12" fill="#6b9fd0"/></pattern>
<clipPath id="gola"><path d="M-50,40H50V165L66,176L86,196L78,268L46,286L0,312L-46,286L-80,268L-86,196L-66,176L-50,165Z"/></clipPath></defs>`;
const LC='stroke-linecap="round"',membro=(d,w,c,cl_,dx=-.2)=>pa(d,'none',OU,w+11,LC)+pa(d,'none',c,w,LC)+g(`translate(${w*dx} ${-w*.06})`,pa(d,'none',cl_,w*.22,LC+' opacity=".55"'));
const sob=(d,o=.35)=>`<path d="${d}" fill="#2a0a40" opacity="${o}" filter="url(#b14)"/>`;
// maos fechadas (polegar por cima) e pes
const punho=(x,y,r,p,s=1)=>g(`translate(${x} ${y}) rotate(${r}) scale(${s})`,pa('M-40,-34C-46,-52 34,-56 42,-34C52,-8 50,28 34,40C8,50 -30,48 -40,32C-50,12 -48,-14 -40,-34Z',p,OU,7)+pa('M-14,-44C-18,-20 -18,10 -14,42M10,-46C8,-20 8,14 10,44M30,-40C30,-16 30,14 27,38','none',OU,4,LC)+pa('M-44,-18C-20,-34 6,-30 22,-16C28,-6 18,6 4,2C-12,-4 -28,2 -42,8Z',p,OU,6)+pa('M-30,-16C-16,-22 -4,-20 8,-14','none','#fff',5,LC+' opacity=".35"'));
const frase=(L,y=230,z=58)=>L.map((s,i)=>`<text x="540" y="${y+i*z*1.24}" text-anchor="middle" style="font:800 ${z}px Montserrat;paint-order:stroke;letter-spacing:-.5px" fill="#fff" stroke="#120818" stroke-width="13" stroke-linejoin="round">${s}</text>`).join('');
const fim_=()=>rr(0,0,1080,1920,'url(#flash)')+`<rect width="1080" height="1920" filter="url(#grao)" opacity=".16"/>`;
const azul=(x0,y0,x1,y1,w,h,c)=>{let r='';for(let x=x0;x<=x1;x+=w)r+=pa(`M${x},${y0}V${y1}`,'none',c,4);for(let y=y0;y<=y1;y+=h)r+=pa(`M${x0},${y}H${x1}`,'none',c,4);return r};
const M={
// igual ao print: panqueca no ar e pedido educado para Maria
panqueca(){let r=rr(0,0,1080,1920,'url(#par)')+azul(0,-40,1080,1400,250,196,'#c4b0ac')+pa('M0,1400H1080V1920H0Z','url(#chao)')+[...Array(8)].map((_,i)=>pa(`M${-900+i*400},1920L${240+i*90},1400`,'none','#a5877a',5)).join('')+[1470,1580,1740].map(y=>pa(`M0,${y}H1080`,'none','#a5877a',5)).join('');
 // armario e coifa
 r+=sob('M0,60H250V640H0Z',.3)+rr(-20,-20,240,520,'url(#arm)',8,OU,8)+pa('M104,-20V500','none',OU,6)+rr(78,420,12,54,'#8a8094',5,OU,4)+rr(120,420,12,54,'#8a8094',5,OU,4)+pa('M-20,560H170L216,640V690H-20Z','#b9bccb',OU,8)+pa('M-20,640H214','none',OU,5)+[60,96,132].map(x=>ci(x,664,8,'#fff',OU,4)).join('');
 // bancada direita
 r+=pa('M800,1070H1100V1560H860L800,1500Z','url(#arm)',OU,8)+pa('M940,1120V1560','none',OU,6)+pa('M770,1020H1100V1086H800Z','url(#mad)',OU,8)+rr(886,880,96,150,'#a8683a',8,OU,7)+pa('M906,880L890,760M934,880V742M962,880L984,770','none',OU,20,LC)+pa('M906,880L890,760M934,880V742M962,880L984,770','none','#d8b48a',11,LC)+`<ellipse cx="888" cy="744" rx="24" ry="34" fill="#d8b48a" stroke="${OU}" stroke-width="6"/><ellipse cx="988" cy="752" rx="22" ry="32" fill="#c9c6dc" stroke="${OU}" stroke-width="6"/>`+pa('M1000,900C996,850 1070,850 1070,900L1060,1028H1010Z','#35c8e8',OU,7);
 // fogao e bancada esquerda
 r+=pa('M-20,1080H300V1700H-20Z','url(#arm)',OU,8)+rr(30,1190,230,380,'#3a3450',16,OU,8)+rr(56,1270,178,230,'#ffb55a',10,OU,6)+rr(56,1270,178,230,'#2a1a3a',10,'',0,'opacity=".55"')+rr(56,1222,178,18,'#c9c6dc',9,OU,5)+rr(-20,1020,340,84,'url(#bnc)',10,OU,8)+pa('M0,1036H300','none','#8a84a0',5,'opacity=".7"');
 r+=pa('M120,1010C100,980 116,960 128,940C132,962 146,950 152,926C166,956 178,950 182,936C198,966 202,984 184,1010Z','#3a8aff',OU,5)+pa('M138,1010C132,990 146,978 152,962C166,984 172,994 166,1010Z','#bfe8ff')+rr(90,1006,130,20,'#15101f',8,OU,5);
 r+=rr(-30,760,96,250,'#26203a',26,OU,8)+rr(20,850,40,90,'#4a4268',10,OU,6);
 // Carlo
 r+=sob('M430,1690C500,1640 880,1640 960,1690C960,1750 440,1760 430,1690Z',.5);
 let c='';const pele='#dfa27c',cla='#fbd3b0';
 c+=[[-72,-104],[74,84]].map(([a,b],i)=>membro(`M${a},830L${b},1190`,82,pele,cla)+g(`translate(${b+(i?16:-16)} 1262) scale(${i?1:-1} 1)`,pa('M-62,8C-66,40 104,44 108,14C108,-4 60,-2 -56,-4Z','#2346d8',OU,8)+pa('M-46,-66C-58,-10 -52,6 -36,8H84C104,4 100,-20 76,-26C44,-32 34,-46 32,-70Z',pele,OU,8)+pa('M20,4L36,-36L78,-24','none',OU,17)+pa('M20,4L36,-36L78,-24','none','#fff',9)+pa('M58,8V-4M74,7V-4','none',OU,4,LC))).join('');
 c+=pa('M-176,600H176L196,930L18,944L0,800L-14,944L-200,930Z','url(#sho)',OU,9)+pa('M150,640L166,920','none','#ffffff',9,'opacity=".8"')+pa('M0,800V690','none',OU,6);
 c+=im('build/rig/corpo_carlo_pensa.png',-440,60,880,640);
 // cabeca cantando de olho fechado
 c+=g('rotate(-5 0 120)',im('build/rig/cab_c_foto_b.png',-230,-200,460,480)+`<ellipse cx="14" cy="116" rx="40" ry="20" fill="#e2a884" filter="url(#b4)"/>`+pa('M-10,114C-6,102 4,100 12,105C20,99 32,101 36,112C34,130 22,138 12,137C2,137 -8,130 -10,114Z','#c96f64','#6d2c30',4)+pa('M-2,115C6,109 22,108 29,113C26,124 2,126 -2,115Z','#4a1420')+pa('M2,130Q12,134 22,129','none','#f0a098',4,LC));
 r+=g('translate(610 690) scale(.8)',c);
 // braco esquerdo: espatula de microfone
 const P=(x,y)=>[610+x*.8,690+y*.8],man='#c22c38',mcl='#ee6a6a';
 const E1=P(-222,488),E2=P(222,492);
 r+=pa(`M448,950L500,800`,'none',OU,24,LC)+pa(`M448,950L500,800`,'none','#c9c6dc',13,LC)+pa('M478,800L494,742C502,726 540,738 536,756L520,812C514,826 474,816 478,800Z','#ffd02e',OU,7)+pa('M500,798L512,756M514,800L524,764','none',OU,5,LC)
  +membro(`M${E1}L452,968`,72,man,mcl)+membro('M456,956L460,936',62,'#22356e','#5a78c0')+punho(464,900,14,'#e2a884',.82);
 // frigideira, panqueca no ar
 r+=membro(`M${E2}C720,1130 600,1170 520,1176`,74,man,mcl,0)+membro('M530,1176L508,1177',64,'#22356e','#5a78c0',0);
 r+=pa('M480,1178L340,1160','none',OU,40,LC)+pa('M480,1178L340,1160','none','#3a3450',26,LC)+punho(466,1178,-92,'#e2a884',.86)+`<g transform="translate(212 1130) rotate(8)"><ellipse rx="164" ry="54" cy="16" fill="#120c1c" stroke="${OU}" stroke-width="9"/><ellipse rx="164" ry="50" fill="#4a4460" stroke="${OU}" stroke-width="9"/><ellipse rx="138" ry="36" cy="4" fill="#221c30"/><path d="M-120,-8Q-60,-32 20,-34" fill="none" stroke="#8a84a4" stroke-width="7" stroke-linecap="round"/></g>`;
 r+=pa('M92,1050C64,960 66,880 92,820M334,1050C356,980 356,900 340,820','none','#fff',9,LC+' stroke-dasharray="70 26" opacity=".85"')+`<g transform="translate(226 800) rotate(-24)" filter="url(#mov)"><ellipse rx="132" ry="64" cy="12" fill="#a85a24" stroke="${OU}" stroke-width="8"/><ellipse rx="132" ry="60" fill="url(#pq)" stroke="${OU}" stroke-width="7"/><path d="M-70,-10q30,-22 60,-8M10,14q34,8 62,-12M-30,22q14,8 30,4" fill="none" stroke="#b8682a" stroke-width="9" stroke-linecap="round" opacity=".7"/></g>`;
 return r+fim_()+frase(['Maria, eu sei que a senhora tá de','licença maternidade, mas assim que','possível a senhora poderia passar na','minha frente?'],214,50)},
// calorao: Chiara dentro da geladeira
calor(){let r=rr(0,0,1080,1920,'url(#par2)')+azul(0,-30,1080,1500,216,216,'#e08a5a')+pa('M0,1520H1080V1920H0Z','url(#chao2)')+[...Array(9)].map((_,i)=>pa(`M${-1000+i*400},1920L${120+i*110},1520`,'none','#6a3428',5)).join('')+[1590,1720].map(y=>pa(`M0,${y}H1080`,'none','#6a3428',5)).join('');
 // termometro de parede
 r+=g('translate(108 760) rotate(-4)',rr(-62,-190,140,400,'#2a0a4055',30)+rr(-72,-200,140,400,'#fffaf2',30,OU,9)+rr(-24,-160,44,250,'#ffffff',22,OU,7)+rr(-14,-146,24,250,'#e8283c',12)+ci(-2,84,36,'#e8283c',OU,8)+[0,1,2,3,4].map(i=>pa(`M28,${-140+i*50}h18`,'none',OU,6)).join('')+T(6,178,'43°',52,'#e8283c',{f:BW}));
 // geladeira
 r+=sob('M190,1700H860V1760H190Z',.6)+rr(196,560,620,1160,'url(#gel)',44,OU,11)+rr(236,1700,70,44,'#2a2438',8,OU,6)+rr(706,1700,70,44,'#2a2438',8,OU,6)+rr(236,604,540,1050,'url(#int)',26,OU,9)+pa('M236,640L290,690V1600L236,1640ZM776,640L722,690V1600L776,1640Z','#9cc4e4','',0,'opacity=".55"')+rr(290,690,432,910,'#ddf2ff')+`<ellipse cx="506" cy="650" rx="300" ry="150" fill="url(#frio)"/>`+rr(440,612,132,24,'#fffbe0',10,OU,5);
 // prateleira de cima com o pote de sorvete que tem feijao
 r+=rr(262,806,488,20,'#ffffff',6,OU,6)+[0,1,2].map(i=>`<ellipse cx="${596+i*50}" cy="780" rx="24" ry="30" fill="#fff0dc" stroke="${OU}" stroke-width="6"/>`).join('')+pa('M572,784H724L716,808H580Z','#c9a6e8',OU,6);
 r+=pa('M282,712H424L410,806H296Z','#ffd02e',OU,7)+rr(272,694,162,26,'#e8283c',8,OU,6)+T(353,752,'SORVETE',38,'#e8283c')+pa('M306,764H400V796H310Z','#fff',OU,4)+T(354,791,'feijão',34,OU);
 // porta aberta
 r+=pa('M816,590L1050,520V1810L816,1700Z','url(#porta)',OU,11)+pa('M836,640L1026,584V1740L836,1650Z','#eef6ff',OU,6);
 [[840,800],[1090,1060],[1380,1360]].forEach(([a,b],k)=>{const A=[['#2f9a66',150],['#e8283c',120],['#ff8420',160]],B=[['#6b3a1a',190],['#35c8e8',150]],C=[['#e8283c',150],['#fff',200]];(k==0?A:k==1?B:C).forEach(([c,h],i,L)=>{const x=856+i*(170/L.length),w=140/L.length,y=a-i*5;r+=rr(x,y-h*.72,w,h*.8,c,10,OU,6)+rr(x+w*.28,y-h,w*.44,h*.3,c,5,OU,6)+rr(x+6,y-h*.45,w-12,h*.24,'#ffffffcc',3)});r+=pa(`M836,${a-20}L1026,${b-24}V${b+40}L836,${a+40}Z`,'#ffffffcc',OU,6)});
 // Chiara
 const pele='#d2936c',cla='#f6c49c';let c=im('build/rig/nuca_chiara.png',-230,-200,460,480);
 c+=membro('M-132,250C-190,330 -200,400 -196,470',74,pele,cla)+membro('M132,250C186,330 204,400 206,470',74,pele,cla);
 c+=pa('M-90,176C-150,190 -186,230 -204,318L-122,350L-128,664H128L122,350L204,318C186,230 150,190 90,176L0,230Z','url(#lis)',OU,8)+pa('M-122,350L-112,280M122,350L112,280','none',OU,6,LC)+pa('M-60,380C-50,470 -64,560 -50,640M66,360C56,460 72,560 58,640','none','#3a5a90',9,LC+' opacity=".3" filter="url(#b4)"')+`<g clip-path="url(#gola)">${im('build/rig/corpo_chiara_solto.png',-440,60,880,640)}</g>`;
 // sentada: coxas vindo para a frente, canelas para fora
 c+=membro('M-112,720L-118,930',88,pele,cla)+membro('M112,720L118,930',88,pele,cla)+pa('M-190,640C-190,590 -20,580 0,630C20,580 190,590 190,640C200,700 196,752 178,770H40L0,700L-40,770H-178C-196,752 -200,700 -190,640Z','url(#jns)',OU,9)+pa('M-176,752H-44M44,752H176','none','#a8c8f0',7,LC+' stroke-dasharray="14 10"')+ci(-112,706,30,'#ffffff22')+ci(112,706,30,'#ffffff22');
 c+=[-1,1].map(d=>g(`translate(${d*118} 968) scale(${d} 1)`,pa('M-54,20C-60,54 72,58 74,24V8H-54Z','#ff3f9e',OU,8)+pa('M-46,-30C-56,4 -52,20 -40,22H58C76,18 70,-10 44,-30Z',pele,OU,8)+pa('M-20,20L8,-20L52,14','none',OU,16)+pa('M-20,20L8,-20L52,14','none','#fff',8))).join('');
 c+=im('build/ig/cab_h_sobr_c.png',-230,-200,460,480);
 // saco de ervilha na cabeca, picole
 c+=g('translate(4 -150) rotate(-5)',pa('M-128,34C-146,-10 -124,-58 -70,-60C-30,-76 40,-74 78,-58C132,-54 142,2 124,36C96,60 60,40 30,48C-10,58 -90,64 -128,34Z','#4ab85a',OU,9)+pa('M-106,-24C-80,-46 -50,-44 -30,-48','none','#c8ffd0',9,LC)+T(0,14,'ERVILHA',62,'#fff',{s:OU,sw:11})+[[-92,34],[96,30],[70,-36]].map(([x,y])=>ci(x,y,11,'#a8f08a',OU,4)).join(''));
 c+=[[-86,-74,0],[92,-80,0],[-70,150,1],[88,92,1]].map(([x,y,k])=>pa(`M${x},${y}c-9,16 -12,30 0,32c12,-2 9,-16 0,-32Z`,'#9fe4ff',OU,4)).join('');
 r+=sob('M400,1100C420,1000 640,1000 660,1100L690,1540H380Z',.16)+g('translate(506 975) scale(.72)',c);
 const Q=(x,y)=>[506+x*.72,975+y*.72];
 r+=pa('M604,1180V1120','none',OU,20,LC)+pa('M604,1180V1120','none','#e8c88a',10,LC)+rr(572,1000,66,134,'url(#pic)',30,OU,7)+`<defs>${gr('pic','#ff7ab8','#ff3f6e')}</defs>`+pa('M588,1024V1100','none','#fff',8,LC+' opacity=".6"')+pa('M620,1134v26','none','#ff5a90',10,LC)+membro(`M${Q(206,470)}L606,1226`,52,pele,cla,0)+punho(606,1196,0,'#d99a72',.62);
 r+=membro(`M${Q(-196,470)}L404,1414`,52,pele,cla,0)+punho(410,1424,20,'#d99a72',.6);
 // ar gelado saindo
 r+=[[330,1660,130],[520,1690,170],[700,1660,130]].map(([x,y,w])=>`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="44" fill="#fff" opacity=".5" filter="url(#b14)"/>`).join('');
 // o que saiu da geladeira: prateleiras, melancia, panela
 r+=g('translate(960 1800)',pa('M-150,20A120,120 0 0 1 90,20Z','#2f9a66',OU,9)+pa('M-128,20A98,98 0 0 1 68,20Z','#fff4e0')+pa('M-116,20A86,86 0 0 1 56,20Z','#ff5a5a')+[[-70,-10],[-30,-34],[14,-10],[-30,0]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="6" ry="10" fill="${OU}"/>`).join(''));
 // vira-lata caramelo derretido no piso
 r+=sob('M60,1800H620V1850H60Z',.6)+g('translate(330 1764)',pa('M250,20C330,-6 350,-40 336,-70','none',OU,34,LC)+pa('M250,20C330,-6 350,-40 336,-70','none','#d08a42',22,LC)+pa('M-110,60C-120,-30 0,-66 120,-56C230,-50 290,0 284,60Z','#d8954a',OU,9)+pa('M-20,-36C60,-54 150,-50 210,-20','none','#f4c88a',12,LC+' opacity=".7"')+pa('M190,66C190,36 300,34 316,58C318,72 200,76 190,66ZM-60,70C-60,44 70,44 80,64C80,76 -56,80 -60,70Z','#d8954a',OU,8)
  +pa('M-250,62C-262,-10 -220,-66 -150,-66C-80,-66 -50,-10 -62,40C-70,74 -240,82 -250,62Z','#e0a054',OU,9)+pa('M-216,-40C-262,-52 -276,0 -262,40C-240,36 -224,4 -216,-40ZM-92,-44C-46,-52 -30,0 -46,40C-68,36 -84,4 -92,-44Z','#a8622c',OU,8)+`<ellipse cx="-156" cy="38" rx="56" ry="36" fill="#f8dcae" stroke="${OU}" stroke-width="7"/>`+pa('M-178,16C-178,2 -134,2 -134,16C-134,32 -178,32 -178,16Z',OU)+pa('M-168,52C-166,96 -124,104 -122,54Z','#ff7a90',OU,6)+pa('M-146,58V82','none','#c84a68',5)+pa('M-206,-14Q-192,-2 -178,-14M-134,-14Q-120,-2 -106,-14','none',OU,8,LC)+pa('M-212,-34L-184,-40M-128,-40L-100,-34','none',OU,6,LC));
 return r+fim_()+frase(['Senhor, com esse calor eu já me','arrependi de tudo. Pode encerrar a','amostra grátis do inferno?'],250,52)}};
// formato cru: tarja branca + close torto com flash e data de camera digital (1080x1350)
const semTexto=f=>f().split('<text x="540"')[0];
const cru=(f,[x,y,w],L,rot,data,z=58)=>{const h0=70+L.length*z*1.22+22,H=1350-h0,k=1080/w;
 return `<clipPath id="cz"><rect y="${h0}" width="1080" height="${H}"/></clipPath>`+rr(0,0,1080,1350,'#fff')+`<g clip-path="url(#cz)"><g transform="translate(540 ${h0+H/2}) rotate(${rot}) scale(${k}) translate(${-x} ${-y})">${semTexto(f)}</g>`
 +`<defs><radialGradient id="est" cx=".46" cy=".36" r=".72"><stop offset="0" stop-color="#fff" stop-opacity=".42"/><stop offset=".38" stop-color="#fff" stop-opacity=".08"/><stop offset=".62" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#05020c" stop-opacity=".72"/></radialGradient></defs><rect y="${h0}" width="1080" height="${H}" fill="url(#est)"/>`
 +T(1040,1312,data,64,'#ff9a2e',{a:'end',s:'#c8380066',sw:5})+'</g>'+L.map((t,i)=>`<text x="44" y="${70+z*.62+i*z*1.22}" style="font:500 ${z}px 'Liberation Sans',Arial,sans-serif" fill="#111">${t}</text>`).join('')};
M.calor2=()=>cru(M.calor,[512,985,590],['senhor com esse calor eu já me','arrependi de tudo pode encerrar','a amostra grátis do inferno'],-4,"29 12 '26  14:07");
M.panqueca2=()=>cru(M.panqueca,[405,905,700],['maria eu sei que a senhora tá de licença','maternidade mas assim que possível a','senhora poderia passar na minha frente'],3,"29 12 '26  18:18",53);
// TikTok: tela cheia 9:16, close, frase fora da area dos botoes (topo 130, direita 130, base 400)
const tik=(f,[x,y,w],L,rot,y0,z)=>{const k=1080/w;return `<g transform="translate(540 960) rotate(${rot}) scale(${k}) translate(${-(x+w/2)} ${-(y+w*8/9)})">${semTexto(f)}</g><defs><radialGradient id="est" cx=".48" cy=".44" r=".68"><stop offset="0" stop-color="#fff" stop-opacity=".3"/><stop offset=".4" stop-color="#fff" stop-opacity=".05"/><stop offset=".65" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#05020c" stop-opacity=".6"/></radialGradient></defs>`+rr(0,0,1080,1920,'url(#est)')
 +L.map((t,i)=>`<text x="540" y="${y0+i*z*1.25}" text-anchor="middle" style="font:700 ${z}px Montserrat;paint-order:stroke;letter-spacing:-.8px" fill="#fff" stroke="#000" stroke-width="9" stroke-linejoin="round">${t}</text>`).join('')};
M.calor3=()=>tik(M.calor,[206,436,600],['senhor com esse calor eu já me','arrependi de tudo pode encerrar','a amostra grátis do inferno?'],-2.5,226,54);
M.panqueca3=()=>tik(M.panqueca,[84,300,690],['maria eu sei que a senhora tá de','licença maternidade mas assim que','possível a senhora poderia','passar na minha frente?'],2,190,50);
Promise.all(['400 60px "Bowlby One"','400 60px VT323','800 60px Montserrat'].map(f=>document.fonts.load(f,'Aé43'))).then(()=>{$('s').innerHTML=DEF+M[new URLSearchParams(location.search).get('c')]();window.pronto=1});
