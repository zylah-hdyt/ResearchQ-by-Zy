// ResearchQ profile promo. Engine from the earlier Short: in the language of the user's new reference: airy light frames with rings, glossy blue
// wallpapers, app windows, glass, and one frame turning into the next. render(t) is pure.
const TOTAL=57.6,BLUE='#1F6FF2',INK='#0d1226',CLA='#D97757',RED='#E5352B',GRN='#12A15B';
const st=document.getElementById('st'),cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),L=(a,b,p)=>a+(b-a)*p;
const lin=x=>x,out=x=>1-Math.pow(1-x,4),inn=x=>x*x*x,io=x=>x<.5?8*x*x*x*x:1-Math.pow(-2*x+2,4)/2,bk=x=>1+2*Math.pow(x-1,3)+Math.pow(x-1,2);
function K(t,t0,v0,...r){let v=v0,a=t0;for(let i=0;i<r.length;i+=3){const b=r[i],e=r[i+2]||io;if(t>=b)v=r[i+1];else{if(t>a)v=L(v,r[i+1],e((t-a)/(b-a)));return v}a=b}return v}
const p01=(t,a,d,e=out)=>e(cl((t-a)/d));
const el=(par,css='',html='',cls='')=>{const e=document.createElement('div');e.className='o '+cls;e.style.cssText=css;e.innerHTML=html;par.appendChild(e);return e};
const vis=(e,on)=>{e._d??=e.style.display||'block';e.style.display=on?e._d:'none';return on};
function P(e,o){const op=o.o??1;if(!vis(e,op>.002&&(o.s??1)>.002))return;e.style.opacity=op;const[ax,ay]=o.a||[50,50];
 e.style.transform=`translate(${o.x??540}px,${o.y??960}px) translate(${-ax}%,${-ay}%) ${o.pre||''} rotate(${o.r||0}deg) scale(${o.s??1})`;e.style.transformOrigin=`${ax}% ${ay}%`}
const IMG={},img=s=>IMG[s]||(IMG[s]=Object.assign(new Image(),{src:s}));
window.ready=()=>Promise.all([document.fonts.load('600 40px IN'),document.fonts.ready,...Object.values(IMG).map(m=>m.decode()),...[...document.images].map(m=>m.decode())]);
const ico=(n,s)=>`<img src="../assets/icons/color/${n}.svg" style="width:${s}px;height:${s}px;object-fit:contain">`;

// ===== scenes and the moves between them =====
const SC=[],LIVE=[];
function scene(at,move,bg){const e=document.createElement('div');e.className='sc';st.appendChild(e);const s={at,move,bg,e,dark:bg=='blue'||bg=='navy'};SC.push(s);BG[bg](e);return e}
const rings=(e,cx,cy)=>{const r=el(e,'width:1080px;height:1920px',`<svg width="1080" height="1920">${'<circle fill="none" stroke="#4C86F0" stroke-width="2.5"/>'.repeat(4)}</svg>`);LIVE.push(t=>[...r.querySelectorAll('circle')].forEach((c,i)=>{const u=(t*.09+i/4)%1;c.setAttribute('cx',cx);c.setAttribute('cy',cy);c.setAttribute('r',170+u*720);c.setAttribute('opacity',.55*Math.sin(Math.PI*u))}))};
const capsules=(e,base,c1,c2)=>{e.style.background=base;[[-60,-500,330],[360,-260,360],[800,-620,340],[180,900,300],[640,760,330]].forEach(([x,y,w],i)=>{const c=el(e,`width:${w}px;height:1500px;border-radius:${w/2}px;background:linear-gradient(100deg,${c1},${c2} 55%,transparent 98%);box-shadow:0 0 60px ${c2}`);LIVE.push(t=>c.style.transform=`translate(${x+Math.sin(t*.35+i*2)*46}px,${y+Math.cos(t*.28+i)*90}px) rotate(24deg)`)})};
const BG={light:e=>{e.style.background='linear-gradient(180deg,#F4F5FF,#E3ECFF)'},
 blue:e=>capsules(e,'linear-gradient(160deg,#7FA9F7,#3D66E0 55%,#A9CBF8)','#CFE0FF','#4C7BEA'),
 navy:e=>capsules(e,'linear-gradient(160deg,#111a3a,#070a18 60%,#0d1f4a)','#3f8ee8','#12306a'),
 cream:e=>{e.style.background='#F7F5F0'}};

// ===== pieces =====
// a headline typed with a caret; marked words stay blue
function typed(par,y,words,css=''){const e=el(par,'',null,'head');e.className='head';e.style.top=y+'px';e.style.cssText+=css;LIVE.push(t=>{let h='',last=-9;for(const[w,a,blue]of words){const n=Math.floor(cl((t-a)/.3)*w.length+.001);if(t>=a){h+=`<span style="color:${blue?(e._blue||BLUE):'inherit'}">${w.slice(0,Math.max(1,n))}</span>`;last=a}}e.innerHTML=h?h+((t*2|0)%2&&t-last>.5?'':'<i></i>'):''});return e}
const win=(par,title,w,h)=>{const e=el(par,`width:${w}px;height:${h+62}px`,`<div class="bar"><i style="background:#FF5F57"></i><i style="background:#FEBC2E"></i><i style="background:#28C840"></i><span style="margin-left:14px">${title}</span></div>`,'card');const c=document.createElement('canvas');c.width=w;c.height=h;e.appendChild(c);e._c=c.getContext('2d');e._w=w;e._h=h;e._c.imageSmoothingQuality='high';return e};
const draw=(e,m,cx,cy,z)=>{const w=e._w,h=e._h,sw=w/z,sh=h/z,x=cl(cx-sw/2,0,1040-sw),y=cl(cy-sh/2,0,820-sh);e._c.drawImage(m,x,y,sw,sh,0,0,w,h)};
const pointer=par=>el(par,'width:120px;height:120px;z-index:50','<b style="position:absolute;left:-40px;top:-40px;width:100px;height:100px;border-radius:50%;border:7px solid #1F6FF2"></b><svg width="100" height="100" viewBox="0 0 24 24" style="position:absolute;filter:drop-shadow(0 8px 8px rgba(0,0,0,.3))"><path d="M2 2L21 9.6L12.4 12.4L9 21Z" fill="#0d1226" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>');
function point(e,t,x,y,clicks,o=1){let s=1,r=0,q=0;for(const c of clicks){const d=t-c;if(Math.abs(d)<.1)s=.8+2*Math.abs(d);if(d>=0&&d<.4){r=1-d/.4;q=.4+d*2.6}}P(e,{x,y,a:[8,8],s,o});e.children[0].style.opacity=r;e.children[0].style.transform=`scale(${q})`}
// round tick dial that fills up to the score
function dial(par){const e=el(par,'width:620px;height:620px',`<svg width="620" height="620" viewBox="-310 -310 620 620">${Array.from({length:90},(_,i)=>`<line x1="0" y1="-300" x2="0" y2="-262" stroke-width="9" stroke-linecap="round" transform="rotate(${i*4})"/>`).join('')}</svg><div style="position:absolute;left:70px;top:70px;width:480px;height:480px;border-radius:50%;background:#fff;box-shadow:0 30px 70px rgba(20,40,110,.22)"></div><div class="n" style="position:absolute;left:0;width:620px;top:218px;text-align:center;font:750 168px/1 IN;letter-spacing:-.06em"></div>`);e._l=[...e.querySelectorAll('line')];return e}
const setDial=(e,v,color,txt)=>{e._l.forEach((l,i)=>l.setAttribute('stroke',i<v*.9?color:'#C9D4F2'));const n=e.querySelector('.n');n.textContent=txt;n.style.color=color};

// ===== pieces for this film =====
const svgI=(d,s=64,c='#fff')=>`<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="${c}"><path d="${d}"/></svg>`;
const card=(par,w,html,css='')=>el(par,`width:${w}px;padding:44px 52px;${css}`,html,'card');
const SH='shots/',pic=(par,src,w,css='')=>el(par,`width:${w}px;${css}`,`<img src="${SH}${src}" style="width:100%">`,'card');
const chip=(par,text,fs=56,css=`color:${INK}`)=>el(par,`font-size:${fs}px;${css}`,text,'card pill');
const big=(par,text,fs,color=INK)=>el(par,`white-space:nowrap;font:750 ${fs}px/1.05 IN;letter-spacing:-.05em;color:${color};text-align:center`,text);
const icon=(par,n,bg='#fff')=>el(par,`width:220px;height:220px;border-radius:56px;background:${bg};box-shadow:0 30px 60px rgba(8,18,60,.3);display:flex;align-items:center;justify-content:center`,ico(n,130));
const pop=(e,t,a,o,d=.42)=>{const p=p01(t,a,d,bk);P(e,{...o,s:(o.s??1)*p,o:t>a?(o.o??1):0})};

// 0: the question
{const S=scene(0,'','light');rings(S,540,760);
 const h=typed(S,360,[['Lagi ',0],['bingung?',.32,1]],';font-size:128px');
 const c=[chip(S,'penelitian'),chip(S,'olah data'),chip(S,'cara pakai Claude')];
 LIVE.push(t=>c.forEach((e,i)=>pop(e,t,[.9,1.7,2.82][i],{y:680+i*210+Math.sin(t*2+i)*8,x:540+[-90,90,0][i],r:[-4,4,-2][i]})))}
// 1: the name
{const S=scene(3.72,'circle','blue');
 const c=card(S,900,`<div style="font:750 140px/1 IN;letter-spacing:-.06em;text-align:center;color:${INK}">Research<span style="color:${BLUE}">Q</span></div><div style="font:500 38px/1 IN;text-align:center;color:#5a5f70;margin-top:30px">Your Research Journey, Simplified.</div>`,'padding:80px 20px 72px');
 const k=big(S,'Kenalin,',92,'#fff');
 LIVE.push(t=>{pop(k,t,3.92,{y:560});pop(c,t,4.6,{y:830,r:K(t,4.6,-4,5.1,0,out)})})}
// thumbnails of the channel's own videos (sharp crops of the user's screenshots; claude, skills, cbsem at 1280 px)
const thumb=(par,n,w)=>el(par,`width:${w}px;height:${Math.round(w*.5625)}px;border-radius:${Math.round(w*.04)}px;overflow:hidden;box-shadow:0 22px 44px rgba(8,18,60,.34)`,`<img src="${SH}${n}.jpg" style="width:100%;height:100%;object-fit:cover">`);
const ALL='claude0 pro mediasi install skills de1 spss32 outer bab1 cbsem mod1 regresi new r2 lengkap coding bab2 de2 mod2 mendeley riset de3 mod3 hipotesis guide bab3 scopus duet tema'.split(' ');
// a row that keeps sliding sideways
function marquee(par,names,y,w,speed){const e=names.map(n=>thumb(par,n,w)),step=w+24,len=step*names.length;return(t,o=1)=>e.forEach((x,i)=>{const px=((i*step-t*speed)%len+len)%len-step/2;P(x,{x:px,y,o:px<1080+w?o:0})})}
// two columns that keep sliding up
function wall(par,speed){const e=ALL.map(n=>thumb(par,n,510)),rows=Math.ceil(ALL.length/2),len=rows*309;return t=>e.forEach((x,i)=>{const c=i%2,py=((Math.floor(i/2)*309+c*150-t*speed)%len+len)%len-200;P(x,{x:c?805:275,y:py,o:py<2120?1:0})})}

// 2: the YouTube channel
{const S=scene(5.6,'flip','light');rings(S,540,820);
 const r1=marquee(S,['pro','claude0','mediasi','install','bab1','spss32','outer'],1270,500,150),r2=marquee(S,['de1','regresi','new','mod1','cbsem','r2','mendeley'],970,500,-120);
 const yt=icon(S,'youtube-icon'),h=typed(S,520,[['Not',8.38],['Your',8.48],['Lecture',8.64,1]],';font-size:104px');
 const hd=pic(S,'yt_head.jpg',1000),sm=chip(S,'belajar pelan-pelan, dari awal',44);
 LIVE.push(t=>{r1(t,p01(t,5.9,.4));r2(t,p01(t,6.0,.4)*(1-p01(t,7.6,.2)));pop(yt,t,5.75,{y:360,r:K(t,5.75,-25,6.3,0,out)});pop(sm,t,6.28,{y:720,o:t<7.6?1:1-p01(t,7.6,.2)});const p=p01(t,7.64,.55);P(hd,{x:540,y:L(1900,900,p),o:t>7.64?1:0})})}
// 3: tutorials, Claude then SEM-PLS
{const S=scene(9.4,'shrink','navy');
 const h=big(S,'Tutorial Claude',92,'#fff'),h2=big(S,'Panduan SEM-PLS',92,'#fff'),z=big(S,'dari nol',92,'#8FC0FF');
 const A=thumb(S,'claude',980),a1=thumb(S,'new',480),a2=thumb(S,'riset',480),a3=thumb(S,'skills',480),a4=thumb(S,'pro',480);
 const B=thumb(S,'cbsem',980),b1=thumb(S,'guide',480),b2=thumb(S,'lengkap',480),b3=thumb(S,'regresi',480),b4=thumb(S,'install',480);
 LIVE.push(t=>{const q=p01(t,11.1,.45,io),off=-q*1150;P(h,{y:320,x:540+off,o:p01(t,9.6,.2)});P(h2,{y:320,x:540+1100*(1-q),o:t>11.1?1:0});pop(z,t,10.36,{y:435});
  P(A,{y:L(2400,800,p01(t,9.76,.5)),x:540+off,r:-1.5});[a1,a2,a3,a4].forEach((e,i)=>pop(e,t,10.0+i*.14,{x:(i%2?795:285)+off,y:i<2?1225:1225+0,r:i%2?2:-2,o:i<2?1-p01(t,10.55,.2):1},.35));
  P(B,{y:800,x:L(1700,540,p01(t,11.3,.45)),r:1.5,o:t>11.3?1:0});[b1,b2,b3,b4].forEach((e,i)=>{const at=11.55+i*.18;pop(e,t,at,{x:i%2?795:285,y:1225,r:i%2?2:-2,o:i<2?1-p01(t,13.3,.2):1},.35)})})}
// 4: every model has its tutorial
{const S=scene(14.55,'zoom','light');rings(S,540,800);
 const h=typed(S,270,[['Semua ',14.72],['model',15.02,1]],';font-size:120px');
 const G=[['efek langsung',['de1','de2','de3'],16.82],['mediasi',['mediasi','lengkap','outer'],17.52],['moderasi',['mod1','mod2','mod3'],18.48]].map(([x,n,at],i)=>({l:chip(S,x,52),th:n.map(k=>thumb(S,k,326)),at,i}));
 LIVE.push(t=>G.forEach(g=>{const y=500+g.i*330,on=t>=g.at;pop(g.l,t,15.15+g.i*.2,{y});g.l.style.background=on?BLUE:'#fff';g.l.style.color=on?'#fff':INK;
  g.th.forEach((e,k)=>pop(e,t,15.25+g.i*.2+k*.12,{x:200+k*340,y:y+160,s:1+(on?.04*p01(t,g.at,.25):0)},.38))}))}
// 5: pause, practise
{const S=scene(19.4,'grow','navy');
 const v=thumb(S,'claude',980),bt=el(S,'width:220px;height:220px;border-radius:50%;background:rgba(10,16,40,.82);border:6px solid #fff',`<div style="padding:48px">${svgI('M6 4h4v16H6zM14 4h4v16h-4z',112)}</div>`),bar=el(S,'width:900px;height:22px;border-radius:11px;background:rgba(255,255,255,.28);overflow:hidden',`<div style="height:100%;background:#FF3B30;transform-origin:0 50%"></div>`);
 const j=chip(S,'jeda',72),pr=chip(S,'praktik',72,`color:#fff;background:${BLUE}`);
 LIVE.push(t=>{pop(v,t,19.45,{y:700});pop(bt,t,19.88,{y:700});P(bar,{y:1030,o:p01(t,19.6,.3)});bar.firstChild.style.transform=`scaleX(${.2+.14*cl(t-19.6,0,.3)+.3*p01(t,20.7,1.2,lin)})`;pop(j,t,19.9,{x:320,y:1200,r:-4});pop(pr,t,20.7,{x:750,y:1200,r:4})})}
// 6: all of it free
{const S=scene(21.85,'circle','navy');
 const w=wall(S,330),dim=el(S,'width:1080px;height:1920px;background:linear-gradient(180deg,rgba(6,12,40,.8) 0,rgba(6,12,40,.32) 14%,rgba(6,12,40,.32) 66%,rgba(6,12,40,.95) 77%)');
 const h=chip(S,'GRATIS',200),s=chip(S,'ratusan video di channel',52,`color:#fff;background:${BLUE}`);
 LIVE.push(t=>{w(t);P(dim,{y:960});pop(h,t,22.64,{y:760,r:-5});pop(s,t,23.0,{y:990})})}
// 7: TikTok and Instagram
{const S=scene(24.15,'flip','light');rings(S,540,700);
 const h=typed(S,300,[['Cuma ',24.88],['sebentar?',25.06,1]],';font-size:112px');
 const tk=icon(S,'tiktok-icon'),ig=icon(S,'instagram-icon'),th=pic(S,'tt_head.jpg',980),ih=pic(S,'ig_head.jpg',980,'background:#0c1014');
 LIVE.push(t=>{pop(tk,t,26.0,{x:390,y:500,r:-6});pop(ig,t,26.55,{x:690,y:500,r:6});const p=p01(t,26.2,.5),q=p01(t,26.75,.5);P(th,{y:840,x:L(-600,540,p),o:t>26.2?1:0});P(ih,{y:1265,x:L(1700,540,q),s:.9,o:t>26.75?1:0})})}
// 8: what the short posts cover
{const S=scene(27.5,'shrink','navy');
 const g=el(S,'width:980px;height:703px;border-radius:40px;overflow:hidden',`<img src="${SH}tt_grid.jpg" style="width:100%">`,'card'),i=el(S,'width:980px;height:433px',`<img src="${SH}ig_grid.jpg" style="width:100%">`,'card');
 const h=big(S,'Tips singkat',104,'#fff');
 const c=[['uji statistik',29.14],['SPSS atau SmartPLS',30.48],['fitur Claude baru',32.22]].map(([x,a])=>[chip(S,x,60),a]);
 LIVE.push(t=>{pop(h,t,28.22,{y:300});P(g,{y:L(2500,790,p01(t,27.6,.55))-K(t,28.2,0,31.2,40,lin),o:1-p01(t,31.2,.3)});P(i,{y:760,x:L(1700,540,p01(t,31.25,.45)),o:t>31.25?1:0});
  c.forEach(([e,a],k)=>pop(e,t,a,{x:540+[-110,60,-40][k],y:[1225,1350,1075][k],r:[-3,3,-3][k]}))})}
// 9: ask on the live
{const S=scene(34.1,'zoom','blue');
 const h=big(S,'Mau tanya?',132,'#fff'),lv=el(S,`font-size:84px;color:#fff;background:${RED};border-radius:999px`,'LIVE','pill'),tk=icon(S,'tiktok-icon');
 LIVE.push(t=>{pop(h,t,34.48,{y:420});pop(tk,t,36.34,{x:370,y:800,r:-6});pop(lv,t,36.26,{x:690,y:800,s:1+.04*Math.sin(t*9)});})}
// 10: the live, drawn as an example
{const S=scene(37.15,'grow','navy');
 const top=el(S,'width:940px;height:100px',`<div style="display:flex;align-items:center;gap:22px">${ico('tiktok-icon',70)}<b style="font:700 44px IN;color:#fff">researchq.id</b><span style="margin-left:auto;font:750 36px/1 IN;color:#fff;background:${RED};padding:16px 30px;border-radius:14px">LIVE</span></div>`);
 const q=['Data saya pakai uji apa ya?','SPSS atau SmartPLS?','Cara baca hasil mediasi gimana?'].map((x,i)=>el(S,'width:900px;height:150px',`<div style="position:absolute;left:32px;top:35px;width:80px;height:80px;border-radius:50%;background:${['#8FB2F5','#FFB340','#4BD58F'][i]}"></div><div style="position:absolute;left:140px;top:50px;font:650 44px/1.1 IN;white-space:nowrap">${x}</div>`,'card'));
 const a=chip(S,'dibahas langsung',76,`color:#fff;background:${BLUE}`),f=chip(S,'Konsultasi gratis',92);
 LIVE.push(t=>{P(top,{y:340,o:p01(t,37.2,.3)});const out_=p01(t,40.4,.35,io);q.forEach((e,i)=>{const at=[37.45,38.04,38.55][i],p=p01(t,at,.4,bk);P(e,{x:540-out_*1100,y:L(1500,540+i*190,p),o:t>at?1:0});e.style.outline=i==0&&t>39.3?`8px solid ${BLUE}`:'none'});
  pop(a,t,39.3,{y:1180,o:1-out_});pop(f,t,40.52,{y:760+Math.sin(t*3)*6,s:1+.06*p01(t,41.12,.3),r:-3});})}
// 11: the website
{const S=scene(42.75,'flip','light');rings(S,540,800);
 const h=typed(S,280,[['Butuh ',42.92],['bantuan?',43.34,1]],';font-size:110px');
 const br=el(S,'width:900px;height:702px',`<div class="bar"><i style="background:#FF5F57"></i><i style="background:#FEBC2E"></i><i style="background:#28C840"></i><span style="margin-left:14px">researchqofficial.netlify.app</span></div><div style="width:900px;height:640px;overflow:hidden"><img src="${SH}web.jpg" style="width:900px"></div>`,'card');
 const im=br.querySelector('img');
 const c=[['Olah data',46.34],['Software',47.36],['Claude Skill',48.4],['Ebook',49.4]].map(([x,a])=>[chip(S,x,54,`color:#fff;background:${BLUE}`),a]);
 LIVE.push(t=>{pop(br,t,43.2,{y:810});im.style.transform=`translateY(${-K(t,44.6,2040,45.8,2040,lin,46.6,2540,io,49.8,2580,lin)*900/860}px)`;
  c.forEach(([e,a],k)=>pop(e,t,a,{x:[300,780,330,780][k],y:[1250,1250,1370,1370][k],r:[-3,3,-2,3][k]}))})}
// 12: watch, ask, practise
{const S=scene(50.2,'circle','blue');
 const w=[['Tonton',50.34],['Tanya',51.38],['Praktikkan',52.4]].map(([x,a],i)=>[chip(S,x,120),a]);
 LIVE.push(t=>w.forEach(([e,a],i)=>pop(e,t,a,{x:540+[-90,90,0][i],y:560+i*270,r:[-4,4,-2][i]})))}
// 13: all links in bio
{const S=scene(53.25,'zoom','light');rings(S,540,700);
 const h=typed(S,360,[['Link ',53.72],['di bio',54.38,1]],';font-size:150px');
 const n=['youtube-icon','tiktok-icon','instagram-icon','facebook-icon'].map(x=>icon(S,x));
 const u=chip(S,'@researchq.id',76),f=chip(S,'Follow ya',96,`color:#fff;background:${BLUE}`),y=chip(S,'YouTube: NotYourLecture',44);
 const cu=pointer(S);
 LIVE.push(t=>{n.forEach((e,i)=>pop(e,t,53.4+i*.14,{x:200+i*227,y:700+Math.sin(t*3+i)*8}));pop(u,t,54.54,{y:940});pop(y,t,54.9,{y:1080});pop(f,t,55.95,{y:1260,s:t>56.55?1+.08*Math.exp(-(t-56.55)*6):1});
  point(cu,t,K(t,56.0,1000,56.5,640),K(t,56.0,1700,56.5,1280),[56.55],t>56?1:0)})}
// captions: words arrive on the voice, grey first, then solid
const CP=[];function cap(a0,b,y,br=[]){const A=WD.filter(a=>a[1]>=a0-.01&&a[1]<b-.01),e=document.createElement('div');e.className='cap';e.style.top=y+'px';e.innerHTML=A.map((a,i)=>`<span>${a[0]}${i<A.length-1?' ':''}</span>${br.includes(i+1)?'<br>':''}`).join('');st.appendChild(e);CP.push({e,a:A[0][1]-.06,b:b-.07,A,s:[...e.querySelectorAll('span')]})}
const BRK=[0,1.7,3.9,5.7,7.6,9.45,11.1,12.5,14.7,16.6,19.5,21.9,24.25,25.9,27.5,29.1,30.45,32.2,34.2,35.7,37.3,39.0,40.5,42.9,44.35,45.8,47.3,50.3,53.3,55.4,57.7];
const CY=t=>1520;
for(let i=0;i<BRK.length-1;i++){const n=WD.filter(a=>a[1]>=BRK[i]-.01&&a[1]<BRK[i+1]-.01).length;if(n)cap(BRK[i],BRK[i+1],CY(BRK[i]+.1),n>3?[Math.ceil(n/2)]:[])}
const wm=el(st,'','@researchq.id');wm.id='wm';

const D=.55; // length of a move between scenes
// camera punches on the words that matter; each one holds until its scene ends
const PUNCH=[2.82,4.72,8.64,12.76,13.94,18.48,21.26,22.64,29.66,33.06,35.76,36.52,41.12,45.06,48.62,52.4,54.54];
window.render=t=>{
 let n=0;while(n+1<SC.length&&t>=SC[n+1].at)n++;const cur=SC[n],p=n?cl((t-cur.at)/D):1;
 SC.forEach((s,i)=>{const on=i==n||(i==n-1&&p<1);s.e.style.display=on?'block':'none';if(on)Object.assign(s.e.style,{transform:'none',clipPath:'none',filter:'none',borderRadius:'0',opacity:1,zIndex:i==n?2:1,boxShadow:'none'})});
 if(p<1){const a=SC[n-1].e,b=cur.e,q=io(p),m=cur.move;
  if(m=='shrink'){a.style.zIndex=3;a.style.transform=`translateY(${-inn(cl((p-.45)/.55))*1500}px) scale(${L(1,.42,out(cl(p/.7)))})`;a.style.borderRadius=70*cl(p*4)+'px';a.style.boxShadow='0 60px 140px rgba(5,15,60,.45)';b.style.transform=`scale(${L(1.14,1,q)})`}
  else if(m=='grow'){b.style.transform=`scale(${L(.16,1,q)})`;b.style.borderRadius=L(300,0,q)+'px';b.style.opacity=cl(p*5);b.style.boxShadow='0 60px 140px rgba(5,15,60,.4)';a.style.filter=`blur(${q*16}px)`}
  else if(m=='circle'){b.style.clipPath=`circle(${q*1500}px at 540px 900px)`;a.style.transform=`scale(${1+q*.08})`;b.style.transform=`scale(${L(1.1,1,q)})`}
  else if(m=='zoom'){a.style.zIndex=3;a.style.transform=`scale(${1+inn(p)*1.6})`;a.style.opacity=1-cl((p-.35)/.5);a.style.filter=`blur(${p*22}px)`;b.style.transform=`scale(${L(.82,1,out(p))})`}
  else{a.style.transform=`perspective(2600px) translateX(${-q*540}px) translateZ(0) rotateY(${-q*88}deg) translateX(${-q*540}px)`;b.style.transform=`perspective(2600px) translateX(${(1-q)*540}px) rotateY(${(1-q)*88}deg) translateX(${(1-q)*540}px)`}}
 SC.forEach((s,i)=>{const end=SC[i+1]?.at??TOTAL;let z=1;for(const a of PUNCH)if(a>=s.at+D&&a<end)z+=.045*p01(t,a,.2);s.e.style.scale=z;s.e.style.transformOrigin='50% 42%'});
 LIVE.forEach(f=>f(t));
 const sn=p<.5&&n?SC[n-1]:cur;
 for(const c of CP)if(vis(c.e,t>=c.a&&t<c.b)){const dk=sn.dark;c.s.forEach((s,i)=>{const at=c.A[i][1],u=p01(t,at-.05,.2),f=cl((t-at-.08)/.2);s.style.opacity=u;s.style.transform=`translateY(${(1-u)*14}px)`;s.style.color=f>=1?(dk?'#fff':INK):(dk?'#C4D4F5':'#9AA1B8')});c.e.style.textShadow=dk?'0 2px 18px rgba(5,10,40,.55)':'none'}
 wm.style.color=sn.dark?'#fff':INK;wm.style.opacity=.75};
window.FAST=[...SC.slice(1).map(s=>[s.at,s.at+D]),...PUNCH.map(a=>[a,a+.2])];
