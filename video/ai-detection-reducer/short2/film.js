// Version 3, in the language of the user's new reference: airy light frames with rings, glossy blue
// wallpapers, app windows, glass, and one frame turning into the next. render(t) is pure.
const TOTAL=57.3,BLUE='#1F6FF2',INK='#0d1226',CLA='#D97757',RED='#E5352B',GRN='#12A15B';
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
function typed(par,y,words,css=''){const e=el(par,'',null,'head');e.className='head';e.style.top=y+'px';e.style.cssText+=css;LIVE.push(t=>{let h='',last=-9;for(const[w,a,blue]of words){const n=Math.floor(cl((t-a)/.3)*w.length+.001);if(t>=a){h+=`<span style="color:${blue?BLUE:'inherit'}">${w.slice(0,Math.max(1,n))}</span>`;last=a}}e.innerHTML=h?h+((t*2|0)%2&&t-last>.5?'':'<i></i>'):''});return e}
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

// ===== 0: the line that hurts, with the presenter =====
{const S=scene(0,'','light');rings(S,540,900);
 typed(S,250,[['Capek ',1.08],['nulis',1.42,1]]);
 typed(S,390,[['Skripsi. ',1.64,1],['Tesis. ',2.48,1]],';font-size:86px');typed(S,500,[['Disertasi.',3.04,1]],';font-size:86px');
 const m=mascot(S,'n_shrug',860);LIVE.push(t=>M(m,t,540,-1,9))}
// ===== 1: the document in a studio window, flagged =====
{const S=scene(3.62,'shrink','blue');
 const TXT=['Dalam era digital yang semakin berkembang,','media sosial memiliki peran yang sangat','penting. Tidak dapat dipungkiri bahwa hal','ini memberikan kontribusi yang signifikan','terhadap prestasi akademik mahasiswa.'];
 const w=el(S,'width:940px;height:760px',`<div class="bar"><i style="background:#FF5F57"></i><i style="background:#FEBC2E"></i><i style="background:#28C840"></i><span style="margin-left:14px">BAB I.docx</span></div><div class="doc" style="padding:56px 60px;isolation:isolate"><p style="font-weight:700;margin:0 auto 26px">PENDAHULUAN</p>${TXT.map(x=>`<p>${x}<b></b></p>`).join('')}</div>`,'card');
 const beam=el(w,'width:940px;height:110px;background:linear-gradient(transparent,rgba(31,111,242,.28) 85%,#1F6FF2 98%,transparent)');
 const chip=el(S,'color:#E5352B;background:#fff',"Terdeteksi AI",'card pill'),d=dock(S);
 LIVE.push(t=>{P(w,{y:L(820,700,p01(t,3.7,.6)),s:K(t,3.62,.9,4.2,1,out,6.9,1.04,lin),r:K(t,3.62,-4,4.3,0,out)});beam.style.transform=`translateY(${K(t,4.05,40,5.0,720,lin)}px)`;beam.style.opacity=t>4.05&&t<5.05?1:0;
  [...w.querySelectorAll('.doc b')].forEach((m,i)=>m.style.transform=`scaleX(${p01(t,4.6+i*.16,.26,io)})`);
  P(chip,{y:1110,s:p01(t,5.3,.36,bk),r:-3});P(d,{y:L(2100,1660,p01(t,3.85,.55))})})}
// ===== 2: the real check, then the number on a dial =====
{const S=scene(6.85,'circle','light');rings(S,540,800);
 const w=win(S,'zerogpt.com',960,757),dl=dial(S),nt=el(S,'top:1188px;color:#4b5270','Tes di ZeroGPT, satu bab. File sebelum: Word.','nt'),cu=pointer(S),m=mascot(S,'m_think',520);
 LIVE.push(t=>{const i=Math.floor((t-7.2)*15);
  if(t<9.36)draw(w,F.scan[cl(i,0,F.scan.length-1)],K(t,7.2,520,8.2,430),K(t,7.2,410,8.2,560),K(t,7.2,.925,8.1,1.35,io,9.36,1.5,lin));else draw(w,F.r67[cl(Math.floor((t-9.36)*6),0,F.r67.length-1)],517,K(t,9.4,410,9.9,330),K(t,9.36,1.1,10,1.3));
  const q=p01(t,10.1,.4,io);P(w,{y:L(700,372,q),s:L(1,.44,q),x:540});point(cu,t,K(t,6.95,1000,7.18,700),K(t,6.95,1300,7.18,1025),[7.2],t<7.75?1:0);
  const v=67*p01(t,10.15,.62,out);setDial(dl,v,RED,Math.round(v)+'%');P(dl,{y:860,s:p01(t,10.1,.42,bk)*K(t,10.7,1,10.85,1.05,out,11.1,1)});
  P(nt,{x:0,y:0,a:[0,0],o:p01(t,10.5,.25)});M(m,t,540,7.4,11.6)})}
// ===== 3: the same opening three times, then a sentence that goes in circles =====
{const S=scene(11.6,'zoom','navy');
 const OP='Dalam era digital yang semakin berkembang,',X=['penggunaan media sosial terus meningkat.','perilaku belanja konsumen muda berubah.','sistem informasi akuntansi dibutuhkan.'];
 const cs=X.map(x=>el(S,'width:920px;padding:34px 40px',`<div class="doc" style="isolation:isolate"><p>${OP}<b></b></p><p style="color:#7b8095">${x}</p></div>`,'card'));
 const WR=['hal ini','menunjukkan','bahwa','hal tersebut','merupakan','hal yang','penting,','karena'],ch=WR.map(w=>el(S,`font-size:52px;color:${w.startsWith('hal')?'#8FC0FF':'#fff'};padding:20px 30px`,w,'glass pill'));
 const c=el(S,'font:750 170px/1 IN;color:#fff;letter-spacing:-.05em','AI?');
 LIVE.push(t=>{cs.forEach((e,i)=>{const a=11.95+i*.3,p=p01(t,a,.55),f=p01(t,15.48,.55,io),g=p01(t,17.2,.35,inn);
   P(e,{x:540+f*(i-1)*60,y:L(520+i*270,760-(i-1)*34,f)+(1-p)*1500,s:(1-g)*(1-f*(2-i)*.05),pre:`perspective(1800px) rotateX(${(1-p)*40}deg) rotateY(${f*(i-1)*9}deg)`,o:t>a?1:0,r:f*(i-1)*4});
   e.querySelector('b').style.background='#FFE27A';e.querySelector('b').style.transform=`scaleX(${p01(t,13.9+i*.14,.3,io)})`;e.querySelectorAll('p')[1].style.opacity=1-.6*p01(t,14.4,.3)});
  ch.forEach((e,i)=>{const p=p01(t,17.25+i*.1,.45),a=i/8*6.283-1.571+Math.max(0,t-17.25)*.55,g=p01(t,19.05,.4,inn),R=390*(1-g);P(e,{x:540+Math.cos(a)*R*p,y:780+Math.sin(a)*R*1.18*p,s:p*(1-g*.7),o:t>17.25+i*.1?1:0})});
  P(c,{y:780,s:p01(t,18.15,.4,bk)*(1-p01(t,19.05,.3,inn)),o:t>18.15?1:0})})}
// ===== 4: asking Claude =====
{const S=scene(19.2,'grow','cream');
 const h=el(S,"display:flex;align-items:center;gap:22px;white-space:nowrap;font:400 96px/1 'Liberation Serif',serif;color:#2b2a28",ico('claude-icon',92)+'Aku rapikan.');
 const CM='/ai-detection-reducer',CR=' rewrite intensity moderate. jangan menambah atau menghapus data, angka, sitasi dan klaim.';
 const box=el(S,'width:940px;height:440px',`<div class="tx" style="position:absolute;left:48px;right:48px;top:44px;font:450 46px/1.42 IN;letter-spacing:-.015em;color:#2b2a28"></div><div style="position:absolute;left:48px;bottom:40px;font:500 34px IN;color:#8a877f">+ &nbsp;&nbsp; Claude</div><div class="sd" style="position:absolute;right:34px;bottom:30px;width:84px;height:84px;border-radius:24px;background:${CLA};color:#fff;font:600 50px/80px IN;text-align:center">↑</div>`,'card'),cu=pointer(S);
 LIVE.push(t=>{P(h,{y:520,s:L(.92,1,p01(t,19.4,.5)),o:p01(t,19.35,.25)});P(box,{y:L(960,880,p01(t,19.45,.5)),s:K(t,20.6,1,21.3,1.03,lin)});
  const n=Math.floor(cl((t-19.9)/1.1)*(CM+CR).length);box.querySelector('.tx').innerHTML=`<span style="color:${BLUE}">${CM.slice(0,n)}</span>${CR.slice(0,Math.max(0,n-CM.length))}`;
  box.querySelector('.sd').style.transform=`scale(${Math.abs(t-21.35)<.1?.82:1})`;point(cu,t,K(t,21,1000,21.32,918),K(t,21,1300,21.32,1055),[21.35],t>21&&t<21.6?1:0)})}
// ===== 5: the skill and what it looks at =====
{const S=scene(21.5,'circle','light');rings(S,540,800);
 const ln=el(S,'width:1080px;height:1920px','<svg width="1080" height="1920"><g stroke="#1F6FF2" stroke-width="4" fill="none"><path d="M540 800L250 520"/><path d="M540 800L830 520"/><path d="M540 800L250 1080"/><path d="M540 800L830 1080"/></g></svg>');
 const tile=el(S,'width:260px;height:260px;border-radius:64px;background:#D97757;display:flex;align-items:center;justify-content:center;box-shadow:0 34px 60px rgba(150,60,30,.35)','<img src="../../assets/icons/color/claude-icon.svg" style="width:160px;filter:brightness(0) invert(1)">');
 const G={p:'M4 5h16v3H4zM4 11h11v3H4zM4 17h14v3H4z',k:'M12 4a8 8 0 1 0 7.7 10h-3.2A5 5 0 1 1 12 7v3l5-4.5L12 1z',w:'M6 17h3l2-4V7H5v6h3zm8 0h3l2-4V7h-6v6h3z',d:'M12 2C6.5 2 2 6.5 2 12s4.500 10 10 10 10-4.5 10-10S17.500 2 12 2zm-2 15l-5-5 1.4-1.4 3.6 3.6 7.600-7.6L19 8z'};
 const cards=[['Pembuka','p',250,520],['Kalimat','k',830,520],['Kata','w',250,1080],['Sitasi','d',830,1080]].map(([n,k,x,y])=>{const e=el(S,'width:270px;height:250px;text-align:center;padding-top:34px',`<div style="margin:0 auto;width:112px;height:112px;border-radius:30px;background:${BLUE};padding:24px"><svg viewBox="0 0 24 24" width="64" height="64" fill="#fff"><path d="${G[k]}"/></svg></div><div style="font:650 42px/1 IN;letter-spacing:-.02em;margin-top:26px">${n}</div>`,'card');return[e,x,y]});
 const nm=el(S,'white-space:nowrap;font:750 74px/1 IN;letter-spacing:-.045em','AI Detection Reducer');
 LIVE.push(t=>{P(tile,{y:800,s:p01(t,21.62,.45,bk),r:K(t,21.6,-60,22.2,0,out)});ln.style.opacity=p01(t,21.95,.3);cards.forEach(([e,x,y],i)=>{const p=p01(t,21.95+i*.14,.45,bk);P(e,{x:L(540,x,p),y:L(800,y,p),s:p,o:t>21.95+i*.14?1:0})});
  P(nm,{y:1310,o:p01(t,22.1,.3),s:L(.9,1,p01(t,22.1,.5))})})}
// ===== 6: the same site again, 5,6, then both side by side =====
{const S=scene(23.72,'shrink','blue');
 const w=win(S,'zerogpt.com',960,757),dl=dial(S),cu=pointer(S),m=mascot(S,'m_thumb',560);
 const two=[['Sebelum','67%',RED],['Sesudah','5,6%',GRN]].map(([a,v,c])=>el(S,'width:460px;height:520px;text-align:center;padding-top:56px',`<div style="font:650 52px/1 IN;color:#4b5270">${a}</div><div style="font:750 164px/1 IN;letter-spacing:-.06em;color:${c};margin-top:64px">${v}</div><div style="margin:56px auto 0;width:340px;height:26px;border-radius:13px;background:#E3E8F6"><div style="width:${v=='67%'?67:6}%;height:26px;border-radius:13px;background:${c}"></div></div>`,'card'));
 const nt=el(S,'top:1150px;color:#fff','Tes di ZeroGPT, satu bab. Sebelum: Word. Sesudah: PDF.','nt');
 LIVE.push(t=>{if(t<25.96)draw(w,F.scan2[cl(Math.floor((t-24)*15),0,F.scan2.length-1)],K(t,24,520,25,400),K(t,24,410,25,240),K(t,24,.925,24.9,1.4,io,25.9,1.55,lin));else draw(w,F.r56[cl(Math.floor((t-25.96)*6),0,F.r56.length-1)],517,441,K(t,25.96,1.1,26.5,1.5));
  const q=p01(t,26.6,.4,io),g=p01(t,27.35,.3,inn);P(w,{y:L(L(2300,700,p01(t,23.85,.55)),372,q),s:L(1,.44,q)*(1-g),o:t<27.7?1:0});point(cu,t,K(t,23.9,1000,24.2,330),K(t,23.9,1300,24.2,950),[24.22],t>23.9&&t<24.7?1:0);
  const v=5.6*p01(t,26.65,.5,out);setDial(dl,v,GRN,v.toFixed(1).replace('.',',')+'%');P(dl,{y:860,s:p01(t,26.6,.42,bk)*(1-g),o:t<27.7?1:0});
  two.forEach((e,i)=>{const p=p01(t,27.5+i*.14,.5,bk);P(e,{x:(i?805:275)+(1-p)*(i?600:-600),y:790,r:(1-p)*(i?12:-12),o:t>27.5+i*.14?1:0})});P(nt,{x:0,y:0,a:[0,0],o:p01(t,27.8,.25)});M(m,t,540,26.5,28.7)})}
// ===== 7: the guide, as a stack of glass-edged pages =====
{const S=scene(28.85,'flip','navy');
 const pg=['01','03','05','06','10'].map((n,i)=>el(S,`width:760px;height:1075px`,`<img src="../film/assets/g-${n}.png" style="width:100%;height:100%">`,i?'glass':'card'));
 pg.forEach((e,i)=>{e.style.borderRadius='30px';e.style.overflow='hidden';if(i){e.style.background='rgba(251,249,244,.96)'}});
 const lab=['Cara kerja','3 mode','Contoh perintah','Pola bahasa Indonesia'].map(x=>el(S,'color:#fff;font-size:62px;background:#1F6FF2;border-radius:999px;box-shadow:0 26px 50px rgba(5,15,60,.45)',x,'pill')),m=mascot(S,'m_point',470);
 const AT=[0,32.38,33.7,34.84,36.12];
 LIVE.push(t=>{let f=0;for(let i=1;i<5;i++)f+=p01(t,AT[i],.55,io);
  pg.forEach((e,i)=>{const d=i-f,gone=d<0?-d:0;P(e,{x:540+Math.max(0,d)*92-gone*1150,y:760-Math.max(0,d)*40+(1-p01(t,29.0+i*.1,.6))*1600,s:1-Math.max(0,d)*.09-(t<32.4?0:0),pre:`perspective(2200px) rotateY(${-10-Math.max(0,d)*5-gone*40}deg)`,o:gone<1&&d<3.4?1:0});e.style.zIndex=10-i;e.style.filter=d>0?`brightness(${1-Math.min(d,3)*.14})`:'none'});
  lab.forEach((e,i)=>{const a=AT[i+1],p=p01(t,a+.1,.4,bk),q=i<3?p01(t,AT[i+2]-.1,.2,inn):0;P(e,{y:1180,s:p*(1-q),o:t>a+.1&&q<1?1:0});e.style.zIndex=30});M(m,t,540,32.5,38.6)})}
// ===== 8: English too =====
{const S=scene(38.58,'zoom','light');rings(S,540,760);
 const h=typed(S,340,[['Juga ',40.34],['bahasa ',40.54],['Inggris',40.7,1]],';font-size:92px');
 const rows=[['utilize','use'],['in order to','to'],['due to the fact that','because']].map(([a,b])=>el(S,'width:940px;height:170px;font:650 52px/170px IN;letter-spacing:-.03em;padding:0 46px;white-space:nowrap',`<span style="position:relative;color:#8b90a3">${a}<b style="position:absolute;left:-4px;top:54%;height:7px;width:calc(100% + 8px);background:${RED};transform-origin:0 50%"></b></span><span style="position:absolute;right:46px;color:${BLUE}">${b}</span>`,'card'));
 LIVE.push(t=>rows.forEach((e,i)=>{const a=38.95+i*.34,p=p01(t,a,.45,bk);P(e,{x:540+(1-p)*(i%2?-900:900),y:640+i*215,r:(1-p)*(i%2?-7:7),o:t>a?1:0});e.querySelector('b').style.transform=`scaleX(${p01(t,a+.4,.22,io)})`;e.children[1].style.opacity=p01(t,a+.55,.18,lin)}))}
// ===== 9: detectors disagree, so read it yourself =====
{const S=scene(41.72,'shrink','navy');
 const g=[['A','#FFB340',62],['B','#4BD58F',14],['C','#FF6B57',84]].map(([n,c,v])=>{const e=el(S,'width:320px;height:330px;text-align:center',`<svg width="320" height="230" viewBox="0 0 300 215" style="margin-top:24px"><path d="M30 160A120 120 0 0 1 270 160" fill="none" stroke="rgba(255,255,255,.18)" stroke-width="30" stroke-linecap="round"/><path class="v" d="M30 160A120 120 0 0 1 270 160" fill="none" stroke="${c}" stroke-width="30" pathLength="100" stroke-linecap="round" stroke-dasharray="0 200"/><g class="n"><path d="M150 160L58 160" stroke="#fff" stroke-width="9" stroke-linecap="round"/></g><circle cx="150" cy="160" r="15" fill="#fff"/></svg><div style="font:650 38px IN;color:#fff">Detektor ${n}</div>`,'glass');e._v=v;return e});
 const doc=el(S,'width:920px;padding:56px 56px',`<div class="doc" style="font-size:46px;isolation:isolate">${['Kopi menjadi bagian dari rutinitas','generasi muda di perkotaan. Survei itu','mencatat banyak responden minum kopi','dalam enam bulan terakhir. Karena itu,','penelitian ini melihat alasan mereka','kembali membeli di merek yang sama.'].map(x=>`<p>${x}<b></b></p>`).join('')}</div>`,'card'),m=mascot(S,'m_point',540);
 LIVE.push(t=>{const up=p01(t,44.72,.45,io);g.forEach((e,i)=>{const a=42.3+i*.16,p=p01(t,a,.45,bk),v=e._v*p01(t,43.0+i*.18,.7,bk);P(e,{x:200+i*340,y:L(760,330,up),s:p*L(1,.72,up),o:t>a?1:0});e.querySelector('.v').setAttribute('stroke-dasharray',`${Math.max(0,v)} 200`);e.querySelector('.n').setAttribute('transform',`rotate(${v*1.8+Math.sin(t*9+i)*.9} 150 160)`)});
  P(doc,{y:L(2500,820,up),r:L(3,0,up),o:t>44.72?1:0});[...doc.querySelectorAll('b')].forEach((e,i)=>{e.style.background='#BDEFD2';e.style.transform=`scaleX(${p01(t,45.1+i*.2,.2,lin)})`});M(m,t,540,45,46.6)})}
// ===== 10: link in bio, on a phone =====
{const S=scene(46.62,'circle','light');rings(S,540,800);
 const ph=el(S,'width:860px;height:940px;border-radius:84px;border:20px solid #0d1226;background:#fff;overflow:hidden;box-shadow:0 50px 100px rgba(10,30,90,.3)');
 const scr=['s1','s2','s3'].map(n=>{const m=document.createElement('img');m.src=`../short/shots/${n}.jpg`;m.style.cssText='position:absolute;left:0;top:0;width:820px;transform-origin:0 0';ph.appendChild(m);return m});
 const rg=el(ph,`width:790px;height:160px;border:9px solid ${BLUE};border-radius:70px;box-shadow:0 0 0 1200px rgba(10,20,60,.42)`);
 const cu=pointer(S),m=mascot(S,'n_wink',500),kf=820/1290;
 LIVE.push(t=>{P(ph,{y:K(t,46.7,2500,47.2,730,out),r:K(t,46.7,7,47.3,0,out)});const z=K(t,47.3,1,47.95,1.5),a=p01(t,48.5,.34,io),b=p01(t,50.98,.34,io);
  scr[0].style.transform=`translate(${-a*400-(z-1)*20}px,${-(z-1)*430}px) scale(${z})`;vis(scr[0],a<1);const sy=K(t,48.6,0,48.95,-430);scr[1].style.transform=`translate(${(1-a)*820-b*400}px,${sy}px)`;vis(scr[1],a>0&&b<1);
  const z3=K(t,51,1,52.1,1.05,lin);scr[2].style.transform=`translate(${(1-b)*820-(z3-1)*410}px,${K(t,51.35,-150,52.05,-318)-(z3-1)*400}px) scale(${z3})`;vis(scr[2],b>0);
  rg.style.left='15px';rg.style.top=L(1258,1503,K(t,49.62,0,49.98,1))*kf+sy-78+'px';vis(rg,t>48.98&&t<50.98);
  point(cu,t,K(t,47.5,1000,48,585,io,48.6,585,lin,49,800,io,49.7,800,lin,50,800,io,51,800,lin,51.3,1300,inn),K(t,47.5,1400,48,742,io,48.6,742,lin,49,664,io,49.7,664,lin,50,820,io,51,820,lin,51.3,1200,inn),[48.22,49.2,50.3],t>47.5&&t<51.3?1:0);M(m,t,540,47,99)})}
// ===== 11: comment, the reply, keep the account open =====
{const S=scene(52.3,'grow','navy');
 const q=el(S,'width:920px;height:150px',`<div style="position:absolute;left:30px;top:26px;width:94px;height:94px;border-radius:50%;background:#C9D0E4"></div><div style="position:absolute;left:158px;top:24px;font:500 28px IN;color:#8a90a5">Tulis komentar</div><div class="tx" style="position:absolute;left:158px;top:64px;font:750 58px/1.1 IN;color:${BLUE}"></div><div class="sd" style="position:absolute;right:26px;top:28px;width:90px;height:90px;border-radius:50%;background:${BLUE};color:#fff;font:600 52px/86px IN;text-align:center">↑</div>`,'card');
 const kb=el(S,'width:920px;height:380px;padding-top:28px',['QWERTYUIOP','ASDFGHJKL','ZXCVBNM'].map(r=>`<div style="display:flex;justify-content:center;gap:12px;margin-bottom:16px">${[...r].map(c=>`<b data-k="${c}" style="width:76px;height:96px;border-radius:18px;background:rgba(255,255,255,.16);color:#fff;font:600 42px/96px IN;text-align:center">${c}</b>`).join('')}</div>`).join(''),'glass');
 const rp=el(S,'width:920px;height:250px',`<img src="../short/shots/av.jpg" style="position:absolute;left:40px;top:70px;width:110px;height:110px;border-radius:50%"><div style="position:absolute;left:184px;top:56px;font:600 40px/1.5 IN;color:#fff">Ini linknya ya<br><span style="color:#8FC0FF;font-size:48px">linktr.ee/Researchq.id</span></div>`,'glass');
 const tg=el(S,'width:920px;height:170px',`<div style="position:absolute;left:46px;top:58px;font:650 48px IN">Akun privat</div><div class="tg" style="position:absolute;right:42px;top:44px;width:150px;height:84px;border-radius:42px"><b style="position:absolute;top:7px;width:70px;height:70px;border-radius:50%;background:#fff;box-shadow:0 4px 10px rgba(0,0,0,.25)"></b></div>`,'card'),cu=pointer(S),m=mascot(S,'m_open',520);
 LIVE.push(t=>{const g=p01(t,54.85,.4,io);P(q,{y:L(560,330,g),s:L(1,.82,g)});const sent=t>53.32;q.querySelector('.tx').textContent=sent?'AI':t<52.86?'|':t<53?'A|':'AI|';
  kb.querySelectorAll('b').forEach(b=>{const hit=(b.dataset.k=='A'&&t>52.86&&t<53.02)||(b.dataset.k=='I'&&t>53&&t<53.16);b.style.background=hit?BLUE:'rgba(255,255,255,.16)'});
  P(kb,{y:L(2200,880,p01(t,52.45,.45))+p01(t,53.4,.35,inn)*1300,o:t<53.8?1:0});const p=p01(t,53.75,.45,bk);P(rp,{y:L(770,560,g),s:p,o:t>53.75?1:0});
  P(tg,{y:L(2300,860,g),o:t>54.85?1:0});const off=p01(t,55.96,.26,io),s=tg.querySelector('.tg');s.style.background=off>.5?'#C9D0E4':'#28C063';s.children[0].style.left=L(73,7,off)+'px';
  point(cu,t,K(t,52.95,1000,53.3,920,io,54.9,920,lin,55.86,890),K(t,52.95,1100,53.3,590,io,54.9,590,lin,55.86,890),[53.32,55.94],(t>52.95&&t<53.7)||t>55.3?1:0);M(m,t,540,53.9,99)})}

// captions: words arrive on the voice, grey first, then solid
const CP=[];function cap(a0,b,y,br=[]){const A=WD.filter(a=>a[1]>=a0-.01&&a[1]<b-.01),e=document.createElement('div');e.className='cap';e.style.top=y+'px';e.innerHTML=A.map((a,i)=>`<span>${a[0]}${i<A.length-1?' ':''}</span>${br.includes(i+1)?'<br>':''}`).join('');st.appendChild(e);CP.push({e,a:A[0][1]-.06,b:b-.07,A,s:[...e.querySelectorAll('span')]})}
cap(0,1.64,1010);cap(1.64,3.62,710);cap(3.74,6.68,1310,[2]);cap(7.02,9.4,1250,[4]);cap(9.4,11.6,1262);cap(11.78,15.4,1420,[3]);cap(15.48,17.2,1420);cap(17.26,19.2,1420);
cap(19.32,20.7,1300);cap(20.7,23.72,1500,[4]);cap(23.96,26.1,1300,[3]);cap(26.14,28.85,1250);cap(28.96,30.8,1420,[3]);cap(30.8,32.3,1420);cap(32.38,33.7,1350);cap(33.7,34.84,1350);cap(34.84,36.1,1350);cap(36.12,38.58,1350,[3]);
cap(38.82,41.72,1420,[4]);cap(41.88,43.04,1150);cap(43.04,44.72,1150);cap(44.8,46.62,1270);cap(46.78,48.88,1330);cap(48.88,50.08,1330);cap(50.08,52.3,1330,[2]);cap(52.36,53.6,1300);cap(53.6,54.94,1300);cap(54.94,57.4,1080,[3]);
const wm=el(st,'','@researchq.id');wm.id='wm';

const D=.55; // length of a move between scenes
// camera punches on the words that matter; each one holds until its scene ends
const PUNCH=[1.64,2.48,5.3,8.72,13.9,15.48,21.96,24.44,30.8,34.84,40.7,44.12,50.08,53.86,55.86];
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
window.FAST=[...SC.slice(1).map(s=>[s.at,s.at+D]),...PUNCH.map(a=>[a,a+.2]),[11.9,13],[15.45,16.1],[17.2,18],[23.8,24.45],[27.4,28.1],[28.9,30],[32.35,33],[33.65,34.3],[34.8,35.45],[36.05,36.7],[38.9,40.1],[44.7,45.2],[46.6,47.3],[48.45,49.05],[50.95,51.4],[52.4,53],[53.4,54.2],[54.85,55.3]];
