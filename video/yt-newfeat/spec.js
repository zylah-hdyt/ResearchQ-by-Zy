// yt-newfeat v4: "10 fitur terbaru Claude" (16:9 explainer). Every scene is one full-frame, time-aware html layer,
// so positions are exact (no auto camera reframes). Look: white grid world for content, black world with an animated
// Claude spark for the 10 feature openers; real Claude UI (official demos, the user's widget video and recordings).
(()=>{
const V=window.VO,S0=i=>V.sents[i].t0,ST=i=>S0(i)-0.35;
const w=(word,i)=>W(word,typeof i==='number'&&i<200?S0(i):i);
const NF=window.NF||{};
const OR='#D97757',OR2='#E8916F',INK='#1A1918',SUB='#6E6A64',BLUE='#2F6BFF',GREEN='#1E9E55';
// ---------- easing / entrances ----------
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),lerp=(a,b,f)=>a+(b-a)*f,eo=x=>1-Math.pow(1-cl(x),3),
  eio=x=>{x=cl(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;},bk=x=>{x=cl(x);const c=1.2;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2);};
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
// smooth entrance: blur -> sharp, small rise, gentle spring (no hard pop)
const ent=(t,a,o={})=>{const d=o.d||0.55,f=cl((t-a)/d);if(f<=0)return 'opacity:0;';const e=eo(f),dx=(o.dx||0)*(1-e),dy=(o.dy??28)*(1-e),s=lerp(o.s0??0.92,1,bk(f)),b=(1-e)*(o.b??10);
  let op=cl(f*2.2);if(o.out!=null)op*=1-cl((t-o.out)/0.3);
  return `opacity:${op.toFixed(3)};transform:translate(${dx.toFixed(1)}px,${dy.toFixed(1)}px) scale(${s.toFixed(4)});${b>0.2?`filter:blur(${b.toFixed(1)}px);`:''}`;};
const P=(x,y,inner,o={})=>`<div style="position:absolute;left:${x}px;top:${y}px;transform:translate(${o.l?'0':o.r?'-100%':'-50%'},${o.t?'0':'-50%'});${o.z?`z-index:${o.z};`:''}">${inner}</div>`;
const E=(t,a,inner,o={})=>`<div style="${ent(t,a,o)}${o.css||''}">${inner}</div>`;
// ---------- icons ----------
const IC={chat:'<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/>',pen:'<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M14 6l4 4"/>',
 file:'<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>',mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
 globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',link:'<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
 folder:'<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
 bell:'<path d="M6 16v-5a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 21h4"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',check:'<path d="M5 12l5 5 9-10"/>',
 calc:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 11h2M12 11h2M8 15h2M12 15h2M8 18h2M12 18h2M16 11v7"/>',
 quiz:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14M12 17h.01"/>',
 app:'<rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="3" width="8" height="8" rx="2"/><rect x="3" y="13" width="8" height="8" rx="2"/><rect x="13" y="13" width="8" height="8" rx="2"/>',
 grid:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M3 15h18M9 4v16M15 4v16"/>',slide:'<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M12 16v4M8 20h8"/>',
 palette:'<circle cx="12" cy="12" r="9"/><circle cx="8" cy="10" r="1.2"/><circle cx="12" cy="7.5" r="1.2"/><circle cx="16" cy="10" r="1.2"/><path d="M12 21a3 3 0 0 1 0-6h2"/>',
 plug:'<path d="M9 3v5M15 3v5M6 8h12v4a6 6 0 0 1-12 0z"/><path d="M12 18v3"/>',users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><circle cx="17" cy="9" r="2.8"/><path d="M16 14a5 5 0 0 1 5.5 5"/>',
 copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
 thumb:'<path d="M7 10v11H4V10zM7 10l4-7a2 2 0 0 1 3 2l-1 5h6a2 2 0 0 1 2 2.3l-1.3 6.7A2 2 0 0 1 17.7 21H7"/>',arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',
 book:'<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5M8 7h7"/>',tool:'<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.5-.5-.5-2.5z"/>',
 kanban:'<rect x="3" y="4" width="5" height="16" rx="1.5"/><rect x="10" y="4" width="5" height="10" rx="1.5"/><rect x="17" y="4" width="4" height="13" rx="1.5"/>',
 store:'<path d="M4 9l1.5-5h13L20 9M4 9h16v11H4zM4 9a2.7 2.7 0 0 0 5.3 0 2.7 2.7 0 0 0 5.4 0 2.7 2.7 0 0 0 5.3 0"/>',keyboard:'<rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10"/>'};
const ico=(k,c=INK,s=40,sw=2)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" style="display:block">${IC[k]}</svg>`;
const CHK=(s,c='#fff')=>ico('check',c,s,3);
const lg=(name,c,s)=>`<span style="display:inline-flex;line-height:0">${svgIcon(name,c||'#000',s)}</span>`;
const spark=(s,rot=0)=>`<div style="width:${s}px;height:${s}px;transform:rotate(${rot.toFixed(1)}deg);line-height:0">${svgIcon('color/claude-icon','',s)}</div>`;
const chipIcon=(inner,s=84,bg='#fff')=>`<div style="width:${s}px;height:${s}px;border-radius:${s*.26}px;background:${bg};display:flex;align-items:center;justify-content:center;box-shadow:0 10px 26px rgba(30,30,40,.12),0 0 0 1px rgba(0,0,0,.05)">${inner}</div>`;
const H=(txt,fs,o={})=>`<div style="font:800 ${fs}px Inter;letter-spacing:-.035em;line-height:1.05;color:${o.c||INK};white-space:${o.wrap?'normal':'nowrap'};text-align:${o.al||'center'};${o.w?`width:${o.w}px;`:''}">${txt}</div>`;
const SUBT=(txt,fs,o={})=>`<div style="font:500 ${fs}px Inter;line-height:1.3;color:${o.c||SUB};white-space:nowrap;text-align:${o.al||'center'}">${txt}</div>`;
// ---------- footage ----------
const fr=(src,t,a,start=0,rate=1)=>{const n=NF[src]||1,i=Math.max(1,Math.min(n,Math.floor(((t-a)*rate+start)*30)+1));return `footage/${src}/f_${String(i).padStart(4,'0')}.jpg`;};
const zm=(t,Z)=>{let s=1,x=50,y=50;if(Z)for(const [kt,ks,kx,ky,kd] of Z){const f=eio((t-kt)/(kd||0.9));if(f<=0)break;s=lerp(s,ks,f);x=lerp(x,kx,f);y=lerp(y,ky,f);}return {s,x,y};};
const marks=(t,M,z)=>(M||[]).map(([a,x,y,mw,mh,lab,out])=>{if(t<a||(out&&t>out))return '';const f=eo((t-a)/0.45),X=z.x+(x-z.x)*z.s,Y=z.y+(y-z.y)*z.s;
  return `<div style="position:absolute;left:${X}%;top:${Y}%;width:${mw*z.s}%;height:${mh*z.s}%;border:4px solid ${OR};border-radius:14px;box-sizing:border-box;box-shadow:0 0 0 ${lerp(26,0,f).toFixed(1)}px rgba(217,119,87,${(0.3*(1-f)).toFixed(2)}),0 8px 30px rgba(217,119,87,.35);opacity:${f};transform:scale(${lerp(1.12,1,f)})">${lab?`<div style="position:absolute;left:-4px;bottom:calc(100% + 12px);background:${OR};color:#fff;font:700 26px Inter;padding:8px 16px;border-radius:12px;white-space:nowrap">${lab}</div>`:''}</div>`;}).join('');
const img=(src,t,a,o)=>{const z=zm(t,o.zoom);return `<div style="position:relative;width:${o.w}px;height:${o.h}px;overflow:hidden;background:${o.bg||'#F4F2EE'}"><img src="${fr(src,t,a,o.start||0,o.rate||1)}" style="position:absolute;left:0;top:0;width:100%;height:100%;object-fit:${o.fit||'cover'};object-position:${o.pos||'50% 50%'};transform:scale(${z.s.toFixed(4)});transform-origin:${z.x}% ${z.y}%">${marks(t,o.marks,z)}</div>`;};
const win=(t,a,src,o)=>{const Wd=o.w,Hh=o.h||Math.round(Wd*9/16);return `<div style="width:${Wd}px;border-radius:20px;overflow:hidden;background:#fff;box-shadow:0 50px 100px rgba(25,25,35,.20),0 12px 30px rgba(25,25,35,.10),0 0 0 1px rgba(0,0,0,.07)">
 <div style="height:46px;background:#F2F1EE;display:flex;align-items:center;padding:0 20px;gap:9px;border-bottom:1px solid #E5E3DE;position:relative"><i style="width:13px;height:13px;border-radius:7px;background:#FF5F57"></i><i style="width:13px;height:13px;border-radius:7px;background:#FEBC2E"></i><i style="width:13px;height:13px;border-radius:7px;background:#28C840"></i><span style="position:absolute;left:0;right:0;text-align:center;font:600 20px Inter;color:#77736C">${o.title||''}</span></div>
 ${img(src,t,a,{...o,w:Wd,h:Hh})}</div>`;};
const clip=(t,a,src,o)=>`<div style="border-radius:${o.r??26}px;overflow:hidden;box-shadow:0 44px 90px rgba(25,25,35,.20),0 0 0 1px rgba(0,0,0,.06)">${img(src,t,a,{...o,h:o.h||Math.round(o.w*9/16)})}</div>`;
const phone=(t,a,src,o={})=>{const Wd=o.w||400,Hh=Math.round(Wd*2.13);return `<div style="width:${Wd}px;height:${Hh}px;border-radius:${Wd*.16}px;background:#0E0E10;padding:${Wd*.035}px;box-sizing:border-box;box-shadow:0 50px 100px rgba(20,20,30,.28),inset 0 0 0 2px #3A3A3E">
 <div style="position:relative;width:100%;height:100%;border-radius:${Wd*.13}px;overflow:hidden;background:#000"><img src="${fr(src,t,a,o.start||0,o.rate||1)}" style="width:100%;height:100%;object-fit:cover;object-position:${o.pos||'50% 0%'}"></div></div>`;};
// ---------- Claude-style UI pieces ----------
const UP=`<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg>`;
const CHEV=c=>`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2.4" stroke-linecap="round"><path d="M6 9l6 6 6-6"/></svg>`;
const prompt=(t,a,text,o={})=>{const Wd=o.w||1100,fs=o.fs||32,td=o.td||Math.max(1.1,text.length*0.042),k=cl((t-a)/td),n=Math.floor(k*text.length),sent=o.send===false?1e9:a+td+0.3,ps=t>sent&&t<sent+0.18?0.86:1;
 const caret=t<sent?`<span style="display:inline-block;width:3px;height:${fs*1.1}px;background:${OR};vertical-align:-${fs*.2}px;margin-left:2px;opacity:${Math.floor(t*2.4)%2?0.15:1}"></span>`:'';
 const txt=n>0?`<span style="color:#1F1E1D">${esc(text.slice(0,n))}</span>${caret}`:`${caret}<span style="color:#A3A09A">${o.ph||'How can I help you today?'}</span>`;
 return `<div style="width:${Wd}px;box-sizing:border-box;background:#fff;border:1.5px solid #E3E0D9;border-radius:${fs*.95}px;padding:${fs*.75}px ${fs*.85}px ${fs*.5}px;box-shadow:0 30px 70px rgba(30,25,20,.13),0 4px 12px rgba(30,25,20,.06);font-family:Inter">
  <div style="font-size:${fs}px;font-weight:500;line-height:1.35;min-height:${fs*1.35}px;text-align:left">${txt}</div>
  <div style="display:flex;align-items:center;justify-content:space-between;margin-top:${fs*.6}px">
   <div style="width:${fs*1.35}px;height:${fs*1.35}px;border-radius:${fs*.4}px;border:1.5px solid #E3E0D9;display:flex;align-items:center;justify-content:center">${ico('x','#6E6B65',fs*.6,2).replace('M6 6l12 12M18 6L6 18','M12 5v14M5 12h14')}</div>
   <div style="display:flex;align-items:center;gap:${fs*.55}px"><span style="display:flex;align-items:center;gap:6px;font-size:${fs*.7}px;color:#6E6B65;font-weight:500">${o.model||'Opus 5.5'}${CHEV('#6E6B65')}</span>
   <div style="width:${fs*1.35}px;height:${fs*1.35}px;border-radius:${fs*.4}px;background:${n>0?OR:'#EBC3B3'};display:flex;align-items:center;justify-content:center;transform:scale(${ps})">${UP}</div></div></div></div>`;};
const think=(t,a,label='Thinking',o={})=>E(t,a,`<div style="display:flex;align-items:center;gap:16px;font:500 ${o.fs||30}px Inter;color:#8A857D">${spark(o.s||40,t*90)}<span style="background:linear-gradient(90deg,#8A857D ${((t*60)%140)-40}%,#D9D3CA ${((t*60)%140)-20}%,#8A857D ${((t*60)%140)}%);-webkit-background-clip:text;color:transparent">${label}</span></div>`,{dy:10});
const bubble=(t,a,text,o={})=>E(t,a,`<div style="max-width:${o.w||640}px;background:${o.bg||'#F0EEE6'};color:${o.c||INK};font:500 ${o.fs||30}px Inter;line-height:1.35;padding:${(o.fs||30)*.6}px ${(o.fs||30)*.85}px;border-radius:${(o.fs||30)*.9}px;text-align:left">${text}</div>`,{dy:18,s0:.94});
// inline-logo kinetic sentence (ref 1): tokens [x, at] where x = 'word' | {w,c} coloured word | {i:'brands/..',c} logo chip
const inl=(t,lines,o={})=>{const fs=o.fs||92;return `<div style="display:flex;flex-direction:column;align-items:${o.al==='left'?'flex-start':'center'};gap:${fs*.16}px;font:800 ${fs}px Inter;letter-spacing:-.035em;line-height:1.08;color:${o.c||INK}">`+lines.map(Ln=>`<div style="display:flex;align-items:center;gap:${fs*.24}px;white-space:nowrap">`+Ln.map(([x,a])=>{
  const inner=typeof x==='string'?x:(x.i?`<span style="display:inline-flex;align-items:center;justify-content:center;width:${fs*1.1}px;height:${fs*1.1}px;border-radius:${fs*.28}px;background:#fff;box-shadow:0 10px 26px rgba(30,30,40,.14),0 0 0 1px rgba(0,0,0,.05)">${x.html||svgIcon(x.i,x.c||'#000',fs*.64)}</span>`:`<span style="color:${x.c}">${x.w}</span>`);
  return `<span style="display:inline-block;${ent(t,a,{d:.5,dy:fs*.35,s0:x.i?.6:.96,b:12,out:o.out})}">${inner}</span>`;}).join('')+`</div>`).join('')+`</div>`;};
// numbered card (ref 2)
const ncard=(t,a,n,icon,title,sub,o={})=>{const Wd=o.w||620,on=o.on?(t>=o.on[0]&&t<o.on[1]):true;
 return `<div style="${ent(t,a,{dx:o.dx??-60,dy:0,s0:.97,b:10})}"><div style="width:${Wd}px;box-sizing:border-box;display:flex;align-items:center;gap:24px;background:#fff;border-radius:26px;padding:22px 28px;box-shadow:0 18px 44px rgba(30,30,40,.10),0 0 0 ${on?3:1}px ${on?OR:'rgba(0,0,0,.06)'};opacity:${on?1:.5}">
  ${n?`<div style="font:800 50px Inter;color:${on?OR:'#C9C5BE'};letter-spacing:-.04em;width:68px">${n}</div>`:''}
  ${icon?`<div style="flex:none;width:76px;height:76px;border-radius:20px;background:#F6F3EE;display:flex;align-items:center;justify-content:center">${icon}</div>`:''}
  <div style="min-width:0;text-align:left"><div style="font:800 ${o.fs||38}px Inter;letter-spacing:-.02em;color:${INK};white-space:nowrap">${title}</div>${sub?`<div style="font:500 24px Inter;color:${SUB};margin-top:4px;white-space:nowrap">${sub}</div>`:''}</div></div></div>`;};
// plan chips: [name, onTime|null(not included), appearTime]
const plans=(t,items,o={})=>{const fs=o.fs||40;return `<div style="display:flex;gap:${fs*.45}px;justify-content:center">`+items.map(([name,on,a],k)=>{const act=on!=null&&t>=on,f=eo((t-(on||0))/0.35);
  return `<div style="${ent(t,a+k*0.07,{dy:20,s0:.9})}"><div style="display:flex;align-items:center;gap:${fs*.3}px;padding:${fs*.42}px ${fs*.7}px;border-radius:${fs*.6}px;font:800 ${fs}px Inter;letter-spacing:-.02em;background:${act?INK:'#EDEAE4'};color:${act?'#fff':'#A8A49C'};transform:scale(${act?lerp(1.1,1,f).toFixed(3):1});box-shadow:${act?'0 14px 30px rgba(20,20,20,.20)':'none'};${on==null?'text-decoration:line-through;':''}">${act?`<span style="width:${fs*.8}px;height:${fs*.8}px;border-radius:50%;background:${OR};display:inline-flex;align-items:center;justify-content:center">${CHK(fs*.5)}</span>`:''}${name}</div></div>`;}).join('')+`</div>`;};
const BADGE={beta:['#FFF0D4','#9A5A00','Beta'],ga:['#E2F6E8','#13803B','Tersedia umum'],off:['#F2EFEA','#8E8A83','Eksperimen']};
const badge=(t,a,kind,text,o={})=>{const [bg,fg,def]=BADGE[kind],fs=o.fs||34;return E(t,a,`<div style="display:inline-flex;align-items:center;gap:${fs*.35}px;background:${bg};color:${fg};font:800 ${fs}px Inter;letter-spacing:-.01em;padding:${fs*.4}px ${fs*.7}px;border-radius:${fs}px;white-space:nowrap;${o.strike&&t>o.strike?'text-decoration:line-through;opacity:.55;':''}">${kind==='ga'?CHK(fs*.8,fg):`<span style="width:${fs*.42}px;height:${fs*.42}px;border-radius:50%;background:${fg}"></span>`}${text||def}</div>`,{s0:.7,dy:10});};
const cal=(t,a,day,mon,o={})=>{const s=o.s||1;return E(t,a,`<div style="width:${230*s}px;border-radius:${34*s}px;overflow:hidden;background:#fff;box-shadow:0 26px 60px rgba(30,30,40,.16);text-align:center"><div style="background:#E5484D;color:#fff;font:800 ${36*s}px Inter;padding:${12*s}px 0">${mon}</div><div style="font:800 ${130*s}px Inter;letter-spacing:-.05em;color:${INK};padding:${4*s}px 0 ${12*s}px">${day}</div></div>`,{s0:.6,dy:30});};
// labelled cursor (ref 1): K=[[t,x,y,click,moveDur]] in frame px
const cursor=(t,K,label,col=OR)=>{if(t<K[0][0]-0.3)return '';let x=K[0][1],y=K[0][2];for(let i=1;i<K.length;i++){const [kt,kx,ky,,kd]=K[i],d=kd||0.7,f=eio((t-(kt-d))/d);if(f<=0)break;x=lerp(x,kx,f);y=lerp(y,ky,f);}
 let ring='';K.forEach(k=>{if(k[3]){const g=(t-k[0])/0.45;if(g>0&&g<1)ring+=`<div style="position:absolute;left:${k[1]}px;top:${k[2]}px;width:${20+g*70}px;height:${20+g*70}px;border-radius:50%;border:3px solid ${col};opacity:${(1-g).toFixed(2)};transform:translate(-50%,-50%)"></div>`;}});
 const pr=K.some(k=>k[3]&&t>k[0]-0.06&&t<k[0]+0.12)?0.82:1,op=cl((t-(K[0][0]-0.3))/0.3);
 return ring+`<div style="position:absolute;left:${x.toFixed(1)}px;top:${y.toFixed(1)}px;opacity:${op};transform:scale(${pr});transform-origin:0 0;z-index:9"><svg width="42" height="42" viewBox="0 0 24 24" style="display:block;filter:drop-shadow(0 3px 6px rgba(0,0,0,.3))"><path d="M4 2.5l15 8.2-6.6 1.6-3.3 6.4z" fill="${col}" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>${label?`<div style="position:absolute;left:30px;top:32px;background:${col};color:#fff;font:700 22px Inter;padding:6px 14px;border-radius:4px 12px 12px 12px;white-space:nowrap">${label}</div>`:''}</div>`;};
const lt=(t,a,title,sub)=>P(80,966,E(t,a,`<div style="display:flex;align-items:center;gap:18px;background:rgba(20,19,18,.86);padding:16px 28px 16px 20px;border-radius:22px">${spark(44,t*30)}<div style="text-align:left"><div style="color:#fff;font:800 32px Inter;letter-spacing:-.02em;white-space:nowrap">${title}</div>${sub?`<div style="color:#CFC8BE;font:500 22px Inter;white-space:nowrap">${sub}</div>`:''}</div></div>`,{dx:-40,dy:0}),{l:1});
const wave=(t,n,h,col,o={})=>`<div style="display:flex;align-items:center;gap:${o.g||8}px;height:${h}px">${Array.from({length:n},(_,i)=>{const v=0.18+0.82*Math.abs(Math.sin(t*5.3+i*0.9)*Math.sin(t*2.1+i*0.37));return `<span style="width:${o.bw||9}px;height:${(h*v).toFixed(1)}px;border-radius:6px;background:${col}"></span>`;}).join('')}</div>`;
const key=(t,a,label,o={})=>{const down=o.press&&t>o.press&&t<o.press+(o.hold||0.5);return E(t,a,`<div style="min-width:${o.w||110}px;height:110px;padding:0 26px;box-sizing:border-box;border-radius:22px;background:#fff;display:flex;align-items:center;justify-content:center;font:700 40px Inter;color:${INK};box-shadow:0 ${down?2:10}px 0 #D9D5CE,0 ${down?6:20}px 30px rgba(30,30,40,.14);transform:translateY(${down?8:0}px)">${label}</div>`,{s0:.8});};
const arrow=(t,a,len,o={})=>{const f=eo((t-a)/0.5);return `<svg width="${len}" height="40" style="display:block;overflow:visible"><path d="M0 20 H${len*f-8}" stroke="${o.c||'#BDB7AE'}" stroke-width="4" stroke-linecap="round" stroke-dasharray="${o.dash?'2 12':'none'}"/>${f>0.7?`<path d="M${len*f-22} 8 L${len*f-6} 20 L${len*f-22} 32" fill="none" stroke="${o.c||'#BDB7AE'}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`:''}</svg>`;};
const sticky=(t,a,text,col,rot,o={})=>E(t,a,`<div style="width:${o.w||250}px;height:${o.h||210}px;box-sizing:border-box;padding:24px;background:${col};border-radius:8px;box-shadow:0 14px 30px rgba(30,30,40,.14);transform:rotate(${rot}deg);font:700 ${o.fs||30}px Inter;line-height:1.25;color:#2A2723;text-align:left">${text}</div>`,{s0:.7,dy:-30,b:6});
// ---------- the 10-feature opener: black world, animated Claude spark ----------
const opener=(t,a,n,name,sub)=>{const u=t-a,nn=String(n).padStart(2,'0');let h='';
 h+=P(960,520,`<div style="font:800 660px Inter;letter-spacing:-.06em;color:transparent;-webkit-text-stroke:2px rgba(255,255,255,${(0.09*eo(u/0.8)).toFixed(3)});transform:scale(${lerp(1.22,1,eo(u/1.4)).toFixed(4)})">${nn}</div>`);
 h+=P(960,360,`<div style="width:760px;height:760px;border-radius:50%;background:radial-gradient(circle,rgba(217,119,87,${(0.34*eo(u/0.6)*(1+0.12*Math.sin(u*2.4))).toFixed(3)}) 0%,rgba(217,119,87,0) 62%)"></div>`);
 [0.1,0.38].forEach(d=>{const g=cl((u-d)/1.2);if(g>0&&g<1)h+=P(960,360,`<div style="width:${170+g*600}px;height:${170+g*600}px;border-radius:50%;border:${(3*(1-g)+1).toFixed(1)}px solid rgba(232,145,111,${(0.65*(1-g)).toFixed(3)})"></div>`);});
 for(let k=0;k<12;k++){const g=cl((u-0.15)/0.9);if(g<=0||g>=1)continue;const ang=k*30+u*20,r=120+g*240;h+=P(960+Math.cos(ang*Math.PI/180)*r,360+Math.sin(ang*Math.PI/180)*r,`<div style="width:${10*(1-g)+3}px;height:${10*(1-g)+3}px;border-radius:50%;background:${OR2};opacity:${(1-g).toFixed(2)}"></div>`);}
 const f=cl(u/0.85);h+=P(960,360,`<div style="transform:scale(${(bk(f)*(1+0.03*Math.sin(u*3))).toFixed(4)});opacity:${cl(f*3)}">${spark(230,lerp(-150,0,eo(f))+u*16)}</div>`);
 h+=P(960,578,E(t,a+0.3,`<div style="font:600 32px Inter;color:#CFC6BB;white-space:nowrap">Fitur ${nn} dari 10</div>`,{dy:14}));
 const fs=name.length>22?92:name.length>16?104:118;
 h+=P(960,680,`<div style="display:flex;gap:${fs*.24}px;font:800 ${fs}px Inter;letter-spacing:-.04em;color:#fff;white-space:nowrap">${name.split(' ').map((x,i)=>{const g=eo((u-0.4-i*0.09)/0.6);return `<span style="display:inline-block;opacity:${cl(g*1.6).toFixed(3)};filter:blur(${((1-g)*10).toFixed(1)}px);transform:translateY(${((1-g)*34).toFixed(1)}px)">${x}</span>`;}).join('')}</div>`);
 if(sub)h+=P(960,790,E(t,a+0.8,`<div style="font:600 36px Inter;color:${OR2};white-space:nowrap">${sub}</div>`,{dy:16}));
 h+=P(960,905,`<div style="display:flex;gap:14px;align-items:center">${Array.from({length:10},(_,i)=>{const cur=i===n-1;return `<span style="width:${cur?46:14}px;height:14px;border-radius:7px;background:${cur?OR:i<n?'rgba(232,145,111,.5)':'rgba(255,255,255,.16)'};opacity:${cl((u-0.3-i*0.04)/0.3).toFixed(2)}"></span>`;}).join('')}</div>`);
 return h;};
// ---------- scenes ----------
const L=[],OPEN=[];
const sc=(T,fn,o={})=>{const el={type:'html',x:960,y:540,at:T,enter:'fade',ed:0.01,sfx:false,zd:0,idle:false,html:(p,t)=>`<div style="position:relative;width:1920px;height:1080px;font-family:Inter">${fn(t)}</div>`};
  L.push({T,els:[...(o.pre||[]),el],in:o.in||'blur',cam:o.cam||'in',camAmt:o.camAmt??0.35,orbit:0,shots:false,opener:o.opener,cue:o.cue});};
const op=(T,n,name,sub)=>{OPEN.push(T);sc(T,t=>opener(t,T,n,name,sub),{in:'zoom',cam:'in',camAmt:0.5,opener:1});};
const full=(src,at,o={})=>({type:'full',x:960,y:540,src,n:NF[src],at,start:o.start,rate:o.rate,tint:o.tint||'rgba(0,0,0,0)',z0:o.z0??1.0,z1:o.z1??1.06,enter:'fade',ed:0.25,z:0,sfx:false});

// ===== Intro =====
{const T=0;sc(T,t=>{let h='';
  h+=P(1310,560,E(t,0.1,win(t,0.1,'ui_home',{w:1100,title:'claude.ai',start:4.0}),{dy:40,s0:.96}));
  [['chat','Menjawab pertanyaan','menjawab',0],['pen','Menulis','menulis',0],['file','Menganalisis dokumen','menganalisis',0]].forEach(([ic,tl,wd],k)=>{
    h+=P(90,370+k*190,ncard(t,w(wd,0)-0.1,'0'+(k+1),ico(ic,OR,44),tl,'',{w:600,fs:32}),{l:1});});
  h+=P(90,220,E(t,0.2,`<div style="display:flex;align-items:center;gap:16px">${spark(54,t*20)}${H('Claude yang kita kenal',44)}</div>`,{dy:12}),{l:1});
  return h;},{in:'cut',cam:'in'});}
{const T=ST(1);sc(T,t=>{let h='';const u=t-T;
  const LG=[['brands/googlesheets','#34A853'],['brands/googledocs','#4285F4'],['brands/googleslides','#FBBC04'],['color/google-gmail'],['color/google-drive'],['color/google-calendar'],['color/slack-icon'],['color/notion-icon'],['color/chrome'],['brands/apple','#000']];
  h+=P(960,450,`<div style="width:${360+eo(u/1)*80}px;height:${360+eo(u/1)*80}px;border-radius:50%;background:radial-gradient(circle,rgba(217,119,87,.16),rgba(217,119,87,0) 65%)"></div>`);
  h+=P(960,450,E(t,T+0.05,spark(180,u*25),{s0:.4}));
  LG.forEach(([g,c],k)=>{const ang=k*36+u*14,rx=520,ry=300,x=960+Math.cos(ang*Math.PI/180)*rx,y=450+Math.sin(ang*Math.PI/180)*ry;
    h+=P(x,y,E(t,T+0.25+k*0.07,chipIcon(lg(g,c,56),104),{s0:.5,dy:0}));});
  h+=P(960,900,E(t,w('jauh',1)-0.1,H('Kemampuannya jauh lebih dari itu',72),{dy:20}));
  return h;},{in:'zoom',cam:'out',camAmt:0.5});}
{const T=ST(2);sc(T,t=>{let h='';
  const tiles=[['ui_sheets','Spreadsheet + rumus',w('spreadsheet',2),0.5],['wid_wall','Widget di layar utama',w('widget',2),0],['ui_artifact','Aplikasi sendiri',w('aplikasi',2),0.3],['qwrite','Lewat suara',w('suara',2),0]];
  tiles.forEach(([src,lab,a],k)=>{const x=k%2?1415:505,y=k<2?300:770,next=k<3?tiles[k+1][2]:1e9,on=t>=a&&t<next+0.0001||k===3&&t>=a;
    h+=P(x,y,E(t,a-0.15,`<div style="position:relative;opacity:${on?1:0.42};transform:scale(${on?1:0.96});transition:none">${clip(t,a-0.15,src,{w:820,h:430,start:tiles[k][3],r:24})}
      <div style="position:absolute;left:22px;bottom:22px;display:flex;align-items:center;gap:12px;background:#fff;border-radius:16px;padding:10px 18px;box-shadow:0 8px 20px rgba(0,0,0,.18);font:800 30px Inter;color:${INK}"><span style="font:800 26px Inter;color:${OR}">0${k+1}</span>${lab}</div></div>`,{s0:.9,dy:30}));});
  h+=P(960,535,E(t,T+0.1,`<div style="background:${INK};color:#fff;font:800 34px Inter;padding:14px 30px;border-radius:40px;white-space:nowrap;letter-spacing:-.01em">Bayangkan kamu minta Claude...</div>`,{dy:0,s0:.8,out:w('spreadsheet',2)-0.3}));
  return h;},{in:'slide',cam:'in',camAmt:0.2});}
{const T=ST(3);sc(T,t=>{let h='';
  h+=P(960,330,E(t,T+0.1,H('Bukan lagi sekadar',96),{dy:24}));
  h+=P(960,450,badge(t,w('eksperimen',3)-0.1,'off','Eksperimen',{fs:56,strike:w('sudah',3)}));
  h+=P(960,660,badge(t,w('sudah',3),'ga','Bisa kamu pakai sekarang',{fs:64}));
  return h;},{in:'blur',cam:'in'});}
{const T=ST(4);const items=[['16 Des','Banyak akun Google sekaligus','beta'],['17 Des','Claude Sheets','ga'],['17 Des','Claude Whiteboards','ga'],['17 Des','Quick Write','beta'],['17 Des','Terjemahan langsung','beta'],['18 Des','Kirim file lewat konektor','ga'],['18 Des','Skill dari server MCP','ga'],['Des','Widget di home screen','beta'],['Nov','Halaman Plugins','ga'],['Okt','Docs, Slides, Design','ga']];
 sc(T,t=>{let h='';const u=t-T;
  h+=P(120,250,E(t,T+0.05,`<div style="display:flex;align-items:center;gap:20px">${chipIcon(lg('color/anthropic-icon','',64),110)}<div style="text-align:left">${H('Anthropic',64,{al:'left'})}${SUBT('Changelog resmi, beberapa bulan terakhir',30,{al:'left'})}</div></div>`,{dx:-40,dy:0}),{l:1});
  h+=P(120,560,E(t,w('banyak',4)-0.1,`<div style="text-align:left">${H('Banyak',150,{al:'left',c:OR})}${H('pembaruan baru',80,{al:'left'})}</div>`,{dy:30}),{l:1});
  const sy=-eio(cl((u-0.6)/5.2))*560;let feed='';items.forEach(([d,tl,k],i)=>{feed+=`<div style="${ent(t,T+0.2+i*0.12,{dx:60,dy:0})}"><div style="display:flex;align-items:center;gap:22px;background:#fff;border-radius:22px;padding:20px 26px;margin-bottom:18px;width:820px;box-sizing:border-box;box-shadow:0 12px 30px rgba(30,30,40,.08),0 0 0 1px rgba(0,0,0,.05)"><div style="font:700 24px Inter;color:${SUB};width:96px;text-align:left">${d}</div><div style="flex:1;font:800 32px Inter;letter-spacing:-.02em;color:${INK};text-align:left;white-space:nowrap">${tl}</div>${badge(t,T+0.3+i*0.12,k,null,{fs:22})}</div></div>`;});
  h+=`<div style="position:absolute;left:1000px;top:150px;width:840px;height:860px;overflow:hidden;-webkit-mask-image:linear-gradient(180deg,transparent 0,#000 12%,#000 85%,transparent 100%)"><div style="transform:translateY(${sy.toFixed(1)}px);padding-top:60px">${feed}</div></div>`;
  return h;},{in:'whip',cam:'left',camAmt:0.3});}
{const T=ST(5);const F=['Widget','Sheets','Whiteboards','Docs, Slides, Design','Artifacts','Suara','Google Workspace','Konektor','Plugins','Library'];
 sc(T,t=>{let h='';const a=w('sepuluh',5),f=eo((t-a)/1.4),num=Math.round(f*10);
  h+=P(420,470,E(t,T+0.1,`<div style="text-align:center"><div style="font:800 420px Inter;letter-spacing:-.07em;line-height:.9;color:${INK}">${num}</div>${H('fitur terbaru',70)}<div style="margin-top:14px">${SUBT('sampai Desember 2026',36,{c:OR})}</div></div>`,{dy:30}));
  F.forEach((x,k)=>{const col=k%2,row=Math.floor(k/2),at=a+0.15+k*0.13;
    h+=P(1030+col*420,200+row*150,E(t,at,`<div style="display:flex;align-items:center;gap:18px;width:390px;box-sizing:border-box;background:#fff;border-radius:22px;padding:22px 24px;box-shadow:0 12px 30px rgba(30,30,40,.08),0 0 0 1px rgba(0,0,0,.05)"><span style="font:800 32px Inter;color:${OR};width:46px;text-align:left">${String(k+1).padStart(2,'0')}</span><span style="font:800 30px Inter;letter-spacing:-.02em;color:${INK};white-space:nowrap">${x}</span></div>`,{dx:40,dy:0,s0:.95}),{l:1});});
  return h;},{in:'slide',cam:'in',camAmt:0.3});}
{const T=ST(6);sc(T,t=>{let h='';const sub=w('subscribe',6)+0.1,bell=w('lonceng',6)+0.1,subd=t>=sub;
  h+=P(960,250,E(t,T+0.1,`<div style="display:flex;align-items:center;gap:22px">${chipIcon(lg('color/youtube-icon','',70),120)}<div style="text-align:left">${H('NotYourLecture',64,{al:'left'})}${SUBT('Bahas teknologi dan AI',30,{al:'left'})}</div></div>`,{dy:20}));
  h+=P(820,520,E(t,T+0.3,`<div style="display:flex;align-items:center;gap:14px;padding:26px 54px;border-radius:60px;background:${subd?'#EDEAE4':'#0F0F0F'};color:${subd?INK:'#fff'};font:800 52px Inter;letter-spacing:-.02em;transform:scale(${t>sub-0.06&&t<sub+0.12?0.94:1})">${subd?CHK(40,INK):''}${subd?'Subscribed':'Subscribe'}</div>`,{s0:.85}));
  const rg=t>bell&&t<bell+1.2?Math.sin((t-bell)*28)*18*(1-(t-bell)/1.2):0;
  h+=P(1230,520,E(t,T+0.4,`<div style="width:118px;height:118px;border-radius:50%;background:${t>=bell?OR:'#EDEAE4'};display:flex;align-items:center;justify-content:center;transform:rotate(${rg.toFixed(1)}deg)">${ico('bell',t>=bell?'#fff':INK,60,2.2)}</div>`,{s0:.85}));
  h+=cursor(t,[[T+0.4,1500,900],[sub,860,540,1,0.9],[bell,1250,545,1,0.8],[bell+1.5,1400,760,0,0.8]],'Kamu',BLUE);
  h+=P(960,790,E(t,w('supaya',6),SUBT('Biar nggak ketinggalan video berikutnya',40),{dy:14}));
  return h;},{in:'blur',cam:'in'});}
{const T=ST(7);sc(T,t=>{let h='';h+=P(960,500,inl(t,[[['Oke,',T+0.15],[{w:'kita mulai.',c:OR},w('kita',7)]]],{fs:150}));return h;},{in:'cut',cam:'in',camAmt:0.8});}

// ===== 01 Widget =====
op(ST(8),1,'Widget di Home Screen','Beta · iPhone, iPad, Android');
{const T=w('langsung',8)-0.2;sc(T,t=>lt(t,T+0.3,'Bikin widget sendiri','Video resmi Claude'),{in:'blur',pre:[full('wid_wall',T,{start:0.2,z0:1.0,z1:1.08})],cam:'in',camAmt:0.2});}
{const T=ST(9);sc(T,t=>{let h='';const a1=w('countdown',9),a2=w('target',9),a3=w('pengingat',9);
  h+=P(960,170,E(t,T+0.05,H('Contoh widget yang bisa kamu buat',56),{dy:12}));
  const wg=(bg,inner)=>`<div style="width:500px;height:500px;box-sizing:border-box;border-radius:64px;background:${bg};padding:48px;box-shadow:0 30px 70px rgba(30,30,40,.18);text-align:left;display:flex;flex-direction:column;justify-content:space-between">${inner}</div>`;
  const days=Math.round(31-eo((t-a1)/1.2)*0)+0;
  h+=P(370,590,E(t,a1-0.1,wg('#1F1E1D',`<div style="display:flex;align-items:center;gap:14px;font:700 30px Inter;color:#BDB5AA">${ico('clock',OR2,36)}Sidang skripsi</div><div><div style="font:800 190px Inter;letter-spacing:-.06em;color:#fff;line-height:.9">${Math.round(lerp(60,31,eo((t-a1)/1.1)))}</div><div style="font:700 40px Inter;color:${OR2}">hari lagi</div></div>`),{dy:50,s0:.85}));
  const items=['Baca 2 jurnal','Revisi Bab 2','Olah data SPSS','Bimbingan 14.00'];
  h+=P(960,590,E(t,a2-0.1,wg('#fff',`<div style="display:flex;align-items:center;gap:14px;font:800 34px Inter;color:${INK}">${ico('target',OR,38)}Target hari ini</div><div style="display:flex;flex-direction:column;gap:16px">${items.map((x,k)=>{const d=t>a2+0.5+k*0.4&&k<2;return `<div style="display:flex;align-items:center;gap:16px;font:600 32px Inter;color:${d?'#A39D94':INK};${d?'text-decoration:line-through;':''}"><span style="width:38px;height:38px;border-radius:50%;flex:none;background:${d?GREEN:'#fff'};box-shadow:inset 0 0 0 3px ${d?GREEN:'#D6D0C6'};display:flex;align-items:center;justify-content:center">${d?CHK(22):''}</span>${x}</div>`;}).join('')}</div>`),{dy:50,s0:.85}));
  h+=P(1550,590,E(t,a3-0.1,wg(OR,`<div style="display:flex;align-items:center;gap:14px;font:800 34px Inter;color:#fff">${ico('bell','#fff',38)}Pengingat</div><div><div style="font:800 96px Inter;letter-spacing:-.04em;color:#fff;line-height:1">19.30</div><div style="font:700 36px Inter;color:#FFE3D6;margin-top:10px">Minum obat, lalu tulis jurnal harian</div></div>`),{dy:50,s0:.85}));
  return h;},{in:'slide',cam:'in',camAmt:0.2});}
{const T=ST(10);sc(T,t=>t<w('Claude',10)-0.2?lt(t,T+0.4,'Jelaskan widget yang kamu mau','lalu kirim ke Claude'):lt(t,w('Claude',10)-0.2,'Claude yang membuatkan','widget langsung jadi'),{in:'whip',pre:[full('wid_prompt',T,{start:0.2,z0:1.06,z1:1.16})],cam:'in',camAmt:0.15});}
{const T=ST(11);sc(T,t=>{let h='';
  h+=P(960,240,E(t,T+0.1,H('Tersedia di',72),{dy:14}));
  [['brands/apple','#000','iPhone',w('iPhone',11)],['brands/apple','#000','iPad',w('iPad',11)],['color/android-icon','','Android',w('Android',11)]].forEach(([g,c,n,a],k)=>{
    h+=P(420+k*540,600,E(t,a-0.1,`<div style="width:460px;height:400px;box-sizing:border-box;background:#fff;border-radius:40px;box-shadow:0 24px 60px rgba(30,30,40,.12);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:34px">${lg(g,c,150)}${H(n,72)}</div>`,{dy:60,s0:.88}));});
  return h;},{in:'blur',cam:'in'});}
{const T=ST(12);sc(T,t=>{let h='';
  h+=P(960,250,E(t,T+0.1,`<div style="display:flex;align-items:center;gap:22px">${chipIcon(ico('app',OR,56),110)}${H('Widget Claude',80)}</div>`,{dy:16}));
  h+=P(960,440,badge(t,w('beta',12)-0.05,'beta','Masih beta',{fs:52}));
  h+=P(960,680,plans(t,[['Free',null,T+0.3],['Pro',w('Pro',12),T+0.3],['Max',w('Max',12),T+0.3],['Ultra',w('Ultra',12),T+0.3]],{fs:54}));
  h+=P(960,820,E(t,w('khusus',12),SUBT('Khusus paket berbayar',36),{dy:12}));
  return h;},{in:'slide',cam:'in'});}

// ===== 02 Sheets =====
op(ST(13),2,'Claude Sheets','Tersedia umum · termasuk Free');
{const T=ST(14);sc(T,t=>{let h='';
  h+=P(960,490,E(t,T+0.1,win(t,T+0.1,'gw_sheets',{w:1360,title:'Spreadsheet dibuat dari satu permintaan',start:1.2,
      zoom:[[T+0.6,1.6,92,52,1.2],[w('tab',14)+0.2,1.0,50,50,1.0],[w('formula',14),1.3,30,55,1.0]]}),{dy:40,s0:.97}));
  [['Tab',w('tab',14)],['Formula',w('formula',14)],['Pengaturan',w('pengaturan',14)]].forEach(([x,a],k)=>{
    h+=P(560+k*400,985,E(t,a-0.05,`<div style="display:flex;align-items:center;gap:12px;background:${INK};color:#fff;font:800 36px Inter;padding:16px 30px;border-radius:40px;white-space:nowrap">${CHK(28,OR2)}${x}</div>`,{s0:.8,dy:20}));});
  return h;},{in:'blur',cam:'in',camAmt:0.2});}
{const T=ST(15);const ex=[['Tracker progres skripsi',['Bab','Deadline','Status'],[['Bab 1','12 Jan','Selesai'],['Bab 2','2 Feb','Revisi'],['Bab 3','20 Feb','Proses']],w('tracker',15)],
   ['Pencatatan keuangan',['Tanggal','Masuk','Keluar'],[['1 Des','2.500.000','0'],['3 Des','0','150.000'],['7 Des','0','85.000']],w('keuangan',15)],
   ['Recap data penelitian',['Responden','X1','Y'],[['R001','4,2','3,8'],['R002','3,6','4,0'],['R003','4,8','4,5']],w('recap',15)]];
 sc(T,t=>{let h='';
  h+=P(960,190,E(t,T+0.05,prompt(t,T+0.15,'Buatkan tracker progres skripsi lengkap dengan rumus',{w:1200,fs:34,td:1.9}),{dy:20}));
  ex.forEach(([tl,cols,rows,a],k)=>{const x=360+k*600;
    const tab=`<div style="width:540px;background:#fff;border-radius:22px;overflow:hidden;box-shadow:0 20px 50px rgba(30,30,40,.12),0 0 0 1px rgba(0,0,0,.06);text-align:left">
     <div style="display:flex;align-items:center;gap:14px;padding:18px 22px;border-bottom:1px solid #ECE9E3">${lg('color/file-type-excel','',40)}<span style="font:800 28px Inter;color:${INK};white-space:nowrap">${tl}</span></div>
     <div style="display:grid;grid-template-columns:repeat(3,1fr);font:600 24px Inter">${cols.map(c=>`<div style="padding:12px 18px;background:#F4F7F2;color:#2D6A3E;border-bottom:1px solid #E3E8DF;font-weight:800">${c}</div>`).join('')}
     ${rows.map((r,ri)=>r.map((c,ci)=>`<div style="padding:12px 18px;border-bottom:1px solid #F0EDE8;color:${INK};opacity:${cl((t-a-0.2-ri*0.12)/0.25)}">${c}</div>`).join('')).join('')}</div></div>`;
    h+=P(x,640,E(t,a-0.1,tab,{dy:50,s0:.94}));});
  return h;},{in:'whip',cam:'in',camAmt:0.25});}
{const T=ST(16);sc(T,t=>{let h='';const a=T+0.1;
  h+=P(960,600,E(t,a,win(t,a,'sheets',{w:1480,h:740,title:'Q1 recruiting tracker',zoom:[[T+0.3,1.12,40,45,2.5]]}),{dy:40,s0:.97}));
  h+=P(960,120,E(t,T+0.1,`<div style="display:flex;align-items:center;gap:18px;background:#fff;border-radius:40px;padding:14px 28px;box-shadow:0 10px 26px rgba(30,30,40,.12)">${ico('users',OR,38)}${H('Diedit bareng Claude dan tim',40)}</div>`,{dy:-20}));
  h+=cursor(t,[[w('Claude',16),1500,700],[w('Claude',16)+1.0,820,420,1,0.9],[w('anggota',16)+0.6,980,610,1,0.9],[w('lainnya',16)+0.6,1120,520,1,0.8]],'Claude',OR);
  h+=cursor(t,[[w('anggota',16),300,900],[w('anggota',16)+0.9,640,560,1,0.9],[w('lainnya',16)+0.5,600,690,1,0.8]],'Tim kamu',BLUE);
  return h;},{in:'blur',cam:'in',camAmt:0.2});}
{const T=ST(17);sc(T,t=>{let h='';
  h+=P(430,470,cal(t,T+0.1,'17','Des',{s:1.35}));
  h+=P(820,300,E(t,w('umum',17)-0.1,badge(t,w('umum',17)-0.1,'ga','Tersedia umum',{fs:56}),{dy:0}),{l:1});
  h+=P(820,500,E(t,w('termasuk',17)-0.1,SUBT('Termasuk pengguna gratis',40,{al:'left'}),{dy:12}),{l:1});
  h+=P(1220,690,plans(t,[['Free',w('gratis',17),w('termasuk',17)],['Pro',w('termasuk',17),w('termasuk',17)],['Max',w('termasuk',17),w('termasuk',17)],['Ultra',w('termasuk',17),w('termasuk',17)]],{fs:48}));
  return h;},{in:'slide',cam:'in'});}

// ===== 03 Whiteboards =====
{const T=ST(18);sc(T,t=>{let h='';
  [['Ide 1','#FFE58A',-6,470,330],['Ide 2','#FFC9B8',5,1440,300],['Ide 3','#C8E8FF',-3,560,780],['Ide 4','#D6F2C8',7,1370,790]].forEach(([x,c,r,px,py],k)=>{h+=P(px,py,sticky(t,T+0.1+k*0.12,x,c,r,{w:220,h:180}));});
  h+=P(960,540,E(t,w('brainstorming',18)-0.1,H('Sering brainstorming?',100),{dy:24}));
  return h;},{in:'blur',cam:'out',camAmt:0.4});}
op(w('ada',18)-0.2,3,'Claude Whiteboards','Tersedia umum');
{const T=ST(19);sc(T,t=>{let h='';
  h+=`<div style="position:absolute;left:70px;top:120px;width:1780px;height:880px;border-radius:30px;background:#FBFAF7;background-image:radial-gradient(#D9D4CB 1.6px,transparent 1.6px);background-size:34px 34px;box-shadow:0 30px 70px rgba(30,30,40,.12),0 0 0 1px rgba(0,0,0,.06);${ent(t,T,{dy:30,s0:.97})}"></div>`;
  h+=P(130,175,E(t,T+0.1,`<div style="display:flex;align-items:center;gap:14px">${spark(40,t*30)}<span style="font:800 30px Inter;color:${INK}">Papan: Ide penelitian</span></div>`,{dy:0,dx:-20}),{l:1});
  const ide=w('ide',19),cat=w('catatan',19),kon=w('konsep',19);
  h+=P(420,430,sticky(t,ide+0.1,'Pengaruh media sosial ke minat beli?','#FFE58A',-3,{w:300,h:230}));
  h+=P(780,400,sticky(t,ide+0.45,'Gen Z, pengguna TikTok','#FFE58A',4,{w:260,h:200}));
  h+=P(470,760,sticky(t,cat+0.1,'Catatan: cari 3 jurnal Scopus','#C8E8FF',2,{w:300,h:200}));
  h+=P(1180,420,sticky(t,cat+0.5,'Variabel: konten, trust, minat beli','#FFC9B8',-4,{w:300,h:230}));
  h+=P(1500,700,E(t,kon,`<div style="width:520px;background:#fff;border-radius:24px;padding:26px 30px;box-shadow:0 16px 40px rgba(30,30,40,.12),0 0 0 3px ${OR};text-align:left"><div style="display:flex;align-items:center;gap:12px;margin-bottom:14px">${spark(34,0)}<span style="font:800 28px Inter;color:${OR}">Konsep dari Claude</span></div>
    <div style="display:flex;align-items:center;gap:14px;font:800 28px Inter;color:${INK}">${['Konten','Trust','Minat beli'].map((x,k)=>`<span style="background:#F6F3EE;border-radius:14px;padding:10px 16px;opacity:${cl((t-kon-0.3-k*0.25)/0.3)}">${x}</span>`).join(`<span style="color:${OR}">→</span>`)}</div></div>`,{s0:.9}));
  h+=cursor(t,[[ide-0.4,900,950],[ide+0.1,420,440,1,0.5],[ide+0.45,780,410,1,0.35],[cat+0.1,470,770,1,0.7],[cat+1.4,700,960,0,0.9]],'Kamu',BLUE);
  h+=cursor(t,[[cat,1700,250],[cat+0.5,1180,430,1,0.6],[kon,1360,640,1,0.7],[kon+1.5,1600,560,0,0.8]],'Claude',OR);
  return h;},{in:'zoom',cam:'in',camAmt:0.2});}
{const T=ST(20);sc(T,t=>{let h='';const doc=w('dokumen',20),pre=w('presentasi',20),ker=w('kerangka',20),u=t-T;
  const sh=eio(cl((t-(doc-0.6))/0.7)),phase2=t>=ker-0.3;
  h+=P(lerp(960,480,sh),lerp(560,540,sh),`<div style="transform:scale(${lerp(1,0.78,sh)})">${E(t,T,`<div style="width:900px;height:620px;border-radius:30px;background:#FBFAF7;background-image:radial-gradient(#D9D4CB 1.6px,transparent 1.6px);background-size:34px 34px;box-shadow:0 30px 70px rgba(30,30,40,.12),0 0 0 1px rgba(0,0,0,.06);position:relative">
     ${[['Pengaruh media sosial ke minat beli?','#FFE58A',-3,60,70],['Gen Z, TikTok','#FFE58A',4,380,60],['Cari 3 jurnal Scopus','#C8E8FF',2,90,340],['Konten, trust, minat beli','#FFC9B8',-4,560,300]].map(([x,c,r,l,tp])=>`<div style="position:absolute;left:${l}px;top:${tp}px;width:250px;height:190px;padding:22px;box-sizing:border-box;background:${c};border-radius:8px;transform:rotate(${r}deg);font:700 28px Inter;text-align:left;box-shadow:0 10px 20px rgba(0,0,0,.1)">${x}</div>`).join('')}</div>`,{dy:0,s0:1})}</div>`);
  h+=P(lerp(960,480,sh),lerp(170,215,sh),E(t,T+0.1,H('Hasil brainstorming',56),{dy:0}));
  if(!phase2){
   h+=P(880,540,E(t,doc-0.3,arrow(t,doc-0.3,200,{c:OR}),{dy:0,s0:1}),{l:1});
   h+=P(1420,370,E(t,doc,`<div style="display:flex;align-items:center;gap:26px;width:660px;box-sizing:border-box;background:#fff;border-radius:26px;padding:26px 30px;box-shadow:0 20px 50px rgba(30,30,40,.12)">${chipIcon(lg('brands/googledocs','#4285F4',54),96,'#EEF3FF')}<div style="text-align:left">${H('Dokumen',64,{al:'left'})}${SUBT('Proposal penelitian',32,{al:'left'})}</div></div>`,{dx:50,dy:0}));
   h+=P(1420,710,E(t,pre,`<div style="display:flex;align-items:center;gap:26px;width:660px;box-sizing:border-box;background:#fff;border-radius:26px;padding:26px 30px;box-shadow:0 20px 50px rgba(30,30,40,.12)">${chipIcon(lg('brands/googleslides','#E8A600',54),96,'#FFF6DC')}<div style="text-align:left">${H('Presentasi',64,{al:'left'})}${SUBT('Slide untuk tim',32,{al:'left'})}</div></div>`,{dx:50,dy:0}));
  }else{
   h+=P(1330,200,E(t,ker-0.2,H('Kerangka berpikir',60),{dy:14}));
   const bx=(x,y,tl,a,c)=>P(x,y,E(t,a,`<div style="width:300px;box-sizing:border-box;background:${c||'#fff'};border-radius:22px;padding:24px;font:800 36px Inter;color:${c?'#fff':INK};box-shadow:0 14px 34px rgba(30,30,40,.12),0 0 0 2px ${c?c:'#E7E2DA'}">${tl}</div>`,{s0:.85}));
   h+=bx(1060,380,'Konten (X1)',ker);h+=bx(1060,700,'Trust (X2)',ker+0.25);h+=bx(1620,540,'Minat beli (Y)',ker+0.6,OR);
   h+=P(1225,420,E(t,ker+0.8,arrow(t,ker+0.8,210,{c:OR}),{dy:0,s0:1,css:'transform-origin:0 50%;'}),{l:1,css:''}).replace('translate(0,-50%)','translate(0,-50%) rotate(22deg)');
   h+=P(1225,660,E(t,ker+0.9,arrow(t,ker+0.9,210,{c:OR}),{dy:0,s0:1}),{l:1}).replace('translate(0,-50%)','translate(0,-50%) rotate(-22deg)');
   h+=P(1330,900,E(t,w('tim',20),`<div style="display:flex;align-items:center;gap:14px;font:700 32px Inter;color:${SUB}">${ico('users',OR,38)}Disusun bersama tim</div>`,{dy:12}));
  }
  return h;},{in:'blur',cam:'in',camAmt:0.2});}
{const T=ST(21);sc(T,t=>{let h='';
  h+=P(960,330,E(t,T+0.1,`<div style="display:flex;align-items:center;gap:22px">${chipIcon(ico('kanban',OR,56),110)}${H('Claude Whiteboards',80)}</div>`,{dy:16}));
  h+=P(960,520,badge(t,w('umum',21)-0.1,'ga','Tersedia umum',{fs:60}));
  h+=P(960,720,plans(t,[['Free',w('umum',21)+0.2,T+0.3],['Pro',w('umum',21)+0.2,T+0.3],['Max',w('umum',21)+0.2,T+0.3],['Ultra',w('umum',21)+0.2,T+0.3],['Team',w('umum',21)+0.2,T+0.3],['Enterprise',w('umum',21)+0.2,T+0.3]],{fs:40}));
  h+=P(960,860,E(t,w('umum',21)+0.6,SUBT('Paket Free belum bisa membagikan papan',30),{dy:10}));
  return h;},{in:'slide',cam:'in'});}

// ===== 04 Docs, Slides, Design =====
op(ST(22),4,'Docs, Slides, dan Design','Makin serius soal produktivitas');
{const T=ST(23);sc(T,t=>{let h='';
  h+=P(960,330,inl(t,[[[{i:'x',html:ico('file','#2F6BFF',62)},w('Docs',23)],['Docs,',w('Docs',23)],[{i:'x',html:ico('slide','#E8A600',62)},w('Slides',23)],['Slides,',w('Slides',23)],[{i:'x',html:ico('palette',OR,62)},w('Design',23)],[{w:'Design',c:OR},w('Design',23)]]],{fs:100}));
  h+=P(720,560,badge(t,w('beta',23)-0.3,'beta','Beta',{fs:50,strike:w('beta',23)+0.4}));
  h+=P(1000,560,E(t,w('beta',23)+0.35,arrow(t,w('beta',23)+0.35,120,{c:OR}),{dy:0,s0:1}),{l:1});
  h+=P(1300,560,badge(t,w('beta',23)+0.5,'ga','Keluar dari beta',{fs:50}));
  h+=P(960,770,plans(t,[['Free',w('gratis',23),w('semua',23)],['Pro',w('semua',23)+0.1,w('semua',23)],['Max',w('semua',23)+0.1,w('semua',23)],['Ultra',w('semua',23)+0.1,w('semua',23)]],{fs:46}));
  h+=P(960,128,E(t,T+0.2,SUBT('Sejak Oktober',34,{c:OR}),{dy:10}));
  return h;},{in:'blur',cam:'in'});}
{const T=ST(24);sc(T,t=>{let h='';
  h+=P(960,500,E(t,T+0.1,win(t,T+0.1,'ui_deck',{w:1440,title:'Dari percakapan jadi presentasi',start:0.4,zoom:[[T+1.5,1.12,50,60,2.5]]}),{dy:40,s0:.97}));
  [['file','Dokumen',w('dokumen',24)],['slide','Presentasi',w('presentasi',24)],['palette','Desain',w('desain',24)]].forEach(([ic,x,a],k)=>{
    h+=P(560+k*400,985,E(t,a-0.05,`<div style="display:flex;align-items:center;gap:12px;background:${INK};color:#fff;font:800 34px Inter;padding:14px 28px;border-radius:40px;white-space:nowrap">${ico(ic,OR2,30)}${x}</div>`,{s0:.8,dy:20}));});
  return h;},{in:'whip',cam:'in',camAmt:0.15});}
{const T=ST(25);sc(T,t=>{let h='';h+=P(960,505,E(t,T+0.1,win(t,T+0.1,'design',{w:1440,title:'Claude Design, langsung di chat',start:4.6,rate:1.2}),{dy:40,s0:.97}));h+=P(960,985,E(t,T+0.4,`<div style="display:flex;align-items:center;gap:12px;background:${INK};color:#fff;font:800 34px Inter;padding:14px 30px;border-radius:40px;white-space:nowrap">${ico('palette',OR2,30)}Terintegrasi di dalam chat</div>`,{s0:.8,dy:20}));return h;},{in:'blur',cam:'in',camAmt:0.15});}
{const T=ST(26);sc(T,t=>{let h='';const x=w('situs',26);const gone=eio(cl((t-x)/0.5));
  const tab=(lab,icon,active,o='')=>`<div style="display:flex;align-items:center;gap:12px;padding:14px 22px;border-radius:14px 14px 0 0;background:${active?'#fff':'#E4E1DB'};font:700 26px Inter;color:${INK};white-space:nowrap;${o}">${icon}${lab}<span style="margin-left:10px;opacity:.5">${ico('x',INK,20)}</span></div>`;
  h+=P(960,500,E(t,T+0.1,`<div style="width:1300px;border-radius:22px;overflow:hidden;box-shadow:0 40px 90px rgba(30,30,40,.16),0 0 0 1px rgba(0,0,0,.06);background:#fff">
    <div style="display:flex;align-items:flex-end;gap:8px;background:#ECE9E3;padding:14px 18px 0">${tab('Claude',spark(28,0),true)}${tab('Situs terpisah',ico('globe',SUB,26),false,`opacity:${1-gone};transform:translateY(${gone*40}px);max-width:${(1-gone)*400}px;overflow:hidden`)}</div>
    <div style="height:520px;display:flex;align-items:center;justify-content:center;gap:40px;background:#FAF9F6">${spark(90,t*20)}${H('Semua di satu chat',84)}</div></div>`,{dy:40,s0:.96}));
  h+=cursor(t,[[T+0.3,1300,850],[x-0.05,830,205,1,0.9],[x+1,1100,700,0,0.7]],'Kamu',BLUE);
  return h;},{in:'cut',cam:'in'});}
{const T=ST(27);sc(T,t=>{let h='';
  h+=P(960,500,E(t,T+0.1,win(t,T+0.1,'doclink',{w:1560,h:760,title:'Claude Docs · berbagi lewat link',zoom:[[T+0.2,1.5,15,50,0.9],[w('link',27),1.5,50,50,1.0],[w('tanpa',27),1.5,82,50,1.0],[w('akun',27)+0.5,1.0,50,50,1.0]]}),{dy:40,s0:.97}));
  h+=P(960,960,E(t,w('link',27),`<div style="display:flex;align-items:center;gap:14px;background:#fff;border-radius:40px;padding:14px 30px;box-shadow:0 10px 26px rgba(30,30,40,.12);font:700 32px Inter;color:${INK}">${ico('link',OR,34)}Buka tanpa akun Claude</div>`,{dy:20}));
  return h;},{in:'blur',cam:'in',camAmt:0.15});}

// ===== 05 Artifacts =====
op(ST(28),5,'Artifacts jadi aplikasi','Beta');
{const T=ST(29);sc(T,t=>{let h='';
  h+=P(700,520,E(t,T+0.1,clip(t,T+0.1,'ui_artifact',{w:1180,h:664,start:0}),{dx:-50,dy:0,s0:.97}));
  h+=P(1395,190,E(t,T+0.2,H('Tools interaktif',48,{al:'left'}),{dy:10}),{l:1});
  const calc=`<div style="display:grid;grid-template-columns:repeat(4,46px);gap:8px">${['7','8','9','÷','4','5','6','×','1','2','3','+'].map(x=>`<div style="height:40px;border-radius:10px;background:${'÷×+'.includes(x)?OR:'#F1EEE8'};color:${'÷×+'.includes(x)?'#fff':INK};font:700 22px Inter;display:flex;align-items:center;justify-content:center">${x}</div>`).join('')}</div>`;
  const quiz=`<div style="text-align:left;font:700 22px Inter;color:${INK}">Uji validitas pakai?<div style="margin-top:10px;display:flex;flex-direction:column;gap:8px">${['Cronbach alpha','Pearson r'].map((x,k)=>`<div style="padding:8px 14px;border-radius:10px;background:${k===1&&t>w('quiz',29)+0.8?'#E2F6E8':'#F1EEE8'};color:${k===1&&t>w('quiz',29)+0.8?GREEN:INK}">${x}</div>`).join('')}</div></div>`;
  const appx=`<div style="text-align:left;font:700 22px Inter;color:${INK}">Jadwal bimbingan<div style="margin-top:10px;display:flex;gap:8px">${['Sen','Rab','Jum'].map((x,k)=>`<div style="padding:8px 14px;border-radius:10px;background:${k===1?OR:'#F1EEE8'};color:${k===1?'#fff':INK}">${x}</div>`).join('')}</div></div>`;
  [['Kalkulator',calc,w('kalkulator',29)],['Quiz',quiz,w('quiz',29)],['Aplikasi sederhana',appx,w('aplikasi',29)]].forEach(([tl,body,a],k)=>{
    h+=P(1395,320+k*245,E(t,a-0.1,`<div style="width:430px;box-sizing:border-box;background:#fff;border-radius:24px;padding:20px 24px;box-shadow:0 16px 40px rgba(30,30,40,.12),0 0 0 1px rgba(0,0,0,.05);display:flex;gap:20px;align-items:center"><div style="flex:1;text-align:left"><div style="font:800 30px Inter;color:${INK};margin-bottom:10px">${tl}</div>${body}</div></div>`,{dx:50,dy:0}),{l:1,t:1});});
  return h;},{in:'slide',cam:'in',camAmt:0.2});}
{const T=ST(30);sc(T,t=>{let h='';const ins=w('diinstal',30),mac=w('Mac',30),wnd=w('Windows',30);
  h+=P(720,460,E(t,T+0.1,win(t,T+0.1,'install',{w:1180,h:640,title:'Artifact · Team planner',zoom:[[T+0.3,1.45,10,78,1.0],[mac-0.2,1.0,50,50,0.9]],marks:[[ins-0.1,8.5,88.5,34,7,'Install as app']]}),{dx:-40,dy:0,s0:.97}));
  const dock=`<div style="display:flex;align-items:flex-end;gap:16px;padding:16px 22px;border-radius:30px;background:rgba(255,255,255,.75);box-shadow:0 20px 50px rgba(30,30,40,.16),0 0 0 1px rgba(0,0,0,.06)">${['#5B8DEF','#F2B84B','#58C27D'].map(c=>`<div style="width:84px;height:84px;border-radius:20px;background:${c};opacity:.55"></div>`).join('')}<div style="width:84px;height:84px;border-radius:20px;background:${OR};display:flex;align-items:center;justify-content:center;font:800 46px Inter;color:#fff;transform:translateY(${-Math.abs(Math.sin(cl((t-mac)/1)*Math.PI*2))*22}px)">T</div></div>`;
  h+=P(1560,300,E(t,mac-0.1,`<div style="text-align:center">${dock}<div style="display:flex;align-items:center;justify-content:center;gap:12px;margin-top:16px">${lg('brands/apple','#000',34)}${H('Mac',40)}</div></div>`,{dy:30}));
  h+=P(1560,690,E(t,wnd-0.1,`<div style="text-align:center"><div style="display:flex;align-items:center;gap:10px;padding:12px 18px;border-radius:16px;background:#fff;box-shadow:0 20px 50px rgba(30,30,40,.16),0 0 0 1px rgba(0,0,0,.06)">${lg('color/microsoft-windows-icon','',60)}${['#5B8DEF','#58C27D'].map(c=>`<div style="width:60px;height:60px;border-radius:12px;background:${c};opacity:.5"></div>`).join('')}<div style="width:60px;height:60px;border-radius:12px;background:${OR};display:flex;align-items:center;justify-content:center;font:800 34px Inter;color:#fff;box-shadow:inset 0 -4px 0 rgba(0,0,0,.18)">T</div></div><div style="margin-top:16px">${H('Windows',40)}</div></div>`,{dy:30}));
  h+=P(720,905,E(t,w('ikon',30),SUBT('Lengkap dengan ikon dan jendelanya sendiri',34),{dy:12}));
  return h;},{in:'blur',cam:'in',camAmt:0.2});}
{const T=ST(31);sc(T,t=>{let h='';const ub=w('mengubah',31),done=ub+2.2,green=t>done;
  h+=P(960,540,E(t,T+0.1,`<div style="width:1280px;border-radius:24px;overflow:hidden;background:#fff;box-shadow:0 40px 90px rgba(30,30,40,.16),0 0 0 1px rgba(0,0,0,.06);text-align:left">
   <div style="height:50px;background:#F2F1EE;display:flex;align-items:center;padding:0 20px;gap:10px;border-bottom:1px solid #E5E3DE">${spark(26,0)}<span style="font:700 22px Inter;color:#77736C">Kalkulator IPK · artifact</span></div>
   <div style="padding:44px 60px;display:flex;gap:50px;align-items:center;background:#FBFAF7">
    <div style="flex:1">${H('Kalkulator IPK',60,{al:'left'})}<div style="margin-top:26px;display:flex;flex-direction:column;gap:14px">${[['Metodologi Penelitian','3 sks','A'],['Statistika','3 sks','B+'],['Bahasa Inggris','2 sks','A']].map(r=>`<div style="display:flex;gap:16px;font:600 28px Inter;color:${INK}"><span style="flex:1;background:#fff;border-radius:12px;padding:12px 18px;box-shadow:0 0 0 1px #E7E2DA">${r[0]}</span><span style="width:100px;background:#fff;border-radius:12px;padding:12px 18px;box-shadow:0 0 0 1px #E7E2DA">${r[1]}</span><span style="width:70px;background:#fff;border-radius:12px;padding:12px 18px;box-shadow:0 0 0 1px #E7E2DA">${r[2]}</span></div>`).join('')}</div>
     <div style="margin-top:30px;display:inline-flex;padding:18px 40px;border-radius:16px;font:800 32px Inter;color:#fff;background:${green?GREEN:INK};transform:scale(${green&&t<done+0.3?lerp(1.12,1,(t-done)/0.3):1})">Hitung IPK</div></div>
    <div style="width:340px;height:340px;border-radius:50%;background:#fff;box-shadow:0 0 0 1px #E7E2DA;display:flex;flex-direction:column;align-items:center;justify-content:center"><div style="font:800 110px Inter;letter-spacing:-.05em;color:${green?GREEN:INK}">3,78</div><div style="font:600 28px Inter;color:${SUB}">IPK</div></div></div></div>`,{dy:40,s0:.96}));
  h+=P(1180,860,E(t,ub-0.3,`<div style="display:flex;align-items:center;gap:14px;background:#fff;border-radius:22px;padding:14px 16px 14px 24px;box-shadow:0 20px 50px rgba(30,30,40,.20),0 0 0 2px ${OR};width:640px;box-sizing:border-box">${spark(32,t*40)}<span style="flex:1;font:500 28px Inter;color:${INK};text-align:left;white-space:nowrap">${esc('Ubah tombolnya jadi hijau'.slice(0,Math.floor(cl((t-ub)/1.3)*25)))}</span><div style="width:46px;height:46px;border-radius:12px;background:${OR};display:flex;align-items:center;justify-content:center">${UP}</div></div>`,{dy:30}));
  h+=P(960,150,E(t,w('tanpa',31),`<div style="display:flex;align-items:center;gap:14px;background:${INK};color:#fff;border-radius:40px;padding:14px 30px;font:800 34px Inter">${ico('x',OR2,30)}Tanpa kembali ke chat</div>`,{dy:-20}));
  return h;},{in:'whip',cam:'in',camAmt:0.2});}
{const T=ST(32);sc(T,t=>{let h='';
  [['Install artifact jadi aplikasi',T+0.2],['Ubah artifact dari dalam tampilannya',T+0.45]].forEach(([x,a],k)=>{
    h+=P(960,420+k*190,E(t,a,`<div style="display:flex;align-items:center;justify-content:space-between;gap:40px;width:1180px;box-sizing:border-box;background:#fff;border-radius:28px;padding:30px 40px;box-shadow:0 18px 44px rgba(30,30,40,.10)"><span style="font:800 44px Inter;letter-spacing:-.02em;color:${INK}">${x}</span>${badge(t,w('beta',32)-0.1+k*0.12,'beta','Beta',{fs:36})}</div>`,{dx:-60,dy:0}));});
  return h;},{in:'slide',cam:'in'});}

// ===== 06 Voice =====
op(ST(33),6,'Fitur suara','Voice mode · Apple Watch · Quick Write');
{const T=w('pembaruan',33)-0.2;sc(T,t=>{let h='';
  h+=P(960,460,E(t,T+0.1,`<div style="display:flex;align-items:center;gap:40px">${wave(t,18,220,OR,{bw:14,g:12})}<div style="width:220px;height:220px;border-radius:50%;background:${INK};display:flex;align-items:center;justify-content:center">${ico('mic','#fff',100,2)}</div>${wave(t+1.3,18,220,OR,{bw:14,g:12})}</div>`,{s0:.85}));
  h+=P(960,800,E(t,T+0.3,H('Banyak update kemampuan suara',72),{dy:20}));
  return h;},{in:'blur',cam:'in',camAmt:0.5});}
{const T=ST(34);sc(T,t=>{let h='';
  h+=P(420,560,E(t,T+0.1,`<div style="width:600px;height:760px;box-sizing:border-box;border-radius:44px;background:radial-gradient(ellipse 80% 60% at 50% 40%,#3A2A22,#141312);box-shadow:0 40px 90px rgba(20,20,30,.28);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:50px"><div style="width:${230+Math.sin(t*4)*14}px;height:${230+Math.sin(t*4)*14}px;border-radius:50%;background:radial-gradient(circle,${OR2},${OR} 60%,rgba(217,119,87,.0) 72%);display:flex;align-items:center;justify-content:center">${spark(110,t*30).replace(/#d97757/gi,'#fff')}</div>${wave(t,20,90,'#F1E7DE',{bw:8,g:7})}<div style="font:700 30px Inter;color:#CFC5BA">Mendengarkan...</div></div>`,{dy:50,s0:.95}));
  h+=P(1250,250,E(t,T+0.2,`<div style="display:flex;align-items:center;gap:26px;background:#fff;border-radius:60px;padding:16px 34px 16px 18px;box-shadow:0 14px 34px rgba(30,30,40,.12)"><div style="width:76px;height:76px;border-radius:50%;background:${OR};display:flex;align-items:center;justify-content:center">${ico('mic','#fff',40)}</div>${wave(t,22,70,INK,{bw:7,g:6})}<span style="font:700 30px Inter;color:${SUB}">Voice mode</span></div>`,{dy:20}));
  h+=P(1250,430,bubble(t,w('meminta',34)-0.1,'“Buatkan presentasi lima slide dari catatan rapat ini.”',{w:900,fs:34}));
  [['color/file-type-word','Dokumen',w('dokumen',34)],['color/file-type-powerpoint','Presentasi',w('presentasi',34)],['color/file-type-excel','Spreadsheet',w('spreadsheet',34)]].forEach(([g,x,a],k)=>{
    h+=P(930+k*320,700,E(t,a-0.1,`<div style="width:280px;box-sizing:border-box;background:#fff;border-radius:26px;padding:28px 0;box-shadow:0 16px 40px rgba(30,30,40,.10);display:flex;flex-direction:column;align-items:center;gap:16px">${lg(g,'',96)}<span style="font:800 32px Inter;color:${INK}">${x}</span></div>`,{s0:.85}));});
  h+=P(1250,900,E(t,w('sambil',34),SUBT('Sambil tetap berbicara',36,{c:OR}),{dy:10}));
  return h;},{in:'slide',cam:'in',camAmt:0.2});}
{const T=ST(35);sc(T,t=>{let h='';
  h+=P(560,540,E(t,T+0.1,`<div style="width:760px;height:900px;border-radius:40px;overflow:hidden;box-shadow:0 40px 80px rgba(30,30,40,.16)">${img('watch',t,T,{w:760,h:900,pos:'50% 50%',zoom:[[T+0.2,1.2,50,46,3]]})}</div>`,{dx:-50,dy:0,s0:.97}));
  h+=P(1080,400,E(t,w('Apple',35)-0.1,`<div style="display:flex;align-items:center;gap:22px">${lg('brands/apple','#000',90)}${H('Apple Watch',96,{al:'left'})}</div>`,{dx:40,dy:0}),{l:1});
  h+=P(1080,580,E(t,w('pergelangan',35)-0.1,SUBT('Ngobrol dengan Claude',44,{al:'left',c:INK}),{dy:12}),{l:1});
  h+=P(1080,650,E(t,w('pergelangan',35),SUBT('langsung dari pergelangan tangan',44,{al:'left'}),{dy:12}),{l:1});
  return h;},{in:'whip',cam:'in',camAmt:0.2});}
{const T=ST(36);sc(T,t=>{let h='';const b=w('berbicara',37),tr=w('menerjemahkan',37);
  h+=P(960,150,E(t,T+0.1,`<div style="display:flex;align-items:center;gap:22px">${chipIcon(ico('globe',OR,52),96)}${H('Terjemahan percakapan langsung',64)}${badge(t,T+0.4,'beta','Beta',{fs:30})}</div>`,{dy:16}));
  h+=P(560,430,E(t,b-0.3,`<div style="font:700 26px Inter;color:${SUB};text-align:left;margin-bottom:12px">Kamu · Bahasa Indonesia</div>`,{dy:8}));
  h+=P(560,520,bubble(t,b-0.2,'Boleh minta waktu sebentar untuk diskusi?',{w:720,fs:36}));
  h+=P(1360,690,E(t,tr-0.3,`<div style="font:700 26px Inter;color:${OR};text-align:right;margin-bottom:12px">Claude · English</div>`,{dy:8}));
  h+=P(1360,780,bubble(t,tr-0.2,'Could I have a moment to discuss?',{w:720,fs:36,bg:INK,c:'#fff'}));
  h+=P(960,650,E(t,tr-0.5,`<div style="display:flex;align-items:center;gap:16px">${spark(54,t*60)}${wave(t,10,60,OR,{bw:7,g:6})}</div>`,{s0:.8}));
  h+=P(960,940,E(t,w('suara',37),SUBT('Diterjemahkan lewat suara',34,{c:INK}),{dy:10}));
  return h;},{in:'blur',cam:'in'});}
{const T=ST(38);sc(T,t=>{let h='';const dk=w('mendiktekan',38),tx=w('teks',38);
  h+=P(720,520,E(t,T+0.1,win(t,T+0.1,'qwrite',{w:1160,h:720,title:'Email · aplikasi lain',zoom:[[dk-0.2,1.5,62,82,1.0],[tx+0.3,1.0,50,50,1.0]]}),{dx:-40,dy:0,s0:.97}));
  h+=P(1580,220,E(t,T+0.2,`<div style="display:flex;align-items:center;gap:16px">${chipIcon(ico('mic',OR,48),96)}${H('Quick Write',60,{al:'left'})}</div>`,{dx:40,dy:0}));
  h+=P(1580,470,E(t,dk-0.3,`<div style="text-align:center"><div style="font:700 28px Inter;color:${SUB};margin-bottom:18px">Tahan tombol</div><div style="display:flex;gap:16px;justify-content:center">${key(t,dk-0.3,'Right ⌘',{w:240,press:dk,hold:tx-dk+0.4})}</div><div style="font:600 24px Inter;color:${SUB};margin-top:16px">Windows: Right Ctrl</div></div>`,{dy:20}));
  h+=P(1580,800,E(t,tx-0.2,`<div style="display:flex;flex-direction:column;gap:12px;align-items:flex-start;background:#fff;border-radius:22px;padding:22px 26px;box-shadow:0 16px 40px rgba(30,30,40,.10);font:700 26px Inter;color:${INK};text-align:left"><span style="color:${SUB};font-weight:600">Cara aktifkan:</span>Settings › Desktop app<br>› Dictate anywhere</div>`,{dy:20}));
  return h;},{in:'slide',cam:'in',camAmt:0.15});}
{const T=ST(39);sc(T,t=>{let h='';const G=[['Halo',0],['Hello',1],['Hola',2],['Bonjour',3],['こんにちは',4],['Ciao',5],['안녕하세요',6],['Olá',7]];
  h+=P(960,330,E(t,T+0.1,`<div style="display:flex;align-items:center;gap:22px">${chipIcon(ico('globe',OR,58),110)}${H('Bahasa makin banyak',84)}</div>`,{dy:16}));
  h+=P(960,560,`<div style="display:flex;flex-wrap:wrap;gap:18px;justify-content:center;width:1780px">${G.map(([x,k])=>E(t,T+0.4+k*0.12,`<div style="background:#fff;border-radius:40px;padding:16px 32px;font:800 40px Inter;color:${k===0?OR:INK};box-shadow:0 12px 30px rgba(30,30,40,.10)">${x}</div>`,{s0:.7,dy:20})).join('')}</div>`);
  h+=P(960,780,E(t,w('voice',39),`<div style="display:flex;gap:20px">${['Voice mode','Diktasi'].map(x=>`<div style="display:flex;align-items:center;gap:12px;background:${INK};color:#fff;font:800 34px Inter;padding:14px 28px;border-radius:40px">${ico('mic',OR2,30)}${x}</div>`).join('')}</div>`,{dy:16}));
  return h;},{in:'zoom',cam:'in'});}
{const T=ST(40);sc(T,t=>{let h='';const R=[['Voice mode untuk dokumen','mic'],['Apple Watch','clock'],['Terjemahan langsung','globe'],['Quick Write','keyboard']];
  R.forEach(([x,ic],k)=>{h+=P(960,250+k*150,E(t,T+0.15+k*0.12,`<div style="display:flex;align-items:center;gap:26px;width:1100px;box-sizing:border-box;background:#fff;border-radius:26px;padding:22px 34px;box-shadow:0 14px 34px rgba(30,30,40,.09)">${ico(ic,OR,44)}<span style="flex:1;text-align:left;font:800 40px Inter;letter-spacing:-.02em;color:${INK}">${x}</span>${badge(t,w('beta',40)+k*0.08,'beta','Beta',{fs:30})}</div>`,{dx:-50,dy:0}));});
  const f=eo((t-w('bertahap',40))/1.6);
  h+=P(960,880,E(t,w('bertahap',40)-0.1,`<div style="width:1100px;text-align:left"><div style="font:700 28px Inter;color:${SUB};margin-bottom:12px">Dirilis bertahap</div><div style="height:18px;border-radius:9px;background:#EAE6DF;overflow:hidden"><div style="width:${(f*62).toFixed(1)}%;height:100%;background:${OR};border-radius:9px"></div></div></div>`,{dy:14}));
  return h;},{in:'blur',cam:'in'});}

// ===== 07 Google Workspace =====
{const T=ST(41);sc(T,t=>{let h='';
  h+=P(960,450,inl(t,[[['Pakai',T+0.15],[{i:'brands/googledocs',c:'#4285F4'},w('Docs',41)],['Docs,',w('Docs',41)],[{i:'brands/googlesheets',c:'#34A853'},w('Sheets',41)],['Sheets,',w('Sheets',41)],[{i:'brands/googleslides',c:'#E8A600'},w('Slides',41)],['Slides?',w('Slides',41)]]],{fs:96}));
  return h;},{in:'whip',cam:'in',camAmt:0.4});}
op(w('ada',41)-0.2,7,'Claude for Google Workspace','Beta publik · paket berbayar');
{const T=ST(42);sc(T,t=>{let h='';h+=lt(t,T+0.3,'Extensions › Claude','langsung di Google Docs');
  return h;},{in:'blur',pre:[full('gw_docs',T,{start:1.6,z0:1.0,z1:1.05})],cam:'in',camAmt:0.1});}
{const T=ST(43);sc(T,t=>{let h='';const cp=w('copy',43);
  h+=P(960,520,E(t,T+0.1,win(t,T+0.1,'gw_docs',{w:1400,title:'Google Docs + Claude',start:7.0,zoom:[[T+0.3,1.25,80,45,2.5]]}),{dy:40,s0:.97}));
  h+=P(250,560,key(t,w('berpindah',43)-0.1,'⌘C',{w:150,press:cp,hold:0.3}));
  h+=P(1670,560,key(t,w('berpindah',43)+0.1,'⌘V',{w:150,press:cp+0.4,hold:0.3}));
  const g=eo((t-cp-0.8)/0.4);if(g>0){h+=P(250,560,`<div style="width:${170*g}px;height:10px;border-radius:5px;background:#E5484D;transform:rotate(-30deg)"></div>`);h+=P(1670,560,`<div style="width:${170*g}px;height:10px;border-radius:5px;background:#E5484D;transform:rotate(-30deg)"></div>`);}
  h+=P(960,980,E(t,cp+0.8,`<div style="display:flex;align-items:center;gap:12px;background:${INK};color:#fff;border-radius:40px;padding:14px 30px;font:800 34px Inter">${CHK(30,OR2)}Tanpa pindah aplikasi, tanpa copy paste</div>`,{dy:20}));
  return h;},{in:'slide',cam:'in',camAmt:0.15});}
{const T=ST(44);sc(T,t=>{let h='';
  h+=P(960,250,E(t,T+0.1,`<div style="display:flex;align-items:center;gap:18px">${['brands/googledocs:#4285F4','brands/googlesheets:#34A853','brands/googleslides:#E8A600'].map(x=>chipIcon(lg(x.split(':')[0],x.split(':')[1],52),96)).join('')}${H('Claude for Google Workspace',64)}</div>`,{dy:16}));
  h+=P(960,440,badge(t,w('beta',44)-0.1,'beta','Beta publik',{fs:52}));
  h+=P(960,650,plans(t,[['Free',null,T+0.3],['Pro',w('berbayar',44),T+0.3],['Max',w('berbayar',44),T+0.3],['Ultra',w('berbayar',44),T+0.3],['Team',w('berbayar',44),T+0.3],['Enterprise',w('berbayar',44),T+0.3]],{fs:42}));
  h+=P(960,800,E(t,w('berbayar',44),SUBT('Untuk paket berbayar',36),{dy:12}));
  return h;},{in:'blur',cam:'in'});}

// ===== 08 Konektor =====
op(ST(45),8,'Konektor Gmail dan Drive','Lampiran, banyak akun, kirim file');
{const T=w('layanan',45)-0.2;sc(T,t=>{let h='';const u=t-T;
  const N=[['color/google-gmail','Gmail',-150],['color/google-calendar','Kalender',-90],['color/google-drive','Drive',-30],['color/slack-icon','Slack',30],['color/notion-icon','Notion',90],['color/chrome','Web',150]];
  h+=P(960,520,E(t,T,chipIcon(spark(110,u*30),190),{s0:.6}));
  N.forEach(([g,lab,ang],k)=>{const a=T+0.2+k*0.12,x=960+Math.sin(ang*Math.PI/180)*560,y=520-Math.cos(ang*Math.PI/180)*330,f=eo((t-a)/0.5);
    h+=`<svg width="1920" height="1080" style="position:absolute;left:0;top:0"><line x1="960" y1="520" x2="${lerp(960,x,f)}" y2="${lerp(520,y,f)}" stroke="${OR}" stroke-width="3" stroke-dasharray="3 10" stroke-linecap="round" opacity="${f*0.8}"/></svg>`;
    h+=P(x,y,E(t,a+0.2,`<div style="text-align:center">${chipIcon(lg(g,'',64),118)}<div style="font:800 28px Inter;color:${INK};margin-top:12px">${lab}</div></div>`,{s0:.6,dy:0}));});
  return h;},{in:'blur',cam:'in',camAmt:0.3});}
{const T=ST(46);const sp=w('kamu',46)-0.25;sc(T,t=>{let h='';
  h+=P(560,500,E(t,T+0.1,`<div style="width:820px;background:#fff;border-radius:26px;box-shadow:0 30px 70px rgba(30,30,40,.14),0 0 0 1px rgba(0,0,0,.05);overflow:hidden;text-align:left">
   <div style="display:flex;align-items:center;gap:16px;padding:22px 28px;border-bottom:1px solid #EEEAE4">${lg('color/google-gmail','',46)}<span style="font:800 30px Inter;color:${INK}">Kotak masuk</span></div>
   <div style="padding:28px">${H('Revisi Bab 2 dan data kuesioner',40,{al:'left'})}<div style="font:500 26px Inter;color:${SUB};margin-top:10px">dari: dosen.pembimbing@kampus.ac.id</div>
   <div style="display:flex;gap:18px;margin-top:28px">${[['color/file-type-pdf2','Bab2_revisi.pdf',w('PDF',46)],['color/file-type-word','Kuesioner.docx',w('Office',46)],['color/file-type-excel','Data_responden.xlsx',w('Office',46)+0.2]].map(([g,n,a])=>`<div style="${ent(t,a-0.1,{s0:.7,dy:20})}"><div style="display:flex;align-items:center;gap:12px;background:#F6F3EE;border-radius:16px;padding:14px 18px;font:700 22px Inter;color:${INK};white-space:nowrap">${lg(g,'',40)}${n}</div></div>`).join('')}</div></div></div>`,{dx:-50,dy:0}));
  h+=P(1060,500,E(t,w('membaca',46),arrow(t,w('membaca',46),150,{c:OR}),{dy:0,s0:1}),{l:1});
  h+=P(1520,420,E(t,w('membaca',46)+0.2,prompt(t,w('membaca',46)+0.4,'Ringkas semua lampiran dari email ini',{w:560,fs:28,td:1.6}),{dx:40,dy:0}));
  h+=P(1520,610,think(t,w('membaca',46)+2.5,'Membaca lampiran',{fs:28,s:36}));
  return h;},{in:'whip',cam:'in',camAmt:0.2});
 const T2=sp;sc(T2,t=>{let h='';
  h+=P(640,520,E(t,T2+0.1,win(t,T2+0.1,'gmail',{w:1080,h:640,title:'Gmail connector',zoom:[[T2+0.3,1.12,50,60,2.5]]}),{dx:-40,dy:0,s0:.97}));
  h+=P(1500,190,E(t,T2+0.2,H('Dalam satu percakapan',46),{dy:10}));
  [['color/google-gmail','Gmail','2 akun',w('Gmail',T2)],['color/google-calendar','Google Kalender','',w('Kalender',T2)],['color/google-drive','Google Drive','',w('Drive',T2)]].forEach(([g,n,s,a],k)=>{const on=t>a+0.3;
    h+=P(1500,350+k*170,E(t,a-0.15,`<div style="display:flex;align-items:center;gap:22px;width:580px;box-sizing:border-box;background:#fff;border-radius:24px;padding:22px 26px;box-shadow:0 14px 34px rgba(30,30,40,.10)">${lg(g,'',58)}<div style="flex:1;text-align:left"><div style="font:800 32px Inter;color:${INK}">${n}</div>${s?`<div style="font:600 22px Inter;color:${SUB}">${s}</div>`:''}</div><div style="width:76px;height:42px;border-radius:21px;background:${on?BLUE:'#DAD6CF'};position:relative"><div style="position:absolute;top:4px;left:${on?38:4}px;width:34px;height:34px;border-radius:17px;background:#fff;box-shadow:0 2px 5px rgba(0,0,0,.2)"></div></div></div>`,{dx:50,dy:0}));});
  return h;},{in:'blur',cam:'in',camAmt:0.2});}
{const T=ST(47);sc(T,t=>{let h='';
  h+=P(1050,540,E(t,T+0.1,win(t,T+0.1,'gw_conn',{w:1500,title:'Konektor di dalam Claude',start:1.2,zoom:[[w('terhubung',47)-0.3,1.6,62,68,1.2]]}),{dy:40,s0:.97}));
  h+=P(190,250,cal(t,T+0.15,'18','Des',{s:0.9}));
  h+=P(190,560,E(t,w('mengirim',47),`<div style="display:flex;flex-direction:column;gap:14px;align-items:center">${['Kirim file','Simpan file'].map((x,k)=>`<div style="${ent(t,w(k?'menyimpan':'mengirim',47),{s0:.8,dy:14})}"><div style="background:${INK};color:#fff;font:800 28px Inter;padding:12px 22px;border-radius:30px;white-space:nowrap">${x}</div></div>`).join('')}</div>`,{dy:0}));
  return h;},{in:'slide',cam:'in',camAmt:0.15});}
{const T=ST(48);sc(T,t=>{let h='';
  h+=P(420,520,E(t,T+0.1,`<div style="text-align:center">${chipIcon(spark(120,t*25),220)}<div style="font:800 40px Inter;color:${INK};margin-top:22px">Claude</div></div>`,{s0:.8}));
  h+=P(1500,520,E(t,T+0.2,`<div style="text-align:center">${chipIcon(lg('color/google-drive','',120),220)}<div style="font:800 40px Inter;color:${INK};margin-top:22px">Google Drive</div></div>`,{s0:.8}));
  h+=`<svg width="1920" height="1080" style="position:absolute;left:0;top:0"><path d="M560 470 Q960 220 1360 470" fill="none" stroke="#D9D4CB" stroke-width="4" stroke-dasharray="4 14" stroke-linecap="round"/></svg>`;
  [['color/file-type-pdf2',T+0.6],['color/file-type-word',T+1.5],['color/file-type-excel',T+2.4]].forEach(([g,a])=>{const f=eio(cl((t-a)/1.3));if(f<=0||f>=1)return;const x=lerp(560,1360,f),y=470-Math.sin(f*Math.PI)*250+(1-f)*0;
    h+=P(x,y,`<div style="transform:rotate(${lerp(-12,12,f)}deg) scale(${1+Math.sin(f*Math.PI)*0.15})">${chipIcon(lg(g,'',62),104)}</div>`);});
  h+=P(960,860,E(t,w('praktis',48)-0.3,H('Baca dan pindahkan file, lebih praktis',60),{dy:16}));
  return h;},{in:'blur',cam:'in'});}

// ===== 09 Plugins & Marketplace =====
op(ST(49),9,'Plugins dan Marketplace','Satu halaman untuk semuanya');
{const T=ST(50);sc(T,t=>{let h='';const m=w('disatukan',51);const g=eio(cl((t-m)/0.9));
  const C=[['Skill','book',330,300,-8],['Konektor','plug',1590,330,7],['Plugin','app',980,820,-5]];
  C.forEach(([x,ic,px,py,r],k)=>{const a=w(k===0?'skill':k===1?'konektor':'plugin',50);
    h+=P(lerp(px,760,g),lerp(py,330+k*190,g),E(t,a-0.1,`<div style="display:flex;align-items:center;gap:20px;width:${lerp(420,500,g)}px;box-sizing:border-box;background:#fff;border-radius:24px;padding:22px 28px;box-shadow:0 16px 40px rgba(30,30,40,.10);transform:rotate(${lerp(r,0,g)}deg) scale(${lerp(1,0.9,g)})">${chipIcon(ico(ic,OR,40),70,'#F6F3EE')}<span style="font:800 38px Inter;color:${INK}">${x}</span></div>`,{s0:.8}));});
  if(t<m)h+=P(960,560,E(t,w('beberapa',50),SUBT('Dulu: tersebar di beberapa tempat',40),{dy:12,out:m-0.3}));
  h+=P(1360,520,E(t,m+0.4,`<div style="width:560px;box-sizing:border-box;background:#fff;border-radius:30px;padding:34px;box-shadow:0 30px 70px rgba(30,30,40,.14),0 0 0 3px ${OR};text-align:left"><div style="display:flex;align-items:center;gap:16px">${spark(46,t*20)}${H('Plugins',64,{al:'left'})}</div><div style="font:600 28px Inter;color:${SUB};margin-top:14px">Satu halaman untuk skill, konektor, dan plugin</div></div>`,{dx:60,dy:0}));
  h+=P(960,140,E(t,w('sejak',51),SUBT('Sejak November',34,{c:OR}),{dy:10}));
  return h;},{in:'blur',cam:'in',camAmt:0.2});}
{const T=ST(52);sc(T,t=>{let h='';
  h+=P(470,600,E(t,T+0.1,win(t,T+0.1,'ui_skills',{w:820,h:620,title:'Claude di aplikasi kerja',start:5.4}),{dx:-50,dy:0,s0:.97}));
  h+=P(960,200,E(t,T+0.2,`<div style="display:flex;align-items:center;gap:18px">${chipIcon(ico('store',OR,52),100)}${H('Claude Marketplace',66,{al:'left'})}</div>`,{dx:30,dy:0}),{l:1});
  const G=[['color/slack-icon','Slack','Konektor',w('konektor',52)],['color/notion-icon','Notion','Konektor',w('konektor',52)+0.12],['color/google-drive','Google Drive','Konektor',w('konektor',52)+0.24],['color/chrome','Claude in Chrome','Produk',w('produk',52)],['ic:book','Academic skills','Plugin',w('plugin',52)],['ic:tool','Skill kamu sendiri','Plugin',w('plugin',52)+0.12]];
  G.forEach(([g,n,k2,a],k)=>{const x=960+(k%3)*300,y=360+Math.floor(k/3)*300;
    h+=P(x,y,E(t,a-0.1,`<div style="width:280px;box-sizing:border-box;background:#fff;border-radius:24px;padding:22px;box-shadow:0 14px 34px rgba(30,30,40,.10),0 0 0 1px rgba(0,0,0,.05);text-align:left">${g.startsWith('ic:')?chipIcon(ico(g.slice(3),OR,40),70,'#F6F3EE'):lg(g,'',62)}<div style="font:800 30px Inter;color:${INK};margin-top:16px;white-space:nowrap">${n}</div><div style="font:600 22px Inter;color:${SUB};margin-top:4px">${k2}</div></div>`,{s0:.85}),{l:1,t:1});});
  
  return h;},{in:'whip',cam:'in',camAmt:0.15});}
{const T=ST(53);sc(T,t=>{let h='';
  h+=P(1340,540,E(t,T+0.1,win(t,T+0.1,'ui_connect',{w:960,h:620,title:'Claude',start:0}),{dx:50,dy:0,s0:.97}));
  [['search','Cari',w('mencari',53)],['plug','Pasang',w('mencari',53)+0.5],['grid','Kelola',w('mengelola',53)]].forEach(([ic,x,a],k)=>{
    h+=P(160,330+k*200,E(t,a-0.1,`<div style="display:flex;align-items:center;gap:28px">${chipIcon(ico(ic,OR,58),120)}${H(x,110,{al:'left'})}</div>`,{dx:-50,dy:0}),{l:1});});
  h+=P(160,940,E(t,w('mudah',53)-0.2,SUBT('Kemampuan tambahan jadi lebih mudah diatur',34,{al:'left',c:OR}),{dy:10}),{l:1});
  return h;},{in:'slide',cam:'in',camAmt:0.2});}

// ===== 10 Library =====
op(ST(54),10,'Library','Chat dan artifact di satu tempat');
{const T=ST(55);sc(T,t=>{let h='';const col=w('mengumpulkan',55);
  h+=P(560,520,E(t,T+0.1,win(t,T+0.1,'library',{w:900,h:620,title:'claude.ai',zoom:[[T+0.3,1.5,45,58,1.0]],marks:[[T+1.2,23,55.5,54,10,'Your library']]}),{dx:-40,dy:0,s0:.97}));
  const items=[['chat','Rangkuman jurnal'],['app','Kalkulator IPK'],['chat','Revisi Bab 1'],['grid','Tracker skripsi'],['file','Draft proposal'],['chat','Ide judul']];
  items.forEach(([ic,n],k)=>{const a=col+k*0.18,gx=1220+(k%2)*300,gy=300+Math.floor(k/2)*170;
    h+=P(gx,gy,E(t,a,`<div style="display:flex;align-items:center;gap:14px;width:280px;box-sizing:border-box;background:#fff;border-radius:20px;padding:18px 20px;box-shadow:0 12px 30px rgba(30,30,40,.10)">${ico(ic,OR,34)}<span style="font:800 24px Inter;color:${INK};white-space:nowrap">${n}</span></div>`,{dx:60,dy:-20,s0:.8}),{l:1});});
  h+=P(1520,860,E(t,w('ditemukan',55)-0.2,`<div style="display:flex;align-items:center;gap:14px;background:#fff;border-radius:40px;padding:14px 28px;box-shadow:0 10px 26px rgba(30,30,40,.12);font:700 30px Inter;color:${INK}">${ico('search',OR,32)}Gampang dicari lagi</div>`,{dy:14}));
  return h;},{in:'blur',cam:'in',camAmt:0.15});}
{const T=ST(56);const ch=[['Revisi Bab 1',w('percakapan',56)+0.6],['Kuesioner variabel',w('Misalnya',57)+0.4],['Analisis SmartPLS',w('dikumpulkan',57)],['Resep nasi goreng',null]];
 sc(T,t=>{let h='';const fx=1430,fy=520;
  h+=P(fx,fy,E(t,w('proyek',56)-0.2,`<div style="width:560px;height:600px;box-sizing:border-box;background:#fff;border-radius:30px;padding:34px;box-shadow:0 30px 70px rgba(30,30,40,.14),0 0 0 3px ${OR};text-align:left"><div style="display:flex;align-items:center;gap:16px">${chipIcon(ico('folder',OR,44),80,'#FBEFE9')}<div>${H('Proyek: Skripsi',44,{al:'left'})}<div style="font:600 24px Inter;color:${SUB}">${ch.filter(c=>c[1]&&t>c[1]+0.9).length} percakapan</div></div></div></div>`,{dx:60,dy:0}));
  ch.forEach(([n,a],k)=>{const ox=420,oy=300+k*150;let x=ox,y=oy;const f=a?eio(cl((t-a)/0.9)):0,fin=a&&t>a+0.9;
    if(a){x=lerp(ox,fx,f);y=lerp(oy,fy-120+[0,1,2][k]*110,f);}
    const card=`<div style="display:flex;align-items:center;gap:16px;width:${lerp(520,470,f)}px;box-sizing:border-box;background:${fin?'#F6F3EE':'#fff'};border-radius:20px;padding:20px 24px;box-shadow:0 ${fin?0:14}px 34px rgba(30,30,40,.10),0 0 0 1px rgba(0,0,0,.05);transform:rotate(${Math.sin(f*Math.PI)*4}deg)">${ico('chat',k===3?'#B6B0A7':OR,34)}<span style="font:800 30px Inter;color:${k===3?'#A39D94':INK};white-space:nowrap">${n}</span></div>`;
    h+=P(x,y,E(t,T+0.15+k*0.1,card,{dx:-40,dy:0}),{z:a&&f>0&&!fin?5:1});
    if(a)h+=cursor(t,[[a-0.6,ox+120,oy+40],[a,ox+140,oy+20,1,0.5],[a+0.9,x+150,y+20,0,0.9]],k===0?'Kamu':'',BLUE).replace(/opacity:[0-9.]+;transform:scale/,m=>t>a+1.1?'opacity:0;transform:scale':m);});
  h+=P(420,150,E(t,T+0.1,H('Chat lama',54,{al:'center'}),{dy:10}));
  return h;},{in:'whip',cam:'in',camAmt:0.15});}
{const T=ST(58);sc(T,t=>{let h='';
  h+=P(960,180,E(t,T+0.1,H('Siapa yang bisa pakai?',64),{dy:12}));
  h+=P(330,390,E(t,T+0.2,`<div style="display:flex;align-items:center;gap:16px">${ico('book',OR,46)}${H('Library',50,{al:'left'})}</div>`,{dx:-30,dy:0}),{l:1});
  h+=P(1230,390,plans(t,[['Free',w('gratis',58),T+0.25],['Pro',w('berbayar',58),T+0.25],['Max',w('berbayar',58),T+0.25],['Ultra',w('berbayar',58),T+0.25]],{fs:40}));
  h+=P(330,640,E(t,ST(59)+0.4,`<div style="display:flex;align-items:center;gap:16px">${ico('folder',OR,46)}${H('Pindah chat ke proyek',50,{al:'left'})}</div>`,{dx:-30,dy:0}),{l:1});
  h+=P(1360,640,plans(t,[['Free',null,ST(59)+0.5],['Pro',w('Pro',59),ST(59)+0.5],['Max',w('Max',59),ST(59)+0.5],['Ultra',w('Ultra',59),ST(59)+0.5]],{fs:40}));
  h+=P(1360,770,badge(t,w('beta',59),'beta','Beta',{fs:32}));
  return h;},{in:'slide',cam:'in'});}

// ===== Rekap =====
{const T=ST(60);const F=['Widget','Sheets','Whiteboards','Docs, Slides, Design','Artifacts','Suara','Google Workspace','Konektor','Plugins','Library'];
 sc(T,t=>{let h='';h+=P(960,150,E(t,T+0.1,`<div style="display:flex;align-items:center;gap:18px">${spark(60,t*25)}${H('10 pembaruan Claude',72)}</div>`,{dy:14}));
  F.forEach((x,k)=>{const col=k%5,row=Math.floor(k/5);h+=P(230+col*365,420+row*300,E(t,T+0.35+k*0.12,`<div style="width:330px;height:250px;box-sizing:border-box;background:${k%3===0?INK:'#fff'};border-radius:28px;padding:28px;box-shadow:0 16px 40px rgba(30,30,40,.10);display:flex;flex-direction:column;justify-content:space-between;text-align:left"><span style="font:800 56px Inter;letter-spacing:-.04em;color:${OR}">${String(k+1).padStart(2,'0')}</span><span style="font:800 34px Inter;letter-spacing:-.02em;color:${k%3===0?'#fff':INK};line-height:1.1">${x}</span></div>`,{s0:.85,dy:30}));});
  return h;},{in:'zoom',cam:'out',camAmt:0.3});}
{const T=ST(61);sc(T,t=>{let h='';
  h+=P(560,520,E(t,T+0.1,`<div style="display:flex;flex-direction:column;gap:20px;align-items:flex-start">${bubble(t,T+0.2,'Apa itu variabel moderasi?',{fs:38,w:700})}${bubble(t,T+0.6,'Variabel moderasi adalah...',{fs:38,w:700,bg:'#fff'})}</div>`,{dx:-40,dy:0}));
  const g=eo((t-w('bukan',61))/0.4);h+=P(560,520,`<div style="width:${760*g}px;height:12px;border-radius:6px;background:#E5484D;transform:rotate(-12deg)"></div>`);
  h+=P(1380,520,E(t,w('bukan',61),`<div style="text-align:left">${H('Bukan cuma',100,{al:'left'})}${H('tanya jawab',100,{al:'left',c:OR})}</div>`,{dx:40,dy:0}));
  return h;},{in:'blur',cam:'in'});}
{const T=ST(62);sc(T,t=>{let h='';
  [['tool','Membuat tools','Artifacts jadi aplikasi',w('tools',62)],['grid','Mengelola pekerjaan','Sheets, Docs, Library',w('mengelola',62)],['users','Berkolaborasi','Whiteboards, Workspace',w('berkolaborasi',62)]].forEach(([ic,x,s,a],k)=>{
    h+=P(380+k*580,540,E(t,a-0.15,`<div style="width:520px;height:560px;box-sizing:border-box;background:${k===1?INK:'#fff'};border-radius:34px;padding:44px;box-shadow:0 20px 50px rgba(30,30,40,.12);display:flex;flex-direction:column;justify-content:space-between;text-align:left">${chipIcon(ico(ic,OR,64),130,k===1?'#2A2826':'#F6F3EE')}<div><div style="font:800 54px Inter;letter-spacing:-.03em;color:${k===1?'#fff':INK};line-height:1.05">${x}</div><div style="font:600 28px Inter;color:${k===1?'#BDB5AA':SUB};margin-top:14px">${s}</div></div></div>`,{dy:60,s0:.94}));});
  h+=P(960,150,E(t,T+0.1,SUBT('Ekosistemnya makin berkembang',40,{c:INK}),{dy:10}));
  return h;},{in:'slide',cam:'in',camAmt:0.2});}
{const T=ST(63);sc(T,t=>{let h='';
  h+=P(960,230,E(t,T+0.1,H('Perlu diingat',84),{dy:16}));
  h+=P(960,390,badge(t,w('beta',63)-0.1,'beta','Beberapa fitur masih beta',{fs:44}));
  [['Akun A',[1,1,0]],['Akun B',[1,0,1]],['Akun C',[0,1,1]]].forEach(([n,v],k)=>{const a=w('berbeda',63)+k*0.15-0.3;
    h+=P(500+k*460,700,E(t,a,`<div style="width:400px;box-sizing:border-box;background:#fff;border-radius:26px;padding:28px;box-shadow:0 16px 40px rgba(30,30,40,.10);text-align:left"><div style="font:800 34px Inter;color:${INK};margin-bottom:18px">${n}</div>${['Widget','Quick Write','Workspace'].map((f,i)=>`<div style="display:flex;align-items:center;justify-content:space-between;font:600 26px Inter;color:${v[i]?INK:'#B3ADA4'};padding:8px 0">${f}<span style="width:34px;height:34px;border-radius:50%;background:${v[i]?'#E2F6E8':'#F1EEE8'};display:flex;align-items:center;justify-content:center">${v[i]?CHK(22,GREEN):ico('x','#B3ADA4',18,3)}</span></div>`).join('')}</div>`,{dy:30}));});
  return h;},{in:'blur',cam:'in'});}
{const T=ST(64);sc(T,t=>{let h='';const u=T+0.5,url='claude.com/changelog',n=Math.floor(cl((t-u)/1.2)*url.length);
  const rows=[['18 Des','Kirim dan simpan file lewat konektor'],['18 Des','Skill dari server MCP'],['17 Des','Claude Sheets tersedia umum'],['17 Des','Claude Whiteboards tersedia umum'],['17 Des','Quick Write (beta)']];
  h+=P(960,540,E(t,T+0.1,`<div style="width:1500px;border-radius:24px;overflow:hidden;background:#fff;box-shadow:0 40px 90px rgba(30,30,40,.16),0 0 0 1px rgba(0,0,0,.06)">
   <div style="display:flex;align-items:center;gap:18px;background:#F2F1EE;padding:16px 22px;border-bottom:1px solid #E5E3DE"><span style="display:flex;gap:9px"><i style="width:13px;height:13px;border-radius:7px;background:#FF5F57"></i><i style="width:13px;height:13px;border-radius:7px;background:#FEBC2E"></i><i style="width:13px;height:13px;border-radius:7px;background:#28C840"></i></span>
    <div style="flex:1;display:flex;align-items:center;gap:12px;background:#fff;border-radius:12px;padding:10px 18px;font:600 28px Inter;color:${INK};text-align:left">${ico('search','#8E8A83',26)}${url.slice(0,n)}<span style="width:3px;height:30px;background:${OR};opacity:${n<url.length?(Math.floor(t*2.4)%2?0.2:1):0}"></span></div></div>
   <div style="padding:40px 60px;text-align:left;background:#FBFAF7;min-height:560px;box-sizing:border-box">${t>u+1.4?`${E(t,u+1.4,`<div style="display:flex;align-items:center;gap:16px;margin-bottom:26px">${lg('color/anthropic-icon','',44)}${H('Changelog',56,{al:'left'})}</div>`,{dy:10})}${rows.map((r,k)=>E(t,u+1.6+k*0.15,`<div style="display:flex;gap:30px;align-items:center;padding:16px 0;border-bottom:1px solid #ECE8E1"><span style="font:700 26px Inter;color:${SUB};width:110px">${r[0]}</span><span style="font:800 32px Inter;color:${INK}">${r[1]}</span></div>`,{dx:30,dy:0})).join('')}`:''}</div></div>`,{dy:40,s0:.97}));
  h+=P(960,120,E(t,w('changelog',64)-0.2,`<div style="display:flex;align-items:center;gap:12px;font:800 34px Inter;color:${INK}">${ico('check',GREEN,36,3)}Sumber resmi Anthropic</div>`,{dy:-14}));
  return h;},{in:'whip',cam:'in',camAmt:0.15});}
{const T=ST(65);sc(T,t=>{let h='';
  h+=P(700,520,E(t,T+0.1,`<div style="width:900px;height:506px;border-radius:26px;overflow:hidden;position:relative;background:${INK};box-shadow:0 40px 90px rgba(30,30,40,.22)">
   <div style="position:absolute;inset:0;background:radial-gradient(ellipse 70% 80% at 30% 40%,rgba(217,119,87,.45),rgba(217,119,87,0) 70%)"></div>
   <div style="position:absolute;left:60px;top:70px;text-align:left">${spark(90,t*15)}<div style="font:800 96px Inter;letter-spacing:-.04em;color:#fff;margin-top:20px;line-height:1">Claude Duet</div><div style="font:600 34px Inter;color:${OR2};margin-top:14px">Video sebelumnya</div></div>
   <div style="position:absolute;right:50px;bottom:50px;width:120px;height:120px;border-radius:50%;background:#FF0000;display:flex;align-items:center;justify-content:center"><svg width="50" height="50" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="#fff"/></svg></div></div>`,{dx:-40,dy:0,s0:.95}));
  h+=P(1440,460,E(t,w('Linknya',66)-0.2,`<div style="text-align:left">${H('Linknya ada',84,{al:'left'})}${H('di layar',84,{al:'left',c:OR})}</div>`,{dx:40,dy:0}));
  h+=P(1440,680,E(t,w('Linknya',66),arrow(t,w('Linknya',66),220,{c:OR}),{dy:0}),{}).replace('translate(-50%,-50%)','translate(-50%,-50%) scaleX(-1)');
  return h;},{in:'blur',cam:'in'});}
{const T=ST(67);sc(T,t=>{let h='';const lk=w('like',67),sb=w('subscribe',67),cm=w('komentar',67),liked=t>=lk+0.1,subd=t>=sb+0.1;
  h+=P(960,190,E(t,T+0.1,`<div style="display:flex;align-items:center;gap:20px">${chipIcon(lg('color/youtube-icon','',62),104)}${H('NotYourLecture',64)}</div>`,{dy:14}));
  h+=P(640,420,E(t,T+0.25,`<div style="display:flex;align-items:center;gap:16px;padding:24px 44px;border-radius:60px;background:${liked?INK:'#EDEAE4'};color:${liked?'#fff':INK};font:800 46px Inter;transform:scale(${t>lk&&t<lk+0.2?0.92:1})">${ico('thumb',liked?'#fff':INK,44)}Like</div>`,{s0:.85}));
  h+=P(1240,420,E(t,T+0.35,`<div style="display:flex;align-items:center;gap:14px;padding:24px 50px;border-radius:60px;background:${subd?'#EDEAE4':'#0F0F0F'};color:${subd?INK:'#fff'};font:800 46px Inter;transform:scale(${t>sb&&t<sb+0.2?0.92:1})">${subd?CHK(36,INK):''}${subd?'Subscribed':'Subscribe'}</div>`,{s0:.85}));
  const q='Fitur favoritku: Claude Sheets!',n=Math.floor(cl((t-cm-0.3)/1.6)*q.length);
  h+=P(960,680,E(t,cm-0.2,`<div style="display:flex;align-items:center;gap:20px;width:1100px;box-sizing:border-box;background:#fff;border-radius:24px;padding:24px 30px;box-shadow:0 16px 40px rgba(30,30,40,.12)">${ico('chat',OR,44)}<span style="flex:1;text-align:left;font:500 36px Inter;color:${n?INK:'#A3A09A'}">${n?esc(q.slice(0,n)):'Tulis komentar...'}</span></div>`,{dy:20}));
  h+=P(960,860,E(t,w('fitur',67),H('Fitur mana yang paling menarik buat kamu?',50,{c:OR}),{dy:14}));
  h+=cursor(t,[[T+0.3,1500,950],[lk,660,430,1,0.8],[sb,1260,430,1,0.8],[cm+0.1,700,690,1,0.8]],'Kamu',BLUE);
  return h;},{in:'slide',cam:'in'});}

// ---------- resolve timing ----------
L.sort((a,b)=>a.T-b.T);
L.forEach((s,i)=>{s.t0=i===0?0:s.T;});
L.forEach((s,i)=>{s.t1=i<L.length-1?L[i+1].t0:V.dur;const nx=L[i+1];s.outT=nx?({whip:'whip',blur:'blur',zoom:'blur',slide:'slide'}[nx.in]||'cut'):'blur';
  s.els.forEach(e=>{if(e.type==='full')e.until=s.t1;});});
// SFX (YouTube = minimal): soft airy whoosh into each feature opener, a light pop on the spark, nothing on ordinary cuts
const cues=[{t:0.15,n:'pool/04_whoosh_click',g:-13}];
L.forEach(s=>{if(s.opener){cues.push({t:+(s.t0-0.25).toFixed(3),n:'pool/ref_15_crisp_transition_swish',g:-11});cues.push({t:+(s.t0+0.12).toFixed(3),n:'pool/13_hollow_pop_tinkle',g:-17});}});
window.CUES=cues;
const LT=['#FFFFFF','#F7F8FB'],CR=['#FCF8F2','#F4EADF'],BK=['#1B1A19','#050505'];
let oi=0;const secs=[{t0:0,color:OR,bg:LT,dark:false}];L.forEach((s,i)=>{if(s.opener){secs.push({t0:s.t0,color:OR,bg:BK,dark:true});secs.push({t0:s.t1,color:OR,bg:(++oi%3===2)?CR:LT,dark:false});}});
window.SPEC={captions:false,lucide:false,bgGrid:0,flatGrid:1,flatGridDark:0,glowLight:0.2,boldFont:'Inter',orbit:0,shots:false,letterbox:false,bgTiles:0,bgLife:0,
 watermark:{logo:'color/youtube-icon',logoSize:46,text:'NotYourLecture'},uiScale:1,bold:[],accent:[],scenes:L,total:V.dur,sections:secs};
})();
