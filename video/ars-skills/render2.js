// node render2.js [workers] [seconds]  -> ../../out/ars-skills/frames/f_NNNNN.jpg ; node render2.js shot <t> <out.png>
const { chromium } = require('playwright'); const fs=require('fs'), path=require('path');
const page=async b=>{const p=await b.newPage({viewport:{width:1080,height:1920},deviceScaleFactor:1});
  p.on('pageerror',e=>{console.error('PAGEERR',e.message);process.exitCode=1;});
  await p.goto('file://'+process.cwd()+'/template2.html');
  await p.evaluate(()=>Promise.all(['400','500','600','700','800'].map(x=>document.fonts.load(x+' 64px Inter'))));return p;};
(async()=>{const b=await chromium.launch();
  if(process.argv[2]==='shot'){const p=await page(b);for(let i=3;i<process.argv.length;i+=2){await p.evaluate(t=>window.render(t),parseFloat(process.argv[i]));await p.screenshot({path:process.argv[i+1]});}await b.close();return;}
  const W=parseInt(process.argv[2]||'4'),FPS=30,N=Math.round(parseFloat(process.argv[3]||'58.7')*FPS),OUT=path.resolve('../../out/ars-skills/frames');
  fs.rmSync(OUT,{recursive:true,force:true});fs.mkdirSync(OUT,{recursive:true});
  await Promise.all(Array.from({length:W},async(_,w)=>{const p=await page(b);
    for(let i=w;i<N;i+=W){await p.evaluate(t=>window.render(t),i/FPS);await p.screenshot({path:`${OUT}/f_${String(i).padStart(5,'0')}.jpg`,type:'jpeg',quality:93});}}));
  await b.close();console.log('done',N);})();
