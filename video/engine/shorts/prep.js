// node video/engine/shorts/prep.js video/<slug>  -> <slug>/assets/frames/b<id>_NNNN.jpg for every SPEC.clips entry (phone recordings, status bar cropped)
const fs=require('fs'),cp=require('child_process'),path=require('path');const {S,dir}=require('./load')(process.argv[2]);
const F=path.join(dir,'assets/frames');fs.rmSync(F,{recursive:true,force:true});fs.mkdirSync(F,{recursive:true});
const cw=S.phoneW||560,crop=Math.round((S.cropTop||0)*cw/(S.srcW||1290)),counts={};
for(const [id,clips] of Object.entries(S.clips||{})){let n=0;const tmp=path.join(F,`_b${id}`);fs.mkdirSync(tmp);
  clips.forEach(([src,s,e],ci)=>{cp.execSync(`ffmpeg -v error -y -ss ${s} -t ${e-s} -i "${path.join(dir,src)}" -vf "fps=30,scale=${cw}:-2,crop=${cw}:ih-${crop}:0:${crop}" -q:v 3 "${tmp}/c${ci}_%04d.jpg"`);
    fs.readdirSync(tmp).filter(f=>f.startsWith(`c${ci}_`)).sort().forEach(f=>fs.renameSync(path.join(tmp,f),path.join(F,`b${id}_${String(++n).padStart(4,'0')}.jpg`)));});
  fs.rmdirSync(tmp);counts[id]=n;}
fs.writeFileSync(path.join(F,'counts.js'),'window.FRAMES='+JSON.stringify(counts)+';');console.log('frames',counts);
