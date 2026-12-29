// Pecas comuns dos episodios SANTIDADE.COM TV (precisa de L e D dos tempos e de igreja-arte.js)
const A=L.map(l=>l.a),B=L.map(l=>l.b),NZ=s=>s.normalize('NFD').replace(/[^\w ]/g,'').toLowerCase(),PL=L.map(l=>l.s.split(' '));
const w=(i,p,n=1)=>{const k=PL[i].findIndex(x=>NZ(x)==NZ(p)&&!--n);if(k<0)throw Error(i+' '+p);return L[i].w[k]};
const RC=[274,955,1.07],RH=[804,1000,1],SC=[238,727,.6],SH=[838,745,.585],K=1.8;
const et=(t,t0,y,s,cor=CR,z=60,x=540,c=OU)=>pop(t,t0,x,y,rr(x-s.length*z*.21-34,y-z*.72,s.length*z*.42+68,z*1.36,cor,22,OU,7)+T(x,y+z*.27,s,z,c));
const placa=(x,y,a,b,cor,k=1)=>g(`translate(${x} ${y}) scale(${k})`,rr(-10,140,20,150,'#c9c6dc',6,OU,6)+rr(-190,-120,380,268,CR,28,OU,8)+pa('M-184,-10V-92Q-184,-114 -162,-114H162Q184,-114 184,-92V-10Z',cor)+T(0,-28,a,96,'#fff',{f:BW,s:OU,sw:18})+T(0,80,b,56,OU));
const regua=(t,t0,t1,a,al,b,bl,m,c1=CY,c2=PK)=>{const u=io((t-t0)/(t1-t0));return pa('M150,690H930','none',OU,54)+pa('M150,690H930','none','#ffffff33',34)+(u>0?pa(`M150,690H${mix(151,930,u)}`,'none',YE,34):'')+placa(215,430,a,al,c1,.95)+(u>.9?g(`translate(865 430) scale(${back((u-.9)/.1)})`,placa(0,0,b,bl,c2,.95)):'')+(m&&u>.35?pop(t,t0+(t1-t0)*.5,540,690,rr(265,625,550,130,'#fff',34,OU,8)+T(540,713,m,70,OU,{f:BW})):'')};
const arq=t=>rr(0,0,796,536,'#140a4c')+pa('M130,120h180l40,44h316v262q0,24 -24,24h-488q-24,0 -24,-24z','#ff8420',OU,10)+pa('M106,210H690L664,430Q660,452 636,452H160Q136,452 132,430Z',YE,OU,10)+T(398,350,'Arquivo',84,OU,{f:BW})+T(398,420,'Celestial',62,'#a03a00',{f:BW});
const perg=(t,t0,x,y,w_,h,s)=>pop(t,t0,x+w_/2,y+h/2,rr(x+10,y+22,w_,h,'#12052a88',20)+pa(`M${x},${y+20}Q${x+w_*.25},${y-10} ${x+w_*.5},${y+14}T${x+w_},${y+10}L${x+w_-14},${y+h*.5}L${x+w_+6},${y+h-10}Q${x+w_*.7},${y+h+16} ${x+w_*.45},${y+h-6}T${x+8},${y+h}L${x+16},${y+h*.4}Z`,'#f3dfae',OU,7)+[.18,.5,.83].map((k,i)=>pa(`M${x+30},${y+h*k}q${w_*.3},${8-i*6} ${w_-70},4`,'none','#cfae6a',3,'opacity=".5"')).join('')+s);
const raios=(t,x,y,c='#ffd02e',n=14,o=.16)=>Array.from({length:n},(_,i)=>pa('M0,0L-60,-1100L60,-1100Z',c,'',0,`opacity="${o}" transform="translate(${x} ${y}) rotate(${i*360/n+t*9})"`)).join('');
const fundoG=t=>{let r='';for(let i=0;i<4;i++){const x=i*300-60-((t*6)%300);r+=pa(`M${x},1960V900Q${x+150},640 ${x+300},900V1960`,'none','#6a45d8',26,'opacity=".22"')}for(let i=0;i<22;i++){const y=((R(i)*2100-t*(14+R(i+7)*22))%2100+2100)%2100-90,x=R(i+3)*1080,s=12+R(i+5)*26;r+=i%3?rr(x,y,s,s,['#ff3f9e','#35c8e8','#ffd02e'][i%3],4,'',0,'opacity=".2"'):pa(`M${x-s},${y}H${x+s}M${x},${y-s}V${y+s}`,'none','#fff',5,'opacity=".16"')}return r};
const tlx=()=>0,estrada=()=>'';
const pl=(t,m,o)=>({t,m,...o}),CUc=(z=2,z2=z*1.07)=>[z,274,1075,z2,274,1070],CUh=(z=2,z2=z*1.07)=>[z,804,1105,z2,804,1100],SCc=(z=3.1,z2=z*1.07)=>[z,238,800,z2,238,797],SCh=(z=3.1,z2=z*1.07)=>[z,838,815,z2,838,812],GC=[540,1190,1.22];
const seta=(p,u,s)=>{const r=rota(p,u);return r?r.s+g(`translate(${r.e[0]} ${r.e[1]})`,s):''};
// Tarja de identificacao: nome completo, estilo programa de TV dos anos 2000. t0 = entrada, t1 = saida
const brilho=(x,y,r,t,f,c='#fff')=>{const k=r*(.55+.45*Math.sin(t*6+f));return pa(`M${x},${y-k}Q${x+k*.12},${y-k*.12} ${x+k},${y}Q${x+k*.12},${y+k*.12} ${x},${y+k}Q${x-k*.12},${y+k*.12} ${x-k},${y}Q${x-k*.12},${y-k*.12} ${x},${y-k}Z`,c,OU,5)};
const estrela=(x,y,r,c,a=0)=>{let d='';for(let i=0;i<10;i++){const q=i*Math.PI/5-Math.PI/2+a,k=i%2?r*.5:r;d+=(i?'L':'M')+(x+k*Math.cos(q)).toFixed(1)+','+(y+k*Math.sin(q)).toFixed(1)}return pa(d+'Z',c,OU,7,'stroke-linejoin="round"')};
const TJ=.62; // tamanho da tarja (ela pediu menor)
const tarja=(q,t,t0,t1=t0+3.1,y=1250)=>{if(t<t0||t>t1+.3)return'';const c=q=='c',s=c?'CARLO ACUTIS':'CHIARA BADANO',sub=c?'apresentador':'apresentadora',C=c?['#ffc02e','#ff6a1a','#ff2f8e']:['#ff6fd0','#a03cff','#2f6bff'],D2=c?'#35d8f0':'#ffd02e';
 const d=t-t0,sai=io((t-t1)/.28),a=back(d/.42),b=back((d-.14)/.4),e=back((d-.3)/.35),X=170,W=850,sh=((d*.62)%1.5)*1500-300,id='tj'+q;
 const forma=(x,yy,w_,h,k=34)=>`M${x+k},${yy}H${x+w_-14}Q${x+w_+8},${yy} ${x+w_-2},${yy+20}L${x+w_-k-6},${yy+h-14}Q${x+w_-k-12},${yy+h} ${x+w_-k-30},${yy+h}H${x+14}Q${x-8},${yy+h} ${x},${yy+h-20}L${x+k-10},${yy+14}Q${x+k-4},${yy} ${x+k+12},${yy}Z`;
 let r=`<defs><linearGradient id="${id}g" x1="0" x2="1" y1="0" y2=".25"><stop offset="0" stop-color="${C[0]}"/><stop offset=".45" stop-color="${C[1]}"/><stop offset="1" stop-color="${C[2]}"/></linearGradient><linearGradient id="${id}m" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".42" stop-color="#cfd6f4"/><stop offset=".5" stop-color="#8f97c8"/><stop offset=".62" stop-color="#e6eaff"/><stop offset="1" stop-color="#a9b0dc"/></linearGradient><linearGradient id="${id}t" x1="0" x2="0" y1="0" y2="1"><stop offset=".35" stop-color="#fff"/><stop offset="1" stop-color="${c?'#ffe58a':'#ffd3f4'}"/></linearGradient><pattern id="${id}p" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="11" cy="11" r="4.4" fill="#fff" opacity=".3"/></pattern><clipPath id="${id}c"><path d="${forma(X,y,W,150)}"/></clipPath></defs>`;
 // riscos de velocidade
 r+=g(`translate(${(1-b)*-1100} 0)`,[[D2,-26,-60],['#fff',10,-110],[C[2],46,-40]].map(([k,dy,dx],i)=>rr(dx,y+60+dy+i*8,360,20,k,10,OU,5)).join(''));
 // etiqueta de baixo
 const n=Math.floor(cl((d-.55)/.5)*sub.length),pis=(d%1)<.6;
 r+=g(`translate(${(1-b)*1100} 0)`,pa(forma(X+130,y+136,620,98,22),'#180a4a',OU,9)+pa(forma(X+142,y+146,596,78,18),'none',D2,4)+ci(X+200,y+196,13,pis?'#ff2f55':'#6a1a3a','#fff',4)+T(X+224,y+214,'no ar',54,'#fff',{a:'start'})+T(X+362,y+214,sub.slice(0,n)+(n<sub.length?'_':''),58,D2,{a:'start'}));
 // placa principal: moldura cromada, cor, pontinhos, lustro
 r+=g(`translate(${(1-a)*-1200} 0)`,pa(forma(X+8,y+16,W,150),'#12052a77')+pa(forma(X-12,y-12,W+24,174,38),`url(#${id}m)`,OU,8)+pa(forma(X,y,W,150),`url(#${id}g)`,OU,7)+`<g clip-path="url(#${id}c)">`+rr(X,y+70,W,90,`url(#${id}p)`)+`<path d="M${X},${y}H${X+W}V${y+44}Q${X+W/2},${y+76} ${X},${y+58}Z" fill="#fff" opacity=".34"/>`+pa(`M${X+sh},${y-10}h70l-60,180h-70Z`,'#fff','',0,'opacity=".5"')+pa(`M${X+sh+100},${y-10}h22l-60,180h-22Z`,'#fff','',0,'opacity=".4"')+'</g>'+T(X+452+7,y+108+8,s,c?88:76,OU,{f:BW,s:OU,sw:22})+T(X+452,y+108,s,c?88:76,`url(#${id}t)`,{f:BW,s:OU,sw:16}));
 // selo da TV
 r+=g(`translate(130 ${y+78}) scale(${e}) rotate(${(1-e)*-90})`,g(`rotate(${t*40})`,Array.from({length:12},(_,i)=>g(`rotate(${i*30})`,ci(0,-104,17,i%2?D2:'#fff',OU,6))).join(''))+ci(0,0,103,`url(#${id}m)`,OU,8)+ci(0,0,84,C[1],OU,7)+raiosM(C[0],t)+`<image href="build/tv/logo_tv.png" x="-66" y="-58" width="132"/><image href="build/tv/logo_halo.png" x="-34" y="-${72+Math.sin(t*4)*4}" width="68"/>`);
 // adesivos
 r+=g(`translate(948 ${y-6}) scale(${e})`,estrela(0,0,52,D2,Math.sin(t*3)*.25)+ci(-14,-4,5,OU)+ci(14,-4,5,OU)+pa('M-14,10Q0,24 14,10','none',OU,6));
 r+=g(`translate(${900} ${y+178}) scale(${e}) rotate(${Math.sin(t*4)*8})`,pa('M0,34C-54,-4 -34,-44 0,-18C34,-44 54,-4 0,34Z','#ff3f9e',OU,8)+pa('M-20,-14q6,-10 14,-6','none','#fff',6));
 if(d>.4)r+=brilho(300,y-26,34,t,0)+brilho(690,y-20,24,t,2,D2)+brilho(1010,y+92,30,t,4)+brilho(250,y+196,24,t,1,D2);
 return g(`translate(30 ${y*(1-TJ)+sai*40}) scale(${TJ})`,r,1-sai)};
const raiosM=(c,t)=>Array.from({length:8},(_,i)=>pa('M0,0L-13,-80L13,-80Z',c,'',0,`opacity=".75" transform="rotate(${i*45+t*30})"`)).join('');
