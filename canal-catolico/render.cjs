// uso: node render.cjs cena-premium
const n=process.argv[2]||'cena-premium';const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
const f=fs.readFileSync('fontes/montserrat-latin-800-normal.woff2').toString('base64');
await p.setContent(`<style>@font-face{font-family:Montserrat;font-weight:800;src:url(data:font/woff2;base64,${f})}body{margin:0}</style>`+fs.readFileSync(n+'.svg','utf8'),{timeout:120000});
await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:n+'.png',timeout:120000});await b.close()})()
