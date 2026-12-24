// Pieces for this film: real pages that scroll to a measured phrase, a PDF viewer, a word processor, a spreadsheet.
window.LOC='id-ID';
RC.gh_id.batas=[[375,2958,420,32]];
Object.assign(MENUS,{Word:'File Edit View Insert Format Tools Window Help',Preview:'File Edit View Go Tools Window Help',Reminders:'File Edit View Window Help'});
const SRC='Source: github.com/Imbad0202/academic-research-skills';
// steps: [time, phrase key or [x,y,w,h], zoom, time of the marker or 0]. The page scrolls so the phrase sits in view and the camera goes there.
function real(kind,o,name,img,steps){const R=RC[img],s=o.w/R.W,ch=64,view=o.h-ch,H=R.H*s;let cur=0;const a=[],cam=[];let m='';
 for(const[t,k,z,hl,off=.42]of steps){const r=typeof k=='string'?R[k]:[k];if(!r)throw new Error('no rect '+k);const y=r[0][1]*s,to=cl(y-view*off,0,Math.max(0,H-view));if(Math.abs(to-cur)>4){a.push(`my ${t.toFixed(2)} .9 ${(cur-to).toFixed(1)}`);cur=to}
  if(hl)m+=r.map((q,i)=>mark((q[0]*s-5).toFixed(1),(q[1]*s-3).toFixed(1),(q[2]*s+10).toFixed(1),(q[3]*s+6).toFixed(1),hl+i*.3)).join('');
  if(z)cam.push([t,o.x+(r[0][0]+Math.min(r[0][2],700)/2)*s,o.y+ch+y-cur+10,z,1])}
 o=Object.assign({open:-1,scroll:a.join(';')},o);
 if(kind=='web')return{win:safari(o,name,img+'.jpg',m),cam};
 return{win:Object.assign({app:'finder'},o,{html:`<div style="position:absolute;left:0;top:0;right:0;height:64px;background:#F4F4F6;border-bottom:1px solid #D9D9DE;z-index:3;${fl}justify-content:center;font:600 21px IN">${name}<span style="position:absolute;right:22px;${fl}gap:22px">${sv(G.share,24)}${sv(G.pen,24)}${sv(G.search,24)}</span></div><div style="position:absolute;left:0;right:0;top:64px;bottom:0;overflow:hidden;background:#fff"><div a="${o.scroll}" style="position:relative"><img src="shots/${img}.jpg" style="width:${o.w}px;display:block">${m}</div></div>`}),cam}}
const web=(o,img,steps,url='github.com/Imbad0202/academic-research-skills')=>real('web',o,url,img,steps);
const pdf=(o,name,img,steps)=>real('pdf',o,name,img,steps);
// word processor
const doc=(o,name,inner,p=70)=>Object.assign({app:'finder'},o,{html:`<div style="position:absolute;inset:0;background:#E6E7EC"><div style="position:absolute;left:0;right:0;top:0;height:64px;background:#F7F7F9;font:600 21px/64px IN;text-align:center">${name}</div><div style="position:absolute;left:0;right:0;top:64px;height:54px;background:#F7F7F9;border-bottom:1px solid #D5D5DA;${fl}justify-content:center;gap:30px;font:500 21px IN;color:#4A4A4F"><span>Times</span><span>12</span><b>B</b><i>I</i><u>U</u>${sv('<path d="M4 6h16M4 12h16M4 18h10"/>',24)}${sv('<path d="M4 6h16M7 12h10M5 18h14"/>',24)}${sv(G.chat,23)}</div>
 <div style="position:absolute;left:${p}px;right:${p}px;top:148px;bottom:0;background:#fff;box-shadow:0 3px 16px rgba(0,0,0,.14);padding:54px 66px;overflow:hidden;font-family:SS,serif;font-size:29px;line-height:1.55;color:#1D1D1F">${inner}</div></div>`});
const H1=t=>`<div style="font-size:40px;line-height:1.25;font-weight:700;text-align:center;margin-bottom:26px">${t}</div>`;
// spreadsheet: cols [[title,width]], rows of cells
const sheet=(o,name,cols,rows,extra='')=>Object.assign({app:'finder'},o,{html:`<div style="position:absolute;inset:0;background:#fff"><div style="height:64px;background:#F4F6F4;border-bottom:1px solid #D5DAD5;font:600 21px/64px IN;text-align:center">${name}</div><div style="display:flex;background:#1F7A4A;color:#fff;font:600 23px/54px IN">${cols.map(([t,q])=>`<div style="width:${q}px;padding:0 20px;white-space:nowrap">${t}</div>`).join('')}</div>${rows.map(([cells,at='',st=''])=>`<div ${at} style="display:flex;border-bottom:1px solid #E1E5E2;font:400 24px/60px IN;height:61px;${st}">${cells.map((c,i)=>`<div style="width:${cols[i][1]}px;padding:0 20px;white-space:nowrap;border-right:1px solid #E1E5E2">${c}</div>`).join('')}</div>`).join('')}${extra}</div>`});
const mid=(y,size,txt,t,o={},st='')=>big(0,y,size,vw(txt,t,Object.assign({step:.11,b:740},o)),'width:1920px;text-align:center;'+st);
const line=(x,y,size,txt,t,o={},st='')=>big(x,y,size,vw(txt,t,Object.assign({step:.1,b:720},o)),st);
const shade=(o=.3,at='')=>`<div class="sd" style="position:absolute;left:-400px;top:-300px;width:2800px;height:1800px;background:rgba(6,10,18,${o})" ${at}></div>`;
const out=(t,html,k='up')=>`<div x="${k} ${t} .35">${html}</div>`;
const ok=(s,t,c='#1E9E5A')=>`<span style="display:inline-flex;vertical-align:middle" a="pop ${(+t).toFixed(2)} .35 .3">${sv(G.check,s,c,3)}</span>`;
const no=(s,t,c='#D0452F')=>`<span style="display:inline-flex;vertical-align:middle" a="pop ${(+t).toFixed(2)} .35 .3">${sv(G.x,s,c,3)}</span>`;
// the Claude spark sits under the latest reply, turning while it streams
const tail=inner=>{const m=[...inner.matchAll(/<div class="ser"[^>]*?a="up ([\d.]+)/g)].pop();return m?`<div style="margin-top:-6px;width:38px" a="pop ${(+m[1]+.2).toFixed(2)} .35 .4">${ic('claude-icon',38)}</div>`:''};
const chat=(o,inner,ph='Reply…',on='Bab 2 skripsi')=>claude(o,on,`<div style="position:absolute;left:54px;right:54px;top:66px;bottom:170px;overflow:hidden">${inner}${tail(inner)}</div><div style="position:absolute;left:24px;top:16px;${fl}gap:6px;font:500 19px IN;color:#3D3D3A">${on}${sv(G.dn,17)}</div>`+composer(54,o.h-158,o.w-290-108,ph[0]=='<'?ph:`<span style="color:#9A988F">${ph}</span>`));
const bub=(t,at)=>`<div style="display:flex;justify-content:flex-end;margin-bottom:24px"><div style="background:${K.bub};border-radius:22px;padding:17px 24px;font:400 26px/1.4 IN;max-width:78%" a="up ${(+at).toFixed(2)} .4 26">${t}</div></div>`;
const say=(t,at,s=28)=>`<div class="ser" style="font-size:${s}px;line-height:1.48;margin-bottom:26px;color:${K.ink}" a="up ${(+at).toFixed(2)} .2 8">${/[<&]/.test(t)?t:typ(t,+at+.05,75)}</div>`;
const folder=(x,y,s,n,at,fs=30)=>`<div style="position:absolute;left:${x}px;top:${y}px;width:${s}px;text-align:center" a="pop ${at.toFixed(2)} .4 .5"><div style="${fl}justify-content:center">${FOLD(s*.8)}</div><div style="font:600 ${fs}px/1.2 IN;letter-spacing:-.02em;margin-top:8px">${n}</div></div>`;
const FOLD=s=>`<svg width="${s}" height="${s*.8}" viewBox="0 0 100 80"><defs><linearGradient id="fo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7CCBFA"/><stop offset="1" stop-color="#3FA2EE"/></linearGradient></defs><path d="M4 12a7 7 0 017-7h24c3 0 5 1 7 3l4 4h43a7 7 0 017 7v48a8 8 0 01-8 8H12a8 8 0 01-8-8z" fill="#2E8FDD"/><path d="M4 26a6 6 0 016-6h80a6 6 0 016 6v41a8 8 0 01-8 8H12a8 8 0 01-8-8z" fill="url(#fo)"/></svg>`;
const tag=(t,c,b)=>`<span style="display:inline-block;background:${b};color:${c};border-radius:12px;font:600 22px/38px IN;padding:0 14px">${t}</span>`;
const R0=['Contoh, A. (2023). Kecerdasan buatan di kelas. <i>Jurnal Contoh</i>, 5(1), 12-27.','Misal, B., & Umpama, C. (2022). Belajar mandiri di era digital. <i>Jurnal Contoh</i>, 4(2), 33-48.','Ibarat, D. (2024). Mahasiswa dan chatbot. <i>Jurnal Contoh</i>, 6(3), 70-85.','Andai, E. (2021). Literasi AI di kampus. <i>Jurnal Contoh</i>, 3(1), 1-16.','Kira, F. (2023). Umpan balik otomatis. <i>Jurnal Contoh</i>, 5(2), 41-59.'];
const topik='Pengaruh penggunaan AI terhadap kemandirian belajar mahasiswa';
