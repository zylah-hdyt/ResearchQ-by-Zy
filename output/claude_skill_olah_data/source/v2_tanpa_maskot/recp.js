const {chromium}=require('playwright');const fs=require('fs');const [s,e]=process.argv.slice(2).map(Number);
fs.mkdirSync(__dirname+'/frames',{recursive:true});
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
p.on('pageerror',e=>console.log('PAGEERR',String(e).slice(0,300)));
await p.goto('file://'+__dirname+'/video.html?render');await p.evaluate(()=>document.fonts.ready);await p.evaluate(()=>window.READY);
for(let i=s;i<e;i++){const f=`${__dirname}/frames/f${String(i).padStart(5,'0')}.jpg`;if(fs.existsSync(f))continue;
 await p.evaluate(t=>PREP(t),i/30);await p.evaluate(t=>render(t),i/30);await p.screenshot({path:f+'.tmp',type:'jpeg',quality:93});fs.renameSync(f+'.tmp',f)}
await b.close();console.log('done',s,e)})();
