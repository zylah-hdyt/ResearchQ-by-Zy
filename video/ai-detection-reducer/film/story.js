// Preview shots, in VO order. Style: NotYourLecture DNA (Inter, moving colour fields, mask-reveal words, push/wipe/zoom).
const WHITE='#F5F5F7';
const num=(txt,at,{x=0,y=250,w_=1920,s=440,col=WHITE,k='big',ex=''}={})=>box(x,y,w_,0,`font:700 ${s}px/1 SG;letter-spacing:-.06em;text-align:center;color:${col}`,`a="${k} ${(+at).toFixed(2)} .6" ${ex}`,txt);
const line=(txt,y,at,{s=60,col=WHITE,x=0,w_=1920,al='center',wt=500}={})=>box(x,y,w_,0,`font:${wt} ${s}px/1.3 IN;color:${col};text-align:${al}`,`a="up ${(+at).toFixed(2)} .5 40"`,txt);
const strike=(x,y,w_,at,col='#fff',h=20)=>box(x,y,w_,h,`background:${col};border-radius:${h/2}px;transform-origin:0 50%`,`a="growx ${(+at).toFixed(2)} .35"`);

// hook
cue('67',c=>scene('terra',box(0,230,1920,0,'font:700 480px/1 SG;letter-spacing:-.065em;text-align:center;color:#fff',`a="big ${c.t0+.02} .6"`,cnt(0,67,c.t0,1.2,{suf:'%'}))+line('terdeteksi AI',760,c.a('terdeteksi',1.2),{s:96,wt:600}),{cam:[1,1.07]}));
cue('setelah 1 kali',c=>scene('green',box(150,130,0,0,'font:700 190px/1 SG;letter-spacing:-.06em;color:rgba(255,255,255,.55)',`a="down ${c.t0} .5 60"`,'67%')+strike(130,220,400,c.t0+.45,'#FFC4A8')+
 box(0,300,1920,0,'font:700 440px/1 SG;letter-spacing:-.065em;text-align:center;color:#fff','',cnt(67,5.6,c.a('tinggal',1.2),1,{dec:1,suf:'%'}))+line('setelah satu kali rewrite',790,c.t0+.3,{s:80,wt:600}),{tr:['up',.45]}));
const sheet=(x,src,tag,pct,col,at)=>box(x,230,620,780,'background:#fff;border-radius:28px;overflow:hidden;box-shadow:0 34px 80px rgba(20,14,8,.24)',`a="up ${at} .55 120"`,`<img src="assets/${src}" style="width:100%;display:block">`)+
 box(x+40,190,0,0,`background:#1D1D1F;color:#fff;border-radius:40px;padding:12px 36px;font:600 38px IN;white-space:nowrap`,`a="pop ${(at+.3).toFixed(2)} .45 .6"`,tag)+
 box(x+110,620,400,0,`background:${col};color:#fff;border-radius:36px;font:700 140px/1.45 SG;letter-spacing:-.05em;text-align:center;box-shadow:0 24px 60px rgba(20,14,8,.3)`,`a="pop ${(at+.45).toFixed(2)} .5 .5"`,pct);
cue('tesnya di',c=>scene('warm',head(c,'warm','Tes di ZeroGPT, BAB 1 yang sama',68)+sheet(270,'p_old-01.png','file Word','67%','#C8432B',c.t0+.05)+sheet(1030,'p_new-01.png','file PDF','5,6%','#0E7C58',c.t0+.3),{tr:['push',.4],cam:[1,1.05]}));
cue('tapi jangan',c=>say(c,'black','Jangan percaya|*angka itu* dulu.',{size:200,o:{tr:['wipe',.4],cam:[1.08,1]}}));
cue('aku tunjukkan',c=>scene('warm',[['caranya','caranya'],['apa yang diubah','apa'],['kenapa bisa beda','kenapa']].map(([t,k],i)=>kt(t,{x:150,y:190+i*260,w_:1700,size:170,al:'left',at:c.a(k,.3+i*.8),col:'#1D1D1F'})).join(''),{ink:'dk',tr:['left',.4]}));

// why it reads as AI
cue('coba perhatikan',c=>say(c,'paper','Coba perhatikan|kalimat ini.',{size:170,o:{tr:['cover',.45]}}));
cue('dalam era digital',c=>say(c,'black','Dalam era digital|yang semakin|berkembang',{size:190,o:{cam:[1,1.09]}}));
cue('memiliki peran',c=>say(c,'amber','memiliki peran|yang *sangat penting*',{size:190,o:{tr:['push',.35]}}));
cue('kamu pasti pernah',c=>say(c,'white','Pernah baca.|Mungkin pernah nulis.',{size:140,o:{tr:['up',.4]}}));
cue('keringerannya akademik',c=>{const e=c.a('kosong',1.4);return scene('sky',box(0,210,1920,0,'font:700 250px/1 SG;letter-spacing:-.06em;text-align:center;color:#fff',`a="mask ${c.t0} .55"`,'Akademik.')+
 box(0,600,1920,0,'font:700 250px/1 SG;letter-spacing:-.06em;text-align:center;color:transparent;-webkit-text-stroke:5px #fff',`a="big ${(e-.1).toFixed(2)} .5"`,'Kosong.'),{tr:['zoom',.45]})});
cue('peran apa',c=>say(c,'green','Peran apa?',{size:300,o:{tr:['left',.35]}}));
cue('penting buat',c=>say(c,'terra','Buat siapa?',{size:300,at:c.t0+.05,o:{tr:['left',.35]}}));
cue('buktinya mana',c=>say(c,'black','Buktinya mana?',{size:250,o:{tr:['left',.35]}}));
cue('pola seperti ini',c=>scene('warm',kt('Ini tanda,',{x:80,y:270,size:220,after:c.t0,at:c.t0+.1,col:'#86868B'})+kt('belum bukti.',{x:80,y:560,size:220,at:c.a('belum',1),col:'#1D1D1F'}),{ink:'dk',tr:['iris',.45]}));
cue('manusia juga',c=>say(c,'white','Manusia juga|nulis begitu.',{size:180,sub:'apalagi kalau dikejar tenggat',subAt:c.a('dikejar',1.4),o:{tr:['up',.4]}}));
cue('jadi tujuan',c=>say(c,'green','Tujuannya:|*jelas* dan *enak dibaca*.',{size:160,o:{tr:['push',.4]}}));
cue('skill yang aku',c=>scene('black',box(810,130,300,300,'',`a="pop ${c.t0+.1} .7 .3;spin ${c.t0} 1 14"`,spark(300))+kt('AI Detection Reducer',{x:60,y:560,size:170,at:c.a('AI',.6),col:WHITE})+line('skill dari ResearchQ',810,c.a('dari',1.6),{s:60,col:'#B5B3AC'}),{tr:['iris',.45]}));
cue('skill itu panduan',c=>say(c,'paper','Panduan yang|kamu titipkan.',{size:180}));

// pola bahasa Indonesia
cue('sekarang yang bahasa',c=>{const R=[['Tidak dapat dipungkiri bahwa','hapus, tulis klaimnya'],['Seiring perkembangan zaman','sebut apa, kapan, di mana'],['Kontribusi yang signifikan','sebut kontribusinya']];
 return scene('black',head(c,'black','Pola bahasa Indonesia',84)+R.map(([a,b],i)=>box(120,250+i*250,1700,0,'font:700 92px/1.1 SG;letter-spacing:-.045em;color:rgba(255,255,255,.55);white-space:nowrap',`a="left ${c.t0+.2+i*.3} .5 200"`,a)+strike(110,296+i*250,[1260,1230,1190][i],c.t0+1+i*.6,'#E6794F',12)+
 box(120,365+i*250,1600,0,'font:600 54px IN;color:#6FF0BE',`a="up ${c.t0+1.3+i*.6} .4 30"`,b)).join(''),{tr:['left',.45]})});

// three modes
cue('skill ini punya',c=>scene('green',head(c,'green','Tiga mode',96)+[['Rewrite','ditulis ulang','draft sudah jadi'],['Detect','ditandai saja','mau tahu dulu'],['Edit','diubah di file','revisi kecil']].map(([n,d,u],i)=>box(120+i*580,290,540,620,'background:#fff;color:#111;border-radius:40px;box-shadow:0 34px 80px rgba(0,0,0,.3)',`a="up ${c.t0+.25+i*.22} .55 140"`,
 box(48,56,460,0,'font:700 120px/1 SG;letter-spacing:-.05em','',n)+box(52,206,440,0,'font:500 44px IN;color:#6E6D68','',d)+box(52,500,0,0,'background:#1D1D1F;color:#fff;border-radius:40px;padding:14px 34px;font:600 36px IN;white-space:nowrap','',u))).join(''),{tr:['up',.45]}));

// practice: the user's own recording inside a window, the camera moves to the part being spoken
const recWin=(c,at,attr='')=>box(150,230,1620,645,'background:#1a1a18;border-radius:32px;overflow:hidden;box-shadow:0 34px 90px rgba(40,20,10,.35)',attr,clip('v1',at,{x:0,y:0,w_:1620,h:645}));
cue('aku panggil skill judul',c=>scene('warm',head(c,'warm','Isi datanya lengkap',84)+recWin(c,c.t0,`a="up ${c.t0} .6 140"`),{tr:['push',.4],cam:[1,1.06]}));
cue('manajemen bisnis',c=>{const t2=c.a('lokasinya',3);return scene('terra',box(0,0,1920,1080,'transform-origin:50% 57%',`a="zoom ${c.t0} .9 1.5"`,recWin(c,c.t0-4))+
 box(0,90,1920,0,'',`x="down ${(t2-.3).toFixed(2)} .3"`,line('bidang + metode',0,c.a('manajemen',.1),{s:84,wt:700}))+box(0,90,1920,0,'','',line('objek + lokasi + responden',0,t2,{s:84,wt:700})),{tr:['zoom',.4],cam:[1,1]})});
cue('aku minta',c=>say(c,'black','5 judul yang|*tidak pasaran*.',{size:210,o:{tr:['wipe',.4]}}));
cue('makin lengkap',c=>scene('warm',kt('Makin lengkap isianmu,',{x:80,y:300,size:150,after:c.t0,col:'#86868B'})+kt('makin bisa dipakai.',{x:80,y:540,size:170,at:c.a('makin',1.6)+1,col:'#1D1D1F'}),{ink:'dk',tr:['up',.4]}));
cue('cloud mencari',c=>say(c,'paper','Claude mencari data dulu.',{size:130}));

// ZeroGPT check
cue('sekarang kita cek',c=>scene('sky',head(c,'sky','Cek di ZeroGPT',76)+box(150,200,1000,780,'background:#fff;border-radius:32px;overflow:hidden;box-shadow:0 34px 80px rgba(10,30,60,.35)',`a="left ${c.t0} .55 240"`,'<img src="assets/z67.jpg" style="width:1000px;display:block">')+
 box(1210,300,620,0,'font:700 320px/1 SG;letter-spacing:-.065em;color:#fff;text-align:center',`a="pop ${c.t0+.8} .5 .5"`,'67%')+line('versi gratis: hanya<br>15.000 karakter pertama',680,c.t0+1.3,{s:48,x:1210,w_:620}),{tr:['push',.4]}));

// rewrite result
cue('kata penghubung yang',c=>scene('paper',head(c,'paper','Yang diubah sedikit',76)+
 line('Sebelum',210,c.t0+.1,{s:40,col:'#86868B',x:150,al:'left',wt:600})+box(150,290,1700,0,'font:600 64px/1.35 IN;letter-spacing:-.02em;color:#86868B;white-space:nowrap',`a="up ${c.t0+.2} .5 30"`,'Selain itu, pengaruh langsung gamifikasi terhadap niat<br>pembelian ulang tidak signifikan pada Fauzia et al. (2026).')+strike(150,332,290,c.t0+.9,'#D97757',10)+
 line('Sesudah',600,c.t0+1.2,{s:40,col:'#0E7C58',x:150,al:'left',wt:600})+box(150,680,1700,0,'font:600 64px/1.35 IN;letter-spacing:-.02em;color:#1D1D1F;white-space:nowrap',`a="up ${c.t0+1.3} .5 30"`,'Pada Fauzia et al. (2026), pengaruh langsung gamifikasi<br>terhadap niat pembelian ulang tidak signifikan.'),{ink:'dk',tr:['up',.45]}));

build();
