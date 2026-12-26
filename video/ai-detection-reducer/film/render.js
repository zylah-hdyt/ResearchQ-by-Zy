// node render.js stills t1,t2,.. outdir | node render.js chunk i n out.mp4 | node render.js info
const {chromium}=require('playwright');const {spawn}=require('child_process');const path=require('path');const fs=require('fs');
(async()=>{const [,,mode,a,b_,c]=process.argv;const b=await chromium.launch();const p=await b.newPage({viewport:{width:1920,height:1080},deviceScaleFactor:1});
 p.on('pageerror',e=>{console.error('PAGE',e.message);process.exitCode=1});p.on('requestfailed',r=>console.error('MISSING',r.url().split('/').slice(-3).join('/')));
 await p.goto('file://'+path.join(__dirname,process.env.FILM||'index.html'));await p.evaluate(()=>document.fonts.ready);await p.evaluate(()=>Promise.all([...document.images].filter(i=>i.src&&!i.classList.contains('ft')).map(i=>i.decode().catch(()=>console.error(i.src)))));
 if(mode=='info'){const r=await p.evaluate(()=>({total:TOTAL,sfx:SFX,sc:SC.map(s=>[s.t0,s.t1,s.bg,s.tr||null])}));fs.writeFileSync('info.json',JSON.stringify(r));let q=0;for(const s of r.sc){if(Math.abs(s[0]-q)>.001)console.log('GAP',q,s[0]);if(s[1]-s[0]>9)console.log('LONG',s);q=s[1]}console.log(r.sc.length,'scenes',r.total,'s',r.sfx.length,'sfx');await b.close();return}
 if(mode=='stills'){fs.mkdirSync(b_,{recursive:true});for(const t of a.split(',').map(Number)){try{await p.evaluate(t=>render(t),t)}catch(e){console.error(t,e.message.slice(0,200))}await p.screenshot({path:`${b_}/${t.toFixed(2).padStart(6,'0')}.jpg`,type:'jpeg',quality:88})}await b.close();return}
 const fps=30,i=0,f0=Math.round(+a*fps),f1=Math.round(+b_*fps);
 const ff=spawn('ffmpeg',['-y','-v','error','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-c:v','libx264','-crf','16','-preset','veryfast','-pix_fmt','yuv420p','-color_range','tv','-vf','scale=in_range=pc:out_range=tv','-r','30',c],{stdio:['pipe','inherit','inherit']});
 for(let k=f0;k<f1;k++){await p.evaluate(t=>render(t),k/fps);const buf=await p.screenshot({type:'jpeg',quality:93});if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r));if((k-f0)%600==0)console.log(i,k-f0,'/',f1-f0)}
 ff.stdin.end();await new Promise(r=>ff.on('close',r));await b.close();console.log('done',i,f1-f0)})();
