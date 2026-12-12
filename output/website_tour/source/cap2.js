const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:432,height:768},deviceScaleFactor:3,isMobile:true,hasTouch:true});const p=await ctx.newPage();
await p.goto('https://researchqofficial.netlify.app/?lang=id#beranda',{waitUntil:'load',timeout:60000});await p.waitForTimeout(3500);
const root=p.locator('.gfs').first();console.log(await root.count());await root.scrollIntoViewIfNeeded();await p.waitForTimeout(1200);
let bb=await root.boundingBox();console.log(bb);await root.screenshot({path:'cap/e_folders0.png'});
for(const [n,lbl] of [['1','GENESIS, 4 skill'],['2','CATALYST, 5 skill'],['3','NEXUS, 6 skill']]){const btn=p.locator(`button[aria-label="${lbl}"]`).first();await btn.scrollIntoViewIfNeeded();await btn.click({force:true});await p.waitForTimeout(1600);await root.screenshot({path:`cap/e_folders${n}.png`});
 await btn.click({force:true}).catch(()=>{});await p.waitForTimeout(900);
 const nx=p.locator('.gfs button[aria-label*="erikut"], .gfs button[aria-label*="ext"]').first();if(await nx.count()){await nx.click({force:true});await p.waitForTimeout(900)}}
console.log(await p.evaluate(()=>[...document.querySelectorAll('.gfs button')].map(b=>b.getAttribute('aria-label')).join(' | ')));
await b.close()})();
