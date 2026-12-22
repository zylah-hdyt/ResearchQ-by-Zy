// node ui.js : thumbnails with app-window UI (illustrative SEM editors, no real product branding, no numbers)
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const BLUE='#1747d6',OR='#f26a00';
const ln=(x1,y1,x2,y2,w=3)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#2b2f38" stroke-width="${w}" marker-end="url(#m)"/>`;
const box=(x,y,t,c)=>`<rect x="${x}" y="${y}" width="62" height="40" rx="4" fill="#fff" stroke="${c}" stroke-width="3"/><text x="${x+31}" y="${y+27}" class="t">${t}</text>`;
const lat=(x,y,t,c)=>`<ellipse cx="${x}" cy="${y}" rx="58" ry="46" fill="${c}"/><text x="${x}" y="${y+11}" class="l">${t}</text>`;
// canvas 540x340: X1, X2 -> Y with three indicators each
function model(kind){const c=kind=='pls'?OR:BLUE,cb=kind=='cb';let s='';
 const L=[[195,85,'X1'],[195,255,'X2'],[cb?370:385,170,'Y']];
 for(const [x,y,n] of L.slice(0,2)){[-52,0,52].forEach((d,i)=>{const by=y+d-20,bx=cb?52:20;s+=box(bx,by,n.toLowerCase()+'.'+(i+1),c)+ln(x-58,y+d*.3,bx+66,y+d);
   if(cb)s+=`<circle cx="18" cy="${y+d}" r="16" fill="#fff" stroke="#2b2f38" stroke-width="2.5"/><text x="18" y="${y+d+5}" class="e">e</text>`+ln(34,y+d,49,y+d,2.5);});}
 [-70,0,70].forEach((d,i)=>{const bx=cb?456:474;s+=box(bx,170+d-20,'y.'+(i+1),c)+ln(cb?428:443,170+d*.3,bx-4,170+d);
   if(cb)s+=`<circle cx="534" cy="${170+d}" r="9" fill="#fff" stroke="#2b2f38" stroke-width="2.5"/>`+ln(525,170+d,520,170+d,2.5);});
 s+=ln(248,104,cb?312:330,cb?142:148,6)+ln(248,236,cb?312:330,cb?198:192,6);
 if(cb)s+=`<path d="M236 118Q290 170 236 222" fill="none" stroke="#2b2f38" stroke-width="3" marker-start="url(#m)" marker-end="url(#m)"/>`;
 for(const [x,y,n] of L)s+=lat(x,y,n,c);
 return `<svg viewBox="0 0 545 340" width="100%"><defs><marker id="m" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="11" markerHeight="11" markerUnits="userSpaceOnUse" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#2b2f38"/></marker></defs>${s}</svg>`;}
const icon=d=>`<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#4a5060" stroke-width="2">${d}</svg>`;
const tools=['<path d="M5 3l13 9-6 1-3 6z"/>','<ellipse cx="12" cy="12" rx="9" ry="7"/>','<rect x="4" y="6" width="16" height="12"/>','<path d="M4 20L20 4M11 4h9v9"/>'].map(icon).join('');
function win(kind,style){const c=kind=='pls'?OR:BLUE,m=kind=='pls'?['R²','AVE','HTMT']:['CFI','TLI','RMSEA'];
 return `<div class="win" style="${style}"><div class="bar" style="background:${c}"><i></i><i></i><i></i><b>${kind.toUpperCase()}-SEM</b></div>
 <div class="tb">${tools}<span style="background:${c}">▶ Calculate</span></div><div class="cv">${model(kind)}</div>
 <div class="st">${m.map(x=>`<em>${x}</em>`).join('')}</div></div>`;}
const css=`@font-face{font-family:A;src:url(anton.woff2)}*{margin:0;padding:0;box-sizing:border-box}
body{width:1280px;height:720px;overflow:hidden;font-family:A;position:relative}
.h{position:absolute;white-space:nowrap;line-height:1}
.win{position:absolute;width:600px;background:#f4f5f8;border-radius:18px;overflow:hidden;box-shadow:0 30px 60px rgba(0,0,0,.45)}
.bar{height:76px;display:flex;align-items:center;gap:11px;padding:0 20px;color:#fff}.bar i{width:15px;height:15px;border-radius:50%;background:rgba(255,255,255,.55)}
.bar b{font-weight:400;font-size:52px;margin-left:14px}
.tb{height:50px;background:#fff;border-bottom:2px solid #dde0e8;display:flex;align-items:center;gap:22px;padding:0 20px}
.tb span{margin-left:auto;color:#fff;font:700 20px Arial,sans-serif;padding:7px 16px;border-radius:7px}
.cv{padding:14px 22px;height:350px;background:radial-gradient(#cfd3de 1.3px,transparent 1.6px) 0 0/22px 22px #fbfbfd}
.st{height:58px;background:#fff;border-top:2px solid #dde0e8;display:flex;align-items:center;gap:14px;padding:0 20px}
.st em{font:700 24px Arial,sans-serif;color:#2b2f38;background:#eef0f5;border-radius:6px;padding:6px 16px}
svg .t{font:700 17px Arial,sans-serif;text-anchor:middle;fill:#2b2f38}svg .l{font:700 32px Arial,sans-serif;text-anchor:middle;fill:#fff}svg .e{font:700 15px Arial,sans-serif;text-anchor:middle;fill:#2b2f38}`;
const V={
 d_ui_salah_pilih:`<body style="background:#0b0d12"><div class="h" style="left:0;width:1280px;text-align:center;top:22px;font-size:128px;color:#ffd400">SALAH PILIH?</div>
  ${win('cb','left:28px;top:178px;transform:rotate(-1.5deg)')}${win('pls','right:28px;top:178px;transform:rotate(1.5deg)')}</body>`,
 e_ui_pilih_mana:`<body style="background:#ffd400"><div class="h" style="left:0;width:1280px;text-align:center;top:28px;font-size:122px;color:#0c0c0f">PILIH YANG MANA?</div>
  ${win('cb','left:28px;top:178px')}${win('pls','right:28px;top:178px')}</body>`};
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1280,height:720}}),tmp=path.join(__dirname,'_ui.html');
 for(const [n,h] of Object.entries(V)){fs.writeFileSync(tmp,'<!doctype html><meta charset="utf-8"><style>'+css+'</style>'+h);await p.goto('file://'+tmp);await p.evaluate(()=>document.fonts.ready);
  await p.screenshot({path:path.join(__dirname,'../../out/sem/thumb_'+n+'.jpg'),quality:93});}
 fs.unlinkSync(tmp);await b.close();})();
