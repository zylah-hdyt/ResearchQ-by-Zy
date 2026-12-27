// Collage storyboard built from real 1919 photographs (shots/, local). Seeded and deterministic: render(t).
const C={paper:'#F1EBDD',ink:'#1B1A18',acc:'#EE6A1F',kraft:'#C9B08A',desk:'#2A231C'};
let seed=1;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const jag=(n,a)=>{const e=[];for(let i=0;i<=n;i++)e.push(`${(i/n*100).toFixed(1)}% ${(rnd()*a).toFixed(1)}px`);for(let i=1;i<n;i++)e.push(`calc(100% - ${(rnd()*a).toFixed(1)}px) ${(i/n*100).toFixed(1)}%`);for(let i=n;i>=0;i--)e.push(`${(i/n*100).toFixed(1)}% calc(100% - ${(rnd()*a).toFixed(1)}px)`);for(let i=n-1;i>0;i--)e.push(`${(rnd()*a).toFixed(1)}px ${(i/n*100).toFixed(1)}%`);return `polygon(${e})`};
const box=(x,y,w,h,css,inner='')=>`<div data-bebas style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;${css}">${inner}</div>`;
const bg=c=>box(0,0,1080,1920,`background:${c}`);
// a printed photo (or a crop of it) on torn paper: src, natural size, crop rect in the photo's own pixels
function print(src,nw,nh,x,y,w,{crop=[0,0,nw,nh],rot=0,pad=18,f='grayscale(1) contrast(1.12) sepia(.22)',tape=0,over=''}={}){
 const [cx,cy,cw,ch]=crop,s=w/cw,h=ch*s;
 const img=`<img data-bebas src="shots/${src}" style="position:absolute;left:${-cx*s}px;top:${-cy*s}px;width:${nw*s}px;filter:${f}">`;
 const t=tape?box(w/2-80+pad,-22,170,52,'background:rgba(214,196,150,.82);transform:rotate(-3deg);box-shadow:0 3px 8px rgba(0,0,0,.2)'):'';
 return box(x-pad,y-pad,w+pad*2,h+pad*2,`transform:rotate(${rot}deg);filter:drop-shadow(0 22px 24px rgba(0,0,0,.42))`,
  box(0,0,w+pad*2,h+pad*2,`background:${C.paper};clip-path:${jag(22,9)}`)+box(pad,pad,w,h,'overflow:hidden',img+over)+t)}
const mark=(x,y,w,h)=>box(x,y,w,h,`background:${C.acc};opacity:.45;mix-blend-mode:multiply`);
const svg=b=>`<svg data-bebas width="1080" height="1920" style="position:absolute;left:0;top:0">${b}</svg>`;
const ring=(cx,cy,rx,ry,w=11)=>svg(`<path d="M${cx-rx} ${cy+8}C${cx-rx} ${cy-ry*1.25} ${cx+rx*1.05} ${cy-ry*1.2} ${cx+rx} ${cy}C${cx+rx*.95} ${cy+ry*1.3} ${cx-rx*.9} ${cy+ry*1.1} ${cx-rx*.94} ${cy-ry*.4}" fill="none" stroke="${C.acc}" stroke-width="${w}" stroke-linecap="round"/>`);
function strip(top,html,{size=96,bg:f=C.paper,color=C.ink,font='900 SIZEpx/1.3 PF',pad='6px 40px 14px',ls='-.01em'}={}){
 return `<div style="position:absolute;left:80px;width:840px;top:${top}px;display:flex;justify-content:center"><div style="filter:drop-shadow(0 14px 16px rgba(0,0,0,.35))"><div style="clip-path:${jag(14,6)};background:${f};color:${color};padding:${pad};font:${font.replace('SIZE',size)};letter-spacing:${ls};text-align:center;white-space:nowrap">${html}</div></div></div>`}
const tag=(top,t,o={})=>strip(top,t,{size:42,bg:o.bg||C.acc,color:o.color||C.ink,font:'800 SIZEpx/1.3 PJ',pad:'10px 30px',ls:'.06em'});
const POST=(x,y,w,o)=>print('post.jpg',960,1222,x,y,w,{f:'grayscale(1) contrast(1.1) sepia(.35)',...o});
// ---- motion ----
const A=(how,d,html,o='540px 960px')=>`<div data-bebas data-a="${how}" data-d="${d}" style="position:absolute;left:0;top:0;width:1080px;height:1920px;transform-origin:${o}">${html}</div>`;
const full=(src,o={})=>`<img data-bebas data-bg src="${src}" style="position:absolute;left:0;top:0;width:1080px;height:1920px;object-fit:cover;object-position:${o.pos||'50% 50%'};filter:${o.f||'grayscale(1) sepia(.35) brightness(.5)'}">`;
const clip=(n,lt)=>`footage/${n}/f_${String(Math.min(180,1+Math.floor(lt*30))).padStart(4,'0')}.jpg`;
const vid=(n,lt,f)=>full(clip(n,lt),{f});
const edge=(y,c,dir)=>{let p=[];for(let x=0;x<=1180;x+=18)p.push(`${x-50},${y+(rnd()-.5)*26}`);return svg(`<path d="M${p.join(' L')} L1130 ${dir>0?2100:-200} L-50 ${dir>0?2100:-200}Z" fill="${c}"/>`)};
const frame=()=>A('up',0,`<div data-bebas style="filter:drop-shadow(0 -14px 20px rgba(0,0,0,.45))">${edge(1700,C.kraft,1)}</div>`)+A('down',0,`<div data-bebas style="filter:drop-shadow(0 14px 20px rgba(0,0,0,.45))">${edge(110,C.paper,-1)}</div>`);
const line=(d,w,c,dl)=>svg(`<path data-draw="${dl}" pathLength="1" d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="1 1"/>`);
const circ=(cx,cy,rx,ry,dl,w=12)=>line(`M${cx-rx} ${cy+8}C${cx-rx} ${cy-ry*1.25} ${cx+rx*1.05} ${cy-ry*1.2} ${cx+rx} ${cy}C${cx+rx*.95} ${cy+ry*1.3} ${cx-rx*.9} ${cy+ry*1.1} ${cx-rx*.94} ${cy-ry*.4}`,w,C.acc,dl);
const S=[
[0,2.2,lt=>vid('oldmap',lt,'sepia(.5) brightness(.75) contrast(1.1)')+A('drop',.15,print('map.jpg',530,377,50,640,980,{rot:-3,f:'sepia(.35) contrast(1.1)'}))+circ(655,1022,148,108,.9)+A('slam',.3,strip(250,'Boston',{size:200,pad:'0 50px 20px'}),'540px 390px')+A('left',.7,tag(560,'THE NORTH END, AN OLD MAP',{bg:C.ink,color:C.paper}))+A('unfold',1.1,strip(1230,'1919',{size:120,bg:C.acc}),'540px 1330px')],
[2.2,6.5,lt=>full('shots/aerial.jpg',{f:'grayscale(1) brightness(.42) blur(3px)'})+A('drop',.2,POST(70,700,940,{crop:[258,372,446,250],rot:2,tape:1}))+circ(346,772,104,54,1.6,10)+A('slam',.5,strip(250,'50 feet',{size:200,pad:'0 50px 18px'}),'540px 390px')+A('left',1.0,tag(540,"THE TANK'S HEIGHT",{bg:C.ink,color:C.paper}))+A('right',2.0,tag(1250,'WHERE THE TANK STOOD'))],
[6.5,10.8,lt=>vid('drip',lt,'brightness(.55) contrast(1.15) saturate(1.1)')+A('slam',.25,strip(240,'2.3',{size:300,pad:'0 80px 10px'}),'540px 450px')+A('unfold',.9,strip(670,'million gallons',{size:92,bg:C.acc}),'540px 670px')+A('left',1.8,POST(100,900,880,{crop:[18,264,448,40],rot:-2,over:mark(375,4,466,70)}))+A('drop',2.5,print('aerial.jpg',506,395,260,1060,440,{rot:3,tape:1}))],
[10.8,14.2,lt=>full('shots/ambulance.jpg',{f:'grayscale(1) brightness(.4) blur(4px)',pos:'70% 50%'})+A('drop',.15,POST(120,440,840,{crop:[0,0,960,900],rot:-3}))+A('slam',.5,strip(230,'January 15',{size:120}),'540px 310px')+circ(660,590,190,52,1.4,10)+A('slam',2.4,strip(1270,'It bursts',{size:104,bg:C.acc}),'540px 1340px')],
[14.2,19.2,lt=>full('shots/rail.jpg',{f:'grayscale(1) contrast(1.18) brightness(.75)',pos:'25% 50%'})+A('left',.1,`<div data-bebas style="filter:drop-shadow(0 20px 24px rgba(0,0,0,.5))">${print('aerial.jpg',506,395,90,980,620,{rot:-4,tape:1})}</div>`)+A('slam',1.6,strip(260,'35 mph',{size:210,pad:'0 46px 22px'}),'540px 400px')+A('unfold',2.2,tag(580,'AN ESTIMATE'),'540px 580px')],
[19.2,23.1,lt=>full('shots/men.jpg',{f:'grayscale(1) brightness(.38) blur(3px)'})+A('down',.1,tag(240,'FIRST REPORT',{bg:C.ink,color:C.paper}))+A('left',.2,POST(100,370,880,{crop:[470,186,478,70],rot:-2}))+line('M130 450L950 420',16,C.acc,.8)+A('slam',1.0,strip(560,'21 dead',{size:176,pad:'0 50px 20px'}),'540px 690px')+A('slam',1.8,strip(870,'150 hurt',{size:176,pad:'0 50px 20px'}),'540px 1000px')+A('up',2.4,tag(1190,'FINAL COUNT, ABOUT 150 HURT'))],
[23.1,25.3,lt=>full('shots/aerial.jpg',{f:'grayscale(1) brightness(.4) blur(5px)'})+A('drop',.05,print('men.jpg',621,494,70,400,520,{rot:-6,tape:1}))+A('drop',.2,print('aerial.jpg',506,395,520,750,480,{rot:5,tape:1}))+A('drop',.35,print('ambulance.jpg',739,415,90,1080,620,{rot:-2,tape:1}))+line('M330 415L760 760L400 1090Z',8,'#c23a22',.6)+A('slam',.3,strip(232,'Sabotage?',{size:124,pad:'0 44px 18px'}),'540px 320px')+line('M230 345L850 265',20,C.acc,1.2)],
[25.3,28.7,lt=>vid('gavel',lt,'brightness(.6) contrast(1.1) saturate(.8)')+A('slam',.2,strip(230,'1925',{size:230,pad:'0 46px 14px'}),'540px 390px')+A('drop',.7,print('men.jpg',621,494,190,600,700,{rot:-2,tape:1}))+A('unfold',1.6,strip(1220,'Owners at fault',{size:92,bg:C.acc}),'540px 1330px')],
[28.7,31,lt=>vid('oldmap',lt+2,'sepia(.5) brightness(.55)')+A('drop',.1,print('ambulance.jpg',739,415,90,820,900,{rot:2,tape:1}))+A('slam',.2,strip(270,'More history?',{size:104}),'540px 340px')+A('unfold',.5,strip(520,'Follow',{size:130,bg:C.acc,pad:'6px 100px 24px'}),'540px 520px')+A('cursor',.7,svg(`<path d="M640 650L640 810L682 772L712 850L752 834L722 758L778 754Z" fill="${C.ink}" stroke="${C.paper}" stroke-width="9" stroke-linejoin="round"/>`),'660px 660px')]];
const cl=x=>Math.max(0,Math.min(1,x)),out=p=>1-Math.pow(1-p,3),back=p=>1+2.7*Math.pow(p-1,3)+1.7*Math.pow(p-1,2);
const DUR={slam:.34,drop:.5,left:.45,right:.45,up:.6,down:.6,unfold:.45,cursor:.8};
function pose(el,lt){const how=el.dataset.a;let p=cl((lt-+el.dataset.d)/DUR[how]);
 if(how!=='cursor')p=Math.floor(p*DUR[how]*15+1e-6)/(DUR[how]*15)||(p>=1?1:0); // 15 fps steps: stop-motion paper feel
 if(p>=.999)p=1;const e=out(p),k=1-e;let tr='';
 if(how==='slam')tr=`scale(${1+(1-back(p))*.55}) rotate(${-7*k}deg)`;
 if(how==='drop')tr=`translateY(${-1300*(1-back(p))}px) rotate(${9*k}deg)`;
 if(how==='left')tr=`translateX(${-1150*k}px) rotate(${-6*k}deg)`;
 if(how==='right')tr=`translateX(${1150*k}px) rotate(${6*k}deg)`;
 if(how==='up')tr=`translateY(${300*k}px)`;if(how==='down')tr=`translateY(${-300*k}px)`;
 if(how==='unfold')tr=`perspective(900px) rotateX(${-92*k}deg)`;
 if(how==='cursor')tr=`translate(${380*k}px,${420*k}px) scale(${lt>+el.dataset.d+.85&&lt<+el.dataset.d+1.05?.82:1})`;
 el.style.transform=p>=1&&how!=='cursor'?'none':tr;el.style.opacity=lt<+el.dataset.d?0:1}
function layer(i,lt){seed=1000+i*77;const s=S[i],d=document.createElement('div');d.setAttribute('data-bebas','');
 d.style.cssText='position:absolute;left:0;top:0;width:1080px;height:1920px;overflow:hidden;background:'+C.desk;
 const cam=document.createElement('div');cam.setAttribute('data-bebas','');cam.style.cssText=`position:absolute;left:0;top:0;width:1080px;height:1920px;transform-origin:540px 800px;transform:scale(${1+.055*cl(lt/(s[1]-s[0]))})`;
 cam.innerHTML=s[2](lt);d.appendChild(cam);d.insertAdjacentHTML('beforeend',frame());
 d.querySelectorAll('[data-a]').forEach(el=>pose(el,lt));
 d.querySelectorAll('[data-draw]').forEach(el=>{const p=out(cl((lt-+el.dataset.draw)/.5));el.style.strokeDashoffset=1-p;el.style.opacity=p>0?1:0});
 d.insertAdjacentHTML('beforeend',`<div style="position:absolute;left:100px;top:1420px;font:800 34px PJ;color:${C.paper};background:${C.ink};padding:0 14px;line-height:1.4">ResearchQ<span style="color:${C.acc}">.</span></div>`);return d}
// torn-paper opening: the outgoing sheet rips in two along a jagged line and the halves peel away
function halves(src,p,vert){seed=4242+(vert?1:0);const L=vert?1920:1080,M=vert?540:860,pts=[];
 for(let i=0;i<=70;i++)pts.push([i/70*L,M+Math.sin(i*.33)*46+(rnd()-.5)*30]);
 const e=Math.pow(cl(p),2.2),g=document.createElement('div');g.setAttribute('data-bebas','');
 for(const side of[-1,1]){const poly=off=>{const q=pts.map(([u,v])=>vert?`${v-side*off}px ${u}px`:`${u}px ${v-side*off}px`);const far=side<0?-60:(vert?1140:1980);q.push(vert?`${far}px 1920px`:`1080px ${far}px`,vert?`${far}px 0px`:`0px ${far}px`);return`polygon(${q})`};
  const h=document.createElement('div');h.setAttribute('data-bebas','');
  const dist=(vert?760:1150)*e;h.style.cssText=`position:absolute;left:0;top:0;width:1080px;height:1920px;transform-origin:${side<0?'0':'100%'} 100%;transform:translate(${vert?side*dist:0}px,${vert?0:side*dist}px) rotate(${side*7*e}deg);filter:drop-shadow(0 0 26px rgba(0,0,0,.6))`;
  h.innerHTML=`<div data-bebas style="position:absolute;left:0;top:0;width:1080px;height:1920px;background:#FBF8F0;clip-path:${poly(20)}"></div>`;
  const c=src.cloneNode(true);c.style.clipPath=poly(0);h.appendChild(c);g.appendChild(h)}
 return g}
const TEAR=.55;
window.render=t=>{let i=S.findIndex(s=>t<s[1]);if(i<0)i=S.length-1;const lt=t-S[i][0],st=document.getElementById('st');st.innerHTML='';
 st.appendChild(layer(i,lt));
 if(lt<TEAR){let prev;if(i>0)prev=layer(i-1,S[i-1][1]-S[i-1][0]);else{prev=document.createElement('div');prev.setAttribute('data-bebas','');prev.style.cssText='position:absolute;left:0;top:0;width:1080px;height:1920px;background:'+C.kraft}
  st.appendChild(halves(prev,(lt-.04)/(TEAR-.04),i%2===0))}
 return Promise.all([...st.querySelectorAll('img')].map(m=>m.decode().catch(()=>{})))};
window.render(0);
