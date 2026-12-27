// node render.js range f0 f1 out.mp4
// node render.js stills t1,t2,.. outdir | node render.js part i n out.mp4 [end]
const {chromium}=require('playwright'),{spawn}=require('child_process'),fs=require('fs');const [m,a,b,c,e]=process.argv.slice(2);
(async()=>{const br=await chromium.launch(),p=await br.newPage({viewport:{width:1920,height:1080}});p.on('pageerror',x=>console.log('ERR',x.message));await p.goto('file://'+__dirname+'/film.html');await p.evaluate(()=>document.fonts.ready);
if(m=='stills'){fs.mkdirSync(b,{recursive:true});for(const t of a.split(',').map(Number)){try{await p.evaluate(t=>render(t),t)}catch(x){console.log(t,x.message.slice(0,90))}await p.screenshot({path:`${b}/${t.toFixed(2).padStart(6,'0')}.jpg`,type:'jpeg',quality:86})}await br.close();return}
const N=Math.round(+(e||59.8)*30),i=+a,n=+b,f0=m=='range'?+a:Math.floor(N*i/n),f1=m=='range'?+b:Math.floor(N*(i+1)/n),ff=spawn(process.env.HOME+'/.local/ffmpeg/ffmpeg',['-y','-v','error','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-c:v','libx264','-crf','15','-preset','veryfast','-pix_fmt','yuv420p','-vf','scale=in_range=pc:out_range=tv','-color_range','tv',c],{stdio:['pipe','inherit','inherit']});
for(let k=f0;k<f1;k++){await p.evaluate(t=>render(t),k/30);const q=await p.screenshot({type:'jpeg',quality:94});if(!ff.stdin.write(q))await new Promise(r=>ff.stdin.once('drain',r))}
ff.stdin.end();await new Promise(r=>ff.on('close',r));await br.close();console.log('part',i,f1-f0)})()
