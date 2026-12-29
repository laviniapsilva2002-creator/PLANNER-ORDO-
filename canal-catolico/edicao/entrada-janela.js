// a parte do computador, por cima do motor
{const base=window.render,X=50,Y=520,W=980,H=1090,S0=430,E=W/1080,aba=[[60,430,330,'quarto dos dois'],[400,430,440,'SANTIDADE.COM TV']];
const icone=(x,y,c,s,i)=>g(`translate(${x} ${y})`,rr(-52,-52,104,104,c,20,OU,8)+i+T(0,102,s,42,'#fff',{s:OU,sw:9}));
const mesa=()=>rr(-20,-20,1120,1960,'#2346d8')+ci(860,260,520,'#4a7aff')+ci(120,1700,560,'#7a35d0')+icone(150,170,'#ff3f9e','músicas',T(0,30,'♪',92,'#fff'))+icone(400,170,'#ffd02e','bíblia',pa('M0,-32V34M-20,-10H20','none',OU,11))+icone(650,170,'#35c8e8','fotos',ci(0,4,24,'#fff',OU,7))+icone(900,170,'#35c26a','lixeira',pa('M-22,-20H22L16,32H-16Z','#fff',OU,7))
 +rr(-20,1800,1120,140,'#1a0a5a','',OU,8)+rr(26,1822,250,80,'#35c26a',22,OU,7)+T(150,1880,'iniciar',58,'#fff',{s:OU,sw:8})+T(960,1880,'20:02',56,'#fff');
const chrome=(v,lig)=>pa(`M${X-14},${Y-168}H${X+W+14}V${Y+H+14}H${X-14}ZM${X},${Y}V${Y+H}H${X+W}V${Y}Z`,'#fffaf2',OU,8,'fill-rule="evenodd"')+rr(X-14,Y-168,W+28,60,'#7a35d0','',OU,8)+['#ffd02e','#7ff0e0','#ff3f9e'].map((c,i)=>rr(X+W-150+i*52,Y-158,40,38,c,8,OU,5)).join('')
 +aba.map(([x,y,l,s],i)=>{const on=i==(v>.02?1:0);return pa(`M${x},${y+4-16}V${y-62-16+44}Q${x},${y-78+22} ${x+24},${y-56}H${x+l-24}Q${x+l},${y-56} ${x+l},${y-34}V${y-12}Z`,on?'#fff':lig&&i?'#ffe98a':'#d9d0f0',OU,6)+T(x+l/2,y-22,s,42,OU)}).join('')+rr(X+6,Y-92,W-12,74,'#fff',36,OU,6)+ci(X+50,Y-55,15,'none','#7a35d0',7)+T(X+86,Y-39,v>.02?'SANTIDADE.COM TV':'quarto do Carlo e da Chiara',50,OU,{a:'start'});
window.render=t=>{base(t);const d=t-TE,jt=$('jt'),jf=$('jf'),tu=$('tudo'),ce=$('cena');if(d<0){jt.innerHTML=jf.innerHTML='';tu.style.clipPath='';ce.style.transform='';$('cur').style.display='none';return}
 $('cap').style.display='none';$('gf').innerHTML='';
 const u=io(d/.36),v=io((d-.92)/.26),c=.84,lig=d>.6;
 tu.style.transformOrigin='0 0';tu.style.transform=`translate(${X*u-W*v}px,${(Y-S0*E)*u}px) scale(${mix(1,E,u)})`;
 tu.style.clipPath=`inset(${S0*u}px 0 ${(1920-S0-H/E)*u}px ${1080*v}px)`;ve(tu,v<1);
 jt.innerHTML=mesa();
 const px=X+W*(1-v),lo=cl((d-1.16)/.86),r=raios(t*3,540,1010,'#4a7aff',14,1);
 const pag=v>0?`<clipPath id="jc"><rect x="${px}" y="${Y}" width="${Math.max(1,X+W-px)}" height="${H}"/></clipPath><g clip-path="url(#jc)"><g transform="translate(${W*(1-v)} 0)">`+rr(X,Y,W,H,'#2346d8')+r+`<image href="build/tv/logo_tv.png" x="315" y="${Y+130}" width="450"/><image href="build/tv/logo_halo.png" x="428" y="${Y+105}" width="224"/><image href="build/tv/logo_nome.png" x="150" y="${Y+560}" width="780"/>`+rr(190,Y+900,700,70,'#fff',35,OU,9)+(lo>0?rr(200,Y+910,Math.max(50,680*lo),50,'#ffd02e',25):'')+T(540,Y+1040,'entrando...',60,'#fff',{s:OU,sw:10})+'</g></g>':'';
 jf.innerHTML=g('',pag)+g(`translate(0 ${(1-u)*-520})`,chrome(v,lig),u);
 // mouse
 const m=io((d-.28)/.5),C=$('cur');ve(C,d>.28&&d<1.75);C.style.left=mix(1000,640,m)+'px';C.style.top=mix(1500,392,m)-Math.sin(m*Math.PI)*70+'px';C.style.transform=`scale(${Math.abs(d-c)<.06?1.15:1.5})`;$('suor').style.display='none';
 const rp=$('rip');if(ve(rp,d>=c&&d<c+.3)){const q=(d-c)/.3;rp.style.left='540px';rp.style.top='292px';rp.innerHTML=`<circle r="${20+70*out(q)}" fill="none" stroke="#ffd02e" stroke-width="${16*(1-q)}"/>`}
 // a camera entra na pagina
 const z=io((d-2.1)/.4);ce.style.transformOrigin=`540px ${Y+290}px`;ce.style.transform=`scale(${1+z*z*5})`;$('flash').style.display=z>.55?'':'none';$('flash').style.opacity=cl((z-.55)/.45)};render(0)}
