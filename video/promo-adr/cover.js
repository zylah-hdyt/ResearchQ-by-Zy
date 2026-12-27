// node cover.js <outdir> : a 9:16 cover and its 3:4 cut, key content inside the 3:4 grid crop (y 240..1680). Upright type only.
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const card=(x,label,v,c1,c2)=>`<div style="position:absolute;left:${x}px;top:850px;width:452px;height:430px;border-radius:48px;background:linear-gradient(170deg,${c1},${c2});color:#fff;text-align:center">
<div style="margin:40px auto 0;width:300px;border-radius:60px;background:rgba(255,255,255,.92);color:#10131f;font:800 52px/96px IN">${label}</div>
<div style="font:900 ${v.length>3?164:196}px/250px IN;letter-spacing:-.06em">${v}</div></div>`;
// the user's reel cover look, as in ../promo-researchq/cover.js: near-black, orange glow, dot corners, rings, burst strokes
const spark=(x,y,r,s=1)=>`<svg style="position:absolute;left:${x}px;top:${y}px;transform:rotate(${r}deg) scale(${s})" width="110" height="110" viewBox="0 0 110 110" stroke="#FFA41B" stroke-width="13" stroke-linecap="round"><path d="M16 62L38 72M36 24L52 50M76 12L74 44"/></svg>`;
const page=`<!doctype html><meta charset="utf-8"><style>
@font-face{font-family:IN;font-weight:100 900;src:url(fonts/inter-variable-opsz.woff2)}
*{margin:0;padding:0;box-sizing:border-box}body{width:1080px;height:1920px;overflow:hidden;font-family:IN;color:#fff;
background:radial-gradient(900px 520px at 108% 72%,rgba(255,128,8,.72),transparent 70%),radial-gradient(800px 480px at -12% 24%,rgba(255,128,8,.5),transparent 70%),#0b0705}
.dots{position:absolute;width:300px;height:420px;background:radial-gradient(#ff8a1e 3px,transparent 4px) 0 0/30px 30px;opacity:.35}
.arc{position:absolute;border-radius:50%;border:7px solid #ff8a1e;box-shadow:0 0 50px 12px rgba(255,130,20,.65)}
.c{position:absolute;left:0;width:1080px;text-align:center;white-space:nowrap;text-shadow:0 8px 26px rgba(0,0,0,.6)}
</style><div class="dots" style="left:14px;top:40px"></div><div class="dots" style="right:14px;bottom:60px"></div>
<div class="arc" style="width:2600px;height:2600px;left:-2500px;top:-300px"></div><div class="arc" style="width:2600px;height:2600px;left:990px;top:300px"></div>
<div class="c" style="top:290px;font:900 58px IN;letter-spacing:-.02em">Research<span style="color:#FF9A1F">Q.</span></div>
<div class="c" style="top:400px;font:900 126px/1.1 IN;letter-spacing:-.05em">Tulisanmu kena</div>
<div class="c" style="top:566px;text-shadow:none"><span style="display:inline-block;background:linear-gradient(180deg,#FFC23D,#FF8A12);color:#140a02;border-radius:40px;padding:10px 46px 22px;box-shadow:0 18px 44px rgba(255,130,10,.35);font:900 140px/1.1 IN;letter-spacing:-.05em">detektor AI?</span></div>
<svg style="position:absolute;left:190px;top:752px" width="700" height="50" viewBox="0 0 700 50"><path d="M10 38C190 12 460 6 690 22" fill="none" stroke="#FFA41B" stroke-width="14" stroke-linecap="round"/></svg>
${card(60,'Sebelum','67%','#F0352B','#B80F0F')}${card(568,'Sesudah','5,6%','#17B957','#057A36')}
<svg style="position:absolute;left:478px;top:1010px" width="124" height="124" viewBox="0 0 124 124"><circle cx="62" cy="62" r="60" fill="#FF9A1F" stroke="#fff" stroke-width="5"/><path d="M32 62H88M66 38L90 62L66 86" fill="none" stroke="#140a02" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/></svg>
${spark(20,462,-12,1.1)}${spark(950,776,60)}
<div class="c" style="top:1320px;font:600 34px IN;color:#d9c9bd">Satu kali uji di ZeroGPT, hasil bisa beda</div>
<div class="c" style="top:1460px;font:850 78px/1.15 IN;letter-spacing:-.04em">Cara lengkapnya</div>
<div class="c" style="top:1566px;display:flex;justify-content:center;align-items:center;gap:22px;font:850 78px IN;letter-spacing:-.04em"><img src="../assets/icons/color/youtube-icon.svg" style="width:96px">di YouTube</div>`;
(async()=>{const out=process.argv[2],b=await chromium.launch(),p=await b.newPage({viewport:{width:1080,height:1920}});
 for(const[n,h]of[['oranye',page]]){const f=path.join(__dirname,`.cover_${n}.html`);fs.writeFileSync(f,h);await p.goto('file://'+f);await p.evaluate(()=>Promise.all([document.fonts.load('900 40px IN'),...[...document.images].map(m=>m.decode())]));await p.screenshot({path:`${out}/cover_adr_${n}.jpg`,type:'jpeg',quality:93});await p.screenshot({path:`${out}/cover_adr_${n}_3x4.jpg`,type:'jpeg',quality:93,clip:{x:0,y:250,width:1080,height:1440}});fs.unlinkSync(f)}await b.close()})();
