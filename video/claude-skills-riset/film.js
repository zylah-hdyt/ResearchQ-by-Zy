// Layar terbelah (STYLE_LOG): panel kata di atas, baki abu di bawah, dipisah satu garis navy yang naik turun
// tiap adegan. Benda naik dari dasar baki dan pergi dengan masuk ke bawah garis. Kata rata kiri, kata kunci
// diberi blok oranye yang menyapu dari kiri. render(t) deterministik.
const TOTAL=60.5,NV='#1D1F3F',OR='#F0641E';
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),sg=(t,a,d)=>d<=0?(t>=a?1:0):cl((t-a)/d),eo=p=>1-(1-p)**3,eio=p=>p<.5?4*p*p*p:1-(-2*p+2)**3/2,lp=(a,b,p)=>a+(b-a)*p,bk=p=>p<=0?0:p>=1?1:1+2.2*(p-1)**3+1.2*(p-1)**2;
const st=document.getElementById('st');
const el=(p,c,css,h='')=>{const d=document.createElement('div');d.className='a '+c;d.style.cssText=css;d.innerHTML=h;p.appendChild(d);return d};
const tray=el(st,'','');tray.id='tray';const ti=el(tray,'','');ti.id='ti';
const gar=el(st,'','');gar.id='gar';const knob=el(gar,'','');knob.id='knob';
const vis=(e,o)=>{e.style.opacity=o};
const U=[],L=[],OBJ=[],up=f=>U.push(f);

// garis pembatas: [waktu mulai gerak, y]
const DK=[[0,820],[5.05,680],[9.25,560],[16.6,760],[19.5,600],[42.75,420],[51.8,560],[54.7,600],[56.25,560]];
function Dat(t){let y=DK[0][1];for(let i=1;i<DK.length;i++){const [a,v]=DK[i];if(t<a)break;const p=eio(sg(t,a,.5));y=lp(y,v,p)}return y}

// baris kata rata kiri. w=[teks, waktu, kelas]; kelas k = blok oranye di belakang kata
function Ln(x,y,sz,ws,o={}){const d=el(st,'ln',`left:${x}px;top:${y-sz*.82}px;font-size:${sz}px;color:${o.c||NV}`);
 d.innerHTML=ws.map(w=>`<span class="m">${/k/.test(w[2]||'')?'<span class="hb"></span>':''}<span class="i ${w[2]||''}">${w[0]}</span></span>`).join('');
 const l={d,ws,o,sz,sp:[...d.querySelectorAll('.i')],hb:[...d.querySelectorAll('.m')].map(m=>m.querySelector('.hb'))};L.push(l);return l}
function drawL(l,t){const a=l.ws[0][1],off=l.o.off??99;if(t<a-.01||t>=off+.3){l.d.style.opacity=0;return}
 const q=sg(t,off,.25);l.d.style.opacity=1-q;l.d.style.transform=`translateY(${-34*eo(q)}px)`;
 l.ws.forEach((w,i)=>{const p=eo(sg(t,w[1],.28)),s=l.sp[i];s.style.clipPath=`inset(-20% ${100-100*p}% -20% 0)`;s.style.opacity=.25+.75*p;s.style.transform=`translateX(${-12*(1-p)}px)`;
  if(l.hb[i]){const h=eo(sg(t,w[1]+.05,.24));l.hb[i].style.transform=`scaleX(${h})`;s.style.color=h>.55?'#fff':''}})}

// benda di baki: masuk dari bawah, pergi naik ke bawah garis
function Ob(css,h,a,b,o={}){const d=el(ti,o.c||'',css,h);OBJ.push(d);const y0=parseFloat(d.style.top)||0;
 up(t=>{if(t<a||t>b+.45){vis(d,0);return}const p=eo(sg(t,a,o.d||.45)),q=eio(sg(t,b,.42));vis(d,Math.min(sg(t,a,.2),1-q));
  d.style.transform=`translateY(${(1-p)*(o.dy||560)+q*160}px)${o.tr?' '+o.tr(t):''}`});return d}
const img=(k)=>`<img src="${ASET[k]}">`;
const MD={m_thumb:[900,876,405,371,127,74],n_present:[1198,1177,512,535,166,103],n_idea:[951,1180,442,538,166,103],n_wink:[858,1182,401,545,164,93]};
function Mas(pose,cx,yb,w,a,b){const [iw,ih,mx,my,mw,mh]=MD[pose],s=w/iw,h=ih*s,top=pose[0]=='m'?yb-h*.955:yb-h;
 const d=el(ti,'',`left:${cx-w/2}px;top:${top}px;width:${w}px;height:${h}px;z-index:3`,`<img src="${ASET['b_'+pose]}" style="position:absolute;left:0;top:0;width:100%"><img class="mo" src="${ASET['mo_'+pose]}" style="position:absolute;left:${mx*s}px;width:${mw*s}px;height:${mh*s}px;transform-origin:50% 0">`),mo=d.querySelector('.mo');OBJ.push(d);d.mas=1;

 up(t=>{if(t<a||t>b+.4){vis(d,0);return}vis(d,Math.min(sg(t,a,.25),1-sg(t,b,.3)));const p=eo(sg(t,a,.45)),q=eio(sg(t,b,.35));d.style.transform=`translateY(${(1-p)*h*.7+q*h}px) scaleY(${1+.008*Math.sin(t*2.6)})`;d.style.transformOrigin='50% 100%';
  const lv=ENV[Math.min(ENV.length-1,Math.floor(t*30))]||0,sy=[.12,.42,.72,1][lv];mo.style.top=(my*s+mh*s*.08*(1-sy))+'px';mo.style.transform=`scaleY(${sy})`})}

// tanda tangan kecil kanan atas, sepanjang video
const hand=Ln(920,268,32,[['@researchq.id',0,'s']]);hand.d.style.transform='translateX(-100%)';hand.right=1;

// ---------- A 0 - 5.05  judul sampai terbit
Ln(90,520,280,[['44',0,'o']],{off:5.0});
const cla=el(st,'',`left:620px;top:300px;width:230px;height:230px;z-index:5`,`<img src="${ASET.claude}" style="width:100%">`);
up(t=>{const p=bk(sg(t,.66,.4));vis(cla,t>=.66&&t<5.3?1-sg(t,5.0,.25):0);cla.style.transform=`scale(${Math.max(.01,p)}) rotate(0deg)`});
Ln(90,665,96,[['Claude',.68,'b'],['Skill',1.42,'k']],{off:5.0});
Ln(90,770,72,[['buat',1.74],['risetmu,',2.0,'b']],{off:5.0});
const rt=Ob(`left:0;top:0;width:1080px;height:1920px`,`<svg width="1080" height="1920"><line x1="170" y1="900" x2="910" y2="900" stroke="#D3D6E2" stroke-width="14" stroke-linecap="round"/><line class="f" x1="170" y1="900" x2="170" y2="900" stroke="${OR}" stroke-width="14" stroke-linecap="round"/>${[355,540,725].map(x=>`<circle cx="${x}" cy="900" r="10" fill="#fff" stroke="#C3C7D6" stroke-width="5"/>`).join('')}<circle cx="170" cy="900" r="34" fill="${NV}"/><circle class="e" cx="910" cy="900" r="34" fill="#fff" stroke="${NV}" stroke-width="8"/></svg>`,2.7,5.05,{d:.4});
rt.skip=1;const rf=rt.querySelector('.f'),re=rt.querySelector('.e');
const doc=el(ti,'',`left:0;top:0;width:72px;height:92px`,`<svg viewBox="-30 -38 60 76" width="72" height="91"><path d="M-22-32H10L24-18V32H-22Z" fill="#fff" stroke="${NV}" stroke-width="4" stroke-linejoin="round"/><path d="M10-32V-18H24" fill="none" stroke="${NV}" stroke-width="4"/><path d="M-12-6H14M-12 6H14M-12 18H4" stroke="${OR}" stroke-width="4" stroke-linecap="round"/></svg>`);
Ln(110,995,50,[['cari',2.94,'s'],['judul',3.18,'b']],{off:5.0});
Ln(640,995,50,[['artikel',4.04,'s'],['terbit',4.42,'b']],{off:5.0});
up(t=>{const p=eio(sg(t,3.18,1.24)),x=lp(170,910,p);rf.setAttribute('x2',x);re.setAttribute('fill',t>=4.42?OR:'#fff');re.setAttribute('stroke',t>=4.42?OR:NV);
 vis(doc,t>=3.0&&t<5.05?1:0);doc.style.transform=`translate(${x-36}px,${804-Math.abs(Math.sin(p*Math.PI*3))*8}px)`});

Mas('n_present',540,1920,900,.3,5.0);

// ---------- B 5.05 - 9.25  save + follow
Ln(90,430,110,[['Save',5.22,'k'],['dulu.',5.48,'b']],{off:9.2});
Ln(90,545,56,[['otak',6.04],['kita',6.26],['suka',6.42],['sok-sokan',6.62,'b']],{off:7.8});
Ln(90,615,56,[['bakal',7.22],['ingat.',7.46,'b']],{off:7.8});
Ln(90,580,88,[['Follow',8.08,'k'],['sekalian.',8.26,'b']],{off:9.2});
const sv=Ob(`left:230px;top:720px;width:260px;height:260px;border-radius:50px;background:#fff;box-shadow:24px 34px 60px rgba(29,31,63,.16)`,`<div class="a mid" style="inset:0"><svg viewBox="-12 -14 24 28" width="140" height="164" style="position:static"><path d="M-8-11H8V12L0 6L-8 12Z" fill="#fff" stroke="${NV}" stroke-width="2.4" stroke-linejoin="round"/></svg></div>`,5.1,9.25);
const fl=Ob(`left:590px;top:720px;width:260px;height:260px;border-radius:50px;background:#fff;box-shadow:24px 34px 60px rgba(29,31,63,.16)`,`<div class="a mid" style="inset:0"><svg viewBox="-14 -14 28 28" width="160" height="160" style="position:static"><circle cx="-3" cy="-5" r="5.2" fill="none" stroke="${NV}" stroke-width="2.4"/><path d="M-12 10C-12 3-8 1-3 1S6 3 6 10" fill="none" stroke="${NV}" stroke-width="2.4" stroke-linecap="round"/><path class="pl" d="M9-4V4M5 0H13" stroke="${OR}" stroke-width="2.6" stroke-linecap="round"/><path class="ok" d="M5.5 0L8.5 3L13.5-3" fill="none" stroke="${OR}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" opacity="0"/></svg></div>`,5.2,9.25);
up(t=>{const f=t>=5.48,p=sv.querySelector('path');p.setAttribute('fill',f?OR:'#fff');p.setAttribute('stroke',f?OR:NV);
 const k=t>=8.26;fl.querySelector('.pl').setAttribute('opacity',k?0:1);fl.querySelector('.ok').setAttribute('opacity',k?1:0);fl.style.background=k?'#FFF1E9':'#fff'});

Mas('m_thumb',540,1905,900,5.3,9.15);

// ---------- C 9.25 - 16.6  sembilan sistem
Ln(90,400,120,[['9',9.72,'k'],['sistem',9.94,'b']],{off:16.55});
const ST=[[10.86,'judul',11.45],[11.76,'BAB 1 sampai 3',12.75],[13.08,'olah data',13.78],[14.1,'latihan sidang',14.8],[15.12,'publikasi jurnal',16.55]];
ST.forEach(([a,s,b])=>Ln(90,520,68,s.split(' ').map((w,i)=>[w,a+i*.18,'o']),{off:b}));
const SY=[['GENESIS',4,'#1F4FD8',10.86],['CATALYST',5,'#15994A',11.76],['NEXUS',6,'#7B3FE4',13.08],['ORACLE',5,'#EE7420',14.1],['KERNEL',5,'#1E7BE0',16.0],['VERDICT',5,'#6A2FD0',16.0],['SPIRAL',4,'#DB3578',16.0],['VITALS',4,'#2F6DB5',16.0],['PRISM',6,'#D8342B',15.46]];
SY.forEach(([n,k,c,lit],i)=>{const x=96+(i%3)*282,y=640+Math.floor(i/3)*282;
 const d=Ob(`left:${x}px;top:${y}px;background:${c}`,`<b>${n}</b><span>${k} skill</span>`,9.6+i*.06,16.6,{c:'tile',tr:t=>{const on=t<10.86||t>=lit,s=1+.07*Math.sin(Math.PI*sg(t,lit,.3));return `scale(${s})`}});
 up(t=>{const on=t<10.86||t>=lit;d.style.filter=on?'none':'grayscale(1) opacity(.32)'})});

// ---------- D 16.6 - 19.5  yang kamu dapat setelahnya
Ln(90,380,88,[['Tapi',16.74],['yang',17.06],['bikin',17.16],['beda',17.34,'k']],{off:19.45});
Ln(90,520,72,[['yang',18.14],['kamu',18.14],['dapat',18.3,'b']],{off:19.45});
Ln(90,630,72,[['setelahnya.',18.66,'o']],{off:19.45});
[0,1,2,3].forEach(i=>Ob(`top:${850+i*150}px`,`<b>0${i+1}</b><div style="flex:1"><i style="width:${[70,52,62,44][i]}%"></i></div>`,16.95+i*.09,19.5,{c:'slot'}));

// penanda 01-04 di atas, 19.5 - 42.75
const TB=[19.72,27.18,31.62,38.52],tabs=TB.map((a,i)=>el(st,'tab',`left:${90+i*128}px`,'0'+(i+1)));
const tabBox=[];up(t=>{tabs.forEach((e,i)=>{const on=t>=19.5&&t<42.75;vis(e,on?1-sg(t,42.6,.2):0);const p=eo(sg(t,19.5+i*.06,.3));e.style.transform=`translateY(${(1-p)*24}px)`;
 const s=t>=TB[i]?(i<3&&t>=TB[i+1]?'done':'on'):'off';e.style.background=s=='on'?OR:s=='done'?NV:'#fff';e.style.color=s=='off'?'#A0A3B5':'#fff';e.style.boxShadow=s=='off'?'inset 0 0 0 3px #E0E2EA':'none'})});

// ---------- E 19.5 - 27.1  materi
Ln(90,420,96,[['Materinya',20.66,'b'],['lengkap.',20.98,'k']],{off:24.1});
Ln(90,400,64,[['plus',24.22],['panduan',24.4,'b'],['pakai',24.7],['Claude',24.94,'b']],{off:27.05});
Ln(90,490,64,[['dan',25.2],['panduan',25.44,'b'],['etika',25.86,'o'],['AI.',26.28,'o']],{off:27.05});
[8,7,6,5,4,3,2].forEach((n,j)=>Ob(`left:100px;top:650px;width:470px`,img('pg'+n),21.7,24.1,{c:'card',d:.4,tr:t=>{const p=eio(sg(t,22.0+j*.05,.5));return `translateX(${p*(7-j)*14}px) translateY(${p*(7-j)*-8}px)`}}));
Ob(`left:100px;top:650px;width:470px`,img('pg1'),21.7,24.1,{c:'card',d:.4});
const cnt=Ln(700,1060,150,[['68',22.2,'o']],{off:24.05});Ln(700,1140,52,[['halaman',23.26,'b']],{off:24.05});
up(t=>{cnt.sp[0].textContent=t<22.2?'1':String(Math.round(lp(1,68,eo(sg(t,22.2,.4)))))});
Ob(`left:90px;top:650px;width:620px`,img('guide'),24.25,27.1,{c:'card'});
Ob(`left:300px;top:1020px;width:620px`,img('etika'),25.45,27.1,{c:'card'});

// ---------- F 27.1 - 31.5  tutorial YouTube
Ln(90,420,88,[['Tutorial',27.86,'b'],['di',28.72],['YouTube',28.86,'k']],{off:31.45});
Ln(90,520,60,[['tinggal',30.22],['ikutin',30.54,'b'],['langkahnya.',30.86,'b']],{off:31.45});
const ch=Ob(`left:90px;top:660px;height:96px;display:flex;align-items:center;gap:22px`,`<img src="${ASET.youtube}" style="height:64px"><span style="font-size:52px;font-weight:800;letter-spacing:-.03em">NotYourLecture</span>`,29.0,31.5,{d:.35});
const yw=Ob(`left:160px;top:790px;width:760px;height:680px`,img('ytlist'),27.5,31.5,{c:'win'});
up(t=>{yw.firstChild.style.transform=`translateY(${-eio(sg(t,28.4,3.0))*460}px)`});

// ---------- G 31.5 - 38.4  grup komunitas
Ln(90,420,96,[['Grup',33.04,'b'],['komunitas.',33.24,'k']],{off:34.0});
Ln(90,400,76,[['Bingung',34.12,'b'],['atau',34.48],['error?',34.66,'b']],{off:38.35});
Ln(90,490,60,[['tanya,',35.24],['langsung',36.06],['diajarin',36.42,'k']],{off:38.35});
Ln(90,570,60,[['sampai',36.98],['bisa.',37.34,'o']],{off:38.35});
const kw=Ob(`left:160px;top:680px;width:760px;height:790px`,img('kom'),32.55,34.05,{c:'win'});
const ring=el(ti,'',`left:168px;top:1288px;width:744px;height:118px;border-radius:20px;border:6px solid ${OR};opacity:0`);
up(t=>{vis(ring,t>=33.5&&t<34.05?1:0)});
const sw=Ob(`left:160px;top:680px;width:760px;height:790px`,img('sup'),34.2,38.4,{c:'win'});
up(t=>{sw.firstChild.style.transform=`translateY(${-eio(sg(t,35.3,1.6))*385}px)`});

// ---------- H 38.4 - 42.75  update gratis
Ln(90,400,72,[['Sekali',39.2,'b'],['beli,',39.46,'b']],{off:42.7});
Ln(90,500,88,[['update',39.94,'b'],['gratis',40.66,'k']],{off:42.7});
Ln(90,580,56,[['berlaku',41.46],['selamanya.',41.92,'o']],{off:42.7});
const uw=Ob(`left:200px;top:700px;width:720px;height:770px`,img('upd'),39.0,42.75,{c:'win'});
up(t=>{uw.firstChild.style.transform=`translateY(${-eio(sg(t,40.0,2.6))*520}px)`});
const inf=Ob(`left:84px;top:740px;width:170px;height:170px;border-radius:50%;background:${NV};box-shadow:18px 26px 44px rgba(29,31,63,.2)`,`<div class="a mid" style="inset:0"><svg viewBox="-24 -12 48 24" width="110" height="55" style="position:static"><path d="M0 0C-6-8-18-8-18 0S-6 8 0 0S18-8 18 0S6 8 0 0Z" fill="none" stroke="#fff" stroke-width="4.5" stroke-linejoin="round"/></svg></div>`,41.4,42.75,{d:.35});

// ---------- I 42.75 - 51.8  crazy discount
Ln(90,350,76,[['Lagi',43.28],['ada',43.5],['crazy',43.64,'k'],['discount.',44.12,'k']],{off:45.0});
const po=Ob(`left:0;top:0;width:760px;transform-origin:0 0`,img('poster'),42.95,51.8,{c:'card'});
up(t=>{const p=eio(sg(t,44.55,.5)),w=lp(560,380,p),x=lp(260,90,p),y=lp(450,560,p);po.style.left=x+'px';po.style.top=y+'px';po.style.width=w+'px';const z=eio(sg(t,48.55,.45));po.firstChild.style.transformOrigin='0 78%';po.firstChild.style.transform=`scale(${1+.55*z})`});
const hm=Ob(`left:495px;top:880px;height:96px;border-radius:48px;background:${NV};color:#fff;display:flex;align-items:center;padding:0 26px;font-size:38px;font-weight:800;white-space:nowrap`,'hemat Rp4.406.000',50.15,51.8,{d:.35});
Ln(495,700,48,[['cuma',45.04]],{off:51.75});
Ln(495,800,76,[['Rp250.000',45.32,'o']],{off:51.75});
const dr=Ln(495,900,46,[['dari',46.34,'s'],['Rp4.656.000',47.5,'b']],{off:49.9});
Ln(495,970,40,[['total',46.62,'s'],['harga',46.86,'s'],['satuan',47.16,'s']],{off:49.9});
const sk=el(st,'',`left:0;top:0;height:6px;border-radius:3px;background:#D8342B;z-index:6;transform-origin:0 50%`);
up(t=>{const s=dr.sp[1],r=s.getBoundingClientRect(),p=eo(sg(t,48.1,.35));vis(sk,t>=48.1&&t<50.2?dr.d.style.opacity:0);sk.style.left=r.left+'px';sk.style.top=(r.top+r.height*.5)+'px';sk.style.width=r.width+'px';sk.style.transform=`scaleX(${p})`});
Ln(90,350,80,[['Hemat,',50.0,'b'],['tanpa',50.52],['perlu',50.8],['joki.',50.98,'k']],{off:51.75});

Mas('n_idea',860,1920,720,45.3,51.7);

// ---------- J 51.8 - 54.7  20 orang, 10 Januari
Ln(90,380,70,[['Khusus',51.94],['20',52.32,'k'],['orang',52.6,'b'],['tercepat,',52.82,'b']],{off:54.65});
Ln(90,490,64,[['sampai',53.46],['10',53.86,'o'],['Januari.',54.26,'o']],{off:54.65});
for(let i=0;i<20;i++){const x=110+(i%5)*166,y=650+Math.floor(i/5)*160;
 Ob(`left:${x}px;top:${y}px`,`<div class="a mid" style="inset:0"><svg viewBox="-14 -14 28 28" width="76" height="76" style="position:static"><circle cx="0" cy="-5" r="5.2" fill="${NV}"/><path d="M-10 11C-10 4-6 2 0 2S10 4 10 11Z" fill="${NV}"/></svg></div>`,52.3+i*.025,54.7,{c:'seat',d:.35})}
const bar=Ob(`left:110px;top:1330px;width:794px;height:20px;border-radius:10px;background:#DDE0EA`,`<div class="a" style="left:0;top:0;bottom:0;border-radius:10px;background:${OR};width:0"></div>`,53.3,54.7,{d:.3});
const bg=Ln(110,1430,44,[['berakhir',53.86,'s'],['10',53.86,'b'],['Januari',53.86,'b'],['2027',53.86,'b']],{off:54.65});
up(t=>{bar.firstChild.style.width=100*eo(sg(t,53.5,.5))+'%'});

// ---------- K 54.7 - 56.25  komen PROMO
Ln(90,420,110,[['Komen',54.82,'b'],['PROMO',55.66,'k']],{off:56.2});
const cm=Ob(`left:90px;top:560px;width:840px;height:140px;border-radius:70px;background:#fff;box-shadow:24px 34px 60px rgba(29,31,63,.15);display:flex;align-items:center;padding:0 24px 0 40px;gap:24px`,
 `<span class="ty" style="flex:1;font-size:56px;font-weight:800;letter-spacing:.02em"></span><div class="mid" style="width:96px;height:96px;border-radius:50%;background:#DDE0EA"><svg viewBox="-12 -12 24 24" width="48" height="48" style="position:static"><path d="M-8 0H7M1-6L7 0L1 6" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></div>`,54.85,56.25,{d:.35});
const cmRow=Ob(`left:90px;top:730px;width:840px;height:160px;display:flex;align-items:center;gap:26px`,`<div style="width:110px;height:110px;border-radius:50%;background:#DDE0EA"></div><div><div style="font-size:34px;color:#8A8DA3;font-weight:600">kamu</div><div style="font-size:60px;font-weight:800">PROMO</div></div>`,55.95,56.25,{d:.3,dy:-120});
up(t=>{const n=Math.round(cl((t-55.0)/.6)*5);cm.querySelector('.ty').textContent='PROMO'.slice(0,n)+(t<55.95&&Math.floor(t*4)%2?'|':'');cm.querySelector('.mid').style.background=t>=55.7?OR:'#DDE0EA';
 if(t>=55.95)cm.querySelector('.ty').textContent=''});

Mas('n_wink',840,1920,700,55.0,56.2);

// ---------- L 56.25 - 60.5  link, link di bio
Ln(90,380,72,[['Nanti',56.34],['aku',56.64],['kirim',56.74,'b'],['linknya.',56.98,'k']],{off:57.3});
Ln(90,380,64,[['Pastikan',57.6],['akun',58.14,'b'],['nggak',58.58],['private.',59.06,'k']],{});
Ln(90,490,48,[['atau',56.6,'s'],['lewat',56.6,'s'],['link',56.8,'b'],['di',56.8,'b'],['bio',56.8,'b']],{});
const ph=Ob(`left:110px;top:640px;width:500px;height:1000px;border-radius:64px;background:${NV};padding:14px;box-shadow:26px 36px 64px rgba(29,31,63,.2)`,
 `<div style="position:relative;width:100%;height:100%;border-radius:52px;overflow:hidden;background:#fff"><img class="p1" src="${ASET.lt}" style="position:absolute;left:0;top:0;width:100%"><img class="p2" src="${ASET.poster}" style="position:absolute;left:0;top:70px;width:100%;opacity:0"></div>`,56.3,60.5,{});
const bt=el(ti,'',`left:136px;top:1259px;width:448px;height:78px;border-radius:39px;border:7px solid ${OR};opacity:0`);
const cur=el(ti,'',`left:0;top:0;width:60px;height:80px`,`<svg viewBox="0 0 24 32" width="60" height="80" style="position:static"><path d="M2 2L2 26L8.5 20L13 30L17 28L12.6 18.5L21 18.5Z" fill="${NV}" stroke="#fff" stroke-width="1.8" stroke-linejoin="round"/></svg>`);
up(t=>{const r=bk(sg(t,56.95,.3));vis(bt,t>=56.95&&t<57.75?1:0);bt.style.transform=`scale(${.9+.1*r}) scale(${t>=57.35&&t<57.5?.96:1})`;
 const p=eio(sg(t,56.9,.45));vis(cur,t>=56.85&&t<57.9?1:0);cur.style.transform=`translate(${lp(700,424,p)}px,${lp(1500,1280,p)}px) scale(${t>=57.35&&t<57.5?.9:1})`;
 ph.querySelector('.p2').style.opacity=sg(t,57.65,.25);ph.querySelector('.p1').style.opacity=1-sg(t,57.65,.25)});

Mas('n_present',900,1920,720,56.4,61);

// ---------- render
function render(t,log){const d=0;tray.style.top=d+'px';ti.style.transform=`translateY(${-d}px)`;gar.style.display='none';
 for(const f of U)f(t);for(const l of L){if(l===hand){l.d.style.opacity=(t>=42.75&&t<51.8)?0:1;l.sp[0].style.opacity=1;continue}drawL(l,t)}
 // tanda tangan bergeser kalau ada penanda 01-04
 hand.d.style.top=(268-32*.82)+'px';
 if(!log)return;const out=[];for(const l of L){if(+l.d.style.opacity<.5)continue;const r=l.d.getBoundingClientRect();out.push({s:l.ws.map(w=>w[0]).join(' '),sz:l.sz,x0:r.left,x1:r.right,y0:r.top+l.sz*.12,y1:r.bottom-l.sz*.12})}
 tabs.forEach((e,i)=>{if(+e.style.opacity>.5){const r=e.getBoundingClientRect();out.push({s:'tab'+i,sz:34,x0:r.left,x1:r.right,y0:r.top,y1:r.bottom})}});
 for(const d of [...OBJ,doc,cla]){if(d.skip||+d.style.opacity<.5||getComputedStyle(d).opacity<.5)continue;const r=d.getBoundingClientRect(),k=d.mas?.08:0;out.push({s:'benda',obj:1,sz:99,x0:r.left,x1:r.right,y0:r.top+r.height*k,y1:r.bottom})}return out}
window.render=render;window.ready=()=>document.fonts.ready.then(()=>Promise.all([...document.images].map(i=>i.decode().catch(()=>0))));
