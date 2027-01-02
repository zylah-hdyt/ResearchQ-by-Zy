// ===== Flow UI (gaya V4): satu objek per adegan, adegan berikut sudah terlihat sebelum pindah =====
let b,g;
const cap=(b,lines,y,t1,s=66)=>gr(b,lines.map(l=>[{s},...l]),{y,h:400,in:'flow',t1,fw:740});
const pill=(b,y,html,t0,c='#10201E',fx='pop')=>el(b,`<span class="pl" style="color:${c};font-size:112px;padding:22px 54px">${html}</span>`,`left:0;top:${y}px;width:1080px;text-align:center`,t0,fx);
const TICK='<svg width="36" height="36" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const tick=(b,x,y,t0)=>el(b,`<div class="tk" style="left:0;top:0">${TICK}</div>`,`left:${x}px;top:${y}px;width:64px;height:64px`,t0,'pop');
function frame(b,x,y,w,h,title,t0,fx='up'){const e=el(b,`<div class="wf" style="left:0;top:0;width:${w}px;height:${h}px"><div class="bar"><span class="dot"></span><span class="dot"></span><span class="dot"></span><span style="margin-left:12px">${title}</span></div></div>`,`left:${x}px;top:${y}px;width:${w}px;height:${h}px`,t0,fx);e.dataset.penting='';return e.firstChild}
const into=(f,e)=>{f.appendChild(e);return e};
const fwin=(b,x,y,w,h,title,key,v,hl,t0)=>{const f=frame(b,x,y,w,h,title,t0);into(f,win(b,key,0,64,w,h-64,v,hl,-1));return f};
const frec=(b,x,y,w,h,title,set,seg,view,t0)=>{const f=frame(b,x,y,w,h,title,t0);into(f,rec(b,0,64,w,h-64,set,seg,view,-1));return f};
const cursor=(b,x,y,t0,tc)=>el(b,'<svg width="80" height="90" viewBox="0 0 24 26"><path d="M4 2l16 11-7 1.5L9 22z" fill="#10201E" stroke="#fff" stroke-width="1.5"/></svg>',`left:${x}px;top:${y}px;width:80px;height:90px`,'kf','kf',[[t0,180,240,1,0],[t0+.05,180,240,1,1],[tc-.12,0,0,1,1],[tc-.04,0,0,.85,1],[tc+.1,0,0,1,1],[tc+.6,0,0,1,1],[tc+.75,0,0,1,0]]);
// tombol yang berubah status saat diklik
function btn(b,y,a,bb,t0,tc,ca='#10201E',cb='#0F766E',fs=126){const e=el(b,`<span class="pl" style="font-size:${fs}px;padding:30px 70px;color:#fff;background:${ca}">${a}</span>`,`left:0;top:${y}px;width:1080px;text-align:center`,t0,'pop');
 const s=e.firstChild;X(b,t=>{const on=t>=tc;s.textContent=on?bb:a;s.style.background=on?cb:ca;const k=cl((t-tc)/.3);s.style.transform=k>0&&k<1?`scale(${1-.08*Math.sin(Math.PI*k)})`:''});return e}
// titik responden: n titik muncul berurutan mulai t0 selama d detik
function dots(b,cx,y,n,cols,t0,d,col){const w=cols*48-18;let h='';for(let i=0;i<n;i++)h+=`<i style="position:absolute;left:${(i%cols)*48}px;top:${Math.floor(i/cols)*48}px;width:30px;height:30px;border-radius:50%;background:${typeof col=='function'?col(i):col}"></i>`;
 const e=el(b,`<div style="position:relative;width:${w}px">${h}</div>`,`left:${cx-w/2}px;top:${y}px;width:${w}px;height:${Math.ceil(n/cols)*48}px`,-1,'none');const ds=[...e.firstChild.children];
 X(b,t=>{const k=n*cl((t-t0)/d);ds.forEach((q,i)=>{const a=cl(k-i);q.style.opacity=a;q.style.transform=`scale(${.4+.6*eo(a)})`})});return e}
const card=(b,y,h,html,t0,fx='up',x=170,w=740)=>el(b,`<div class="cd" style="left:0;top:0;width:${w}px;height:${h}px">${html}</div>`,`left:${x}px;top:${y}px;width:${w}px;height:${h}px`,t0,fx);

// 0 sampul: pertanyaan utuh sejak frame 0
b=bd(0,'A',{drift:.5});
gr(b,[[{s:100},['SmartPLS',-1],['bisa',-1]],[{s:100},['pakai',-1],['sampel',-1],['kecil?',-1,'r']]],{y:320,h:240,in:'flow'});
el(b,`<div class="hub" style="width:250px;height:250px;background:#fff"><img src="${L.spls}" alt="" style="width:72%"></div>`,'left:415px;top:640px;width:250px;height:250px',-1,'none');
el(b,'<span class="pl" style="font-size:112px;color:#E0412F;padding:22px 54px">n = 30?</span>','left:0;top:990px;width:1080px;text-align:center',-1,'none');
// 1 follow, save: tombol ditekan
b=bd(2.6,'B',{tr:'sheet'});btn(b,700,'Follow','Diikuti',2.62,3.62,'#FE2C55','#9AA6A4');cursor(b,760,800,2.7,3.62);
cap(b,[[['Tunggu',2.64],['dulu,',2.96]]],420,3.5);cap(b,[[['follow',3.52,1],['dan',4.02]]],420);
b=bd(4.2,'C',{tr:'iris',at:[540,760]});btn(b,700,'Save','Tersimpan',4.22,4.5);cursor(b,780,800,4.25,4.5);
cap(b,[[['save',4.24,1],['dulu',4.44]]],420,4.68);cap(b,[[['biar',4.70],['nggak',5.14],['salah',5.28,'r']]],420,5.52);cap(b,[[['pas',5.54],['nentuin',5.82],['sampel',6.10,1]]],420);
// 2 mitos: PLS ajaib, puluhan responden pasti aman
b=bd(7.16,'A',{tr:'fly',rect:[415,640,250,250]});
el(b,`<div class="hub" style="width:250px;height:250px;background:#fff"><img src="${L.spls}" alt="" style="width:72%"></div>`,'left:415px;top:420px;width:250px;height:250px',-1,'none');
pill(b,760,'PLS',7.2,'#0F766E').dataset.until=8.92;pill(b,760,'ajaib?',8.94,'#E0412F');
cap(b,[[['Banyak',7.2],['yang',7.58],['ngira',7.74]]],1000,7.96);cap(b,[[['PLS',7.98,1],['itu',8.74],['ajaib',8.94,'r']]],1000);
b=bd(9.6,'C',{tr:'up'});
gr(b,[[{s:150},['30',9.66,1,{cnt:[30,0]}]]],{y:300,h:170,in:'flow'});
el(b,'<div style="font-size:46px;font-weight:600;color:#55625F;text-align:center">responden</div>','left:0;top:480px;width:1080px',9.7,'up');
dots(b,540,580,30,6,9.7,.8,'#0F766E');
pill(b,1100,'aman?',10.8,'#10201E');
cap(b,[[['Sampel',9.66],['puluhan',10.04],['pun',10.30]]],1290,10.46);cap(b,[[['pasti',10.48],['aman',10.80,1]]],1290);
// 3 Hair dkk.: tidak ada metode yang ajaib
b=bd(11.6,'B',{tr:'sheet'});
card(b,330,190,'<b>Hair et al. (2022)</b><i>A Primer on PLS-SEM, 3rd ed.</i>',11.7);
pill(b,640,'Hair et al.',11.68,'#0F766E').dataset.until=13.0;
gr(b,[[{s:112},['nggak',13.02],['ada',13.22]],[{s:92},['metode',13.34],['yang',13.66],['punya',13.80]],[{s:120},['keajaiban',14.06,'r']]],{y:620,h:420,in:'flow'});
cap(b,[[['Kata',11.68],['Hair',11.86,1],['dan',12.06],['kawan-kawan,',12.20]]],1180,13.0);cap(b,[[['kayak',14.54],['gitu',14.68]]],1180);
// 4 sampel kecil wajar kalau populasinya kecil
b=bd(15.5,'A',{tr:'up'});
pill(b,320,'kecil',15.56,'#0F766E');
dots(b,540,560,24,6,15.6,.6,'#0F766E');
cap(b,[[['Sampel',15.56],['kecil',16.04,1],['masih',16.30],['wajar',16.50,1]]],1000,16.86);
cap(b,[[['kalau',16.88],['populasinya',17.06]],[['memang',17.54],['kecil,',17.70,1]]],1000);
b=bd(18.4,'C',{tr:'sheet'});
pill(b,320,'perusahaan',18.46,'#0F766E');
['PT A','PT B','PT C'].forEach((s,j)=>card(b,580,170,`<div style="text-align:center;padding-top:48px"><b style="font-size:54px">${s}</b></div>`,19.34+j*.12,'pop',170+j*260,220));
cap(b,[[['misalnya',18.46],['riset',18.90,1]],[['antarperusahaan',19.34,1]]],1000);
// 5 populasi beragam: responden bertambah
b=bd(20.6,'B',{tr:'up'});
pill(b,320,'beragam',20.62,'#0F766E').dataset.until=22.52;pill(b,320,'responden',22.54,'#E0412F');
dots(b,540,540,48,8,21.2,1.3,i=>['#0F766E','#E0412F','#C98A1B','#5B6B69'][i%4]);
cap(b,[[['Tapi',20.62],['makin',20.94],['beragam',21.26,1]],[['populasinya,',21.56]]],900,22.5);
cap(b,[[['makin',22.54],['banyak',22.84,1],['responden',23.04]],[['yang',23.54],['dibutuhin',23.66]]],900);
// 6 sampel kurang: pengaruh nyata tidak terdeteksi
b=bd(24.66,'C',{tr:'fly',rect:[320,540,440,340]});
pill(b,320,'kurang',24.70,'#E0412F');
el(b,'<div class="hub" style="width:190px;height:190px;border-radius:50%;font-size:80px">X</div>','left:170px;top:560px;width:190px;height:190px',24.8,'pop');
el(b,'<div class="hub" style="width:190px;height:190px;border-radius:50%;font-size:80px;background:#5B6B69">Y</div>','left:720px;top:560px;width:190px;height:190px',24.9,'pop');
{const a=el(b,'<div style="position:relative;width:340px;height:16px"><div class="ln" style="position:absolute;left:0;top:5px;height:6px;width:0;background:#10201E;border-radius:3px"></div></div>','left:370px;top:647px;width:340px;height:16px',-1,'none').firstChild.firstChild;
 X(b,t=>{a.style.width=320*eo(cl((t-26.0)/.5))+'px';a.style.opacity=t<27.88?1:1-.82*cl((t-27.88)/.4)})}
cap(b,[[['Kalau',24.70],['sampelnya',25.00],['kurang,',25.32,'r']]],900,25.98);cap(b,[[['pengaruh',26.00],['yang',26.34],['sebenarnya',26.46]],[['ada',26.88,1]]],900,27.18);
cap(b,[[['bisa',27.20],['nggak',27.60],['kedeteksi',27.78,'r']]],900);
b=bd(28.26,'A',{tr:'up'});
pill(b,560,'hasilnya',28.28,'#10201E').dataset.until=29.72;
gr(b,[[{s:112},['nggak',29.74,'r']],[{s:112},['signifikan',29.84,'r']]],{y:520,h:280,in:'flow'});
cap(b,[[['Hasilnya',28.28],['kelihatan',29.26]]],330);
// 7 hitung dulu: G*Power
b=bd(30.7,'B',{tr:'iris',at:[540,760]});
pill(b,320,'hitung',30.78,'#0F766E');
gr(b,[[{s:130},['G*Power',32.54,1]]],{y:620,h:160,in:'flow'});
cap(b,[[['Jadi',30.78],['hitung',31.24,1],['dulu,',31.48]]],1000,31.96);cap(b,[[['misalnya',31.98],['pakai',32.32],['G*Power',32.54,1]]],1000);
b=bd(33.58,'C',{tr:'sheet'});
card(b,300,430,`<div style="padding:10px 10px 0">${[['Prediktor','4',34.34],['Effect size','f² 0,15 · sedang',35.44],['α · power','0,05 · 0,80',35.9]].map(([k,v])=>`<div style="display:flex;justify-content:space-between;align-items:center;height:118px;border-bottom:2px solid #E6ECEB;font-size:46px;font-weight:600;color:#55625F"><span>${k}</span><b style="font-family:PJ;font-weight:800;color:#10201E;font-size:52px">${v}</b></div>`).join('')}</div>`,33.62);
gr(b,[[{s:150},['n',-1],['=',-1],['?',-1]]],{y:790,h:170,in:'flow',t1:37.04});
gr(b,[[{s:150},['n',37.06],['=',37.06],['85',37.06,1,{cnt:[85,0]}]]],{y:790,h:170,in:'flow'});
cap(b,[[['Contoh,',33.62],['4',34.34,1],['prediktor',34.58]]],1230,35.2);cap(b,[[['dengan',35.22],['effect',35.44],['size',35.74],['sedang,',35.90,1]]],1230,36.54);
cap(b,[[['minimalnya',36.56],['85',37.06,1],['responden',37.42]]],1230);
// 8 praktik di SmartPLS 4 Pro, belum terpasang
b=bd(38.82,'A',{tr:'fly',rect:[170,790,740,170]});
el(b,`<div class="hub" style="width:230px;height:230px;background:#fff"><img src="${L.spls}" alt="" style="width:72%"></div>`,'left:425px;top:300px;width:230px;height:230px',38.86,'pop');
gr(b,[[{s:112},['SmartPLS',38.9],['4',38.95,1]]],{y:580,h:140,in:'flow'});
el(b,'<div style="font-size:48px;font-weight:600;color:#55625F;text-align:center">Professional</div>','left:0;top:730px;width:1080px',40.6,'up');
gr(b,[[{s:112},['belum',41.16,'r']],[{s:112},['terpasang?',41.32,'r']]],{y:840,h:280,in:'flow'});
cap(b,[[['Mau',38.86],['langsung',39.12],['praktik',39.34,1]]],1200,39.7);cap(b,[[['di',39.72],['SmartPLS',39.86],['4',40.42],['Pro,',40.60,1]]],1200,40.84);cap(b,[[['tapi',40.86]]],1200);
// 9 ResearchQ bantu instalasi
b=bd(42.2,'B',{tr:'up'});
gr(b,[[{s:112},['ResearchQ',42.24,1]]],{y:320,h:140,in:'flow'});
{const c=card(b,560,230,'<b style="font-size:48px">Instalasi SmartPLS</b><div style="position:relative;margin-top:40px;height:28px;border-radius:14px;background:#E6ECEB"><div class="fill" style="position:absolute;left:0;top:0;height:28px;border-radius:14px;background:#0F766E;width:0"></div></div>',42.3);
 const f=c.querySelector('.fill');X(b,t=>{f.style.width=660*eo(cl((t-42.6)/.95))+'px'})}
tick(b,860,530,43.6);
cap(b,[[['ResearchQ',42.24,1],['bisa',42.94],['bantu',43.16]],[['instalasinya',43.52,1]]],900);
// 10 CTA: link di bio, tombol Official Website ditekan
b=bd(44.56,'C',{tr:'iris',at:[540,900]});
pill(b,300,'link di bio',44.6,'#0F766E');
g=frame(b,190,520,700,640,'lynk.id/resq',44.66,'up');
into(g,el(b,'<div style="width:700px;text-align:center;padding-top:110px"><div class="pl" style="background:#0F766E;color:#fff;font-size:56px">Official Website</div><div class="pl" style="margin-top:40px;font-size:46px;color:#55625F">Ebook &amp; Software</div></div>','left:0;top:64px;width:700px','-1','none'));
cursor(b,700,720,45.3,46.14);
cap(b,[[['Cek',44.60],['link',44.82],['di',45.00],['bio,',45.12,1]]],1230,45.66);cap(b,[[['pilih',45.68],['official',45.92],['website',46.14,1]]],1230);
