// ================= storytelling motion graphics (0 – 25.7s), no website yet =================
const kw=(ws,cls='')=>ws.map(w=>`<span class="w"><span class="${cls}">${w}</span></span>`).join(' ');
function KW(sel,t,times,b,o={}){const el=$(sel);el.querySelectorAll('.w>span').forEach((w,i)=>{const a=times[Math.min(i,times.length-1)];const p=o5(P(t,a-.04,a+.42)),q=io2(P(t,b,b+.35));
 w.style.transform=`translateY(${((1-p)*100).toFixed(1)}%)`;w.style.opacity=(p*(1-q)).toFixed(3);const bl=(1-p)*8+q*10;w.style.filter=bl>.3?`blur(${bl.toFixed(1)}px)`:'none'})}
function DRAW(root,t,a,d=.8,st=.05){root.querySelectorAll('path,rect,circle,line,polyline').forEach((e,k)=>{if(e.dataset.nod)return;const l=e.getTotalLength?e.getTotalLength():400;e.style.strokeDasharray=l;e.style.strokeDashoffset=(l*(1-io2(P(t,a+k*st,a+d+k*st)))).toFixed(1)})}
function pop(el,t,a,b,o={}){if(typeof el==='string')el=$(el);const p=o.d?o5(P(t,a,a+o.d)):(()=>{const x=P(t,a,a+.55);const c1=1.6,c3=c1+1;return x<=0?0:1+c3*Math.pow(x-1,3)+c1*Math.pow(x-1,2)})();const q=io2(P(t,b,b+(o.od||.35)));
 el.style.opacity=(Math.min(1,p)*(1-q)).toFixed(3);el.style.transform=`translate(${((o.x||0)*(1-Math.min(1,p))).toFixed(1)}px,${((o.y??30)*(1-Math.min(1,p))-q*(o.oy||20)).toFixed(1)}px) scale(${(L(o.s??.85,1,p)).toFixed(4)})`;return p}
const ICN={
 doc:`<rect x="24" y="14" width="72" height="92" rx="10"/><line x1="40" y1="40" x2="80" y2="40"/><line x1="40" y1="58" x2="80" y2="58"/><line class="c" x1="40" y1="76" x2="64" y2="76"/>`,
 book:`<path d="M60 34 C48 26 30 24 16 28 V92 C30 88 48 90 60 98 C72 90 90 88 104 92 V28 C90 24 72 26 60 34 Z"/><path class="c" d="M60 34 V98"/>`,
 cap:`<path d="M12 48 L60 28 L108 48 L60 68 Z"/><path d="M32 58 V80 C46 92 74 92 88 80 V58"/><path class="c" d="M108 48 V74"/>`,
 check:`<circle cx="60" cy="60" r="44"/><path class="c" d="M40 62 L54 76 L82 46"/>`,
 topic:`<line x1="18" y1="30" x2="80" y2="30"/><line x1="18" y1="46" x2="64" y2="46"/><line x1="18" y1="62" x2="52" y2="62"/><circle class="c" cx="72" cy="70" r="22"/><line class="c" x1="88" y1="86" x2="104" y2="102"/>`,
 method:`<rect x="16" y="18" width="34" height="24" rx="5"/><rect x="70" y="18" width="34" height="24" rx="5"/><rect class="c" x="43" y="78" width="34" height="24" rx="5"/><path d="M33 42 V60 H87 V42"/><line x1="60" y1="60" x2="60" y2="78"/>`,
 data:`<rect x="16" y="18" width="88" height="84" rx="8"/><line x1="16" y1="40" x2="104" y2="40"/><line x1="46" y1="18" x2="46" y2="102"/><line class="c" x1="62" y1="96" x2="62" y2="76"/><line class="c" x1="76" y1="96" x2="76" y2="66"/><line class="c" x1="90" y1="96" x2="90" y2="54"/>`,
 anal:`<polyline points="16,20 16,102 104,102"/><polyline class="c" points="26,84 48,62 64,72 96,34"/><circle class="c" cx="96" cy="34" r="6"/>`};
const icon=(k,sz,st='')=>`<svg class="ln" viewBox="0 0 120 120" width="${sz}" height="${sz}" style="${st}">${ICN[k]}</svg>`;
// ----- MG1: blank page, confusion
const SCRIB='M70 470 C 190 330, 380 600, 300 400 S 110 250, 260 210 S 530 300, 420 520 S 150 660, 300 610 S 540 520, 510 660';
// ----- MG2 cards / chips
const M2=[['book','dipahami,',5.12],['cap','dipelajari,',6.44],['check','diselesaikan.',7.88]];
const CHIPS=[['Jurnal',90,1360],['Teori',420,1330],['Kuesioner',700,1380],['Sampel',150,1470],['Variabel',480,1450],['Hipotesis',760,1490],['Referensi',60,1580],['Validitas',380,1570],['Revisi',700,1600],['Regresi',260,1680]];
// ----- MG3 stations
const MS=[{n:'01',pre:['Mulai','dari'],pt:[9.3,9.56],w:['menentukan','topik'],wt:[9.8,10.24],a:9.5,
  svg:`<rect x="110" y="150" width="480" height="110" rx="24"/><line x1="160" y1="192" x2="420" y2="192"/><line x1="160" y1="222" x2="330" y2="222"/>
   <rect id="t_hi" x="110" y="300" width="480" height="110" rx="24" data-nod="1" style="fill:#EAF0FF;stroke:none;opacity:0"/><rect class="c" x="110" y="300" width="480" height="110" rx="24"/><line x1="160" y1="342" x2="440" y2="342"/><line x1="160" y1="372" x2="360" y2="372"/>
   <rect x="110" y="450" width="480" height="110" rx="24"/><line x1="160" y1="492" x2="400" y2="492"/><line x1="160" y1="522" x2="300" y2="522"/>
   <g id="t_mag"><circle class="c" cx="0" cy="0" r="78" style="stroke-width:10"/><line class="c" x1="56" y1="56" x2="120" y2="120" style="stroke-width:14"/></g>`},
 {n:'02',w:['menyusun','metodologi'],wt:[11.28,11.58],a:11.3,
  svg:`<rect class="mb" x="80" y="130" width="210" height="130" rx="22"/><rect class="mb" x="410" y="130" width="210" height="130" rx="22"/><rect class="mb c" x="245" y="460" width="210" height="130" rx="22"/>
   <path d="M185 260 V360 H515 V260"/><path class="c" d="M350 360 V460"/><circle class="c" cx="350" cy="360" r="10"/>
   <line x1="120" y1="185" x2="250" y2="185"/><line x1="120" y1="215" x2="210" y2="215"/><line x1="450" y1="185" x2="580" y2="185"/><line x1="450" y1="215" x2="540" y2="215"/><line class="c" x1="285" y1="515" x2="415" y2="515"/><line class="c" x1="285" y1="545" x2="375" y2="545"/>`},
 {n:'03',w:['mengolah','data'],wt:[13.02,13.4],a:13.05,
  svg:`<polyline points="100,110 100,600 620,600"/><line x1="100" y1="480" x2="620" y2="480" style="stroke:#E2E8F0;stroke-dasharray:8 10"/><line x1="100" y1="360" x2="620" y2="360" style="stroke:#E2E8F0"/><line x1="100" y1="240" x2="620" y2="240" style="stroke:#E2E8F0"/>
   ${[180,260,220,340,300,420].map((h,i)=>`<rect class="bar" data-nod="1" data-h="${h}" x="${140+i*78}" y="600" width="52" height="0" rx="8" style="fill:${i%2?'#2453E8':'#8FB4FF'};stroke:none"/>`).join('')}
   <polyline class="c" points="166,430 244,350 322,390 400,270 478,310 556,190" style="stroke-width:5"/>`},
 {n:'04',pre:['hingga'],pt:[14.84],w:['memahami','hasil','analisis'],wt:[15.28,15.94,16.48],a:14.9,
  svg:`${[200,350,500].map((y,i)=>`<circle class="nd" cx="150" cy="${y}" r="50"/><line x1="200" y1="${y}" x2="${y===350?310:318}" y2="${350+(y-350)*.18}"/>`).join('')}
   <circle class="nd c" cx="370" cy="350" r="62"/><line class="c" x1="432" y1="350" x2="508" y2="350"/><polyline class="c" points="490,334 510,350 490,366"/><polyline points="300,${350-30} 318,${350-27} 306,${350-12}" style="display:none"/>
   <circle class="nd c" cx="572" cy="350" r="62"/><path id="a_ck" d="M542 352 L564 374 L604 330" style="stroke:#fff;stroke-width:12"/>
   <rect x="120" y="580" width="460" height="26" rx="13" style="stroke:#E2E8F0"/><rect id="a_pb" data-nod="1" x="120" y="580" width="0" height="26" rx="13" style="fill:#2453E8;stroke:none"/>`}];
// ----- MG4 orbit
const ORB=['topic','method','data','anal','book','cap','check'];
document.getElementById('mg').innerHTML=`
 <div class="ab" id="m1" style="left:0;top:0;width:1080px;height:1920px">
  <div class="ktx" id="m1a" style="top:290px;font:500 64px I;color:#475569">${kw(['Memulai','penelitian','itu'])}</div>
  <div class="ktx" id="m1b" style="top:378px;font:800 108px I;letter-spacing:-.035em">${kw(['tidak','selalu'])} ${kw(['mudah.'],'bl')}</div>
  <div class="ab" id="m1doc" style="left:250px;top:640px;width:580px;height:760px;background:#fff;border-radius:30px;box-shadow:0 40px 90px rgba(15,23,42,.14),0 0 0 1.5px rgba(15,23,42,.05)">
   <div class="ab" id="m1t" style="left:60px;top:70px;width:0;height:30px;border-radius:8px;background:#0F172A"></div>
   ${[0,1,2,3,4,5,6,7,8].map(i=>`<div class="ab m1l" style="left:60px;top:${150+i*56}px;width:0;height:16px;border-radius:8px;background:#E2E8F0" data-w="${[440,400,460,300,440,380,420,260,340][i]}"></div>`).join('')}
   <div class="ab" id="m1cur" style="left:60px;top:142px;width:5px;height:34px;background:#2453E8;border-radius:3px"></div>
   <svg class="ab" style="left:0;top:0" width="580" height="760"><path id="m1s" d="${SCRIB}" style="fill:none;stroke:#2453E8;stroke-width:9;stroke-linecap:round;stroke-linejoin:round"/></svg>
  </div>
  ${[[180,700,2.25],[860,820,2.55],[200,1250,2.85],[850,1300,3.1]].map((q,i)=>`<div class="ab qm" id="m1q${i}" style="left:${q[0]-55}px;top:${q[1]-55}px;width:110px;height:110px;border-radius:50%;background:#fff;box-shadow:0 14px 34px rgba(15,23,42,.14),0 0 0 3px #2453E8;display:flex;align-items:center;justify-content:center;font:800 64px I;color:#2453E8">?</div>`).join('')}
 </div>
 <div class="ab" id="m2" style="left:0;top:0;width:1080px;height:1920px">
  <div class="ktx" id="m2a" style="top:250px;font:600 66px I;color:#334155">${kw(['Ada','banyak','hal','yang','harus'])}</div>
  ${CHIPS.map((c,i)=>`<div class="ab chip" id="m2c${i}" style="left:${c[1]}px;top:${c[2]}px">${c[0]}</div>`).join('')}
  ${M2.map((m,i)=>`<div class="ab card" id="m2k${i}" style="left:150px;top:${450+i*280}px;width:780px;height:236px">
    <div class="ab" style="left:36px;top:38px;width:160px;height:160px;border-radius:44px;background:#EAF0FF;display:flex;align-items:center;justify-content:center" id="m2i${i}">${icon(m[0],112)}</div>
    <div class="ab" style="left:236px;top:66px;font:800 88px I;letter-spacing:-.03em;white-space:nowrap" id="m2w${i}">${m[1]}</div></div>`).join('')}
 </div>
 <div class="ab" id="m3" style="left:0;top:0;width:${1080*4}px;height:1920px">
  <svg class="ab" style="left:0;top:0" width="${1080*4}" height="1920"><path d="M300 1470 ${[0,1,2,3].map(i=>`Q ${i*1080+540+270} ${i%2?1400:1540} ${i*1080+540+540} 1470`).join(' ')}" style="fill:none;stroke:#CBD5E1;stroke-width:5;stroke-dasharray:4 16;stroke-linecap:round"/>
   <path id="m3p" d="M300 1470 ${[0,1,2,3].map(i=>`Q ${i*1080+540+270} ${i%2?1400:1540} ${i*1080+540+540} 1470`).join(' ')}" style="fill:none;stroke:#2453E8;stroke-width:7;stroke-linecap:round"/></svg>
  ${MS.map((s,i)=>`<div class="ab" style="left:${i*1080}px;top:0;width:1080px;height:1920px">
   ${s.pre?`<div class="ktx" id="m3pre${i}" style="top:205px;font:600 56px I;color:#64748B">${kw(s.pre)}</div>`:''}
   <div class="ktx mono2" id="m3n${i}" style="top:${s.pre?140:180}px">${s.n} / 04</div>
   <div class="ktx" id="m3w${i}" style="top:280px;font:800 ${s.w.length>2?82:96}px I;letter-spacing:-.035em">${kw(s.w.slice(0,-1))} ${kw(s.w.slice(-1),'bl')}</div>
   <div class="ab card" id="m3c${i}" style="left:190px;top:520px;width:700px;height:700px;border-radius:44px"><svg class="ln big" id="m3s${i}" viewBox="0 0 700 700" width="700" height="700">${s.svg}</svg></div>
   <div class="ab" id="m3d${i}" style="left:${540-16}px;top:${1470-16}px;width:32px;height:32px;border-radius:50%;background:#fff;box-shadow:0 0 0 6px #CBD5E1"></div></div>`).join('')}
 </div>
 <div class="ab" id="m4" style="left:0;top:0;width:1080px;height:1920px">
  <svg class="ab" style="left:40px;top:140px" width="1000" height="1000" viewBox="-500 -500 1000 1000"><circle id="m4r0" r="300" fill="none" stroke="#CBD5E1" stroke-width="3" stroke-dasharray="4 14"/><circle id="m4r1" r="400" fill="none" stroke="#E2E8F0" stroke-width="2"/></svg>
  <div class="ab" id="m4core" style="left:${540-120}px;top:${640-120}px;width:240px;height:240px;border-radius:50%;background:radial-gradient(circle at 40% 35%,#5B8CFF,#2453E8 60%,#1B3FB8);box-shadow:0 0 0 18px rgba(36,83,232,.12),0 30px 80px rgba(36,83,232,.45)"></div>
  ${ORB.map((k,i)=>`<div class="ab orb" id="m4n${i}" style="left:0;top:0;width:170px;height:170px">${icon(k,104)}</div>`).join('')}
  <div class="ktx" id="m4a" style="top:1060px;font:600 60px I;color:#334155">${kw(['Tapi','bagaimana','jika'])}</div>
  <div class="ktx" id="m4b" style="top:1136px;font:600 60px I;color:#334155">${kw(['semua'])} ${kw(['kebutuhan'],'bl')} ${kw(['itu'])}</div>
  <div class="ktx" id="m4c" style="top:1212px;font:600 60px I;color:#334155">${kw(['bisa','kamu','temukan','dalam'])}</div>
  <div class="ktx" id="m4d" style="top:1292px;font:800 118px I;letter-spacing:-.035em">${kw(['satu','ekosistem?'],'grad')}</div>
 </div>
 <div class="ab" id="m4x" style="left:540px;top:640px;width:0;height:0;border-radius:50%;background:#05060A"></div>`;
const M3K=[[9.05,-1],[9.42,0],[11.0,0],[11.3,1],[12.75,1],[13.05,2],[14.6,2],[14.9,3],[17.85,3]];
function camM3(t){for(let i=0;i<M3K.length-1;i++){const a=M3K[i],b=M3K[i+1];if(t<=b[0])return L(a[1],b[1],io3(P(t,a[0],b[0])))}return 3}
function mg(t){const on=t<25.75;$('#mg').style.display=on?'block':'none';if(!on)return;
 // MG1
 const m1=$('#m1');m1.style.display=t<4.0?'block':'none';if(t<4.0){KW('#m1a',t,[0,.64,1.22],3.55);KW('#m1b',t,[1.9,2.32,2.66],3.55);
  const d=$('#m1doc'),dp=o5(P(t,.05,.9)),dq=io2(P(t,3.55,3.95));d.style.opacity=(dp*(1-dq)).toFixed(3);d.style.transform=`translateY(${L(80,0,dp)-dq*120}px) rotate(${(L(-3,0,dp)+P(t,1.9,3.5)*2.5).toFixed(2)}deg) scale(${L(.94,1,dp)*L(1,.8,dq)})`;
  $('#m1t').style.width=(300*o3(P(t,.3,.7))).toFixed(1)+'px';let cx=60,cy=142;document.querySelectorAll('.m1l').forEach((e,i)=>{const a=.6+i*.13,p=io2(P(t,a,a+.18));e.style.width=(+e.dataset.w*p).toFixed(1)+'px';if(p>0){cx=60+(+e.dataset.w)*p+8;cy=150+i*56-9}});
  $('#m1cur').style.left=cx+'px';$('#m1cur').style.top=cy+'px';$('#m1cur').style.opacity=(Math.floor(t*3)%2===0?1:.15)*(1-P(t,1.9,2.1));
  const s=$('#m1s'),l=s.getTotalLength();s.style.strokeDasharray=l;s.style.strokeDashoffset=(l*(1-io2(P(t,1.95,3.3)))).toFixed(1);
  [2.25,2.55,2.85,3.1].forEach((a,i)=>{const e=$('#m1q'+i);pop(e,t,a,3.55);e.style.transform+=` rotate(${(Math.sin(t*2+i)*8).toFixed(1)}deg)`})}
 // MG2
 const m2=$('#m2');const in2=t>=3.7&&t<9.45;m2.style.display=in2?'block':'none';if(in2){const ex=io3(P(t,9.02,9.42));m2.style.transform=`translateX(${(-ex*1080).toFixed(1)}px)`;
  KW('#m2a',t,[3.88,4.0,4.38,4.66,4.88],99);
  CHIPS.forEach((c,i)=>{const e=$('#m2c'+i);pop(e,t,4.0+i*.09,99,{y:20});e.style.transform+=` translateY(${(Math.sin(t*.9+i)*8).toFixed(1)}px)`});
  M2.forEach((m,i)=>{const e=$('#m2k'+i);const p=o5(P(t,m[2]-.08,m[2]+.5));e.style.opacity=p.toFixed(3);e.style.transform=`translateX(${((1-p)*160).toFixed(1)}px) scale(${L(.92,1,p).toFixed(4)})`;
   const act=t<(i<2?M2[i+1][2]:99);e.style.boxShadow=act&&p>0?'0 30px 70px rgba(36,83,232,.22),0 0 0 3px #2453E8':'0 20px 50px rgba(15,23,42,.10),0 0 0 1.5px rgba(15,23,42,.05)';
   $('#m2w'+i).style.color=act?'#0F172A':'#94A3B8';DRAW($('#m2i'+i),t,m[2],.7,.08)})}
 // MG3
 const m3=$('#m3');const in3=t>=9.0&&t<17.95;m3.style.display=in3?'block':'none';if(in3){const c=camM3(t),c2=camM3(t+1/30),v=Math.abs(c2-c)*1080;const out=io2(P(t,17.5,17.95));
  m3.style.transform=`translateX(${(-c*1080).toFixed(1)}px)`;m3.style.filter=v>2?`url(#mbh)`:'none';$('#mbhg').setAttribute('stdDeviation',`${Math.min(36,v*.3).toFixed(1)} 0`);m3.style.opacity=(1-out).toFixed(3);
  const pp=$('#m3p'),pl=pp.getTotalLength();const prog=cl((c*1080+540-300+120*o3(P(t,9.4,9.9)))/(pl));pp.style.strokeDasharray=pl;pp.style.strokeDashoffset=(pl*(1-prog)).toFixed(1);
  MS.forEach((s,i)=>{const a=s.a;if(s.pre)KW('#m3pre'+i,t,s.pt,99);pop('#m3n'+i,t,a-.1,99,{y:14,d:.5});KW('#m3w'+i,t,s.wt,99);
   const cd=$('#m3c'+i);const p=o5(P(t,a,a+.8));cd.style.opacity=p.toFixed(3);cd.style.transform=`translateY(${((1-p)*80+Math.sin(t*.7+i)*6).toFixed(1)}px) scale(${L(.92,1,p).toFixed(4)})`;
   const sv=$('#m3s'+i);DRAW(sv,t,a+.15,.7,.045);const dd=$('#m3d'+i);const on=c>=i-.05;dd.style.background=on?'#2453E8':'#fff';dd.style.boxShadow=on?'0 0 0 8px rgba(36,83,232,.2)':'0 0 0 6px #CBD5E1';
   if(i===0){const m=sv.querySelector('#t_mag');const k=io3(P(t,9.9,10.5));m.setAttribute('transform',`translate(${L(560,500,k).toFixed(1)},${L(170,330,k).toFixed(1)})`);m.style.opacity=o3(P(t,9.6,9.9));sv.querySelector('#t_hi').style.opacity=o3(P(t,10.24,10.5)).toFixed(3)}
   if(i===1)sv.querySelectorAll('.mb').forEach((r,k)=>{r.style.fill=t>11.58+k*.25?(k===2?'#2453E8':'#EAF0FF'):'#fff'});
   if(i===2)sv.querySelectorAll('.bar').forEach((r,k)=>{const h=+r.dataset.h*o5(P(t,13.3+k*.1,13.9+k*.1));r.setAttribute('y',(600-h).toFixed(1));r.setAttribute('height',h.toFixed(1))});
   if(i===3){sv.querySelectorAll('.nd').forEach((r,k)=>{r.style.fill=t>15.3+k*.3?(k>=3?'#2453E8':'#EAF0FF'):'#fff'});const ck=sv.querySelector('#a_ck'),cl2=ck.getTotalLength();ck.style.strokeDasharray=cl2;ck.style.strokeDashoffset=(cl2*(1-io2(P(t,16.5,16.9)))).toFixed(1);
    sv.querySelector('#a_pb').setAttribute('width',(460*io2(P(t,15.0,16.5))).toFixed(1))}})}
 // MG4
 const m4=$('#m4');const in4=t>=17.6;m4.style.display=in4?'block':'none';$('#m4x').style.display=t>=24.9?'block':'none';if(in4){
  const rin=o5(P(t,17.7,18.8)),col=io3(P(t,23.6,24.9));const R=L(560,310,rin)*(1-col);const rot=(t-17.6)*14+col*140;
  ORB.forEach((k,i)=>{const n=$('#m4n'+i);const an=(i/ORB.length*360-90+rot)*Math.PI/180;const x=540+R*Math.cos(an),y=640+R*Math.sin(an)*.92;const s=L(.6,1,rin)*L(1,.2,col);
   n.style.transform=`translate(${(x-85).toFixed(1)}px,${(y-85).toFixed(1)}px) scale(${s.toFixed(3)})`;n.style.opacity=(rin*(1-P(t,24.6,24.9))).toFixed(3);DRAW(n,t,17.75+i*.08,.6,.03)});
  ['#m4r0','#m4r1'].forEach((r,i)=>{const e=$(r);e.setAttribute('transform',`rotate(${((i?-1:1)*(t-17.6)*10).toFixed(1)}) scale(${(L(1.2,1,rin)*L(1,.3,col)).toFixed(3)})`);e.style.opacity=(rin*(1-P(t,24.4,24.9))).toFixed(3)});
  const core=$('#m4core');core.style.transform=`scale(${(L(.3,.6,rin)+.05*Math.sin(t*3)+col*.55).toFixed(3)})`;core.style.opacity=rin.toFixed(3);
  KW('#m4a',t,[17.84,18.36,19.58],24.95);KW('#m4b',t,[20.12,20.58,21.16],24.95);KW('#m4c',t,[21.96,22.4,22.66,23.04],24.95);KW('#m4d',t,[23.58,23.96],25.1);
  const x=$('#m4x'),xr=1300*io3(P(t,24.95,25.7));x.style.width=x.style.height=(2*xr).toFixed(1)+'px';x.style.left=(540-xr).toFixed(1)+'px';x.style.top=(640-xr).toFixed(1)+'px';
  x.style.background=`rgb(${Math.round(L(36,5,P(t,25.0,25.6)))},${Math.round(L(83,6,P(t,25.0,25.6)))},${Math.round(L(232,10,P(t,25.0,25.6)))})`}}
