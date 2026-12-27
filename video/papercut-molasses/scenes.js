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
const S=[
[0,2.2,()=>bg(C.desk)+print('map.jpg',530,377,40,520,1000,{rot:-3,f:'sepia(.35) contrast(1.1)'})+ring(652,905,150,110)+strip(250,'Boston',{size:200,pad:'0 50px 20px'})+strip(1215,'1919',{size:120,bg:C.acc})+tag(540,'THE NORTH END, AN OLD MAP',{bg:C.ink,color:C.paper})],
[2.2,6.5,()=>bg(C.kraft)+POST(70,640,940,{crop:[258,372,446,250],rot:2,tape:1})+ring(346,712,104,54,9)+strip(250,'50 feet',{size:200,pad:'0 50px 18px'})+tag(520,"THE TANK'S HEIGHT",{bg:C.ink,color:C.paper})+tag(1240,'WHERE THE TANK STOOD')],
[6.5,10.8,()=>bg(C.desk)+strip(240,'2.3',{size:300,pad:'0 80px 10px'})+strip(670,'million gallons',{size:92,bg:C.acc,color:C.ink})+POST(100,900,880,{crop:[18,264,448,40],rot:-2,over:mark(375,4,466,70)})+print('aerial.jpg',506,395,260,1030,440,{rot:3,tape:1})],
[10.8,14.2,()=>bg(C.desk)+POST(120,440,840,{crop:[0,0,960,900],rot:-3})+ring(660,590,190,52,9)+strip(230,'January 15',{size:120})+strip(1225,'It bursts',{size:104,bg:C.acc})],
[14.2,19.2,()=>bg('#000')+print('rail.jpg',2000,1611,0,0,1080,{crop:[60,0,906,1611],pad:0,f:'grayscale(1) contrast(1.18) brightness(.82)'})+strip(260,'35 mph',{size:210,pad:'0 46px 22px'})+tag(580,'AN ESTIMATE')],
[19.2,23.1,()=>bg(C.kraft)+tag(240,'FIRST REPORT',{bg:C.ink,color:C.paper})+POST(100,370,880,{crop:[470,186,478,70],rot:-2})+svg(`<path d="M130 450L950 420" stroke="${C.acc}" stroke-width="16" stroke-linecap="round"/>`)+strip(520,'21 dead',{size:176,pad:'0 50px 20px'})+strip(830,'150 hurt',{size:176,pad:'0 50px 20px'})+tag(1150,'FINAL COUNT, ABOUT 150 HURT')],
[23.1,25.3,()=>bg('#8D7A5E')+print('men.jpg',621,494,70,330,520,{rot:-6,tape:1})+print('aerial.jpg',506,395,520,680,480,{rot:5,tape:1})+print('ambulance.jpg',739,415,90,1010,620,{rot:-2,tape:1})+svg(`<path d="M330 345L760 690L400 1020Z" fill="none" stroke="#8a1f12" stroke-width="7"/>`+[[330,345],[760,690],[400,1020]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="17" fill="${C.acc}" stroke="#4a1500" stroke-width="4"/>`).join(''))+strip(232,'Sabotage?',{size:124,pad:'0 44px 18px'})+svg(`<path d="M230 345L850 265" stroke="${C.acc}" stroke-width="20" stroke-linecap="round"/>`)],
[25.3,28.7,()=>bg(C.kraft)+print('men.jpg',621,494,90,650,900,{rot:-2,tape:1})+strip(230,'1925',{size:230,pad:'0 46px 14px'})+strip(1270,'Owners at fault',{size:92,bg:C.acc})],
[28.7,31,()=>bg(C.desk)+print('ambulance.jpg',739,415,90,800,900,{rot:2,tape:1})+strip(270,'More history?',{size:104})+strip(520,'Follow',{size:130,bg:C.acc,pad:'6px 100px 24px'})+svg(`<path d="M640 650L640 810L682 772L712 850L752 834L722 758L778 754Z" fill="${C.ink}" stroke="${C.paper}" stroke-width="9" stroke-linejoin="round"/>`)]];
window.render=t=>{let i=S.findIndex(s=>t<s[1]);if(i<0)i=S.length-1;if(window.cur===i)return;window.cur=i;seed=1000+i*77;
 document.getElementById('st').innerHTML=S[i][2]()+`<div style="position:absolute;left:100px;top:1420px;font:800 34px PJ;color:${C.paper};background:${C.ink};padding:0 14px;line-height:1.4">ResearchQ<span style="color:${C.acc}">.</span></div>`;};
window.render(0);
