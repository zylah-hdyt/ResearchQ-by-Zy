// node render.js [workers]  -> ../../out/ars-skills/frames/f_00000.jpg ...
const { chromium } = require('playwright'); const fs=require('fs'), path=require('path');
const W=parseInt(process.argv[2]||'4'), FPS=30, N=Math.round(parseFloat(process.argv[3]||'58.7')*FPS), OUT=path.resolve('../../out/ars-skills/frames');
fs.mkdirSync(OUT,{recursive:true});
(async()=>{
  const b=await chromium.launch();
  await Promise.all(Array.from({length:W},async(_,w)=>{
    const p=await b.newPage({viewport:{width:1080,height:1920},deviceScaleFactor:1});
    await p.goto('file://'+process.cwd()+'/template.html'); await p.evaluate(()=>document.fonts.ready);
    await p.evaluate(()=>Promise.all(['500','600','700'].map(x=>document.fonts.load(x+' 64px Inter'))));
    for(let i=w;i<N;i+=W){ await p.evaluate(t=>window.render(t),i/FPS);
      await p.screenshot({path:`${OUT}/f_${String(i).padStart(5,'0')}.jpg`,type:'jpeg',quality:93}); }
  }));
  await b.close(); console.log('done',N);
})();
