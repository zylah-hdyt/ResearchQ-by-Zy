// node styles.js outdir : one still per <section> of styles.html, plus one sheet per style
const {chromium}=require('playwright');const path=require('path');const fs=require('fs');
(async()=>{const out=process.argv[2];fs.mkdirSync(out,{recursive:true});const b=await chromium.launch(),p=await b.newPage({viewport:{width:1920,height:1080}});
await p.goto('file://'+path.join(__dirname,'styles.html'));await p.evaluate(()=>document.fonts.ready);const s=await p.$$('section');
for(let i=0;i<s.length;i++)await s[i].screenshot({path:`${out}/${'ABCD'[i/3|0]}${i%3+1}.jpg`,type:'jpeg',quality:90});await b.close()})();
