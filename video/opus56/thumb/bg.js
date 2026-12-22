// node bg.js outdir : thumbnail A without text, with and without the Claude logo (1920x1080 png)
const {chromium}=require('playwright');(async()=>{const o=process.argv[2];const b=await chromium.launch();const c=await b.newContext({viewport:{width:1280,height:720},deviceScaleFactor:1.5});
const p=await c.newPage();await p.goto('file://'+__dirname+'/th.html#A');await p.waitForLoadState('networkidle');
await p.addStyleTag({content:'#A .sf,#A .big{display:none!important}'});await p.screenshot({path:o+'/thumb_A_background_logo.png'});
await p.addStyleTag({content:'#A .app{display:none!important}'});await p.screenshot({path:o+'/thumb_A_background.png'});await b.close()})()
