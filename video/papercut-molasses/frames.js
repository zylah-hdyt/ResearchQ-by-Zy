const {chromium}=require('playwright'),path=require('path'),fs=require('fs');
(async()=>{const out=process.argv[2],times=process.argv[3]?process.argv[3].split(',').map(Number):[...Array(930).keys()].map(i=>i/30);fs.mkdirSync(out,{recursive:true});
const b=await chromium.launch(),p=await b.newPage({viewport:{width:1080,height:1920}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+path.resolve('video.html'));await p.evaluate(()=>document.fonts.ready);
for(let i=0;i<times.length;i++){await p.evaluate(t=>window.render(t),times[i]);await p.screenshot({path:`${out}/f${String(i).padStart(4,'0')}.jpg`,quality:92,type:'jpeg'})}
if(errs.length)console.log('ERR',[...new Set(errs)]);await b.close()})();
