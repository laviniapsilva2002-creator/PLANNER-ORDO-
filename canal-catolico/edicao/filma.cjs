// node edicao/filma.cjs [t1,t2,...]  -> quadros soltos; sem argumento filma tudo
const {chromium}=require('playwright'),path=require('path'),fs=require('fs');const CENA=process.env.CENA||'teste-inveja',FPS=30,D=+(process.env.DUR||20.4),N=Math.round(FPS*D),Q=4;const out=path.resolve('edicao/build/q');fs.mkdirSync(out,{recursive:true});
(async()=>{const nav=[];const nova=async()=>{const b=await chromium.launch();nav.push(b);const p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>console.log(String(e)));await p.goto('file://'+path.resolve('edicao/'+CENA+'.html'));await p.evaluate(()=>Promise.all([document.fonts.ready,...[...document.images].map(i=>i.decode())]));return p};
const T=process.argv[2];if(T){const p=await nova();for(const t of T.split(',')){await p.evaluate(t=>render(t),+t);await p.screenshot({path:`${out}/t${t}.jpg`,type:'jpeg',quality:85})}}
else await Promise.all([...Array(Q).keys()].map(async k=>{const p=await nova();for(let i=k;i<N;i+=Q){await p.evaluate(t=>render(t),i/FPS);await p.screenshot({path:`${out}/${String(i).padStart(4,'0')}.jpg`,type:'jpeg',quality:93})}}));
await Promise.all(nav.map(b=>b.close()))})()
