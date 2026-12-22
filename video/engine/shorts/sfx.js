// node video/engine/shorts/sfx.js video/<slug> -> <slug>/sfx_events.json. SFX cues derived from the scene spec
// (licensed Pixabay library video/sfx/library). Gains are dB relative to a -1 dBFS-peak normalised clip; VO sits ~-14 LUFS.
const fs=require('fs'),path=require('path');const {S,dir}=require('./load')(process.argv[2]);const ev=[];
const add=(t,n,g)=>ev.push({t:+t.toFixed(3),n,g});
S.scenes.forEach(sc=>{let flew=false;sc.els.forEach(e=>{
  if(e.sfx===false)return; if(e.sfx){add(e.sfxAt??e.at,e.sfx,e.sfxGain??-13);return;}
  if(e.type==='chip'){if(e.fly){if(!flew){add(e.at-0.05,'whoosh-short',-13);flew=true;}}else add(e.at,'pop',-10);}
  if(e.type==='label')add(e.at,'pop',-9);
  if(e.type==='list')e.items.forEach(it=>add(it.at,'click-soft',-6));
  if(e.type==='img')add(e.at-0.05,'whoosh-short',e.from?-10:-14);
  if(e.type==='phone')add(e.at-0.05,'whoosh-short',-11);
  if(e.type==='search')add(e.t0,'typing',-13);
  if(e.type==='title'&&!e.noanim&&e.size>=200)add(e.at,'ping',-15);
  if(e.type==='count')add(e.at+(e.dur||1),'ping',-13);
  if(e.type==='star'){add(e.at,'whoosh-short',-14);add(e.burstAt??(e.at+0.6),'sparkle',-11);}
  if(e.type==='title'&&e.text.startsWith('@'))add(e.at,'ping',-14);});
  if(sc.out==='blur')add(sc.end-0.3,'whoosh-short',-10);});
ev.sort((a,b)=>a.t-b.t);const out=[];ev.forEach(x=>{if(!out.some(y=>y.n===x.n&&Math.abs(y.t-x.t)<0.12))out.push(x);});
fs.writeFileSync(path.join(dir,'sfx_events.json'),JSON.stringify(out));console.log(out.length,'sfx cues');
