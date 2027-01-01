// "Grafik titik hidup": satu grafik, 85 titik yang sama dari awal sampai akhir. render(t) deterministik.
const W=1080,H=1920,NAVY='#1D1F3F',OR='#F0641E',MUT='#70728A',SKY='#8FA6DE',PEACH='#F8B68F',BG='#FBFBFA',PALE='#D9DCE8';
const N=85,TOTAL=46.8;
let seed=0;const rnd=()=>{seed=(seed+0x6D2B79F5)|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const gau=()=>Math.sqrt(-2*Math.log(rnd()||1e-9))*Math.cos(6.28318*rnd());
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),eo=p=>1-(1-p)**3,eio=p=>p<.5?4*p*p*p:1-(-2*p+2)**3/2,lerp=(a,b,p)=>a+(b-a)*p;
const seg=(t,a,d)=>clamp((t-a)/d);
// ---------- data ilustrasi: hubungan lemah-sedang; 8 titik pertama belum cukup untuk melihatnya
function fit(P){const n=P.length,mx=P.reduce((s,p)=>s+p[0],0)/n,my=P.reduce((s,p)=>s+p[1],0)/n;let sxx=0,sxy=0,syy=0;for(const[x,y]of P){sxx+=(x-mx)**2;sxy+=(x-mx)*(y-my);syy+=(y-my)**2}
 const b=sxy/sxx,a=my-b*mx,sse=syy-b*sxy,se=Math.sqrt(sse/(n-2)),r=sxy/Math.sqrt(sxx*syy),T=b/(se/Math.sqrt(sxx)),tc=n<12?2.447:1.989;return{n,a,b,r,T,tc,sig:Math.abs(T)>tc,band:x=>tc*se*Math.sqrt(1/n+(x-mx)**2/sxx)}}
let D,F8,F85;for(let s=1;s<9000;s++){seed=s;D=Array.from({length:N},()=>{const x=clamp(gau(),-2,2);return[x,clamp(.40*x+.92*gau(),-2.3,2.3)]});F85=fit(D);F8=fit(D.slice(0,8));
 const wide=Math.max(...D.slice(0,8).map(d=>d[0]))-Math.min(...D.slice(0,8).map(d=>d[0]));
 if(F85.r>.36&&F85.r<.40&&F8.b>.05&&F8.b<.3&&Math.abs(F8.T)<1&&wide>2.7&&F8.band(-1.8)<2.4&&F8.band(1.8)<2.4)break}
window.STAT={F8:{r:F8.r,T:F8.T,sig:F8.sig},F85:{r:F85.r,T:F85.T,sig:F85.sig}};
const CX=520,CY=1010,SX=178,SY=150,px=x=>CX+x*SX,py=y=>CY-y*SY;
// ---------- susunan titik: f(i,t) -> {x,y,r,c,s(0 bulat..1 kotak)}
const off=i=>({x:500,y:1000,r:0,c:NAVY,s:0}),S=(x,y,r,c=NAVY,s=0)=>({x,y,r,c,s});
const hash=i=>{const v=Math.sin(i*127.1+3.7)*43758.5453;return v-Math.floor(v)};
const scat=(n,c,r=19)=>i=>i<n?S(px(D[i][0]),py(D[i][1]),r,c):off(i);
// bentuk dari titik
const plus=(()=>{const P=[];for(let k=0;k<11;k++)for(let m=-1;m<=1;m++){P.push([(k-5)*48,m*48]);if(Math.abs(k-5)>1)P.push([m*48,(k-5)*48])}return P})();
const book=(()=>{const P=[];for(let r=0;r<11;r++)for(let c=0;c<7;c++){const d=Math.abs(c-3);if(r>=8&&d<r-7)continue;P.push([(c-3)*52,(r-5)*52])}return P})();
const shape=(P,x,y,r,c)=>i=>i<P.length?S(x+P[i][0],y+P[i][1],r,c):off(i);
const tens=i=>i<30?S(280+Math.floor(i/10)*220,1330-(i%10)*62,26,i<30?NAVY:OR):off(i);
const fall=i=>i<30?S(122+(i%15)*54+(i>14?22:0),i>14?1314:1358,24,i%4?MUT:SKY):off(i);
// perusahaan: jendela gedung, 6 gedung
const GED=[[120,6],[256,9],[392,5],[528,9],[664,7],[800,6]];
const firm=(()=>{const P=[];GED.forEach(([x,f],g)=>{for(let r=0;r<Math.ceil(f/1);r++)for(let c=0;c<2;c++)P.push([x+30+c*52,1290-r*56,g])});return P})();
const kota=i=>i<firm.length?S(firm[i][0],firm[i][1],17,firm[i][2]%2?OR:NAVY,1):off(i);
const SMALLP=Array.from({length:24},(_,i)=>[290+(i%6)*84+(Math.floor(i/6)%2)*10,880+Math.floor(i/6)*92]);
const kecil=i=>i<24?S(SMALLP[i][0],SMALLP[i][1],27,i%24<16?OR:PALE):off(i);
// populasi beragam: kerumunan luas (titik utama + latar)
const rag=(i,all)=>{const g=Math.floor(i/15),k=i%15;return S(96+k*58+(g%2)*24,374+g*52+(hash(i)-.5)*16,10+hash(i+9)*17,[NAVY,OR,SKY,PEACH,MUT][Math.floor(hash(i*3+1)*5)],hash(i*7)>.55?1:0)};
const ragam=i=>rag(i*2);const CROWD=170;
// 4 prediktor: 4 gugus -> 1 hasil
const mod=i=>{if(i>=60)return off(i);const g=Math.floor(i/12),k=i%12,a=k*2.39996,R=17*Math.sqrt(k+.4),c=g<4?[200,390+g*165]:[760,637];return S(c[0]+R*Math.cos(a),c[1]+R*Math.sin(a),11,g<4?NAVY:OR)};
// layar komputer dari titik
const LAY=(()=>{const P=[],w=640,h=430,x0=180,y0=700;for(let k=0;k<=16;k++){P.push([x0+k*w/16,y0]);P.push([x0+k*w/16,y0+h])}for(let k=1;k<11;k++){P.push([x0,y0+k*h/11]);P.push([x0+w,y0+k*h/11])}for(let k=0;k<3;k++){P.push([470,1172+k*38]);P.push([530,1172+k*38])}for(let k=0;k<11;k++)P.push([500+(k-5)*34,1290]);return P})();
const PROG=14;const layar=i=>{const e=i-LAY.length;return i<LAY.length?S(LAY[i][0],LAY[i][1],13,NAVY):e<PROG?S(292+e*32,1062,11,PALE):off(i)};
const pasang=i=>{const s=layar(i),e=i-LAY.length;return s};
// tombol dari titik
const TB=(()=>{const P=[],n=N,w=700,h=150,r=75,x0=150,y0=905,st=w-2*r,per=2*st+2*Math.PI*r;for(let k=0;k<n;k++){let d=k/n*per;if(d<st)P.push([x0+r+d,y0]);else if((d-=st)<Math.PI*r){const a=-Math.PI/2+d/r;P.push([x0+w-r+r*Math.cos(a),y0+r+r*Math.sin(a)])}else if((d-=Math.PI*r)<st)P.push([x0+w-r-d,y0+h]);else{d-=st;const a=Math.PI/2+d/r;P.push([x0+r+r*Math.cos(a),y0+r+r*Math.sin(a)])}}return P})();
const tombol=i=>S(TB[i][0],TB[i][1],12,OR);
// keajaiban palsu: 8 titik meloncat ke satu garis lurus
const ajaib=i=>i<8?S(170+i*96,1240-i*68,27,OR):off(i);
const nsmall=i=>i<8?S(px(D[i][0]),py(D[i][1]),24,OR):off(i);
const ghost=i=>i<8?S(px(D[i][0]),py(D[i][1]),24,OR):S(px(D[i][0]),py(D[i][1]),15,PALE);
const penuh=i=>S(px(D[i][0]),py(D[i][1]),i<8?20:19,OR);
// 85 dari 85 titik
const spi=(k,x,y,g)=>{const a=k*2.39996,R=g*Math.sqrt(k+.4);return[x+R*Math.cos(a),y+R*Math.sin(a)]};
// kecil, sedang, besar: 10, 25, 50 titik
const efek=i=>{const[g,k]=i<10?[0,i]:i<35?[1,i-10]:[2,i-35],p=spi(k,[165,410,750][g],640,21);return S(p[0],p[1],14,g==1?OR:'#A9B0CC')};
const K=[[-5,nsmall,.01],[2.5,shape(plus,500,1010,23,OR),.45],[3.95,shape(book,500,1010,23,NAVY),.45],[4.85,scat(8,NAVY,24),.5],[5.95,i=>scat(24,NAVY,22)(i),.4],[7.1,scat(8,MUT,24),.45],[8.66,ajaib,.35],[9.55,tens,.5],[12.95,fall,.42],[15.45,kecil,.55],[18.3,kota,.55],[20.5,ragam,.6],[24.55,nsmall,.5],[25.95,ghost,.45],[27.1,nsmall,.45],[30.65,scat(30,NAVY,20),.45],[33.5,mod,.55],[35.25,efek,.35],[36.1,nsmall,.3],[38.78,layar,.6],[44.45,tombol,.55]];
// isi bertahap ke 85
const C0=36.4,C1=37.15;const count=t=>t<C0?8:Math.round(lerp(8,85,eio(seg(t,C0,C1-C0))));
function st(i,t,k){const[t0,f,d]=K[k];const s=f(i,t);if(k==0)return s;const p=seg(t,t0+hash(i+k*17)*.16,d);if(p>=1)return s;const a=st(i,t,k-1);if(p<=0)return a;const e=eio(p);
 if(a.r==0)return{...s,r:s.r*eo(p)};if(s.r==0)return{...a,r:a.r*(1-eo(p))};
 const fl=k==8;return{x:lerp(a.x,s.x,e),y:fl?lerp(a.y,s.y,p*p):lerp(a.y,s.y,e)-Math.sin(e*Math.PI)*26,r:lerp(a.r,s.r,e),c:e>.5?s.c:a.c,s:lerp(a.s,s.s,e)}}
// ---------- kamera: bingkai ulang tegas di awal kalimat, lalu geser pelan
const CAM=[[0,1,0,0,740],[1.28,1.1,-34,0,740],[2.5,1,0,0,1010],[3.42,1.14,0,40,1010],[3.95,1,0,0,1010],[4.85,1,0,0,760],[6.05,1.1,-30,0,760],[7.1,1,0,0,760],[8.66,1.08,-24,0,760],[9.55,1,0,0,740],[10.45,1.06,0,0,740],[11.6,1,0,0,760],[12.95,1.06,0,0,800],[14.05,1,0,0,1330],[15.45,1,0,0,790],[17.45,1.14,0,0,790],[18.3,1,0,0,790],[19.3,1.06,0,0,790],[20.5,1,0,0,950],[21.5,1.09,0,0,950],[22.5,.97,0,0,950],[23.6,1.07,0,0,950],[24.55,1,0,0,760],[25.3,1.1,-26,0,760],[25.95,1,0,0,760],[26.88,1.06,0,0,760],[27.15,1,0,0,760],[28.28,1,0,0,760],[29.7,1.05,0,0,760],[30.65,1,0,0,760],[31.95,1.09,-24,0,760],[33.5,1,0,0,950],[34.5,1.08,0,0,950],[35.25,1,0,0,950],[35.85,1.08,0,0,950],[36.1,1,0,0,700],[37.15,1.05,0,0,700],[38.78,1,0,0,680],[39.8,1.09,0,0,680],[40.84,1,0,0,680],[42.2,1,0,0,690],[43.5,1.08,0,0,690],[44.45,1,0,0,980],[45.6,1.06,0,0,980]];
let PV=1010;function cam(t){let i=0;while(i<CAM.length-1&&t>=CAM[i+1][0])i++;const c=CAM[i],p=i?CAM[i-1]:c,e=eo(seg(t,c[0],.28));PV=c[4];const dr=1+.008*Math.min(t-c[0],2);return[lerp(p[1],c[1],e)*dr,lerp(p[2],c[2],e),lerp(p[3],c[3],e)]}
// ---------- teks: kata dibuka dari kiri ke kanan seperti garis yang digambar
// [t0,t1,x,y,ukuran,rata,warna,[[kata,t,warna?]...]]
const T=[
[-2,2.5,90,350,66,'l',NAVY,[['SmartPLS',-1],['bisa',-1],['pakai',-1]]],[-2,2.5,84,500,150,'l',OR,[['sampel',-1]]],[-2,2.5,84,640,150,'l',OR,[['kecil?',-1]]],
[2.5,3.38,500,560,150,'c',NAVY,[['Tunggu',2.5]]],[3.42,3.95,500,560,160,'c',OR,[['follow',3.42]]],[3.98,4.85,500,560,190,'c',NAVY,[['save',4.1]]],
[4.75,7.1,90,390,66,'l',NAVY,[['biar',4.7],['nggak',5.1],['salah',5.28]]],[4.75,7.1,86,530,132,'l',OR,[['nentuin',5.78]]],[4.75,7.1,86,660,132,'l',OR,[['sampel',6.1]]],
[7.15,9.55,90,390,66,'l',NAVY,[['Banyak',7.2],['yang',7.5],['ngira',7.7]]],[7.15,9.55,86,530,132,'l',NAVY,[['PLS',7.98],['itu',8.6]]],[7.15,9.55,86,680,150,'l',OR,[['ajaib',8.8]]],
[9.6,11.55,90,390,66,'l',NAVY,[['Sampel',9.66],['puluhan',10.0],['pun',10.3]]],[9.6,11.55,86,540,140,'l',OR,[['pasti',10.45],['aman',10.8]]],
[11.62,15.45,90,350,66,'l',NAVY,[['Kata',11.68],['Hair',12.0],['dkk.',12.2]]],[12.95,15.45,86,500,140,'l',OR,[['nggak',13.0],['ada',13.22]]],[12.95,15.45,90,620,72,'l',NAVY,[['metode',13.34],['yang',13.66],['punya',13.8]]],[12.95,15.45,90,715,72,'l',NAVY,[['keajaiban',14.06],['kayak',14.54],['gitu',14.68]]],
[15.5,18.3,90,360,66,'l',NAVY,[['Sampel',15.56],['kecil',16.04],['masih',16.3]]],[15.5,18.3,86,500,140,'l',NAVY,[['wajar',16.5]]],[15.5,18.3,90,620,66,'l',NAVY,[['kalau',16.88],['populasinya',17.06]]],[15.5,18.3,90,710,72,'l',OR,[['memang',17.5],['kecil',17.7]]],
[18.36,20.5,90,380,66,'l',NAVY,[['misalnya',18.4],['riset',18.9]]],[18.36,20.5,86,500,112,'l',OR,[['antar-',19.3]]],[18.36,20.5,86,615,112,'l',OR,[['perusahaan',19.58]]],
[20.55,22.45,90,1060,66,'l',NAVY,[['Tapi',20.55],['makin',20.9]]],[20.55,22.45,86,1200,144,'l',OR,[['beragam',21.2]]],[20.55,22.45,90,1320,66,'l',NAVY,[['populasinya',21.56]]],
[22.5,24.55,90,1060,66,'l',NAVY,[['makin',22.54]]],[22.5,24.55,86,1200,144,'l',OR,[['banyak',22.84]]],[22.5,24.55,90,1320,66,'l',NAVY,[['responden',23.04],['yang',23.5],['dibutuhin',23.66]]],
[24.6,25.95,90,390,66,'l',NAVY,[['Kalau',24.6],['sampelnya',24.95]]],[24.6,25.95,86,540,150,'l',OR,[['kurang',25.3]]],
[26,28.2,90,350,62,'l',NAVY,[['pengaruh',26.0],['yang',26.34],['sebenarnya',26.46]]],[26,27.15,86,500,150,'l',OR,[['ada',26.88]]],[27.15,28.2,86,480,112,'l',NAVY,[['bisa',27.15],['nggak',27.5]]],[27.15,28.2,86,595,112,'l',NAVY,[['kedeteksi',27.85]]],
[28.28,30.65,90,350,66,'l',NAVY,[['Hasilnya',28.3],['kelihatan',29.2]]],[28.28,30.65,86,480,112,'l',OR,[['nggak',29.7]]],[28.28,30.65,86,595,112,'l',OR,[['signifikan',29.88]]],
[30.7,33.5,90,350,66,'l',NAVY,[['Jadi',30.75]]],[30.7,33.5,86,500,150,'l',OR,[['hitung',31.2]]],[30.7,31.9,86,635,150,'l',OR,[['dulu',31.48]]],[31.95,33.5,90,605,72,'l',NAVY,[['misalnya',31.98],['pakai',32.3],['G*Power',32.54]]],
[33.55,35.3,90,1120,66,'l',NAVY,[['Contoh,',33.6]]],[33.55,35.3,86,1260,130,'l',NAVY,[['4',34.3],['prediktor',34.55]]],
[35.32,36.15,90,1120,66,'l',NAVY,[['dengan',35.3],['efek',35.44],['size',35.7]]],[35.32,36.15,86,1260,130,'l',OR,[['sedang',35.9]]],
[38.85,40.8,90,340,66,'l',NAVY,[['Mau',38.86],['langsung',39.1],['praktik',39.34],['di',39.72]]],[38.85,40.8,86,470,112,'l',OR,[['SmartPLS',39.8]]],[38.85,40.8,86,585,112,'l',OR,[['4',40.4],['Pro',40.6]]],[40.84,42.15,90,340,66,'l',NAVY,[['tapi',40.86]]],[40.84,42.15,86,470,112,'l',OR,[['belum',41.1]]],[40.84,42.15,86,585,112,'l',OR,[['terpasang?',41.3]]],
[42.2,44.45,86,420,132,'l',NAVY,[['ResearchQ',42.24]]],[42.2,44.45,90,530,66,'l',NAVY,[['bisa',42.94],['bantu',43.1]]],[42.2,44.45,90,620,72,'l',OR,[['instalasinya',43.5]]],
[44.5,46.9,500,520,72,'c',NAVY,[['Cek',44.6]]],[44.5,46.9,500,680,160,'c',NAVY,[['link',44.8],['di',45.0],['bio',45.1]]]];
let cv,g,LOG=null;const FN='BG';
function font(sz,w=750){g.font=`${w} ${sz}px ${FN}`;g.letterSpacing=(-sz*.032).toFixed(2)+'px'}
function word(s,x,y,sz,c,p,out,w){if(p<=0||out>=1)return;font(sz,w);const ww=g.measureText(s).width,a=eo(p);g.save();g.beginPath();g.rect(x-12+(ww+24)*eo(out),y-sz*.95,(ww+24)*(a-eo(out)),sz*1.3);g.clip();g.fillStyle=c;g.fillText(s,x,y);g.restore();
 if(LOG&&p>=1&&out<=0){const m=g.measureText(s);const M=g.getTransform();LOG.push({s,sz:Math.round(sz*M.a),x0:M.e+M.a*(x-m.actualBoundingBoxLeft),x1:M.e+M.a*(x+m.actualBoundingBoxRight),y0:M.f+M.a*(y-m.actualBoundingBoxAscent),y1:M.f+M.a*(y+m.actualBoundingBoxDescent)})}}
function label(s,x,y,sz,c,t0,t1,t,al='l'){font(sz,600);const ww=g.measureText(s).width;word(s,al=='c'?x-ww/2:al=='r'?x-ww:x,y,sz,c,seg(t,t0,.22),seg(t,t1-.14,.14),600)}
function line(x0,y0,x1,y1,c,w,p=1,dash){if(p<=0)return;g.save();g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';if(dash)g.setLineDash(dash);g.beginPath();g.moveTo(x0,y0);g.lineTo(lerp(x0,x1,p),lerp(y0,y1,p));g.stroke();g.restore()}
function axes(p,lx,ly,t,a,b){line(120,1370,120,660+110,NAVY,5,p);line(120,1370,900,1370,NAVY,5,p);if(lx){label(lx,900,1415,36,MUT,a,b,t,'r')}if(ly)label(ly,146,800,36,MUT,a,b,t)}
function band(F,p,c){if(p<=0)return;g.save();g.beginPath();const X=[];for(let k=0;k<=40;k++)X.push(-2.1+k*4.2/40);const q=x=>F.a+F.b*x;X.forEach((x,k)=>{const y=py(q(x)+F.band(x)*p);k?g.lineTo(px(x),y):g.moveTo(px(x),y)});X.reverse().forEach(x=>g.lineTo(px(x),py(q(x)-F.band(x)*p)));g.closePath();g.globalAlpha=.9;g.fillStyle=c;g.fill();g.restore()}
const scanX=t=>120+800*eio(seg(t,31.2,1.3));
const win=(t,a,b,i=.35,o=.2)=>Math.min(eo(seg(t,a,i)),1-seg(t,b-o,o));
const LOGO=new Image();LOGO.src=window.LOGO_URI;
window.ready=()=>Promise.all([document.fonts.load('750 60px BG'),LOGO.decode()]);
window.render=(t,log)=>{cv=cv||document.querySelector('canvas');g=g||cv.getContext('2d');LOG=log?[]:null;g.setTransform(1,0,0,1,0,0);g.textBaseline='alphabetic';g.textAlign='left';
 // latar: putih, dan biru pucat / persik pucat bergantian per pokok bahasan
 const BGS=[[-1,'#FBFBFA'],[2.5,'#FCE6D9'],[4.85,'#FBFBFA'],[7.1,'#E4EAF9'],[9.55,'#FBFBFA'],[11.6,'#E4EAF9'],[15.45,'#FBFBFA'],[18.3,'#FCE6D9'],[20.5,'#FBFBFA'],[22.5,'#E4EAF9'],[24.55,'#FCE6D9'],[27.15,'#FBFBFA'],[28.28,'#FCE6D9'],[30.65,'#FBFBFA'],[33.5,'#E4EAF9'],[35.25,'#FBFBFA'],[38.78,'#E4EAF9'],[42.2,'#FBFBFA'],[44.45,'#FCE6D9']];let bi=0;while(bi<BGS.length-1&&t>=BGS[bi+1][0])bi++;g.fillStyle=BGS[bi][1];g.fillRect(0,0,W,H);
 const[z,cx,cy]=cam(t);g.save();g.translate(500+cx,PV+cy);g.scale(z,z);g.translate(-500,-PV);
 // --- gambar pendukung di belakang titik
 const axOn=win(t,-2,2.55)+win(t,4.8,9.6,.4)+win(t,24.5,33.55,.4)+win(t,36.15,38.8,.3);if(axOn>0)axes(clamp(axOn));
 if(t<2.5){const a=Math.sin(t*4.2+.5)*.66;const L=430;line(520-L*Math.cos(a),1040+L*Math.sin(a),520+L*Math.cos(a),1040-L*Math.sin(a),NAVY,9,1,[26,22])}
 if(t>=4.8&&t<8.7){const a=Math.sin(t*1.8)*.4,p=win(t,5.1,8.7);if(p>0){const L=400*p;line(520-L*Math.cos(a),1040+L*Math.sin(a),520+L*Math.cos(a),1040-L*Math.sin(a),PALE,8,1,[22,20])}}
 {const p=win(t,8.85,9.6,.3);if(p>0)line(130,1268,900,722+0,OR,10,p)}
 if(t>9.5&&t<13.2){const p=win(t,9.6,13.15,.4);line(170,1372,830,1372,NAVY,5,p);[0,1,2].forEach(k=>label('10',280+k*220,1415,40,NAVY,9.9+k*.16,13.1,t,'c'))}
 if(t>12.9&&t<15.5)line(110,1386,900,1386,NAVY,5,win(t,12.9,15.45,.2));
 {const p=win(t,15.6,18.35,.45);if(p>0){g.save();g.strokeStyle=NAVY;g.lineWidth=6;g.beginPath();g.roundRect(230,800,540,436*p,40);g.stroke();g.restore();label('oranye = jadi sampel',500,1310,44,OR,16.6,18.3,t,'c')}}
 {const p=win(t,18.4,20.55,.5);if(p>0){GED.forEach(([x,f],k)=>{const q=eo(seg(t,18.35+k*.05,.45))*(1-seg(t,20.35,.2)),h=(f*56+30)*q;g.fillStyle='#fff';g.strokeStyle=k%2?OR:NAVY;g.lineWidth=5;g.beginPath();g.rect(x,1330-h,112,h);g.fill();g.stroke()});line(90,1332,930,1332,NAVY,5,p)}}
 // kerumunan beragam
 if(t>20.4&&t<25){for(let i=0;i<CROWD;i++){if(i%2==0&&i/2<N)continue;const s=rag(i);const p=eo(seg(t,20.7+hash(i*5)*.7,.35))*(1-eo(seg(t,24.5+hash(i)*.1,.3)));draw({...s,r:s.r*p})}
  // cincin pemilih: responden terpilih makin banyak
 }
 // zona ragu, garis
 {const p=win(t,24.95,26.0,.4)+0;band(F8,win(t,28.3,30.7,.5),'#F9CDB3');const q=win(t,26.2,27.3,.5);line(px(-2.1),py(F85.a-F85.b*2.1),px(2.1),py(F85.a+F85.b*2.1),NAVY,11,q);
  const r=win(t,28.35,30.7,.4);line(px(-2.1),py(0),px(2.1),py(0),NAVY,8,r,[22,20]);if(r>0){const u=Math.sin((t-28.3)*4)*.85,v=x=>F8.a+F8.b*x+u*F8.band(x)*Math.sign(x||1)*Math.min(1,Math.abs(x)/2);g.globalAlpha=r;line(px(-2.1),py(v(-2.1)),px(2.1),py(v(2.1)),OR,9,1);g.globalAlpha=1}if(r>0)label('garis "nggak ada pengaruh"',890,1415,36,NAVY,28.9,30.6,t,'r')}
 band(F85,win(t,37.1,38.8,.4),'#FBD9C4');line(px(-2.1),py(F85.a-F85.b*2.1),px(2.1),py(F85.a+F85.b*2.1),NAVY,12,win(t,37.1,38.8,.4));
 if(t>36)label('α 0,05 · power 0,80 · f² 0,15',890,1415,36,MUT,37.5,38.7,t,'r');
 if(t>35.2&&t<36.2)['kecil','sedang','besar'].forEach((w,k)=>label(w,[165,410,750][k],870,44,k==1?OR:MUT,35.45,36.1,t,'c'));
 if(t>31.15&&t<32.7)line(scanX(t),740,scanX(t),1365,OR,8,win(t,31.15,32.65,.15,.15));
 if(t>34.55&&t<35.3)for(let k=0;k<4;k++){const q=((t-34.55)*2.2+k*.2)%1;draw(S(lerp(282,672,q),lerp(390+k*165,637,q),13,OR))}
 // 4 prediktor
 if(t>33.5&&t<35.7){for(let k=0;k<4;k++)line(282,390+k*165,672,637,NAVY,6,win(t,34.3+k*.13,35.35,.3));label('hasil',760,765,44,OR,34.9,35.3,t,'c')}
 if(t>38.7&&t<44.6){const p=win(t,39.3,44.5,.35);g.save();g.globalAlpha=p*(t<40.84?1:t<42.5?.28:lerp(.28,1,seg(t,42.5,1.0)));const w=360,h=w*LOGO.height/LOGO.width;g.drawImage(LOGO,500-w/2,870-h/2+10,w,h);g.restore()}
 if(t>44.4){const p=eo(seg(t,44.95,.35)),pr=t>46.1?1-.05*Math.sin(clamp((t-46.1)/.25)*Math.PI):1;g.save();g.translate(500,980);g.scale(pr,pr);g.translate(-500,-980);if(p>0){g.fillStyle=t>46.14?NAVY:'#fff';g.beginPath();g.roundRect(162,917,676*p,126,63);g.fill()}g.restore();label('Official Website',500,1000,68,t>46.14?'#fff':NAVY,45.55,99,t,'c')}
 // --- 85 titik
 let k=0;while(k<K.length-1&&t>=K[k+1][0])k++;const c=count(t);
 for(let i=N-1;i>=0;i--){let s=st(i,t,k);if(t>=C0-.3&&t<38.78){if(i>=8){const on=i<c;const ap=on?eo(seg(t,C0+(C1-C0)*invc(i),.22)):0;s=penuh(i);s.r*=ap}}
  if(k==K.length-2&&t>40.9){const e=i-LAY.length;if(e>=0&&e<4&&t>40.9&&t<42.2){const on=((t-40.9)*1.6%1)*5>e;if(on)s={...s,c:OR}}if(e>=0&&e<PROG&&t>42.5+e*.073)s={...s,c:OR,r:11+5*(1-eo(seg(t,42.5+e*.073,.25)))}}
  if(s.r){const j=s.y;
   if(t>10.75&&t<11.9&&i<30){s={...s,y:j-46*Math.max(0,Math.sin(seg(t,10.75+(Math.floor(i/10)*.16)+(i%10)*.018,.5)*Math.PI))}}
   if(t>13.6&&t<15.45&&i<30){const q=((t-13.6)*1.25+hash(i+40))%1;s={...s,y:j-(hash(i*5)>.35?150*hash(i+3):0)*4*q*(1-q)*seg(t,13.6,.2)*(1-seg(t,15.2,.2))}}
   if(t>15.9&&t<18.35&&i<16){const q=seg(t,16.5+i*.075,.22);s={...s,c:q>.4?OR:PALE,r:s.r*(1+.3*Math.sin(q*Math.PI))}}
   if(t>18.95&&t<20.5&&i<firm.length){if(hash(i*3+Math.floor(t*5+hash(i)*5))>.62)s={...s,c:PEACH}}
   if(t>30.9&&t<33.5&&i<30){const X=scanX(t),q=clamp(1-Math.abs(X-s.x)/70);s={...s,c:X>s.x?OR:NAVY,r:s.r*(1+.45*q)}}
   if(t>37.3&&t<38.78){const q=seg(t,37.35+(s.x-150)/1500,.4);s={...s,y:j-58*Math.sin(q*Math.PI)}}
   if(t>34.5&&t<35.3&&i>=48&&i<60){const q=1+.5*Math.abs(Math.sin((t-34.6)*8));s={...s,x:760+(s.x-760)*q,y:637+(s.y-637)*q}}
   if(t>45.1&&i>=0&&t<46.9)s={...s,r:s.r*(1+.45*Math.max(0,Math.sin((s.x/110)-(t-45)*7)))}}
  const w=s.r?Math.min(3,s.r*.12):0;s={...s,x:s.x+Math.sin(t*1.7+i*2.1)*w,y:s.y+Math.cos(t*1.5+i*1.3)*w};draw(s)}
 // terpilih makin banyak (22.5-24.5): tanda centang lingkaran tebal
 if(t>22.5&&t<24.6){const n=Math.round(lerp(4,85,eio(seg(t,22.6,1.5)))),o=1-seg(t,24.4,.15);g.save();g.globalAlpha=o;g.strokeStyle=NAVY;g.lineWidth=5;for(let j=0;j<n;j++){const i=(j*37)%N,s=ragam(i);g.beginPath();g.arc(s.x,s.y,s.r+10,0,7);g.stroke()}g.restore()}
 if(t>=43.55&&t<44.5){const p=eo(seg(t,43.55,.25))*(1-seg(t,44.35,.1));g.save();g.translate(820,700);g.scale(p,p);g.fillStyle=OR;g.beginPath();g.arc(0,0,58,0,7);g.fill();g.strokeStyle='#fff';g.lineWidth=13;g.lineCap=g.lineJoin='round';g.beginPath();g.moveTo(-24,2);g.lineTo(-7,20);g.lineTo(26,-18);g.stroke();g.restore()}
 // kursor mengetuk tombol
 if(t>45.6){const p=eio(seg(t,45.6,.5));g.save();g.translate(lerp(900,770,p),lerp(1330,1010,p));g.fillStyle=NAVY;g.strokeStyle='#fff';g.lineWidth=6;g.beginPath();[[0,0],[0,74],[19,58],[33,88],[49,80],[35,52],[60,50]].forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.closePath();g.stroke();g.fill();g.restore()}
 g.restore();
 // --- teks (tidak ikut kamera supaya selalu di zona aman)
 for(const[a,b,x,y,sz,al,c0,ws]of T){if(t<a||t>=b)continue;font(sz);const sp=sz*.24,wd=ws.map(w=>g.measureText(w[0]).width),tot=wd.reduce((s,w)=>s+w,0)+sp*(ws.length-1);let X=al=='c'?x-tot/2:x;const out=b>46.8?0:seg(t,b-.13,.13);ws.forEach((w,i)=>{word(w[0],X,y,sz,w[2]||c0,seg(t,w[1]-.05,.2),out);X+=wd[i]+sp})}
 if(t>=36.2&&t<38.78){const n=count(t),o=seg(t,38.65,.13);const pop=1+.12*(1-eo(seg(t,C1,.3)))*(t>=C1?1:0);{g.save();g.translate(86,560);g.scale(pop,pop);word(String(n),0,0,300,OR,1,o);g.restore();word('minimal',520,440,66,NAVY,seg(t,36.5,.2),o);word('responden',520,530,66,NAVY,seg(t,37.35,.2),o)}}
 font(32,600);word('@researchq.id',90,246,32,MUT,1,0,600);
 if(t<2.5||t>44.5){}
 window.DOTS=LOG?(()=>{const r=[];for(let i=0;i<N;i++){const s=st(i,t,k);if(s.r>3)r.push([500+cx+(s.x-500)*z,PV+cy+(s.y-PV)*z,s.r*z])}return r})():null;return LOG};
const invc=i=>{let lo=0,hi=1;for(let q=0;q<18;q++){const m=(lo+hi)/2;lerp(8,85,eio(m))<i?lo=m:hi=m}return lo};
function draw(s){if(s.r<.4)return;g.fillStyle=s.c;g.beginPath();const q=s.s;if(q<.02)g.arc(s.x,s.y,s.r,0,7);else g.roundRect(s.x-s.r,s.y-s.r,2*s.r,2*s.r,s.r*(1-q*.82));g.fill()}
