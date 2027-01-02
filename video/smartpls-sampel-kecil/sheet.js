// node sheet.js <outdir> 0,3.5,... : gambar diam per detik (Gerbang 2)
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
p.on('pageerror',e=>console.log('ERR',e.message));await p.goto('file://'+__dirname+'/video.html');await p.evaluate(()=>document.fonts.ready);
const at=process.argv[3].split(',').map(Number);
for(let i=0;i<at.length;i++){await p.evaluate(async t=>{window.render(t);await Promise.all([...document.images].map(m=>m.complete&&m.naturalWidth?0:m.decode().catch(()=>0)));window.render(t)},at[i]);await p.screenshot({path:process.argv[2]+'/k'+String(i+1).padStart(2,'0')+'.jpg',type:'jpeg',quality:85})}await b.close()})()
