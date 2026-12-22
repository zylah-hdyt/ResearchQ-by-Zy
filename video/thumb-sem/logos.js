// node logos.js : style2 layout with the real software logos (see SOURCES.md)
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const shot=(f,x,y,w,h,pos='center')=>`<div class="card" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;background-image:url(assets/${f});background-position:${pos}"></div>`;
const note=(x,y,w,t,s)=>`<div class="card note" style="left:${x}px;top:${y}px;width:${w}px"><b>${t}</b><span>${s}</span></div>`;
const wall=`<div class="wall">${shot('cb_amos.png',470,-70,470,300,'left top')}${shot('pls_report.png',970,-20,440,290)}${shot('cbsem_editor.webp',-90,500,480,300)}
 ${shot('pls_smartpls.png',960,520,420,290)}${shot('cbsem_editor.webp',930,270,460,230)}
 ${note(-20,20,390,'Uji model','Outer model · Inner model · Bootstrapping')}${note(410,590,510,'Evaluasi model struktural','R² · f² · Q² · Path coefficient')}${note(40,200,330,'Goodness of fit','CFI · TLI · RMSEA · Chi-square')}</div>`;
// white path-diagram glyph, the "logo" of each method
const glyph=cb=>`<svg viewBox="0 0 200 200" width="190" height="190" fill="#fff" stroke="#fff" stroke-width="9" stroke-linecap="round">
 <path d="M52 52L138 92M52 148L138 108" fill="none"/>${cb?'<path d="M34 76Q4 100 34 124" fill="none"/>':''}<circle cx="46" cy="48" r="28"/><circle cx="46" cy="152" r="28"/><circle cx="152" cy="100" r="36"/></svg>`;
const icon=(t,cls,x,y,r)=>`<div class="icon ${cls}" style="left:${x}px;top:${y}px;transform:rotate(${r}deg)"><img src="assets/${cls=='cb'?'logo_amos':'logo_smartpls'}.png"><b>${t}</b></div>`;
const css=`@font-face{font-family:I;src:url(inter800.woff2);font-weight:800}@font-face{font-family:I;src:url(inter800i.woff2);font-weight:800;font-style:italic}@font-face{font-family:I;src:url(inter600.woff2);font-weight:600}
*{margin:0;padding:0;box-sizing:border-box}body{width:1280px;height:720px;overflow:hidden;position:relative;font-family:I;background:#f6f1ec}
.wall{position:absolute;inset:0;transform:rotate(-4deg) scale(1.06)}
.card{position:absolute;border-radius:22px;background-color:#fff;background-size:cover;box-shadow:0 14px 34px rgba(80,50,30,.16);opacity:.42;filter:blur(1px)}
.note{padding:26px 30px;opacity:.7}.note b{display:block;font-size:30px;font-weight:800;color:#2a2522}.note span{display:block;margin-top:10px;font-size:19px;font-weight:600;color:#e8641f}
.veil{position:absolute;inset:0;background:radial-gradient(ellipse 66% 58% at 52% 50%,rgba(247,242,237,.86),rgba(247,242,237,.34))}
.icon{position:absolute;width:312px;height:312px;border-radius:72px;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#fff;box-shadow:0 30px 50px rgba(60,30,10,.30),inset 0 3px 0 rgba(255,255,255,.35),inset 0 -8px 18px rgba(0,0,0,.12)}
.icon b{font-size:66px;line-height:1;font-weight:800;letter-spacing:-.02em;margin-top:-6px}
.cb{background:#00b140}.cb img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;border-radius:72px;transform:translateY(-22px) scale(1.06)}.cb{overflow:hidden}.pls{background:#fff}.pls img{width:262px;margin-top:-44px}
.icon b{position:absolute;left:50%;bottom:20px;transform:translateX(-50%);white-space:nowrap;font-size:40px;padding:8px 22px 10px;border-radius:40px;background:#14110f;margin:0;letter-spacing:0}
.vs{position:absolute;left:370px;top:206px;width:160px;height:160px;border-radius:50%;background:#14110f;border:11px solid #fff;color:#fff;font-size:66px;font-weight:800;line-height:134px;text-align:center;box-shadow:0 16px 30px rgba(0,0,0,.28)}
.h{position:absolute;left:592px;font-weight:800;line-height:1;letter-spacing:-.055em;white-space:nowrap}`;
const V={m_bedanya_apa_logo_asli:['Bedanya','Apa?',160]};
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1280,height:720}}),tmp=path.join(__dirname,'_m.html');
 for(const [n,[a,c,s]] of Object.entries(V)){fs.writeFileSync(tmp,`<!doctype html><meta charset="utf-8"><style>${css}</style>${wall}<div class="veil"></div>
  ${icon('CB-SEM','cb',54,48,-5)}${icon('PLS-SEM','pls',236,364,5)}<div class="vs">VS</div>
  <div class="h" style="top:${360-s*1.02}px;font-size:${s}px;color:#1c1917">${a}</div><div class="h" style="top:360px;font-size:${s}px;font-style:italic;color:#f26419">${c}</div>`);
  await p.goto('file://'+tmp);await p.evaluate(()=>document.fonts.ready);await p.waitForLoadState('networkidle');
  await p.screenshot({path:path.join(__dirname,'../../out/sem/thumb_'+n+'.jpg'),quality:93});}
 fs.unlinkSync(tmp);await b.close();})();
