// Claude web UI recreated from official material: composer and tool rows from assets.claude.com demo videos,
// Settings from the screenshot in claude.com/resources/articles/skills, menu names from the Help Center.
const C={bg:'#FAF9F5',side:'#F4F3EE',line:'#E6E4DB',ink:'#141413',mute:'#73726C',bubble:'#F0EEE6',send:'#C6613F',blue:'#2C84DB'};
const sv=(d,s=34,c=C.mute,w=1.8,st='')=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" style="flex:none;${st}">${d}</svg>`;
const IC={plus:'<path d="M12 5v14M5 12h14"/>',ff:'<path d="M3.5 7l7 5-7 5zM12.5 7l7 5-7 5z"/>',mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0013 0M12 17.5V21"/>',up:'<path d="M12 19V5M6 11l6-6 6 6"/>',dn:'<path d="M6 9l6 6 6-6"/>',rt:'<path d="M9 6l6 6-6 6"/>',
 doc:'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',chat:'<path d="M4 5h16v11H9l-5 4z"/>',box:'<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M4 10h16"/>',shapes:'<circle cx="8" cy="16" r="4"/><path d="M13 20h7v-7h-7zM12 3l4 7H8z"/>',plug:'<path d="M9 3v5M15 3v5M6 8h12v4a6 6 0 01-12 0zM12 18v3"/>',search:'<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/>',dl:'<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>',dots:'<path d="M5 12h.01M12 12h.01M19 12h.01"/>'};
const txt=(x,y,t,size=30,st='',at='')=>box(x,y,0,0,`font:400 ${size}px/1.3 IN;white-space:nowrap;${st}`,at,t);
const win=(x,y,w_,h,inner,{at='',bg=C.bg,r=26}={})=>box(x,y,w_,h,`background:${bg};border-radius:${r}px;overflow:hidden;color:${C.ink};box-shadow:0 40px 90px rgba(30,20,10,.28),0 0 0 1.5px rgba(0,0,0,.07)`,at,inner);
window.LOC='id-ID';
// prompt box: body is HTML; h grows with it
const prompt=(x,y,w_,h,body,{model='Sonnet 5.6',size=34,at='',files=''}={})=>box(x,y,w_,h,`background:#fff;border-radius:30px;border:1.5px solid ${C.line};box-shadow:0 14px 44px rgba(30,20,10,.10);color:${C.ink}`,at,
 files+box(34,files?150:30,w_-68,0,`font:400 ${size}px/1.45 IN;letter-spacing:-.008em`,'',body)+
 box(28,h-82,w_-56,60,'display:flex;align-items:center;gap:26px','',sv(IC.plus,38)+sv(IC.ff,34)+`<span style="flex:1"></span><span style="font:400 28px IN;color:${C.ink};display:flex;align-items:center;gap:8px">${model}${sv(IC.dn,26)}</span>`+sv(IC.mic,34)+`<span style="width:58px;height:58px;border-radius:15px;background:${C.send};display:flex;align-items:center;justify-content:center">${sv(IC.up,32,'#fff',2.3)}</span>`));
const fileChip=(x,y,name,meta,at='')=>box(x,y,520,100,`background:#fff;border:1.5px solid ${C.line};border-radius:18px;display:flex;align-items:center;gap:20px;padding:0 22px;color:${C.ink}`,at,
 `${ic('file-type-pdf2',54)}<div><div style="font:500 26px/1.3 IN">${name}</div><div style="font:400 22px/1.3 IN;color:${C.mute}">${meta}</div></div>`);
const side=(w_=330,h=1080)=>box(0,0,w_,h,`background:${C.side};border-right:1.5px solid ${C.line}`,'',
 txt(34,30,'Claude',44,'font-family:SS;letter-spacing:-.02em')+
 box(24,116,w_-48,0,'','',[[`<span style="width:36px;height:36px;border-radius:50%;background:${C.send};display:flex;align-items:center;justify-content:center">${sv(IC.plus,24,'#fff',2.4)}</span>`,'New chat'],[sv(IC.search,30),'Search'],[sv(IC.chat,30),'Chats'],[sv(IC.box,30),'Projects'],[sv(IC.shapes,30),'Artifacts'],[sv(IC.plug,30),'Plugins']]
  .map((r,i)=>`<div style="display:flex;align-items:center;gap:18px;height:60px;padding:0 10px;font:400 27px IN;color:${i?'#3D3D3A':C.send}">${r[0]}${r[1]}</div>`).join(''))+
 txt(34,520,'Recents',22,`color:${C.mute}`)+['Ringkas dokumen','Email izin cuti','Ide liburan akhir tahun','Rencana jualan'].map((t,i)=>txt(34,566+i*56,t,26,'color:#3D3D3A')).join(''));
const bubble=(x,y,w_,body,{size=28,at=''}={})=>box(x,y,w_,0,'',at,`<div style="background:${C.bubble};border-radius:24px;padding:24px 30px;font:400 ${size}px/1.45 IN;color:${C.ink}">${body}</div>`);
const step=(x,y,icon,label,at='')=>box(x,y,0,0,`white-space:nowrap;display:flex;align-items:center;gap:14px;font:400 27px IN;color:${C.mute}`,at,icon+`<span>${label}</span>`+sv(IC.rt,24));
const toggle=(x,y,on=1)=>box(x,y,74,42,`border-radius:21px;background:${on?C.blue:'#D8D6CC'}`,'',box(on?35:4,4,34,34,'border-radius:50%;background:#fff;box-shadow:0 2px 6px rgba(0,0,0,.25)'));
const browser=(x,y,w_,h,url,img,{at='',pan=''}={})=>win(x,y,w_,h,
 box(0,0,w_,66,`background:#ECEAE4;border-bottom:1.5px solid ${C.line}`,'',['#FF5F57','#FEBC2E','#28C840'].map((c,i)=>box(26+i*32,24,18,18,`border-radius:50%;background:${c}`)).join('')+box(150,13,w_-300,40,`background:#fff;border-radius:11px;font:400 23px/40px IN;color:#3D3D3A;text-align:center`,'',url))+
 box(0,66,w_,h-66,'overflow:hidden','',`<img src="${img}" style="width:100%;display:block" ${pan}>`),{at,bg:'#fff',r:20});
