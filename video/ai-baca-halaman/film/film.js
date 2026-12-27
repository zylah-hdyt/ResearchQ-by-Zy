const IC='../../assets/icons/color/',COR='#F4580E',CLY='#D97757',BLU='#1765FF',GR='#12A15B',YEL='#FFC400',S=st,q=(e,s)=>e.querySelector(s),qa=(e,s)=>[...e.querySelectorAll(s)];
const mix=(a,b,p)=>`rgb(${[0,1,2].map(i=>Math.round(L(parseInt(a.slice(1+i*2,3+i*2),16),parseInt(b.slice(1+i*2,3+i*2),16),cl(p)))).join()})`;
const io3=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2,tr=(t,a,d,e=io3)=>e(cl((t-a)/d)),dg=(v,n=1)=>v.toFixed(n).replace('.',','),kick=(t,a,k=.05)=>t>a?k*Math.exp(-(t-a)/.13)*Math.cos((t-a)*20):0;
// ===== moving silk backgrounds and pale rings =====
const TH={blue:[['#8FB6FF','#2F6BFF'],['#6FA0FF','#1B50EA'],['#B3CEFF','#3F7BFF'],['#5C90FF','#1443D0'],['#9CC0FF','#2C66F6'],['#4F86FF','#0E36B4']],
 ember:[['#8A3608','#1A0C05'],['#4A1C06','#0B0604'],['#C9540F','#200E05'],['#3A1605','#080403'],['#A5430B','#160A04'],['#2A1004','#050302']],
 sun:[['#FFD08A','#FF9A2E'],['#FFB85C','#F57A12'],['#FFE0AE','#FFA83C'],['#FFA845','#E9640A'],['#FFCB80','#FB8C20'],['#FF9A38','#D95605']]};
function waves(par,th){const c=document.createElement('canvas');c.width=360;c.height=640;c.style.cssText='position:absolute;inset:0;width:1080px;height:1920px';par.appendChild(c);return Object.assign(c,{g:c.getContext('2d'),th})}
function drawW(c,t,ph=0){const g=c.g,k=TH[c.th];g.setTransform(1,0,0,1,0,0);g.fillStyle=k[0][1];g.fillRect(0,0,360,640);g.translate(180,320);g.rotate(-.5);
 for(let i=0;i<6;i++){const y0=-430+i*150,A=46+i%3*16,cy=x=>y0+A*Math.sin(x*.0092+i*1.9+ph+t*(.22+i*.03))+18*Math.sin(x*.019-i+t*.17);
  g.beginPath();g.moveTo(-460,520);for(let x=-460;x<=460;x+=20)g.lineTo(x,cy(x));g.lineTo(460,520);g.closePath();
  const G=g.createLinearGradient(0,y0-A,0,y0+210);G.addColorStop(0,k[i][0]);G.addColorStop(c.th=='ember'?.2:.32,k[i][1]);G.addColorStop(1,k[(i+1)%6][1]);g.shadowColor=c.th=='blue'?'rgba(8,30,130,.45)':c.th=='sun'?'rgba(150,60,0,.35)':'rgba(0,0,0,.6)';g.shadowBlur=26;g.shadowOffsetY=-8;g.fillStyle=G;g.fill()}}
const RC={w:['#FFFFFF','#FFF3E6','#FFE2C4','#F08A34'],b:['#FFFFFF','#EAF0FF','#D5E1FE','#3E77F2']};
function rings(par,cy=780,k='w'){const c=RC[k],e=el(par,`width:1080px;height:1920px;background:radial-gradient(circle at 50% 42%,${c[0]} 0,${c[1]} 46%,${c[2]} 100%)`,`<svg width="1080" height="1920">${[0,1,2,3,4].map(()=>`<circle cx="540" cy="${cy}" fill="none" stroke="${c[3]}" stroke-width="2.5"/>`).join('')}</svg>`);e.r=qa(e,'circle');return e}
function drawR(e,t){e.r.forEach((c,i)=>{const u=(i+t*.16)%5;c.setAttribute('r',180+u*250);c.setAttribute('opacity',(.6*Math.sin(Math.PI*u/5)).toFixed(3))})}
// ===== helpers =====
const at=(e,fx,fy,sx,sy,s,o=1,r=0)=>{if(!vis(e,o>.002))return;e.style.opacity=o;e.style.transformOrigin='0 0';e.style.transform=`translate(${sx}px,${sy}px) rotate(${r}deg) scale(${s}) translate(${-fx}px,${-fy}px)`};
const reset=l=>{l.style.transform='none';l.style.clipPath='none';l.style.webkitMaskImage='none';l.style.zIndex=0};
function slot(l,p,x,y,w,h,r){const s=L(1,w/1080,p),H1=L(1920,h/(w/1080),p),c=(1920-H1)/2;l.style.transform=`translate(${L(540,x,p)}px,${L(960,y,p)}px) scale(${s}) translate(-540px,-960px)`;l.style.clipPath=p<=0?'none':`inset(${c}px 0 round ${r*Math.min(1,p*2.5)/s}px)`}
const iris=(l,p,x,y)=>{if(p>=1){l.style.webkitMaskImage='none';return}const r=p*2100;l.style.webkitMaskImage=`radial-gradient(circle at ${x}px ${y}px,#000 ${Math.max(0,r-46)}px,transparent ${r}px)`};
const chk=(s=60,c=GR)=>`<svg viewBox="0 0 24 24" width="${s}" height="${s}" style="flex:none"><circle cx="12" cy="12" r="12" fill="${c}"/><path d="M6.6 12.5l3.6 3.6 7.2-7.6" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
// app tile with the real mark, bevel and gloss like the covers
const LOGO={c:s=>`<div style="color:#fff;width:${s*.66}px;height:${s*.66}px;filter:drop-shadow(0 ${s*.02}px ${s*.02}px rgba(120,40,0,.35))">${SPK}</div>`,g:s=>`<img src="${IC}openai-icon.svg" style="width:${s*.64}px">`,m:s=>`<img src="${IC}gemini-icon.svg" style="width:${s*.7}px;height:${s*.7}px">`,a:s=>`<img src="${IC}anthropic-icon.svg" style="width:${s*.6}px">`},TB={c:'linear-gradient(155deg,#F39A78,#DB7450 55%,#C25A35)',g:'linear-gradient(155deg,#fff,#F1F2F5 60%,#DADDE4)',m:'linear-gradient(155deg,#fff,#F1F5FF 60%,#D6E1FA)',a:'linear-gradient(155deg,#FBF6EC,#F0E9DA 60%,#DDD2BC)'},TD={c:'#97401F',g:'#A9AEBB',m:'#9DB0DC',a:'#B5A88C'};
const tile=(par,k,s,css='')=>el(par,`width:${s}px;height:${s}px;border-radius:${s*.25}px;background:${TB[k]};display:flex;align-items:center;justify-content:center;box-shadow:inset 0 ${s*.018}px ${s*.012}px rgba(255,255,255,.8),inset 0 ${-s*.03}px ${s*.05}px rgba(0,0,0,.14),0 ${s*.045}px 0 ${TD[k]},0 ${s*.13}px ${s*.17}px rgba(20,8,0,.32);`+css,LOGO[k](s)+`<i style="position:absolute;inset:0;border-radius:inherit;background:linear-gradient(158deg,rgba(255,255,255,.34),rgba(255,255,255,0) 40%)"></i>`);
const src=(par,x,c)=>el(par,'width:1080px;display:flex;justify-content:center',`<span style="background:rgba(255,255,255,.95);color:#1B1410;border-radius:22px;padding:12px 28px;font:650 30px/1.3 IN;letter-spacing:-.01em;white-space:nowrap;box-shadow:0 10px 24px rgba(0,0,0,.18)">${x}</span>`);
// ===== this short: AI may not read the whole file =====
const lay=()=>layer(),bounce=x=>{const n=7.5625,d=2.75;return x<1/d?n*x*x:x<2/d?n*(x-=1.5/d)*x+.75:x<2.5/d?n*(x-=2.25/d)*x+.9375:n*(x-=2.625/d)*x+.984};
const T_=(par,html,css='',cls='')=>el(par,'width:1000px;text-align:center;font:750 74px/1.08 IN;letter-spacing:-.045em;'+css,html,cls);
const big=(par,fs,c,html='')=>el(par,`width:1000px;text-align:center;font:italic 850 ${fs}px/1.05 IN;letter-spacing:-.06em;color:${c};font-variant-numeric:tabular-nums;white-space:nowrap`,html);
const pop=(t,a,d=.4)=>p01(t,a,d,bk);
const show=(e,t,a,x,y,o={})=>{const p=pop(t,a);P(e,{x,y:y+(1-p01(t,a,.35))*70,s:(o.s??1)*(.75+.25*p),r:o.r||0,o:t>a?cl(p01(t,a,.12))*(o.o??1):0})};
// a page: white sheet with grey lines, optional number
const sheet=(par,w,h,n='')=>el(par,`width:${w}px;height:${h}px;border-radius:${w*.08}px;background:#fff;box-shadow:0 ${w*.05}px ${w*.12}px rgba(10,20,60,.28);overflow:hidden`,`<div style="position:absolute;left:12%;right:12%;top:13%;bottom:${n!==''?28:13}%;background:repeating-linear-gradient(#C9CFDC 0 ${Math.max(3,h*.022)}px,transparent ${Math.max(3,h*.022)}px ${h*.085}px)"></div>${n!==''?`<div style="position:absolute;bottom:5%;width:100%;text-align:center;font:750 ${w*.19}px IN;color:#3b3f4c">${n}</div>`:''}`);
const chip=(par,html,css='')=>el(par,'white-space:nowrap;border-radius:26px;padding:18px 34px 20px;font:700 44px/1.1 IN;letter-spacing:-.025em;box-shadow:0 16px 34px rgba(10,20,60,.25);background:#fff;color:#0F1320;'+css,html);
const bubble=(par,w,html,me)=>el(par,`width:${w}px;border-radius:44px;padding:34px 44px 38px;font:600 50px/1.28 IN;letter-spacing:-.025em;box-shadow:0 22px 44px rgba(10,20,60,.28);background:${me?'#1765FF':'#fff'};color:${me?'#fff':'#0F1320'}`,html);
const SV=(d,s,c,f='none',w=2)=>`<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="${f}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" style="display:block"><path d="${d}"/></svg>`;
const BM='M6 3h12a1 1 0 0 1 1 1v17l-7-4.5L5 21V4a1 1 0 0 1 1-1z',EYEOFF='M3 3l18 18M10.6 5.1A11 11 0 0 1 12 5c6 0 10 7 10 7a18 18 0 0 1-3.2 4M6.5 6.6C3.700 8.500 2 12 2 12s4 7 10 7a10 10 0 0 0 4.300-1M9.900 9.900a3 3 0 0 0 4.200 4.200',SEARCH='M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM16 16l5 5',CHK='M5 12.500l4.500 4.500L19 7',XX='M6 6l12 12M18 6L6 18';
const dot=(c,d,s)=>`<div style="width:${s}px;height:${s}px;border-radius:50%;background:${c};display:flex;align-items:center;justify-content:center">${SV(d,s*.62,'#fff','none',3.2)}</div>`;

const LY=[];const mk=(start,how,build)=>{const l=lay();LY.push([start,l,build(l),how])};

// 0 hook
mk(0,'',l=>{const w=waves(l,'blue'),pile=[...Array(9)].map((_,i)=>sheet(l,330,440)),f=chip(l,'penelitian_final.pdf','font-size:40px;z-index:6'),
 n=big(l,250,'#fff'),u=T_(l,'halaman','color:#fff;font-size:96px');n.style.zIndex=5;u.style.zIndex=5;
 return t=>{drawW(w,t,0);pile.forEach((e,i)=>{const a=i*.19-.6,p=p01(t,a,.45,bk);P(e,{x:L(i%2?1400:-320,540+((i*67)%5-2)*26,p),y:1150-i*30,r:((i*43)%7-3)*2.6+Math.sin(t*1.7+i)*.5,o:t>a?1:0});e.style.zIndex=1});
  n.textContent=Math.round(L(60,200,tr(t,1.06,1,out)));P(n,{x:540,y:420,s:1+kick(t,2.06,.12)+.05*(1-p01(t,0,.5))});P(u,{x:540,y:575});show(f,t,.46,540,1270)}});

// 1 free AI may not read all of it
mk(2.74,'iris',l=>{const bg=rings(l,820),ts=['g','m','c'].map(k=>tile(l,k,220)),pg=[...Array(24)].map((_,i)=>sheet(l,116,150)),fr=el(l,'width:800px;height:176px;border-radius:30px;border:10px solid '+COR),q_=chip(l,'halaman sisanya?','background:#0F1320;color:#fff');
 return t=>{drawR(bg,t);ts.forEach((e,i)=>show(e,t,2.9+i*.14,270+i*270,420,{r:Math.sin(t*2+i)*3}));const sc=tr(t,4.08,1,io);
  pg.forEach((e,i)=>{const x=165+(i%6)*150,y=700+(i>>2>-1?Math.floor(i/6):0)*178;show(e,t,3.0+i*.025,x,y);e.style.filter=i>=6&&t>4.3?`grayscale(1) brightness(${L(1,.72,cl((t-4.3-(i-6)*.02)/.2))})`:'none'});
  P(fr,{x:540,y:700,o:t>3.82?1:0,sx:L(.1,1,p01(t,3.82,.4))});show(q_,t,4.45,540,1345)}});

// 2 save
mk(5.62,'up',l=>{const w=waves(l,'ember'),card=el(l,'width:640px;height:800px;border-radius:56px;background:linear-gradient(160deg,#fff,#F1F3F8)','','sh'),
 th=el(l,'width:560px;height:520px;border-radius:40px;background:linear-gradient(150deg,#6FA0FF,#1B50EA);display:flex;align-items:center;justify-content:center',`<div style="font:italic 850 110px/1 IN;letter-spacing:-.05em;color:#fff;text-align:center">60–200<br><span style="font-size:64px">halaman</span></div>`),
 bm=el(l,'width:190px;height:190px;border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center;box-shadow:0 18px 40px rgba(0,0,0,.3)'),toast=chip(l,'Disimpan','background:'+YEL),ptr=pointer(l);
 return t=>{drawW(w,t,2);show(card,t,5.66,540,800);show(th,t,5.74,540,690,{s:1+.02*Math.sin(t*2)});const on=t>6.42;
  bm.innerHTML=SV(BM,112,on?'#E0A400':'#0F1320',on?YEL:'none');show(bm,t,5.9,760,1085,{s:1+kick(t,6.42,.4)});
  show(toast,t,6.5,400,1085);point(ptr,t,L(1000,785,tr(t,5.95,.45)),L(1500,1110,tr(t,5.95,.45)),[6.42],t>5.95&&t<7.4?1:0);
  if(t>7.3){const s=kick(t,7.48,.05)+kick(t,8.54,.08);P(th,{x:540,y:690,s:1+s})}}});

// 3 follow
function profile(l){const c=el(l,'width:760px;height:620px','','cd sh'),av=el(l,'width:230px;height:230px;border-radius:50%;background:linear-gradient(150deg,#FF9A5A,#F4580E);color:#fff;display:flex;align-items:center;justify-content:center;font:italic 850 108px IN;letter-spacing:-.06em;box-shadow:0 0 0 12px #fff','RQ'),
 nm=T_(l,'@researchq.id','color:#0F1320;font-size:66px'),b=el(l,'width:560px;height:130px;border-radius:40px;display:flex;align-items:center;justify-content:center;gap:18px;font:750 58px IN;letter-spacing:-.03em'),ptr=pointer(l);
 return(t,a,click,y=800)=>{show(c,t,a,540,y);show(av,t,a+.06,540,y-300);show(nm,t,a+.12,540,y-85);const on=t>click;
  b.style.background=on?'#EDEFF4':COR;b.style.color=on?'#0F1320':'#fff';b.innerHTML=on?SV(CHK,60,'#0F1320','none',3)+'Mengikuti':'Follow';show(b,t,a+.18,540,y+130,{s:1+kick(t,click,.14)});
  point(ptr,t,L(990,700,tr(t,click-.42,.4)),L(1520,y+160,tr(t,click-.42,.4)),[click],t>click-.42&&t<click+.6?1:0)}}
mk(9.36,'left',l=>{const w=waves(l,'sun'),f=profile(l);return t=>{drawW(w,t,1);f(t,9.4,9.98)}});

// 4 how much text at once
mk(10.92,'iris',l=>{const bg=rings(l,800,'b'),h=T_(l,'Ada batasnya','color:#0F1320;font-size:96px'),pg=[...Array(7)].map((_,i)=>sheet(l,520,300)),dim=[0,1].map(()=>el(l,'width:700px;height:300px;background:rgba(20,30,60,.55);border-radius:30px')),
 fr=el(l,`width:660px;height:420px;border-radius:44px;border:12px solid ${COR};box-shadow:0 20px 50px rgba(0,0,0,.25)`),lb=chip(l,'yang dibaca sekaligus','background:'+COR+';color:#fff');
 return t=>{drawR(bg,t);const sc=(t-10.9)*118;pg.forEach((e,i)=>P(e,{x:540,y:560+i*330-sc,o:560+i*330-sc>520&&560+i*330-sc<1300?1:0}));
  show(h,t,11.68,540,300);P(dim[0],{x:540,y:470,o:p01(t,12.9,.4)*.9,sy:.8});P(dim[1],{x:540,y:1220,o:p01(t,12.9,.4)*.9});show(fr,t,11.9,540,840,{s:1+kick(t,13.72,.06)});show(lb,t,13.58,540,1080)}});

// 5 context window
mk(14.4,'wipe',l=>{const w=waves(l,'blue'),fr=el(l,'width:860px;height:560px;border-radius:70px;border:14px solid #fff;box-shadow:0 30px 70px rgba(4,14,60,.4)','','gl'),a=big(l,200,'#fff','context'),b=big(l,200,'#FFE45C','window'),s=chip(l,'batas teks sekali baca');
 return t=>{drawW(w,t,3);P(fr,{x:540,y:760,s:L(.5,1,pop(t,14.5))+kick(t,15.82,.05),sx:1+.015*Math.sin(t*4),o:p01(t,14.45,.2)});show(a,t,15.2,540,650);show(b,t,15.8,540,870);show(s,t,15.95,540,1160)}});

// 6 on free accounts
mk(16.66,'up',l=>{const w=waves(l,'sun'),h=T_(l,'Di akun gratis','color:#fff;font-size:104px;text-shadow:0 6px 24px rgba(120,50,0,.4)');
 const rows=[['g','ChatGPT'],['m','Gemini'],['c','Claude']].map(([k,n])=>{const c=el(l,'width:860px;height:230px','','cd sh'),i=tile(l,k,160),x=el(l,'width:340px;font:750 66px IN;letter-spacing:-.045em;color:#0F1320',n),g=chip(l,'Gratis','background:#E7F7EE;color:#0C7A44;box-shadow:none;font-size:40px');return{c,i,x,g}});
 return t=>{drawW(w,t,4);show(h,t,16.74,540,360);rows.forEach((r,i)=>{const a=17.0+i*.3,y=610+i*270;show(r.c,t,a,540,y);show(r.i,t,a+.05,245,y);show(r.x,t,a+.08,530,y);show(r.g,t,a+.3,825,y,{s:1+kick(t,17.66,.1)})})}});

// header for the three products
function who(l,k,name,sub,c){const i=tile(l,k,190),n=T_(l,name,`color:${c};font-size:92px`),s=T_(l,sub,`color:${c};font-size:46px;font-weight:600;opacity:.8`);return(t,a)=>{show(i,t,a,540,330);show(n,t,a+.1,540,500);show(s,t,a+.18,540,580)}}
function grid(l,cols,rows,w,h,gx,gy,y0){const a=[...Array(cols*rows)].map(()=>sheet(l,w,h));return(t,a0,dt)=>a.forEach((e,i)=>{const x=540+(i%cols-(cols-1)/2)*gx,y=y0+Math.floor(i/cols)*gy;show(e,t,a0+i*dt,x,y)})}

// 7 ChatGPT
mk(18.4,'left',l=>{const bg=rings(l,900),H_=who(l,'g','ChatGPT','akun gratis, mode Instant','#0F1320'),n=big(l,290,COR),u=T_(l,'halaman','color:#0F1320;font-size:70px'),g=grid(l,6,2,104,136,132,160,1060),s=src(l,'chatgpt.com/pricing, dicek 26 Des 2026');
 return t=>{drawR(bg,t);H_(t,18.5);n.textContent='±'+Math.round(12*tr(t,20.7,.9,out));P(n,{x:540,y:770,s:.8+.2*pop(t,20.5)+kick(t,21.6,.1),o:p01(t,20.5,.15)});show(u,t,21.3,540,940);g(t,20.75,.07);show(s,t,19.7,540,1340)}});

// 8 Gemini
mk(22.5,'iris',l=>{const bg=rings(l,900,'b'),H_=who(l,'m','Gemini','tanpa paket AI','#0F1320'),n=big(l,230,'#1765FF'),u=T_(l,'token','color:#0F1320;font-size:70px'),n2=big(l,190,COR),g=grid(l,10,5,52,62,82,72,845),s=src(l,'support.google.com/gemini, dicek 27 Des 2026'),s2=src(l,'≈ halaman: hitungan dari rasio Google');
 return t=>{drawR(bg,t);H_(t,22.6);const k=tr(t,23.88,.9,out),m=tr(t,25.1,.4);n.textContent=Math.round(32000*k).toLocaleString('id-ID');
  P(n,{x:540,y:L(850,690,m),s:L(1,.5,m)+kick(t,24.8,.08),o:t>23.3?1:0});P(u,{x:540,y:L(1030,780,m),s:L(1,.7,m),o:p01(t,24.8,.2)*(1-.0*m)});
  g(t,25.15,.018);n2.textContent='≈ 50 halaman';n2.style.fontSize='130px';n2.style.textShadow='0 0 26px #fff,0 0 26px #fff,0 0 40px #fff';show(n2,t,25.9,540,1215,{s:1+kick(t,26.28,.08)});show(s,t,23.3,540,1310);show(s2,t,26.0,540,1366)}});

// 9 Claude
mk(27.22,'wipe',l=>{const bg=el(l,'width:1080px;height:1920px;background:radial-gradient(circle at 50% 40%,#FBF8F1,#EFE3D3)'),H_=who(l,'c','Claude','akun gratis','#1F1E1D'),q_=big(l,330,CLY,'?'),a=chip(l,'angkanya tidak diumumkan'),tr_=el(l,'width:860px;height:96px;border-radius:48px;background:#E2D6C3;overflow:hidden','<i style="position:absolute;left:0;top:0;height:100%;width:100%;background:linear-gradient(90deg,#F39A78,#C25A35);transform-origin:0 50%"></i>'),
 wall=el(l,'width:26px;height:200px;border-radius:13px;background:'+RED),b=T_(l,'tapi tetap ada batas','color:#1F1E1D;font-size:72px'),s=src(l,'support.claude.com, dicek 27 Des 2026');
 return t=>{H_(t,27.3);P(q_,{x:540,y:820,s:.6+.4*pop(t,27.8)+.04*Math.sin(t*5),r:Math.sin(t*2.2)*5,o:p01(t,27.8,.15)*(1-.75*p01(t,29.4,.3))});show(a,t,28.18,540,840,{r:-3});
  show(tr_,t,29.3,540,1040);tr_.firstChild.style.transform=`scaleX(${tr(t,29.55,.75,inn)})`;show(wall,t,29.5,968,1040,{s:1+kick(t,30.3,.35)});show(b,t,29.9,540,1170);show(s,t,28.6,540,1320)}});

// 10 ask about page 80
mk(31.04,'up',l=>{const w=waves(l,'blue'),q1=bubble(l,760,'Apa isi halaman 80?',1),strip=[1,2,3,'…',80].map(n=>sheet(l,150,200,n)),fr=el(l,`width:510px;height:240px;border-radius:30px;border:9px solid ${YEL}`),
 lb=chip(l,'yang kebaca','background:'+YEL+';font-size:36px;padding:10px 24px 12px'),ty=bubble(l,240,'',0),ans=bubble(l,760,'Halaman 80 membahas…',0),x=el(l,'',dot(RED,XX,130));
 return t=>{drawW(w,t,5);show(q1,t,31.25,590,420);strip.forEach((e,i)=>show(e,t,31.9+i*.14,150+i*195,720,{s:i==4?1+kick(t,33.56,.25):1}));show(fr,t,32.7,345,720);show(lb,t,32.9,345,900);
  ty.innerHTML=[0,1,2].map(i=>`<span style="display:inline-block;width:30px;height:30px;margin:8px;border-radius:50%;background:#9AA2B5;transform:translateY(${Math.sin(t*11-i*1.1)*9}px)"></span>`).join('');
  if(t<34.6)show(ty,t,33.7,230,1080);else vis(ty,false);show(ans,t,34.6,490,1100);show(x,t,35.0,860,985,{s:1+kick(t,35.2,.3),r:-8})}});

// 11 the page was never read
mk(35.86,'iris',l=>{const w=waves(l,'ember'),inn_=[1,2,3].map(n=>sheet(l,230,310,n)),line_=el(l,`width:900px;height:12px;border-radius:6px;background:repeating-linear-gradient(90deg,${YEL} 0 40px,transparent 40px 66px)`),lb=chip(l,'batas yang dibaca','background:'+YEL+';font-size:36px;padding:10px 24px 12px'),p80=sheet(l,420,560,80),eye=el(l,'',`<div style="width:210px;height:210px;border-radius:50%;background:${RED};display:flex;align-items:center;justify-content:center">${SV(EYEOFF,130,'#fff')}</div>`),st_=big(l,120,'#FF6A5E','nggak kebaca');
 return t=>{drawW(w,t,1);inn_.forEach((e,i)=>show(e,t,35.95+i*.1,270+i*270,370,{r:(i-1)*3}));P(line_,{x:540,y:600,sx:p01(t,36.4,.5),o:t>36.4?1:0});show(lb,t,36.7,540,600);
  show(p80,t,36.6,540,990,{r:Math.sin(t*1.6)*2});p80.style.filter=`grayscale(1) brightness(${L(1,.55,p01(t,37.9,.5))})`;show(eye,t,38.0,540,940,{s:1+kick(t,38.48,.2)});show(st_,t,38.55,540,1330,{r:-4})}});

// 12 still answers with confidence
mk(39.5,'left',l=>{const w=waves(l,'sun'),b=bubble(l,880,'',0),bar=el(l,'width:880px;height:44px;border-radius:22px;background:rgba(255,255,255,.55);overflow:hidden','<i style="position:absolute;inset:0;background:#12A15B;transform-origin:0 50%"></i>'),lb=T_(l,'','color:#fff;font-size:60px;text-shadow:0 4px 18px rgba(120,50,0,.45)'),warn=chip(l,'belum tentu benar','background:'+RED+';color:#fff;font-size:64px');
 const S_='Tentu! Di halaman 80 dijelaskan secara rinci bahwa hasilnya signifikan.';
 return t=>{drawW(w,t,2);b.textContent=S_.slice(0,Math.round(S_.length*cl((t-39.8)/1.5)))||' ';b.style.height='320px';show(b,t,39.62,540,580,{s:1+kick(t,41.44,.05)});show(bar,t,40.5,540,900);bar.firstChild.style.transform=`scaleX(${tr(t,40.6,.9,out)})`;
  lb.textContent='Nada percaya diri: '+Math.round(100*tr(t,40.6,.9,out))+'%';show(lb,t,40.55,540,1000);show(warn,t,41.5,540,1200,{r:-5,s:1+kick(t,41.6,.2)})}});

// 13 four tips
mk(42.22,'iris',l=>{const w=waves(l,'blue'),n=big(l,620,'#fff','4'),u=big(l,210,'#FFE45C','tips'),d=[...Array(4)].map((_,i)=>el(l,'width:120px;height:120px;border-radius:50%;background:#fff;color:#1B50EA;text-align:center;font:850 62px/120px IN',i+1));
 return t=>{drawW(w,t,0);P(n,{x:540,y:640,s:L(2.2,1,p01(t,42.3,.3))+kick(t,42.6,.08),o:p01(t,42.3,.1)});show(u,t,42.5,540,1030);d.forEach((e,i)=>show(e,t,42.65+i*.1,270+i*180,1230))}});

// tip header: number badge, four progress bars, short title
function tip(l,n,title,c='#0F1320'){const bars=[...Array(4)].map(()=>el(l,'width:190px;height:18px;border-radius:9px')),b=el(l,`width:150px;height:150px;border-radius:50%;background:${COR};color:#fff;text-align:center;font:850 84px/150px IN;box-shadow:0 16px 30px rgba(0,0,0,.25)`,n),h=T_(l,title,`color:${c};font-size:78px`);
 return(t,a)=>{bars.forEach((e,i)=>{e.style.background=i<n?COR:'rgba(120,130,150,.3)';P(e,{x:237+i*202,y:245,o:p01(t,a,.2),sx:i==n-1?p01(t,a+.1,.6):1})});show(b,t,a+.05,540,370,{s:1+kick(t,a+.35,.15)});show(h,t,a+.18,540,520)}}

// 14 split the file by chapter
mk(43.48,'left',l=>{const bg=rings(l,900),H_=tip(l,1,'Pecah per bab'),f=sheet(l,430,560),fl=chip(l,'penelitian_final.pdf','font-size:36px'),ch=[1,2,3,4,5].map(i=>({p:sheet(l,230,300),t:chip(l,'Bab '+i,'background:#1765FF;color:#fff;font-size:38px;padding:8px 26px 10px')}));
 const POS=[[240,800],[540,800],[840,800],[390,1150],[690,1150]];
 return t=>{drawR(bg,t);H_(t,43.6);const sp=tr(t,44.45,.45);show(f,t,43.75,540,940,{s:(1+kick(t,44.4,.08))*(1-.3*sp),o:1-sp});show(fl,t,43.85,540,1260,{o:1-sp});
  ch.forEach((c,i)=>{const p=tr(t,44.45+i*.09,.45,bk),x=L(540,POS[i][0],p),y=L(940,POS[i][1],p);P(c.p,{x,y,r:(1-p)*(i-2)*9,o:t>44.45+i*.09?1:0,s:L(.6,1,p)});P(c.t,{x,y:y+125,o:t>44.45+i*.09?1:0,s:1+kick(t,45.1,.12)})})}});

// 15 summarise each chapter, then merge
mk(45.94,'up',l=>{const w=waves(l,'sun'),H_=tip(l,2,'Ringkas tiap bab,<br>lalu gabung','#fff'),r=[1,2,3].map(i=>chip(l,`<span style="color:#F4580E">Bab ${i}</span>&nbsp;&nbsp;ringkasan`,'width:640px;text-align:center')),m=el(l,'width:780px;height:430px;border-radius:44px;background:#fff;padding:46px 56px','<div style="font:750 56px IN;letter-spacing:-.035em;color:#0F1320">Ringkasan utuh</div>'+[88,72,94,60].map(w=>`<div style="height:22px;border-radius:11px;background:#C9CFDC;margin-top:44px;width:${w}%"></div>`).join(''),'sh');
 return t=>{drawW(w,t,3);H_(t,46.0);const g=tr(t,48.14,.4,inn);r.forEach((e,i)=>show(e,t,46.85+i*.3,540,L(770+i*160,1010,g),{s:1-.4*g,o:1-p01(t,48.45,.1)}));show(m,t,48.45,540,1010,{s:1+kick(t,48.7,.07)})}});

// 16 ask for the original sentence
mk(49.34,'iris',l=>{const bg=rings(l,900,'b'),H_=tip(l,3,'Minta kalimat asli'),cd=el(l,'width:900px;height:500px;border-radius:44px;background:#0F1320;color:#fff;padding:44px 54px;font:600 52px/1.42 IN;letter-spacing:-.025em','','sh'),lb=chip(l,'salin prompt ini','background:'+YEL+';font-size:36px;padding:10px 26px 12px'),ans=bubble(l,620,'"Nggak ada di file."',0);
 const A='Kutip kalimat aslinya.',B=' Kalau nggak ada di file, bilang "nggak ada".';
 return t=>{drawR(bg,t);H_(t,49.45);const s=A.slice(0,Math.round(A.length*cl((t-50.3)/1.4)))+B.slice(0,Math.round(B.length*cl((t-52.2)/1.3)));cd.innerHTML=s+(Math.floor(t*3)%2?'<span style="color:#FFC400">▌</span>':'');
  show(cd,t,49.9,540,900,{s:1+kick(t,52.2,.04)});show(lb,t,50.6,310,650,{r:-4});show(ans,t,53.55,560,1270,{s:1+kick(t,53.8,.1)})}});

// 17 check the quote in the file
mk(54.48,'wipe',l=>{const w=waves(l,'blue'),H_=tip(l,4,'Cek di file kamu','#fff'),doc=el(l,'width:860px;height:640px','<div class="tt"><i style="background:#FF5F57"></i><i style="background:#FEBC2E"></i><i style="background:#28C840;margin-right:12px"></i>penelitian_final.pdf</div>'+[0,1,2,3,4,5,6].map(i=>`<div class="r" style="margin:44px 56px 0;height:28px;border-radius:14px;background:#D3D8E4;width:${[86,70,92,64,88,76,54][i]-8}%"></div>`).join(''),'cd sh'),
 sr=chip(l,`<span style="display:inline-flex;align-items:center;gap:16px">${SV(SEARCH,44,'#0F1320','none',2.6)}cari kutipannya</span>`,'font-size:40px'),ok=el(l,'',dot(GR,CHK,150));
 return t=>{drawW(w,t,5);H_(t,54.6);show(doc,t,54.9,540,990);const rows=qa(doc,'.r');rows.forEach((r,i)=>{const hit=i==4&&t>56.3;r.style.background=hit?YEL:(t>55.5&&i==Math.floor((t-55.5)/.16)&&t<56.3?'#9DB8FF':'#D3D8E4')});show(sr,t,55.5,700,780,{r:2});show(ok,t,56.45,840,1160,{s:1+kick(t,56.66,.25)})}});

// 18 follow again
mk(57.45,'up',l=>{const w=waves(l,'ember'),f=profile(l),h=T_(l,'Udah sampai sini?','color:#fff;font-size:88px');return t=>{drawW(w,t,4);f(t,57.55,59.34,900);show(h,t,57.7,540,330)}});

// 19 comment
mk(60.04,'iris',l=>{const bg=rings(l,800),h=T_(l,'File paling banyak<br>yang kamu kasih ke AI?','color:#0F1320;font-size:80px'),n=big(l,300,COR),u=T_(l,'halaman','color:#0F1320;font-size:80px'),box=el(l,'width:920px;height:150px;border-radius:75px;background:#fff;display:flex;align-items:center;padding:0 24px 0 54px;font:600 50px IN;color:#0F1320','','sh'),send=el(l,'',dot('#1765FF','M12 19V5M6 11l6-6 6 6',108)),ic=chip(l,`<span style="display:inline-flex;align-items:center;gap:16px">${SV('M21 11.500a8.400 8.400 0 0 1-12.300 7.400L3 21l2.100-5.700A8.400 8.400 0 1 1 21 11.500z',46,'#fff')}Komentar</span>`,'background:'+COR+';color:#fff'),ptr=pointer(l);
 return t=>{drawR(bg,t);show(ic,t,60.16,540,300,{s:1+kick(t,60.48,.1)});show(h,t,61.0,540,520);n.textContent=t<62.0?'?':String([12,80,200,47,150][Math.floor(t*6)%5]);if(t>63.2)n.textContent='?';show(n,t,61.3,540,800,{s:1+kick(t,63.3,.18)});show(u,t,61.6,540,990);
  const S_='File aku … halaman';box.innerHTML=S_.slice(0,Math.round(S_.length*cl((t-62.1)/1.6)))||'<span style="color:#8A90A0">Tulis komentar…</span>';show(box,t,60.6,540,1190);show(send,t,60.75,920,1190,{s:1+kick(t,64.2,.2)});point(ptr,t,L(1040,935,tr(t,63.8,.4)),L(1500,1215,tr(t,63.8,.4)),[64.2],t>63.8?1:0)}});

// ===== captions =====
const CPS=[];function line(from,to,y,c,br=[],until){const A=WD.filter(a=>a[1]>=from-.01&&a[1]<to-.01),e=document.createElement('div');e.className='cap '+c;e.style.top=y+'px';e.innerHTML=A.map((a,i)=>`<span>${a[0]}</span>${br.includes(i+1)?'<br>':' '}`).join('');S.appendChild(e);CPS.push({e,A,a:A[0][1]-.08,b:until||to-.1,s:qa(e,'span')})}
[[0,2.6,1440,'w',[],2.72],[2.85,5.6,1440,'k',[3]],[5.75,9.4,1440,'w',[4]],[9.5,10.9,1440,'w'],[11,14.4,1440,'k',[5]],[14.45,16.65,1440,'w'],[16.7,18.4,1440,'w'],
 [18.5,20.6,1440,'k'],[20.65,22.45,1440,'k'],[22.6,25.1,1440,'k',[2]],[25.12,27.2,1440,'k'],[27.3,29.45,1450,'k',[4]],[29.5,31,1450,'k'],[31.2,33.6,1440,'w',[4]],[33.6,35.9,1440,'w'],
 [36,37.45,1440,'w'],[37.45,39.5,1440,'w',[3]],[39.6,42.2,1440,'w',[3]],[42.3,43.5,1440,'w'],[43.6,45.94,1440,'k'],[46,49.3,1440,'w',[4]],[49.4,52.15,1440,'k',[4]],[52.18,54.45,1440,'k',[5]],[54.6,57.4,1440,'w',[4]],
 [57.6,60.0,1440,'w',[4]],[60.1,61.0,1440,'k'],[61.02,65.2,1440,'k',[4,8],65.2]].forEach(a=>line(...a));
function captions(t){for(const c of CPS){const on=t>=c.a&&t<c.b+.1;if(!vis(c.e,on))continue;const o=1-cl((t-c.b)/.1);c.A.forEach((a,i)=>{const p=out(cl((t-a[1]+.05)/.24));c.s[i].style.transform=`translateY(${(1-p)*20}px)`;c.s[i].style.opacity=cl(p*1.1)*o})}}
const wm=document.createElement('div');wm.id='wm';wm.textContent='@researchq.id';S.appendChild(wm);
const DARKWM=[1,4,7,8,9,14,16,19];
window.render=t=>{LY.forEach(c=>{reset(c[1]);vis(c[1],false)});
 let k=0;while(k+1<LY.length&&t>=LY[k+1][0])k++;
 const [a,l,f,how]=LY[k],p=how?tr(t,a,.4):1;
 if(p<1){const Q=LY[k-1];vis(Q[1],true);Q[2](t);Q[1].style.zIndex=1;if(how=='up')Q[1].style.transform=`translateY(${-p*640}px)`;if(how=='left')Q[1].style.transform=`translateX(${-p*360}px)`}
 vis(l,true);f(t);l.style.zIndex=2;
 if(p>=1){const u=t-a;l.style.transformOrigin='540px 900px';l.style.transform=`scale(${1+.012*Math.min(1,u/4)*1.6})`}
 else if(how=='up')l.style.transform=`translateY(${(1-p)*1920}px)`;else if(how=='left')l.style.transform=`translateX(${(1-p)*1080}px)`;else if(how=='iris')iris(l,p,540,860);else{const x=p*1400-160;l.style.clipPath=`polygon(0 0,${x+160}px 0,${x-160}px 1920px,0 1920px)`}
 wm.style.color=DARKWM.includes(k)?'rgba(40,30,30,.6)':'rgba(255,255,255,.85)';captions(t)};
window.FAST=[[0,1.9],...LY.slice(1).map(c=>[c[0],c[0]+.5]),[44.4,45.1],[48.1,48.6]];
