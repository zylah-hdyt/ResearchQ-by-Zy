// node render.js stills t1,t2 outdir | node render.js clip out_silent.mp4
const {chromium}=require('playwright'),{spawn}=require('child_process'),path=require('path');
(async()=>{const [,,mode,a,c]=process.argv;const b=await chromium.launch(),p=await b.newPage({viewport:{width:1920,height:1080}});
 p.on('pageerror',e=>{console.error('PAGE',e.message);process.exitCode=1});p.on('requestfailed',r=>console.error('MISSING',r.url().split('/').slice(-3).join('/')));
 await p.goto('file://'+path.join(__dirname,'index.html'));await p.evaluate(()=>document.fonts.ready);
 if(mode=='stills'){for(const t of a.split(',').map(Number)){await p.evaluate(t=>render(t),t);await p.screenshot({path:`${c}/${String(Math.round(t*10)).padStart(4,'0')}.jpg`,type:'jpeg',quality:92})}}
 else{const N=Math.round(await p.evaluate(()=>TOTAL)*30);const ff=spawn('ffmpeg',['-y','-v','error','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-c:v','libx264','-crf','18','-preset','veryfast','-pix_fmt','yuv420p',a],{stdio:['pipe','inherit','inherit']});
  for(let k=0;k<N;k++){await p.evaluate(t=>render(t),k/30);if(!ff.stdin.write(await p.screenshot({type:'jpeg',quality:92})))await new Promise(r=>ff.stdin.once('drain',r))}ff.stdin.end();await new Promise(r=>ff.on('close',r))}
 await b.close()})();
