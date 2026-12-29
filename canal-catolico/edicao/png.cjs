const {chromium}=require('playwright'),fs=require('fs');const B='edicao/build/';
const F=[['Montserrat','montserrat-latin-800',800],['Permanent Marker','permanent-marker-latin-400',400],['Shrikhand','shrikhand-latin-400',400],['VT323','vt323-latin-400',400],['Bowlby One','bowlby-one-latin-400',400],['Caveat','caveat-latin-700',400]];
const css=F.map(([f,a,w])=>`@font-face{font-family:"${f}";font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(`fontes/${a}-normal.woff2`).toString('base64')})}`).join('');
fs.writeFileSync(B+'fontes.css',css);
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920},deviceScaleFactor:1.5});
for(const f of fs.readdirSync(B).filter(f=>f.endsWith('.svg'))){const n=f.slice(0,-4);
await p.setContent(`<style>${css}body{margin:0;background:transparent}</style>`+fs.readFileSync(B+f,'utf8'),{timeout:120000});await p.evaluate(()=>document.fonts.ready);
await p.screenshot({path:B+n+'.png',omitBackground:true,clip:n.startsWith('f_')?{x:20,y:20,width:640,height:486}:undefined,timeout:120000})}
await b.close()})()
