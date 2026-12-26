// The whole video. Times are seconds of the voice-over (vo_final.wav).
const g=(x,y,wd,h)=>[x,y,wd,h];
const st=(at,s)=>`<span class="st" data-at="${at}">${s}</span>`,nu=(at,s)=>`<span class="new" data-at="${at}">${s}</span>`;
// ZeroGPT gauge and recording regions
const GAUGE67=g(360,110,310,180),GAUGE56=g(360,285,310,150);

// ---- 0:00 result first ----
rec(0,{still:['r67',380],title:'zerogpt.com',bg:'ember',looks:[L(0,GAUGE67,{cut:1,z:2.3,plain:1}),L(2.6,GAUGE67,{z:1.7,plain:1})],tags:[[.4,'Sebelum rewrite']]});
rec(w('tinggal'),{still:['r56',40],title:'zerogpt.com',bg:'dark',tr:'left',looks:[L(w('tinggal'),GAUGE56,{cut:1,z:2.3,plain:1})],tags:[[w('tinggal'),'Sesudah rewrite']]});
custom(6.8,{w:1600,h:1000,title:'BAB 1: sebelum dan sesudah',bg:'blue',
 html:`<div style="position:relative;width:100%;height:100%;background:#E9EAEE"><img src="assets/p_old-01.png" style="position:absolute;left:60px;top:40px;width:700px"><img src="assets/p_new-01.png" style="position:absolute;left:840px;top:40px;width:700px"></div>`,
 looks:[L(8.8,g(90,110,640,460),{cut:1,plain:1}),L(10.2,g(870,110,640,460),{plain:1})],tags:[[7,'BAB 1 yang sama'],[8.8,'Jangan percaya dulu']]});
rec(11.2,{still:['diff',150],looks:[L(11.3,g(20,6,875,320),{cut:1,plain:1}),L(w('diubah'),g(22,346,875,82))],tags:[[11.3,'Caranya'],[w('diubah'),'Apa yang diubah']]});
rec(w('kenapa'),{still:['r56',250],title:'zerogpt.com',cut:1,looks:[L(w('kenapa'),g(40,750,800,70),{cut:1,z:1.7,plain:1})],tags:[[w('kenapa'),'Hasilmu bisa beda']]});

// ---- 0:16 why a sentence reads as AI ----
paper(16,{head:'1.1 Latar Belakang (contoh)',title:'contoh-kalimat.docx',pw:1080,ph:820,
 lines:[[16,`<span id="p1">Dalam era digital yang semakin berkembang,</span> media sosial <span id="p2">memiliki peran yang sangat penting</span> dalam kehidupan mahasiswa.`]],
 comments:[[24.6,90,'Kedengarannya','Akademik'],[26.6,210,'Isinya','Hampir kosong'],[w('peran',28),330,'Pertanyaan','Peran apa?'],[w('siapa',29),450,'Pertanyaan','Penting buat siapa?'],[w('buktinya',30),570,'Pertanyaan','Buktinya mana?']],
 looks:[L(17.4,'p1'),L(20.6,'p2'),L(23,null,{z:1.05}),L(28.2,g(560,90,900,620),{plain:1})],tags:[[16.6,'Pernah baca yang begini?']]});
page(32.5,2,{bg:'warm',looks:[L(32.6,g(505,618,410,150),{cut:1,plain:1}),L(w('cuma',33),'Pola AI-'),L(w('manusia',34),g(505,618,410,150),{plain:1}),L(w('jadi',39),g(505,385,410,200),{cut:1}),L(w('jelas',41),'BERSIH')],tags:[[32.7,'Dari panduannya'],[w('jadi',39),'Tujuannya']]});

// ---- 0:43 the skill ----
page(43.4,0,{bg:'warm',looks:[L(44.2,'AI Detection',{z:1.5,plain:1})],tags:[[45.6,'Buatan ResearchQ']]});
page(48,2,{looks:[L(48.1,'adalah skill yang mengaudit',{cut:1,z:1.9,plain:1}),L(51,'menulis ulang teks',{})],tags:[[48.2,'Satu tugas, cara yang sama']]});
paper(53.2,{head:'Tidak boleh berubah',title:'aturan.docx',bg:'green',ph:820,
 lines:[[w('angka',56),'angka','box','a'],[w('citasi',57),'sitasi','box','b'],[w('nama',58),'nama variabel','box','c'],[w('hasil',59),'hasil statistik','box','d'],[w('tingkat',61),'tingkat keyakinan klaim','box','e'],
  [w('aslinya',63),`Asli: "<span id="f">${'dapat meningkatkan'}</span>"`],[w('jadi',65),`Jangan jadi: "${st(w('jadi',65)+.7,'meningkatkan')}"`,'','h']],
 looks:[L(56.4,'a'),L(w('citasi',57),'b'),L(w('nama',58),'c'),L(w('hasil',59),'d'),L(w('tingkat',61),'e'),L(w('aslinya',63),'f',{cut:1,z:1.12}),L(w('jadi',65),'h')],tags:[[53.4,'Daftar terpenting']]});
page(67,2,{bg:'warm',looks:[L(67.1,'Apa itu AI Detection Reducer',{cut:1,z:1.6,plain:1})],tags:[[68,'Dari avoid-ai-writing, Conor Bronsdon']]});

// ---- 1:13 how it works ----
page(73.3,2,{bg:'blue',looks:[L(73.4,g(70,335,855,190),{cut:1,plain:1}),L(w('pertama',74),g(82,350,146,158)),L(w('kedua',77),g(250,350,148,158)),L(w('ketiga',82),g(422,350,148,158)),L(w('keempat',87),g(593,350,148,158)),L(w('jadi',91),g(764,350,150,158))],
 tags:[[73.6,'Cara kerjanya'],[w('pertama',74),'1. Tempel teks atau upload'],[w('kedua',77),'2. Audit'],[w('ketiga',82),'3. Tulis ulang'],[w('keempat',87),'4. Baca ulang'],[w('jadi',91),'Pakai versi kedua']]});

// ---- 1:36 what gets caught ----
page(95,6,{looks:[L(96,g(80,248,832,545),{cut:1,plain:1}),L(w('kata',97.5),g(80,248,832,124)),L(w('delve',100),g(640,262,300,34)),L(w('kata',105),g(80,528,832,122)),L(w('ada',108),g(80,667,832,124)),L(w('signifikan',109),'significant',{pad:10})],
 tags:[[95.2,'Kosakata bertingkat'],[w('kata',97.5),'Selalu ditandai'],[w('kata',105),'Kalau bergerombol'],[w('ada',108),'Kalau terlalu padat']]});
page(114,6,{bg:'warm',looks:[L(114.1,g(70,850,852,360),{cut:1,plain:1}),L(117,g(80,858,268,345)),L(w('p1',125),g(364,858,266,345)),L(w('p2',134),g(646,858,268,345))],
 tags:[[114.3,'Susunan tulisan'],[117,'P0: segera'],[w('p1',125),'P1: sebelum dikumpulkan'],[w('p2',134),'P2: kalau ada waktu']]});

// ---- 2:23 Indonesian patterns (the table in the guide) ----
const row=(q)=>{const r=phrase('g-10',q);return [80,r[1]-8,832,r[3]+16]};
page(143.6,9,{looks:[L(143.7,g(75,330,842,560),{cut:1,plain:1}),L(w('seiring',146),row('Seiring dengan perkembangan')),L(w('tidak',153),row('Tidak dapat dipungkiri')),L(w('memberikan',158),row('memberikan kontribusi')),L(w('secara',162),row('secara komprehensif')),L(w('tidak',165),row('Tidak hanya'))],
 tags:[[143.8,'Yang sering muncul di skripsi'],[w('seiring',146),'Sebut apa, kapan, di mana'],[w('tidak',153),'Hapus, tulis klaimnya'],[w('memberikan',158),'Sebut kontribusinya'],[w('secara',162),'Jelaskan cakupannya'],[w('tidak',165),'Hanya kalau ada kontras']]});

// ---- 2:50 small example ----
const AF=w('sesudah',180)-.1;
paper(170.2,{head:'1.1 Latar Belakang (contoh)',title:'contoh-kalimat.docx',pw:1080,ph:860,
 lines:[[170.3,`<small style="font:600 22px IN;color:#8a8a92;display:block">SEBELUM</small><span id="s">${st(w('tidak',174),'Tidak dapat dipungkiri bahwa')} media sosial ${st(w('memiliki',176),'memiliki peran yang sangat penting')} dan ${st(w('memberikan',178),'memberikan kontribusi yang')} signifikan terhadap prestasi akademik mahasiswa.</span>`],
  [AF,`<small style="font:600 22px IN;color:#0F6B4C;display:block;margin-top:40px">SESUDAH</small><span id="n">Media sosial <span style="color:#0F6B4C">berperan penting bagi mahasiswa</span> dan <span style="color:#0F6B4C">berkontribusi</span> signifikan terhadap prestasi akademik mereka.</span>`]],
 comments:[[w('pendek',188),110,'Jumlah kata','20 kata jadi 13 kata'],[w('temuan',190),240,'Catatan','Tidak ada temuan baru.<br>Tidak ada angka tambahan.'],[w('perannya',196),420,'Belum dijawab','Perannya apa?'],[w('sumbernya',198),550,'Belum ada','Sumbernya siapa?<br><span style="color:#1B3BD6">isi dari bacaanmu</span>']],
 looks:[L(172.4,'s',{plain:1}),L(AF,'n',{plain:1}),L(w('pendek',188)-.3,null,{z:1.05}),L(w('kekurangannya',193),g(620,280,880,480),{plain:1}),L(w('isi',200),g(1080,420,420,280),{plain:1,z:1.7})]});

// ---- 3:26 three modes ----
page(206.2,4,{bg:'blue',looks:[L(206.3,g(70,218,852,520),{cut:1,plain:1}),L(w('rewrite',207),g(80,228,267,490)),L(w('detect',212),g(362,228,268,490)),L(w('edit',216),g(645,228,267,490)),
  L(w('kalau',220.5),g(80,862,832,48),{cut:1}),L(w('kalau',224),g(80,912,832,48)),L(w('cukup',228),g(362,228,268,490),{cut:1}),L(w('kalau',231.5),g(80,962,832,48),{cut:1})],
 tags:[[206.4,'3 mode'],[w('rewrite',207),'Rewrite: mode bawaan'],[w('detect',212),'Detect: hanya menandai'],[w('edit',216),'Edit: langsung di file'],[w('kalau',220.5),'Pilih sesuai situasi'],[w('cukup',228),'"Tandai saja, jangan diubah"'],[w('kalau',231.5),'Revisi kecil']]});

// ---- 3:57 settings of the result ----
page(237.4,5,{looks:[L(237.5,g(80,243,832,472),{cut:1,plain:1}),L(w('konteks',241),'--context thesis',{pad:8})],tags:[[237.6,'Bisa diatur'],[w('konteks',241),'Konteks: jenis tulisan']]});
page(244.2,7,{bg:'warm',looks:[L(244.3,g(80,248,832,660),{cut:1,plain:1}),L(w('tesis',245),g(82,248,242,172)),L(w('journal',247),g(345,248,246,172)),L(w('metodologi',249),g(610,248,246,172)),L(w('makin',252),g(80,248,832,300),{plain:1})],
 tags:[[244.4,'12 konteks'],[w('makin',252),'Makin akademik, makin ketat']]});
page(256.6,5,{looks:[L(256.7,g(75,780,842,230),{cut:1,plain:1}),L(w('minimal',261),g(82,826,200,170)),L(w('light',262.6),g(292,826,200,170)),L(w('moderate',263),g(505,826,200,170)),L(w('heavy',264),g(716,826,196,170)),L(w('heavy',266),g(716,826,196,170),{z:2.3})],
 tags:[[257,'Intensity'],[w('light',265),'Bawaan: light'],[w('heavy',266),'Heavy bisa tidak terdengar kamu']]});
page(270.4,8,{bg:'blue',looks:[L(270.5,g(80,245,832,310),{cut:1,plain:1}),L(w('author',273),g(80,597,832,128)),L(w('lalu',277),g(80,245,832,310),{plain:1})],tags:[[270.6,'Jarang dipakai'],[w('author',273),'Author sample'],[w('lalu',277),'Gayamu yang diikuti']]});

// ---- 4:41 thesis mode ----
page(281.6,8,{bg:'warm',looks:[L(281.7,g(70,760,852,460),{cut:1,plain:1}),L(w('bab',286),g(80,918,832,80)),L(w('bab',293),g(80,1016,832,95)),L(w('bab',297.5),g(80,1130,832,90))],tags:[[281.8,'Aturan tiap bab'],[w('bab',286),'BAB 1: alur'],[w('bab',293),'BAB 2: tinjauan'],[w('bab',297.5),'BAB 3: ketepatan']]});
page(304.8,9,{bg:'warm',looks:[L(304.9,g(80,80,832,85),{cut:1}),L(w('bab',308),g(80,176,832,85))],tags:[[305,'BAB 4: angka dijaga'],[w('bab',308),'BAB 5: simpulan dari temuan']]});
page(312.2,10,{looks:[L(312.3,g(79,675,831,310),{cut:1,plain:1}),L(w('pass',314),g(79,675,425,310),{plain:1}),L(w('berstatus',318),'Epistemic preservation REVIEW',{pad:12}),L(w('mungkin',320),g(526,920,386,70))],
 tags:[[312.4,'Laporan status'],[w('mungkin',320),'"Mungkin" jangan jadi "pasti"']]});

// ---- 5:23 install (claude.ai settings, drawn) ----
const T1=w('buka',326),T2=w('capabilities',327),T3=w('nyalakan',329),T4=w('upload',332),T5=w('pastikan',336),TS=w('ketik',339);
custom(323.4,{w:1400,h:820,title:'claude.ai · Settings',bg:'light',
 html:`<div class="set"><nav><p>General</p><p id="cap">Capabilities</p><p id="skn">Skills</p><p>Connectors</p></nav><main><h3 id="hd">Settings</h3>
 <div class="row" id="code"><span>Code execution and file creation</span><div class="sw"><u></u></div></div>
 <div class="row" id="up"><span>Upload skill (.zip)</span><div class="btn">Upload skill</div></div>
 <div class="row" id="sk" style="opacity:0"><span>ai-detection-reducer</span><div class="sw"><u></u></div></div></main></div>`,
 tick:(t,b)=>{const q=(s)=>b.querySelector(s);q('#code .sw').classList.toggle('on',t>=T3+1);q('#sk').style.opacity=out((t-T4-1.2)/.5);q('#sk .sw').classList.toggle('on',t>=T5+.6);
  q('#cap').style.background=t>=T2&&t<T4?'#EDEAE0':'';q('#skn').style.background=t>=T4?'#EDEAE0':''},
 looks:[L(T1,'hd',{z:1.3,plain:1}),L(T2,'cap'),L(T3,'code'),L(T4,'up'),L(T5,'sk')],
 tags:[[323.6,'Pakai akun gratis'],[T1,'1. Settings'],[T2,'2. Capabilities'],[T3,'3. Nyalakan'],[T4,'4. Upload ZIP'],[T5,'5. Pastikan aktif']]});
rec(TS,{play:['menu',2,1],looks:[L(TS,g(120,430,860,180),{cut:1})],tags:[[TS,'Ketik / lalu nama skill']]});

// ---- 5:41 practice: titles ----
custom(341.4,{w:1600,h:780,title:'youtube.com · NotYourLecture',bg:'ember',dark:true,
 html:`<div style="background:#fff;width:100%;height:100%;padding:16px 60px"><img src="assets/chan1.jpg" style="width:1180px;display:block;margin:0 auto"><img src="assets/chan2.jpg" style="width:1480px;display:block;margin-top:24px"></div>`,
 looks:[L(343.8,g(200,16,1200,430),{plain:1}),L(345.6,g(60,462,1480,270),{plain:1})],tags:[[341.6,'Sekarang praktiknya'],[345.8,'Tutorial lengkap: link di deskripsi']]});
rec(352,{still:['type',600],looks:[L(352.1,g(120,430,860,190),{cut:1,plain:1}),L(w('manajemen',354),g(150,462,780,32)),L(w('objeknya',356),g(150,488,780,32)),L(w('respondenya',360),g(150,488,780,56)),L(w('minta',363),g(150,462,790,84))],
 tags:[[352.2,'judul-generator'],[w('manajemen',354),'Bidang dan metode'],[w('objeknya',356),'Objek dan lokasi'],[w('respondenya',360),'Responden'],[w('minta',363),'5 judul']]});
rec(366.2,{play:['search',0,1],cut:1,looks:[L(366.3,g(60,60,940,520),{cut:1,plain:1})],tags:[[366.4,'Isian lengkap lebih terpakai']]});
rec(w('hasilnya',368),{play:['titles',1,1.2],looks:[L(w('hasilnya',368),g(30,0,940,720),{cut:1,plain:1})],tags:[[w('hasilnya',368),'Claude mencari data dulu']]});
rec(w('memberi',370),{still:['titles',450],looks:[L(w('memberi',370),g(40,30,900,330),{cut:1,plain:1}),L(w('tingkat',372),g(60,150,600,190)),L(w('aku',374.5),g(80,40,800,52),{cut:1})],tags:[[w('memberi',370),'5 judul + pembeda'],[w('aku',374.5),'Aku pilih nomor 3']]});

// ---- 6:23 practice: BAB 1 ----
rec(w('lanjut',382),{play:['bab',0,1.6],looks:[L(w('lanjut',382),g(50,890,900,60),{cut:1})],tags:[[w('lanjut',382),'problem-master: 8 halaman Word']]});
rec(w('mencari',389),{play:['gen',0,1.8],looks:[L(w('mencari',389),g(30,180,900,590),{cut:1,plain:1}),L(w('membuat',391),g(40,415,900,110))],tags:[[w('mencari',389),'Cari data tiap variabel']]});
rec(w('menyusun',392),{play:['doc',0,1.5],title:'BAB1.docx',tr:'up',looks:[L(w('menyusun',392),g(100,180,700,500),{cut:1,plain:1})],tags:[[w('menyusun',392),'Grafik + 2 halaman pustaka']]});
rec(w('bagian',395.5),{still:['list',290],looks:[L(w('bagian',395.5),g(50,100,840,380),{cut:1,plain:1}),L(w('ada',400.8),g(60,128,830,88),{cut:1}),L(w('bukan',403),g(60,238,830,30)),L(w('peringkat',405),g(60,292,830,62)),L(w('celah',407),g(60,374,830,40)),L(w('sumber',411),g(60,432,830,38)),L(w('kalau',412.5),g(60,128,830,345))],
 tags:[[w('bagian',395.5),'Sering dilewati'],[w('ada',400.8),'2 data masih kosong'],[w('bukan',403),'1 data bukan khusus Indonesia'],[w('peringkat',405),'Peringkat jurnal belum dicek'],[w('celah',407),'Celah masih awal'],[w('sumber',411),'1 sumber tanpa tahun'],[w('kalau',412.5),'Disalin mentah = ikut masuk']]});

// ---- 6:56 first check ----
rec(416.2,{play:['scan',0,1.3],title:'zerogpt.com',looks:[L(416.3,g(30,20,980,560),{cut:1,plain:1}),L(w('upload',418),g(455,470,230,70)),L(w('detect',420.5),g(160,470,290,75))],tags:[[416.4,'Cek di ZeroGPT'],[w('upload',418),'Upload file Word tadi']]});
rec(w('hasilnya',421.8),{still:['r67',380],title:'zerogpt.com',cut:1,looks:[L(w('hasilnya',421.8),GAUGE67,{cut:1,z:2,plain:1}),L(w('kalimat',424),g(45,400,940,156),{cut:1})],tags:[[w('hasilnya',421.8),'67%'],[w('kalimat',424),'Kuning = dicurigai AI']]});
rec(w('satu',426),{still:['scan2',100],title:'zerogpt.com',looks:[L(w('satu',426),g(780,20,260,75),{z:1.9})],tags:[[w('satu',426),'Akun gratis: 15.000 karakter pertama']]});

// ---- 7:14 rewrite ----
rec(434.8,{play:['cmd',0,.7],looks:[L(434.9,null,{z:1}),L(w('panggil',436),g(185,285,765,80),{plain:1})],tags:[[435,'Chat yang sama']]});
rec(w('ketik',440),{still:['cmd',30],cut:1,zmax:1.95,looks:[L(w('ketik',440),g(185,285,765,80),{cut:1,plain:1}),L(w('rewrite',441),g(382,297,224,30),{z:1.95}),L(w('jangan',442),g(608,297,310,30),{z:1.95}),L(w('data',444),g(200,326,258,30),{z:1.95}),L(w('pertahankan',447),g(456,326,232,30),{z:1.95}),L(w('berikan',449),g(692,326,244,30),{z:1.95})],tags:[[w('ketik',440),'Perintah yang aku ketik']]});
rec(w('hasilnya',450.5),{still:['diff',105],cut:1,zmax:1.9,looks:[L(w('hasilnya',450.5),g(24,262,852,58),{cut:1})],tags:[[w('hasilnya',450.5),'17 titik diubah']]});
rec(w('kata',454),{still:['diff',150],cut:1,zmax:1.9,looks:[L(w('kata',454),g(32,10,850,52),{cut:1}),L(w('penekan',457),g(32,66,850,48)),L(w('kalimat',460),g(32,124,850,50)),L(w('dia',463),g(32,266,850,56)),L(w('sebagian',470),g(22,346,868,80),{z:1.6}),L(w('semua',473),g(22,346,868,80),{z:1.9})],
 tags:[[w('kata',454),'Yang diubah'],[w('sebagian',470),'Menurut laporan Claude']]});

// ---- 7:59 second check ----
rec(w('sekarang',478),{play:['scan2',0,1.2],title:'zerogpt.com',looks:[L(w('sekarang',478),g(30,20,980,560),{cut:1,plain:1})],tags:[[w('sekarang',478),'File final dicek lagi']]});
rec(483.2,{still:['r56',40],title:'zerogpt.com',tr:'zoom',looks:[L(483.2,GAUGE56,{cut:1,z:2.2,plain:1}),L(w('keterangannya',485),g(35,225,970,60)),L(w('masih',486.5),g(40,560,940,240),{cut:1,plain:1})],tags:[[483.4,'5,6%'],[w('keterangannya',485),'Kemungkinan besar ditulis manusia']]});
rec(w('beberapa',487),{still:['r56',250],title:'zerogpt.com',cut:1,looks:[L(w('beberapa',487),g(52,758,740,64))],tags:[[w('beberapa',487),'Masih ada kalimat kuning']]});
custom(w('supaya',490),{w:1600,h:1000,title:'dua file yang diuji',bg:'blue',
 html:`<div style="position:relative;width:100%;height:100%;background:#E9EAEE;font:700 36px IN;color:#222"><img src="assets/p_old-01.png" style="position:absolute;left:90px;top:100px;width:640px"><img src="assets/p_new-01.png" style="position:absolute;left:870px;top:100px;width:640px"><div id="wd" style="position:absolute;left:90px;top:30px">Sebelum: Word (.docx)</div><div id="pd" style="position:absolute;left:870px;top:30px">Sesudah: PDF</div></div>`,
 looks:[L(w('file',491),'wd',{z:1.5}),L(w('sedangkan',494),'pd',{z:1.5}),L(w('format',496),null,{z:1.02})],tags:[[w('format',496),'Format bisa ikut memengaruhi skor']]});

// ---- 8:20 honest limits ----
paper(w('aku',501.5),{head:'Catatan jujur',title:'sebelum-kamu-pakai.docx',bg:'ember',ph:820,
 lines:[[w('skill',503),'Skill ini hanya <b>mengurangi</b>.','','a'],[w('tidak',505.5),'Tidak ada jaminan.','','b'],[w('aku',506.5),`Klaim yang tidak aku buat: "${st(w('0',508),'pasti bisa 0%')}"`,'','c'],
  [w('kalau',509.1),'Kalau ada yang janji "pasti 0% fix", dia lagi jualan.','','d'],[w('tidak',515.5),'Tiap penelitian beda:','','e'],[w('topiknya',517),'topik','li','f'],[w('datanya',519),'data','li','g2'],[w('gaya',520.5),'gaya tulis','li','h2'],[w('detektornya',522),'detektor','li','i']],
 looks:[L(w('skill',503),'a'),L(w('tidak',505.5),'b'),L(w('aku',506.5),'c'),L(w('kalau',509.1),'d',{cut:1,z:1.12}),L(w('tidak',515.5),'e'),L(w('topiknya',517),'f'),L(w('datanya',519),'g2',{cut:1,z:1.12}),L(w('gaya',520.5),'h2'),L(w('detektornya',522),'i')]});
rec(w('cara',523.5),{still:['r56',40],title:'zerogpt.com',looks:[L(w('cara',523.5),g(40,480,940,320),{cut:1,plain:1}),L(w('setiap',528),GAUGE56,{z:1.8,plain:1})],tags:[[w('cara',523.5),'BAB 1-ku belum tentu sama dengan punyamu'],[w('setiap',528),'Tiap detektor menilai beda']]});
paper(w('jadi',532.5),{head:'Yang diuji di video ini',title:'detektor.docx',bg:'blue',ph:760,
 lines:[[w('jadi',532.5),'Teks yang sama bisa rendah di ZeroGPT, tinggi di detektor lain.','','a'],[w('video',537),'ZeroGPT: diuji di video ini','box','b'],[w('video',537)+1,'Detektor lain: belum aku uji','box','c'],[w('kalau',540.3),'Kampusmu pakai detektor tertentu? Hasil di sana yang perlu kamu perhatikan.','','d'],[w('jangan',544),'Jangan anggap satu situs sebagai hasil akhir.','','e']],
 tick:(t,b)=>{const e=b.querySelector('#b b');if(e)e.textContent=t>w('video',537)+.8?'✓':''},
 looks:[L(w('jadi',532.5),'a'),L(w('video',537),'b'),L(w('kalau',540.3),'d',{cut:1,z:1.12}),L(w('jangan',544),'e')]});

// ---- 9:08 if the score stays high ----
rec(548,{still:['r56',250],title:'zerogpt.com',looks:[L(548.1,g(40,200,900,700),{cut:1,plain:1}),L(w('salin',554),g(52,758,740,64))],tags:[[548.2,'Alat bantu, cek sendiri'],[w('salin',554),'Salin yang kuning saja']]});
rec(w('lalu',556),{play:['cmd',8,.5],looks:[L(w('lalu',556),g(185,285,765,80),{cut:1,plain:1})],tags:[[w('lalu',556),'Minta perbaiki kalimat itu saja'],[w('cukup',561),'Cukup 1 atau 2 putaran'],[w('setelah',563),'Sisanya tulis ulang sendiri']]});
const C1=w('satu',569),C2=w('dua',571),C3=w('tiga',575),C4=w('empat',579),C5=w('lima',584);
paper(567.6,{head:'Sebelum file itu kamu pakai',title:'checklist.docx',bg:'green',ph:760,
 lines:[[C1-.2,'Isi data yang masih kosong','box','a'],[C2-.2,'Buka setiap sumber, cocokkan dengan kutipanmu','box','b'],[C3-.2,'Bandingkan angka versi lama dan baru','box','c'],[C4-.2,'Baca keras-keras, ganti yang bukan caramu','box','d'],[C5-.2,'Ikuti aturan kampus soal pemakaian AI','box','e']],
 tick:(t,b)=>{[['a',C2],['b',C3],['c',C4],['d',C5],['e',C5+4]].forEach(([id,at])=>{b.querySelector('#'+id+' b').textContent=t>=at-.4?'✓':''})},
 looks:[L(C1,'a'),L(C2,'b',{cut:1,z:1.12}),L(C3,'c',{cut:1,z:1.12}),L(C4,'d'),L(C5,'e',{cut:1,z:1.12})]});
paper(591,{head:'Catatan dari ZeroGPT',title:'catatan.docx',ph:620,pw:1100,
 lines:[[591.4,'Hasil detektor <span id="a">tidak boleh dipakai untuk menghukum mahasiswa</span>.'],[w('detektor',595),'Detektor bisa salah.','','b']],looks:[L(592,'a'),L(w('detektor',595),'b')]});

// ---- 9:57 the skill, and the honest sell ----
page(597,0,{bg:'warm',looks:[L(597.1,null,{z:1}),L(w('skill',600),'AI Detection',{z:1.5,plain:1}),L(w('lewat',603),'AI Detection',{z:1.9,plain:1})],tags:[[597.3,'Skill yang sama'],[w('lewat',603),'Link di deskripsi']]});
page(605.4,4,{bg:'blue',looks:[L(605.5,g(70,218,852,520),{cut:1,plain:1})],tags:[[605.6,'Tiga mode']]});
page(608.2,9,{bg:'warm',cut:1,looks:[L(608.3,g(75,330,842,560),{cut:1,plain:1})],tags:[[608.4,'Pola bahasa Indonesia']]});
page(611,8,{bg:'warm',looks:[L(611.1,g(70,860,852,360),{cut:1,plain:1}),L(w('penjagaan',612.5),g(80,1130,832,90))],tags:[[611.2,'Aturan tiap bab, angka dan sitasi']]});
rec(w('kamu',614.5),{play:['menu',2,1],looks:[L(w('kamu',614.5),g(120,430,860,180),{cut:1})],tags:[[w('kamu',614.5),'Upload sekali, panggil kapan saja']]});
paper(w('iya',620.3),{head:'Aku juga jualan',title:'jujur.docx',bg:'ember',ph:620,pw:1100,
 lines:[[621.8,`Bedanya: aku ${st(623.5,'menjanjikan 0%')}.`,'','a'],[w('yang',624.5),'Yang aku tawarkan: alat bantu supaya revisimu lebih terarah.','','b']],looks:[L(621.9,'a'),L(w('yang',624.5),'b')]});
paper(w('urutannya',627.5),{head:'Urutannya',title:'urutan.docx',bg:'green',ph:760,
 lines:[[w('buat',628),'Buat judul yang jelas','li','a'],[w('susun',630),'Susun BAB 1','li','b'],[w('check',631.5),'Cek','li','c'],[w('rewrite',633),'Rewrite dengan batasan tegas','li','d'],[w('cek',633.5),'Cek ulang, lalu periksa sendiri','li','e']],
 looks:[L(w('buat',628),'a'),L(w('susun',630),'b'),L(w('check',631.5),'c'),L(w('rewrite',633),'d',{cut:1,z:1.12}),L(w('cek',633.5),'e')],tags:[[w('skillnya',636.5),'Link skill di deskripsi']]});

// ---- end card ----
const SUB=w('subscribe',638);
custom(SUB-.2,{w:1500,h:820,title:'youtube.com',bg:'dark',dark:true,tr:'up',
 html:`<div style="width:100%;height:100%;background:#0f0f0f;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:34px;font:700 40px IN"><img src="avatar.png" style="width:220px;height:220px;border-radius:50%"><div style="font-size:74px">NotYourLecture</div><div id="sb" style="background:#FF0000;border-radius:60px;padding:22px 60px">Subscribe</div><div id="cm" style="font-weight:500;color:#cfcfcf;opacity:0">Kalimat AI apa yang paling sering kamu temukan?</div></div>`,
 tick:(t,b)=>{const s=b.querySelector('#sb'),on=t>SUB+1.1;s.textContent=on?'Subscribed':'Subscribe';s.style.background=on?'#333':'#FF0000';s.style.transform=`scale(${1-.08*Math.max(0,1-Math.abs(t-SUB-1.1)*7)})`;b.querySelector('#cm').style.opacity=out((t-w('tulis',639))/.5)},
 looks:[]});
