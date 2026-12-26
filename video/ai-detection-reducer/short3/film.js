// Version 3, in the language of the user's new reference: airy light frames with rings, glossy blue
// wallpapers, app windows, glass, and one frame turning into the next. render(t) is pure.
const TOTAL=66.4,BLUE='#1F6FF2',INK='#0d1226',CLA='#D97757',RED='#E5352B',GRN='#12A15B';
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
const ico=(n,s)=>`<img src="../../assets/icons/color/${n}.svg" style="width:${s}px;height:${s}px;object-fit:contain">`;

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
function mascot(par,pose,h){const M=MASCOT_DATA[pose],k=h/M.h,m=M.mouth,e=el(par,`width:${M.w*k}px;height:${h}px;filter:drop-shadow(0 18px 22px rgba(10,20,60,.22));z-index:20`,`<img src="../../assets/mascot/poses/b_${pose}.png" style="width:100%;height:100%"><img src="../../assets/mascot/mouths/mo_${pose}.png" style="position:absolute;left:${m.x*k}px;top:${m.y*k}px;width:${m.w*k}px;height:${m.h*k}px;transform-origin:50% 12%">`);e._h=h;return e}
function M(e,t,x,a,b){const p=p01(t,a,.5),q=p01(t,b,.28,inn);if(!vis(e,t>=a&&q<1))return;const f=t*30,i=Math.floor(f);e.children[1].style.transform=`scaleY(${L(.12,1,L(MOUTH[i]||0,MOUTH[i+1]||0,f-i))})`;
 const h=e._h+60;P(e,{x,y:1962+(a<0?0:1-p)*h+q*h,a:[50,100],r:Math.sin(t*1.35)*.6})}
// a headline typed with a caret; marked words stay blue
function typed(par,y,words,css=''){const e=el(par,'',null,'head');e.className='head';e.style.top=y+'px';e.style.cssText+=css;LIVE.push(t=>{let h='',last=-9;for(const[w,a,blue]of words){const n=Math.floor(cl((t-a)/.3)*w.length+.001);if(t>=a){h+=`<span style="color:${blue?(e._blue||BLUE):'inherit'}">${w.slice(0,Math.max(1,n))}</span>`;last=a}}e.innerHTML=h?h+((t*2|0)%2&&t-last>.5?'':'<i></i>'):''});return e}
const win=(par,title,w,h)=>{const e=el(par,`width:${w}px;height:${h+62}px`,`<div class="bar"><i style="background:#FF5F57"></i><i style="background:#FEBC2E"></i><i style="background:#28C840"></i><span style="margin-left:14px">${title}</span></div>`,'card');const c=document.createElement('canvas');c.width=w;c.height=h;e.appendChild(c);e._c=c.getContext('2d');e._w=w;e._h=h;e._c.imageSmoothingQuality='high';return e};
const draw=(e,m,cx,cy,z)=>{const w=e._w,h=e._h,sw=w/z,sh=h/z,x=cl(cx-sw/2,0,1040-sw),y=cl(cy-sh/2,0,820-sh);e._c.drawImage(m,x,y,sw,sh,0,0,w,h)};
const pointer=par=>el(par,'width:120px;height:120px;z-index:50','<b style="position:absolute;left:-40px;top:-40px;width:100px;height:100px;border-radius:50%;border:7px solid #1F6FF2"></b><svg width="100" height="100" viewBox="0 0 24 24" style="position:absolute;filter:drop-shadow(0 8px 8px rgba(0,0,0,.3))"><path d="M2 2L21 9.6L12.4 12.4L9 21Z" fill="#0d1226" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>');
function point(e,t,x,y,clicks,o=1){let s=1,r=0,q=0;for(const c of clicks){const d=t-c;if(Math.abs(d)<.1)s=.8+2*Math.abs(d);if(d>=0&&d<.4){r=1-d/.4;q=.4+d*2.6}}P(e,{x,y,a:[8,8],s,o});e.children[0].style.opacity=r;e.children[0].style.transform=`scale(${q})`}
// round tick dial that fills up to the score
function dial(par){const e=el(par,'width:620px;height:620px',`<svg width="620" height="620" viewBox="-310 -310 620 620">${Array.from({length:90},(_,i)=>`<line x1="0" y1="-300" x2="0" y2="-262" stroke-width="9" stroke-linecap="round" transform="rotate(${i*4})"/>`).join('')}</svg><div style="position:absolute;left:70px;top:70px;width:480px;height:480px;border-radius:50%;background:#fff;box-shadow:0 30px 70px rgba(20,40,110,.22)"></div><div class="n" style="position:absolute;left:0;width:620px;top:218px;text-align:center;font:750 168px/1 IN;letter-spacing:-.06em"></div>`);e._l=[...e.querySelectorAll('line')];return e}
const setDial=(e,v,color,txt)=>{e._l.forEach((l,i)=>l.setAttribute('stroke',i<v*.9?color:'#C9D4F2'));const n=e.querySelector('.n');n.textContent=txt;n.style.color=color};
const FD='../film/footage/f/',seq=(d,a,b,s)=>{const r=[];for(let i=a;i<b;i+=s)r.push(img(`${FD}${d}/${String(i).padStart(4,'0')}.jpg`));return r};
const F={scan:seq('scan',70,150,2),r67:seq('r67',196,232,3),scan2:seq('scan2',60,120,2),r56:seq('r56',30,66,3)};
const dock=par=>el(par,'width:760px;height:136px;border-radius:40px;display:flex;align-items:center;justify-content:center;gap:34px',['claude-icon','file-type-word','file-type-pdf2','chrome','google-drive','notion-icon','file-type-powerpoint'].map(n=>ico(n,70)).join(''),'glass');

// ===== pieces for this film =====
const svgI=(d,s=64,c='#fff')=>`<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="${c}"><path d="${d}"/></svg>`;
const tag=(par,text,y,dark)=>el(par,`white-space:nowrap;font:650 30px/1 IN;padding:14px 28px;border-radius:999px;${dark?'background:rgba(255,255,255,.16);color:#fff':'background:#DCE7FF;color:#1F4FB8'}`,text);
// header of one pattern: number tile drops in, title types itself
function header(S,n,title,at,dark){const b=el(S,`width:140px;height:140px;border-radius:40px;background:${BLUE};color:#fff;font:750 88px/140px IN;text-align:center;box-shadow:0 26px 50px rgba(10,40,120,.35)`,String(n));
 typed(S,420,[[title,at+.6]],`;font-size:78px;color:${dark?'#fff':INK}`);LIVE.push(t=>P(b,{y:300,s:p01(t,at+.15,.4,bk),r:K(t,at+.15,-35,at+.6,0,out)}))}
const card=(par,w,html,css='')=>el(par,`width:${w}px;padding:44px 52px;${css}`,html,'card');
const quote=(par,w,text,fs=48)=>card(par,w,`<div class="doc" style="font-size:${fs}px;isolation:isolate;white-space:normal"><p>${text}<b></b></p></div>`);
const hl=(e,p,c)=>e.querySelectorAll('b').forEach(b=>{b.style.transform=`scaleX(${p})`;if(c)b.style.background=c});

// 0: a paragraph you can smell
{const S=scene(0,'','light');rings(S,540,700);
 const c=card(S,920,`<div class="doc" style="white-space:normal;font-size:44px;isolation:isolate"><p>Di era digital seperti sekarang, teknologi memiliki peran yang sangat penting.<b></b></p><p>Tidak hanya cepat, tetapi juga mudah dan efisien.<b></b></p></div>`),tg=tag(S,'Contoh paragraf',0);
 const st_=el(S,`color:${RED};background:#fff;border:8px solid ${RED};font-size:110px`,'AI?','card pill'),h=typed(S,330,[['Ada ',5.14],['polanya.',5.36,1]]),m=mascot(S,'m_think',520);
 LIVE.push(t=>{const u=p01(t,4.6,.45,io);P(tg,{y:430,o:1-u});P(c,{y:L(720,730,u),s:K(t,0,.94,1.2,1,out,6,1.04,lin),r:K(t,0,-2,1.4,0,out)});
  c.querySelectorAll('b').forEach((b,i)=>b.style.transform=`scaleX(${p01(t,i?5.6:5.3,.35,io)})`);P(st_,{x:760,y:960,s:L(2.4,1,p01(t,3.14,.28,inn)),r:-12,o:t>3.14&&t<4.7?1:0});M(m,t,540,1.0,9)})}
// 1: how the next word gets picked
{const S=scene(6.15,'circle','cream');
 const h=el(S,"white-space:nowrap;font:400 80px/1 'Liberation Serif',serif;color:#2b2a28",'Menebak kata berikutnya');
 const box=card(S,940,`<div class="ln" style="font:450 54px/1.5 IN;letter-spacing:-.02em;min-height:170px"></div>`),tg=tag(S,'Contoh sederhana',0);
 const rows=[['penting',600],['menarik',330],['rumit',200],['ungu',60]].map(([w,v])=>el(S,'width:940px;height:110px',`<div style="position:absolute;left:30px;top:30px;font:650 46px/1 IN">${w}</div><div style="position:absolute;left:280px;top:40px;height:30px;border-radius:15px;background:#C9D4F2;width:${v}px"></div>`,'card'));
 LIVE.push(t=>{P(h,{y:330,o:p01(t,6.4,.3)});P(tg,{y:450});const s='Pendidikan adalah hal yang sangat ',n=Math.floor(cl((t-6.5)/1.3)*s.length),win=t>9.04;
  P(box,{y:640});box.querySelector('.ln').innerHTML=s.slice(0,n)+(win?`<b style="color:${BLUE}">penting</b>`:'<span style="color:#9AA1B8">_____</span>');
  rows.forEach((e,i)=>{const p=p01(t,7.6+i*.16,.45,bk),g=p01(t,9.04,.3),bar=e.children[1];P(e,{x:540+(1-p)*800,y:880+i*128,s:i?1-.03*g:1+.03*g,o:t>7.6+i*.16?(i?1-.55*p01(t,11.3,.4):1):0});bar.style.background=i==0&&g>.5?BLUE:'#C9D4F2';bar.style.transformOrigin='0 50%';bar.style.transform=`scaleX(${p01(t,8.0+i*.16,.6,io)})`})})}
// 1b: so it lands on the safe, common choice
{const S=scene(10.04,'zoom','blue');
 const a=el(S,`font-size:104px;color:${INK}`,'paling aman','card pill'),b=el(S,`font-size:104px;color:#fff;background:${INK};border-radius:999px`,'paling umum','pill');
 LIVE.push(t=>{P(a,{y:680,s:p01(t,11.78,.4,bk),r:-4,o:t>11.78?1:0});P(b,{y:900,s:p01(t,12.68,.4,bk),r:3,o:t>12.68?1:0})});
 const d=el(S,'width:200px;height:200px;border-radius:50px',`<div style="padding:40px">${svgI('M12 2a10 10 0 1 0 .001 0zm0 4a6 6 0 1 1-.001 0zm0 4a2 2 0 1 0 .001 0z',120)}</div>`,'glass');LIVE.push(t=>P(d,{y:420,s:p01(t,10.5,.45,bk),r:K(t,10.5,-90,11.3,0,out)}))}
// 2: five of them
{const S=scene(13.5,'grow','navy');
 const h=el(S,'white-space:nowrap;font:750 110px/1 IN;letter-spacing:-.05em;color:#fff','5 pola');
 const n=[1,2,3,4,5].map(i=>el(S,'width:150px;height:150px;border-radius:44px;font:750 86px/146px IN;color:#fff;text-align:center',String(i),'glass'));
 LIVE.push(t=>{P(h,{y:600,s:p01(t,13.72,.45,bk)});n.forEach((e,i)=>{const p=p01(t,13.9+i*.12,.45,bk);P(e,{x:L(540,200+i*170,p),y:850+Math.sin(t*3+i)*10,s:p,o:t>13.9+i*.12?1:0})})})}
// 3: wide openings stick to any topic
{const S=scene(15.4,'flip','light');rings(S,540,800);header(S,1,'Pembukanya lebar',15.4);
 const q=quote(S,920,'Di era digital seperti sekarang, ...',52);
 const tp=['kopi','skincare','olahraga','parkir'].map(x=>el(S,`font-size:56px;color:${INK};padding:24px 46px 28px`,x,'card pill'));
 LIVE.push(t=>{P(q,{y:K(t,19.7,720,20.1,600),s:p01(t,17.5,.45,bk)});hl(q,p01(t,17.88,.6,io));
  tp.forEach((e,i)=>{const a=19.7+i*.2,p=p01(t,a,.4,bk);P(e,{x:i%2?760:320,y:L(1500,860+Math.floor(i/2)*170,p),r:(i%2?3:-3),o:t>a?1:0})})})}
// 4: things in threes
{const S=scene(21.3,'shrink','blue');header(S,2,'Deret tiga kata',21.3,1);
 const w=[['Cepat,',23.82],['mudah,',24.58],['efisien.',25.36]].map(([x,a])=>[el(S,`font-size:96px;color:${INK}`,x,'card pill'),a]);
 const q=el(S,`font-size:80px;color:#fff;background:${INK};border-radius:999px`,'Apanya?','pill');
 const sl=[0,1,2].map(()=>el(S,'width:380px;height:140px;border-radius:40px','','glass'));LIVE.push(t=>sl.forEach((e,i)=>{const at=[22.44,22.92,23.26][i],p=p01(t,at,.4,bk),g=p01(t,[23.82,24.58,25.3][i],.2);P(e,{x:540+(i-1)*70,y:640+i*190,s:p,r:(i-1)*3,o:t>at?1-g:0})}));
 LIVE.push(t=>{w.forEach(([e,a],i)=>{const p=p01(t,a,.42,bk),g=p01(t,27.24,.4);P(e,{x:540+(i-1)*70,y:640+i*190,s:p,r:(i-1)*3,o:t>a?1:0});e.style.filter=`grayscale(${g})`;e.style.color=g>.5?'#9AA1B8':INK});P(q,{x:700,y:1190,s:p01(t,27.86,.4,bk),r:-6,o:t>27.86?1:0})})}
// 5: not only this, but also that
{const S=scene(28.75,'zoom','navy');header(S,3,'Bukan cuma, tapi juga',28.75,1);
 const cs=['desainnya bagus, tapi juga nyaman.','aplikasinya cepat, tapi juga aman.','acaranya seru, tapi juga mendidik.','produknya murah, tapi juga awet.','kelasnya santai, tapi juga padat.'].map(x=>quote(S,900,'Bukan cuma '+x,44));
 LIVE.push(t=>cs.forEach((e,i)=>{const a=i?33.42+(i-1)*.22:29.9,p=p01(t,a,.45,bk);P(e,{x:540+(i%2?1:-1)*(1-p)*900+(i?(i%2?14:-14):0),y:640+i*122,r:i?(i%2?2:-2):0,s:p*.0+1,o:t>a?1:0});hl(e,p01(t,a+.5,.4,io))}))}
// 6: all sentences the same length
{const S=scene(35.4,'circle','light');rings(S,540,800);header(S,4,'Panjangnya sama',35.4);
 const c=card(S,920,[0,1,2,3,4,5].map(i=>`<div class="bb" style="height:46px;border-radius:23px;background:#8FB2F5;margin:34px 0;width:780px;transform-origin:0 50%"></div>`).join(''));
 const ln=el(S,'width:920px;height:120px',`<svg width="920" height="120"><path d="M20 60H900" stroke="${RED}" stroke-width="10" stroke-linecap="round" fill="none" pathLength="100" stroke-dasharray="0 200"/></svg>`),lb=el(S,`font-size:64px;color:${RED}`,'datar','card pill');
 LIVE.push(t=>{P(c,{y:850,s:p01(t,36.0,.45,bk)});c.querySelectorAll('.bb').forEach((b,i)=>b.style.transform=`scaleX(${p01(t,36.4+i*.14,.35,io)})`);
  P(ln,{y:1190,o:t>38.4?1:0});ln.querySelector('path').setAttribute('stroke-dasharray',`${100*p01(t,38.4,.5,io)} 200`);P(lb,{x:780,y:1190,s:p01(t,38.76,.4,bk),o:t>38.76?1:0})})}
// 7: the ending says it all again
{const S=scene(39.75,'flip','blue');header(S,5,'Penutupnya mengulang',39.75,1);
 const a=quote(S,900,'Olahraga pagi baik untuk kesehatan.',46),mid=card(S,900,[760,680,720].map(w=>`<div style="height:28px;border-radius:14px;background:#E3E8F6;margin:22px 0;width:${w}px"></div>`).join('')),b=quote(S,900,'<span style="color:#1F6FF2">Kesimpulannya,</span> olahraga pagi itu baik untuk kesehatan.',46);
 const eq=el(S,`width:110px;height:110px;border-radius:50%;background:${INK};color:#fff;font:700 76px/100px IN;text-align:center`,'=');
 LIVE.push(t=>{P(a,{y:620,x:540-(1-p01(t,40.4,.45))*900,o:t>40.4?1:0});P(mid,{y:830,o:p01(t,40.9,.3)});const p=p01(t,42.24,.5,bk);P(b,{y:1080,x:540+(1-p)*900,o:t>42.24?1:0});
  hl(a,p01(t,43.62,.4,io),'#FFE27A');hl(b,p01(t,44.08,.4,io),'#FFE27A');P(eq,{x:930,y:850,s:p01(t,44.36,.35,bk),o:t>44.36?1:0})})}
// 8: a pattern is not proof
{const S=scene(45.2,'shrink','navy');
 const h=typed(S,300,[['Pola ',46.26],['bukan bukti.',46.62,1]],';font-size:88px;color:#fff');h._blue='#8FC0FF';
 const nb=el(S,`font-size:110px;color:${INK}`,'bukti?','card pill'),sx=el(S,`width:520px;height:18px;border-radius:9px;background:${RED}`);LIVE.push(t=>{const o=1-p01(t,47.4,.25);P(nb,{y:780,s:p01(t,45.45,.45,bk),o:t>45.45?o:0});P(sx,{y:785,r:-10,s:p01(t,46.62,.25,out),o:t>46.62?o:0})});
 const two=['Tulisan manusia','Tulisan AI'].map(n=>card(S,450,`<div style="font:650 40px/1 IN;text-align:center;margin-bottom:30px">${n}</div>`+[0,1,2,3].map(i=>`<div style="height:26px;border-radius:13px;margin:22px 0;width:${[340,300,340,260][i]}px;background:${i%2?'#FFE27A':'#E3E8F6'}"></div>`).join(''),'padding:40px 48px'));
 const g=[['#FFB340',130],['#4BD58F',30],['#FF6B57',84]].map(([c,v],i)=>{const e=el(S,'width:290px;height:230px;text-align:center',`<svg width="290" height="180" viewBox="0 0 300 190" style="margin-top:20px"><path d="M30 160A120 120 0 0 1 270 160" fill="none" stroke="${c}" stroke-width="28" stroke-linecap="round"/><g class="n"><path d="M150 160L58 160" stroke="#fff" stroke-width="9" stroke-linecap="round"/></g><circle cx="150" cy="160" r="15" fill="#fff"/></svg>`,'glass');e._v=v;return e});
 LIVE.push(t=>{two.forEach((e,i)=>{const a=47.6+i*.35,p=p01(t,a,.45,bk);P(e,{x:(i?800:280),y:K(t,49.28,740,49.7,620),s:p,o:t>a?1:0})});
  g.forEach((e,i)=>{const a=49.4+i*.15,p=p01(t,a,.4,bk);P(e,{x:230+i*310,y:1030,s:p,o:t>a?1:0});e.querySelector('.n').setAttribute('transform',`rotate(${e._v*p01(t,49.8+i*.15,.6,bk)+Math.sin(t*8+i)*1.5} 150 160)`)})})}
// 9: how to fix it
{const S=scene(51.25,'grow','light');rings(S,540,760);
 const h=typed(S,300,[['Cara ',51.4],['merapikannya',51.66,1]],';font-size:84px');
 const old=card(S,920,`<div style="font:500 48px/1.45 IN;color:#8b90a3;position:relative">Acara ini sangat bermanfaat bagi masyarakat.</div><div class="x" style="position:absolute;left:52px;right:52px;top:50%;height:8px;background:${RED};transform-origin:0 50%"></div>`),nw=card(S,920,`<div style="font:600 50px/1.45 IN;letter-spacing:-.02em">Sehabis kelas hari Sabtu, Bu Rina mulai jualan keripik lewat WhatsApp.</div>`,`border:6px solid ${BLUE}`),tg=tag(S,'Contoh karangan',0);
 const ch=[['kejadian nyata',54.24],['contoh',55.48],['pendapatmu',56.34]].map(([x,a])=>[el(S,`font-size:52px;color:#fff;background:${BLUE};border-radius:999px`,x,'pill'),a]);
 LIVE.push(t=>{P(tg,{y:440,o:p01(t,52,.3)});P(old,{y:600,s:p01(t,51.9,.45,bk)});old.querySelector('.x').style.transform=`scaleX(${p01(t,53.3,.35,io)})`;const p=p01(t,53.88,.55,bk);P(nw,{y:880,x:540+(1-p)*950,o:t>53.88?1:0});
  ch.forEach(([e,a],i)=>{const q=p01(t,a,.4,bk);P(e,{x:[300,760,540][i],y:i<2?1110:1225,s:q,o:t>a?1:0})})})}
// 10: keep the video
{const S=scene(58.1,'circle','blue');
 const tile=el(S,'width:460px;height:460px;border-radius:110px',`<div style="padding:90px">${svgI('M6 3h12a1 1 0 0 1 1 1v17l-7-4.500L5 21V4a1 1 0 0 1 1-1z',280)}</div>`,'glass');
 const h=el(S,'white-space:nowrap;font:750 100px/1 IN;letter-spacing:-.05em;color:#fff','Simpan dulu'),cu=pointer(S),m=mascot(S,'m_thumb',470);
 LIVE.push(t=>{P(tile,{y:720,s:p01(t,58.2,.45,bk)*(1+(t>58.84?.08*Math.exp(-(t-58.84)*6):0))});tile.querySelector('path').setAttribute('fill',t>58.84?'#FFE27A':'#fff');P(h,{y:1110,o:p01(t,58.32,.25)});point(cu,t,K(t,58.3,1000,58.78,590),K(t,58.3,1300,58.78,760),[58.84],t>58.3?1:0);M(m,t,540,58.4,99)})}
// 11: the skill, said once
{const S=scene(59.6,'zoom','cream');
 const tile=el(S,'width:260px;height:260px;border-radius:64px;background:#D97757;box-shadow:0 34px 60px rgba(150,60,30,.35)','<img src="../../assets/icons/color/claude-icon.svg" style="width:160px;margin:50px;filter:brightness(0) invert(1)">');
 const nm=el(S,"white-space:nowrap;font:750 78px/1 IN;letter-spacing:-.045em",'AI Detection Reducer'),sb=el(S,"white-space:nowrap;font:400 58px/1 'Liberation Serif',serif;color:#5a574f",'skill untuk Claude');
 const pg=quote(S,860,'Acara ini sangat bermanfaat bagi masyarakat.',40),m=mascot(S,'m_point',440);
 LIVE.push(t=>{P(tile,{y:470,s:p01(t,59.8,.45,bk),r:K(t,59.8,-50,60.4,0,out)});P(nm,{y:720,o:p01(t,62.36,.3),s:L(.9,1,p01(t,62.36,.5))});P(sb,{y:820,o:p01(t,62.14,.3)});P(pg,{y:1050,s:p01(t,60.1,.45,bk)});hl(pg,p01(t,60.42,.8,io));M(m,t,540,60,64)})}
// 12: link in bio
{const S=scene(63.9,'shrink','light');rings(S,540,800);
 const ph=el(S,'width:860px;height:940px;border-radius:84px;border:20px solid #0d1226;background:#fff;overflow:hidden;box-shadow:0 50px 100px rgba(10,30,90,.3)');
 const im=document.createElement('img');im.src='../short/shots/s1.jpg';im.style.cssText='position:absolute;left:0;top:0;width:820px;transform-origin:0 0';ph.appendChild(im);
 const rg=el(ph,`width:790px;height:150px;border:9px solid ${BLUE};border-radius:70px;box-shadow:0 0 0 1200px rgba(10,20,60,.42)`);const cu=pointer(S),m=mascot(S,'n_wink',500);
 LIVE.push(t=>{P(ph,{y:L(2500,730,p01(t,63.95,.5,out))});const z=K(t,64.3,1,64.9,1.5);im.style.transform=`translate(${-(z-1)*20}px,${-(z-1)*430}px) scale(${z})`;rg.style.left='15px';rg.style.top=1258*(820/1290)-78+'px';vis(rg,false);
  point(cu,t,K(t,64.6,1000,65.05,585),K(t,64.6,1400,65.05,742),[65.22],t>64.6?1:0);M(m,t,540,64.1,99)})}

// captions: words arrive on the voice, grey first, then solid
const CP=[];function cap(a0,b,y,br=[]){const A=WD.filter(a=>a[1]>=a0-.01&&a[1]<b-.01),e=document.createElement('div');e.className='cap';e.style.top=y+'px';e.innerHTML=A.map((a,i)=>`<span>${a[0]}${i<A.length-1?' ':''}</span>${br.includes(i+1)?'<br>':''}`).join('');st.appendChild(e);CP.push({e,a:A[0][1]-.06,b:b-.07,A,s:[...e.querySelectorAll('span')]})}
const BRK=[0,1.36,3.14,4.7,6.3,8.12,10.04,11.68,13.72,15.54,17.64,19.7,21.46,22.32,23.82,26.3,27.24,28.62,29.94,32.06,33.42,35.6,36.4,37.78,39.94,42.24,43.24,45.34,46.26,47.6,49.28,51.4,52.78,54.24,56.3,58.32,59.72,61.64,64.02,66.5];
const CY=t=>t<6.15?1250:t<13.5?1420:t<15.4?1350:t<45.2?1320:t<51.2?1350:t<58.1?1360:t<63.9?1220:1330;
for(let i=0;i<BRK.length-1;i++){const n=WD.filter(a=>a[1]>=BRK[i]-.01&&a[1]<BRK[i+1]-.01).length;if(n)cap(BRK[i],BRK[i+1],CY(BRK[i]+.1),n>3?[Math.ceil(n/2)]:[])}
const wm=el(st,'','@researchq.id');wm.id='wm';

const D=.55; // length of a move between scenes
// camera punches on the words that matter; each one holds until its scene ends
const PUNCH=[1.64,32.8,27.0,42.9,2.1,30.7,37.78,47.6,57.0,63.2,7.86,3.4,8.68,12.0,18.1,20.34,22.92,25.36,27.86,31.24,34.54,37.02,38.76,41.4,43.62,46.8,50.54,52.78,55.48,58.32,62.76,65.22];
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
