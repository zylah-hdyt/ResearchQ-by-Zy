// node stills.js <outdir> : one frame per storyboard scene
const {chromium}=require('playwright'),path=require('path');
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1080,height:1920}});const err=[];p.on('pageerror',e=>err.push(e.message));
await p.goto('file://'+path.join(__dirname,'video.html'));await p.evaluate(()=>document.fonts.ready);
let i=1;for(const t of [1,4,9,12,16,21,24,27,30]){await p.evaluate(x=>window.render(x),t);await p.screenshot({path:`${process.argv[2]}/s${i++}.jpg`,type:'jpeg',quality:92})}
if(err.length)console.log(err);await b.close()})();
