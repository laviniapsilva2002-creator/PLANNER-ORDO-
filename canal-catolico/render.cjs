// uso: node render.cjs cena-y2k
const n=process.argv[2]||'cena-y2k';const {chromium}=require('playwright');const fs=require('fs');
const F=[['Montserrat','montserrat-latin-800',800],['Permanent Marker','permanent-marker-latin-400',400],['Shrikhand','shrikhand-latin-400',400],['VT323','vt323-latin-400',400],['Bowlby One','bowlby-one-latin-400',400],['Caveat','caveat-latin-700',400]];
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
const css=F.map(([f,a,w])=>`@font-face{font-family:"${f}";font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(`fontes/${a}-normal.woff2`).toString('base64')})}`).join('');
await p.setContent(`<style>${css}body{margin:0}</style>`+fs.readFileSync(n+'.svg','utf8'),{timeout:120000});
await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:n+'.png',timeout:120000});await b.close()})()
