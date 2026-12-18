// node prep2.js -> assets/frames/b<id>_NNNN.jpg for phone scenes in spec2.js (status bar cropped)
const fs=require('fs'),cp=require('child_process');global.window=global;require('./vo_phr.js');require('./spec2.js');const S=window.SPEC2;
fs.rmSync('assets/frames',{recursive:true,force:true});fs.mkdirSync('assets/frames',{recursive:true});
const cw=S.phoneW, crop=Math.round(S.cropTop*cw/1290), counts={};
for(const [id,clips] of Object.entries(S.clips)){let n=0;const tmp=`assets/frames/_b${id}`;fs.mkdirSync(tmp,{recursive:true});
  clips.forEach(([src,s,e],ci)=>{cp.execSync(`ffmpeg -v error -y -ss ${s} -t ${e-s} -i ${src} -vf "fps=30,scale=${cw}:-2,crop=${cw}:ih-${crop}:0:${crop}" -q:v 3 ${tmp}/c${ci}_%04d.jpg`);
    fs.readdirSync(tmp).filter(f=>f.startsWith(`c${ci}_`)).sort().forEach(f=>fs.renameSync(`${tmp}/${f}`,`assets/frames/b${id}_${String(++n).padStart(4,'0')}.jpg`));});
  fs.rmdirSync(tmp);counts[id]=n;}
fs.writeFileSync('assets/frames/counts.js','window.FRAMES='+JSON.stringify(counts)+';');console.log(counts);
