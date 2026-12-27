// Promo Short for the AI Detection Reducer video. Colours follow the YouTube cover: black, yellow, red, green. render(t) is pure.
const TOTAL=33.2,BLUE='#1F6FF2',INK='#0d1226',CLA='#D97757',RED='#E5352B',GRN='#12A15B';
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
function typed(par,y,words,css=''){const e=el(par,'',null,'head');e.className='head';e.style.top=y+'px';e.style.cssText+=css;LIVE.push(t=>{let h='',last=-9;for(const[w,a,c]of words){const n=Math.floor(cl((t-a)/.3)*w.length+.001);if(t>=a){h+=`<span style="color:${c||'inherit'}">${w.slice(0,Math.max(1,n))}</span>`;last=a}}e.innerHTML=h?h+((t*2|0)%2&&t-last>.5?'':'<i></i>'):''});return e}

const pointer=par=>el(par,'width:120px;height:120px;z-index:50','<b style="position:absolute;left:-40px;top:-40px;width:100px;height:100px;border-radius:50%;border:7px solid #1F6FF2"></b><svg width="100" height="100" viewBox="0 0 24 24" style="position:absolute;filter:drop-shadow(0 8px 8px rgba(0,0,0,.3))"><path d="M2 2L21 9.6L12.4 12.4L9 21Z" fill="#0d1226" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>');
function point(e,t,x,y,clicks,o=1){let s=1,r=0,q=0;for(const c of clicks){const d=t-c;if(Math.abs(d)<.1)s=.8+2*Math.abs(d);if(d>=0&&d<.4){r=1-d/.4;q=.4+d*2.6}}P(e,{x,y,a:[8,8],s,o});e.children[0].style.opacity=r;e.children[0].style.transform=`scale(${q})`}
// round tick dial that fills up to the score
function dial(par){const e=el(par,'width:620px;height:620px',`<svg width="620" height="620" viewBox="-310 -310 620 620">${Array.from({length:90},(_,i)=>`<line x1="0" y1="-300" x2="0" y2="-262" stroke-width="9" stroke-linecap="round" transform="rotate(${i*4})"/>`).join('')}</svg><div style="position:absolute;left:70px;top:70px;width:480px;height:480px;border-radius:50%;background:#fff;box-shadow:0 30px 70px rgba(20,40,110,.22)"></div><div class="n" style="position:absolute;left:0;width:620px;top:218px;text-align:center;font:750 168px/1 IN;letter-spacing:-.06em"></div>`);e._l=[...e.querySelectorAll('line')];return e}
const setDial=(e,v,color,txt)=>{e._l.forEach((l,i)=>l.setAttribute('stroke',i<v*.9?color:'#C9D4F2'));const n=e.querySelector('.n');n.textContent=txt;n.style.color=color};

const YEL='#FFD60A',GR2='#12A15B';
// three bright wallpapers that move sideways or upward, never in circles
const softDots=(e,cols)=>{for(let i=0;i<7;i++){const w=150+(i%3)*90,c=el(e,`width:${w}px;height:${w}px;border-radius:50%;background:${cols[i%cols.length]};filter:blur(${6+i%3*5}px)`);LIVE.push(t=>P(c,{x:(i*197+90)%1080+Math.sin(t*.9+i)*40,y:2100-((t*(90+i*14)+i*330)%2300),o:.75}))}};
BG.sun=e=>{e.style.background='linear-gradient(170deg,#FFF7DC,#FFE9D6 55%,#FDF3FF)';softDots(e,['rgba(255,196,0,.34)','rgba(255,112,86,.22)','rgba(78,140,255,.18)'])};
BG.day=e=>{e.style.background='linear-gradient(180deg,#F5F7FF,#E2ECFF)';for(let i=0;i<9;i++){const c=el(e,`width:1900px;height:${i%2?70:140}px;border-radius:70px;background:linear-gradient(90deg,transparent,${['rgba(76,134,240,.20)','rgba(255,196,0,.24)','rgba(229,83,67,.13)'][i%3]},transparent)`);LIVE.push(t=>P(c,{x:((t*(160+i*23)+i*410)%3000)-960,y:i*240+40,r:-18}))}};
BG.sea=e=>{e.style.background='linear-gradient(175deg,#4F86F7,#2657D6 60%,#1B43B4)';[['#7FB0FF',.45,620,70,1],['#A9CBFF',.3,1180,95,-1],['#0F2E8C',.5,1560,60,1]].forEach(([c,o,y,amp,dir],i)=>{let d='M0 400';for(let x=0;x<=3240;x+=270)d+=` L${x} ${200+((x/270)%2?amp:-amp)}`;d='M0 '+(200-amp);for(let k=0;k<6;k++)d+=` q 270 ${k%2?-amp*2:amp*2} 540 0`;const w=el(e,'width:3240px;height:900px',`<svg width="3240" height="900"><path d="${d} V900 H0 Z" fill="${c}" opacity="${o}"/></svg>`);LIVE.push(t=>w.style.transform=`translate(${dir>0?-((t*(150+i*40))%1080):((t*(150+i*40))%1080)-1080}px,${y+Math.sin(t*1.3+i*2)*40}px)`)})};
const DK=(at,move,bg)=>{const e=scene(at,move,bg),d=bg=='sea';SC.at(-1).dark=d;if(d)e.dataset.d=1;return e};
const svgI=(d,s=64,c='#fff')=>`<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="${c}"><path d="${d}"/></svg>`;
const card=(par,w,html,css='')=>el(par,`width:${w}px;${css}`,html,'card');
const pic=(par,n,w,css='')=>el(par,`width:${w}px;${css}`,`<img src="shots/${n}.jpg" style="width:100%">`,'card');
const chip=(par,text,fs=56,bg='#fff',c='#0d0d10')=>el(par,`font-size:${fs}px;background:${bg};color:${c}`,text,'card pill');
const big=(par,text,fs,c)=>el(par,`white-space:nowrap;font:850 ${fs}px/1.05 IN;letter-spacing:-.05em;color:${c||(par.dataset.d?'#fff':INK)};text-align:center`,text);
const slab=(par,text,fs,bg=YEL,c='#0d0d10')=>el(par,`white-space:nowrap;font:850 ${fs}px/1 IN;letter-spacing:-.05em;background:${bg};color:${c};padding:22px 46px 30px;border-radius:40px;box-shadow:0 24px 46px rgba(10,20,70,.22)`,text);
const icon=(par,n,sz=220)=>el(par,`width:${sz}px;height:${sz}px;border-radius:${sz*.26}px;background:#fff;box-shadow:0 26px 50px rgba(10,20,70,.28);display:flex;align-items:center;justify-content:center`,ico(n,sz*.6));
// pop in, then keep floating; a second small bounce about a second later
const pop=(e,t,a,o,d=.38)=>{const p=p01(t,a,d,bk),u=Math.max(0,t-a),k=(a*7)%6,hop=u>1.05&&u<1.4?.07*Math.sin((u-1.05)/.35*Math.PI):0;P(e,{...o,y:(o.y??960)+Math.sin(u*3.4+k)*13*p,r:(o.r||0)+Math.sin(u*2.6+k)*1.1,s:(o.s??1)*p*(1+hop),o:t>a?(o.o??1):0})};
const drift=(t,a)=>1+.05*cl((t-a)/4);
// short burst strokes around a point, like the ones on the YouTube cover
function burst(par,at,x,y,r=150,c=RED){const e=el(par,'width:600px;height:600px;z-index:40',`<svg width="600" height="600" viewBox="-300 -300 600 600" stroke="${c}" stroke-width="18" stroke-linecap="round">${'<line/>'.repeat(10)}</svg>`),l=[...e.querySelectorAll('line')];LIVE.push(t=>{const u=p01(t,at,.5);l.forEach((q,i)=>{const g=i*Math.PI/5,a=r+u*90,b=a+60*(1-u);q.setAttribute('x1',Math.cos(g)*a);q.setAttribute('y1',Math.sin(g)*a);q.setAttribute('x2',Math.cos(g)*b);q.setAttribute('y2',Math.sin(g)*b)});P(e,{x,y,o:t>at&&u<1?1:0})})}

// 0: the hook: the cover, then the real 67% reading
{const S=DK(0,'','sun');
 const c=pic(S,'cover',1000,'border-radius:30px'),h=big(S,'Tulisanmu sendiri,',92),k=slab(S,'kena detektor AI?',84),z=pic(S,'z67',960);
 LIVE.push(t=>{P(h,{y:330,s:L(1.15,1,p01(t,0,.3))});pop(k,t,1.34,{y:480,r:-2});P(c,{y:K(t,1.6,960,2.1,820,io),r:K(t,0,-2,1.6,0,out),s:drift(t,0)*L(1,.94,p01(t,1.6,.5,io))});pop(z,t,2.52,{y:1240,r:1.5})})}
burst(SC.at(-1).e,2.55,540,1240,330);
// 1: or even 100
{const S=DK(3.86,'zoom','day');
 const d=dial(S),a=slab(S,'atau mungkin',80,'#fff'),n=big(S,'skor detektor AI',54);
 LIVE.push(t=>{pop(a,t,3.92,{y:420,r:-2});pop(d,t,3.9,{y:900,s:1.2,x:540+(t>4.9?Math.sin(t*50)*7*(1-p01(t,4.9,.6)):0)});const v=Math.round(K(t,3.9,67,4.35,67,lin,5.15,100,lin));setDial(d,v,RED,v+'%');P(n,{y:1330,o:p01(t,4.1,.3)})})}
burst(SC.at(-1).e,5.15,540,900,400);
// 2: save and follow
{const S=DK(5.8,'circle','sea');
 const h=big(S,'Save video ini',110),f=slab(S,'dan follow',104);
 const bm=el(S,'width:300px;height:300px;border-radius:80px;background:#fff;box-shadow:0 30px 60px rgba(0,0,0,.45)',`<div style="padding:60px">${svgI('M6 3h12a1 1 0 0 1 1 1v17l-7-4.5L5 21V4a1 1 0 0 1 1-1z',180,'#0d0d10')}</div>`);
 const fb=chip(S,'Follow @researchq.id',56),ok=chip(S,'Mengikuti',56,GR2,'#fff'),i1=icon(S,'tiktok-icon',170),i2=icon(S,'instagram-icon',170),pt=pointer(S);
 LIVE.push(t=>{pop(h,t,5.86,{y:350});pop(bm,t,6.0,{y:700,r:K(t,6.0,-20,6.5,0,out),s:t>6.55&&t<6.8?1.12:1});bm.firstElementChild.firstElementChild.setAttribute('fill',t>6.55?YEL:'#0d0d10');pop(f,t,7.22,{y:990,r:-2});pop(fb,t,7.4,{y:1180,o:t<8.1?1:0});pop(ok,t,8.1,{y:1180});pop(i1,t,7.6,{x:240,y:700,r:-8});pop(i2,t,7.75,{x:840,y:700,r:8});point(pt,t,K(t,7.3,1000,7.95,700,io),K(t,7.3,1450,7.95,1190,io),[8.06],t>7.3&&t<8.9?1:0)})}
burst(SC.at(-1).e,6.55,540,700,190,YEL);burst(SC.at(-1).e,8.1,540,1180,120,YEL);
// 3: the problem is the pattern (a real page of the guide)
{const S=DK(9.26,'flip','day');
 const a=big(S,'Masalahnya sering',86),b=slab(S,'ada di pola',108),g=pic(S,'g10',1000),m=el(S,'width:420px;height:420px','<svg width="420" height="420" viewBox="0 0 420 420" fill="none"><circle cx="170" cy="170" r="140" stroke="#FFD60A" stroke-width="30" fill="rgba(255,255,255,.12)"/><path d="M275 275L390 390" stroke="#FFD60A" stroke-width="48" stroke-linecap="round"/></svg>');
 LIVE.push(t=>{pop(a,t,9.34,{y:320});pop(b,t,10.44,{y:460,r:-2});P(g,{y:L(1700,900,p01(t,9.5,.5)),s:drift(t,9.3)*1.0,o:t>9.5?1:0});P(m,{x:K(t,9.9,200,10.6,780,io,11.3,360,io),y:K(t,9.9,760,10.6,900,io,11.3,1100,io),o:p01(t,9.9,.2)})})}
// 4: three patterns
{const S=DK(11.34,'shrink','sun');
 const h=big(S,'Tiga pola yang sering muncul',62);
 const row=(n,title,body)=>card(S,940,`<div style="display:flex;align-items:center;gap:26px"><b style="display:flex;width:86px;height:86px;border-radius:50%;background:${RED};color:#fff;font:850 48px IN;align-items:center;justify-content:center">${n}</b><span style="font:850 60px IN;letter-spacing:-.04em;color:#0d0d10">${title}</span></div><div class="x" style="margin-top:22px;font:500 38px/1.45 'Liberation Serif',serif;color:#333">${body}</div>`,'padding:34px 44px 38px');
 const a=row(1,'Pembuka klise','<mark>Di era digital yang semakin berkembang,</mark> ...'),b=row(2,'Kalimat seragam',[0,1,2].map(()=>'<div style="width:780px;height:22px;border-radius:11px;background:#FFC9C4;margin:14px 0"></div>').join('')),c=row(3,'Kesimpulan diulang','Jadi, dapat disimpulkan bahwa ...<br>Dengan demikian, dapat disimpulkan ...');
 LIVE.push(t=>{P(h,{y:270,o:p01(t,11.4,.2)});[[a,11.42,500],[b,12.56,860],[c,13.82,1210]].forEach(([e,at,y],i)=>pop(e,t,at,{y,r:i==1?1.5:-1.5,s:t>at&&t<at+1.1?1.03:1}))})}
// 5: the test
{const S=DK(15.5,'grow','sea');
 const h=big(S,'Saya tes langsung',96),k=slab(S,'pakai AI detector',76),g=pic(S,'z_page',1000),pt=pointer(S);
 LIVE.push(t=>{pop(h,t,15.62,{y:320});pop(k,t,17.1,{y:460,r:-2});P(g,{y:L(1800,940,p01(t,15.7,.5)),s:K(t,15.7,.96,16.9,.96,lin,17.7,1.05,io),o:t>15.7?1:0});point(pt,t,K(t,16.4,950,17.3,330,io),K(t,16.4,1500,17.3,1100,io),[17.44],t>16.4?1:0)})}
// 6: 67 to 5,6 with the real readings
{const S=DK(18.42,'zoom','day');
 const box=(lab,col,img)=>card(S,940,`<div style="background:${col};color:#fff;font:850 52px IN;text-align:center;padding:18px">${lab}</div><img src="shots/${img}.jpg" style="width:100%;height:300px;object-fit:contain;background:#fff">`);
 const a=box('Sebelum',RED,'z67'),b=box('Sesudah',GR2,'z56'),n=big(S,'67%',210,RED),m=big(S,'5,6%',260,GR2),note=chip(S,'satu kali uji di ZeroGPT, hasil bisa beda',34);
 LIVE.push(t=>{const q=p01(t,20.6,.4,io);P(n,{y:L(560,265,q),s:L(1,.6,q)*p01(t,18.6,.3,bk),o:t>18.6?1:0});pop(a,t,18.8,{y:L(960,555,q),s:L(1,.82,q)});pop(m,t,20.8,{y:808,s:.86});pop(b,t,21.0,{y:1115});pop(note,t,21.74,{y:1375})})}
burst(SC.at(-1).e,20.82,540,808,330,GR2);
// 7: how to lower it
{const S=DK(23.5,'flip','sun');
 const a=big(S,'Gimana biar',110),b=slab(S,'nguranginya?',104),g=pic(S,'g1',720),q=chip(S,'Ada cara lengkapnya?',62);
 const qm=[0,1,2,3].map(()=>big(S,'?',170,BLUE));
 LIVE.push(t=>{pop(a,t,23.6,{y:330});pop(b,t,24.5,{y:480,r:-2});pop(g,t,24.0,{y:900,r:-3,s:drift(t,24)});pop(q,t,25.44,{y:1360,r:2});qm.forEach((e,i)=>pop(e,t,24.6+i*.18,{x:[110,970,120,960][i],y:[740,800,1180,1120][i]+Math.sin(t*4+i)*18,r:[-18,16,12,-14][i]}))})}
// 8: it is all there
{const S=DK(27.2,'circle','sea');
 const a=big(S,'Tenang,',130),b=slab(S,'semuanya ada',100,GR2,'#fff'),p=[pic(S,'g6',560),pic(S,'g1',560),pic(S,'g14',560)];
 LIVE.push(t=>{pop(a,t,27.28,{y:330});pop(b,t,27.82,{y:490,r:-2});[0,2,1].forEach((i,k)=>{const u=p01(t,27.35+k*.12,.45,bk);P(p[i],{x:540+(i-1)*270*u,y:1010+(i==1?-40:40),r:(i-1)*9*u,s:u,o:t>27.35+k*.12?1:0})})})}
burst(SC.at(-1).e,27.84,540,490,380,YEL);
// 9: link in bio, pick YouTube
{const S=DK(29.0,'shrink','day');
 const a=big(S,'Cara lengkapnya',96),c=pic(S,'cover',980,'border-radius:30px'),yt=icon(S,'youtube-icon',200),l=slab(S,'Klik link di bio',92),y=chip(S,'pilih YouTube',74),pt=pointer(S);
 LIVE.push(t=>{pop(a,t,29.08,{y:300});pop(c,t,29.3,{y:690,r:K(t,29.3,-3,29.9,0,out),s:drift(t,29.3)});pop(l,t,30.36,{y:1090,r:-2});pop(yt,t,31.0,{x:250,y:1280,r:-6});pop(y,t,31.5,{x:680,y:1280,s:t>32.1&&t<32.3?.94:1});point(pt,t,K(t,31.3,1000,31.95,760,io),K(t,31.3,1560,31.95,1300,io),[32.12],t>31.3?1:0)})}
burst(SC.at(-1).e,32.14,680,1280,120,RED);
// captions: words arrive on the voice, grey first, then solid
const CP=[];function cap(a0,b,y,br=[]){const A=WD.filter(a=>a[1]>=a0-.01&&a[1]<b-.01),e=document.createElement('div');e.className='cap';e.style.top=y+'px';e.innerHTML=A.map((a,i)=>`<span>${a[0]}${i<A.length-1?' ':''}</span>${br.includes(i+1)?'<br>':''}`).join('');st.appendChild(e);CP.push({e,a:A[0][1]-.06,b:b-.07,A,s:[...e.querySelectorAll('span')]})}
const BRK=[0,1.3,3.86,5.8,7.2,9.26,11.34,12.5,13.7,15.5,17.05,18.42,20.0,22.1,23.5,25.4,27.2,29.0,30.3,31.4,33.3];
const CY=t=>1440;
for(let i=0;i<BRK.length-1;i++){const n=WD.filter(a=>a[1]>=BRK[i]-.01&&a[1]<BRK[i+1]-.01).length;if(n)cap(BRK[i],BRK[i+1],CY(),n>3?[Math.ceil(n/2)]:[])}
const wm=el(st,'','@researchq.id');wm.id='wm';

const D=.55; // length of a move between scenes
// camera punches on the words that matter; each one holds until its scene ends
const PUNCH=[1.72,2.52,3.14,4.52,4.88,6.55,7.22,8.06,9.78,10.58,11.84,12.56,13.0,13.82,14.6,16.44,17.44,18.74,19.6,20.8,22.4,24.5,25.96,26.6,27.82,30.0,30.7,31.5,32.12];
window.render=t=>{
 let n=0;while(n+1<SC.length&&t>=SC[n+1].at)n++;const cur=SC[n],p=n?cl((t-cur.at)/D):1;
 SC.forEach((s,i)=>{const on=i==n||(i==n-1&&p<1);s.e.style.display=on?'block':'none';if(on)Object.assign(s.e.style,{transform:'none',clipPath:'none',filter:'none',borderRadius:'0',opacity:1,zIndex:i==n?2:1,boxShadow:'none'})});
 if(p<1){const a=SC[n-1].e,b=cur.e,q=io(p),m=cur.move;
  if(m=='shrink'){a.style.zIndex=3;a.style.transform=`translateY(${-inn(cl((p-.45)/.55))*1500}px) scale(${L(1,.42,out(cl(p/.7)))})`;a.style.borderRadius=70*cl(p*4)+'px';a.style.boxShadow='0 60px 140px rgba(5,15,60,.45)';b.style.transform=`scale(${L(1.14,1,q)})`}
  else if(m=='grow'){b.style.transform=`scale(${L(.16,1,q)})`;b.style.borderRadius=L(300,0,q)+'px';b.style.opacity=cl(p*5);b.style.boxShadow='0 60px 140px rgba(5,15,60,.4)';a.style.filter=`blur(${q*16}px)`}
  else if(m=='circle'){b.style.clipPath=`circle(${q*1500}px at 540px 900px)`;a.style.transform=`scale(${1+q*.08})`;b.style.transform=`scale(${L(1.1,1,q)})`}
  else if(m=='zoom'){a.style.zIndex=3;a.style.transform=`scale(${1+inn(p)*1.6})`;a.style.opacity=1-cl((p-.35)/.5);a.style.filter=`blur(${p*22}px)`;b.style.transform=`scale(${L(.82,1,out(p))})`}
  else{a.style.transform=`perspective(2600px) translateX(${-q*540}px) translateZ(0) rotateY(${-q*88}deg) translateX(${-q*540}px)`;b.style.transform=`perspective(2600px) translateX(${(1-q)*540}px) rotateY(${(1-q)*88}deg) translateX(${(1-q)*540}px)`}}
 SC.forEach((s,i)=>{const end=SC[i+1]?.at??TOTAL;let z=1;for(const a of PUNCH)if(a>=s.at+D&&a<end)z+=.028*p01(t,a,.2);s.e.style.scale=z;s.e.style.transformOrigin='50% 42%'});
 LIVE.forEach(f=>f(t));
 const sn=p<.5&&n?SC[n-1]:cur;
 for(const c of CP)if(vis(c.e,t>=c.a&&t<c.b)){const dk=sn.dark;c.s.forEach((s,i)=>{const at=c.A[i][1],u=p01(t,at-.05,.2),f=cl((t-at-.08)/.2);s.style.opacity=u;s.style.transform=`translateY(${(1-u)*14}px)`;s.style.color=f>=1?(dk?'#fff':INK):(dk?'#C4D4F5':'#9AA1B8')});c.e.style.textShadow=dk?'0 2px 18px rgba(5,10,40,.55)':'none'}
 wm.style.color=sn.dark?'#fff':INK;wm.style.opacity=.75};
window.FAST=[...SC.slice(1).map(s=>[s.at,s.at+D]),...PUNCH.map(a=>[a,a+.2])];
