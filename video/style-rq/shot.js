const{chromium}=require('playwright');(async()=>{const o=process.argv[2];const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
for(let i=0;i<6;i++){await p.goto('file://'+__dirname+'/contoh.html?i='+i);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(150);await p.screenshot({path:`${o}/c${i+1}.png`})}await b.close()})()
