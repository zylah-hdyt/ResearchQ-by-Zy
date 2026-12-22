// node real.js : thumbnails with real AMOS and SmartPLS screenshots (see SOURCES.md)
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const win=(t,c,img,pos,st)=>`<div class="win" style="border-color:${c};${st}"><b style="background:${c}">${t}</b><div style="background:url(assets/${img}) ${pos} no-repeat #fff"></div></div>`;
const css=`@font-face{font-family:A;src:url(anton.woff2)}*{margin:0;padding:0;box-sizing:border-box}
body{width:1280px;height:720px;overflow:hidden;font-family:A;position:relative}
.h{position:absolute;left:0;width:1280px;text-align:center;white-space:nowrap;line-height:1}
.win{position:absolute;top:182px;width:608px;height:520px;border:8px solid;border-radius:20px;overflow:hidden;background:#fff;box-shadow:0 26px 54px rgba(0,0,0,.45);display:flex;flex-direction:column}
.win b{font-weight:400;color:#fff;font-size:58px;line-height:76px;height:76px;text-align:center;flex:none}.win div{flex:1}`;
const two=(a,b)=>win('CB-SEM · AMOS','#1747d6','cb_amos.png','left top/cover','left:22px;'+a)+win('PLS-SEM · SmartPLS','#f26a00','pls_smartpls.png','center/contain','right:22px;'+b);
const V={
 f_asli_salah_pilih:`<body style="background:#0b0d12"><div class="h" style="top:22px;font-size:128px;color:#ffd400">SALAH PILIH?</div>${two('transform:rotate(-1.5deg)','transform:rotate(1.5deg)')}</body>`,
 g_asli_pilih_mana:`<body style="background:#ffd400"><div class="h" style="top:28px;font-size:122px;color:#0c0c0f">PILIH YANG MANA?</div>${two('','')}</body>`};
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1280,height:720}}),tmp=path.join(__dirname,'_real.html');
 for(const [n,h] of Object.entries(V)){fs.writeFileSync(tmp,'<!doctype html><meta charset="utf-8"><style>'+css+'</style>'+h);await p.goto('file://'+tmp);await p.evaluate(()=>document.fonts.ready);await p.waitForLoadState('networkidle');
  await p.screenshot({path:path.join(__dirname,'../../out/sem/thumb_'+n+'.jpg'),quality:93});}
 fs.unlinkSync(tmp);await b.close();})();
