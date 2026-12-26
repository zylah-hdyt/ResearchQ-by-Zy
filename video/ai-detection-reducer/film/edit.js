// Footage-led edit. A scene is a window holding real material; "looks" say what the camera
// and the marker do at a given second of the voice-over. render(t) is deterministic.
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),io=x=>{x=cl(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2},out=x=>1-Math.pow(1-cl(x),4);
const norm=s=>s.toLowerCase().replace(/[^a-z0-9]/g,'');
const w=(q,a=0)=>{for(const x of WD)if(x[1]>=a-.02&&norm(x[0]).startsWith(norm(q)))return x[1];throw new Error('word '+q+' '+a)};
const TOTAL=646.5,SFX=[],SC=[],SCENES=[];
const sc=(t,o)=>SCENES.push(Object.assign({t,looks:[],tags:[],tr:null},o));

// sizes of the cut recordings (footage.py crops)
const SIZE={menu:[1100,960],type:[1100,960],search:[1100,960],titles:[1100,960],bab:[1100,960],gen:[1100,960],list:[900,800],doc:[890,860],
 scan:[1040,820],r67:[1040,820],scan2:[1040,820],r56:[1040,820],cmd:[980,930],diff:[980,930]};
const frame=(n,i)=>`footage/f/${n}/${String(Math.max(1,Math.min(FRAMES[n],i))).padStart(4,'0')}.jpg`;

// ---- looks ---------------------------------------------------------------
// L(t, target, opts): target = null (whole window) | [x,y,w,h] in content pixels | element id | 'guide phrase'
const L=(t,target,o={})=>Object.assign({t,target},o);

// ---- surfaces ------------------------------------------------------------
// rec: {play:[clip, fromSec, rate]} or {still:[clip, frameNo]}
const rec=(t,o)=>sc(t,Object.assign({kind:'rec',dark:true},o));
const page=(t,n,o)=>sc(t,Object.assign({kind:'page',n:`g-${String(n+1).padStart(2,'0')}`},o));   // n = printed page number
const paper=(t,o)=>sc(t,Object.assign({kind:'paper'},o));
const custom=(t,o)=>sc(t,Object.assign({kind:'custom'},o));

function phrase(pg,q){const W=GW[pg],k=q.split(/\s+/).map(norm).filter(Boolean);
 for(let i=0;i+k.length<=W.length;i++){if(k.every((s,j)=>norm(W[i+j][0]).startsWith(s))){const m=W.slice(i,i+k.length);
  const x0=Math.min(...m.map(a=>a[1])),y0=Math.min(...m.map(a=>a[2])),x1=Math.max(...m.map(a=>a[3])),y1=Math.max(...m.map(a=>a[4]));return [x0-6,y0-4,x1-x0+12,y1-y0+8]}}
 throw new Error('phrase not on '+pg+': '+q)}

function content(s){
 if(s.kind=='rec'){const n=(s.play||s.still)[0];return {w:SIZE[n][0],h:SIZE[n][1],html:`<img class="ft">`,title:s.title||'claude.ai'}}
 if(s.kind=='page')return {w:992,h:1403,html:`<img src="assets/${s.n}.png">`,title:'panduan-ai-detection-reducer.pdf'};
 if(s.kind=='paper'){const cm=(s.comments||[]).length;const pw=s.pw||(cm?1080:1280),W=pw+(cm?420:0),H=s.ph||860;
  const body=s.lines.map((l,i)=>{const [at,html,cls='',id='']=l;return `<div class="ln ${cls}" data-at="${at}" ${id?`id="${id}"`:''}>${cls.includes('li')?'<b>•</b>':cls.includes('box')?'<b></b>':''}${html}</div>`}).join('');
  return {w:W,h:H,title:s.title||'catatan.docx',html:`<div style="position:relative;width:100%;height:100%;background:#E9EAEE"><div class="paper" style="width:${pw}px">${s.head?`<h>${s.head}</h>`:''}${body}</div>${
   (s.comments||[]).map(([at,top,small,txt])=>`<div class="cmt" data-at="${at}" style="left:${pw+40}px;top:${top}px"><small>${small}</small>${txt}</div>`).join('')}</div>`}}
 return {w:s.w,h:s.h,html:s.html,title:s.title||''}}

// window centred in the frame; zoom 1 = whole window visible
function build(s){const c=content(s);const bar=Math.round(c.h*.052),fit=Math.min(1720/c.w,(s.maxH||960)/(c.h+bar));
 s.c=c;s.bar=bar;s.fit=fit;const el=document.createElement('div');el.className='sc';
 el.innerHTML=`<div class="cam"><div class="win" style="width:${c.w}px;--r:${18/fit}px"><div class="bar" style="height:${bar}px;gap:${bar*.2}px;padding:0 ${bar*.4}px;background:${s.dark?'#2b2b2a':'#F6F6F8'};color:${s.dark?'#aaa':'#6d6d75'};font:500 ${bar*.38}px IN"><i style="width:${bar*.26}px;height:${bar*.26}px"></i><i style="width:${bar*.26}px;height:${bar*.26}px"></i><i style="width:${bar*.26}px;height:${bar*.26}px"></i><span style="margin-left:${bar*.3}px">${c.title}</span></div><div class="body" style="width:${c.w}px;height:${c.h}px;background:${s.dark?'#1f1f1e':'#fff'}">${c.html}<div class="${s.dark?'sp':'mk'}"></div></div></div></div><div class="tag"></div>`;
 el.style.display='none';document.getElementById('stage').appendChild(el);s.el=el;s.cam=el.querySelector('.cam');s.body=el.querySelector('.body');s.hi=el.querySelector('.sp,.mk');s.tag=el.querySelector('.tag')}

function rect(s,target){
 if(!target)return null;
 if(Array.isArray(target))return target;
 if(s.kind=='page')return phrase(s.n,target);
 const e=s.body.querySelector('#'+target);if(!e)throw new Error('no element '+target);
 const a=e.getBoundingClientRect(),o=s.body.getBoundingClientRect();return [a.left-o.left-12,a.top-o.top-6,a.width+24,a.height+12]}

// camera for a look: [centre x, centre y (window coords), zoom]
function view(s,k){const r=k&&k.r,W=s.c.w,H=s.c.h+s.bar,f=s.fit;
 if(!r)return [W/2,H/2,(k&&k.z)||1];
 let z=k.z||cl(Math.min((s.kind=='page'?1700:1560)/(r[2]*f),(s.kind=='page'?760:620)/(r[3]*f)),1,s.zmax||(s.kind=='page'?3:s.kind=='paper'?1.6:2.4));
 let cx=r[0]+r[2]/2,cy=r[1]+r[3]/2+s.bar;
 const vw=1920/(f*z),vh=1080/(f*z),m=40/(f*z);
 cx=W+2*m<=vw?W/2:cl(cx,vw/2-m,W-vw/2+m);cy=H+2*m<=vh?H/2:cl(cy,vh/2-m,H-vh/2+m);
 return [cx,cy,z]}

const BG={light:['#F6E3D2','#CBD8F4','#E4E2E6'],warm:['#FBD9C4','#F6EBD0','#EDE5DC'],blue:['#B9C9FF','#D6E7FF','#DDE3F2'],
 green:['#BFE3D2','#E4EFD2','#DFE9E2'],dark:['#3A4A7A','#1D5A50','#191C27'],plum:['#5A3A6A','#22406B','#1C1826'],ember:['#7A3A2A','#3A3356','#211a1d']};
function paint(t,k){const [a,b,c]=BG[k];document.getElementById('bg').style.background=`radial-gradient(1100px 800px at ${22+10*Math.sin(t*.23)}% ${20+12*Math.cos(t*.19)}%,${a},transparent 70%),radial-gradient(1200px 900px at ${80+9*Math.cos(t*.21)}% ${82+10*Math.sin(t*.25)}%,${b},transparent 70%),${c}`}

async function draw(s,t){
 const t0=s.t;
 // material
 if(s.kind=='rec'){const im=s.body.querySelector('img.ft');let src;
  if(s.still)src=frame(s.still[0],s.still[1]);else{const [n,from,rate=1]=s.play;src=frame(n,Math.floor((from+Math.max(0,t-t0)*rate)*30)+1)}
  if(im._s!==src){im._s=src;im.src=src;await im.decode()}}
 if(s.kind=='paper'){
  for(const e of s.body.querySelectorAll('.ln,.cmt')){const q=out((t-e.dataset.at)/.45);e.style.opacity=q;e.style.transform=e.classList.contains('cmt')?`translateX(${(1-q)*50}px)`:`translateY(${(1-q)*16}px)`}
  for(const e of s.body.querySelectorAll('.st'))e.style.backgroundSize=`${io((t-e.dataset.at)/.6)*100}% 3px`;
  for(const e of s.body.querySelectorAll('.new'))e.style.opacity=out((t-e.dataset.at)/.5);
  for(const e of s.body.querySelectorAll('.box b'))e.textContent=t>=+e.parentNode.dataset.tick?'✓':''}
 if(s.tick)s.tick(t,s.body);
 // camera and marker
 const K=s.looks;let i=-1;while(i+1<K.length&&t>=K[i+1].t)i++;
 const k=K[i]||null,p=K[i-1]||null;
 let v=view(s,k);
 if(k&&!k.cut){const a=view(s,p),q=io((t-k.t)/(k.d||.9));v=a.map((x,j)=>x+(v[j]-x)*q)}
 // an editor never holds one framing for long: punch in and back every few seconds
 const from=k?k.t:t0,len=(K[i+1]?K[i+1].t:s.t1)-from,n=Math.max(1,Math.ceil(len/4.2)),step=len/n,sub=Math.floor(Math.max(0,t-from)/step);
 const since=Math.max(0,t-from)-sub*step,drift=1+Math.min(.06,since*.012),room=k&&k.r?1800/(k.r[2]*s.fit*v[2]*drift):2,punch=sub%2?(room>=1.12?Math.min(1.16,room):.84):1;
 const z=v[2]*drift*punch,f=s.fit;
 const enter=out((t-t0)/.5);
 let dx=0,dy=0,es=1;const tr=s.tr;
 if(tr=='left')dx=(1-enter)*1920;else if(tr=='up')dy=(1-enter)*1080;else if(tr=='zoom')es=1.35-.35*enter;else if(tr=='down')dy=-(1-enter)*1080;
 s.cam.style.transform=`translate(${960+dx}px,${540+dy}px) scale(${f*z*es}) translate(${-v[0]}px,${-v[1]}px)`;
 s.cam.style.opacity=tr=='zoom'?enter:1;
 const h=s.hi;
 if(k&&k.r&&!k.plain){const g=p&&p.r&&!p.plain&&!k.cut?p.r:k.r,q=io((t-k.t)/.4);
  const r=k.r.map((x,j)=>g[j]+(x-g[j])*q);
  h.style.left=r[0]+'px';h.style.top=r[1]+'px';h.style.width=r[2]+'px';h.style.height=r[3]+'px';
  h.style.opacity=(p&&p.r&&!p.plain)?1:out((t-k.t)/.35)}else h.style.opacity=0;
 // label
 const G=s.tags;let j=-1;while(j+1<G.length&&t>=G[j+1][0])j++;const e=s.tag;
 if(j>=0&&G[j][1]){const q=out((t-G[j][0])/.4);e.textContent=G[j][1];e.style.opacity=q;e.style.transform=`translateY(${(1-q)*30}px)`}else e.style.opacity=0}

let ready=false,order;
function prepare(){order=[...SCENES].sort((a,b)=>a.t-b.t);
 const trs=['left','zoom','up',null];order.forEach((s,i)=>{s.t1=i+1<order.length?order[i+1].t:TOTAL;if(s.tr===null&&i)s.tr=s.cut?'':trs[i%4];build(s)});
 for(const s of order){s.el.style.display='';s.cam.style.transform='none';
  for(const e of s.body.querySelectorAll('.ln,.cmt'))e.style.transform='none';
  for(const k of s.looks){k.r=rect(s,k.target);if(k.pad&&k.r)k.r=[k.r[0]-k.pad,k.r[1]-k.pad,k.r[2]+2*k.pad,k.r[3]+2*k.pad]}
  s.looks.sort((a,b)=>a.t-b.t);s.tags.sort((a,b)=>a[0]-b[0]);s.el.style.display='none';
  SC.push({t0:s.t,t1:s.t1,bg:s.bg||(s.dark?'dark':'light'),tr:s.tr||null,kind:s.kind})}
 ready=true}

async function render(t){
 if(!ready){await document.fonts.ready;prepare()}
 let i=order.findIndex(s=>t>=s.t&&t<s.t1);if(i<0)i=order.length-1;
 const s=order[i],pv=order[i-1],moving=s.tr&&t-s.t<.5&&pv;
 paint(t,s.bg||(s.dark?'dark':'light'));
 for(const o of order)if(o!==s&&!(moving&&o===pv))o.el.style.display='none';
 if(moving){pv.el.style.display='';pv.el.style.zIndex=1;await draw(pv,s.t-.001);
  const q=out((t-s.t)/.5);pv.el.style.opacity=1-q;pv.el.style.transform=s.tr=='left'?`translateX(${-q*500}px)`:s.tr=='up'?`translateY(${-q*300}px)`:s.tr=='down'?`translateY(${q*300}px)`:`scale(${1-.08*q})`}
 s.el.style.display='';s.el.style.zIndex=2;s.el.style.opacity=1;s.el.style.transform='none';await draw(s,t)}
