// CENA=ep1 node edicao/filma_parte.cjs inicio fim passo resto pasta -> filma os quadros i%passo==resto
const {chromium}=require('playwright'),path=require('path'),fs=require('fs');const [a,b,q,k,d]=process.argv.slice(2);fs.mkdirSync(d,{recursive:true});
(async()=>{const br=await chromium.launch(),p=await br.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>{console.log(String(e));process.exitCode=1});await p.goto('file://'+path.resolve('edicao/'+process.env.CENA+'.html'));await p.evaluate(()=>Promise.all([document.fonts.ready,...[...document.images].map(i=>i.decode())]));
for(let i=+a;i<+b;i++)if(i%q==k){const f=`${d}/${String(i).padStart(5,'0')}.jpg`;await p.evaluate(t=>render(t),i/30);await p.screenshot({path:f,type:'jpeg',quality:93})}await br.close()})()
