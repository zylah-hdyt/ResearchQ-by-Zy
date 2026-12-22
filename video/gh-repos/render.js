// node video/gh-repos/render.js shot <t> <png> [<t> <png> ...] | frames [workers]   (1080x1920, 30 fps, total 89.64 s)
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const ROOT=path.resolve(__dirname,'../..'),OUT=path.join(ROOT,'out','gh-repos'),TOTAL=89.64,URL='file://'+path.join(__dirname,'index.html');
const page=async b=>{const p=await b.newPage({viewport:{width:1080,height:1920},deviceScaleFactor:1});
  p.on('pageerror',e=>{console.error('PAGEERR',e.message);process.exitCode=1;});await p.goto(URL);
  await p.evaluate(()=>Promise.all(['500','600','700','800'].map(x=>document.fonts.load(x+' 64px Inter'))));return p;};
const at=async(p,t)=>{await p.evaluate(t=>window.render(t),t);await p.evaluate(()=>window.ready());};
(async()=>{const b=await chromium.launch(),mode=process.argv[2];
  if(mode==='shot'){const p=await page(b);for(let i=3;i<process.argv.length;i+=2){await at(p,parseFloat(process.argv[i]));await p.screenshot({path:process.argv[i+1]});}await b.close();return;}
  const W=parseInt(process.argv[3]||'4'),N=Math.round(TOTAL*30),D=path.join(OUT,'frames');fs.rmSync(D,{recursive:true,force:true});fs.mkdirSync(D,{recursive:true});
  await Promise.all(Array.from({length:W},async(_,w)=>{const p=await page(b);
    for(let i=w;i<N;i+=W){await at(p,i/30);await p.screenshot({path:`${D}/f_${String(i).padStart(5,'0')}.jpg`,type:'jpeg',quality:94});}}));
  await b.close();console.log('frames',N,'->',D);})();
