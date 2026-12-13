const {chromium}=require('playwright');const fs=require('fs');const [s,e]=process.argv.slice(2).map(Number);
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>console.log('PAGEERR',String(e).slice(0,300)));
await p.goto('file://'+__dirname+'/'+(process.env.VH||'video.html')+'?render');await p.evaluate(()=>window.READY);
for(let i=s;i<e;i++){const f=`${process.env.FD||'frames'}/f${String(i).padStart(5,'0')}.jpg`;if(fs.existsSync(f))continue;await p.evaluate(t=>render(t),i/30);await p.screenshot({path:f,type:'jpeg',quality:93})}
await b.close();console.log('done',s,e)})();
