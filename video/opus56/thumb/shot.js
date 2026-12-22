// node shot.js outdir : A/B/C at 1920x1080 jpg + a feed-size proof sheet
const {chromium}=require('playwright');(async()=>{const o=process.argv[2];const b=await chromium.launch();const c=await b.newContext({viewport:{width:1280,height:720},deviceScaleFactor:1.5});
for(const v of (process.argv[3]||'ABC')){const p=await c.newPage();await p.goto('file://'+__dirname+'/th.html#'+v);await p.evaluate(()=>document.fonts.ready);await p.waitForLoadState('networkidle');await p.screenshot({path:`${o}/thumb_${v}.jpg`,type:'jpeg',quality:92})}await b.close()})()
