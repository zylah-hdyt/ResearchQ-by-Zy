// The highlighter is the thread: yellow stage, yellow marks on the text, then green once the text reads clean.
// render(t) is a pure function of the voice-over time. Positions are object centres in a 1080x1920 frame.
const TOTAL=57.3,YEL='#FFD31F',MK='#FFE92E',INK='#111214',GRN='#12A15B',CLA='#D97757',W=1080,H=1920;
const st=document.getElementById('st'),cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),L=(a,b,p)=>a+(b-a)*p;
const lin=x=>x,out=x=>1-Math.pow(1-x,4),inn=x=>x*x*x,io=x=>x<.5?8*x*x*x*x:1-Math.pow(-2*x+2,4)/2,bk=x=>1+2*Math.pow(x-1,3)+Math.pow(x-1,2);
function K(t,t0,v0,...r){let v=v0,a=t0;for(let i=0;i<r.length;i+=3){const b=r[i],e=r[i+2]||io;if(t>=b)v=r[i+1];else{if(t>a)v=L(v,r[i+1],e((t-a)/(b-a)));return v}a=b}return v}
const p01=(t,a,d,e=out)=>e(cl((t-a)/d));
const el=(par,css='',html='',cls='')=>{const e=document.createElement('div');e.className='o '+cls;e.style.cssText=css;e.innerHTML=html;par.appendChild(e);return e};
const layer=(css='')=>{const e=document.createElement('div');e.className='w';e.style.cssText=css;st.appendChild(e);return e};
const vis=(e,on)=>{e.style.display=on?'block':'none';return on};
function P(e,o){const op=o.o??1;if(!vis(e,op>.002&&(o.s??1)>.002))return;e.style.opacity=op;const[ax,ay]=o.a||[50,50];
 e.style.transform=`translate(${o.x??540}px,${o.y??960}px) translate(${-ax}%,${-ay}%) rotate(${o.r||0}deg) scale(${(o.s??1)*(o.sx??1)},${(o.s??1)*(o.sy??1)})`;e.style.transformOrigin=`${ax}% ${ay}%`}
const IMG={},img=s=>IMG[s]||(IMG[s]=Object.assign(new Image(),{src:s}));
window.ready=()=>Promise.all([document.fonts.load('600 40px IN'),document.fonts.ready,...Object.values(IMG).map(m=>m.decode()),...[...document.images].map(m=>m.decode())]);

// mascot: cut by the bottom edge, breathes from the waist, lips follow the voice
function mascot(par,pose,h){const M=MASCOT_DATA[pose],k=h/M.h,m=M.mouth,e=el(par,`width:${M.w*k}px;height:${h}px;filter:drop-shadow(18px 18px 16px rgba(20,18,30,.2));z-index:20`,`<img src="../../assets/mascot/poses/b_${pose}.png" style="width:100%;height:100%"><img src="../../assets/mascot/mouths/mo_${pose}.png" style="position:absolute;left:${m.x*k}px;top:${m.y*k}px;width:${m.w*k}px;height:${m.h*k}px;transform-origin:50% 12%">`);e._h=h;return e}
function M(e,t,x,a,b){const p=p01(t,a,.5),q=p01(t,b,.28,inn);if(!vis(e,t>=a&&q<1))return;const f=t*30,i=Math.floor(f);e.children[1].style.transform=`scaleY(${L(.12,1,L(MOUTH[i]||0,MOUTH[i+1]||0,f-i))})`;
 const s=Math.sin(t*2.6),h=e._h+60;P(e,{x,y:1962+(a<0?0:1-p)*h+q*h,a:[50,100],r:Math.sin(t*1.35)*.7+(a<0?0:(1-p)*5),sy:1+.005*s,sx:1-.003*s})}

// captions: white strip, the word being said carries the highlighter
const CP=[];function cap(from,to,y,br=[]){const A=WD.filter(a=>a[1]>=from-.01&&a[1]<to-.01),e=document.createElement('div');e.className='cap';e.style.top=y+'px';let h='<div class="l">';A.forEach((a,i)=>{h+=`<span>${a[0]}</span>${i<A.length-1?' ':''}`;if(br.includes(i+1)&&i<A.length-1)h+='</div><div class="l">'});e.innerHTML=h+'</div>';st.appendChild(e);CP.push({e,a:A[0][1]-.08,b:to-.09,A,s:[...e.querySelectorAll('span')]})}
function caps(t){for(const c of CP)if(vis(c.e,t>=c.a&&t<c.b)){let k=-1;c.A.forEach((a,i)=>{if(t>=a[1]-.04)k=i});c.s.forEach((s,i)=>{s.style.background=i==k?MK:'transparent';s.style.color=i<=k?INK:'#9A9CA3'});const p=p01(t,c.a,.22);c.e.style.transform=`translateY(${(1-p)*26}px)`;c.e.style.opacity=p}}

// paper with real sentences; marks grow line by line
const paper=(par,w,h,fs,lines,cls='')=>el(par,`width:${w}px;height:${h}px;padding:${fs*1.5}px ${fs*1.4}px;font-size:${fs}px;line-height:1.52;isolation:isolate`,lines.map(l=>`<div class="ln" style="${l[1]||''}">${l[0]}<b class="mk"></b></div>`).join(''),'paper sh '+cls);
const mark=(e,t,at,gap,only)=>[...e.querySelectorAll('.mk')].forEach((m,i)=>{const n=only?only.indexOf(i):i;m.style.transform=`scaleX(${n<0?0:p01(t,at+n*gap,.3,io)})`});
const pointer=par=>el(par,'width:120px;height:120px;z-index:50','<b style="position:absolute;left:-40px;top:-40px;width:100px;height:100px;border-radius:50%;border:7px solid #111214"></b><svg width="110" height="110" viewBox="0 0 24 24" style="position:absolute;filter:drop-shadow(0 8px 8px rgba(0,0,0,.3))"><path d="M2 2L21 9.6L12.4 12.4L9 21Z" fill="#111214" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>');
function point(e,t,x,y,clicks,o=1){let s=1,r=0,q=0;for(const c of clicks){const d=t-c;if(Math.abs(d)<.1)s=.8+2*Math.abs(d);if(d>=0&&d<.4){r=1-d/.4;q=.4+d*2.6}}P(e,{x,y,a:[8,8],s,o});e.children[0].style.opacity=r;e.children[0].style.transform=`scale(${q})`}

// ===== backgrounds, bottom to top; each one enters by its own move =====
const glow=(a,b)=>`radial-gradient(1000px 1000px at 50% 34%,${a},${b})`;
const BG=[[-1,layer(`background:${glow('#FFE169','#FFC400')}`)],[6.72,layer(`background:${glow('#fff','#E9ECEF')}`),'up'],[11.42,layer(`background:${MK}`),'band'],[11.8,layer(`background:${glow('#26282D','#0E0F11')}`),'split'],[19.42,layer(`background:${glow('#E9916F','#C65F3C')}`),'circ',540,790],[23.5,layer(`background:${glow('#fff','#E9ECEF')}`),'up'],[26.72,layer(`background:${glow('#3CCB83','#0E8E4F')}`),'circ',540,640],[41.62,layer(`background:${glow('#26282D','#0E0F11')}`),'down'],[46.5,layer(`background:${glow('#FFE169','#FFC400')}`),'circ',330,1500]];
// living backgrounds: drifting colour fields and one large Claude mark turning slowly, cropped by the frame
const SPK=`<svg viewBox="0 0 256 257" width="100%" height="100%"><path d="m50.228 170.321l50.357-28.257l.843-2.463l-.843-1.361h-2.462l-8.426-.518l-28.775-.778l-24.952-1.037l-24.175-1.296l-6.092-1.297L0 125.796l.583-3.759l5.12-3.434l7.324.648l16.202 1.101l24.304 1.685l17.629 1.037l26.118 2.722h4.148l.583-1.685l-1.426-1.037l-1.101-1.037l-25.147-17.045l-27.22-18.017l-14.258-10.37l-7.713-5.25l-3.888-4.925l-1.685-10.758l7-7.713l9.397.649l2.398.648l9.527 7.323l20.35 15.75L94.817 91.9l3.889 3.24l1.555-1.102l.195-.777l-1.75-2.917l-14.453-26.118l-15.425-26.572l-6.87-11.018l-1.814-6.61c-.648-2.723-1.102-4.991-1.102-7.778l7.972-10.823L71.42 0l10.63 1.426l4.472 3.888l6.61 15.101l10.694 23.786l16.591 32.34l4.861 9.592l2.592 8.879l.973 2.722h1.685v-1.556l1.36-18.211l2.528-22.36l2.463-28.776l.843-8.1l4.018-9.722l7.971-5.25l6.222 2.981l5.12 7.324l-.713 4.73l-3.046 19.768l-5.962 30.98l-3.889 20.739h2.268l2.593-2.593l10.499-13.934l17.628-22.036l7.778-8.749l9.073-9.657l5.833-4.601h11.018l8.1 12.055l-3.628 12.443l-11.342 14.388l-9.398 12.184l-13.48 18.147l-8.426 14.518l.778 1.166l2.01-.194l30.46-6.481l16.462-2.982l19.637-3.37l8.88 4.148l.971 4.213l-3.5 8.62l-20.998 5.184l-24.628 4.926l-36.682 8.685l-.454.324l.519.648l16.526 1.555l7.065.389h17.304l32.21 2.398l8.426 5.574l5.055 6.805l-.843 5.184l-12.962 6.611l-17.498-4.148l-40.83-9.721l-14-3.5h-1.944v1.167l11.666 11.406l21.387 19.314l26.767 24.887l1.36 6.157l-3.434 4.86l-3.63-.518l-23.526-17.693l-9.073-7.972l-20.545-17.304h-1.36v1.814l4.73 6.935l25.017 37.59l1.296 11.536l-1.814 3.76l-6.481 2.268l-7.13-1.297l-14.647-20.544l-15.1-23.138l-12.185-20.739l-1.49.843l-7.194 77.448l-3.37 3.953l-7.778 2.981l-6.48-4.925l-3.436-7.972l3.435-15.749l4.148-20.544l3.37-16.333l3.046-20.285l1.815-6.74l-.13-.454l-1.49.194l-15.295 20.999l-23.267 31.433l-18.406 19.702l-4.407 1.75l-7.648-3.954l.713-7.064l4.277-6.286l25.47-32.405l15.36-20.092l9.917-11.6l-.065-1.686h-.583L44.07 198.125l-12.055 1.555l-5.185-4.86l.648-7.972l2.463-2.593l20.35-13.999z" fill="currentColor"/></svg>`;
const field=(p,c,d)=>el(p,`width:${d}px;height:${d}px;background:radial-gradient(circle,${c},transparent 68%)`);
const GL={doc:'M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z',pen:'M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z',cap:'M5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82zM12 3L1 9l11 6 9-4.91V17h2V9L12 3z',find:'M15.5 14h-.79l-.28-.27A6.47 6.47 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z',quote:'M6 17h3l2-4V7H5v6h3zm8 0h3l2-4V7h-6v6h3z',ok:'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z',book:'M18 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zM6 4h5v8l-2.5-1.5L6 12V4z',gauge:'M12 5A10 10 0 0 0 2 15H6a6 6 0 0 1 12 0h4A10 10 0 0 0 12 5z',link:'M3.9 12c0-1.71 1.39-3.1 3.1-3.1h4V7H7c-2.76 0-5 2.24-5 5s2.24 5 5 5h4v-1.9H7c-1.71 0-3.1-1.39-3.1-3.1zM8 13h8v-2H8v2zm9-6h-4v1.9h4c1.71 0 3.1 1.39 3.1 3.1s-1.39 3.1-3.1 3.1h-4V17h4c2.76 0 5-2.24 5-5s-2.24-5-5-5z',chat:'M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z',bag:'M18 6h-2c0-2.21-1.79-4-4-4S8 3.79 8 6H6c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm-6-2c1.1 0 2 .9 2 2h-4c0-1.1.9-2 2-2z'};
const gl=k=>k=='claude'?SPK:`<svg viewBox="0 0 24 24" width="100%" height="100%"><path d="${GL[k]}" fill="currentColor"/></svg>`;
// where the small marks sit: around the frame edge and the open areas, clear of cards and captions
const SLOT=[[120,250,150],[930,130,130],[985,1130,150],[95,1190,130],[165,1560,170],[925,1500,160],[85,760,120],[1000,720,120]];
// [layer, colour fields [colour, size, x, y, travel x, travel y, speed], marks of the scene, their colour, line animation]
const LIFE=[
 [0,[['#FF9A1Fcc',1500,980,1500,260,240,.55],['#FFF3A6ee',1300,150,420,240,260,.7],['#FF7A3D88',1000,120,1750,300,160,.8]],['doc','cap','pen','book','claude','cap','pen','doc'],'rgba(190,95,0,.22)','ring'],
 [1,[['#FFC9AEdd',1300,980,260,240,220,.6],['#BFE3FFdd',1400,60,1500,260,240,.5],['#FFE79Acc',1000,900,1640,260,200,.8]],['find','doc','gauge','find','claude','doc','gauge','find'],'rgba(60,80,120,.13)','scan'],
 [3,[['#D9775799',1300,1020,300,240,240,.6],['#3D4FA088',1300,40,1560,260,220,.5]],['quote','pen','quote','doc','quote','claude','doc','quote'],'rgba(255,255,255,.10)','wave'],
 [4,[['#FFC08Fcc',1300,120,300,260,220,.7],['#9E3515cc',1400,1000,1640,240,220,.55]],['claude','pen','claude','doc','claude','claude','pen','claude'],'rgba(255,255,255,.20)','ring'],
 [5,[['#BFE3FFdd',1300,980,260,240,220,.6],['#FFC9AEdd',1400,60,1500,260,240,.5],['#BFF0D3cc',1000,900,1640,260,200,.8]],['find','ok','gauge','doc','claude','find','doc','ok'],'rgba(60,80,120,.13)','scan'],
 [6,[['#B8F26Eaa',1300,1000,280,260,240,.6],['#00695Ccc',1500,60,1600,240,220,.5],['#5CF0C088',1000,200,900,260,260,.75]],['ok','book','ok','pen','book','claude','doc','ok'],'rgba(255,255,255,.17)','ring'],
 [7,[['#12A15B88',1300,60,320,240,240,.6],['#D9775788',1300,1040,1560,260,220,.5]],['gauge','find','gauge','doc','claude','find','doc','gauge'],'rgba(255,255,255,.10)','wave'],
 [8,[['#FF9A1Fcc',1500,100,1500,260,240,.55],['#FFF3A6ee',1300,960,420,240,260,.7],['#FF7A3D88',1000,980,1750,300,160,.8]],['link','bag','chat','claude','bag','link','chat','link'],'rgba(190,95,0,.22)','ring'],
].map(([i,f,m,c,k])=>{const p=BG[i][1],fs=f.map(a=>[field(p,a[0],a[1]),a]),an=el(p,`width:1080px;height:1920px;color:${c}`,'<svg width="1080" height="1920">'+(k=='ring'?'<circle/>'.repeat(4):'<path/>'.repeat(k=='wave'?5:k=='scan'?1:7))+'</svg>');
 return[p,fs,m.map((n,j)=>[el(p,`width:${SLOT[j][2]}px;height:${SLOT[j][2]}px;color:${c}`,gl(n)),j]),an,k]});
// line animations: waves of text rhythm, a scan band, rings opening from the centre, rising strokes
function lines(e,k,t){[...e.querySelectorAll('path,circle')].forEach((q,i)=>{q.setAttribute('fill','none');q.setAttribute('stroke','currentColor');
 if(k=='wave'){let d='';for(let x=-20;x<=1100;x+=20)d+=(x<0?'M':'L')+x+','+(1290+i*120+Math.sin(x*.0085+t*1.5+i*.7)*(46+i*8)).toFixed(1);q.setAttribute('d',d);q.setAttribute('stroke-width',4)}
 else if(k=='ring'){const u=(t*.22+i/4)%1;q.setAttribute('cx',540);q.setAttribute('cy',820);q.setAttribute('r',260+u*1000);q.setAttribute('stroke-width',5);q.setAttribute('opacity',Math.sin(Math.PI*u))}
 else if(k=='scan'){const y=((t*.3)%1)*2300-190;q.setAttribute('d',`M0,${y}H1080`);q.setAttribute('stroke-width',150);q.setAttribute('opacity',.45)}
 else{const u=(t*(.16+i*.013)+i*.37)%1,x=90+i*150,y=2050-u*2300;q.setAttribute('d',`M${x},${y}v-${120+i%3*70}`);q.setAttribute('stroke-width',10);q.setAttribute('stroke-linecap','round');q.setAttribute('opacity',.55)}})}
function life(t){for(const[p,f,m,an,k]of LIFE){if(p.style.display=='none')continue;f.forEach(([e,a],i)=>P(e,{x:a[2]+Math.sin(t*a[6]*1.3+i*2)*a[4],y:a[3]+Math.cos(t*a[6]*1.1+i)*a[5]}));lines(an,k,t);
 m.forEach(([e,j])=>{const[x,y]=SLOT[j],c=e.innerHTML.includes('0 0 256');P(e,{x:x+Math.sin(t*.9+j*1.7)*34,y:y+Math.cos(t*.75+j*2.3)*52,r:c?t*26*(j%2?-1:1):Math.sin(t*.8+j)*16,s:1+.07*Math.sin(t*1.3+j)})})}}
function bgs(t){BG.forEach(([a,e,k,x,y],i)=>{const n=BG[i+1]?.[0]??99;if(!vis(e,t>=a&&t<n+.7)||i==0)return;const p=p01(t,a,.55,io);e.style.clipPath=k=='up'?`inset(${(1-p)*100}% 0 0 0)`:k=='down'?`inset(0 0 ${(1-p)*100}% 0)`:k=='circ'?`circle(${p*1750}px at ${x}px ${y}px)`:k=='band'?`inset(${(1-p01(t,a,.36,io))*44}% ${(1-p01(t,a-.02,.2,io))*20}% ${(1-p01(t,a,.36,io))*52}% ${(1-p01(t,a-.02,.2,io))*20}%)`:'none';
 // the yellow screen closes down to a marker stripe
 if(k=='split'){const q=p01(t,a,.4,io);e.style.clipPath=`polygon(0 0,100% 0,100% ${44*q}%,0 ${44*q}%,0 ${100-54*q}%,100% ${100-54*q}%,100% 100%,0 100%)`;if(t>a+.5)e.style.clipPath='none'}})}
const S=layer('');

// ===== A 0 to 7: three hardcovers, the scan, the marked page =====
const TXT=['BAB I','PENDAHULUAN','Dalam era digital yang semakin berkembang,','media sosial memiliki peran yang sangat','penting. Tidak dapat dipungkiri bahwa hal','ini memberikan kontribusi yang signifikan','terhadap prestasi akademik mahasiswa.','Berdasarkan uraian tersebut, penelitian ini','penting untuk dilakukan secara komprehensif.'];
const TL=TXT.map((x,i)=>[x,i<2?'margin:0 auto;font-weight:700':i==2?'margin-top:18px':'']);
const pgA=paper(S,900,740,41,TL),bk3=[['SKRIPSI','#6E1423'],['TESIS','#12264F'],['DISERTASI','#0E3B2E']].map(([n,c])=>el(S,`background:linear-gradient(100deg,${c},${c} 60%,rgba(0,0,0,.18)),${c}`,`<b style="${n.length>8?'font-size:54px':''}">${n}</b><u style="top:330px;width:190px"></u><u style="top:470px;width:250px"></u><u style="top:490px;width:170px"></u>`,'book'));
const beam=el(S,'width:1080px;height:150px;background:linear-gradient(transparent,rgba(255,255,255,.55) 70%,#fff 97%,transparent);z-index:15');
const mA=mascot(S,'n_shrug',640),mB=mascot(S,'m_warn',640);
function sA(t){const on=t<7.6;
 // page being typed; the first cover closes over it
 const q=p01(t,3.72,.34,io),s=K(t,1.5,1,1.86,.5,io,3.9,.5,lin,4.0,.86,io,5.2,.9,lin,6.5,.97,lin,6.95,.16,io,7.2,.12);
 P(pgA,{x:K(t,6.5,540,6.95,655),y:K(t,6.5,640,6.95,960),s,r:K(t,4,0,5.3,-1.6,out,6.5,-1.6,lin,6.9,8),o:on&&(t<1.9||t>4.0)&&t<7.2?1:0});
 const ln=[...pgA.querySelectorAll('.ln')],n=70+t*150;let c=0;ln.forEach((l,i)=>{const m=TXT[i].length;l.style.clipPath=t<1.6?`inset(0 ${100-cl((n-c)/m)*100}% 0 0)`:'none';c+=m});mark(pgA,t,4.62,.14,[2,3,4,5,6,7,8]);
 if(t>4&&t<4.8)pgA.style.clipPath=`inset(0 0 ${100-cl((L(180,1100,p01(t,4.06,.6,lin))-640+330)/660)*100}% 0)`;else pgA.style.clipPath='none';
 bk3.forEach((e,i)=>{const a=[1.5,2.42,2.98][i],f=[[-250,-9],[0,0],[250,9]][i],p=p01(t,a,.36,i?inn:io);if(!vis(e,t>=a&&t<4.74&&on))return;
  // earlier covers get pushed aside when the next one lands
  const push=i==0?p01(t,2.74,.3,out):i==1?p01(t,3.28,.3,out):1,c=L(i==0?0:i==1?-60*0:0,f[0],i==2?1:push),land=i?Math.exp(-Math.max(0,t-a-.36)/.09)*Math.sin((t-a-.36)*40)*(t>a+.36?1:0):0;
  const x=540+(i==1?L(0,0,push):c)*(1-q),r=(i==1?-3*(1-push):f[1]*(i==2?1:push))*(1-q);
  e.style.zIndex=i+2;P(e,{x,y:640-(i?(1-p)*1150:0),r,s:1+.02*land-(i?0:0)});
  if(!i&&t<1.9){e.style.transform=`translate(300px,310px) perspective(1600px) rotateY(${(1-p)*-150}deg)`;e.style.transformOrigin='0 50%';e.style.opacity=p>.02?1:0}
  // the scan strips the covers off from top to bottom
  e.style.clipPath=t>4.05?`inset(${cl((L(180,1100,p01(t,4.06,.6,lin))-310)/660)*100}% -20% -20% -20%)`:'none'});
 P(beam,{y:L(180,1100,p01(t,4.06,.6,lin))-70,o:t>4.02&&t<4.72?1:0});
 M(mA,t,540,-1,3.72);M(mB,t,640,4.66,6.62)}

// ===== the browser window with the real checks (B and E) =====
const FD='../film/footage/f/',seq=(d,a,b,s)=>{const r=[];for(let i=a;i<b;i+=s)r.push(img(`${FD}${d}/${String(i).padStart(4,'0')}.jpg`));return r};
const F={scan:seq('scan',70,150,2),r67:seq('r67',196,232,3),scan2:seq('scan2',60,120,2),r56:seq('r56',30,66,3)};
const mkWin=(w,h)=>{const e=el(S,`width:${w}px;height:${h+62}px;border-radius:26px;overflow:hidden;background:#fff`,'<div class="bar"><i style="background:#FF5F57"></i><i style="background:#FEBC2E"></i><i style="background:#28C840"></i><span style="margin-left:14px">zerogpt.com</span></div>','sh'),c=document.createElement('canvas');c.width=w;c.height=h;e.appendChild(c);e._c=c.getContext('2d');e._w=w;e._h=h;e._c.imageSmoothingQuality='high';return e};
const draw=(e,m,cx,cy,z)=>{const c=e._c,w=e._w,h=e._h,sw=w/z,sh=h/z,x=cl(cx-sw/2,0,1040-sw),y=cl(cy-sh/2,0,820-sh);c.drawImage(m,x,y,sw,sh,0,0,w,h)};
const win=mkWin(960,757),wa=mkWin(470,440),wb=mkWin(470,440),nt1=el(S,'top:1080px','Tes di ZeroGPT, satu bab. File sebelum: Word.','nt'),nt2=el(S,'top:1080px;color:#fff','Tes di ZeroGPT, satu bab. Sebelum: Word. Sesudah: PDF.','nt');
const mC=mascot(S,'m_think',600),mD=mascot(S,'m_thumb',640),cuB=pointer(S);
function sB(t){
 const one=t>=6.7&&t<11.95,two=t>=23.6&&t<27.7;let y=640,s=1,x=540;
 if(one){y=K(t,6.7,2300,7.1,640,out);const i=Math.floor((t-7.2)*15);if(t<9.36)draw(win,F.scan[cl(i,0,F.scan.length-1)],K(t,7.2,520,8.2,430),K(t,7.2,410,8.2,560),K(t,7.2,.925,8.1,1.35,io,9.36,1.5,lin));
  else draw(win,F.r67[cl(Math.floor((t-9.36)*6),0,F.r67.length-1)],K(t,9.4,520,9.9,517,io,11.0,517,lin,11.4,500),K(t,9.4,410,9.9,325,io,11.0,325,lin,11.4,600),K(t,9.36,1.1,9.62,1.18,out,9.95,1.18,lin,10.28,1.66,io,10.95,1.72,lin,11.4,1.25))}
 if(two){y=K(t,23.6,2300,24.0,640,out);if(t<25.96)draw(win,F.scan2[cl(Math.floor((t-24)*15),0,F.scan2.length-1)],K(t,24,520,25,400),K(t,24,410,25,240),K(t,24,.925,24.9,1.4,io,25.9,1.55,lin));
  else draw(win,F.r56[cl(Math.floor((t-25.96)*6),0,F.r56.length-1)],517,K(t,26,410,26.36,410,lin,26.74,441),K(t,25.96,1.05,26.2,1.12,out,26.36,1.12,lin,26.74,2.3,io,27.7,2.34,lin));s=K(t,27.24,1,27.52,.5,inn)}
 P(win,{x,y,s,o:(one&&t<11.72)||(two&&t<27.5)?1:0});
 // the same window, twice: before and after
 for(const[e,m,sx,cy]of[[wa,F.r67[2],292,262],[wb,F.r56[2],788,292]]){const on=t>27.46&&t<29.1,p=p01(t,27.46,.4,bk),g=p01(t,28.7,.34,inn);P(e,{x:L(540,sx,p)+(sx<540?-1:1)*g*800,y:620,s:L(.86,1,p),r:(sx<540?-1:1)*(L(0,1.6,p)+g*10),o:on?1:0});if(on){const c=e._c;c.fillStyle='#fff';c.fillRect(0,0,470,440);c.drawImage(m,517-132,cy,264,136,14,96,442,228)}}
 P(nt1,{x:0,y:0,a:[0,0],o:p01(t,9.6,.25)*(1-p01(t,11.2,.15))});P(nt2,{x:0,y:0,a:[0,0],o:p01(t,26.95,.25)*(1-p01(t,28.6,.2))});
 M(mC,t,560,7.5,11.3);M(mD,t,560,26.5,28.5);
 const a=t<20;point(cuB,t,a?K(t,6.95,1000,7.18,700):K(t,23.9,1000,24.2,330),a?K(t,6.95,1250,7.18,965):K(t,23.9,1250,24.2,890),[7.2,24.22],(t>6.95&&t<7.75)||(t>23.9&&t<24.7)?1:0)}

// ===== C 11.8 to 19.3: three openings that are the same, then a sentence that runs in a circle =====
const OP='Dalam era digital yang semakin berkembang,',ST=[['penggunaan media sosial di kalangan','mahasiswa terus meningkat.'],['perilaku belanja konsumen muda ikut','berubah dengan cepat.'],['sistem informasi akuntansi menjadi','kebutuhan setiap perusahaan.']];
const strips=ST.map(x=>paper(S,960,236,40,[[OP],[x[0]],[x[1]]]));strips.forEach(e=>e.style.padding='26px 44px');
const only=[0,1,2].map(()=>el(S,`width:900px;padding:14px 0 18px;text-align:center;background:${MK};font:400 44px 'Liberation Serif',serif;color:${INK};white-space:nowrap`,OP));
const ring=el(S,'width:1000px;height:1000px','<svg width="1000" height="1000" viewBox="-500 -500 1000 1000" style="overflow:visible"><path id="rp" d="M0,-350A350,350 0 1 1 -.1,-350" fill="none"/><path id="rq" d="M0,-262A262,262 0 1 1 -.1,-262" fill="none"/><g id="r1"><text font-family="IN" font-weight="600" font-size="62" fill="#fff" textLength="2150" lengthAdjust="spacing"><textPath href="#rp"><tspan fill="#FFE92E">hal ini</tspan> menunjukkan bahwa <tspan fill="#FFE92E">hal tersebut</tspan> merupakan <tspan fill="#FFE92E">hal</tspan> yang penting, karena </textPath></text></g></svg>');
function sC(t){
 strips.forEach((e,i)=>{const a=11.98+i*.34,p=p01(t,a,.42),g=p01(t,15.62,.26,inn);P(e,{x:540+(1-p)*(i%2?-1:1)*1100,y:540+i*290,r:(1-p)*(i%2?-8:8)+[-.8,.6,-.5][i],o:t>=a&&t<15.9?1-g:0});
  const ln=e.querySelectorAll('.ln');mark(e,t,13.9+i*.12,0,[0]);const d=1-.72*p01(t,14.42,.3);ln[1].style.opacity=ln[2].style.opacity=d});
 // the three marked openings slide onto each other: one and the same sentence
 only.forEach((e,i)=>{const p=p01(t,16.05+i*.08,.42,io);P(e,{x:540,y:L(484+i*290,790,p),r:L([-.8,.6,-.5][i],0,p),s:K(t,16.6,1,16.72,1.07,out,16.95,1,io,17.2,1,lin,17.5,.2,inn),o:t>=15.6&&t<17.5&&(t<16.6||i==2)?1:0})});
 const a=K(t,17.3,-120,18.2,40,out,19.3,560,x=>x*x),k=K(t,17.32,.15,17.8,1,bk,19.22,1.03,lin,19.6,.02,inn);P(ring,{x:540,y:790,s:k,r:a,o:t>17.32&&t<19.6?1:0})}

// ===== D 19.4 to 23.6: Claude, the command, the guide cover =====
const tile=el(S,`width:250px;height:250px;border-radius:60px;background:#fff;padding:52px`,'<img src="../../assets/icons/color/claude-icon.svg" style="width:146px;height:146px">','sh');
const CM='/ai-detection-reducer',CR=' rewrite intensity moderate. jangan menambah atau menghapus data, angka, sitasi dan klaim.';
const chat=el(S,'width:940px;height:420px;border-radius:40px;background:#1F1E1D;color:#F3F1EC;overflow:hidden',`<div style="position:absolute;left:44px;top:36px;display:flex;align-items:center;gap:18px;font:600 38px IN"><img src="../../assets/icons/color/claude-icon.svg" style="width:52px;height:52px">Claude</div><div class="tx" style="position:absolute;left:44px;right:44px;top:122px;font:450 43px/1.4 IN;letter-spacing:-.015em"></div><div class="sd" style="position:absolute;right:32px;bottom:28px;width:76px;height:76px;border-radius:22px;background:${CLA};color:#fff;font:600 46px/72px IN;text-align:center">↑</div>`,'sh');
const cover=el(S,'width:992px;height:1403px;border-radius:22px;overflow:hidden','<img src="../film/assets/g-01.png" style="width:100%;height:100%">','sh'),cuD=pointer(S);
function sD(t){
 P(tile,{y:L(790,680,p01(t,19.7,.4,io)),s:K(t,19.46,.05,19.8,1,bk,20.0,1,lin,20.2,1.5,inn),o:t>19.46?1-p01(t,20.06,.14,lin):0,r:K(t,19.46,-90,19.86,0,out)});
 const up=p01(t,21.62,.45,io);P(chat,{y:L(640,K(t,23.3,420,23.6,-500,inn),up),s:K(t,20.04,.5,20.36,1,out),o:t>20.04&&t<23.7?p01(t,20.04,.16,lin):0});
 const n=Math.floor(cl((t-20.3)/1.0)*(CM+CR).length);chat.querySelector('.tx').innerHTML=`<span style="color:#7DB3F0">${CM.slice(0,n)}</span>${CR.slice(0,Math.max(0,n-CM.length))}`;
 point(cuD,t,K(t,21.2,1000,21.46,858),K(t,21.2,1150,21.46,788),[21.5],t>21.2&&t<21.75?1:0);
 // the guide cover: rises here, comes back as the book in F
 const one=t>21.7&&t<23.8,p=p01(t,21.76,.5,out);if(one)P(cover,{x:540,y:L(2300,1010,p)+p01(t,23.36,.3,inn)*1600,s:.62,r:L(14,-2,p)+Math.sin(t*1.6)*.5});else if(t<28.6||t>33)vis(cover,false)}

// ===== F and G 28.7 to 41.9: the guide opens, pages turn =====
const Z=1.2,book=el(S,'width:1080px;height:1920px;z-index:1;-webkit-mask-image:linear-gradient(#000 57%,transparent 71%);mask-image:linear-gradient(#000 57%,transparent 71%)','','bk');
const PG=['03','05','06','10','07'].map((n,i)=>{const e=el(book,`width:992px;height:1403px;background:#FBF9F4;overflow:hidden;z-index:${9-i};transform-origin:0 0`,`<img src="../film/assets/g-${n}.png" style="width:100%;height:100%">`,'sh');return e});
const boxm=(i,b)=>b.map(([x,y,w,h])=>{const m=document.createElement('div');m.style.cssText=`position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;background:${MK};mix-blend-mode:multiply;border-radius:14px;transform-origin:0 50%`;PG[i].appendChild(m);return m});
const step=boxm(0,[0,1,2,3,4].map(i=>[80+i*171,350,i<4?148:148,157])),mode=boxm(1,[0,1,2].map(i=>[79+i*282,227,268,515])),cmd=boxm(2,[]),rows=boxm(3,[0,1,2,3].map(i=>[79,388+i*42.7,831,42])),eng=boxm(4,[[79,386,831,122]]);
const EN=[['utilize','use'],['in order to','to'],['due to the fact that','because']].map(([a,b])=>el(S,`width:860px;height:104px;background:#fff;border-radius:22px;font:600 48px/100px IN;letter-spacing:-.025em;padding:0 40px;z-index:6;white-space:nowrap`,`<span style="position:relative;color:#8b8d94">${a}<b style="position:absolute;left:-4px;top:55%;height:6px;width:calc(100% + 8px);background:#D8432E;transform-origin:0 50%"></b></span><span style="position:absolute;right:40px;color:${GRN}">${b}</span>`,'sh'));
const mE=mascot(S,'n_shrug',600),mP=mascot(S,'m_point',500),mI=mascot(S,'n_idea',500);
function sF(t){const on=t>28.6&&t<42.3;vis(book,on&&t>31.3);
 if(on&&t<32.4){ // cover arrives, then opens on its left edge
  const p=p01(t,28.82,.5,out),o=p01(t,31.42,.72,io),s=K(t,28.8,.62,31.3,.66,lin,31.9,Z,io),x0=540-496*s,y0=K(t,31.3,670-701*.66,31.9,210,io);vis(cover,true);cover.style.opacity=1;cover.style.transformOrigin='0 0';cover.style.zIndex=4;
  cover.style.transform=`translate(${x0}px,${y0+(1-p)*1700}px) perspective(2600px) rotate(${(1-p)*10-(1-o)*1.5}deg) rotateY(${-o*112}deg) scale(${s})`;if(o>=1)vis(cover,false)}else if(on)vis(cover,false);
 if(!on){EN.forEach(e=>vis(e,false));[mE,mP,mI].forEach(e=>vis(e,false));return}
 M(mE,t,540,28.95,31.35);M(mP,t,540,32.4,38.45);M(mI,t,540,38.95,41.4);
 const TN=[33.52,34.62,35.98,38.5,99],Y=[210,210,-560,210,210];
 PG.forEach((e,i)=>{const a=TN[i],b=i?TN[i-1]:31.4,q=p01(t,a,.5,io);if(!vis(e,t>=b-.02&&q<1&&(i==0||t>=TN[i-1])))return;const s=i?Z:K(t,31.3,.66,31.9,Z,io),y=i?Y[i]:K(t,31.3,670-701*.66,31.9,210,io),dr=1+.012*(t-b),cx=540-496*s;
  const cr=i==2?K(t,34.7,-160,35.3,-560,io):y;const g=K(t,41.55,0,42.1,2100,inn);
  e.style.transform=`translate(${cx}px,${cr+g}px) perspective(2600px) rotateY(${-q*100}deg) scale(${s*dr})`;e.style.filter=q>0?`brightness(${1-q*.35})`:'none'});
 const g=(m,a,d=.24)=>m.style.transform=`scaleX(${p01(t,a,d,io)})`;step.forEach((m,i)=>g(m,32.5+i*.15,.2));mode.forEach((m,i)=>g(m,33.95+i*.17));rows.forEach((m,i)=>g(m,36.6+i*.3,.26));g(eng[0],39.2,.3);
 EN.forEach((e,i)=>{const a=39.36+i*.3,p=p01(t,a,.4,bk),q=p01(t,41.45+i*.04,.24,inn);P(e,{x:540+q*1100,y:L(1000,890+i*126,p),s:L(.7,1,p),o:t>=a?1:0});e.querySelector('b').style.transform=`scaleX(${p01(t,a+.26,.2,io)})`;e.children[1].style.opacity=p01(t,a+.4,.16,lin)})}

// ===== H 41.7 to 46.6: one text, three detectors, three answers; then read it yourself =====
const arc=(n,v)=>`<svg width="300" height="230" viewBox="0 0 300 230"><path d="M30 160A120 120 0 0 1 270 160" fill="none" stroke="#33363d" stroke-width="34"/><path class="v" d="M30 160A120 120 0 0 1 270 160" fill="none" stroke="${v}" stroke-width="34" pathLength="100" stroke-dasharray="0 200"/><text x="150" y="215" text-anchor="middle" fill="#fff" font-family="IN" font-weight="600" font-size="32">Detektor ${n}</text><g class="n"><path d="M150 160L46 160" stroke="#fff" stroke-width="9" stroke-linecap="round"/></g><circle cx="150" cy="160" r="15" fill="#fff"/></svg>`;
const GA=[['A','#F0A321',62],['B','#3CCB83',14],['C','#E4572E',84]].map(([n,c,v])=>{const e=el(S,'width:300px;height:230px',arc(n,c));e._v=v;return e});
const TR=['Kopi menjadi bagian dari rutinitas','generasi muda di perkotaan. Survei itu','mencatat banyak responden minum kopi','dalam enam bulan terakhir. Karena itu,','penelitian ini melihat alasan mereka','kembali membeli di merek yang sama.'];
const pgH=paper(S,860,560,46,TR.map(x=>[x])),mF=mascot(S,'m_point',620);
function sH(t){const on=t>41.7&&t<47;if(!on){GA.forEach(e=>vis(e,false));vis(pgH,false);vis(mF,false);return}
 const b=p01(t,44.72,.42,io);P(pgH,{y:K(t,41.75,-420,42.2,470,out,43,470,lin,44.72,470,lin,45.14,640)+p01(t,46.42,.34,inn)*-1300,s:L(.6,1.03,b),r:L(-1.5,0,b)});
 GA.forEach((e,i)=>{const a=42.72+i*.14,p=p01(t,a,.4,bk),v=e._v*(p01(t,43.36+i*.16,.6,bk));P(e,{x:210+i*330,y:860+b*700,s:p*(1-b*.6),o:t>a?1-b:0});e.querySelector('.v').setAttribute('stroke-dasharray',`${Math.max(0,v)} 200`);e.querySelector('.n').setAttribute('transform',`rotate(${v*1.8+Math.sin(t*9+i)*.8} 150 160)`)});
 [...pgH.querySelectorAll('.mk')].forEach((m,i)=>{const p=p01(t,45.05+i*.21,.21,lin);m.style.background='#A6EBC3';m.style.transform=`scaleX(${p})`});
 M(mF,t,560,44.8,46.4)}

// ===== I 46.6 to 52.3: link in bio, J: comment =====
const card=el(S,'overflow:hidden;background:#fff','','sh'),scr=['s1','s2','s3'].map((n,i)=>{const m=document.createElement('img');m.src=`shots/${n}.jpg`;m.style.cssText='position:absolute;left:0;top:0;width:820px;transform-origin:0 0';card.appendChild(m);return m});
const rg=document.createElement('div');rg.style.cssText=`position:absolute;border:9px solid ${MK};border-radius:70px;box-shadow:0 0 0 1200px rgba(10,12,30,.42)`;card.appendChild(rg);
const com=document.createElement('div');com.style.cssText='position:absolute;inset:0;background:#fff';card.appendChild(com);
const av=s=>`<img src="shots/av.jpg" style="width:${s}px;height:${s}px;border-radius:50%">`,me=s=>`<div style="width:${s}px;height:${s}px;border-radius:50%;background:#C9CCD3"></div>`;
com.innerHTML=`<div style="text-align:center;font:650 38px IN;padding-top:40px">Komentar</div>
<div class="c1" style="position:absolute;left:44px;top:128px;display:flex;gap:26px">${me(84)}<div><div style="font:500 30px IN;color:#81838b">kamu</div><div style="font:600 56px/1.25 IN">AI</div></div></div>
<div class="c2" style="position:absolute;left:0;right:0;top:290px;height:210px;background:#F2F3F5"><div style="position:absolute;left:44px;top:40px">${av(110)}</div><div style="position:absolute;left:184px;top:36px;background:#fff;border-radius:12px 34px 34px 34px;padding:20px 32px 24px;font:550 38px/1.35 IN;letter-spacing:-.02em">Ini linknya ya<br><span style="color:#1F6FF2">linktr.ee/Researchq.id</span></div></div>
<div class="c3" style="position:absolute;left:44px;right:44px;bottom:30px;height:100px;border-radius:50px;background:#F1F2F4;font:550 42px/96px IN;padding:0 40px"><span></span><b style="position:absolute;right:12px;top:12px;width:76px;height:76px;border-radius:50%;background:#FE2C55;color:#fff;font:600 44px/72px IN;text-align:center">↑</b></div>
<div class="c4" style="position:absolute;left:44px;right:44px;bottom:30px;height:100px;font:600 44px/96px IN;letter-spacing:-.02em">Akun privat<div class="tg" style="position:absolute;right:0;top:12px;width:136px;height:76px;border-radius:38px"><b style="position:absolute;top:6px;width:64px;height:64px;border-radius:50%;background:#fff;box-shadow:0 4px 10px rgba(0,0,0,.25)"></b></div></div>`;
const cuI=pointer(S),mG=mascot(S,'n_wink',560),mH=mascot(S,'m_open',560),kf=820/1290;
function sI(t){const on=t>46.6;if(!vis(card,on)){[cuI,mG,mH].forEach(e=>vis(e,false));return}
 const m=p01(t,52.2,.42,io),w=L(820,900,m),h=L(900,660,m);card.style.width=w+'px';card.style.height=h+'px';card.style.borderRadius='56px';P(card,{x:540,y:K(t,46.66,2500,47.14,690,out)+m*10,r:K(t,46.66,8,47.2,0,out)});
 // screen one: the profile, pushed in on the link
 const z=K(t,47.3,1,47.95,1.5),a=p01(t,48.5,.34,io),b=p01(t,50.98,.34,io);
 scr[0].style.transform=`translate(${-a*400-(z-1)*20}px,${-(z-1)*430}px) scale(${z})`;vis(scr[0],a<1);
 const sy=K(t,48.6,0,48.95,-430);scr[1].style.transform=`translate(${(1-a)*820-b*400}px,${sy}px)`;vis(scr[1],a>0&&b<1);
 const z3=K(t,51.0,1,52.1,1.05,lin);scr[2].style.transform=`translate(${(1-b)*820-(z3-1)*410}px,${K(t,51.35,-150,52.05,-318)-(z3-1)*400}px) scale(${z3})`;vis(scr[2],b>0&&m<1);
 const q=K(t,49.62,0,49.98,1),yo=L(1258,1503,q)*kf+sy;rg.style.width='790px';rg.style.height='160px';rg.style.left='15px';rg.style.top=yo-78+'px';vis(rg,t>48.98&&t<50.98);rg.style.opacity=p01(t,48.98,.18,lin);
 vis(com,m>0);com.style.opacity=m;
 const T=t<52.86?'':t<53.0?'A':'AI',sent=t>53.32;com.querySelector('.c3 span').textContent=sent?'':T;com.querySelector('.c3 span').innerHTML+=(sent?'':'<i style="display:inline-block;width:4px;height:46px;background:#FE2C55;vertical-align:-8px;margin-left:4px"></i>');
 const c1=com.querySelector('.c1'),c2=com.querySelector('.c2'),c3=com.querySelector('.c3'),c4=com.querySelector('.c4');const p1=p01(t,53.32,.32),p2=p01(t,53.86,.36,bk),p4=p01(t,54.86,.34);
 c1.style.opacity=p1;c1.style.transform=`translateY(${(1-p1)*300}px)`;c2.style.opacity=t>53.86?1:0;c2.style.transform=`translateY(${(1-p2)*60}px)`;c3.style.opacity=1-p4;c3.style.transform=`translateY(${p4*140}px)`;c4.style.opacity=p4;c4.style.transform=`translateY(${(1-p4)*140}px)`;
 const g=p01(t,55.98,.26,io),tg=c4.querySelector('.tg');tg.style.background=g>.5?'#C9CCD3':'#28C063';tg.children[0].style.left=L(66,6,g)+'px';
 // pointer: link, website, ebook, send, toggle
 const px=K(t,47.5,1000,48.0,585,io,48.6,585,lin,49.0,800,io,49.7,800,lin,50.0,800,io,51,800,lin,51.2,1300,inn,52.8,1300,lin,53.24,890,out,53.8,890,lin,54.0,1300,inn,55.3,1300,lin,55.86,880,out),
  py=K(t,47.5,1300,48.0,712,io,48.6,712,lin,49.0,634,io,49.7,634,lin,50.0,790,io,51,790,lin,51.2,1100,inn,52.8,1300,lin,53.24,950,out,55.86,950,lin);point(cuI,t,px,py,[48.22,49.2,50.3,53.3,55.94],t>47.5?1:0);
 M(mG,t,560,47.0,52.2);M(mH,t,560,52.6,99)}

// captions: what, until, where, line breaks
cap(0,1.64,1130);cap(1.64,3.74,1130);cap(3.74,6.68,1130,[2]);
cap(7.02,9.4,1160,[4]);cap(9.4,11.7,1160);cap(11.78,15.4,1360,[3]);cap(15.48,17.2,1360);cap(17.26,19.3,1360);
cap(19.32,20.7,1130);cap(20.7,23.72,1500,[4]);cap(23.96,26.1,1160,[3]);cap(26.14,28.9,1160);
cap(28.96,30.8,1200,[3]);cap(30.8,32.3,1300);cap(32.38,33.7,1300);cap(33.7,34.84,1300);cap(34.84,36.1,1300);cap(36.12,38.7,1262,[3]);cap(38.82,41.8,1262,[4]);
cap(41.88,43.04,1160);cap(43.04,44.8,1160);cap(44.8,46.7,1140);cap(46.78,48.88,1210);cap(48.88,50.08,1210);cap(50.08,52.3,1210,[2]);cap(52.36,53.6,1130);cap(53.6,54.94,1130);cap(54.94,57.4,1130,[3]);
const wm=el(st,'','@researchq.id');wm.id='wm';
window.render=t=>{bgs(t);life(t);sA(t);sB(t);sC(t);sD(t);sF(t);sH(t);sI(t);caps(t);const dk=(t>11.95&&t<23.7)||(t>26.95&&t<46.7);wm.style.color=dk?'#fff':INK;wm.style.opacity=t>34.55&&t<36.45?0:.8};
// where things travel fast, each video frame averages several moments
window.FAST=[[1.45,1.95],[2.42,3.05],[3.05,3.6],[3.7,4.75],[6.5,7.25],[9.95,10.35],[10.95,12.9],[15.6,16.7],[17.2,17.9],[18.4,20.4],[21.2,22.4],[23.3,24.3],[26.36,28.1],[28.7,29.5],[31.3,32.2],[33.5,34.1],[34.6,35.35],[35.95,36.5],[38.5,39.05],[39.3,40.4],[41.45,43.3],[44.7,45.2],[46.4,47.4],[48.45,49.05],[49.6,50],[50.95,51.4],[52.2,53.3],[53.3,54.2],[54.85,55.2]];
