// Satu lembar panjang, kamera meluncur (STYLE_LOG): semua adegan ada di satu dunia vertikal, kamera bergerak
// menyusuri jalur putus-putus dari output merah sampai website. render(t) deterministik.
const TOTAL=39.6,NV='#1D1F3F',OR='#F0641E',RD='#D8342B',GR='#1E9A58';
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),sg=(t,a,d)=>d<=0?(t>=a?1:0):cl((t-a)/d),eo=p=>1-(1-p)**3,eio=p=>p<.5?4*p*p*p:1-(-2*p+2)**3/2,lp=(a,b,p)=>a+(b-a)*p,bk=p=>p<=0?0:p>=1?1:1+2.4*(p-1)**3+1.4*(p-1)**2;
const st=document.getElementById('st'),W0=document.createElement('div');W0.id='w';st.appendChild(W0);
const el=(p,c,css,h='')=>{const d=document.createElement('div');d.className='a '+c;d.style.cssText=css;d.innerHTML=h;p.appendChild(d);return d};
const T=(e,x,y,s=1)=>{e.style.transform=`translate(${x}px,${y}px) scale(${s})`},vis=(e,o)=>{e.style.opacity=o};
const card=(k,x,y,w,c='card')=>el(W0,c,`left:${x}px;top:${y}px;width:${w}px`,`<img src="${ASET[k]}">`);
const U=[],L=[];const up=f=>U.push(f);
// baris kata: tiap kata naik dari balik garis potong; o.off = waktu baris pergi
function W(x,y,sz,ws,o={}){const d=el(W0,'ln',`top:${y-sz*.8}px;font-size:${sz}px;color:${o.c||NV}`);d.innerHTML=ws.map(w=>`<span class="m"><span class="i ${w[2]||''}">${w[0]}</span></span>`).join('');
 const l={d,ws,o,sz,x,al:o.al||'c',sp:[...d.querySelectorAll('.i')]};L.push(l);return l}
const svgEl=(h)=>{const v=document.createElementNS('http://www.w3.org/2000/svg','svg');v.setAttribute('width',1080);v.setAttribute('height',15000);v.innerHTML=h;W0.appendChild(v);return v};

// ---------- jalur putus-putus yang menghubungkan semua adegan
const JALUR='M540 1330 C 140 1500 140 1700 300 1880 S 900 2700 700 3050 S 120 3200 140 3300 M 940 4700 C 1020 4850 900 4950 700 5000 M 540 5780 C 980 5900 980 6000 760 6080 M 540 6960 C 120 7050 140 7120 300 7140 M 540 7880 C 980 8000 960 8050 760 8080 M 540 9060 C 100 9100 100 9150 200 9180';
const jv=svgEl(`<defs><clipPath id="cj"><rect x="-50" y="0" width="1180" height="0"/></clipPath></defs><path d="${JALUR}" fill="none" stroke="#C9CCD8" stroke-width="6" stroke-dasharray="4 22" stroke-linecap="round" clip-path="url(#cj)"/>`),jr=jv.querySelector('rect');

// ---------- S1 output merah (0 - 3.4)
W(540,430,86,[['Data',0,'b'],['SmartPLS-mu',.54,'b']],{max:620});
W(540,590,170,[['merah?',1.42,'r']]);
const c1=card('outerM',130,650,820);
const hl=el(W0,'',`left:144px;top:1010px;width:792px;height:46px;border-radius:8px;background:rgba(216,52,43,.16);outline:4px solid ${RD};opacity:0`);
const cur=el(W0,'',`left:0;top:0;width:60px;height:80px`,`<svg viewBox="0 0 24 32" width="60" height="80" style="position:static"><path d="M2 2L2 26L8.5 20L13 30L17 28L12.6 18.5L21 18.5Z" fill="${NV}" stroke="#fff" stroke-width="1.8" stroke-linejoin="round"/></svg>`);
const tip=el(W0,'chip',`left:720px;top:880px;background:${NV};color:#fff;font-size:40px;height:66px`,'hapus?');
const tx=el(W0,'mid',`left:848px;top:868px;width:90px;height:90px;border-radius:50%;background:${OR};opacity:0`,`<svg viewBox="-10 -10 20 20" width="44" height="44" style="position:static"><path d="M-6-6L6 6M6-6L-6 6" stroke="#fff" stroke-width="3.6" stroke-linecap="round"/></svg>`);
W(540,1450,100,[['jangan',2.14,'b'],['asal',2.64,'b'],['hapus',3.0,'o']]);
up(t=>{const p=eo(sg(t,1.9,.45));T(cur,lp(980,700,p),lp(1380,1022,p));vis(cur,t>=1.85&&t<3.5?1:0);vis(hl,sg(t,2.2,.15));
 const q=bk(sg(t,2.3,.3));vis(tip,t>=2.3?1:0);tip.style.transform=`scale(${Math.max(.001,q)})`;const x=bk(sg(t,2.95,.28));vis(tx,t>=2.95?1:0);tx.style.transform=`scale(${Math.max(.001,x)})`;
 tip.style.opacity=t>=2.3?(t>=2.95?.45:1):0});

// ---------- S2 save + follow (3.7 - 6.9)
W(540,1960,110,[['save',3.74,'b'],['dulu,',3.98,'b']],{off:5.92});
W(540,1960,110,[['follow',6.18,'o'],['sekalian.',6.44,'b']],{max:720});
const bm=el(W0,'mid',`left:190px;top:2050px;width:300px;height:300px;border-radius:44px;background:#fff;box-shadow:18px 28px 50px rgba(29,31,63,.16)`,`<svg viewBox="-12 -14 24 28" width="150" height="176" style="position:static"><path d="M-8-11H8V12L0 6L-8 12Z" fill="#fff" stroke="${NV}" stroke-width="2.4" stroke-linejoin="round"/></svg>`),bmp=bm.querySelector('path');
const fw=el(W0,'mid',`left:590px;top:2050px;width:300px;height:300px;border-radius:44px;background:#fff;box-shadow:18px 28px 50px rgba(29,31,63,.16)`,`<svg viewBox="-14 -14 28 28" width="170" height="170" style="position:static"><circle cx="-3" cy="-5" r="5.2" fill="none" stroke="${NV}" stroke-width="2.4"/><path d="M-12 10C-12 3-8 1-3 1S6 3 6 10" fill="none" stroke="${NV}" stroke-width="2.4" stroke-linecap="round"/><path class="pl" d="M8-6H14M11-9V-3" stroke="${OR}" stroke-width="2.6" stroke-linecap="round"/><path class="ok" d="M7-6L10-3L15-9" fill="none" stroke="${OR}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" opacity="0"/></svg>`);
W(540,2490,64,[['nanti',4.26],['pas',4.94],['olah',5.12],['data',5.32],['kepakai',5.46,'b']],{off:5.98,max:720});
up(t=>{const a=bk(sg(t,3.6,.35)),b=bk(sg(t,3.75,.35));bm.style.transform=`translateY(${(1-a)*160}px) scale(${.6+.4*a})`;vis(bm,sg(t,3.6,.1));fw.style.transform=`translateY(${(1-b)*160}px) scale(${.6+.4*b})`;vis(fw,sg(t,3.75,.1));
 const f=t>=3.98;bmp.setAttribute('fill',f?OR:'#fff');bmp.setAttribute('stroke',f?OR:NV);bm.firstChild.style.transform=`scale(${1+.18*Math.sin(sg(t,3.98,.25)*Math.PI)})`;
 const k=t>=6.44;fw.querySelector('.pl').setAttribute('opacity',k?0:1);fw.querySelector('.ok').setAttribute('opacity',k?1:0);fw.style.boxShadow=k?`0 0 0 8px ${OR},18px 28px 50px rgba(29,31,63,.16)`:'18px 28px 50px rgba(29,31,63,.16)'});

// ---------- S3 penggaris loading (7.5 - 16.0)
const X=v=>140+800*v,RY=3800;
W(540,3290,84,[['Loading',7.56,'b'],['di',8.0],['bawah',8.18],['0,7',8.32,'o']],{off:13.3});
W(540,3410,84,[['belum',8.88],['tentu',9.42],['dibuang',9.82,'b']],{off:13.3});
W(540,3290,84,[['di',13.7],['bawah',13.84],['0,4',14.02,'r']],{max:660});
W(540,3410,84,[['baru',14.78],['umumnya',15.18],['dihapus',15.54,'b']],{max:620});
const zr=el(W0,'',`left:${X(0)}px;top:${RY-34}px;width:0;height:68px;border-radius:10px;background:rgba(216,52,43,.18)`),
 zg=el(W0,'',`left:${X(.7)}px;top:${RY-34}px;width:${X(1)-X(.7)}px;height:68px;border-radius:10px;background:rgba(30,154,88,.15);opacity:0`);
const rul=svgEl(`<path d="M${X(0)} ${RY}H${X(1)}" stroke="${NV}" stroke-width="8" stroke-linecap="round"/>`+[0,.4,.7,1].map(v=>`<path d="M${X(v)} ${RY-22}V${RY+22}" stroke="${NV}" stroke-width="6" stroke-linecap="round"/><text x="${X(v)}" y="${RY+82}" text-anchor="middle" font-family="SG" font-weight="700" font-size="50" fill="${v==.7?OR:v==.4?RD:NV}">${String(v).replace('.',',')}</text>`).join(''));
const TOK=[[.834,'PU12',80,7.62],[.789,'PU15',180,7.86],[.641,'PU16',80,8.1],[.419,'PU18',180,8.34],[.318,'PU17',80,8.58]];
const tok=TOK.map(([v,n,h,a])=>{const g=el(W0,'',`left:${X(v)-80}px;top:${RY-h-74}px;width:160px;height:${h+74}px`);const s=el(g,'',`left:78px;top:60px;width:4px;height:${h-6}px;background:${NV};opacity:.5`);
 const c=el(g,'chip',`left:0;top:0;width:160px;padding:0;background:#fff;border:4px solid ${v<.4?RD:v<.7?'#C8A23A':GR};color:${v<.7?RD:GR};box-shadow:8px 12px 22px rgba(29,31,63,.14)`,String(v).replace('0.',',').replace(/^,/,'0,'));return{g,c,v,a,h}});
// dua kartu syarat
W(540,4030,84,[['cek',10.58,'b'],['dulu',10.82,'b']],{off:13.3});
const gauge=(x,nm,th,lab,at)=>{const b=el(W0,'card',`left:${x}px;top:4100px;width:390px;height:390px;padding:0`);
 b.innerHTML=`<div class="a mid" style="left:0;right:0;top:34px;font-size:62px;font-weight:800;letter-spacing:-.04em">${nm}</div><svg viewBox="-120 -120 240 140" width="300" height="175" style="left:45px;top:118px"><path d="M-100 0A100 100 0 0 1 100 0" fill="none" stroke="#E4E6EE" stroke-width="22" stroke-linecap="round"/><path class="f" d="M-100 0A100 100 0 0 1 100 0" fill="none" stroke="${GR}" stroke-width="22" stroke-linecap="round" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="1"/><path class="n" d="M0 0L0-78" stroke="${NV}" stroke-width="8" stroke-linecap="round"/><circle r="12" fill="${NV}"/></svg><div class="a mid" style="left:0;right:0;top:300px;font-size:58px;font-weight:800;color:${GR}">${lab}</div>`;
 return{b,th,at}};
const G=[gauge(130,'AVE',.5,'≥ 0,50',11.04),gauge(560,'Reliabilitas',.7,'≥ 0,70',12.0)];G[1].b.firstChild.style.fontSize='50px';
const src=el(W0,'cap',`left:0;width:1080px;text-align:center;top:4530px`,'Acuan: Hair dkk. (2022)');
up(t=>{tok.forEach(k=>{const p=sg(t,k.a,.34),q=bk(p);vis(k.g,t>=k.a?1:0);let y=(1-eo(p))*-260,o=1;
  if(k.v<.4){const f=sg(t,15.5,.75);y+=900*f*f;o=1-sg(t,15.9,.35);k.g.style.transform=`translateY(${y}px) rotate(${18*f}deg)`}else k.g.style.transform=`translateY(${y}px)`;k.g.style.opacity=t>=k.a?o:0;
  k.c.style.boxShadow=(k.v>.4&&k.v<.7&&t>=8.88&&t<13.3)?`0 0 0 ${10*eo(sg(t,8.88,.3))}px rgba(200,162,58,.35),8px 12px 22px rgba(29,31,63,.14)`:'8px 12px 22px rgba(29,31,63,.14)'});
 zg.style.opacity=eo(sg(t,8.4,.4));zr.style.width=(X(.4)-X(0))*eo(sg(t,14.02,.5))+'px';
 G.forEach(g=>{const p=eo(sg(t,g.at,.55)),e=bk(sg(t,g.at-.25,.35));g.b.style.transform=`translateY(${(1-e)*120}px)`;vis(g.b,sg(t,g.at-.25,.12));g.b.querySelector('.f').style.strokeDashoffset=1-g.th*p;g.b.querySelector('.n').style.transform=`rotate(${lp(-90,-90+180*g.th,p)}deg)`});
 vis(src,sg(t,12.3,.3))});

// ---------- S4 hipotesis ditolak (16.7 - 23.2)
W(540,5070,104,[['Hipotesis',16.74,'b'],['ditolak?',17.38,'r']],{max:640});
const c4=card('hipM',200,5160,680);
const pc=el(W0,'',`left:666px;top:5300px;width:200px;height:560px;border-radius:12px;outline:6px solid ${RD};opacity:0`);
W(540,6090,84,[['cek',18.24,'b'],['dulu',18.5,'b'],['model',18.7],['pengukurannya',18.94,'o']]);
const c5=card('m_625',150,6170,780);
const ck=el(W0,'card',`left:250px;top:6700px;width:580px;padding:30px 40px`,['loading','AVE & reliabilitas','HTMT'].map((s,i)=>`<div style="display:flex;align-items:center;gap:26px;height:88px;font-size:52px;font-weight:700;letter-spacing:-.03em"><span class="bx mid" style="width:60px;height:60px;border-radius:14px;border:5px solid #C9CCD8"></span>${s}</div>`).join(''));
W(540,7110,84,[['udah',20.16],['beres,',20.32,'b']]);W(540,7250,84,[['tetep',20.94],['nggak',21.34],['signifikan?',21.46,'b']],{max:720});
const pv=el(W0,'chip',`left:340px;top:7310px;width:400px;height:120px;border-radius:60px;font-size:64px;background:#fff;border:6px solid ${RD};color:${RD}`,'p = 0,295');
W(540,7640,150,[['itu',22.42,'b'],['temuanmu.',22.66,'o']]);
up(t=>{vis(pc,t>=17.4?.35+.65*Math.abs(Math.sin((t-17.4)*4)):0);if(t>17.4+.8)pc.style.opacity=1;
 const a=eo(sg(t,19.85,.35));ck.style.transform=`translateY(${(1-a)*200}px)`;vis(ck,a);ck.querySelectorAll('.bx').forEach((b,i)=>{const on=t>=20.05+i*.25;b.style.background=on?GR:'#fff';b.style.borderColor=on?GR:'#C9CCD8';b.innerHTML=on?'<svg viewBox="-10 -10 20 20" width="40" height="40" style="position:static"><path d="M-6 0L-2 4L6-5" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>':''});
 const q=bk(sg(t,20.9,.35));vis(pv,t>=20.9?1:0);pv.style.transform=`scale(${Math.max(.001,q)})`;const n=sg(t,22.5,.4);pv.style.borderColor=n?NV:RD;pv.style.color=n?NV:RD;pv.style.background=n?'#EEF0F7':'#fff'});

// ---------- S5 tawaran (23.2 - 30.1)
W(540,8200,140,[['Mau',23.16,'b'],['dibantu?',24.18,'o']],{off:24.6});
W(540,8170,88,[['hasilmu',24.88,'b'],['sesuai',25.42]],{off:27.2});
W(540,8290,88,[['acuan',25.84,'b'],['statistik',26.1,'g']],{off:27.2});
const GC=[['outerH',110,8380,560,'loading ≥ 0,70',25.5],['htmtH',420,8520,560,'HTMT < 0,90',25.8],['vifO',250,8700,460,'VIF < 5',26.1]].map(([k,x,y,w,lab,a])=>{const c=card(k,x,y,w);const p=el(c,'chip',`right:-30px;bottom:-30px;background:${GR};color:#fff`,lab);return{c,a}});
W(540,9140,80,[['sampai',27.32],['hasil',27.64],['diterima',27.92,'b']],{max:740});
const rv=card('rev',120,9200,840);el(rv,'cap','left:4px;top:auto;bottom:-52px','Klien revisi olah data');
W(540,9560,80,[['dan',28.32],['tembus',28.66,'b'],['jurnal',29.16,'o'],['tertentu',29.4]]);
const pb=card('pub',200,9610,680);el(pb,'cap','left:4px;top:auto;bottom:-52px','Grup alumni PLS Warriors');
up(t=>{GC.forEach(g=>{const p=eo(sg(t,g.a-.2,.4));g.c.style.transform=`translateX(${(1-p)*700}px)`;vis(g.c,sg(t,g.a-.2,.1)*(1-sg(t,27.1,.3)));vis(g.c.lastChild,sg(t,g.a+.15,.2))});
 [[rv,27.6],[pb,28.9]].forEach(([c,a])=>{const p=bk(sg(t,a,.4));c.style.transform=`translateY(${(1-p)*90}px) scale(${.92+.08*cl(p)})`;vis(c,sg(t,a,.12))})});

// ---------- S6 testimoni (30.3 - 31.9)
W(540,10420,130,[['Testimoninya',30.34,'b']]);
W(540,10560,130,[['juga',30.98],['banyak',31.14,'o']]);
const TP=[...Array(8)].map((_,i)=>{const c=card('t'+(i+1),24+(i%4)*258,10640+(i>>2)*560,240,'card ph');return{c,a:30.3+i*.09}});
up(t=>TP.forEach(k=>{const p=bk(sg(t,k.a,.36));k.c.style.transform=`translateY(${(1-cl(p))*260}px) scale(${.85+.15*p})`;vis(k.c,sg(t,k.a,.1))}));

// ---------- S7 semua jenis model (31.9 - 34.6)
W(540,12125,96,[['semua',31.9,'b'],['jenis',32.3,'b'],['model',32.62,'o']]);
const MD=[['tam','TAM, 8 konstruk'],['second-order','Second order'],['mediasi','Mediasi banyak jalur'],['utaut2-moderasi','UTAUT2 + moderasi'],['tpb','TPB, 11 anteseden'],['kompleks','Belasan konstruk']].map(([k,n],i)=>{
 const x=60+(i%2)*490,y=12160+(i>>1)*420;const c=el(W0,'card',`left:${x}px;top:${y}px;width:470px;height:360px;padding:12px`,`<div style="width:100%;height:280px;border-radius:8px;background:#fff url(${ASET['m_'+k]}) center/contain no-repeat"></div><div class="a" style="left:18px;bottom:16px;font-size:36px;font-weight:700;letter-spacing:-.02em">${n}</div>`);return{c,a:31.95+i*.16}});
W(540,13420,84,[['bisa',32.9],['ResearchQ',33.54,'b'],['kerjakan',34.22,'b']]);
up(t=>MD.forEach(k=>{const p=eo(sg(t,k.a,.4));k.c.style.clipPath=`inset(0 ${100-100*p}% 0 0 round 18px)`;vis(k.c,t>=k.a?1:0)}));

// ---------- S8 ajakan (35.1 - 39.6)
W(540,13900,88,[['Caranya',35.16,'b'],['gampang,',35.52,'b']]);
// halaman link di bio (Linktree user), lalu tombol Official Website membuka website
const ph=el(W0,'card ph',`left:290px;top:13980px;width:500px;height:860px;overflow:hidden`,`<div style="width:100%;height:100%;border-radius:22px;overflow:hidden;position:relative;background:#fff"><img class="l1" src="${ASET.lt}" style="position:absolute;left:0;top:0;width:100%;border-radius:0"><img class="l2" src="${ASET.web}" style="position:absolute;left:0;top:0;width:100%;border-radius:0;opacity:0"></div>`),p1=ph.querySelector('.l1'),p2=ph.querySelector('.l2');
const lb=el(W0,'chip',`left:0;top:13950px;width:auto;background:${NV};color:#fff;height:96px;border-radius:48px;font-size:54px;padding:0 44px`,'link di bio');
const ring=el(W0,'',`left:306px;top:14368px;width:468px;height:96px;border-radius:48px;outline:7px solid ${OR};outline-offset:2px;opacity:0`);
const cu2=el(W0,'',`left:0;top:0;width:60px;height:80px`,cur.innerHTML);
W(540,14960,88,[['pilih',37.24],['Official',37.54,'o'],['Website',37.8,'o']]);
W(540,15060,56,[['@researchq.id',38.3,'b']],{c:'#7E8196'});
up(t=>{const a=eo(sg(t,35.0,.5));ph.style.transform=`translateY(${(1-a)*300}px)`;vis(ph,sg(t,35,.15));
 const b=bk(sg(t,36.2,.3));lb.style.left=(540-lb.offsetWidth/2)+'px';vis(lb,t>=36.2?1-sg(t,37.1,.25):0);lb.style.transform=`scale(${Math.max(.001,b)*(1-.08*Math.sin(sg(t,36.45,.18)*Math.PI))})`;
 const r=eo(sg(t,37.3,.3));vis(ring,r*(1-sg(t,38.15,.15)));ring.style.transform=`scale(${1.08-.08*r-.04*Math.sin(sg(t,37.98,.18)*Math.PI)})`;
 const w=eo(sg(t,38.15,.3));vis(p2,w);p2.style.transform=`translateY(${(1-w)*60}px)`;
 const m=eo(sg(t,35.9,.45)),n=eo(sg(t,37.35,.55));T(cu2,lp(lp(900,640,m),600,n),lp(lp(14500,13990,m),14400,n));vis(cu2,t>=35.85&&t<38.2?1:0)});

// ---------- kamera: [waktu tiba, pusat x, pusat y, zoom, lama gerak]; lama 0 = potong
const K=[[0,560,840,1.28,0],[1.5,540,900,1.0,.9],[2.5,560,975,1.03,.5],[3.72,540,2260,1.02,.42],[6.1,540,2260,1.05,2.3],[6.16,560,2240,1.12,0],[6.9,560,2240,1.14,.7],
 [7.5,540,3680,1.0,.5],[10.5,540,3700,1.02,2.6],[10.95,540,4120,1.0,.4],[13.2,540,4160,1.04,2],[13.65,490,3640,1.12,.42],[15.4,495,3680,1.13,1.6],
 [16.72,540,5420,1.0,.55],[18.1,600,5500,1.15,1.2],[18.5,540,6450,.98,0],[19.9,540,6600,1.0,1.2],[20.9,540,7400,1.0,.45],[23.0,540,7440,1.05,2],
 [23.16,540,8520,1.0,0],[24.7,540,8520,1.0,1.4],[24.86,540,8560,.98,0],[27.2,540,8580,1.0,1.9],[27.6,540,9420,1.0,.4],[30.2,540,9460,1.03,2.5],
 [30.34,540,10920,.8,0],[31.85,540,10900,.86,1.5],[31.9,540,12745,.86,0],[34.6,540,12752,.9,2.6],
 [35.1,540,14380,.9,0],[39.6,540,14420,.95,4.4]];
function cam(t){let [,x,y,z]=K[0];for(let i=1;i<K.length;i++){const k=K[i],p=k[4]?eio(sg(t,k[0]-k[4],k[4])):(t>=k[0]?1:0);x=lp(x,k[1],p);y=lp(y,k[2],p);z=lp(z,k[3],p)}return[x,y,z]}

window.ready=async()=>{for(const w of[500,600,700,800])await document.fonts.load(w+' 60px SG');await Promise.all([...document.images].map(i=>i.decode().catch(()=>0)));
 for(const l of L){const w=l.d.scrollWidth,mx=l.o.max||780,k=Math.min(1,mx/w);l.k=k;l.d.style.transformOrigin='0 0';l.d.style.transform=`scale(${k})`;l.d.style.left=(l.al=='c'?l.x-w*k/2:l.x)+'px'}
 const hd=el(st,'',`left:0;width:1080px;text-align:center;top:1500px;font-size:36px;font-weight:600;color:#9A9DB0`,'@researchq.id');window.HD=hd};
window.render=(t,log)=>{const[x,y,z]=cam(t);W0.style.transform=`translate(${540-x*z}px,${845-y*z}px) scale(${z})`;jr.setAttribute('height',Math.max(0,y+500));
 U.forEach(f=>f(t));vis(window.HD,(t>30.2&&t<34.7)||(t>10.9&&t<16.3)||t>35?0:1);
 for(const l of L){const off=l.o.off!=null&&t>=l.o.off;const g=off?eo(sg(t,l.o.off,.25)):0;const rr=l.d.getBoundingClientRect();l.e=cl((rr.bottom-170)/90)*cl((1560-rr.top)/90);l.d.style.opacity=(1-g)*l.e;l.sp.forEach((e,k)=>{const a=l.ws[k][1],q=eo(sg(t,a-.05,.32));e.style.transform=`translateY(${(1-q)*105}%)`})}
 if(!log)return;{const[x2,y2,z2]=cam(t+.1);if(Math.hypot(x2-x,y2-y)*z>12||Math.abs(z2-z)>.01)return[]}return L.filter(l=>l.e>.5&&l.ws.every(w=>t>w[1]+.35)&&!(l.o.off!=null&&t>=l.o.off)).map(l=>{const r=l.d.getBoundingClientRect();return{s:l.ws.map(w=>w[0]).join(' '),sz:Math.round(l.sz*l.k*z),x0:r.left,x1:r.right,y0:r.top+r.height*.1,y1:r.bottom-r.height*.12}}).filter(a=>a.y1>0&&a.y0<1920)};
