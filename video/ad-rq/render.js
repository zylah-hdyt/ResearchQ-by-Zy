// VERT=1 -> tiktok.html 1080x1920 into out/ad-rq-tiktok. node video/ad-rq/render.js shot <t> <png> [<t> <png> ...] | frames [workers]   (1920x1080, 30 fps, total 39.52 s)
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const V=process.env.VERT==='1',ROOT=path.resolve(__dirname,'../..'),OUT=path.join(ROOT,'out',V?'ad-rq-tiktok':'ad-rq'),TOTAL=39.52,URL='file://'+path.join(__dirname,V?'tiktok.html':'index.html'),VW=V?1080:1920,VH=V?1920:1080;
const page=async b=>{const p=await b.newPage({viewport:{width:VW,height:VH},deviceScaleFactor:1});
  p.on('pageerror',e=>{console.error('PAGEERR',e.message);process.exitCode=1;});await p.goto(URL);
  await p.evaluate(()=>Promise.all(['500','600','700','800'].map(x=>document.fonts.load(x+' 64px Inter'))));return p;};
const at=async(p,t)=>{await p.evaluate(t=>window.render(t),t);await p.evaluate(()=>window.ready());};
(async()=>{const b=await chromium.launch(),mode=process.argv[2];
  if(mode==='shot'){const p=await page(b);for(let i=3;i<process.argv.length;i+=2){await at(p,parseFloat(process.argv[i]));await p.screenshot({path:process.argv[i+1]});}await b.close();return;}
  const W=parseInt(process.argv[3]||'4'),N=Math.round(TOTAL*30),D=path.join(OUT,'frames');fs.rmSync(D,{recursive:true,force:true});fs.mkdirSync(D,{recursive:true});
  await Promise.all(Array.from({length:W},async(_,w)=>{const p=await page(b);
    for(let i=w;i<N;i+=W){await at(p,i/30);await p.screenshot({path:`${D}/f_${String(i).padStart(5,'0')}.jpg`,type:'jpeg',quality:94});}}));
  await b.close();console.log('frames',N,'->',D);})();
