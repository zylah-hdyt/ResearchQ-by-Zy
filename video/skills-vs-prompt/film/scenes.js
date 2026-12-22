// G2 preview: one 10 s slot per key frame, stills at t = slot*10 + 8. Real timing comes from the VO later.
const DOC='contoh-laporan-penjualan.pdf';
const LONG='Kamu akan meringkas dokumen yang aku unggah. Baca seluruh dokumen dulu. Tulis dengan urutan: (1) Inti, 2 kalimat. (2) Poin penting, 5 poin, masing-masing satu kalimat. (3) Tabel angka penting: angka, artinya, dan halaman asalnya. (4) Hal yang perlu dicek. (5) Langkah berikutnya, maksimal 3. Pakai bahasa Indonesia sehari-hari dan jelaskan istilah teknis. Jangan menambah angka atau klaim yang tidak ada di dokumen, kalau tidak ada tulis &quot;tidak disebut&quot;. Maksimal satu halaman.';
const ser=(x,y,w_,body,size=29,at='')=>box(x,y,w_,0,`font:400 ${size}px/1.5 SS;color:${C.ink}`,at,body);
const table=(x,y,w_,rows,at=1)=>box(x,y,w_,0,`font:400 25px/1.3 IN;color:${C.ink}`,'',rows.map((r,i)=>`<div style="display:flex;padding:13px 6px;border-bottom:1.5px solid ${C.line};${i?'':`font-weight:600`}" a="up ${at+i*.12} .4 18"><span style="width:40%">${r[0]}</span><span style="width:38%">${r[1]}</span><span style="flex:1">${r[2]}</span></div>`).join(''));
const ROWS=[['Angka','Artinya','Asal'],['Rp184 juta','penjualan kuartal 3','hal. 2'],['61%','pesanan lewat online','hal. 3'],['5 kali','stok habis, 2 produk','hal. 4']];
const head=(t,at=.2,col='#fff',y=54)=>kt(t,{x:90,y,w_:1400,size:76,al:'left',at,col});
let n=0;const P=o=>{const t0=n++*10;S(t0,t0+10,Object.assign({bg:'warm',cam:[1,1]},o))};

// 1 hook: the same job, two ways
P({bg:'paper',html:
 head('Prompt vs Skills',.2,C.ink)+
 txt(90,190,'Prompt: diketik ulang tiap chat baru',34,`color:${C.mute};font-weight:500`)+
 txt(1010,190,'Skill: satu kalimat',34,`color:${C.send};font-weight:600`)+
 prompt(90,250,820,740,LONG,{size:32})+
 prompt(1010,250,820,200,'Rangkum dokumen ini',{size:36})+
 win(1010,480,820,510,
  step(34,26,sv(IC.doc,30),'Membaca skill ringkas-dokumen')+
  ser(34,82,750,'<b>Inti.</b> Penjualan kuartal ini naik, terutama dari pesanan online. Stok dua produk sering habis sebelum pemasok kirim ulang.',28)+
  table(34,230,750,ROWS),{at:'a="up .7 .6 60"'})});

// 2 demo, way 1: the long prompt
P({bg:'warm',html:
 win(130,120,1660,900,side(330,900)+
  fileChip(1070,50,DOC,'PDF, 6 halaman')+
  bubble(560,172,1030,LONG,{size:28})+
  box(400,540,60,60,'','',spark(52))+
  step(480,552,'','Membaca dokumen')+
  prompt(400,690,1190,180,'<span style="color:#9B9A92">Reply</span>',{size:30}))+
 kt('Cara 1: prompt',{x:130,y:26,w_:900,size:60,al:'left',at:.3,col:C.ink})});

// 3 demo, way 2: one line, the skill does the rest
P({bg:'green',html:
 win(130,120,1660,900,side(330,900)+
  fileChip(1070,40,DOC,'PDF, 6 halaman')+
  box(1260,158,330,0,'','',`<div style="float:right;background:${C.bubble};border-radius:22px;padding:18px 26px;font:400 28px IN">rangkum dokumen ini</div>`)+
  step(400,250,sv(IC.doc,30,C.send),'<b style="font-weight:600;color:#141413">Membaca skill ringkas-dokumen</b>')+
  ser(400,312,1150,'<b>Inti.</b> Penjualan kuartal ini naik, terutama dari pesanan online. Stok dua produk sering habis sebelum pemasok kirim ulang.<br><br><b>Poin penting</b><br>1. Pesanan online jadi sumber penjualan terbesar.<br>2. Kopi susu botol tetap produk paling laku.<br>3. Stok dua produk habis lebih dari sekali.<br>4. Biaya kirim naik di bulan September.<br>5. Pelanggan lama lebih sering beli ulang.',26)+
  table(400,668,1150,ROWS))+
 kt('Cara 2: skill',{x:130,y:26,w_:900,size:60,al:'left',at:.3,col:'#fff'})});

// 4 turn the feature on
P({bg:'#E3DACC',ink:'dk',html:
 box(150,190,560,720,'background:#B3B1AC;border-radius:24px;color:#141413','',
  txt(44,40,'Settings',46,'font-family:SS')+['General','Account','Usage','Capabilities','Connectors'].map((t,i)=>(i==3?box(24,140+i*66,512,62,`background:${C.bg};border-radius:12px`):'')+txt(44,152+i*66,t,30,i==3?'font-weight:600':'')).join(''))+
 win(560,130,1210,820,
  txt(70,70,'Capabilities',44,'font-family:SS')+
  box(60,180,1090,210,`background:#fff;border:1.5px solid ${C.line};border-radius:22px`,'',
   box(36,46,118,118,'background:#788C5D;border-radius:16px;display:flex;align-items:center;justify-content:center','',sv(IC.doc,66,'#fff',1.5))+
   txt(190,48,'Code execution and file creation',32,'font-weight:600')+
   box(190,98,740,0,`font:400 27px/1.45 IN;color:#3D3D3A`,'','Claude can execute code and create and edit docs, spreadsheets, presentations, PDFs, and data reports.')+
   toggle(980,44))+
  txt(70,450,'Wajib nyala dulu, baru skill bisa dipakai.',34,`color:${C.send};font-weight:600`,'a="up 1 .5"'))+
 cur([[0,900,900],[1.2,1650,375]],[1.3],70)});

// 5 upload the skill (layout approximated from the Help Center steps: Plugins, Add, Upload plugin)
P({bg:'sky',html:
 win(130,90,1660,930,side(330,930)+
  txt(400,56,'Plugins',52,'font-family:SS')+
  box(1430,56,160,70,`background:${C.ink};border-radius:14px;color:#fff;display:flex;align-items:center;justify-content:center;gap:10px;font:500 28px IN`,'',sv(IC.plus,28,'#fff',2.2)+'Add')+
  box(1240,142,350,150,`background:#fff;border:1.5px solid ${C.line};border-radius:18px;box-shadow:0 24px 60px rgba(30,20,10,.18);z-index:5`,'a="pop 1 .4 .9"',box(10,12,330,62,`background:${C.bubble};border-radius:12px`)+txt(30,26,'Upload plugin',28,'font-weight:500')+txt(30,96,'Browse plugins',28))+
  txt(400,170,'Your plugins',28,`color:${C.mute}`)+
  [['ringkas-dokumen','Meringkas laporan, jurnal, atau dokumen panjang ke format tetap satu halaman.','Added today']].map((r,i)=>box(400,320,1190,170,`background:#fff;border:1.5px solid ${C.line};border-radius:20px`,'a="up 1.6 .5"',txt(36,28,r[0],34,'font-weight:600')+txt(36,80,r[1],27,'color:#3D3D3A')+txt(36,124,r[2],22,`color:${C.mute}`)+toggle(1080,62))).join(''))+
 cur([[0,900,900],[.8,1640,180],[1.6,1500,280]],[.95,1.75],70)});

// 6 built-in: a real file, not chat text
P({bg:'terra',html:
 head('PowerPoint, sudah ada di dalam',.2,'#fff',40)+
 win(130,170,720,840,
  bubble(150,50,520,'Buatin presentasi lima slide tentang rencana jualan bulan depan',{size:29})+
  step(40,240,sv(IC.doc,30),'Membaca skill pptx')+
  ser(40,300,640,'Sudah jadi, lima slide. Cek angka targetnya sebelum dipakai.',29)+
  box(40,440,640,130,`background:#fff;border:1.5px solid ${C.line};border-radius:20px;display:flex;align-items:center;gap:24px;padding:0 26px`,'a="up 1 .5"',ic('file-type-powerpoint',66)+`<div style="flex:1"><div style="font:600 29px IN">Rencana Jualan.pptx</div><div style="font:400 24px IN;color:${C.mute}">Presentation</div></div><span style="border:1.5px solid ${C.line};border-radius:12px;padding:12px 18px;display:flex;gap:10px;font:500 24px IN;align-items:center">${sv(IC.dl,26)}Download</span>`))+
 win(900,170,900,840,
  box(50,60,800,450,'background:#141413;border-radius:14px;color:#fff','a="up 1.3 .6 50"',txt(60,110,'Rencana jualan',70,'font-weight:700;letter-spacing:-.035em')+txt(60,200,'bulan depan',70,'font-weight:700;letter-spacing:-.035em;color:#E6794F')+txt(60,370,'Toko Contoh',26,'color:#B5B3AC'))+
  [0,1,2,3,4].map(i=>box(50+i*164,560,144,81,`border-radius:8px;background:${i?'#fff':'#141413'};border:2px solid ${i?C.line:C.send}`,`a="up ${1.5+i*.12} .4"`,i?box(16,18,90,10,`background:#141413;border-radius:4px`)+box(16,40,112,7,`background:#D8D6CC;border-radius:4px`)+box(16,55,80,7,`background:#D8D6CC;border-radius:4px`):'')).join('')+
  txt(50,690,'Slide 1 dari 5',26,`color:${C.mute}`),{at:'a="right .5 .6 200"'})});

// 7 token sum (a worked example, labelled as one)
P({bg:'black',html:
 kt('Kalau instruksinya banyak',{x:0,y:110,size:90,at:.2,col:'#fff'})+
 txt(230,330,'Ditempel terus di custom instructions',40,'color:#B5B3AC')+
 bar(230,400,1460,130,'#6B6A64',.6)+txt(260,428,cnt(0,20000,.6,1,{suf:' token'}),60,'font-weight:700;color:#fff')+
 txt(230,620,'Dijadikan 10 skill, 1 sedang dipakai',40,'color:#F5A88A')+
 bar(230,690,219,130,C.send,1.2)+txt(480,718,cnt(0,3000,1.2,1,{suf:' token'}),60,'font-weight:700;color:#fff')+
 txt(230,910,'Contoh hitungan, bukan hasil ukur. Sekitar 100 token per skill: dokumentasi Anthropic.',30,'color:#8E8C84')});

// 8 building your own costs rounds
P({bg:'amber',html:
 head('Bikin sendiri: dites berulang',.2,'#fff',60)+
 win(90,210,780,800,
  bubble(120,50,620,'Bikinin aku skill buat balas komplain pelanggan dengan bahasa yang sopan',{size:29})+
  step(40,260,sv(IC.doc,30),'Menulis SKILL.md')+
  box(40,330,700,380,'background:#141413;border-radius:18px;color:#E8E6DC;font:500 25px/1.75 JB;padding:30px 34px;white-space:pre','a="up 1 .5"','---\nname: balas-komplain\ndescription: Balas komplain pelanggan\n  dengan sopan dan singkat.\n---\n# Balas Komplain\n1. Akui masalahnya dulu.')+
  prompt(30,680,720,110,'',{size:26}).replace('height:110px','height:110px;visibility:hidden'))+
 [['Bikin',0],['Tes',1],['Perbaiki',2],['Tes lagi',3]].map(([t,i])=>box([1000,1450,1450,1000][i],[250,250,540,540][i],380,240,'background:#fff;border-radius:28px;color:#141413;box-shadow:0 24px 60px rgba(0,0,0,.35)',`a="pop ${.8+i*.25} .5 .6"`,txt(40,34,String(i+1),34,`color:${C.send};font-weight:700`)+txt(40,120,t,60,'font-weight:700;letter-spacing:-.035em'))).join('')+
 [[1397,348,IC.rt],[1588,492,IC.dn],[1397,638,'<path d="M15 6l-6 6 6 6"/>']].map(([x,y,d],i)=>box(x,y,46,46,'',`a="pop ${1.2+i*.25} .4"`,sv(d,46,'#fff',3))).join('')+
 txt(1000,840,'Token terpakai',34,'color:#F5C9B5')+box(1000,900,830,40,'background:rgba(255,255,255,.14);border-radius:20px')+bar(1000,900,720,40,'#E6794F',1,'left',2.5)+
 txt(1000,965,'Akun gratis bisa cepat kena limit.',34,'color:#fff;font-weight:600')});

// 9 real capture: Anthropic's repository
P({bg:'ink',html:
 browser(150,150,1620,1010,'github.com/anthropics/skills','shots/github.png',{at:'a="up .1 .7 90"'})+
 kt('Gratis, buatan Anthropic',{x:150,y:40,w_:1200,size:66,al:'left',at:.3,col:'#fff'})});

// 10 real capture: ResearchQ
P({bg:'warm',html:
 browser(150,150,1620,1010,'researchqofficial.netlify.app','shots/researchq.png',{at:'a="up .1 .7 90"'})+
 kt('Siap pakai untuk riset',{x:150,y:40,w_:1200,size:66,al:'left',at:.3,col:C.ink})});
