// One continuous stage: objects keep living across ideas, so a transition is an object changing into the next one.
// render(t) is a pure function of the voice-over time. Positions are object centres in a 1080x1920 frame.
const st=document.getElementById('st'),cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),L=(a,b,p)=>a+(b-a)*p;
const lin=x=>x,out=x=>1-Math.pow(1-x,4),out5=x=>1-Math.pow(1-x,5),inn=x=>x*x*x,io=x=>x<.5?8*x*x*x*x:1-Math.pow(-2*x+2,4)/2,bk=x=>1+2.4*Math.pow(x-1,3)+1.4*Math.pow(x-1,2),spr=x=>x>=1?1:1-Math.exp(-6.5*x)*Math.cos(10*x);
// K(t, t0,v0, t1,v1,ease, t2,v2,ease ...): value moves from the previous key to each key
function K(t,t0,v0,...r){let v=v0,a=t0;for(let i=0;i<r.length;i+=3){const b=r[i],e=r[i+2]||io;if(t>=b)v=r[i+1];else{if(t>a)v=L(v,r[i+1],e((t-a)/(b-a)));return v}a=b}return v}
const p01=(t,a,d,e=out)=>e(cl((t-a)/d));
function el(par,css='',html='',cls=''){const e=document.createElement('div');e.className='o '+cls;e.style.cssText=css;e.innerHTML=html;par.appendChild(e);return e}
const layer=(css='',cls='')=>{const e=document.createElement('div');e.className='w '+cls;e.style.cssText=css;st.appendChild(e);return e};
function P(e,o){const op=o.o??1;if(op<=.002||(o.s!==undefined&&Math.abs(o.s)<.002)){e.style.visibility='hidden';return}e.style.visibility='visible';e.style.opacity=op;const[ax,ay]=o.a||[50,50];
 e.style.transform=`translate(${o.x??540}px,${o.y??960}px) translate(${-ax}%,${-ay}%) rotate(${o.r||0}deg) scale(${(o.s??1)*(o.sx??1)},${(o.s??1)*(o.sy??1)})`;e.style.transformOrigin=`${ax}% ${ay}%`}
const box=(e,w,h,r)=>{e.style.width=w+'px';e.style.height=h+'px';if(r!==undefined)e.style.borderRadius=r+'px'};
const vis=(e,on)=>{e.style.display=on?'block':'none'};
// letters for the squashed-in headline of the reference: flat and stretched, then upright, left to right
const letters=s=>[...s].map(c=>c==' '?'<i style="width:.24em"></i>':`<i>${c}</i>`).join('');
function warp(e,t,at,outAt=1e9){[...e.querySelectorAll('i')].forEach((c,i)=>{const p=p01(t,at+i*.028,.42,out5),q=p01(t,outAt+i*.012,.2,inn);c.style.transform=`scale(${L(2.1,1,p)},${L(.04,1,p)*(1-q)}) skewX(${(1-p)*-38}deg)`;c.style.opacity=(t>=at+i*.028?1:0)*(1-q)})}
const write=(e,t,a,d)=>{e.style.clipPath=`inset(-30% ${(1-p01(t,a,d,io))*112-12}% -30% -12%)`;e.style.visibility=t<a?'hidden':'visible'};
// physical sprites --------------------------------------------------------
const IM={},load=(n,k)=>{for(let i=0;i<k;i++){const m=new Image();m.src=`spr/${n}${i}.webp`;IM[n+i]=m}};load('turn',46);load('zip',13);load('sway',25);load('coin',45);
window.ready=()=>Promise.all([document.fonts.ready,document.fonts.load('600 40px IN'),document.fonts.load('40px SC'),...Object.values(IM).map(m=>m.decode()),...[...document.images].map(m=>m.decode())]);
const prop=par=>{const e=el(par,'filter:drop-shadow(0 34px 34px rgba(60,26,8,.26))'),c=document.createElement('canvas');c.width=720;c.height=900;e.appendChild(c);e._c=c.getContext('2d');return e};
const show=(e,n)=>{if(e._n===n)return;e._n=n;e._c.clearRect(0,0,720,900);e._c.drawImage(IM[n],0,0)};
const sway=(e,t,a=8,s=1.7)=>show(e,'sway'+Math.round(12+Math.sin(t*s)*a/2));
// mascot: always cut by the frame edge or by an object in front of it, breathes from the waist, lips follow the voice
const MS=[];function mascot(par,pose,h){const M=MASCOT_DATA[pose],w=h*M.w/M.h,k=h/M.h,m=M.mouth;
 const e=el(par,`width:${w}px;height:${h}px;filter:drop-shadow(26px 22px 20px rgba(20,18,30,.20))`,`<img src="../../assets/mascot/poses/b_${pose}.png" style="width:100%;height:100%"><img src="../../assets/mascot/mouths/mo_${pose}.png" style="position:absolute;left:${m.x*k}px;top:${m.y*k}px;width:${m.w*k}px;height:${m.h*k}px;transform-origin:50% 12%">`);e._h=h;e._m=e.children[1];MS.push(e);return e}
function M(e,t,x,y,inn_,outn){ // y = where the body meets the edge that hides it
 const h=e._h,p=p01(t,inn_,.5,out5),q=outn?p01(t,outn,.28,inn):0,on=t>=inn_-.001&&q<1;vis(e,on);if(!on)return;
 const f=t*30,i=Math.floor(f),mo=L(MOUTH[i]||0,MOUTH[i+1]||0,f-i);e._m.style.transform=`scaleY(${L(.12,1,mo)})`;
 const b=Math.sin(t*2.6);P(e,{x,y:y+(1-p)*(h+60)+q*(h+60),a:[50,100],r:Math.sin(t*1.35)*.7+(1-p)*5,sy:1+.005*b+.012*mo,sx:1-.003*b})}
// captions: words appear on their spoken time, the next word is already there in grey, position set per idea ------
const CP=[];function cap(from,to,x,y,{style='pill',br=[],color='',par=st,z=40}={}){const W=WD.filter(a=>a[1]>=from-.01&&a[1]<to-.01);let h='<div class="l">';W.forEach((a,i)=>{h+=`<span data-t="${a[1]}">${a[0]}</span>`;if(br.includes(i+1)&&i<W.length-1)h+='</div><div class="l">'});
 const e=document.createElement('div');e.className='cap '+style;e.style.cssText=`left:${x}px;top:${y}px;z-index:${z};${color?`color:${color}`:''}`;e.innerHTML=h+'</div>';st.appendChild(e);CP.push({e,a:W[0][1]-.12,b:to-.02,s:[...e.querySelectorAll('span')]})}
function caps(t){for(const c of CP){const on=t>=c.a&&t<c.b;vis(c.e,on);if(!on)continue;for(const s of c.s){const k=t-s.dataset.t;s.style.display=k>-.16?'inline':'none';s.style.opacity=k>=-.02?1:.42}for(const l of c.e.children)l.style.visibility=[...l.children].some(s=>s.style.display!='none')?'visible':'hidden'}}
// the big red pointer
let pid=0;const pointer=par=>{pid++;const e=el(par,'width:120px;height:120px;z-index:30','<b style="position:absolute;left:-36px;top:-36px;width:92px;height:92px;border-radius:50%;border:6px solid #E4472F"></b><svg width="120" height="120" viewBox="0 0 24 24" style="position:absolute;filter:drop-shadow(0 8px 8px rgba(0,0,0,.32))"><defs><linearGradient id="cg'+pid+'" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#FF6A4D"/><stop offset="1" stop-color="#C3200F"/></linearGradient></defs><path d="M2 2L21 9.6L12.4 12.4L9 21Z" fill="url(#cg'+pid+')" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/></svg>');return e};
function point(e,t,x,y,clicks,o=1){let s=1,r=0,q=0;for(const c of clicks){const d=t-c;if(Math.abs(d)<.1)s=.8+.2*Math.abs(d)/.1;if(d>=0&&d<.4){r=1-d/.4;q=.4+d*2.6}}P(e,{x,y,a:[8,8],s,o});e.children[0].style.opacity=r;e.children[0].style.transform=`scale(${q})`}
