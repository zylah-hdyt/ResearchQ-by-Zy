// node cover.js <outdir> : two 9:16 covers, key content inside the 3:4 grid crop (y 240..1680). Upright type only.
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const card=(x,label,v,c1,c2)=>`<div style="position:absolute;left:${x}px;top:850px;width:452px;height:430px;border-radius:48px;background:linear-gradient(170deg,${c1},${c2});color:#fff;text-align:center">
<div style="margin:40px auto 0;width:300px;border-radius:60px;background:rgba(255,255,255,.92);color:#10131f;font:800 52px/96px IN">${label}</div>
<div style="font:900 ${v.length>3?164:196}px/250px IN;letter-spacing:-.06em">${v}</div></div>`;
const page=(bg,ink,note)=>`<!doctype html><meta charset="utf-8"><style>
@font-face{font-family:IN;font-weight:100 900;src:url(fonts/inter-variable-opsz.woff2)}
*{margin:0;padding:0;box-sizing:border-box}body{width:1080px;height:1920px;overflow:hidden;font-family:IN;background:${bg};color:${ink}}
.c{position:absolute;left:0;width:1080px;text-align:center;white-space:nowrap}
</style>
<div class="c" style="top:300px;font:700 36px IN">@researchq.id</div>
<div class="c" style="top:400px;font:900 126px/1.1 IN;letter-spacing:-.05em">Tulisanmu kena</div>
<div class="c" style="top:566px"><span style="display:inline-block;background:#FFD60A;color:#10131f;border-radius:40px;padding:10px 46px 22px;font:900 140px/1.1 IN;letter-spacing:-.05em">detektor AI?</span></div>
${card(60,'Sebelum','67%','#F0352B','#B80F0F')}${card(568,'Sesudah','5,6%','#17B957','#057A36')}
<svg style="position:absolute;left:478px;top:1010px" width="124" height="124" viewBox="0 0 124 124"><circle cx="62" cy="62" r="60" fill="#fff" stroke="#10131f" stroke-width="4"/><path d="M32 62H88M66 38L90 62L66 86" fill="none" stroke="#10131f" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/></svg>
<div class="c" style="top:1320px;font:600 34px IN;color:${note}">Satu kali uji di ZeroGPT, hasil bisa beda</div>
<div class="c" style="top:1460px;font:850 78px/1.15 IN;letter-spacing:-.04em">Cara lengkapnya</div>
<div class="c" style="top:1566px;display:flex;justify-content:center;align-items:center;gap:22px;font:850 78px IN;letter-spacing:-.04em"><img src="../assets/icons/color/youtube-icon.svg" style="width:96px">di YouTube</div>`;
(async()=>{const out=process.argv[2],b=await chromium.launch(),p=await b.newPage({viewport:{width:1080,height:1920}});
 for(const[n,h]of[['terang',page('linear-gradient(170deg,#FFF3D6,#FFE4D9 55%,#FDF1F6)','#10131f','#5b6070')],['hitam',page('#000','#fff','#b9bdc9')]]){const f=path.join(__dirname,`.cover_${n}.html`);fs.writeFileSync(f,h);await p.goto('file://'+f);await p.evaluate(()=>Promise.all([document.fonts.load('900 40px IN'),...[...document.images].map(m=>m.decode())]));await p.screenshot({path:`${out}/cover_adr_${n}.jpg`,type:'jpeg',quality:93});fs.unlinkSync(f)}await b.close()})();
