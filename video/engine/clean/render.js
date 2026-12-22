// Shorts look v3 "clean" renderer. node video/engine/clean/render.js video/<slug> [workers] | shot <t> <png> ... | sfx
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');const {S,slug,root,dir}=require('../shorts/load')(process.argv[2]);
const url='file://'+path.join(__dirname,'template.html')+'?slug='+encodeURIComponent(slug);
const page=async b=>{const p=await b.newPage({viewport:{width:1080,height:1920},deviceScaleFactor:1});
  p.on('pageerror',e=>{console.error('PAGEERR',e.message);process.exitCode=1;});await p.goto(url);
  // preload every image the spec / template can show (first frame of a worker otherwise screenshots before they decode)
  const urls=[...new Set((JSON.stringify(S).match(/[\w.\/-]+\.(?:png|jpe?g|svg)/g)||[]).concat(['../assets/icons/color/claude-icon.svg','../assets/icons/color/youtube-icon.svg'],
    ['n_present','n_idea','n_wink','n_shrug','m_open','m_point','m_think','m_thumb','m_warn'].flatMap(n=>['../assets/mascot/poses/b_'+n+'.png','../assets/mascot/mouths/mo_'+n+'.png'])))];
  await p.evaluate(us=>Promise.all(us.map(u=>new Promise(r=>{const i=new Image();i.onload=i.onerror=()=>r();i.src=u;}))),urls);
  await p.evaluate(()=>Promise.all(['500','600','700','800'].map(x=>document.fonts.load(x+' 64px Inter')).concat([document.fonts.load('italic 64px Serif')])));return p;};
(async()=>{const b=await chromium.launch();
  if(process.argv[3]==='sfx'){const p=await page(b);const ev=await p.evaluate(()=>window.sfxCues());fs.writeFileSync(path.join(dir,'sfx_events.json'),JSON.stringify(ev));console.log(ev.length,'sfx cues');await b.close();return;}
  if(process.argv[3]==='srt'){const p=await page(b);const cs=await p.evaluate(()=>CHUNKS.map(c=>({id:c.id,s:c.s,e:c.words[c.words.length-1].t+0.55,txt:c.words.map(w=>w.w).join(' ')})));
    const f=x=>{const ms=Math.round(x*1000);return new Date(ms).toISOString().slice(11,23).replace('.',',');},O=path.join(root,'out',slug);fs.mkdirSync(O,{recursive:true});
    const w=(name,get)=>fs.writeFileSync(path.join(O,slug+name),cs.map((c,i)=>`${i+1}\n${f(c.s)} --> ${f(Math.min(c.e,cs[i+1]?cs[i+1].s-0.02:c.e))}\n${get(c)}\n`).join('\n'));
    w('_en.srt',c=>S.en[c.id]);w('_id.srt',c=>c.txt.replace(/\*/g,''));console.log(cs.length,'cues');await b.close();return;}
  if(process.argv[3]==='shot'){const p=await page(b);for(let i=4;i<process.argv.length;i+=2){await p.evaluate(t=>window.render(t),parseFloat(process.argv[i]));await p.screenshot({path:process.argv[i+1]});}await b.close();return;}
  const W=parseInt(process.argv[3]||'4'),N=Math.round(S.total*30),OUT=path.join(root,'out',slug,'frames');
  fs.rmSync(OUT,{recursive:true,force:true});fs.mkdirSync(OUT,{recursive:true});
  await Promise.all(Array.from({length:W},async(_,w)=>{const p=await page(b);
    for(let i=w;i<N;i+=W){await p.evaluate(t=>window.render(t),i/30);await p.screenshot({path:`${OUT}/f_${String(i).padStart(5,'0')}.jpg`,type:'jpeg',quality:93});}}));
  await b.close();console.log('frames',N,'->',OUT);})();
