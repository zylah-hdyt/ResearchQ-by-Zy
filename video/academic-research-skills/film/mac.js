// A Mac desktop as the stage: wallpaper film, menu bar, Dock, real windows, and a camera that moves over it.
// desk(t0,t1,{wp,app,dock,run,cam,wins,over,back,clock}) registers one scene. Everything is a pure function of t.
const FF_=`font-family:IN`;
const sv=(d,s=26,c='#6E6E73',w=1.8,st='')=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" style="flex:none;${st}">${d}</svg>`;
const G={plus:'<path d="M12 5v14M5 12h14"/>',search:'<circle cx="11" cy="11" r="6.4"/><path d="M20 20l-4.4-4.4"/>',up:'<path d="M12 19V5M6 11l6-6 6 6"/>',dn:'<path d="M6 9l6 6 6-6"/>',rt:'<path d="M9 5l7 7-7 7"/>',lt:'<path d="M15 5l-7 7 7 7"/>',
 chat:'<path d="M12 4c5 0 8.5 3 8.5 7s-3.500 7-8.500 7c-1 0-2-.1-2.900-.4L5 20l.8-3.700C4.300 15 3.500 13.100 3.500 11c0-4 3.500-7 8.500-7z"/>',box:'<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M4 9.500h16M9 14h6"/>',shapes:'<circle cx="8" cy="16" r="4"/><path d="M13.500 20h6.500v-6.500h-6.500zM12 3l4 7H8z"/>',
 clip:'<path d="M20 11.500l-8 8a5 5 0 01-7-7l8.500-8.500a3.300 3.300 0 014.700 4.700l-8.500 8.500a1.700 1.700 0 01-2.400-2.400l7.700-7.700"/>',side:'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M9.500 5v14"/>',share:'<path d="M12 15V4M8 7.500L12 3.500l4 4M7 11H5v9h14v-9h-2"/>',clock:'<circle cx="12" cy="12" r="8.500"/><path d="M12 7v5l3.500 2"/>',
 gear:'<circle cx="12" cy="12" r="3.200"/><path d="M12 2.800v3M12 18.200v3M2.800 12h3M18.200 12h3M5.500 5.500l2.100 2.100M16.400 16.400l2.100 2.100M5.500 18.500l2.100-2.100M16.400 7.600l2.100-2.100"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4.500 20c1-4 4-6 7.500-6s6.500 2 7.500 6"/>',lock:'<rect x="5" y="11" width="14" height="9" rx="2.500"/><path d="M8 11V8a4 4 0 018 0v3"/>',card:'<rect x="3" y="5.500" width="18" height="13" rx="2.500"/><path d="M3 10h18"/>',bars:'<path d="M5 20v-7M12 20V5M19 20v-11"/>',plug:'<path d="M9 3v5M15 3v5M6 8h12v4a6 6 0 01-12 0zM12 18v3"/>',spark:'<path d="M12 3v18M3 12h18M5.600 5.600l12.800 12.800M18.400 5.600L5.600 18.400"/>',pen:'<path d="M4 20l1-4.500L16 4.500l3.500 3.500L8.500 19z"/>',check:'<path d="M5 12.500l4.500 4.500L19 7"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>'};
const sq=(s,bg,inner,extra='')=>`<div style="width:${s}px;height:${s}px;border-radius:${s*.27}px;background:${bg};display:flex;align-items:center;justify-content:center;overflow:hidden;position:relative;box-shadow:0 ${s*.03}px ${s*.09}px rgba(0,0,0,.28),inset 0 0 0 1px rgba(255,255,255,.18);${extra}">${inner}</div>`;
const pic=(n,s)=>`<img src="mac/${n}.png" style="width:${s}px;height:${s}px;display:block;filter:drop-shadow(0 ${s*.03}px ${s*.05}px rgba(0,0,0,.28))">`;
const petals=s=>`<svg width="${s*.86}" height="${s*.86}" viewBox="-50 -50 100 100">${['#F7941D','#FBB92B','#93C83E','#27A95B','#2DA7DF','#7C6CC4','#D65CA0','#EF4B4B'].map((c,i)=>`<rect x="-12" y="-44" width="24" height="38" rx="12" fill="${c}" opacity=".88" style="mix-blend-mode:multiply" transform="rotate(${i*45})"/>`).join('')}</svg>`;
// app icons: Finder, Terminal, Settings and the folder are the real artwork; the others follow the real icon
const ICON={finder:s=>pic('finder',s),terminal:s=>pic('terminal',s),settings:s=>pic('settings',s),
 safari:s=>sq(s,'linear-gradient(#fff,#E9EBEF)',ic('safari',s*.84)),
 claude:s=>sq(s,'#D97757',`<img src="ico/claude-icon.svg" style="width:${s*.62}px;height:${s*.62}px;filter:brightness(0) invert(1)">`),
 mail:s=>sq(s,'linear-gradient(#3FC0FF,#1A72F5)',`<svg width="${s*.72}" height="${s*.52}" viewBox="0 0 72 52"><rect x="1" y="1" width="70" height="50" rx="9" fill="#fff"/><path d="M5 7l27 24c2.500 2 5.500 2 8 0L67 7M5 46l21-20M67 46L46 26" fill="none" stroke="#2A83F6" stroke-width="3" stroke-linecap="round"/></svg>`),
 messages:s=>sq(s,'linear-gradient(#6BEB74,#12BE36)',`<svg width="${s*.66}" height="${s*.6}" viewBox="0 0 66 60"><path d="M33 3c17 0 30 10.500 30 24S50 51 33 51c-3 0-6-.3-8.700-1C21 53.500 16 56 10 57c3-3.500 4.500-7 4.500-11C7.500 41.500 3 34.700 3 27 3 13.500 16 3 33 3z" fill="#fff"/></svg>`),
 notes:s=>sq(s,'linear-gradient(#FFD52E 0 27%,#FDFDFB 27%)',`<div style="position:absolute;left:0;right:0;top:27%;border-top:${s*.022}px dotted #B9B6AC"></div>`+[.5,.66,.82].map(y=>`<div style="position:absolute;left:17%;right:17%;top:${y*100}%;height:${s*.018}px;background:#B8B8BC"></div>`).join('')),
 calendar:s=>sq(s,'linear-gradient(#fff,#F1F1F3)',`<div style="text-align:center;margin-top:${-s*.03}px"><div style="font:600 ${s*.2}px/1 IN;color:#FF3B30">Thu</div><div style="font:400 ${s*.54}px/1 IN;color:#111;letter-spacing:-.05em">24</div></div>`),
 reminders:s=>sq(s,'linear-gradient(#fff,#F1F1F3)',`<svg width="${s*.7}" height="${s*.66}" viewBox="0 0 70 66">${['#0A84FF','#FF3B30','#FF9500'].map((c,i)=>`<circle cx="9" cy="${11+i*22}" r="8" fill="${c}"/><circle cx="9" cy="${11+i*22}" r="3.500" fill="#fff"/><path d="M26 ${11+i*22}h40" stroke="#C3C3C8" stroke-width="4" stroke-linecap="round"/>`).join('')}</svg>`),
 photos:s=>sq(s,'linear-gradient(#fff,#F3F3F5)',petals(s)),
 code:s=>sq(s,'linear-gradient(#fff,#ECEEF2)',ic('visual-studio-code',s*.66)),
 trash:s=>`<svg width="${s}" height="${s}" viewBox="0 0 70 70"><defs><linearGradient id="tr" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".75"/><stop offset=".5" stop-color="#fff" stop-opacity=".35"/><stop offset="1" stop-color="#fff" stop-opacity=".7"/></linearGradient></defs><path d="M12 13h46l-5 48c-.3 3-2 4-5 4H22c-3 0-4.700-1-5-4z" fill="url(#tr)" stroke="rgba(255,255,255,.85)" stroke-width="1.500"/><ellipse cx="35" cy="13" rx="23.500" ry="5" fill="rgba(255,255,255,.55)" stroke="#fff" stroke-width="1.500"/></svg>`};
const appIcon=(n,s)=>ICON[n](s);
const DOCK=['finder','safari','messages','mail','calendar','reminders','notes','photos','claude','terminal','code','settings'];
const dockX=n=>{const i=DOCK.indexOf(n),W=30+DOCK.length*70+(DOCK.length-1)*13+13+2+13+70+13;return 960-W/2+15+i*83+35};
const BATT='<svg width="42" height="22" viewBox="0 0 42 22"><rect x="1" y="2" width="35" height="18" rx="6" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="1.600"/><rect x="3.600" y="4.600" width="24" height="12.800" rx="3.600" fill="#fff"/><path d="M38.500 8v6c1.500-.5 2.300-1.600 2.300-3s-.8-2.500-2.300-3z" fill="#fff" fill-opacity=".6"/></svg>',
 WIFI='<svg width="28" height="21" viewBox="0 0 28 21" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"><path d="M2.500 7.500a16.500 16.500 0 0123 0M7 12.300a10 10 0 0114 0"/><circle cx="14" cy="17.500" r="1.200" fill="#fff"/></svg>',
 CTRL='<svg width="26" height="22" viewBox="0 0 26 22" fill="none" stroke="#fff" stroke-width="1.900"><rect x="1.500" y="1.500" width="23" height="8" rx="4"/><circle cx="19.500" cy="5.500" r="2" fill="#fff"/><rect x="1.500" y="12.500" width="23" height="8" rx="4"/><circle cx="6.500" cy="16.500" r="2" fill="#fff"/></svg>';
const MENUS={Finder:'File Edit View Go Window Help',Safari:'File Edit View History Bookmarks Window Help',Claude:'File Edit View Window Help',Terminal:'Shell Edit View Window Help',Notes:'File Edit Format View Window Help',Calendar:'File Edit View Window Help',Mail:'File Edit View Mailbox Message Format Window Help',Settings:'File Edit View Window Help',Numbers:'File Edit Insert Table Organize Format Arrange View Window Help'};
const menubar=()=>`<div class="mb"><img src="ico/apple.svg" style="height:23px;margin:0 26px 3px 26px;filter:invert(1)"><span class="mA" style="font-weight:700"></span><span class="mM" style="display:flex;margin:0"></span><div class="r">${BATT}${WIFI}${sv(G.search,25,'#fff',2.4)}${CTRL}<span class="mC"></span></div></div>`;
const dockHTML=(run)=>`<div class="dock">${DOCK.map(n=>`<div class="di" data-n="${n}">${appIcon(n,70)}${run.includes(n)?'<b></b>':''}</div>`).join('')}<div style="width:2px;height:62px;background:rgba(255,255,255,.35)"></div><div class="di">${ICON.trash(70)}</div></div>`;

// ---- windows ----
// win: {id,app,x,y,w,h,html,dark,open,how:'pop'|'dock'|'cut',min,close,mv:[[t,x,y,scale,d]],front:[t..],tl:1}
const winHTML=o=>`<div class="W ${o.dark?'dkw':''}" data-id="${o.id}" style="left:${o.x}px;top:${o.y}px;width:${o.w}px;height:${o.h}px;${o.st||''}"><div class="in">${o.html}</div>${o.tl===0?'':`<div class="tl">${['#FF5F57','#FEBC2E','#28C840'].map(c=>`<i style="background:${c}"></i>`).join('')}</div>`}</div>`;
// keys: [t, v1..vn, duration]; each move starts from wherever the previous one has got to
const track=(K,t,d0=.9)=>{const n=K[0].length-1;let v=K[0].slice(1,1+n);for(let i=1;i<K.length;i++){const k=K[i],D=k[n+1]??d0;if(t<k[0])break;const p=D?io5((t-k[0])/D):1;v=v.map((q,j)=>L(q,k[j+1],p))}return v};
const io5=x=>{x=cl(x);return x<.5?16*x**5:1-Math.pow(-2*x+2,5)/2};
const ob=x=>{x=cl(x);const c=1.4;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
function winDraw(el,o,t){let sx=1,sy=1,tx=0,ty=0,op=1,cp='';
 if(o.mv){const[x,y,s]=track([[0,o.x,o.y,1],...o.mv],t,.7);tx+=x-o.x;ty+=y-o.y;sx*=s;sy*=s}
 const genie=q=>{const ix=dockX(o.app)-(o.x+o.w/2),iy=1012-(o.y+o.h/2);const e=q*q*(3-2*q);tx+=ix*io5(cl(q*1.15));ty+=iy*e;sx*=L(1,.09,o2(cl(q*1.05)));sy*=L(1,.06,e);const b=L(0,50-9,Math.sin(Math.PI*cl(q*1.5))*.75),a=b*cl(q*2-.5);cp=q>0&&q<1?`polygon(${a*.3}% 0,${100-a*.3}% 0,${100-b}% 100%,${b}% 100%)`:'';op*=1-cl((q-.86)/.14)};
 const a=t-o.open;
 if(a<0)op=0;else if(o.how==='dock'){if(a<.6)genie(1-cl(a/.6))}else if(o.how!=='cut'&&a<.34){const p=ob(a/.34);sx*=L(.82,1,p);sy*=L(.82,1,p);op*=cl(a/.14)}
 if(o.min!=null&&t>o.min)genie(cl((t-o.min)/.6));
 if(o.close!=null&&t>o.close){const p=cl((t-o.close)/.2);sx*=1-.1*p;sy*=1-.1*p;op*=1-p}
 el.style.display=op<=0?'none':'block';el.style.opacity=op;el.style.transform=`translate(${tx.toFixed(2)}px,${ty.toFixed(2)}px) scale(${sx.toFixed(4)},${sy.toFixed(4)})`;el.style.clipPath=cp;
 const f=[o.open,...(o.front||[])].filter(q=>q<=t);el.style.zIndex=20+Math.round((f.length?Math.max(...f):0)*10)%30000}
const hhmm=m=>{m=((Math.round(m)%1440)+1440)%1440;const h=Math.floor(m/60);return`${(h+11)%12+1}:${String(m%60).padStart(2,'0')} ${h<12?'AM':'PM'}`};
const WPN={};
function desk(t0,t1,o){o=Object.assign({wp:'coral',app:[[0,'Finder']],run:['finder'],cam:[[t0,960,540,1]],wins:[],over:'',back:'',top:'',clock:()=>9*60+41,bounce:[],dockOn:1,wx:.5},o);
 // scenes where a close camera cut headlines or cards at the frame edge: keep it wide and near the centre
 const k_=CALM[SC.length];if(k_!==undefined)o.cam=o.cam.map(([t,x,y,z,...r])=>[t,960+(x-960)*k_,540+(y-540)*k_,1+(z-1)*k_,...r]);
 const bk_=BGMAP[t0]||o.wp,wall=bk_.includes(':')?`<div class="wall gbg" data-k="${bk_}"></div>`:`<div class="wall"><img class="ft" data-n="${bk_}" data-t0="0" data-r="1" data-l="2"></div>`;
 return S(t0,t1,Object.assign({bg:'#000',cam:[1,1],ink:'lt',desk:o,html:`<div class="desk ${bk_.startsWith('p:')?'pl':''}"><div class="wl">${wall}</div><div class="bk">${o.back}</div>${o.wins.map(winHTML).join('')}<div class="ov" style="position:absolute;inset:0;z-index:40000;pointer-events:none">${o.over}</div>${menubar()}${o.dockOn?dockHTML(o.run):''}</div><div class="tp" style="position:absolute;inset:0">${o.top}</div>`,
 init(e){this.dk=$('.desk',e);this.wl=$('.wall',e);this.bk=$('.bk',e);this.WE=o.wins.map(w=>$(`.W[data-id="${w.id}"]`,e));this.mA=$('.mA',e);this.mM=$('.mM',e);this.mC=$('.mC',e);this.di=o.bounce.map(([n,t])=>[$(`.di[data-n="${n}"]`,e),t]);this.vw=$$('.vw',e);this.gh=$$('.gh',e);this.wt=$$('.wt',e);this.tg=$$('.tg',e);this.ins=$$('.ins',e);this.dc=$('.dock',e)},
 tick(t,el){let[cx,cy,z]=track([o.cam[0].slice(0,4),...o.cam.slice(1)],t,1);z*=1+.006*Math.sin(t*.55);cx+=6*Math.sin(t*.4);cy+=4*Math.sin(t*.53+1);
  if(z<1.02)z=Math.max(z,1);const hx=960/z,hy=540/z;cx=cl(cx,hx,1920-hx);cy=cl(cy,hy,1080-hy);
  this.dk.style.transform=`scale(${z.toFixed(4)}) translate(${(-cx+960/z).toFixed(2)}px,${(-cy+540/z).toFixed(2)}px)`;
  // the wallpaper sits further back than the windows
  const g=this.gw||(this.gw=$('.gbg',el));if(g)paintBg(g,t);
  const wz=Math.pow(z,-.42),wx=(cx-960)*.55,wy=(cy-540)*.55;this.wl.style.transformOrigin='50% 50%';this.wl.style.transform=`translate(${wx.toFixed(1)}px,${wy.toFixed(1)}px) scale(${Math.max(wz,1/z*1.0).toFixed(4)})`;
  this.bk.style.transform=`translate(${((cx-960)*.22).toFixed(1)}px,${((cy-540)*.22).toFixed(1)}px)`;
  o.wins.forEach((w,i)=>winDraw(this.WE[i],w,t));
  const A=o.app.filter(a=>a[0]<=t).pop()||o.app[0];if(this._a!==A[1]){this._a=A[1];this.mA.textContent=A[1]==='Settings'?'System Settings':A[1];this.mM.innerHTML=(MENUS[A[1]]||MENUS.Finder).split(' ').map(x=>`<span>${x}</span>`).join('')}
  this.mC.textContent='Thu Dec 24  '+hhmm(o.clock(t));
  if(this.dc){this.dc.style.transform='translateX(-50%)'}
  for(const[d,b]of this.di){const a=t-b,y=a>0&&a<1.05?Math.abs(Math.sin(a/.35*Math.PI))*46*(1-a*.55):0;d.style.transform=`translateY(${-y}px)`}
  for(const g of this.gh){let H=0;for(const p of g.dataset.h.split(';')){const[a,b]=p.split(',').map(Number);H+=b*o4((t-a)/.38)}g.style.height=H+'px'}
  const kv=(q,v0)=>{let v=v0;for(const p of q.split(';')){const[a,b]=p.split(',').map(Number);v=L(v,b,o4((t-a)/.45))}return v};
  for(const g of this.wt){const v=kv(g.dataset.k,+g.dataset.v);g.style.fontVariationSettings=`"wght" ${v.toFixed(0)}`;g.style.opacity=(.5+.5*(v-200)/500).toFixed(3)}
  for(const g of this.tg){const v=kv(g.dataset.k,+g.dataset.v);g.style.background=`rgb(${[[209,52],[209,199],[214,89]].map(([a,b])=>L(a,b,v)|0)})`;g.children[0].style.transform=`translateX(${(v*24).toFixed(1)}px)`}
  for(const g of this.ins){const p=o4((t-g.dataset.t)/.5);if(!g._w)g._w=g.children[0].offsetWidth;g.style.width=(g._w*p).toFixed(1)+'px';g.style.opacity=cl(p*1.6-.2)}
  for(const v of this.vw){const a=+v.dataset.t,p=o4((t-a)/(+v.dataset.d||.7)),W0=+v.dataset.a||120,W1=+v.dataset.b||680;v.style.opacity=cl((t-a)/.22);v.style.fontVariationSettings=`"wght" ${L(W0,W1,p).toFixed(0)}`;v.style.transform=`translateY(${((1-p)*26).toFixed(2)}px)`}
 }},o.s||{}))}
// pingpong footage for wallpapers (data-l="2")
const drawB=draw;draw=function(s,t,jobs){for(const im of s.F)if(im.dataset.l==='2'){const c=FT[im.dataset.n];if(!c)throw new Error('no footage '+im.dataset.n);const P=2*c-2,k=Math.floor(t*30)%P,j=setImg(im,`footage/f/${im.dataset.n}/${String((k<c?k:P-k)+1).padStart(4,'0')}.jpg`);if(j)jobs.push(j)}
 const F=s.F;s.F=F.filter(i=>i.dataset.l!=='2');drawB(s,t,jobs);s.F=F};
// words that gain weight as they are spoken; sits on the wallpaper, behind the windows
const vw=(txt,at,{step=.08,a=120,b=680,d=.7}={})=>txt.split(' ').map((q,i)=>`<span class="vw" data-t="${(Array.isArray(at)?at[Math.min(i,at.length-1)]:at+i*step).toFixed(2)}" data-a="${a}" data-b="${b}" data-d="${d}">${q}</span>`).join(' ');
const big=(x,y,size,inner,st='')=>`<div class="big" style="left:${x}px;top:${y}px;font-size:${size}px;${st}">${inner}</div>`;
const banner=(app,title,body,at,{x=1330,y=150,when='now',out=null,w=560}={})=>`<div class="note" style="left:${x}px;top:${y}px;width:${w}px" a="left ${at.toFixed(2)} .55 620" ${out?`x="right ${out.toFixed(2)} .4"`:''}>${appIcon(app,64)}<div style="flex:1;min-width:0"><div style="display:flex;justify-content:space-between"><b class="ttl">${title}</b><span style="font:400 19px IN;color:#77777C">${when}</span></div><div style="font:400 22px/1.3 IN;color:#2C2C2E;margin-top:3px">${body}</div></div></div>`;
const RECR=''; // corner disclaimers live in the video description (user request); only sources stay on screen
// transitions between desktops: swiping to the next Space, or going through Mission Control
const renderB=render;render=async function(t){await renderB(t);let i=SC.findIndex(s=>t>=s.t0&&t<s.t1);if(i<0)i=SC.length-1;const s=SC[i],pv=SC[i-1],tr=s.tr;if(!tr||!pv||t>=s.t0+tr[1])return;
 const q=cl((t-s.t0)/tr[1]),a=s.el.style,b=pv.el.style;
 if(tr[0]==='space'||tr[0]==='spaceL'){const p=o5(q),d=tr[0]==='space'?1:-1;a.transform=`translateX(${(1-p)*2000*d}px)`;b.transform=`translateX(${-p*2000*d}px)`}
 if(tr[0]==='mission'){const z=q<.5?L(1,.56,io(q*2)):L(.56,1,io(q*2-1)),x=io(cl((q-.25)/.5));const rad=`${(1-Math.abs(q*2-1))*46}px`;for(const[e,off]of[[b,0],[a,1]]){e.transform=`translateX(${(off-x)*1920*z*1.09}px) scale(${z})`;e.borderRadius=rad;e.overflow='hidden';e.boxShadow='0 40px 120px rgba(0,0,0,.6)'}$('#st').style.background='#1B1D24'}
 };window.render=render;
