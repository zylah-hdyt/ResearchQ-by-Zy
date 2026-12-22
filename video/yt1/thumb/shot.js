const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
(async()=>{const b=await chromium.launch({args:['--allow-file-access-from-files']});const d=__dirname;
for(const v of ['A','B']){const p=await b.newPage({viewport:{width:1280,height:720},deviceScaleFactor:1});
const h=fs.readFileSync(path.join(d,'thumb.html'),'utf8').replace('__V__',v);const f=path.join(d,'_'+v+'.html');fs.writeFileSync(f,h);
await p.goto('file://'+f);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(400);
await p.screenshot({path:path.join(d,'../../../out/yt1/thumb/thumb_'+v+'.png')});fs.unlinkSync(f);}
await b.close();})();
