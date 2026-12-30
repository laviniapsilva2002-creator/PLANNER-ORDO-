// atalhos comuns dos episodios 5 em diante
const quem=t=>LEG.find(l=>t>=l[0]-.04&&t<l[1]+.04)?.[3],QC=(t,l)=>cam(...camera(t,l));
const alto=o=>{for(const[k,d]of[['me',-1],['md',1]])if(o[k]&&o[k].d==null&&o[k].p[1]<-335)o[k].d=d;return o};
// Ator(q,o): o.fala = true (mexe a boca com a voz) ; sobrancelha: + = brava, - = preocupada
const Ator=(q,o)=>{let e=o.e||{};if(o.fala)e={...e,m:e.mf||'fala',mo:(e.mf=='grito'?.2:.1)+.85*fala(T)};if(o.pisca!=null&&!e.f&&pisca(o.pisca))e={...e,f:1};return gente({q,...alto(o),e,cab:{...o.cab,r:(o.cab?.r||0)+(o.fala?.04*sin(T*12):0)}})};
const seg2=(x,k=1,g=G)=>[[x-70*k,g-14,-.05],[x+70*k,g-14,.05]];
const andar=(x,f,a=60,h=60,g=G)=>[[x+cos(f)*a,g-12-h*Math.max(0,-sin(f))],[x-cos(f)*a,g-12-h*Math.max(0,sin(f))]];
const placa=(x,y,s,txt,o={})=>at(x,y,s,()=>{X.font='800 40px Montserrat';const w=(o.w||X.measureText(txt).width+50);rr(-w/2,-38,w,76,10,o.c||'#ffe24a',OU,7);mt(txt,0,14,40,o.t||OU)},o.r||0);
const lagr=(x,y,t)=>{for(let i=0;i<10;i++){const u=(t*1.8+i*.1)%1;at(x-u*330,y-90*sin(u*PI)+u*u*160,1,()=>el(0,0,17*(1.1-u),13*(1.1-u),'#9ae0ff',OU,4))}};
let feito=0;const filme=(CENAS,capa,cabs)=>{globalThis.render=f=>{if(!feito){cabecas();cabecas3();cabecas4();cabs();feito=1}T=Math.max(f,0);const t=T;X.setTransform(1,0,0,1,0,0);X.globalAlpha=1;molhado.v=0;if(f<0)return capa();S(()=>CENAS.findLast(c=>t>=c[0])[1](t));legT(t);const e=t-(D-.35);if(e>0){X.fillStyle=`rgba(16,8,24,${cl(e/.3)})`;X.fillRect(0,0,W,H)}}};
const maos=(L)=>{for(const[a,b]of L)for(const m of['punho','aberta','aponta','solta'])I[`mao_${a}_${m}`]=I[`mao_${b}_${m}`]};
const mixP=(a,b,k)=>[mix(a[0],b[0],k),mix(a[1],b[1],k)];
