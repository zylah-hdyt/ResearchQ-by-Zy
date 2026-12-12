const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:432,height:768},deviceScaleFactor:2.5,isMobile:true,hasTouch:true});const p=await ctx.newPage();
await p.goto('https://researchqofficial.netlify.app/',{waitUntil:'networkidle',timeout:60000});await p.waitForTimeout(1500);
await p.screenshot({path:'i0_intro.jpg',type:'jpeg',quality:70});
const c=p.locator('#shw-0').getByText('Regresi Berganda',{exact:true}).first();await c.scrollIntoViewIfNeeded();await c.click();await p.waitForTimeout(800);
await p.evaluate(()=>scrollBy(0,-150));await p.screenshot({path:'i1_price.jpg',type:'jpeg',quality:70});
const f=p.getByText('GENESIS',{exact:true}).first();await f.scrollIntoViewIfNeeded();await p.evaluate(()=>scrollBy(0,150));await p.locator('button[aria-label="GENESIS, 4 skill"]').first().click();await p.waitForTimeout(1200);await p.screenshot({path:'i2_folder.jpg',type:'jpeg',quality:70});
await b.close()})();
