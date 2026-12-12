const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:1,isMobile:true,hasTouch:true});const p=await ctx.newPage();
await p.goto('https://researchqofficial.netlify.app/',{waitUntil:'networkidle',timeout:60000});await p.waitForTimeout(2500);fs.mkdirSync('vp',{recursive:true});
await p.screenshot({path:'vp/s000.jpg',type:'jpeg',quality:70});
for(let y=700,i=1;y<20630;y+=760,i++){await p.evaluate(y=>window.scrollTo(0,y),y);await p.waitForTimeout(900);await p.screenshot({path:`vp/s${String(i).padStart(3,'0')}.jpg`,type:'jpeg',quality:70})}
await b.close()})();
