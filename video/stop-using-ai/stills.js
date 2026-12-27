const {chromium}=require('playwright'),fs=require('fs');(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1920,height:1080}});p.on('pageerror',e=>console.log('ERR',e.message));
const pts=(fs.readFileSync(process.argv[2],'utf8').match(/PTS (\[.*\])/)||[])[1];
await p.goto('file://'+__dirname+'/film/board.html');if(pts)await p.evaluate(x=>window.PTS=x,JSON.parse(pts.replace(/\(/g,'[').replace(/\)/g,']')));
fs.mkdirSync('shots/fr',{recursive:true});const only=(process.argv[3]||'').split(',').filter(Boolean);
for(const k of await p.evaluate(()=>KEYS)){if(only.length&&!only.includes(k))continue;try{await p.evaluate(async k=>{show(k);await document.fonts.ready;await Promise.all([...document.images].map(i=>i.decode().catch(()=>{})))},k);await p.screenshot({path:`shots/fr/${k}.jpg`,type:'jpeg',quality:88});
 const o=await p.evaluate(()=>[...document.querySelectorAll('#f .a')].filter(e=>e.children.length==0||e.classList.contains('h')).filter(e=>{const r=e.getBoundingClientRect();return e.textContent.trim()&&(r.right>1921||r.left<-1)}).map(e=>e.textContent.slice(0,40)));if(o.length)console.log('OVER',k,o)}catch(e){console.log(k,e.message.slice(0,150))}}
await b.close()})();
