// usage: node screc.js <clipname>   (scripts defined in CLIPS)
const {chromium}=require('playwright');const fs=require('fs');
const BASE='https://researchqofficial.netlify.app/?lang=id';
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function smooth(p,to,ms){await p.evaluate(([to,ms])=>new Promise(res=>{const y0=scrollY,t0=performance.now();const e=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;(function f(){const k=Math.min(1,(performance.now()-t0)/ms);scrollTo({top:y0+(to-y0)*e(k),behavior:'instant'});k<1?requestAnimationFrame(f):res()})()}),[to,ms])}
async function yOf(p,sel,off=0){return p.evaluate(([s,o])=>{const e=typeof s==='string'&&s.startsWith('text=')?[...document.querySelectorAll('h1,h2,h3,p,span,div,a,button')].find(x=>x.childElementCount<4&&x.textContent.includes(s.slice(5))):document.querySelector(s);return Math.round(e.getBoundingClientRect().top+scrollY+o)},[sel,off])}
const taps=[];let T0=0;
async function tap(p,loc){const b=await loc.boundingBox();taps.push({t:(Date.now()-T0)/1000,x:(b.x+b.width/2)*2.5,y:(b.y+b.height/2)*2.5});await loc.click({force:true})}
async function lin(p,to,pxs){await p.evaluate(([to,v])=>new Promise(res=>{const y0=scrollY,D=to-y0,T=Math.abs(D)/v+0.6,t0=performance.now();
 const pos=s=>{const r=0.6;if(s<r)return v*s*s/(2*r);if(s>T-r){const u=T-s;return Math.abs(D)-v*u*u/(2*r)}return v*r/2+v*(s-r)};
 (function f(){const s=Math.min(T,(performance.now()-t0)/1000);scrollTo({top:y0+Math.sign(D)*pos(s),behavior:'instant'});s<T?requestAnimationFrame(f):res()})()}),[to,pxs])}
async function slowAll(p,pxs){const H=await p.evaluate(()=>document.documentElement.scrollHeight-innerHeight);await sleep(800);await lin(p,H,pxs);await sleep(800)}
const CLIPS={
 home:async p=>{await p.evaluate(()=>scrollTo(0,790));await sleep(1500);await lin(p,19300,420);await sleep(1200)},
 carousel:async p=>{await p.evaluate(()=>scrollTo(0,1880));await sleep(1500);
   const c=p.locator('#shw-0').getByText('Regresi Berganda',{exact:true}).first();await tap(p,c);await sleep(2200);
   const nx=p.locator('#jasa-layanan button[aria-label*="erikut"], #jasa-layanan button[aria-label*="ext"]').first();
   for(let i=0;i<3;i++){try{await tap(p,nx)}catch(e){await p.evaluate(()=>{const s=document.querySelector('#shw-0').parentElement;s.scrollBy({left:s.clientWidth,behavior:'smooth'})})}await sleep(1800)}},
 folders:async p=>{const y=await p.evaluate(()=>{const e=document.querySelector('.gfs');return e.getBoundingClientRect().top+scrollY-250});await p.evaluate(y=>scrollTo(0,y-500),y);await sleep(1000);await smooth(p,y,1200);await sleep(800);
   for(const n of ['GENESIS, 4 skill','CATALYST, 5 skill']){const b=p.locator(`button[aria-label="${n}"]`).first();await b.scrollIntoViewIfNeeded().catch(()=>{});await sleep(600);await tap(p,b);await sleep(2600);await p.keyboard.press('Escape');await sleep(900)}},
 aisys:async p=>slowAll(p,520),
 katalog:async p=>slowAll(p,520),
 booking:async p=>slowAll(p,450),
 olah:async p=>slowAll(p,450),
};
(async()=>{const name=process.argv[2];const b=await chromium.launch({args:['--force-device-scale-factor=2.5']});const ctx=await b.newContext({viewport:{width:432,height:768},deviceScaleFactor:2.5,isMobile:true,hasTouch:true});const p=await ctx.newPage();
 const hash=(name==='intro'?null:process.argv[3])||({aisys:'ai-system',katalog:'katalog',booking:'booking-bimbel',olah:'olah-data'})[name]||'beranda';const intro=name==='intro';if(!intro){await p.goto(BASE+'#'+hash,{waitUntil:'load',timeout:60000});await sleep(+(process.argv[4]||3000));}
 const cdp=await ctx.newCDPSession(p);const fr=[];cdp.on('Page.screencastFrame',async f=>{fr.push({d:f.data,ts:f.metadata.timestamp});cdp.send('Page.screencastFrameAck',{sessionId:f.sessionId}).catch(()=>{})});
 await cdp.send('Page.startScreencast',{format:'jpeg',quality:92,maxWidth:1080,maxHeight:1920,everyNthFrame:1});T0=Date.now();if(intro){await p.goto(BASE+'#beranda',{waitUntil:'commit'});await sleep(+(process.argv[3]||9000))}
 if(!intro)await CLIPS[name](p,{smooth,yOf,tap,sleep});await sleep(300);await cdp.send('Page.stopScreencast');
 const dir=`rec/${name}`;fs.rmSync(dir,{recursive:true,force:true});fs.mkdirSync(dir,{recursive:true});
 const t0=fr[0].ts,dur=fr[fr.length-1].ts-t0;let j=0,n=0;for(let k=0;k<=dur*30;k++){const tt=t0+k/30;while(j<fr.length-1&&fr[j+1].ts<=tt)j++;fs.writeFileSync(`${dir}/${String(++n).padStart(4,'0')}.jpg`,Buffer.from(fr[j].d,'base64'))}
 const offs=(fr[0].ts*1000-T0)/1000;fs.writeFileSync(`${dir}/meta.json`,JSON.stringify({frames:n,raw:fr.length,dur,taps:taps.map(x=>({...x,t:x.t-offs}))}));
 console.log(name,'raw',fr.length,'dur',dur.toFixed(2),'fps',(fr.length/dur).toFixed(1),'out',n);await b.close()})();
