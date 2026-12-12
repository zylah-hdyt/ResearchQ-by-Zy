const {chromium}=require('playwright');
const BASE='https://researchqofficial.netlify.app/?lang=id';
(async()=>{const b=await chromium.launch();
const mk=async dsf=>{const ctx=await b.newContext({viewport:{width:432,height:768},deviceScaleFactor:dsf,isMobile:true,hasTouch:true});const p=await ctx.newPage();await p.goto(BASE+'#beranda',{waitUntil:'load',timeout:60000});await p.waitForTimeout(3500);return p};
const go=async(p,h)=>{await p.evaluate(h=>location.hash=h,h);await p.waitForTimeout(1800)};
// climb from element containing text to ancestor with min height
const el=async(p,text,minH,maxH=99999)=>{const h=await p.evaluateHandle(([text,minH,maxH])=>{const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n,c=[];while(n=w.nextNode()){if(n.textContent.includes(text)&&n.parentElement.offsetParent!==null)c.push(n.parentElement)}
 for(const e0 of c){let e=e0;while(e&&e.offsetHeight<minH)e=e.parentElement;if(e&&e.offsetHeight<=maxH)return e}return null},[text,minH,maxH]);return h.asElement()};
const shot=async(p,text,minH,name,maxH)=>{const e=await el(p,text,minH,maxH);if(!e){console.log('MISS',name);return}await e.scrollIntoViewIfNeeded();await p.waitForTimeout(900);const bb=await e.boundingBox();await e.screenshot({path:`cap/${name}.png`});console.log('ok',name,Math.round(bb.width),Math.round(bb.height))};
let p=await mk(2.5);
// hero viewport
await p.evaluate(()=>{const e=document.getElementById('pengantar');scrollTo(0,e.getBoundingClientRect().top+scrollY-48)});await p.waitForTimeout(1500);await p.screenshot({path:'cap/v_hero.png'});
await p.evaluate(()=>{const e=document.getElementById('mulai');scrollTo(0,e.getBoundingClientRect().top+scrollY-200)});await p.waitForTimeout(1500);await p.screenshot({path:'cap/v_mulai.png'});
await p.close();
p=await mk(3);await p.addStyleTag({content:'.hdr,.wafab,.sprog{visibility:hidden!important}'});
await shot(p,'Research Knowledge',150,'e_knowledge',600);
await shot(p,'Pendampingan akademik personal agar',150,'e_mentcard',600);await shot(p,'Layanan data penelitian yang praktis',150,'e_datacard',600);await shot(p,'44 Claude Skill khusus yang tersusun',150,'e_aicard',600);
// SPSS card states
await shot(p,'BAB 4 beres, kamu paham',900,'e_spss0',2000);
await p.locator('#shw-0').getByText('Regresi Berganda',{exact:true}).first().click();await p.waitForTimeout(900);
await shot(p,'BAB 4 beres, kamu paham',900,'e_spss1',2000);
await p.locator('#shw-1').getByText('SEM-PLS First Order',{exact:true}).first().click({force:true}).catch(e=>console.log('plsclick',e.message.slice(0,80)));await p.waitForTimeout(900);
await shot(p,'Model serumit apa pun',900,'e_pls',2000);
// folders
await shot(p,'Nine systems. One research ecosystem.',600,'e_folders0',2600);
await p.locator('button[aria-label="GENESIS, 4 skill"]').first().click();await p.waitForTimeout(1500);
await shot(p,'Nine systems. One research ecosystem.',600,'e_folders1',2600);
// ai-system view
await go(p,'ai-system');await p.evaluate(()=>scrollTo(0,0));
await shot(p,'44 skill. 9 sistem.',300,'e_ai_hero',1400);
await shot(p,'Sembilan sistem,',600,'e_ai_sys',4000);
// katalog
await go(p,'katalog');await p.evaluate(()=>scrollTo(0,0));
await shot(p,'Semua yang bisa kamu dapat dari ResearchQ.',500,'e_kat_hero',2200);
await shot(p,'template BAB 4 siap pakai',120,'e_pb_card',500);
await shot(p,'Kedua playbook sekaligus',500,'e_pb_dark',1600);
await shot(p,'Sesi 60 menit lewat Google Meet. Bisa',500,'e_bimbel_dark',1600);
await go(p,'booking-bimbel');await p.evaluate(()=>scrollTo(0,0));
await shot(p,'Booking bimbingan',500,'e_booking',2200);
await shot(p,'Butuh pendampingan',300,'e_premium',1200);
await p.close();
await p.close();p=await mk(3);await p.addStyleTag({content:'.hdr,.wafab,.sprog{visibility:hidden!important}'});const root=p.locator('.gfs').first();await root.scrollIntoViewIfNeeded();await p.waitForTimeout(1200);await root.screenshot({path:'cap/e_folders0.png'});
for(const [n,lbl] of [['1','GENESIS, 4 skill'],['2','CATALYST, 5 skill'],['3','NEXUS, 6 skill']]){const btn=p.locator(`button[aria-label="${lbl}"]`).first();await btn.scrollIntoViewIfNeeded();await btn.click({force:true});await p.waitForTimeout(1600);await root.screenshot({path:`cap/e_folders${n}.png`});await btn.click({force:true}).catch(()=>{});await p.waitForTimeout(900)}
// long home strip for scroll montage
p=await mk(2);await p.screenshot({path:'cap/full_home.jpg',type:'jpeg',quality:88,fullPage:true});
await b.close()})();
