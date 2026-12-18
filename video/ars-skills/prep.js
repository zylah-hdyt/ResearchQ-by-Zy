// Extract frames for video beats: node prep.js  -> assets/frames/b<id>_<NNNN>.jpg (448 px wide, status bar cropped)
const fs=require('fs'),cp=require('child_process');global.window={};require('./spec.js');const S=window.SPEC;
fs.mkdirSync('assets/frames',{recursive:true});
const cw=448, crop=Math.round(S.cropTop*cw/1290);
const counts={};
for(const b of S.beats){ if(!b.clips) continue; let n=0, tmp=`assets/frames/_b${b.id}`; fs.mkdirSync(tmp,{recursive:true});
  b.clips.forEach((c,ci)=>{ const [src,s,e]=c; const d=e-s;
    cp.execSync(`ffmpeg -v error -y -ss ${s} -t ${d} -i ${src} -vf "fps=30,scale=${cw}:-2,crop=${cw}:ih-${crop}:0:${crop}" -q:v 3 ${tmp}/c${ci}_%04d.jpg`);
    fs.readdirSync(tmp).filter(f=>f.startsWith(`c${ci}_`)).sort().forEach(f=>{ fs.renameSync(`${tmp}/${f}`,`assets/frames/b${b.id}_${String(++n).padStart(4,'0')}.jpg`); });
  }); fs.rmdirSync(tmp); counts[b.id]=n; }
fs.writeFileSync('assets/frames/counts.js','window.FRAMES='+JSON.stringify(counts)+';'); console.log(counts);
