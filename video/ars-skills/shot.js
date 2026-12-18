const { chromium } = require('playwright');
const t = parseFloat(process.argv[2]||'2.2'), out = process.argv[3]||'preview/g2_first_frame.png';
(async()=>{
  const b=await chromium.launch(); const p=await b.newPage({viewport:{width:1080,height:1920},deviceScaleFactor:1});
  await p.goto('file://'+process.cwd()+'/template.html'); await p.evaluate(()=>document.fonts.ready);
  await p.evaluate(()=>Promise.all(['500','600','700'].map(w=>document.fonts.load(w+' 76px Inter'))));
  await p.evaluate(t=>window.render(t),t); await p.waitForTimeout(500);
  await p.screenshot({path:out}); await b.close(); console.log('ok',out);
})();
