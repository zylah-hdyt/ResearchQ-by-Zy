// node thumb.js : thumb.html -> ../../out/skills-vs-prompt/thumbnail_{a,b}.jpg (1280x720)
const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch({args:['--allow-file-access-from-files']});
for(const v of['a','b']){const p=await b.newPage({viewport:{width:1280,height:720}});await p.goto('file://'+path.join(__dirname,'thumb.html')+'#'+v);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(300);
await p.screenshot({path:path.join(__dirname,`../../out/skills-vs-prompt/thumbnail_${v}.jpg`),type:'jpeg',quality:93});await p.close()}await b.close()})();
