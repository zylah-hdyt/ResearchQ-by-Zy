// node shots.js : real captures of the two web pages the video shows (kept local, gitignored)
const {chromium}=require('playwright');
(async()=>{const proxy=process.env.HTTPS_PROXY?{server:process.env.HTTPS_PROXY}:undefined;const b=await chromium.launch({proxy});
 const p=await b.newPage({viewport:{width:1280,height:800},deviceScaleFactor:2,colorScheme:'light'});
 await p.goto('https://github.com/anthropics/skills/tree/main/skills',{waitUntil:'networkidle',timeout:45000}).catch(()=>{});await p.waitForTimeout(2000);await p.screenshot({path:'shots/github.png'});
 await p.goto('https://researchqofficial.netlify.app/',{waitUntil:'networkidle',timeout:45000}).catch(()=>{});await p.waitForTimeout(1500);
 await p.getByText('Lewati',{exact:true}).click({timeout:5000}).catch(()=>{});await p.waitForTimeout(1500);
 await p.getByRole('link',{name:'Claude Skill',exact:true}).first().click({timeout:5000}).catch(()=>{});await p.waitForTimeout(3000);await p.screenshot({path:'shots/researchq.png'});
 await b.close()})();
