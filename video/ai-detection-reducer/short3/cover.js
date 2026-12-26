// node cover.js <outdir> : two 3:4 reel covers (1080x1440) in the user's feed style.
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const spark=(x,y,r,s=1)=>`<svg style="position:absolute;left:${x}px;top:${y}px;transform:rotate(${r}deg) scale(${s})" width="110" height="110" viewBox="0 0 110 110" stroke="#FFA41B" stroke-width="13" stroke-linecap="round"><path d="M16 62L38 72M36 24L52 50M76 12L74 44"/></svg>`;
const swoosh=(y,w=700)=>`<svg style="position:absolute;left:${540-w/2}px;top:${y}px" width="${w}" height="50" viewBox="0 0 700 50" preserveAspectRatio="none"><path d="M10 38C190 12 460 6 690 22" fill="none" stroke="#FFA41B" stroke-width="14" stroke-linecap="round"/></svg>`;
const head=(y,t,fs=150)=>`<div class="h" style="top:${y}px;font-size:${fs}px"><span>${t}</span></div>`;
const pill=(y,t,fs=124)=>`<div class="h" style="top:${y}px;font-size:${fs}px"><span class="p">${t}</span></div>`;
const page=body=>`<!doctype html><meta charset="utf-8"><style>
@font-face{font-family:IN;font-weight:100 900;src:url(fonts/inter-variable-opsz.woff2)}
*{margin:0;padding:0;box-sizing:border-box}body{width:1080px;height:1440px;overflow:hidden;font-family:IN;color:#fff;
background:radial-gradient(900px 420px at 108% 74%,rgba(255,128,8,.75),transparent 70%),radial-gradient(800px 380px at -12% 24%,rgba(255,128,8,.5),transparent 70%),#0b0705}
.dots{position:absolute;width:300px;height:420px;background:radial-gradient(#ff8a1e 3px,transparent 4px) 0 0/30px 30px;opacity:.35}
.arc{position:absolute;border-radius:50%;border:7px solid #ff8a1e;box-shadow:0 0 50px 12px rgba(255,130,20,.65)}
.h{position:absolute;left:0;width:1080px;text-align:center;font-weight:900;letter-spacing:-.045em;line-height:1.08;white-space:nowrap}
.h span{display:inline-block;transform:skewX(-9deg);text-shadow:0 8px 26px rgba(0,0,0,.6)}
.h .p{color:#140a02;text-shadow:none;background:linear-gradient(180deg,#FFC23D,#FF8A12);border-radius:40px;padding:2px 44px 14px;box-shadow:0 18px 44px rgba(255,130,10,.35)}
</style><div class="dots" style="left:14px;top:40px"></div><div class="dots" style="right:14px;bottom:60px"></div>
<div class="arc" style="width:2200px;height:2200px;left:-1780px;top:-260px"></div><div class="arc" style="width:2200px;height:2200px;left:690px;top:800px"></div>
<div style="position:absolute;left:0;top:-200px"><div class="h" style="top:280px;font-size:58px;letter-spacing:-.02em">Research<span style="color:#FF9A1F;transform:none">Q.</span></div>${body}</div>`;
const A=page(head(390,'Tulisanmu',170)+pill(600,'Kelihatan AI?')+swoosh(780)+
`<div style="position:absolute;left:150px;top:880px;width:780px;background:#fff;border-radius:36px;padding:52px 56px;transform:rotate(-3deg);box-shadow:0 30px 70px rgba(0,0,0,.55);font:500 42px/1.75 'Liberation Serif',serif;color:#1b1b1d"><span style="background:#FFD24D">Di era digital seperti sekarang,</span><br><span style="background:#FFD24D">cepat, mudah, dan efisien.</span><br>Kesimpulannya, ...</div>`+
`<div style="position:absolute;left:760px;top:1090px;transform:rotate(-12deg);background:#fff;border:10px solid #E5352B;border-radius:28px;color:#E5352B;font:900 90px/1 IN;padding:18px 34px">AI?</div>`+
spark(60,480,-12,1.2)+spark(905,830,60)+`<svg style="position:absolute;left:110px;top:1255px;filter:drop-shadow(0 0 34px rgba(255,140,20,.6))" width="300" height="300" viewBox="0 0 300 300" fill="none" stroke-linecap="round"><circle cx="122" cy="122" r="92" fill="rgba(255,160,40,.14)" stroke="#FFA41B" stroke-width="30"/><path d="M192 192L270 270" stroke="#FFA41B" stroke-width="46"/><path d="M76 100C86 80 104 70 124 68" stroke="#fff" stroke-width="14"/></svg>`+
`<div style="position:absolute;left:470px;top:1360px;white-space:nowrap;transform:rotate(4deg);background:#fff;color:#140a02;border-radius:30px;font:900 74px/1 IN;letter-spacing:-.03em;padding:30px 42px 38px;box-shadow:0 20px 50px rgba(0,0,0,.5)">Cek <span style="color:#F57C00">5 polanya</span></div>`);
const B=page(`<div class="h" style="top:370px;font-size:240px"><span><b style="color:#FF9A1F;font-weight:900">5</b> Pola</span></div>`+head(630,'Tulisan AI',160)+pill(830,'Gampang Ditebak!',96)+swoosh(980,620)+
`<div style="position:absolute;left:230px;top:1100px;width:560px;background:#fff;border-radius:40px;padding:54px 56px;transform:rotate(-5deg);box-shadow:0 30px 70px rgba(0,0,0,.55)">`+[[440,1],[380,0],[450,1],[300,0]].map(([w,m])=>`<div style="width:${w}px;height:40px;border-radius:20px;margin:26px 0;background:${m?'#FFC93C':'#E4E2DF'}"></div>`).join('')+'</div>'+`<svg style="position:absolute;left:620px;top:1240px;filter:drop-shadow(0 0 34px rgba(255,140,20,.6))" width="300" height="300" viewBox="0 0 300 300" fill="none" stroke-linecap="round"><circle cx="122" cy="122" r="92" fill="rgba(255,160,40,.18)" stroke="#FF8A12" stroke-width="30"/><path d="M192 192L270 270" stroke="#FF8A12" stroke-width="46"/><path d="M76 100C86 80 104 70 124 68" stroke="#fff" stroke-width="14"/></svg>`+
spark(70,420,-12,1.2)+spark(900,590,55));
(async()=>{const out=process.argv[2],b=await chromium.launch(),p=await b.newPage({viewport:{width:1080,height:1440}});
 for(const[n,h]of[['A',A],['B',B]]){const f=path.join(__dirname,`.cover_${n}.html`);fs.writeFileSync(f,h);await p.goto('file://'+f);await p.evaluate(()=>Promise.all([document.fonts.load('900 40px IN'),...[...document.images].map(m=>m.decode())]));await p.screenshot({path:`${out}/cover_pola-ai_${n}.jpg`,type:'jpeg',quality:93});fs.unlinkSync(f)}await b.close()})();
