// node sheets.js outdir : one still near the end of every shot, to check layout by eye
const {chromium}=require('playwright');const path=require('path');const fs=require('fs');
(async()=>{const out=process.argv[2];fs.mkdirSync(out,{recursive:true});const b=await chromium.launch(),p=await b.newPage({viewport:{width:1920,height:1080},deviceScaleFactor:1});
p.on('pageerror',e=>console.error('PAGE',e.message));p.on('requestfailed',r=>console.error('MISSING',r.url().split('/').slice(-3).join('/')));
await p.goto('file://'+path.join(__dirname,'index.html'));await p.evaluate(()=>document.fonts.ready);
const ts=await p.evaluate(()=>SC.map(s=>Math.max(s.t0+.2,s.t1-.15)));
for(let i=0;i<ts.length;i++){await p.evaluate(t=>render(t),ts[i]);await p.screenshot({path:`${out}/${String(i).padStart(3,'0')}.jpg`,type:'jpeg',quality:70})}
console.log(ts.length);await b.close()})();
