// node render.js [pekerja] [dari] [sampai] : frames/f00000.jpg ... (30 fps); frame rekaman layar ditunggu sampai termuat
const {chromium}=require('playwright'),fs=require('fs');(async()=>{const N=+process.argv[2]||4,FPS=30,TOTAL=Math.round(111.7*FPS);
fs.mkdirSync(__dirname+'/frames',{recursive:true});
await Promise.all([...Array(N)].map(async(_,w)=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1080,height:1920}});
p.on('pageerror',e=>console.log('ERR',e.message));await p.goto('file://'+__dirname+'/video.html');await p.evaluate(()=>document.fonts.ready);
for(let i=w;i<TOTAL;i+=N){await p.evaluate(async t=>{window.render(t);await Promise.all([...document.images].map(m=>m.complete&&m.naturalWidth?0:m.decode().catch(()=>0)));window.render(t)},i/FPS);
 await p.screenshot({path:__dirname+'/frames/f'+String(i).padStart(5,'0')+'.jpg',type:'jpeg',quality:94})}await b.close()}));console.log(TOTAL,'frame')})()
