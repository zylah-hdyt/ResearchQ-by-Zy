// Deterministic film engine: every frame is a pure function of t (seconds of the voice-over).
// Scene = {t0,t1,bg,ink,html,tick,tr,cam,sfx,wm}. Declarative attributes inside html:
//   a="type at dur [amount]"  entrance (types below), x="type at dur" exit, f="amp speed phase" idle float
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),L=(a,b,p)=>a+(b-a)*p;
const o2=x=>1-Math.pow(1-cl(x),2),o3=x=>1-Math.pow(1-cl(x),3),o4=x=>1-Math.pow(1-cl(x),4),o5=x=>1-Math.pow(1-cl(x),5);
const io=x=>{x=cl(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2};
const spr=x=>{x=cl(x);return x>=1?1:1-Math.exp(-7*x)*Math.cos(9.5*x)};
const E=(t,a,d,e=o4)=>e((t-a)/d);
const rnd=n=>{const x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const norm=s=>s.toLowerCase().replace(/[^a-z0-9]/g,'');
// time of the first spoken word starting with `w`, at or after `a`
function w(q,a=0){const k=norm(q);for(const x of WD){if(x[1]>=a-.02&&norm(x[0]).startsWith(k))return x[1]}throw new Error('word not found: '+q+' after '+a)}
const SC=[];const S=(t0,t1,o)=>SC.push(Object.assign({t0,t1,bg:'black',cam:[1,1.045]},o));
const FT={};  // footage: name -> frame count (filled from frames.js)

// soft moving gradients: name -> [base, three drifting lights]
const GR={cream:['#F5EDE1','#F1CDB2','#FFFFFF','#E3DCC8'],sky:['#DBE9FA','#A6CCFB','#FFFFFF','#C6D4FB'],mint:['#E0F0E8','#A9DCC5','#FFFFFF','#D3E6F0'],stone:['#E9E8E4','#FFFFFF','#D3D2CC','#F3EDE6'],rose:['#F8E4DE','#F3B9A6','#FFFFFF','#F0D9E6'],
 clay:['#B9553A','#E8936B','#8E3520','#D97757'],night:['#0D1218','#1D4468','#1B3A36','#38274E'],graph:['#17171A','#33343C','#101013','#2A2D3A'],sea:['#0B4F4A','#17A67E','#1C7FC4','#0A3B4A'],blue:['#14336B','#2F7BF0','#3C46B8','#139FA8'],plum:['#33204F','#7B4DE0','#A9467F','#3563D6'],moss:['#23402F','#5E8F5A','#17302A','#A28B3E']};
const DARK=new Set(['clay','night','graph','sea','blue','plum','moss']);
function bgCSS(k,t){if(GR[k]){const[b,...c]=GR[k];return c.map((h,m)=>{const a=t*(.26+m*.08)+m*2.1+k.length,x=50+44*Math.cos(a*(m%2?-1:1)),y=50+42*Math.sin(a*1.27+m);return `radial-gradient(64% 76% at ${x.toFixed(2)}% ${y.toFixed(2)}%,${h} 0,${h}00 100%)`}).join(',')+','+b}const s=Math.sin,c=Math.cos,A=t*.5;const r=(w,h,x,y,col,st=62)=>`radial-gradient(${w}px ${h}px at ${x}% ${y}%,${col},transparent ${st}%)`;
 switch(k){
 case'black':return r(1000,760,28+18*s(A),34+16*c(A*1.3),'rgba(25,227,154,.34)')+','+r(1100,820,76+14*c(A*.8),70+12*s(A*1.1),'rgba(30,140,255,.30)')+','+r(800,600,55+24*s(A*.6),8,'rgba(217,119,87,.24)')+',#04070A';
 case'ink':return r(1100,700,50+16*s(A),100,'rgba(255,255,255,.08)')+',#070707';
 case'green':return r(900,700,24+20*s(A),26+12*c(A),'rgba(130,255,205,.34)')+','+r(1000,800,82+10*c(A*.9),86,'rgba(0,20,14,.55)')+',linear-gradient(135deg,#02261C,#065F46 50%,#0E9F6E)';
 case'white':return r(850,640,18+15*s(A),18+12*c(A),'rgba(217,119,87,.16)')+','+r(950,720,84+10*c(A*.7),86+8*s(A),'rgba(60,190,160,.16)')+',#fff';
 case'sky':return r(900,700,20+15*s(A),20+12*c(A),'rgba(255,255,255,.55)')+','+r(1000,760,84+10*c(A*.7),88,'rgba(18,70,150,.45)')+',linear-gradient(135deg,#8CC9F2,#3C8FD6 55%,#1F62B0)';
 case'warm':return r(900,700,22+14*s(A),26+10*c(A),'rgba(217,119,87,.24)')+','+r(900,700,82+8*c(A*.8),82+8*s(A),'rgba(255,196,140,.45)',64)+',#F9F2E8';
 case'terra':return r(950,720,72+16*s(A),16+12*c(A*1.2),'rgba(255,255,255,.30)')+','+r(1000,800,18+10*c(A),98,'rgba(70,15,5,.42)',65)+',linear-gradient(120deg,#C24E32,#E6794F 55%,#F6A27F)';
 case'amber':return r(1000,700,50+20*s(A),6,'rgba(255,170,40,.34)')+','+r(900,700,80+12*c(A),96,'rgba(230,70,30,.30)')+',#0B0705';
 case'paper':return'#F8F7F3';case'jig':return'#262424';case'cream3':return'#E8E5DB';
 default:return k}}

function anim(el,t){ // entrance + exit + float, composed in one transform
 let tx=0,ty=0,sc=1,ro=0,op=1,bl=0,extra='',clip='';
 for(const sp of el._a){const p0=(t-sp.at)/sp.d,k=sp.k,v=sp.v;
  if(k=='up'){const p=o4(p0);ty+=(1-p)*(v??70);op*=cl(p0*2.4)}
  else if(k=='down'){const p=o4(p0);ty-=(1-p)*(v??70);op*=cl(p0*2.4)}
  else if(k=='left'){const p=o4(p0);tx+=(1-p)*(v??140);op*=cl(p0*2.4)}
  else if(k=='right'){const p=o4(p0);tx-=(1-p)*(v??140);op*=cl(p0*2.4)}
  else if(k=='pop'){sc*=p0<=0?0.001:L(v??.55,1,spr(p0));op*=cl(p0*5)}
  else if(k=='big'){sc*=L(v??1.5,1,o4(p0));op*=cl(p0*3);bl+=(1-o3(p0))*12}
  else if(k=='fade'){op*=cl(p0)}
  else if(k=='wipe'){const p=io(p0);clip=`inset(-20% ${(1-p)*100}% -20% 0)`;op*=p0>0?1:0}
  else if(k=='rise'){const p=o4(p0);clip=`inset(0 -10% ${(1-p)*100}% -10%)`;ty+=(1-p)*100;op*=p0>0?1:0}
  else if(k=='tilt'){const p=o4(p0);extra+=` rotateY(${L(v??40,(v??40)/8,p)}deg) rotateX(${L(12,2,p)}deg)`;ty+=(1-p)*120;op*=cl(p0*3)}
  else if(k=='mask'){const p=o5(p0),d=(1-p)*125;extra+=` translateY(${d}%)`;clip=`inset(-30% -10% ${(d-22).toFixed(1)}% -10%)`;op*=p0>0?1:0}
  else if(k=='growx'){sc*=1;extra+=` scaleX(${Math.max(.0001,o4(p0))})`}
  else if(k=='shrinkx'){extra+=` scaleX(${Math.max(.0001,1-io(p0))})`}
  else if(k=='growy'){extra+=` scaleY(${Math.max(.0001,o4(p0))})`}
  else if(k=='scale'){sc*=L(v??1,1,io(p0))}
  else if(k=='zoom'){sc*=L(1,v??1.2,io(p0))}
  else if(k=='mx'){tx+=io(p0)*(v??0)}
  else if(k=='my'){ty+=io(p0)*(v??0)}
  else if(k=='spin'){ro+=t*(v??20)}
  else if(k=='shake'){if(p0>0&&p0<1)tx+=Math.sin(p0*38)*(1-p0)*(v??16)}
  else if(k=='punch'){if(p0>0&&p0<1)sc*=1+(v??.12)*Math.sin(p0*Math.PI)}
  else if(k=='dim'){op*=L(1,v??.3,cl(p0))}
 }
 for(const sp of el._x){const p=o3((t-sp.at)/sp.d);if(sp.k=='up')ty-=p*90;if(sp.k=='down')ty+=p*90;if(sp.k=='left')tx-=p*260;if(sp.k=='right')tx+=p*260;if(sp.k=='zoom')sc*=1+p*.5;op*=1-p}
 if(el._f){const[a,s,ph]=el._f;ty+=Math.sin(t*s+ph)*a;ro+=Math.cos(t*s*.7+ph)*a*.05}
 el.style.opacity=op;el.style.transform=`translate(${tx.toFixed(2)}px,${ty.toFixed(2)}px) scale(${sc.toFixed(4)}) rotate(${ro.toFixed(3)}deg)${extra}`;
 el.style.filter=bl>.2?`blur(${bl.toFixed(1)}px)`:'';if(clip)el.style.clipPath=op>0&&!clip.includes(' 0% ')&&!clip.includes(' -22.0% ')?clip:'none';}
const parse=s=>(s||'').split(';').map(z=>z.trim()).filter(Boolean).map(z=>{const[k,at,d,v]=z.split(/\s+/);return{k,at:+at,d:+(d||.5),v:v===undefined?undefined:+v}});

// helpers that return HTML -------------------------------------------------
const box=(x,y,w_,h,st='',at='',inner='')=>`<div style="position:absolute;left:${x}px;top:${y}px;${w_?`width:${w_}px;`:''}${h?`height:${h}px;`:''}${st}" ${at}>${inner}</div>`;
const ic=(n,s,st='',at='')=>`<img src="ico/${n}.svg" style="width:${s}px;height:${s}px;object-fit:contain;${st}" ${at}>`;
const app=(n,x,y,s,at='')=>box(x,y,s,s,`border-radius:${s*.23}px;background:#fff;box-shadow:0 ${s*.09}px ${s*.2}px rgba(20,14,8,.20),0 0 0 1.5px rgba(0,0,0,.05);display:flex;align-items:center;justify-content:center`,at,ic(n,s*.58));
// kinetic line: each word enters on its spoken time. '*word*' = accent. after = search start
function kt(txt,{x=0,y=0,w_=1920,size=170,al='center',after=0,k='mask',d=.6,col='',lh=1.02,gap=.24,at=null,ex=''}={}){
 let cur=after,last=after,i=0;txt=txt.replace(/\*([^*|]+)\*/g,(m,g)=>g.split(' ').map(q=>'*'+q+'*').join(' '));const lines=txt.split('|').map(ln=>ln.trim().split(/\s+/).map(tok=>{const ac=/^\*.*\*[.,?!]*$/.test(tok);const cln=tok.replace(/\*/g,'');let tt;
  if(at!=null)tt=at+i*.09;else{try{tt=w(cln.split('/')[0],cur);if(tt-last>(i?2.6:4))tt=last+.12}catch(e){tt=last+.12}cur=tt+.05;last=tt}i++;
  return`<span class="${ac?'ac':''}" style="display:inline-block;margin:0 ${gap/2}em" a="${k} ${(tt-.08).toFixed(2)} ${d}">${cln}</span>`}).join('')).join('<br>');
 return`<div class="${/\*/.test(txt)&&!col?'kx':''}" style="position:absolute;left:${x}px;top:${y}px;width:${w_}px;text-align:${al};font:600 ${size}px/${lh} SG;letter-spacing:-.035em;${col?`color:${col};`:''}" ${ex?`x="${ex}"`:''}>${lines}</div>`}
const clip=(n,t0,{x=0,y=0,w_=1920,h=1080,fit='cover',st='',rate=1,loop=0,at='',hold=1,pos='50% 50%'}={})=>`<div style="position:absolute;left:${x}px;top:${y}px;width:${w_}px;height:${h}px;overflow:hidden;${st}" ${at}><img class="ft" data-n="${n}" data-t0="${t0}" data-r="${rate}" data-l="${loop}" style="width:100%;height:100%;object-fit:${fit};object-position:${pos};display:block"></div>`;
const cnt=(from,to,at,d,{dec=0,pre='',suf='',st=''}={})=>`<span class="cnt" data-c="${from},${to},${at},${d},${dec}" data-pre="${pre}" data-suf="${suf}" style="${st}">${pre}${from}${suf}</span>`;
const typ=(txt,at,cps=22,st='',caret=1)=>`<span class="typ" data-t="${at}" data-c="${cps}" data-k="${caret}" data-x="${txt.replace(/"/g,'&quot;')}" style="${st}"></span>`;
// cursor following a path [[t,x,y],...], clicks at times
const cur=(path,clicks=[],s=66)=>`<div class="cur" data-p='${JSON.stringify(path)}' data-k='${JSON.stringify(clicks)}' style="position:absolute;left:0;top:0;width:${s}px;height:${s}px;z-index:50"><i style="position:absolute;left:-26px;top:-28px;width:70px;height:70px;border-radius:50%;border:5px solid #D97757;opacity:0"></i><svg width="${s}" height="${s}" viewBox="0 0 24 24" style="position:absolute;filter:drop-shadow(0 5px 7px rgba(0,0,0,.4))"><path d="M4 2.5l15 8.6-6.6 1.7L9 19.2z" fill="#111" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/></svg></div>`;

let wmEl;
function mount(){const st=$('#st');
 SC.forEach((s,i)=>{const e=document.createElement('div');e.className='sc '+s.bg.replace(/[^a-z0-9]/g,'')+' '+(s.ink||(DARK.has(s.bg)?'lt':'dk'));e.innerHTML=`<div class="bg"></div><div class="gr"></div><div class="ct">${s.html||''}</div>`;s.el=e;s.on=false;
  s.B=e.children[0];s.G=e.children[1];s.C=e.children[2];
  s.A=$$('[a],div[x],span[x],[f]',e);s.A.forEach(el=>{el._a=parse(el.getAttribute('a'));el._x=parse(el.getAttribute('x'));const f=el.getAttribute('f');el._f=f?f.split(/\s+/).map(Number):null;if(el._f&&el._f.length<3)el._f[2]=0;if(getComputedStyle(el).display=='inline')el.style.display='inline-block'});
  s.F=$$('.ft',e);s.N=$$('.cnt',e);s.Y=$$('.typ',e);s.U=$$('.cur',e);e.style.display='none';st.appendChild(e);if(s.init)s.init(e)});
 wmEl=document.createElement('div');wmEl.className='wm';wmEl.innerHTML='<img src="avatar.png">NotYourLecture';st.appendChild(wmEl)}
const cache=new Map();
function setImg(im,src){if(im._s===src)return null;im._s=src;im.src=src;return im.decode().catch(()=>{})}
function fmt(v,d){return v.toLocaleString('id-ID',{minimumFractionDigits:d,maximumFractionDigits:d})}
function draw(s,t,jobs){const lt=t-s.t0,D=s.t1-s.t0;s.B.style.background=bgCSS(s.bg,t);
 const p=cl(lt/D);s.C.style.transform=`scale(${L(s.cam[0],s.cam[1],p)}) translate(${L(0,s.cam[2]||0,p)}px,${L(0,s.cam[3]||0,p)}px)`;
 for(const el of s.A)anim(el,t);
 for(const im of s.F){const n=im.dataset.n,c=FT[n];if(!c)throw new Error('no footage '+n);let k=Math.floor(Math.max(0,(t-im.dataset.t0))*30*im.dataset.r);k=+im.dataset.l?k%c:Math.min(c-1,k);const j=setImg(im,`footage/f/${n}/${String(k+1).padStart(4,'0')}.jpg`);if(j)jobs.push(j)}
 for(const e of s.N){const[a,b,at,d,dec]=e.dataset.c.split(',').map(Number);const v=L(a,b,o3((t-at)/d));e.textContent=e.dataset.pre+fmt(v,dec)+e.dataset.suf}
 for(const e of s.Y){const at=+e.dataset.t,x=e.dataset.x,n=cl(Math.floor((t-at)*e.dataset.c),0,x.length);const blink=n<x.length||Math.floor(t*2)%2==0;e.innerHTML=x.slice(0,n).replace(/</g,'&lt;').replace(/\n/g,'<br>')+(+e.dataset.k&&t>at-.4&&(t<at+x.length/e.dataset.c+1||+e.dataset.k==2)&&blink?'<b style="display:inline-block;width:.09em;height:1.05em;background:#D97757;vertical-align:-.17em;margin-left:.06em"></b>':'')}
 for(const e of s.U){const P=JSON.parse(e.dataset.p),K=JSON.parse(e.dataset.k);let X=P[0][1],Y=P[0][2];for(let i=0;i<P.length-1;i++)if(t>=P[i][0]){const q=io((t-P[i][0])/(P[i+1][0]-P[i][0]));X=L(P[i][1],P[i+1][1],q);Y=L(P[i][2],P[i+1][2],q)}
  let sc=1,ring=0,rs=1;for(const k of K){const d=t-k;if(d>-.08&&d<.1)sc=.82;if(d>=0&&d<.45){ring=1-d/.45;rs=.5+d*3}}
  e.style.transform=`translate(${X}px,${Y}px)`;e.style.opacity=cl((t-P[0][0])/.2);e.children[1].style.transform=`scale(${sc})`;e.children[0].style.opacity=ring;e.children[0].style.transform=`scale(${rs})`}
 if(s.tick)s.tick(t,s.el,lt)}
async function render(t){const jobs=[];let i=SC.findIndex(s=>t>=s.t0&&t<s.t1);if(i<0)i=SC.length-1;const s=SC[i],pv=SC[i-1];
 const tr=s.tr,d=tr?(tr[1]||.5):0,inTr=tr&&pv&&t<s.t0+d;
 SC.forEach((z,k)=>{const on=k==i||(inTr&&k==i-1);if(on!==z.on){z.on=on;z.el.style.display=on?'block':'none'}});
 draw(s,t,jobs);s.el.style.cssText='display:block;z-index:2';
 if(inTr){draw(pv,Math.min(t,pv.t1+d),jobs);pv.el.style.cssText='display:block;z-index:1';const p=io((t-s.t0)/d),q=o4((t-s.t0)/d),k=tr[0],a=s.el.style,b=pv.el.style;
  if(k=='left'){a.transform=`translateX(${(1-p)*1920}px)`;b.transform=`translateX(${-p*1920}px)`}
  if(k=='right'){a.transform=`translateX(${-(1-p)*1920}px)`;b.transform=`translateX(${p*1920}px)`}
  if(k=='up'){a.transform=`translateY(${(1-p)*1080}px)`;b.transform=`translateY(${-p*1080}px)`}
  if(k=='cover'){a.transform=`translateY(${(1-p)*1080}px)`;a.boxShadow='0 -40px 90px rgba(0,0,0,.45)';b.transform=`scale(${1-.08*p})`}
  if(k=='zoom'){a.clipPath=`inset(${(1-p)*50}% ${(1-p)*50}% round ${(1-p)*60}px)`;b.transform=`scale(${1+.25*p})`}
  if(k=='iris'){a.clipPath=`circle(${p*1150}px at ${tr[2]||960}px ${tr[3]||540}px)`;b.transform=`scale(${1+.06*p})`}
  if(k=='wipe'){const e=p*2500;a.clipPath=`polygon(0 0,${e}px 0,${e-500}px 100%,0 100%)`;b.transform=`translateX(${p*120}px)`}
  if(k=='push'){a.opacity=cl(p*2.2-.6);a.transform=`scale(${L(.72,1,q)})`;b.transform=`scale(${1+p*1.1})`;b.opacity=1-cl(p*1.6);b.zIndex=3}}
 const S_=inTr&&t<s.t0+d*.5?pv:s;const wk=typeof S_.wm=='function'?S_.wm(t):S_.wm;wmEl.className='wm '+(wk||(S_.el.classList.contains('dk')?'dk':'lt'));wmEl.style.opacity=wk=='off'?0:1;
 await Promise.all(jobs)}
window.render=render;
