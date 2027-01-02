// node cek.js : zona aman, ukuran huruf, satu teks >=110 px, teks tertindih teks, titik di atas teks
const{chromium}=require('playwright');(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>console.log('ERR',e.message));await p.goto('file://'+__dirname+'/video.html');await p.evaluate(()=>window.ready());
console.log(JSON.stringify(await p.evaluate(()=>window.STAT)));const bad=await p.evaluate(()=>{const o={};const add=(k,t)=>{(o[k]=o[k]||[]).push(t)};let big0=null;for(let f=0;f<1404;f+=3){const t=f/30,L=window.render(t,1);
for(const a of L){if(a.sz<32)add('kecil '+a.s,t);if(a.x0<78||a.x1>922||a.y0<220||a.y1>1472)add('keluar '+a.s+' '+[a.x0,a.x1,a.y0,a.y1].map(Math.round),t);for(const c of L)if(a!==c&&a.x0<c.x1-2&&c.x0<a.x1-2&&a.y0<c.y1-2&&c.y0<a.y1-2)add('tumpuk '+a.s+'/'+c.s,t);
for(const[x,y,r]of window.DOTS){if(a.sz==32||a.s=='Official Website')continue;const dx=Math.max(a.x0-x,0,x-a.x1),dy=Math.max(a.y0-y,0,y-a.y1);if(dx*dx+dy*dy<r*r){add('titik di '+a.s,t);break}}}
if(!L.some(a=>a.sz>=110)&&window.DOTS.length<8)add('tanpa fokus 110',t)}return o});
for(const k in bad)console.log(k,bad[k][0].toFixed(1)+'-'+bad[k].at(-1).toFixed(1),bad[k].length);console.log(Object.keys(bad).length?'PERIKSA':'LOLOS');await b.close()})()
