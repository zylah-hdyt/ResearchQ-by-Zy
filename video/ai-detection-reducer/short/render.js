// node render.js stills t1,t2 outdir | chunk i n out.mp4
const {chromium}=require('playwright'),{spawn}=require('child_process'),path=require('path'),fs=require('fs');const SUB=6,SHUT=.6;
(async()=>{const[,,mode,a,b_,c]=process.argv,b=await chromium.launch(),p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>{console.error('PAGE',e.message);process.exitCode=1});p.on('requestfailed',r=>console.error('MISSING',r.url().split('/').slice(-2).join('/')));
 await p.goto('file://'+path.join(__dirname,'index.html'));await p.evaluate(()=>ready());
 if(mode=='stills'){fs.mkdirSync(b_,{recursive:true});for(const t of a.split(',').map(Number)){await p.evaluate(t=>render(t),t).catch(e=>console.error(t,e.message.slice(0,300)));await p.screenshot({path:`${b_}/${t.toFixed(2).padStart(6,'0')}.jpg`,type:'jpeg',quality:86})}await b.close();return}
 const[T,FAST]=await p.evaluate(()=>[TOTAL,FAST]),N=Math.round(T*30),i=+a,n=+b_,f0=Math.floor(N*i/n),f1=Math.floor(N*(i+1)/n);
 const ff=spawn(process.env.HOME+'/.local/ffmpeg/ffmpeg',['-y','-v','error','-f','image2pipe','-framerate',String(30*SUB),'-c:v','mjpeg','-i','-','-vf',`tmix=frames=${SUB}:weights='${Array(SUB).fill(1).join(' ')}',select='eq(mod(n,${SUB}),${SUB-1})',setpts=N/30/TB,scale=in_range=pc:out_range=tv`,'-r','30','-c:v','libx264','-crf','15','-preset','veryfast','-pix_fmt','yuv420p','-color_range','tv',c],{stdio:['pipe','inherit','inherit']});
 const w=async x=>{if(!ff.stdin.write(x))await new Promise(r=>ff.stdin.once('drain',r))};
 for(let k=f0;k<f1;k++){const t=k/30,fast=FAST.some(f=>t>=f[0]&&t<f[1]);if(!fast){await p.evaluate(t=>render(t),t);const s=await p.screenshot({type:'jpeg',quality:94});for(let j=0;j<SUB;j++)await w(s)}else for(let j=0;j<SUB;j++){await p.evaluate(t=>render(t),t+(j/SUB)*SHUT/30);await w(await p.screenshot({type:'jpeg',quality:90}))}}
 ff.stdin.end();await new Promise(r=>ff.on('close',r));await b.close();console.log('done',i,f1-f0)})();
