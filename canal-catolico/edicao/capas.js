// Capas dos quadros (1080x1920). Titulo e rostos dentro do recorte 3:4 da grade (y 240-1680)
const DEF=`<defs>
<filter id="ade" x="-15%" y="-15%" width="130%" height="130%"><feMorphology in="SourceAlpha" operator="dilate" radius="9" result="a"/><feGaussianBlur in="a" stdDeviation="3"/><feComponentTransfer result="b"><feFuncA type="linear" slope="6" intercept="-2.4"/></feComponentTransfer><feFlood flood-color="#fff"/><feComposite in2="b" operator="in" result="br"/><feGaussianBlur in="b" stdDeviation="9"/><feOffset dx="7" dy="14"/><feComponentTransfer result="so"><feFuncA type="linear" slope=".45"/></feComponentTransfer><feFlood flood-color="#1a0530"/><feComposite in2="so" operator="in" result="so"/><feMerge><feMergeNode in="so"/><feMergeNode in="br"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<filter id="som" x="-15%" y="-15%" width="130%" height="140%"><feDropShadow dx="5" dy="12" stdDeviation="8" flood-color="#1a0530" flood-opacity=".5"/></filter>
<filter id="pap" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".035 .05" numOctaves="4" seed="4"/><feColorMatrix values="0 0 0 0 .25  0 0 0 0 .1  0 0 0 0 .3  .9 0 0 0 -.36"/></filter>
<pattern id="mt" width="22" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="11" cy="11" r="5" fill="#2a1030" fill-opacity=".16"/></pattern>
<pattern id="mb" width="26" height="26" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="13" cy="13" r="6" fill="#fff" fill-opacity=".34"/></pattern>
<linearGradient id="mb2" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".13" stop-color="#fff"/><stop offset=".55" stop-color="#ffc0e6"/><stop offset="1" stop-color="#ff7ac0"/></linearGradient><linearGradient id="aur" x2="0" y2="1"><stop offset="0" stop-color="#3a2a9a"/><stop offset=".45" stop-color="#a05ad0"/><stop offset=".75" stop-color="#ff9a8a"/><stop offset="1" stop-color="#ffd08a"/></linearGradient><pattern id="qd" width="34" height="34" patternUnits="userSpaceOnUse"><rect width="34" height="34" fill="#fffaf2"/><path d="M0,0H34M0,0V34" stroke="#35c8e8" stroke-width="3" opacity=".6"/></pattern>
<pattern id="xa" width="60" height="60" patternUnits="userSpaceOnUse"><rect width="60" height="60" fill="#ff3f9e"/><path d="M0,0h30v30h-30zM30,30h30v30h-30z" fill="#ffd02e"/></pattern>
<linearGradient id="br" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".75"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/></linearGradient>
<linearGradient id="ceu" x2="0" y2="1"><stop offset="0" stop-color="#1f9df0"/><stop offset=".5" stop-color="#6fdcff"/><stop offset=".8" stop-color="#ffc0e6"/><stop offset="1" stop-color="#ff7ac0"/></linearGradient>
<linearGradient id="cr" x2="0" y2="1"><stop offset="0" stop-color="#f4f2ff"/><stop offset=".48" stop-color="#b3a9e6"/><stop offset=".5" stop-color="#8274c8"/><stop offset="1" stop-color="#efeaff"/></linearGradient></defs>`;
const im=(h,x,y,w,ht,ex='')=>`<image href="${h}" x="${x}" y="${y}" width="${w}" height="${ht}" preserveAspectRatio="xMidYMid slice" ${ex}/>`;
const G=(x,y,r,s,c,f='')=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})" ${f?`filter="url(#${f})"`:''}>${c}</g>`;
// papel rasgado centrado em 0,0
let sem=1;const rasg=(w,h,f,q=9,ex='')=>{const P=(k)=>{const p=[],n=Math.round(w/16),m=Math.round(h/16);const j=()=>(R(sem++)-.5)*2*q;for(let i=0;i<=n;i++)p.push([-w/2+w*i/n+j()*.3,-h/2+j()-k]);for(let i=1;i<=m;i++)p.push([w/2+j()+k,-h/2+h*i/m]);for(let i=n;i>=0;i--)p.push([-w/2+w*i/n+j()*.3,h/2+j()+k]);for(let i=m-1;i>0;i--)p.push([-w/2+j()-k,-h/2+h*i/m]);return'M'+p.map(a=>a.map(v=>v.toFixed(1)).join()).join('L')+'Z'};const d=P(0),id='c'+sem;
 return pa(P(9),'#fffdf8')+`<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">`+(f.startsWith('<')?f:rr(-w/2-20,-h/2-20,w+40,h+40,f))+ex+`<rect x="${-w/2-20}" y="${-h/2-20}" width="${w+40}" height="${h+40}" filter="url(#pap)" opacity=".28"/></g>`};
const fita=(x,y,r,w=150,c='#ffe45ecc')=>G(x,y,r,1,pa(`M${-w/2},-22l8,9l-8,9l8,9l-8,9l8,8H${w/2}l-8,-9l8,-9l-8,-9l8,-9l-8,-8Z`,c)+`<path d="M${-w/2+16},-10H${w/2-16}" stroke="#fff" stroke-width="5" opacity=".5"/>`);
const larg=(s,z)=>{_c.font=`400 ${z}px 'Bowlby One'`;return _c.measureText(s).width};
// palavra em adesivo: sombra solida + contorno + brilho
const pal=(s,W,zm,cor,o={})=>{const z=Math.min(zm,W/larg(s,100)*100),y=z*.36,t=(dy,f,st,sw)=>`<text text-anchor="middle" y="${y+dy}" style="font:400 ${z}px 'Bowlby One';paint-order:stroke" fill="${f}" stroke="${st}" stroke-width="${sw}" stroke-linejoin="round">${s}</text>`;let r='';if(o.b)r+=t(6,'#fff','#fff',z*.27);for(let i=o.p??16;i>0;i-=2)r+=t(i,o.so||OU,o.so||OU,z*.13);return r+t(0,cor,OU,z*.12)+`<text text-anchor="middle" y="${y}" style="font:400 ${z}px 'Bowlby One'" fill="url(#br)">${s}</text>`};
const gente=(n,p,e,x,y,s,r)=>{const E=['firm','sobr','trc','dela','dele'].includes(e.split('_')[1])?'ig':'rig',c=(a,X,Y,w,h,d='rig')=>im(`build/${d}/${a}.png`,X,Y,w,h);return G(x,y,r,s,(n=='chiara'?c('nuca_chiara',-230,-200,460,480):'')+c(`corpo_${n}_${p}`,-440,60,880,640)+c(`cab_${e}`,-230,-200,460,480,E)+c(`frente_${n}_${p}`,-440,60,880,640),'ade')};
const est=(x,y,r,c,k=0)=>{let d='';for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2+k,q=i%2?r*.46:r;d+=(i?'L':'M')+(x+q*Math.cos(a)).toFixed(1)+','+(y+q*Math.sin(a)).toFixed(1)}return pa(d+'Z',c,OU,7)+pa(`M${x-r*.3},${y-r*.28}L${x-r*.04},${y-r*.42}`,'none','#fff',6)};
const raios=(x,y,n,r,c)=>{let d='';for(let i=0;i<n;i++){const a=i*2*Math.PI/n,b=a+Math.PI/n;d+=`M${x},${y}L${x+r*Math.cos(a)},${y+r*Math.sin(a)}L${x+r*Math.cos(b)},${y+r*Math.sin(b)}Z`}return pa(d,c)};
const igr=(c)=>pa('M-52,64V-6L0,-44L52,-6V64Z',c,OU,7)+pa('M-66,2L0,-50L66,2','none',OU,9)+pa('M0,-50V-94M-15,-78H15','none',OU,8)+pa('M-16,64V36Q0,14 16,36V64Z',OU);
const sit=(c,b)=>rr(-125,-105,250,220,'#1a053055',14)+rr(-130,-115,260,220,CR,14,OU,7)+pa('M-127,-68V-101Q-127,-112 -116,-112H116Q127,-112 127,-101V-68Z',b)+pa('M-130,-68H130','none',OU,6)+['#ffd02e','#7ff0e0','#fff'].map((k,i)=>rr(28+i*32,-102,24,24,k,6,OU,4)).join('')+G(0,24,0,.86,igr(c));
const nuvem=(s,c='#fff')=>`<g transform="scale(${s})">`+pa('M-170,60C-230,60 -240,-20 -176,-30C-180,-90 -100,-120 -66,-78C-40,-140 60,-140 80,-72C130,-104 190,-60 172,-16C236,-8 226,60 170,60Z',c,OU,8)+pa('M-140,34C-168,26 -166,0 -140,-4M100,-40C124,-48 142,-34 142,-16','none','#a9dcff',10)+'</g>';
const asa=l=>G(0,0,0,1,`<g transform="scale(${l} 1)">`+pa('M0,30C40,-50 120,-96 220,-90C214,-64 204,-52 190,-42C206,-40 200,-20 172,-10C184,-2 172,16 144,20C150,34 128,46 98,42C70,62 24,62 0,30Z','#fff',OU,8)+pa('M190,-42C150,-44 120,-34 92,-14M172,-10C140,-10 112,-2 88,14M144,20C120,18 100,24 82,34','none','#9fc9f2',7)+'</g>');
const rim=pa('M-6,20C-70,30 -86,80 -84,150','none',OU,40)+pa('M-6,20C-70,30 -86,80 -84,146','none','#ffb52e',23)+pa('M8,-128C88,-140 134,-62 122,24C112,110 58,156 4,140C-44,126 -48,82 -18,54C6,32 6,4 -18,-16C-60,-50 -58,-116 8,-128Z','#f0527c',OU,11)+pa('M20,-104C74,-108 104,-52 98,8','none','#ffb3c8',17)+pa('M94,42L90,58','none','#ffb3c8',17)+[-1,1].map(s=>ci(48+s*28,-6,10,OU)+ci(51+s*28,-10,3.5,'#fff')).join('')+pa('M34,22Q48,36 62,22','none',OU,8)+`<ellipse cx="4" cy="16" rx="11" ry="7" fill="#ff9ab8"/><ellipse cx="92" cy="16" rx="11" ry="7" fill="#ff9ab8"/>`;
// Regra da Lavinia: pouca informacao. Titulo com respiro, uma ideia e no maximo dois recortes por capa.
const selo=(c,f)=>G(540,286,-2,1,rasg(500,84,c,5,T(0,21,'SANTIDADE.COM TV',64,f)),'som');
const mic=pa('M-34,-20L-20,250Q0,268 20,250L34,-20Z','#ff3f9e',OU,10)+pa('M-16,-6L-8,236','none','#ffb0d8',9)+rr(-46,-44,92,40,'#d8d4f0',14,OU,10)+ci(0,-112,82,'#b9b4d8',OU,11)+pa('M-66,-150L48,-46M-78,-110L10,-34M-40,-180L74,-78M66,-150L-48,-46M78,-110L-10,-34M40,-180L-74,-78','none','#7d76a8',6)+pa('M-50,-142A62,62 0 0 1 -6,-172','none','#fff',13)+rr(-9,64,18,34,CR,7,OU,5);
const CAPA={
 igreja(){let r=rr(0,0,1080,1920,'#5a22c8')+raios(540,1150,22,1500,'#6429d6')+G(540,1700,-3,1,rasg(1300,900,'#ff3f9e',12,rr(-700,-500,1400,1000,'url(#mt)')),'som');
  [[190,985,-8,'#ffb0d8','#2346d8'],[890,985,8,'#a6e6c2','#ff8420'],[540,960,2,'#ffe28a','#35c8e8']].forEach(a=>r+=G(a[0],a[1],a[2],1.18,sit(a[3],a[4]),'som'));
  r+=gente('carlo','aponta','c_firm_c',300,1330,1.46,-3)+gente('chiara','cintura','h_prov_c',780,1338,1.46,3);
  r+=G(540,300,-2,1,rasg(500,84,YE,5,T(0,21,'ARQUIVO CELESTIAL',64,OU)),'som');
  return r+G(540,470,-2,1,pal('JESUS FUNDOU',900,150,'#fff',{p:12}))+G(540,680,-2,1,pal('TODAS?',960,250,YE,{p:20}))},
 antes(){let r=rr(0,0,1080,1920,'#5a22c8')+raios(540,1150,22,1500,'#6429d6')+G(540,1700,-3,1,rasg(1300,900,'#ff3f9e',12,rr(-700,-500,1400,1000,'url(#mt)')),'som');
  r+=G(540,1035,-3,1.75,sit(YE,'#35c8e8'),'som');
  r+=gente('carlo','aponta','c_firm_c',262,1345,1.44,-3)+gente('chiara','cintura','h_prov_c',822,1350,1.44,3);
  r+=G(540,300,-2,1,rasg(500,84,YE,5,T(0,21,'ARQUIVO CELESTIAL',64,OU)),'som');
  return r+G(540,455,-2,1,pal('E ANTES DE',820,140,'#fff',{p:12}))+G(540,675,-2,1,pal('1517?',900,290,YE,{p:20}))},
 constantino(){let r=rr(0,0,1080,1920,'#5a22c8')+raios(540,1150,22,1500,'#6429d6')+G(540,1700,-3,1,rasg(1300,900,'#ff3f9e',12,rr(-700,-500,1400,1000,'url(#mt)')),'som');
  r+=G(540,985,-3,1.35,busto('constantino'),'som')+gente('carlo','aponta','c_firm_c',240,1375,1.4,-3)+gente('chiara','cintura','h_prov_c',842,1380,1.4,3);
  r+=G(540,300,-2,1,rasg(500,84,YE,5,T(0,21,'ARQUIVO CELESTIAL',64,OU)),'som');
  return r+G(540,482,-2,1,pal('NÃO FOI',700,170,'#fff',{p:14}))+G(540,655,-2,1,pal('CONSTANTINO',960,240,YE,{p:18}))},
 data(){let r=rr(0,0,1080,1920,'#5a22c8')+raios(540,1150,22,1500,'#6429d6')+G(540,1700,-3,1,rasg(1300,900,'#ff3f9e',12,rr(-700,-500,1400,1000,'url(#mt)')),'som');
  r+=G(540,985,-3,1.35,busto('jesus'),'som')+gente('carlo','aponta','c_firm_c',240,1375,1.4,-3)+gente('chiara','cintura','h_prov_c',842,1380,1.4,3);
  r+=G(540,300,-2,1,rasg(500,84,YE,5,T(0,21,'ARQUIVO CELESTIAL',64,OU)),'som');
  return r+G(540,482,-2,1,pal('2027 ANOS',880,170,'#fff',{p:14}))+G(540,655,-2,1,pal('DESDE O QUÊ?',960,240,YE,{p:18}))},
 inacio(){let r=rr(0,0,1080,1920,'#ffc21a')+raios(540,1150,22,1500,'#ffd34f')+G(540,1720,2,1,rasg(1300,900,'#e8283c',12,rr(-700,-500,1400,1000,'url(#mt)')),'som');
  r+=G(540,300,-2,1,rasg(500,84,'#e8283c',5,T(0,21,'ÍDOLOS DO CÉU',64,'#fff')),'som')+G(540,995,3,1.35,busto('loyola'),'som');
  r+=gente('carlo','solto','c_firm_c',240,1385,1.4,-4)+gente('chiara','cintura','h_firm_c',842,1390,1.4,4);
  return r+G(540,480,-2,1,pal('O PLANO DELE',900,150,'#fff',{p:14}))+G(540,665,-2,1,pal('DEU ERRADO',940,205,'#ff3f9e',{p:18}))},
 kolbe(){let r=rr(0,0,1080,1920,'#ffc21a')+raios(540,1150,22,1500,'#ffd34f')+G(540,1720,2,1,rasg(1300,900,'#e8283c',12,rr(-700,-500,1400,1000,'url(#mt)')),'som');
  r+=G(540,300,-2,1,rasg(500,84,'#e8283c',5,T(0,21,'ÍDOLOS DO CÉU',64,'#fff')),'som')+G(540,995,3,1.35,busto('kolbe'),'som');
  r+=gente('carlo','solto','c_firm_c',240,1385,1.4,-4)+gente('chiara','cintura','h_firm_c',842,1390,1.4,4);
  return r+G(540,480,-2,1,pal('MORREU NO',860,165,'#fff',{p:14}))+G(540,665,-2,1,pal('LUGAR DELE',940,210,'#ff3f9e',{p:18}))},
 imagem(){let r=rr(0,0,1080,1920,'#18b878')+raios(540,1150,22,1500,'#25c788')+G(270,960,0,1,rasg(590,2100,'#e8283c',14,rr(-400,-1100,800,2200,'url(#mt)')),'som');
  r+=selo(YE,OU)+G(540,470,-2,1,pal('CATÓLICO ADORA',960,150,'#fff',{p:14}))+G(540,665,-2,1,pal('IMAGEM?',900,240,YE,{p:20}));
  const bt=(c,d)=>ci(0,14,128,OU)+ci(0,0,128,c,OU,12)+pa('M-92,-44A104,104 0 0 1 -20,-100','none','#fff',14,'opacity=".7"')+pa(d,'none',OU,56)+pa(d,'none','#fff',34);
  r+=G(262,975,-7,.92,bt('#ff5a6a','M-46,-46L46,46M46,-46L-46,46'),'ade')+G(818,975,7,.92,bt('#3fe09a','M-56,4L-14,46L58,-42'),'ade');
  return r+gente('carlo','pensa','c_desv_c',272,1345,1.4,-4)+gente('chiara','cintura','h_prov_c',830,1350,1.4,4)},
 branco(){let r=rr(0,0,1080,1920,'#18b878')+raios(540,1150,22,1500,'#25c788')+G(270,960,0,1,rasg(590,2100,'#e8283c',14,rr(-400,-1100,800,2200,'url(#mt)')),'som');
  r+=selo(YE,OU)+G(540,470,-2,1,pal('ROUPA BRANCA',960,150,'#fff',{p:14}))+G(540,665,-2,1,pal('TRAZ PAZ?',940,215,YE,{p:20}));
  const bt=(c,d)=>ci(0,14,128,OU)+ci(0,0,128,c,OU,12)+pa('M-92,-44A104,104 0 0 1 -20,-100','none','#fff',14,'opacity=".7"')+pa(d,'none',OU,56)+pa(d,'none','#fff',34);
  r+=G(262,975,-7,.92,bt('#ff5a6a','M-46,-46L46,46M46,-46L-46,46'),'ade')+G(818,975,7,.92,bt('#3fe09a','M-56,4L-14,46L58,-42'),'ade');
  return r+gente('carlo','pensa','c_desv_c',272,1345,1.4,-4)+gente('chiara','cintura','h_prov_c',830,1350,1.4,4)},
 missa(){let r=rr(0,0,1080,1920,'#ff6a1a')+raios(540,1150,22,1500,'#ff7c33')+G(540,1730,-2,1,rasg(1300,900,'#12205c',12,rr(-700,-500,1400,1000,'url(#mb)" opacity=".35')),'som');
  r+=selo('#12205c','#7ff0ff')+G(540,470,-2,1,pal('TENHO FÉ, MAS',960,150,'#fff',{p:14}))+G(540,680,-2,1,pal('SEM MISSA?',960,190,'#35e0f0',{p:20}));
  r+=gente('carlo','solto','c_firm_a',250,1335,1.42,-3)+gente('chiara','cintura','h_firm_c',838,1342,1.42,3);
  return r+G(540,1470,0,1.12,mic,'ade')},
 ceu(){let r=rr(0,0,1080,1920,'url(#ceu)')+`<g opacity=".28">${raios(540,1150,22,1500,'#fff')}</g>`;
  r+=rr(-20,1180,1120,800,'#fff')+G(545,1130,0,1,nuvem(1.3))+G(120,1150,0,1,nuvem(1.25))+G(985,1160,0,1,nuvem(1.2))+rr(-20,1080,1120,860,'url(#mb2)');
  r+=G(540,312,-2,.8,G(-215,30,8,.98,asa(-1))+G(215,30,-8,.98,asa(1))+rr(-245,-92,490,196,'#fff',40,OU,9)+rr(-222,-70,444,152,'#1c0d5c',24)+T(0,-14,'PERGUNTA',76,'#7ff0ff')+T(0,62,'PRO CÉU',82,YE));
  r+=G(540,510,-2,1,pal('QUEM FICA COM O',900,130,'#fff',{p:12}))+G(540,755,-2,1,pal('RIM?',840,330,'#ff3f9e',{p:20}));
  r+=gente('carlo','susto','c_surp_a',262,1330,1.36,-5)+gente('chiara','explica','h_dele_c',836,1350,1.36,4);
  return r+G(545,1610,-8,1.3,rim,'ade')},
 // capas com o nome do quadro: servem ate cada um ganhar o titulo do video
 idolos(){let r=rr(0,0,1080,1920,'#ffc21a')+raios(540,1150,22,1500,'#ffd34f')+G(540,1720,2,1,rasg(1300,900,'#e8283c',12,rr(-700,-500,1400,1000,'url(#mt)')),'som');
  r+=selo('#e8283c','#fff')+G(540,500,-2,1,pal('ÍDOLOS',820,190,'#fff',{p:16}))+G(540,745,-2,1,pal('DO CÉU',820,190,'#ff3f9e',{p:18}));
  r+=G(540,1060,0,1,est(0,0,150,'#ff3f9e',0),'ade')+G(540,912,-4,.8,`<ellipse rx="120" ry="28" fill="none" stroke="${OU}" stroke-width="30"/><ellipse rx="120" ry="28" fill="none" stroke="#fff2a8" stroke-width="15"/>`);
  return r+gente('carlo','solto','c_anima_c',262,1375,1.42,-5)+gente('chiara','coracao','h_feliz_c',820,1380,1.42,5)},
 mito(){let r=rr(0,0,1080,1920,'#18b878')+raios(540,1150,22,1500,'#25c788')+G(270,960,0,1,rasg(590,2100,'#e8283c',14,rr(-400,-1100,800,2200,'url(#mt)')),'som');
  r+=selo(YE,OU)+G(540,480,-2,1,pal('MITO OU',820,190,'#fff',{p:16}))+G(540,700,-2,1,pal('VERDADE?',980,220,YE,{p:20}));
  const bt=(c,d)=>ci(0,14,128,OU)+ci(0,0,128,c,OU,12)+pa('M-92,-44A104,104 0 0 1 -20,-100','none','#fff',14,'opacity=".7"')+pa(d,'none',OU,56)+pa(d,'none','#fff',34);
  r+=G(262,975,-7,.92,bt('#ff5a6a','M-46,-46L46,46M46,-46L-46,46'),'ade')+G(818,975,7,.92,bt('#3fe09a','M-56,4L-14,46L58,-42'),'ade');
  return r+gente('carlo','pensa','c_desv_c',272,1345,1.4,-4)+gente('chiara','cintura','h_prov_c',830,1350,1.4,4)},
 papo(){let r=rr(0,0,1080,1920,'#ff6a1a')+raios(540,1150,22,1500,'#ff7c33')+G(540,1730,-2,1,rasg(1300,900,'#12205c',12,rr(-700,-500,1400,1000,'url(#mb)" opacity=".35')),'som');
  r+=selo('#12205c','#7ff0ff')+G(540,490,-2,1,pal('PAPO',800,235,'#fff',{p:18}))+G(540,760,-2,1,pal('RETO',840,260,'#35e0f0',{p:20}));
  r+=gente('carlo','solto','c_firm_a',250,1335,1.42,-3)+gente('chiara','cintura','h_firm_c',838,1342,1.42,3);
  return r+G(540,1470,0,1.12,mic,'ade')},
 // virada para 2027: calendario no lugar do microfone
 ano(){let r=rr(0,0,1080,1920,'#ff6a1a')+raios(540,1150,22,1500,'#ff7c33')+G(540,1730,-2,1,rasg(1300,900,'#12205c',12,rr(-700,-500,1400,1000,'url(#mb)" opacity=".35')),'som');
  r+=selo('#12205c','#7ff0ff')+G(540,500,-2,1,pal('ANO NOVO NÃO',930,150,'#fff',{p:16}))+G(540,700,-2,1,pal('PERDOA PECADO',940,165,'#35e0f0',{p:18}));
  r+=gente('carlo','solto','c_firm_a',250,1335,1.42,-3)+gente('chiara','cintura','h_firm_c',838,1342,1.42,3);
  return r+G(546,1560,-4,.62,rr(-200,-230,400,460,'#fffaf2',30,'#2a1030',12)+rr(-200,-230,400,130,'#ff3f9e',30,'#2a1030',12)+T(0,-138,'JANEIRO',92,'#fff')+pal('1',150,250,'#2a1030',{p:0}).replace(/^/,'<g transform="translate(0 62)">')+'</g>','ade')},
 // quadro diario: amanhecer calmo, Biblia com sinal de conexao
 maria(){let r=rr(0,0,1080,1920,'url(#aur)')+`<g opacity=".16">${raios(540,1150,22,1500,'#fff')}</g>`;
  r+=G(540,300,-2,1,rasg(620,84,'#fffaf2',5,T(0,21,'CONEXÃO COM A PALAVRA',62,'#3a1a7a')),'som');
  r+=G(540,480,-2,1,pal('ENTRA EM 2027',900,150,'#fff',{p:14}))+G(540,700,-2,1,pal('COM MARIA',960,220,'#ffd86a',{p:18}));
  const arc=[80,140,200].map(q=>`<path d="M${-q*.78},${-q*.62}A${q},${q} 0 0 1 ${q*.78},${-q*.62}" fill="none" stroke="${OU}" stroke-width="40" stroke-linecap="round"/><path d="M${-q*.78},${-q*.62}A${q},${q} 0 0 1 ${q*.78},${-q*.62}" fill="none" stroke="#7ff0ff" stroke-width="22" stroke-linecap="round"/>`).join('');
  const bib=pa('M-190,20C-130,-14 -50,-10 0,24C50,-10 130,-14 190,20V150C130,118 50,122 0,154C-50,122 -130,118 -190,150Z','#7a2a3a',OU,12)+pa('M-172,4C-120,-26 -46,-22 0,10V132C-46,102 -120,98 -172,126Z','#fffaf2',OU,7)+pa('M172,4C120,-26 46,-22 0,10V132C46,102 120,98 172,126Z','#fffaf2',OU,7)+[0,1,2].map(i=>pa(`M-146,${28+i*28}C-110,${12+i*28} -60,${14+i*28} -26,${32+i*28}`,'none','#c9b8e8',7)).join('')+cruz(88,56,62,'#ffb52e');
  r+=gente('carlo','solto','c_leve_c',262,1345,1.42,-4)+gente('chiara','coracao','h_terna_c',824,1350,1.42,4);
  return r+G(540,1010,0,.8,arc,'som')+G(540,1025,0,.8,bib,'ade')},
 palavra(){let r=rr(0,0,1080,1920,'url(#aur)')+`<g opacity=".16">${raios(540,1150,22,1500,'#fff')}</g>`;
  r+=G(540,300,-2,1,rasg(620,84,'#fffaf2',5,T(0,21,'CONEXÃO COM A PALAVRA',62,'#3a1a7a')),'som');
  r+=G(540,480,-2,1,pal('E SE DEUS',760,170,'#fff',{p:14}))+G(540,700,-2,1,pal('DEMORAR?',960,230,'#ffd86a',{p:18}));
  const arc=[80,140,200].map(q=>`<path d="M${-q*.78},${-q*.62}A${q},${q} 0 0 1 ${q*.78},${-q*.62}" fill="none" stroke="${OU}" stroke-width="40" stroke-linecap="round"/><path d="M${-q*.78},${-q*.62}A${q},${q} 0 0 1 ${q*.78},${-q*.62}" fill="none" stroke="#7ff0ff" stroke-width="22" stroke-linecap="round"/>`).join('');
  const bib=pa('M-190,20C-130,-14 -50,-10 0,24C50,-10 130,-14 190,20V150C130,118 50,122 0,154C-50,122 -130,118 -190,150Z','#7a2a3a',OU,12)+pa('M-172,4C-120,-26 -46,-22 0,10V132C-46,102 -120,98 -172,126Z','#fffaf2',OU,7)+pa('M172,4C120,-26 46,-22 0,10V132C46,102 120,98 172,126Z','#fffaf2',OU,7)+[0,1,2].map(i=>pa(`M-146,${28+i*28}C-110,${12+i*28} -60,${14+i*28} -26,${32+i*28}`,'none','#c9b8e8',7)).join('')+cruz(88,56,62,'#ffb52e');
  r+=gente('carlo','solto','c_leve_c',262,1345,1.42,-4)+gente('chiara','coracao','h_terna_c',824,1350,1.42,4);
  return r+G(540,1010,0,.8,arc,'som')+G(540,1025,0,.8,bib,'ade')}};
document.fonts.ready.then(async()=>{await Promise.all(['Bowlby One','VT323','Caveat'].map(f=>document.fonts.load(`${f=='Caveat'?700:400} 50px '${f}'`)));$('s').innerHTML=DEF+CAPA[new URLSearchParams(location.search).get('c')]();window.pronto=1});
