const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,isMobile:true,hasTouch:true});const p=await ctx.newPage();
const fails=[];p.on('requestfailed',r=>fails.push(r.url().slice(0,100)+' '+(r.failure()||{}).errorText));
await p.goto('https://researchqofficial.netlify.app/',{waitUntil:'networkidle',timeout:60000});await p.waitForTimeout(2500);
console.log('TITLE',await p.title());console.log('H',await p.evaluate(()=>document.documentElement.scrollHeight));
const links=await p.evaluate(()=>[...document.querySelectorAll('a')].map(a=>a.textContent.trim().slice(0,40)+' -> '+a.getAttribute('href')).filter((v,i,s)=>s.indexOf(v)===i));console.log(links.join('\n'));
console.log('TEXT\n'+(await p.evaluate(()=>document.body.innerText)).slice(0,9000));
await p.screenshot({path:'full.jpg',fullPage:true,type:'jpeg',quality:70});
console.log('FAILS',fails.slice(0,15).join('\n'));await b.close()})();
