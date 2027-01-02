// node sheet.js <outdir> : satu gambar diam per adegan (Gerbang 2)
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
p.on('pageerror',e=>console.log('ERR',e.message));await p.goto('file://'+__dirname+'/video.html');await p.evaluate(()=>document.fonts.ready);
const at=(process.argv[3]||'0,3.5,6.8,11,17.5,19.8,21,23,24.2,27.2,29.9,34,39.5').split(',').map(Number);
for(let i=0;i<at.length;i++){await p.evaluate(t=>window.render(t),at[i]);await p.screenshot({path:process.argv[2]+'/k'+String(i+1).padStart(2,'0')+'.jpg',type:'jpeg',quality:90})}await b.close()})()
