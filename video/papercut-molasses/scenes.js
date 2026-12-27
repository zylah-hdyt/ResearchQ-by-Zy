// Paper cut storyboard frames. render(t) shows the scene that contains t; all art is drawn here (seeded, deterministic).
const C={cream:'#F2EFE9',paper:'#FBFAF7',ink:'#1B1A18',grey:'#8C877E',acc:'#EE6A1F',brown:'#5A2F17',brown2:'#7A4322',brown3:'#3E1F0F',sand:'#DDD6C9'};
let seed=1;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
function torn(pts,j=7,step=26){const o=[];pts.forEach(([x,y],i)=>{const [u,v]=pts[(i+1)%pts.length],n=Math.max(1,Math.round(Math.hypot(u-x,v-y)/step));for(let k=0;k<n;k++){const p=k/n;o.push([x+(u-x)*p+(rnd()-.5)*j,y+(v-y)*p+(rnd()-.5)*j])}});return 'M'+o.map(p=>p.map(a=>a.toFixed(1)).join(' ')).join('L')+'Z'}
const sh=(d,fill,extra='')=>`<path d="${d}" fill="${fill}" filter="url(#s)" ${extra}/>`;
const rect=(x,y,w,h,f,j=7)=>sh(torn([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],j),f);
const poly=(p,f,j=6)=>sh(torn(p,j),f);
const svg=b=>`<svg data-bebas width="1080" height="1920" style="position:absolute;left:0;top:0">${b}</svg>`;
const bg=c=>rect(-40,-40,1160,2000,c,0);
function house(x,y,w,h,f,roof,r=0){let s=rect(x,y,w,h,f)+poly([[x-22,y+8],[x+w/2,y-w*.48],[x+w+22,y+8]],roof);
 for(let i=0;i<2;i++)for(let k=0;k<2;k++)s+=rect(x+w*.16+i*w*.45,y+34+k*92,w*.23,54,C.ink,3);return `<g transform="rotate(${r} ${x+w/2} ${y+h})">${s}</g>`}
function tank(cx,top,w,h,fill){const x=cx-w/2;let s=rect(x,top,w,h,fill||C.grey,5)+poly([[x-10,top+6],[cx,top-90],[x+w+10,top+6]],'#6F6A62');
 for(let i=1;i<5;i++){s+=rect(x-6,top+h*i/5,w+12,16,'#5E5A53',3);for(let k=0;k<12;k++)s+=`<circle cx="${x+18+k*(w-36)/11}" cy="${top+h*i/5+8}" r="5" fill="${C.cream}"/>`}return s}
function wave(y,amp,f,ph){const p=[[-40,1960]];for(let x=-40;x<=1120;x+=58)p.push([x,y+Math.sin(x/150+ph)*amp+(x-540)*.16]);p.push([1120,1960]);return poly(p,f,9)}
// text sits inside its own torn paper strip
function strip(top,html,{size=96,bg:f=C.paper,color=C.ink,pad='18px 44px 24px',font="800 1em PJ",ls='-.03em'}={}){
 const e=[];const n=14;for(let i=0;i<=n;i++)e.push(`${(i/n*100).toFixed(1)}% ${(rnd()*7).toFixed(1)}px`);for(let i=n;i>=0;i--)e.push(`${(i/n*100).toFixed(1)}% calc(100% - ${(rnd()*7).toFixed(1)}px)`);
 return `<div style="position:absolute;left:80px;width:840px;top:${top}px;display:flex;justify-content:center"><div style="filter:drop-shadow(0 16px 18px rgba(0,0,0,.3))"><div style="clip-path:polygon(${e});background:${f};color:${color};padding:${pad};font:800 ${size}px/1.18 PJ;letter-spacing:${ls};text-align:center;white-space:nowrap">${html}</div></div></div>`}
const mono=(t,o={})=>strip(o.top,t,{size:40,bg:o.bg||C.ink,color:o.color||C.cream,pad:'14px 30px',ls:'.08em'}).replace('800 40px/1.18 PJ','500 40px/1.3 JB');
const circle=(cx,cy,rx,ry)=>`<path d="M${cx-rx} ${cy+6}C${cx-rx} ${cy-ry*1.2} ${cx+rx} ${cy-ry*1.2} ${cx+rx} ${cy}C${cx+rx} ${cy+ry*1.2} ${cx-rx*.9} ${cy+ry*1.15} ${cx-rx*.92} ${cy-ry*.35}" fill="none" stroke="${C.acc}" stroke-width="12" stroke-linecap="round"/>`;
const S=[
[0,2.2,()=>{let s=bg(C.ink)+rect(60,250,880,1120,C.sand,14);
 s+=poly([[60,1000],[330,940],[520,1080],[760,1050],[940,1180],[940,1370],[60,1370]],'#B9B3A8',12);
 for(let i=0;i<9;i++)s+=`<path d="M${90+i*105} 330L${40+i*112} 960" stroke="${C.paper}" stroke-width="13"/>`;
 for(let i=0;i<6;i++)s+=`<path d="M70 ${380+i*110}L930 ${340+i*118}" stroke="${C.paper}" stroke-width="13"/>`;
 s+=poly([[560,760],[520,690],[540,650],[580,640],[620,665],[625,700]],C.acc,3)+`<circle cx="574" cy="686" r="18" fill="${C.paper}"/>`;
 return svg(s)+strip(340,'BOSTON',{size:176,pad:'6px 40px 18px'})+strip(1140,'1919',{size:200,bg:C.acc,color:C.paper,pad:'0 50px 10px'})+mono('NORTH END',{top:830})}],
[2.2,6.5,()=>{let s=bg(C.cream)+tank(500,600,400,720)+house(60,1090,190,330,'#C9C1B2',C.ink)+house(760,1140,170,300,'#B9B3A8',C.ink)+rect(-40,1400,1160,600,C.ink,12);
 s+=`<path d="M770 600V1310M735 600H805M735 1310H805" stroke="${C.acc}" stroke-width="10" fill="none"/>`;
 return svg(s)+strip(260,'50 FEET',{size:170,pad:'4px 40px 14px'})+strip(490,'TALL',{size:80,bg:C.acc,color:C.paper,pad:'2px 40px 10px'})}],
[6.5,10.8,()=>{let s=bg(C.acc)+tank(500,700,620,680,C.paper);
 s+=poly([[230,880],[330,852],[420,890],[520,858],[640,892],[770,862],[770,1340],[230,1340]],C.brown,8)+poly([[240,1040],[380,1005],[560,1055],[760,1010],[760,1340],[240,1340]],C.brown3,8);
 s+=rect(-40,1390,1160,600,C.ink,12);
 return svg(s+circle(500,372,300,128))+strip(270,'2.3',{size:190,pad:'0 70px 8px'})+strip(520,'MILLION GALLONS',{size:66,bg:C.ink,color:C.cream})}],
[10.8,14.2,()=>{let s=bg(C.ink)+tank(500,760,520,600);
 s+=poly([[480,770],[545,930],[490,990],[575,1140],[515,1200],[560,1360],[470,1210],[505,1150],[430,1010],[495,950]],C.brown3,5);
 for(const [a,b,c] of [[330,900,70],[730,850,56],[780,1110,82],[240,1180,60],[690,1290,44],[320,740,38]])s+=poly([[a-c,b],[a-c*.3,b-c*.8],[a+c*.5,b-c*.5],[a+c,b+c*.2],[a,b+c*.7]],C.brown2,14);
 s+=poly([[280,1330],[720,1330],[900,1500],[90,1500]],C.brown,16);
 return svg(s)+strip(250,'JAN 15',{size:120,pad:'6px 46px 14px'})+strip(450,'IT BURSTS',{size:142,bg:C.acc,color:C.paper})}],
[14.2,19.2,()=>{let s=bg(C.cream)+house(90,860,210,420,'#C9C1B2',C.ink,-9)+house(420,940,180,400,'#B9B3A8',C.grey,8)+house(760,1010,200,400,'#C9C1B2',C.ink,15);
 s+=wave(1010,70,C.brown2,0)+wave(1150,62,C.brown,1.7)+wave(1330,50,C.brown3,3.1);
 return svg(s+`<path d="M250 668Q500 694 750 668" stroke="${C.acc}" stroke-width="12" fill="none" stroke-linecap="round"/>`)+strip(280,'35 MPH',{size:196,pad:'0 40px 10px'})+mono('AN ESTIMATE',{top:570})}],
[19.2,23.1,()=>{let s=bg(C.brown3)+wave(1420,30,C.brown,2);
 return svg(s)+strip(290,'21',{size:330,pad:'0 110px'})+strip(700,'DEAD',{size:84,bg:C.ink,color:C.cream})+strip(920,'150',{size:240,pad:'0 70px'})+strip(1230,'HURT',{size:84,bg:C.acc,color:C.paper})+mono('ABOUT',{top:845})}],
[23.1,25.3,()=>{let s=bg(C.grey)+rect(100,300,800,1100,C.paper,16)+rect(150,370,700,14,C.ink,2)+rect(150,400,700,5,C.ink,2);
 for(let i=0;i<13;i++){const y=870+i*36;s+=rect(150,y,330-(i%3)*24,12,'#BDB7AB',2)+rect(520,y,330-(i%4)*20,12,'#BDB7AB',2)}
 return svg(s)+mono('THE COMPANY SAYS',{top:450})+strip(560,'"SABOTAGE!"',{size:112,bg:C.sand,pad:'16px 30px 24px'})+svg(`<path d="M160 660L850 600" stroke="${C.acc}" stroke-width="24" stroke-linecap="round"/>`)}],
[25.3,28.7,()=>{let s=bg(C.ink)+poly([[110,640],[420,640],[470,700],[890,700],[890,1420],[110,1420]],'#B9A27C',9)+rect(150,760,700,620,C.paper,8);
 for(let i=0;i<5;i++)s+=rect(210,800+i*44,580-(i%2)*90,12,'#BDB7AB',2);
 s+=`<g transform="rotate(-32 640 1230) translate(70 40)">${rect(520,1160,250,130,C.brown2,4)+rect(540,1160,22,130,C.ink,2)+rect(728,1160,22,130,C.ink,2)+rect(625,1285,40,200,C.brown,3)}</g>`;
 return svg(s)+strip(250,'1925',{size:190,pad:'0 50px 10px'})+strip(1040,'AT FAULT',{size:136,bg:C.acc,color:C.paper})+strip(520,'THE COMPANY',{size:72,bg:C.cream})+svg(circle(500,1130,390,118))}],
[28.7,31,()=>{let s=bg(C.cream)+tank(500,1030,260,330)+wave(1400,40,C.brown,1)+wave(1480,34,C.brown3,3);
 return svg(s)+strip(300,'MORE HISTORY?',{size:88})+strip(560,'Follow',{size:150,bg:C.acc,color:C.paper,pad:'14px 110px 30px'})+svg(`<path d="M640 720L640 872L680 836L708 900L746 884L718 822L772 818Z" fill="${C.ink}" stroke="${C.paper}" stroke-width="9" stroke-linejoin="round"/>`)}]];
window.render=t=>{let i=S.findIndex(s=>t<s[1]);if(i<0)i=S.length-1;if(window.cur===i)return;window.cur=i;seed=1000+i*77;
 const light=[1,2,4,6,8].includes(i);
 document.getElementById('st').innerHTML=S[i][2]()+`<div style="position:absolute;left:100px;top:1412px;font:800 36px PJ;color:${i==4||i==8||i==5?C.cream:i==6?C.ink:C.grey}">ResearchQ<span style="color:${C.acc}">.</span></div>`;};
window.render(0);
