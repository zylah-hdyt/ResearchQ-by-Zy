const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
const mk=async(dsf,h)=>{const ctx=await b.newContext({viewport:{width:432,height:768},deviceScaleFactor:dsf,isMobile:true,hasTouch:true,reducedMotion:'reduce'});const p=await ctx.newPage();await p.goto('https://researchqofficial.netlify.app/?lang=id#'+h,{waitUntil:'load',timeout:60000});await p.waitForTimeout(3000);await p.addStyleTag({content:'.hdr,.wafab,.sprog{visibility:hidden!important}'});
 const H=await p.evaluate(()=>document.documentElement.scrollHeight);for(let y=0;y<H;y+=250){await p.evaluate(y=>scrollTo(0,y),y);await p.waitForTimeout(90)}await p.waitForTimeout(1200);return p};
let p=await mk(3,'ai-system');
const e=await p.evaluateHandle(()=>{const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){if(n.textContent.includes('Sembilan sistem,')){let e=n.parentElement;while(e.offsetHeight<600)e=e.parentElement;return e}}});
await e.asElement().screenshot({path:'cap/e_ai_sys.png'});await p.close();
p=await mk(2,'beranda');await p.screenshot({path:'cap/full_home.jpg',type:'jpeg',quality:88,fullPage:true});
await b.close()})();
