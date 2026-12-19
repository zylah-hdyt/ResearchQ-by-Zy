// node video/engine/yt/render.js video/<slug> [workers] [from_s] [to_s]   -> out/<slug>/frames/f_NNNNN.jpg
// node video/engine/yt/render.js video/<slug> shot <t> <png> ...            -> single preview frames
// node video/engine/yt/render.js video/<slug> sfx                          -> video/<slug>/sfx_events.json (cues from the spec, see sfxCues)
// node video/engine/yt/render.js video/<slug> srt                          -> video/<slug>/<slug>_en.srt + _id.srt (same cues as burned captions)
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const dir=path.resolve(process.argv[2]),slug=path.basename(dir),root=path.resolve(__dirname,'../../..');
const url='file://'+path.join(__dirname,'template.html')+'?slug='+encodeURIComponent(slug);
const page=async b=>{const p=await b.newPage({viewport:{width:1920,height:1080},deviceScaleFactor:1});
  p.on('pageerror',e=>{console.error('PAGEERR',e.message);process.exitCode=1;});p.on('console',m=>{if(m.type()==='warning')console.error('WARN',m.text());});
  await p.goto(url);await p.evaluate(()=>Promise.all(['400','500','600','700','800'].map(x=>document.fonts.load(x+' 40px Inter')).concat([document.fonts.load('40px Anton'),document.fonts.load('italic 40px Serif')])));return p;};
(async()=>{const b=await chromium.launch({args:['--allow-file-access-from-files']});
  if(process.argv[3]==='shot'){const p=await page(b);for(let i=4;i<process.argv.length;i+=2){await p.evaluate(t=>{window.render(t);return Promise.all([...document.images].map(im=>im.complete?0:new Promise(r=>{im.onload=im.onerror=r;})));},parseFloat(process.argv[i]));await p.screenshot({path:process.argv[i+1]});}await b.close();return;}
  if(process.argv[3]==='sfx'){const p=await page(b);const ev=await p.evaluate(()=>window.sfxCues());await b.close();fs.writeFileSync(path.join(dir,'sfx_events.json'),JSON.stringify(ev));console.log(ev.length,'sfx cues');return;}
  if(process.argv[3]==='scenes'){const p=await page(b);const L=await p.evaluate(()=>(window.SPEC.scenes||[]).map((s,i)=>[i+' sc'+s.i0,s.t0,s.t1,s.in||'',(s.els||[]).map(e=>e.type+'@'+(+e.at||0).toFixed(1)+(e.w?' w'+e.w:'')).join(' ')].join(' | ')));await b.close();console.log(L.join('\n'));return;}
  if(process.argv[3]==='srt'){const p=await page(b);const cues=await p.evaluate(()=>window.enCues());await b.close();
    const ts=x=>{const ms=Math.round(x*1000),h=Math.floor(ms/3600000),m=Math.floor(ms/60000)%60,sec=Math.floor(ms/1000)%60;return `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(sec).padStart(2,'0')},${String(ms%1000).padStart(3,'0')}`;};
    for(const k of ['en','id']){const txt=cues.filter(c=>c[k]).map((c,i)=>`${i+1}\n${ts(Math.max(0,c.t0))} --> ${ts(c.t1)}\n${c[k]}\n`).join('\n');fs.writeFileSync(path.join(dir,`${slug}_${k}.srt`),txt);console.log(k,cues.length,'cues');}return;}
  const p0=await page(b);const total=await p0.evaluate(()=>window.SPEC_TOTAL);await p0.close();
  const W=parseInt(process.argv[3]||'4'),from=Math.round(parseFloat(process.argv[4]||0)*30),N=Math.round(parseFloat(process.argv[5]||total)*30),OUT=path.join(root,'out',slug,'frames');
  fs.mkdirSync(OUT,{recursive:true});
  await Promise.all(Array.from({length:W},async(_,w)=>{const p=await page(b);
    for(let i=from+w;i<N;i+=W){await p.evaluate(t=>{window.render(t);return Promise.all([...document.images].map(im=>im.complete?0:new Promise(r=>{im.onload=im.onerror=r;})));},i/30);await p.screenshot({path:`${OUT}/f_${String(i).padStart(5,'0')}.jpg`,type:'jpeg',quality:92});}}));
  await b.close();console.log('frames',from,'-',N,'->',OUT);})();
