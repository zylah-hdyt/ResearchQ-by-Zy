// node sheet.js <outdir> : satu gambar diam per adegan (Gerbang 2)
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
p.on('pageerror',e=>console.log('ERR',e.message));await p.goto('file://'+__dirname+'/video.html');await p.evaluate(()=>document.fonts.ready);
const at=(process.argv[3]||'4.1,8.3,11.6,19.9,28.8,32.4,35.4,38.7,44.3,48.5,58.0,62.0,70.0,76.3,82.6').split(',').map(Number);
for(let i=0;i<at.length;i++){await p.evaluate(t=>window.render(t),at[i]);await p.screenshot({path:process.argv[2]+'/k'+String(i+1).padStart(2,'0')+'.jpg',type:'jpeg',quality:90})}await b.close()})()
