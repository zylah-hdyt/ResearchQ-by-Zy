// node render.js out.mp4 [stillsDir t1,t2,...]
const {chromium}=require('playwright'),{spawn}=require('child_process'),path=require('path');
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1920,height:1080}});
await p.goto('file://'+path.join(__dirname,'index.html'));await p.evaluate(()=>document.fonts.load('550 100px I'));await p.evaluate(()=>document.fonts.ready);
if(process.argv[3]){for(const t of process.argv[4].split(',')){await p.evaluate(t=>R(+t),t);await p.screenshot({path:`${process.argv[3]}/s_${t}.png`})}await b.close();return}
const T=await p.evaluate(()=>TOTAL),N=Math.round(T*30);
const ff=spawn('ffmpeg',['-y','-v','error','-f','image2pipe','-framerate','30','-i','-','-c:v','libx264','-preset','medium','-crf','12','-pix_fmt','yuv420p',process.argv[2]],{stdio:['pipe','inherit','inherit']});
for(let f=0;f<N;f++){await p.evaluate(t=>R(t),f/30);const buf=await p.screenshot({type:'jpeg',quality:96});if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r))}
ff.stdin.end();await new Promise(r=>ff.on('close',r));await b.close();console.log('frames',N)})();
