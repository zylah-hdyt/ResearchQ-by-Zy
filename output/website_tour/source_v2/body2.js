// ================= v2: built on real website recordings =================
const END=53.0;
const RF='../skill4/pj/recf/';
// key: [prefix, w, h, maxFrame, assistiveTouch]
const SRC={intro:['rec/intro/',1080,1920,921],home:['rec/home/',1080,1920,1415],carousel:['rec/carousel/',1080,1920,282],folders:['rec/folders/',1080,1920,428],
 aisys:['rec/aisys/',1080,1920,1601],katalog:['rec/katalog/',1080,1920,1268],booking:['rec/booking/',1080,1920,240],olah:['rec/olah/',1080,1920,1221],
 rec1:[RF+'rec1_',1080,1748,265,[982,270]],rec2:[RF+'rec2_',1080,1748,633,[982,270]],rec3:[RF+'rec3_',1080,1666,365,[982,398]],rec4:[RF+'rec4_',1080,1748,162,[982,270]]};
const fpath=(k,f)=>SRC[k][0]+String(Math.max(1,Math.min(SRC[k][3],Math.round(f)))).padStart(4,'0')+'.jpg';
function frameOf(segs,t){if(t<=segs[0][0])return segs[0][2];for(const s of segs)if(t<=s[1])return t<s[0]?s[2]:L(s[2],s[3],P(t,s[0],s[1]));return segs[segs.length-1][3]}
const SUBS=[];
function sub(id,key,segs,a,b,o={}){const W=o.W||1080,H=o.H||1920,s=SRC[key];SUBS.push({id,key,segs,a,b,tr:o.tr||'none'});
 let cov='';if(s[4]){const k=H/s[2],dw=s[1]*k,off=(W-dw)/2,cx=s[4][0]*k+off,cy=s[4][1]*k,r=60*k;
  cov=`<div class="cov" style="left:${(cx-r).toFixed(1)}px;top:${(cy-r).toFixed(1)}px;width:${(2*r).toFixed(1)}px;height:${(2*r).toFixed(1)}px"><img src="img/rq_logo.png"></div>`}
 return `<div class="sub" id="${id}" style="width:${W}px;height:${H}px"><img id="${id}_i" style="width:${W}px;height:${H}px;object-fit:cover;${o.z?`transform:scale(${o.z})`:''}">${cov}${o.extra||''}</div>`}
const SW=820,SH=1458,K=SW/1080;
const scr=(id,inner,st='')=>`<div class="scr" id="${id}" style="${st}">${inner}<div class="sweep" id="${id}_sw"></div><div class="gls"></div></div>`;
const hlb=(id,x0,y0,x1,y1,r=22)=>`<div class="hl" id="${id}" style="left:${(x0*K-4).toFixed(1)}px;top:${(y0*K-4).toFixed(1)}px;width:${((x1-x0)*K+8).toFixed(1)}px;height:${((y1-y0)*K+8).toFixed(1)}px;border-radius:${r}px"></div>`;
const SC={};function scene(id,a,b,html){$('#scenes').insertAdjacentHTML('beforeend',`<div class="scn" id="${id}">${html}</div>`);SC[id]=[a,b]}
const img=(f,st='')=>`<img src="img/${f}" style="${st}">`;
// screen motion helper: enter from below in 3D, exit options
function scrMove(el,t,a,b,o={}){const p=o5(P(t,a,a+(o.d||1.0)));const q=io2(P(t,b-(o.od||.4),b));const dr=(t-a);
 const ex=o.exit||'fade';let tx=0,ty=L(o.fy??340,0,p)-dr*(o.drift??10),tz=L(-420,0,p),rx=L(o.rx0??20,o.rx1??6,p),ry=(o.ry??-4)+Math.sin(t*.45)*1.6,sc=1,op=o3(P(t,a,a+.5)),bl=(1-p)*10;
 if(ex==='left'){tx=-q*1150}else if(ex==='push'){sc=L(1,1.45,q);tz+=q*120;rx*=1-q;ry*=1-q;op*=1-P(t,b-.12,b)}else{op*=1-q;bl+=q*14;tz-=q*260}
 if(o.zoom)sc*=o.zoom;
 el.style.transform=`translate3d(${tx.toFixed(1)}px,${ty.toFixed(1)}px,${tz.toFixed(1)}px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) scale(${sc.toFixed(4)})`;
 el.style.opacity=op.toFixed(3);el.style.filter=bl>.3?`blur(${bl.toFixed(1)}px)`:'none';
 if(ex==='left'){const v=Math.abs(io2(P(t+1/30,b-(o.od||.4),b))-q)*1150;if(v>2){$('#mbg').setAttribute('stdDeviation',`${Math.min(40,v*.35).toFixed(1)} 0`);el.style.filter='url(#mb)'}}}
const SCRST=`left:${(1080-SW)/2}px;top:420px;width:${SW}px;height:${SH}px`;
// ===== A: "Memulai penelitian itu tidak selalu mudah." — the site's own intro: BINGUNG MULAI RISET DARI MANA?
scene('SA',0,3.95,`<div class="ab" id="a_w" style="left:0;top:0;width:1080px;height:1920px;transform-origin:540px 900px">${sub('a0','intro',[[0,1.3,618,642],[1.3,3.95,642,656]],0,3.95,{z:1.07})}</div>`);
function F_SA(t){const e=io2(P(t,3.5,3.95));const w=$('#a_w');w.style.transform=`scale(${(L(1,1.06,io2(P(t,0,3.5)))*L(1,1.4,e)).toFixed(4)})`;w.style.filter=e>.01?`blur(${(e*26).toFixed(1)}px)`:'none';w.style.opacity=(1-e).toFixed(3)}
// ===== B: dipahami / dipelajari / diselesaikan
const BW=[['Dipahami.',5.12],['Dipelajari.',6.44],['Diselesaikan.',7.88]];
scene('SB',3.6,9.45,`<div class="p3" style="perspective:2200px;perspective-origin:540px 1000px">${scr('b_s',
  sub('b0','rec1',[[3.6,5.45,50,100]],3.6,5.45,{W:SW,H:SH})+sub('b1','home',[[5.12,6.75,796,836]],5.12,6.75,{W:SW,H:SH,tr:'up'})+
  sub('b2','home',[[6.44,8.2,733,776]],6.44,8.2,{W:SW,H:SH,tr:'up'})+sub('b3','olah',[[7.88,9.45,968,1012]],7.88,9.45,{W:SW,H:SH,tr:'up'}),SCRST)}</div>
 ${BW.map((w,i)=>`<div class="ktx" id="b_t${i}" style="top:${118+i*92}px;font:700 76px I">${kt(w[0])}</div>`).join('')}`);
function F_SB(t){scrMove($('#b_s'),t,3.65,9.4,{exit:'left',od:.42});
 BW.forEach((w,i)=>{KT('#b_t'+i,t,w[1]-.08,9.0,.05);const nx=i<2?BW[i+1][1]:99;$('#b_t'+i).style.color=t<nx?'#fff':'rgba(190,215,255,.32)'});
 sweep($('#b_s_sw'),t,4.0,1.1)}
// ===== C: the journey — topik / metodologi / data / analisis (real pages)
const ST=[['01 — Topik','Menentukan topik',sub('c0','folders',[[9.4,11.4,166,226]],9.0,11.6,{W:800,H:1422})],
 ['02 — Metodologi','Menyusun metodologi',sub('c1','folders',[[11.1,13.1,300,360]],11.0,13.3,{W:800,H:1422})],
 ['03 — Data','Mengolah data',sub('c2','intro',[[12.8,14.95,258,322]],12.7,15.1,{W:800,H:1422,z:1.07})],
 ['04 — Analisis','Memahami hasil analisis',sub('c3','intro',[[14.6,17.95,334,420]],14.5,17.95,{W:800,H:1422,z:1.07})]];
const SIN=[9.5,11.3,13.05,14.9];
scene('SC',9.0,17.95,`<div class="ab" id="c_tr" style="left:0;top:0;width:${1080*4}px;height:1920px">
 ${ST.map((s,i)=>`<div class="ab" style="left:${i*1080}px;top:0;width:1080px;height:1920px">
   <div class="ktx mono" id="c_l${i}" style="top:150px;font-size:28px">${s[0]}</div>
   <div class="ktx" id="c_h${i}" style="top:208px;font:700 72px I">${kt(s[1])}</div>
   <div class="scr" id="c_s${i}" style="left:140px;top:400px;width:800px;height:1422px">${s[2]}<div class="sweep" id="c_s${i}_sw"></div><div class="gls"></div></div></div>`).join('')}
 </div>`);
const CK=[[9.0,-1],[9.42,0],[11.0,0],[11.4,1],[12.7,1],[13.1,2],[14.5,2],[14.9,3],[17.95,3]];
function camC(t){for(let i=0;i<CK.length-1;i++){const a=CK[i],b=CK[i+1];if(t<=b[0])return L(a[1],b[1],io3(P(t,a[0],b[0])))}return 3}
function F_SC(t){const c=camC(t),c2=camC(t+1/30);const tr=$('#c_tr');const out=io2(P(t,17.55,17.95));
 tr.style.transform=`translateX(${(-c*1080).toFixed(1)}px)`;const v=Math.abs(c2-c)*1080;$('#mbg').setAttribute('stdDeviation',`${Math.min(40,v*.35).toFixed(1)} 0`);tr.style.filter=v>2?'url(#mb)':'none';
 $('#SC').style.opacity=(1-out).toFixed(3);$('#SC').style.transform=`scale(${L(1,.9,out)})`;
 ST.forEach((s,i)=>{const a=SIN[i];fx('#c_l'+i,t,a-.1,99,{y:16,bl:8});KT('#c_h'+i,t,a,99,.07);
  const sc=$('#c_s'+i);const d=c-i;sc.style.transform=`perspective(2000px) rotateY(${(-d*14).toFixed(2)}deg) translateY(${(Math.sin(t*.5+i)*6).toFixed(1)}px) scale(${L(.94,1,1-Math.min(1,Math.abs(d))).toFixed(4)})`;sweep($('#c_s'+i+'_sw'),t,a+.1,1)})}
// ===== D: one ecosystem — real hero with its service buttons
const BTN=[[56,1090,527,1208],[553,1090,1024,1208],[56,1245,527,1362],[553,1245,1024,1362],[56,1400,527,1517],[553,1400,1024,1517]];
scene('SD',17.6,25.45,`<div class="p3" style="perspective:2200px;perspective-origin:540px 1000px">${scr('d_s',
  sub('d0','home',[[17.6,21.4,36,36]],17.6,21.4,{W:SW,H:SH,extra:BTN.map((b,i)=>hlb('d_h'+i,...b,18)).join('')})+
  sub('d1','home',[[21.1,23.6,256,300]],21.1,23.6,{W:SW,H:SH,tr:'up'})+sub('d2','home',[[23.3,25.45,449,476]],23.3,25.45,{W:SW,H:SH,tr:'up'}),SCRST)}</div>
 <div class="ktx" id="d_t1" style="top:150px;font:300 54px I;color:#C9D6EA">${kt('Bagaimana jika semua kebutuhan')}</div>
 <div class="ktx" id="d_t2" style="top:226px;font:800 104px I">${kt('satu ekosistem?','grad')}</div>`);
function F_SD(t){scrMove($('#d_s'),t,17.65,25.4,{exit:'push',od:1.6,drift:6});
 BTN.forEach((b,i)=>{const a=18.45+i*.3;const e=$('#d_h'+i);e.style.opacity=(o3(P(t,a,a+.25))*(1-P(t,20.9,21.2))).toFixed(3);e.style.transform=`scale(${L(1.1,1,o3(P(t,a,a+.35))).toFixed(3)})`});
 KT('#d_t1',t,18.3,24.9,.08);KT('#d_t2',t,23.85,24.95,.12);sweep($('#d_s_sw'),t,20.4,1.1)}
// ===== E: "Inilah ResearchQ." — the site's own logo build
scene('SE',25.25,27.95,`<div class="ab" id="e_w" style="left:0;top:0;width:1080px;height:1920px;transform-origin:540px 960px">${sub('e0','intro',[[25.3,27.95,50,106]],25.25,27.95,{z:1.07})}</div>`);
function F_SE(t){const w=$('#e_w');const q=io2(P(t,27.7,27.95));w.style.transform=`scale(${(L(1.0,1.08,io2(P(t,25.3,27.9)))*L(1,1.25,q)).toFixed(4)})`;w.style.opacity=(o3(P(t,25.25,25.5))*(1-q)).toFixed(3);w.style.filter=q>.01?`blur(${(q*20).toFixed(1)}px)`:'none'}
// ===== F: 44 AI Research Skills
scene('SF',27.75,31.75,`<div class="ab" id="f_w" style="left:0;top:0;width:1080px;height:1920px;overflow:hidden"><div class="ab" id="f_in" style="left:0;top:0;width:1080px;height:1920px;transform-origin:0 0">${sub('f0','intro',[[27.75,29.9,176,238]],27.75,29.95)}</div>
  <div class="full" style="background:linear-gradient(180deg,rgba(4,6,12,0) 70%,rgba(4,6,12,.92) 88%)"></div>
  <div class="ktx" id="f_l" style="top:1690px;font:700 70px I">${kt('AI Research Skills','grad')}</div></div>
 <div class="p3" style="perspective:2200px;perspective-origin:540px 1000px">${scr('f_s',sub('f1','rec4',[[29.7,31.75,1,62]],29.6,31.75,{W:SW,H:SH}),SCRST)}</div>
 <div class="ktx mono" id="f_m" style="top:250px">44 skill · 9 sistem</div>`);
function F_SF(t){const fi=$('#f_in');const q=io2(P(t,29.55,29.95));fi.style.transform=`translate(${-109.2}px,${(-390-(t-27.75)*18).toFixed(1)}px) scale(${(1.2+(t-27.75)*.012).toFixed(4)})`;
 const w=$('#f_w');w.style.opacity=(o3(P(t,27.75,27.95))*(1-q)).toFixed(3);w.style.transform=`scale(${L(1,.86,q)})`;w.style.filter=q>.01?`blur(${(q*16).toFixed(1)}px)`:'none';
 KT('#f_l',t,29.1,29.5,.08);scrMove($('#f_s'),t,29.6,31.7,{d:.9});fx('#f_m',t,29.85,31.3,{y:14,bl:8});sweep($('#f_s_sw'),t,30.2,1)}
// ===== G: SPSS & SmartPLS — real service carousel
scene('SG',31.45,35.15,`<div class="p3" style="perspective:2200px;perspective-origin:540px 1000px">${scr('g_s',
  sub('g0','carousel',[[31.5,33.7,28,84]],31.45,33.7,{W:SW,H:SH})+sub('g1','carousel',[[33.4,35.15,176,226]],33.4,35.15,{W:SW,H:SH,tr:'left'}),SCRST)}</div>
 <div class="ab" id="g_h0" style="left:90px;top:200px;width:400px;display:flex;align-items:center;justify-content:center;gap:18px">${img('logo_spss.png','width:96px;height:96px;border-radius:50%;box-shadow:0 0 30px rgba(60,150,255,.5)')}<span style="font:700 58px I;letter-spacing:-.02em">SPSS</span></div>
 <div class="ab" id="g_h1" style="left:560px;top:200px;width:440px;display:flex;align-items:center;justify-content:center;gap:18px">${img('logo_pls.png','width:96px;height:96px;border-radius:50%;box-shadow:0 0 30px rgba(60,150,255,.5)')}<span style="font:700 58px I;letter-spacing:-.02em">SmartPLS</span></div>`);
function F_SG(t){scrMove($('#g_s'),t,31.5,35.1,{d:.9});fx('#g_h0',t,32.3,34.75,{y:24,bl:10});fx('#g_h1',t,33.4,34.75,{y:24,bl:10});
 const a0=o3(P(t,32.42,32.8))*(1-o3(P(t,33.35,33.7))),a1=o3(P(t,33.52,33.9));$('#g_h0').style.filter+=` brightness(${L(.55,1,Math.max(a0,t<32.42?1:0)).toFixed(2)})`;sweep($('#g_s_sw'),t,32.42,1);
 if(t>33.6){$('#g_h0').style.opacity=(parseFloat($('#g_h0').style.opacity)*.55).toFixed(3)}}
// ===== H/I: Practical Playbook + template (katalog)
scene('SH',34.95,38.2,`<div class="p3" style="perspective:2200px;perspective-origin:540px 1000px">${scr('h_s',
  sub('h0','katalog',[[35.0,36.75,788,836]],34.95,36.75,{W:SW,H:SH})+sub('h1','katalog',[[36.45,38.2,770,770]],36.45,38.2,{W:SW,H:SH,tr:'up',
   extra:`<div class="ab" id="i_ul" style="left:${(585*K).toFixed(1)}px;top:${(1014*K).toFixed(1)}px;height:5px;width:0;border-radius:3px;background:linear-gradient(90deg,#2F8CFF,#7FDBFF);box-shadow:0 0 14px rgba(79,195,255,.9)"></div>`}),SCRST)}</div>
 <div class="ktx" id="h_t" style="top:190px;font:700 80px I">${kt('Practical Playbook')}</div>
 <div class="ktx" id="i_t" style="top:190px;font:700 80px I">${kt('Template penelitian')}</div>`);
function F_SH(t){scrMove($('#h_s'),t,35.0,38.15,{d:.9,zoom:L(1,1.0,1)});const z=io2(P(t,36.6,38.0));$('#h1_i').style.transform=`scale(${L(1,1.22,z).toFixed(4)})`;$('#h1_i').style.transformOrigin='540px 1000px';
 const ul=$('#i_ul');ul.style.width=(io2(P(t,36.95,37.55))*(975-585)*K).toFixed(1)+'px';ul.style.transform=`scale(${L(1,1.22,z).toFixed(4)})`;ul.style.transformOrigin=`${(540*K-585*K).toFixed(1)}px ${(1000*K-1014*K).toFixed(1)}px`;
 KT('#h_t',t,35.15,36.4,.08);KT('#i_t',t,36.55,37.95,.08);sweep($('#h_s_sw'),t,35.3,1)}
// ===== J: Konsultasi & Mentoring (booking page)
const JB=[[255,650,825,760],[263,790,817,900]];
scene('SJ',37.95,41.2,`<div class="p3" style="perspective:2200px;perspective-origin:540px 1000px">${scr('j_s',
  sub('j0','booking',[[38.0,39.8,1,48]],37.95,39.8,{W:SW,H:SH})+sub('j1','booking',[[39.5,41.2,195,195]],39.5,41.2,{W:SW,H:SH,tr:'up',extra:JB.map((b,i)=>hlb('j_h'+i,...b,22)).join('')}),SCRST)}</div>
 <div class="ktx" id="j_t" style="top:190px;font:700 80px I">${kt('Konsultasi')} ${kt('& Mentoring','grad')}</div>`);
function F_SJ(t){scrMove($('#j_s'),t,38.0,41.15,{d:.9});const ws=$('#j_t').querySelectorAll('.w>span');
 ws.forEach((w,i)=>{const a=i===0?38.8:39.74+(i-1)*.08;const p=o5(P(t,a,a+.8)),q=io2(P(t,40.75,41.15));w.style.transform=`translateY(${((1-p)*105).toFixed(1)}%)`;w.style.opacity=(p*(1-q)).toFixed(3);w.style.filter=`blur(${((1-p)*10+q*12).toFixed(1)}px)`});$('#j_t').style.visibility='visible';
 [[0,39.78],[1,40.05]].forEach(([i,a])=>{const e=$('#j_h'+i);e.style.opacity=(o3(P(t,a,a+.3))).toFixed(3);e.style.transform=`scale(${L(1.12,1,o3(P(t,a,a+.4))).toFixed(3)})`});sweep($('#j_s_sw'),t,38.4,1.1)}
// ===== K: process wall — all recordings at once
const WALL=[['rec2',1],['aisys',640],['rec3',1],['olah',380],['katalog',60],['rec1',120],['home',1000],['carousel',96],['rec4',1]];
const KW=300,KH=533;
scene('SK',40.9,45.75,`<div class="p3" style="perspective:1700px;perspective-origin:540px 760px"><div class="ab" id="k_wall" style="left:${540-(3*KW+60)/2}px;top:${960-(3*KH+60)/2}px;width:${3*KW+60}px;height:${3*KH+60}px">
  ${WALL.map((w,i)=>`<div class="scr" style="left:${(i%3)*(KW+30)}px;top:${Math.floor(i/3)*(KH+30)+(i%3===1?-90:0)}px;width:${KW}px;height:${KH}px;border-radius:22px">${sub('k'+i,w[0],[[40.9,45.75,w[1],w[1]+145]],40.9,45.75,{W:KW,H:KH})}</div>`).join('')}</div></div>
 <div class="full" style="background:radial-gradient(1000px 470px at 50% 49%,rgba(4,6,12,.94),rgba(4,6,12,.72) 55%,rgba(4,6,12,.25) 90%),linear-gradient(180deg,rgba(4,6,12,.8),rgba(4,6,12,0) 25%,rgba(4,6,12,0) 75%,rgba(4,6,12,.85))"></div>
 <div class="ktx" id="k_t1" style="top:830px;font:300 54px I;color:#C9D6EA">${kt('Karena setiap penelitian membutuhkan')}</div>
 <div class="ktx" id="k_t2" style="top:912px;font:800 104px I">${kt('proses yang tepat.','grad')}</div>`);
function F_SK(t){const p=o5(P(t,40.95,42.3)),q=io2(P(t,45.3,45.75));const w=$('#k_wall');
 w.style.transform=`translate3d(0,${(L(320,0,p)-(t-41)*26).toFixed(1)}px,${(L(-520,-60,p)+(t-41)*36).toFixed(1)}px) rotateX(${L(46,30,p).toFixed(2)}deg) rotateZ(${L(-18,-11,p).toFixed(2)}deg)`;w.style.opacity=(p*(1-q)).toFixed(3);w.style.filter=`blur(${(q*12).toFixed(1)}px) brightness(.8)`;
 KT('#k_t1',t,41.1,45.25,.07);KT('#k_t2',t,43.55,45.25,.1)}
// ===== L0: "ResearchQ. Your Research Journey, Simplified." — the site's own wordmark, as a cinema strip
scene('SL0',45.3,49.5,`<div class="ab" id="l0_w" style="left:0;top:0;width:1080px;height:1920px"><div class="ab" id="l0_in" style="left:0;top:-120px;width:1080px;height:1920px;transform-origin:540px 1020px">${sub('l00','intro',[[45.35,47.1,488,548],[47.1,49.5,548,552]],45.3,49.5,{z:1.07})}</div></div>
 <div class="ab" id="l0_t" style="left:0;width:1080px;height:2px;background:linear-gradient(90deg,rgba(79,195,255,0),rgba(150,220,255,.9),rgba(79,195,255,0))"></div><div class="ab" id="l0_b" style="left:0;width:1080px;height:2px;background:linear-gradient(90deg,rgba(79,195,255,0),rgba(150,220,255,.9),rgba(79,195,255,0))"></div>`);
function F_SL0(t){const h=760*o5(P(t,45.35,46.1))*(1-io3(P(t,49.05,49.5)));const top=900-h/2;
 $('#l0_w').style.clipPath=`inset(${top.toFixed(1)}px 0 ${(1920-top-h).toFixed(1)}px 0)`;$('#l0_in').style.transform=`scale(${L(1.0,1.05,io2(P(t,45.3,49.5))).toFixed(4)})`;
 $('#l0_t').style.top=(top-2).toFixed(1)+'px';$('#l0_b').style.top=(top+h).toFixed(1)+'px';const lo=(h>4?1:0)*.9;$('#l0_t').style.opacity=lo;$('#l0_b').style.opacity=lo}
