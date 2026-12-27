// node thumb.js : two 1280x720 thumbnails to out/stop-using-ai/ (black, slanted heavy headline, one yellow slab, two prompts)
const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),T='../thumb-sem/',I='../assets/icons/color/';
const css=`@font-face{font-family:I;src:url(${T}inter800.woff2);font-weight:800}@font-face{font-family:I;src:url(${T}inter800i.woff2);font-weight:800;font-style:italic}@font-face{font-family:I;src:url(${T}inter600.woff2);font-weight:600}
*{margin:0;box-sizing:border-box}body{width:1280px;height:720px;overflow:hidden;position:relative;background:#0a0a0a;font-family:I;color:#fff}.a{position:absolute}
.h{font-weight:800;font-style:italic;letter-spacing:-.06em;line-height:1;white-space:nowrap}.slab{background:#FFD21F;color:#0a0a0a;padding:6px 38px 16px 26px;transform:skewX(-8deg)}
.q{width:560px;border-radius:30px;padding:0 34px;height:132px;display:flex;align-items:center;gap:24px;font-weight:600;font-size:52px;letter-spacing:-.045em;white-space:nowrap}
.t{width:112px;height:112px;border-radius:28px;background:#fff;display:flex;align-items:center;justify-content:center}.t img{width:70px;height:70px}`;
const V={a:['You ask','it wrong',152],b:['Ask it','better',196]};
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1280,height:720}}),tmp=path.join(__dirname,'_t.html');
for(const [k,[x,y,s]] of Object.entries(V)){fs.writeFileSync(tmp,`<!doctype html><meta charset="utf-8"><style>${css}</style>
<div class="a" style="inset:0;top:34px"><div class="a h" style="left:52px;top:${330-s*1.05}px;font-size:${s}px">${x}</div><div class="a h slab" style="left:46px;top:346px;font-size:${s}px">${y}</div>
<div class="a t" style="left:690px;top:70px;background:#D97757"><img src="${I}claude-icon.svg" style="filter:brightness(0) invert(1)"></div><div class="a t" style="left:822px;top:70px"><img src="${I}openai-icon.svg"></div>
<div class="a q" style="left:690px;top:236px;background:#262626;color:#a8a8a8">Write my essay</div><svg class="a" style="left:670px;top:236px" width="600" height="132"><path d="M34 78Q210 58 420 60" stroke="#FF3B30" stroke-width="16" fill="none" stroke-linecap="round"/></svg>
<div class="a q" style="left:690px;top:404px;background:#fff;color:#0a0a0a;height:176px;white-space:normal;line-height:1.08;font-size:60px;font-weight:800">Find the holes in my argument</div></div>`);
await p.goto('file://'+tmp);await p.evaluate(()=>document.fonts.ready);await p.waitForLoadState('networkidle');await p.screenshot({path:path.join(__dirname,`../../out/stop-using-ai/thumbnail_${k}.jpg`),quality:94})}
fs.unlinkSync(tmp);await b.close()})();
