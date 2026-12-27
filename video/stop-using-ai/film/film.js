// Deterministic film: render(t) draws the frame at t seconds of vo_edit.wav
const $=(q,r=document)=>r.querySelector(q),cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mix=(a,b,p)=>a+(b-a)*p;
const o4=x=>1-Math.pow(1-cl(x),4),io=x=>{x=cl(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2},E=(t,a,d,e=o4)=>e((t-a)/d);
const BL='#1F5BFF',SO='#9DB8E8';
const B=(x,y,w,h,st='',c='',at='')=>`<div class="a" ${at} style="left:${x}px;top:${y}px;${w?`width:${w}px;`:''}${h?`height:${h}px;`:''}${st}">${c}</div>`;
// masked line: rises into place at time `m`, leaves at `x`
const M=(x,y,css,txt,m,out=0)=>`<div class="a mk h" style="left:${x}px;top:${y}px;${css}"><div data-m="${m}" data-x="${out}">${txt}</div></div>`;
const masks=(el,t)=>el.querySelectorAll('[data-m]').forEach(e=>{const p=E(t,+e.dataset.m,.62),x=+e.dataset.x?E(t,+e.dataset.x,.34,x=>cl(x)**3):0;e.style.transform=`translateY(${(1-p)*112-x*112}%)`});
const cur=`<svg width="46" height="46" viewBox="0 0 24 24" style="filter:drop-shadow(0 4px 6px rgba(0,0,0,.35))"><path d="M5 2.5l14 11.2-6.3.8 3.6 6.8-2.8 1.5-3.6-6.9L5 20.4z" fill="#111" stroke="#fff" stroke-width="1.4"/></svg>`;
const human=(s,t,a,b)=>{const n=s.length,w=[];let q=0;for(let i=0;i<n;i++){q+=1+.55*Math.sin(i*12.9898)+(s[i-1]==' '?.7:0);w.push(q)}const p=cl((t-a)/(b-a))*q;return s.slice(0,w.filter(x=>x<=p+1e-6).length)};
const pad=n=>String(n).padStart(4,'0');
const seq=(dir,ext,n,fps=30,k0=1)=>({html:`<img class="im v">`,async tick(t,el,s){const i=cl(Math.floor((t-s.t0)*fps),0,n-1)+k0,m=$('.v',el),u=`${dir}/${pad(i)}.${ext}`;if(m.dataset.u!=u){m.dataset.u=u;m.src=u;await m.decode()}}});
// documentary title over footage: small context line + one large line, lower left
const doc=(big,m,small='',ms=0,size=128)=>`<div class="a" style="inset:0;background:linear-gradient(8deg,rgba(5,8,14,.86) 4%,rgba(5,8,14,.42) 30%,transparent 54%)"></div>`+(small?M(100,1000-size*1.02-62,'font:500 38px/1.3 IN;letter-spacing:-.015em;color:rgba(236,233,226,.82)',small,ms):'')+M(94,1000-size*1.02,`font-size:${size}px`,big,m);
const foot=(name,z0=1.02,z1=1.06,txt='')=>{const q=seq('../footage/'+name,'jpg',N[name]);return {html:q.html+`<div class="a" style="right:0;top:0;width:760px;height:260px;background:radial-gradient(100% 100% at 100% 0,rgba(5,8,14,.62),transparent 72%)"></div>`+txt,async tick(t,el,s){await q.tick(t,el,s);masks(el,t);$('.v',el).style.transform=`scale(${mix(z0,z1,(t-s.t0)/(s.t1-s.t0))})`}}};
const three=(name)=>seq('../shots/a30/'+RUN+'/'+name,'jpg',N['a_'+name]);
const mapSvg=()=>`<svg class="a mp" style="inset:0;transform-origin:50% 50%" width="1920" height="1080">${MAP.map((m,i)=>`<path d="${m.d}" data-o="${m.o}" data-x="${parseFloat(m.d.slice(1))}" fill="#263750" stroke="#0a111c" stroke-width="1"/>`).join('')}</svg>`;
const navy='background:radial-gradient(1200px 800px at 74% 78%,#13294B,transparent 65%),radial-gradient(900px 600px at 20% 15%,#111B2B,transparent 65%),#080D15';
const mapMove=(t,el)=>{const p=(t-26.2)/(41.5-26.2);$('.mp',el).style.transform=`translate(${mix(250,170,p)}px,${mix(6,-14,p)}px) scale(${mix(.98,1.09,p)})`};
const S=[];const add=(t0,t1,o)=>S.push({t0,t1,...o});
// ---- 01
{const q=seq('../shots/globe','jpg',120);add(0,4.0,{html:q.html+`<div class="a" style="inset:0;background:linear-gradient(90deg,rgba(3,5,10,.86) 22%,rgba(3,5,10,.6) 40%,transparent 62%)"></div>`+M(100,330,'font-size:150px','The world',.95)+M(100,486,'font-size:150px','has changed',1.5)+M(106,690,'font-size:64px;letter-spacing:-.03em;font-variant-numeric:tabular-nums;color:#9DB8E8','<span class="y">2022</span>',2.2),async tick(t,el,s){await q.tick(t,el,s);masks(el,t);$('.y',el).textContent=2022+cl(Math.floor((t-2.45)/.24),0,4)}})}
// ---- 02 search
const Q='how do interest rates work';
add(4.0,9.0,{dk:1,html:`<div class="a" style="inset:0;background:#E4E1DB"></div><div class="a cam" style="inset:0"><div class="win" style="left:210px;top:120px;width:1500px;height:840px"><div class="bar"><i></i><i></i><i></i><span style="margin-left:26px;background:#fff;border-radius:12px;padding:8px 24px;width:900px">Search</span></div>
 <div class="a bx" style="left:250px;top:300px;width:1000px;height:96px;border-radius:48px;border:2px solid #d5d3cc;padding:24px 40px;font:400 36px IN"><span class="q"></span><span class="caret"></span></div>
 <div class="a sg" style="left:250px;top:410px;width:1000px;border-radius:28px;box-shadow:0 20px 50px rgba(0,0,0,.12);overflow:hidden;font:400 32px/74px IN;color:#4d4b45">${['for beginners','on a loan','with inflation'].map(x=>`<div class="r" style="padding:0 40px">${Q} <b>${x}</b></div>`).join('')}</div>
 <div class="a rs" style="inset:60px 0 0 0;background:#fff">${B(120,40,900,76,'border-radius:38px;border:2px solid #d5d3cc;padding:16px 34px;font:400 32px IN',Q+' on a loan')}${[0,1,2,3].map(i=>B(120,170+i*150,1100,130,'',`<div style="height:26px;width:${[560,640,500,590][i]}px;background:#7F9FE8;border-radius:8px;margin-bottom:20px"></div><div style="height:15px;width:${[980,900,1010,930][i]}px;background:#d9d7d0;border-radius:7px;margin-bottom:13px"></div><div style="height:15px;width:${[700,820,640,760][i]}px;background:#d9d7d0;border-radius:7px"></div>`)).join('')}</div>
 </div><div class="a cu" style="left:0;top:0">${cur}</div></div>`,
 tick(t,el){const q=human(Q,t,4.5,6.55);$('.q',el).textContent=q;$('.caret',el).style.opacity=t<6.6||(t*2%1)<.55?1:0;
  const s=E(t,6.6,.35);$('.sg',el).style.clipPath=`inset(0 -60px ${(1-s)*110}% -60px)`;const c=io((t-6.8)/.75);
  const x=mix(1500,1130,c),y=mix(900,640,c);$('.cu',el).style.transform=`translate(${x}px,${y}px) scale(${1-.14*Math.sin(cl((t-7.86)/.2)*Math.PI)})`;
  el.querySelectorAll('.r').forEach((r,i)=>r.style.background=i==1&&t>7.45?'#EFEDE7':'transparent');
  $('.rs',el).style.visibility=t>7.98?'visible':'hidden';
  $('.cam',el).style.transform=`scale(${mix(1,1.07,(t-4)/5)}) translateY(${mix(0,-10,(t-4)/5)}px)`}});
// ---- 03 04 05
add(9.0,12.35,foot('aisle',1.02,1.05,doc('Books',11.3,'How we used to learn',9.8)));add(12.35,14.2,foot('corridor_b',1.02,1.05,doc('Classes',12.62,'How we used to learn',9.8)));add(14.2,16.4,foot('readers',1.02,1.06,doc('Someone who knew more',14.5,'How we used to learn',9.8)));
// ---- 06 conversation
const A1=["Think of interest as the price of using someone else's money.","Say you borrow 1,000 at 10 percent a year. After one year you owe the 1,000 plus 100 for having used it. If rates go up, new loans cost more, so people tend to borrow and spend less."];
const word=(s,o)=>s.split(' ').map((w,i)=>`<span data-w="${o+i}">${w}</span>`).join(' ');
add(16.4,22.0,{dk:1,html:`<div class="a cam" style="inset:0;background:#FAF9F5;color:#1b1a17;transform-origin:52% 42%"><div class="a" style="left:0;top:0;width:330px;height:1080px;background:#F3F1EA;border-right:1.5px solid #e2dfd5;padding:36px 34px"><div class="ser" style="font-size:42px">Claude</div><div style="font:500 27px/60px IN;margin-top:36px;color:#3a3933"><div style="color:#C96442">New chat</div><div>Projects</div><div>Artifacts</div></div></div>
 <div class="a us" style="right:200px;top:130px;background:#F0EEE6;border-radius:26px;padding:28px 34px;font:400 36px/1.42 IN;letter-spacing:-.01em">How do interest rates work? Explain it like I have a loan.</div>
 <div class="a ser" style="left:450px;top:330px;width:1250px;font-size:38px;line-height:1.5">${word(A1[0],0)}<br><br>${word(A1[1],11)}</div>
 <div class="a" style="left:450px;top:850px;width:1270px;height:150px;background:#fff;border-radius:32px;box-shadow:0 10px 40px rgba(40,30,20,.12),0 0 0 1.5px rgba(0,0,0,.09);padding:44px 40px;font:400 36px/1.4 IN;color:#8b897f">Reply to Claude...<div class="a" style="right:26px;bottom:26px;width:62px;height:62px;border-radius:17px;background:#D97757;display:flex;align-items:center;justify-content:center"><svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5.5 11.5L12 5l6.5 6.5"/></svg></div></div>
 <div class="a" style="left:450px;top:1020px;width:1270px;text-align:center;font:400 23px IN;color:#77756c">Claude is AI and can make mistakes. Please double-check responses.</div></div>`,
 tick(t,el){const u=E(t,16.62,.5);$('.us',el).style.cssText+=`;opacity:${cl((t-16.62)*7)};transform:translateY(${(1-u)*150}px)`;
  const n=(t-17.45)*13.5;el.querySelectorAll('[data-w]').forEach(e=>e.style.opacity=cl(n-e.dataset.w));
  const p=io((t-17.3)/4.7);$('.cam',el).style.transform=`scale(${mix(1,1.16,p)}) translate(${mix(0,-70,p)}px,${mix(0,18,p)}px)`}});
// ---- 07
add(22.0,26.0,foot('train',1.0,1.05,doc('Faster than we realize',24.0)));add(26.0,26.2,{html:''});
// ---- 08 survey, 10 countries (same map, same slow move)
const mapScene=(t0,t1,inner,tk,sh='linear-gradient(90deg,rgba(8,13,21,.9) 14%,transparent 46%)')=>add(t0,t1,{html:`<div class="a" style="inset:0;${navy}"></div>${mapSvg()}<div class="a" style="inset:0;background:${sh}"></div>${inner}`,tick(t,el){mapMove(t,el);masks(el,t);tk&&tk(t,el)}});
mapScene(26.2,34.72,M(110,396,'font-size:190px','OECD',27.35,31.35)+M(116,610,'font-size:56px;letter-spacing:-.03em;line-height:1.15','Global Economic Survey on AI',28.2,31.4)+M(116,686,'font-size:56px;letter-spacing:-.03em;line-height:1.15;opacity:.6','2026',28.42,31.44)
 +M(110,396,'font-size:210px;font-variant-numeric:tabular-nums','<span class="n">0</span>',31.72)+M(118,636,'font-size:56px;letter-spacing:-.03em;line-height:1.15','people in 62 countries',33.0)+M(116,980,'font:500 30px/1.35 IN;letter-spacing:-.01em;color:rgba(236,233,226,.74)','OECD, Global Economic Survey on AI, 2026',32.2),
 (t,el)=>{const p=E(t,31.85,1.0,x=>1-Math.pow(1-cl(x),3)),v=Math.round(70000*p);$('.n',el).textContent=v.toLocaleString('en-US')+(p>=1?'+':'')});
// ---- 09 one hundred adults
{const q=three('puse');add(34.72,37.86,{dk:1,html:q.html+`<div class="a h" style="left:100px;top:96px;font-size:210px;display:flex;color:#14181F"><div class="mk"><div data-m="35.42">60</div></div><div class="mk" style="margin-left:-.1em"><div data-m="36.2">–75</div></div></div>`+M(108,326,'font-size:38px;letter-spacing:-.02em;line-height:1.25;font-weight:500;color:#14181F','of every 100 adults have<br>used generative AI',35.75)+M(108,900,'font:500 30px/1.45 IN;letter-spacing:-.01em;color:#3d4552','Navy: 60<br>Light blue: up to 75<br>Most OECD countries, 2026',36.5),async tick(t,el,s){await q.tick(t,el,s);masks(el,t)}})}
mapScene(37.86,41.5,M(110,700,'font-size:84px;line-height:1.05','OECD<br>countries',38.1)+M(116,980,'font:500 30px/1.35 IN;letter-spacing:-.01em;color:rgba(236,233,226,.74)','38 member countries shown',38.5),
 (t,el)=>el.querySelectorAll('path[data-o="1"]').forEach(p=>{const k=E(t,38.05+p.dataset.x/1920*.9,.5);p.style.fill=`rgb(${mix(38,157,k)},${mix(55,184,k)},${mix(80,232,k)})`}),'radial-gradient(900px 620px at 0 100%,rgba(8,13,21,.9) 40%,transparent)');
// ---- 11 everyday
add(41.5,44.62,foot('lab_b',1.03,1.08,doc('No longer an experiment',42.9)));add(44.62,46.62,foot('crossing',1.02,1.06));add(46.62,48.7,foot('tap_b',1.0,1.06,doc('Part of everyday life',47.2)));add(48.7,48.95,{html:''});
// ---- 12 the same hundred
add(48.95,51.9,foot('crowd',1.0,1.06));add(51.9,53.9,foot('square',1.0,1.05,doc('Widespread use',52.35)));
{const q=three('psix');add(53.9,59.8,{dk:1,html:q.html+M(100,84,'font-size:330px;color:#1F5BFF','6',54.85)+M(112,436,'font-size:40px;letter-spacing:-.02em;line-height:1.25;font-weight:500;color:#14181F','of every 100 people use<br>AI for work every day',56.0)+M(112,980,'font:500 30px/1.35 IN;letter-spacing:-.01em;color:#3d4552','OECD country average, 2026',56.4),async tick(t,el,s){await q.tick(t,el,s);masks(el,t)}})}
const f=$('#f');S.forEach(s=>{s.el=document.createElement('div');s.el.className='sc';s.el.innerHTML=s.html;f.append(s.el)});f.insertAdjacentHTML('beforeend','<div class="wm"><img src="avatar.png">NotYourLecture</div>');
let last;window.render=async t=>{const s=S.find(s=>t>=s.t0-1e-6&&t<s.t1-1e-6)||S[S.length-1];if(last!=s){last&&(last.el.style.visibility='hidden');s.el.style.visibility='visible';last=s}if(s.tick)await s.tick(t,s.el,s);$('.wm').className='wm'+(s.dk?' dk':'');$('.wm').style.opacity=s.html?1:0};
window.SCN=S.map(s=>[s.t0,s.t1]);
