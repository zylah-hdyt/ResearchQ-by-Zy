// yt1 v9 edit list (cinematic editorial, see production_plan.md). One entry = one shot; hard cut to the next unless noted.
// Times come from the VO: S0(i) = start of sentence i, w('word',i) = that word inside sentence i. Engine: video/engine/ed.
(()=>{
const V=window.VO,S0=i=>V.sents[i].t0,S1=i=>V.sents[i].t1,w=(x,i)=>W(x,S0(i));
const L=[],FX=[];const sh=(t0,o)=>{L.push({t0,...o});return o;};const fx=(t,n,g)=>FX.push([t,n,g]);
const C=(s,fx_,fy)=>[s,fx_??960,fy??540];          // camera key helper: zoom s centred on (fx,fy)
const push=(t0,t1,s0,s1,fx_,fy)=>[[t0,...C(s0,fx_,fy)],[t1,...C(s1,fx_,fy)]];
const card=(i,n,title,title2,sub)=>{sh(S0(i)-0.2,{k:'card',n,title,title2,sub});fx(S0(i)-0.2,'impact',-9);};

// ===== HOOK =====
sh(0,{k:'foot',src:'d_typing',off:1,fadeIn:0.25,cam:push(0,4.2,1.02,1.08,1000,560)});
fx(0.05,'keys',-14);
sh(w('dokumen',1)-0.05,{k:'foot',src:'d_check',off:2,cam:push(w('dokumen',1),w('riset',1),1.04,1.0,900,520)});
sh(w('riset',1)-0.05,{k:'foot',src:'laptopnotes',off:1});
sh(w('presentasi',1)-0.05,{k:'foot',src:'ui_deck',off:3,grade:false,cam:push(w('presentasi',1),w('bahkan',1),1,1.06,960,540)});
sh(w('bahkan',1)-0.05,{k:'foot',src:'d_sunlapse',off:2,ramp:[[0,1],[1.6,4],[3.5,4]]});
sh(S0(2)-0.15,{k:'foot',src:'brand_typing',off:2,grade:false});
sh(w('Claude',2)-0.1,{k:'reveal',at:w('Claude',2)-0.05,sub:'AI asisten dari Anthropic'});fx(w('Claude',2)-0.05,'shimmer',-12);
sh(S0(3)-0.1,{k:'statement',x:150,y:170,under:{src:'planning',blur:16,wash:.55},lines:[
  {t:'Claude bisa ngapain aja?',fs:96,at:S0(3)},{t:'Apa bedanya setiap model?',fs:96,at:S0(4),mt:18},
  {t:'Fitur apa yang bisa dimanfaatkan?',fs:96,at:S0(5),mt:18},{t:'Kenapa limitnya cepat habis?',fs:96,st:'italic',color:'#C8643E',at:S0(6),mt:18}],
  cam:[[S0(6)+0.6,...C(1,960,540)],[S0(6)+1.4,...C(1.06,700,720)]]});
[3,4,5,6].forEach(i=>fx(S0(i),'tick',-16));
sh(S0(7)-0.1,{k:'index',x:150,y:220,w:860,head:'Di video ini',fs:66,side:{src:'team',off:1,box:{x:1060,y:0,w:860,h:1080}},rows:[
  {n:'01',t:'Cara kerja Claude',at:w('cara',7)},{n:'02',t:'Fitur-fitur penting',at:w('fitur',7)},{n:'03',t:'Sistem limit',at:w('sistem',7)}],
  cam:push(S0(7),S1(8),1,1.03,700,540)});
sh(S0(8)+1.2,{k:'statement',x:150,y:360,lines:[{t:'Bukan sekadar tahu cara pakai,',fs:84,at:S0(8)+1.3},{t:'tapi memanfaatkannya dengan cerdas.',fs:84,st:'italic',color:'#C8643E',at:w('cerdas',8)-0.6,mt:14}]});

// ===== BAB 01 =====
card(9,'01','Claude itu apa?',null,'Kenalan dulu');
sh(S0(11)-0.1,{k:'foot',src:'ui_home',off:0,grade:false,cam:push(S0(11),S1(11),1,1.08,960,500),lt:{t:'Claude',s:'AI asisten percakapan · dikembangkan oleh Anthropic',at:w('Anthropic',11)-0.6,out:S1(11)}});
sh(S0(12)-0.1,{k:'ui',ui:'chat',bg:'peach',greet:'Good morning',typeText:'Tolong jelasin bedanya skripsi kuantitatif dan kualitatif, pakai bahasa santai ya',typeAt:S0(12)+0.4,cps:26,sendAt:S0(12)+4.0,
  msgs:[{u:'Tolong jelasin bedanya skripsi kuantitatif dan kualitatif, pakai bahasa santai ya',at:S0(12)+4.1},{a:'Gampangnya gini: penelitian kuantitatif bekerja dengan angka. Kamu mengukur, menghitung, lalu menguji hubungan antarvariabel. Kualitatif bekerja dengan makna: wawancara, observasi, dan cerita orang di baliknya.',at:S0(12)+4.6,wps:7}],
  cam:[[S0(12),...C(1.35,960,470)],[S0(12)+3.9,...C(1.35,960,470)],[S0(12)+4.6,...C(1.3,1200,400)],[S1(12),...C(1.34,1200,440)]]});
fx(S0(12)+0.4,'keys',-15);fx(S0(12)+4.0,'click',-14);
sh(S0(13)-0.1,{k:'compare',rows:[{lk:'Perusahaan',rk:'Produk',l:'Anthropic',li:'anthropic-icon',r:'Claude',ri:'claude-icon',at:w('Anthropic',14)-0.2}]});
sh(S0(15)-0.1,{k:'foot',src:'cars',off:0.5,cam:push(S0(15),S1(16),1.02,1.08,960,600),lt:{t:'Toyota → perusahaan',s:'Avanza → produknya',at:w('Toyota',16)-0.2}});
sh(S0(17)-0.1,{k:'foot',src:'library',off:0,cam:push(S0(17),S0(18)+2,1,1.05,960,540)});
sh(S0(18)+1.6,{k:'foot',src:'bookshelf',off:0.5,cam:push(S0(18)+1.6,S0(19),1.05,1.12,960,540)});fx(S0(18)+1.6,'tick',-18);
sh(S0(19)-0.1,{k:'mg',mg:'predict',s:'Tolong rangkum',at:S0(19)+0.2,barsAt:S0(19)+1.4,pickAt:S0(19)+3.6,label:'Pola bahasa: kata berikutnya yang paling mungkin'});
sh(S0(20)-0.1,{k:'foot',src:'d_writing',off:0.5,cam:push(S0(20),S1(20),1,1.05,900,520)});
sh(S0(21)-0.05,{k:'statement',bg:'terra',x:150,y:330,lines:[{t:'Terdengar meyakinkan',fs:120,st:'serif',color:'#F7F2EA',at:w('meyakinkan',22)-0.6},{t:'belum tentu benar.',fs:150,st:'italic',color:'#FFF',at:w('belum',22),mt:10}],
  cam:[[w('belum',22),...C(1)],[w('belum',22)+0.5,...C(1.05,800,560)]]});fx(S0(21)-0.05,'thump',-12);
sh(S0(23)-0.1,{k:'foot',src:'d_check',off:4,cam:push(S0(23),S1(23),1.06,1.0,900,540)});
sh(S0(24)-0.1,{k:'ui',ui:'chat',bg:'sand',side:false,ww:1300,wx:310,model:'Sonnet 5.5',msgs:[{u:'Siapa yang pertama kali memperkenalkan teori Uses and Gratifications?',at:S0(24)-0.1},
  {a:'Teori ini umumnya dikaitkan dengan Elihu Katz dan rekan-rekannya pada awal 1970-an. Untuk sitasi di skripsi, sebaiknya cek langsung sumber aslinya.',at:S0(24)+0.4,wps:8,search:{at:S0(24)+0.2,done:S0(24)+1.6,n:9},textAt:S0(24)+1.8,cite:['scholar.google.com','jstor.org','doi.org'],citeAt:w('referensi',24)}],
  cam:[[S0(24),...C(1.08,960,420)],[w('kutipan',24),...C(1.3,960,560)],[S1(24),...C(1.3,960,560)]]});
sh(S0(25)-0.1,{k:'foot',src:'d_daily',off:0.5,cam:push(S0(25),S1(25),1,1.04,900,520),lt:{t:'Partner kerja yang cerdas',s:'bukan sumber kebenaran mutlak',at:w('partner',25)}});

// ===== BAB 02 =====
card(26,'02','Cara akses',null,'Browser · Desktop · Mobile');
sh(S0(28)-0.1,{k:'ui',ui:'browser',bg:'cream',urlText:'claude.ai',urlAt:w('buka',29),cps:8,loadAt:w('masuk',29),page:{greet:'Good morning'},
  cam:[[S0(28),...C(1.7,620,190)],[w('masuk',29)-0.1,...C(1.7,620,190)],[w('masuk',29)+0.6,...C(1.05,960,560)],[S1(29),...C(1.05,960,560)]]});
fx(w('buka',29),'keys',-15);fx(w('masuk',29)-0.1,'click',-14);
sh(S0(30)-0.1,{k:'foot',src:'ui_desktop',off:0,grade:false,rate:0.8,lt:{t:'Aplikasi desktop',s:'Mac · Windows',at:w('Mac',30)-0.4}});
sh(S0(31)-0.1,{k:'foot',src:'ui_mobile',off:0,grade:false,lt:{t:'Aplikasi mobile',s:'iOS · Android',at:w('iOS',31)-0.4}});
sh(S0(32)-0.1,{k:'foot',src:'ui_home',off:6,grade:false,cam:push(S0(32),S0(33)+1.3,1,1.1,960,540)});
sh(w('HP',33)-0.3,{k:'foot',src:'ui_dispatch',off:0,grade:false});
sh(S0(34)+0.4,{k:'foot',src:'d_couch',off:1,cam:push(S0(34)+0.4,S1(34),1.04,1.1,980,480)});

// ===== BAB 03 =====
card(35,'03','Mengenal',' model Claude','Model dan Effort');
sh(S0(36)-0.1,{k:'ui',ui:'chat',bg:'peach',model:'Sonnet 5.5',picker:{at:S0(36)+0.2,sel:[[0,1]],check:1,effort:[[0,1]]},
  cam:[[S0(36),...C(1.0,960,540)],[S0(36)+0.8,...C(1.4,1330,600)],[S1(36),...C(1.4,1330,600)]],cur:[[S0(36)-0.1,1300,990],[S0(36)+0.15,1480,905]],clicks:[S0(36)+0.15]});
fx(S0(36)+0.15,'click',-14);
sh(S0(37)-0.1,{k:'triptych',cols:[{t:'Kecepatan',s:'Jawaban cepat untuk tugas ringan',at:w('kecepatan',38)},{t:'Seimbang',s:'Untuk pekerjaan sehari-hari',at:w('seimbang',38)},{t:'Mendalam',s:'Untuk analisis yang kompleks',at:w('kompleks',38)-0.3}]});
sh(S0(39)-0.1,{k:'ui',ui:'chat',bg:'cream',model:'Haiku 5.5',picker:{at:S0(39)-0.1,sel:[[S0(40),1],[S0(40)+0.4,2],[S0(43),2],[S0(43)+0.4,1],[S0(46),1],[S0(46)+0.4,0]],check:2,effort:[[0,1]]},
  cam:[[S0(39),...C(1.45,1330,600)],[S1(49),...C(1.45,1330,600)]],cur:[[S0(40),1250,700],[S0(40)+0.4,1250,620],[S0(43),1250,620],[S0(43)+0.4,1250,540],[S0(46),1250,540],[S0(46)+0.4,1250,460]],clicks:[S0(40)+0.45,S0(43)+0.45,S0(46)+0.45],
  t1x:S0(41)});
[40,43,46].forEach(i=>fx(S0(i)+0.45,'click',-14));
sh(S0(41)-0.1,{k:'foot',src:'d_typing',off:4,rate:1.6,lt:{t:'Haiku',s:'Cepat dan efisien · merangkum, klasifikasi, tugas ringan',at:S0(41)}});
sh(S0(43)-0.1,{k:'ui',ui:'chat',bg:'cream',model:'Sonnet 5.5',picker:{at:S0(43)-0.2,sel:[[S0(43),2],[S0(43)+0.4,1]],check:1,effort:[[0,1]]},cam:[[S0(43),...C(1.45,1330,600)]],cur:[[S0(43),1250,620],[S0(43)+0.4,1250,540]],clicks:[S0(43)+0.45]});
sh(S0(44)-0.1,{k:'foot',src:'d_writing',off:4,lt:{t:'Sonnet',s:'Seimbang · menulis, analisis, coding, riset',at:S0(44)}});
sh(S0(46)-0.1,{k:'ui',ui:'chat',bg:'cream',model:'Opus 5.5',picker:{at:S0(46)-0.2,sel:[[S0(46),1],[S0(46)+0.4,0]],check:0,effort:[[0,1]]},cam:[[S0(46),...C(1.45,1330,600)]],cur:[[S0(46),1250,540],[S0(46)+0.4,1250,460]],clicks:[S0(46)+0.45]});
sh(S0(47)-0.1,{k:'foot',src:'d_whiteboard',off:1,cam:push(S0(47),S1(48),1,1.1,1100,460),lt:{t:'Opus',s:'Untuk pekerjaan yang lebih kompleks',at:S0(47)+0.2}});
sh(S0(49)-0.1,{k:'statement',x:150,y:380,lines:[{t:'Ketersediaan model bisa berbeda',fs:84,at:S0(49)},{t:'tergantung paket dan akun lo.',fs:84,st:'italic',color:'#C8643E',at:w('paket',49)-0.3,mt:12}]});
sh(S0(50)-0.1,{k:'foot',src:'ui_effort',off:0,grade:false,cam:[[S0(50),...C(1)],[w('Effort',50)-0.2,...C(1)],[w('Effort',50)+0.4,...C(1.25,960,560)],[S1(50),...C(1.3,960,560)]]});
sh(S0(51)-0.1,{k:'mg',mg:'effort',dot:[[S0(51),0.5],[w('tinggi',52),0.5],[w('tinggi',52)+0.8,1]],notes:[{x:260,t:'Penalaran lebih mendalam',s:'cocok untuk masalah rumit',at:w('mendalam',52)-0.3},{x:1000,t:'Waktu dan sumber daya lebih besar',s:'jawaban lebih lama, pemakaian lebih banyak',at:w('waktu',53)-0.2}]});
sh(S0(54)-0.1,{k:'statement',x:150,y:300,under:{src:'d_office',blur:14,wash:.62},lines:[{t:'Nggak semua pekerjaan',fs:110,at:S0(54)},{t:'butuh yang tertinggi.',fs:110,st:'italic',color:'#C8643E',at:w('tertinggi',54)-0.4,mt:8},
  {t:'Sehari-hari: standar. Kompleks: naikkan.',fs:44,st:'sans',color:'#3B3934',at:S0(55)+0.3,mt:60}]});

// ===== BAB 04 =====
card(57,'04','Fitur-fitur',' Claude','8 fitur yang perlu lo kenal');
sh(S0(58)-0.1,{k:'foot',src:'ui_home',off:9,grade:false,cam:push(S0(58),S1(58),1.08,1,960,540)});
sh(S0(59)-0.1,{k:'statement',x:150,y:380,lines:[{t:'01',fs:60,st:'anton',color:'#C8643E',at:S0(59)},{t:'Chat & File Upload',fs:130,at:S0(59)+0.2,mt:8}]});
sh(S0(60)-0.1,{k:'foot',src:'d_docstack',off:0,cam:push(S0(60),w('PDF',60)+0.4,1.0,1.08,960,500)});fx(S0(60),'thump',-12);
sh(w('PDF',60)+0.4,{k:'ui',ui:'chat',bg:'peach',greet:'Good morning',file:'laporan-penelitian.pdf',fileSub:'PDF · 42 halaman',fileAt:S0(61)-0.2,drop:[w('PDF',60)+1.2,S0(61)-0.2],
  cur:[[w('PDF',60)+0.5,1820,980],[S0(61)-0.3,820,520],[S0(61)+0.5,860,560]],clicks:[S0(61)-0.25],
  cam:[[w('PDF',60)+0.4,...C(1.0,960,540)],[S0(61),...C(1.3,900,470)],[S1(61),...C(1.3,900,470)]]});fx(S0(61)-0.25,'click',-14);
sh(S0(62)-0.1,{k:'foot',src:'d_binder',off:1,rate:1.4});
sh(S0(63)-0.1,{k:'ui',ui:'chat',bg:'peach',side:false,ww:1300,wx:310,msgs:[{u:'Apa poin utama dan kesimpulan dari laporan ini?',at:S0(63)-0.1},{a:'Poin utama: (1) minat baca mahasiswa turun 18% dalam dua tahun, (2) penggunaan media sosial berkorelasi negatif dengan durasi membaca, (3) program literasi kampus belum menjangkau mahasiswa tingkat akhir. Kesimpulannya, intervensi perlu fokus pada kebiasaan, bukan hanya akses.',at:S0(63)+0.5,wps:9}],
  cam:[[S0(63),...C(1.05,960,480)],[S1(63),...C(1.15,960,520)]]});
sh(S0(64)-0.1,{k:'statement',x:150,y:380,lines:[{t:'02',fs:60,st:'anton',color:'#C8643E',at:S0(64)},{t:'Web Search',fs:130,at:S0(64)+0.2,mt:8}]});
sh(S0(65)-0.1,{k:'ui',ui:'chat',bg:'sand',side:false,ww:1300,wx:310,msgs:[{u:'Apa perkembangan terbaru teknologi baterai mobil listrik tahun ini?',at:S0(65)},
  {a:'Ada tiga arah utama yang banyak dibahas: baterai solid-state yang mulai diuji di kendaraan produksi, baterai natrium-ion untuk mobil yang lebih murah, dan pengisian daya yang makin cepat.',at:S0(65)+0.6,search:{at:S0(65)+0.8,done:w('membandingkan',66),n:14,q:['baterai solid-state 2026','natrium-ion EV','fast charging terbaru']},textAt:w('membandingkan',66)+0.2,wps:8,cite:['reuters.com','nature.com','iea.org','theverge.com'],citeAt:w('sumber',67)-0.3}],
  cam:[[S0(65),...C(1.1,960,430)],[w('membandingkan',66),...C(1.1,960,470)],[w('sumber',67)-0.4,...C(1.45,820,690)],[S1(67),...C(1.45,820,690)]]});
sh(S0(68)-0.1,{k:'statement',x:150,y:380,lines:[{t:'03',fs:60,st:'anton',color:'#C8643E',at:S0(68)},{t:'Projects',fs:130,at:S0(68)+0.2,mt:8}]});
sh(S0(69)-0.1,{k:'ui',ui:'project',bg:'cream',name:'Skripsi',insText:'Gunakan gaya penulisan akademik, APA 7. Fokus pada pengaruh media sosial terhadap minat baca mahasiswa.',insAt:S0(71)+0.3,cps:32,
  files:[{n:'proposal-skripsi.pdf',s:'PDF',k:'pdf2',at:w('dokumen',71)},{n:'kuesioner-final.docx',s:'DOCX',k:'word',at:w('dokumen',71)+0.4},{n:'data-responden.xlsx',s:'XLSX',k:'excel',at:w('dokumen',71)+0.8}],
  cam:[[S0(69),...C(1.0,960,540)],[S0(70),...C(1.0,960,540)],[S0(70)+0.4,...C(1.6,320,420)],[S0(71)-0.1,...C(1.6,320,420)],[S0(71)+0.2,...C(1.35,1500,520)],[S1(72),...C(1.35,1500,560)]]});
fx(S0(71)+0.3,'keys',-16);
sh(S0(73)-0.1,{k:'statement',x:150,y:380,lines:[{t:'04',fs:60,st:'anton',color:'#C8643E',at:S0(73)},{t:'Artifacts',fs:130,at:S0(73)+0.2,mt:8}]});
sh(S0(74)-0.1,{k:'foot',src:'ui_artifact',off:0,grade:false,cam:push(S0(74),S1(74),1,1.06,960,540)});
sh(S0(75)-0.1,{k:'foot',src:'ui_deck',off:0,grade:false,cam:push(S0(75),S1(76),1.06,1,960,540)});
sh(S0(77)-0.1,{k:'statement',x:150,y:380,lines:[{t:'05',fs:60,st:'anton',color:'#C8643E',at:S0(77)},{t:'Skills',fs:130,at:S0(77)+0.2,mt:8}]});
sh(S0(78)-0.1,{k:'foot',src:'d_binder',off:4});
sh(w('berulang',78)+0.2,{k:'foot',src:'d_binder',off:6,cam:push(w('berulang',78)+0.2,S0(79),1.15,1.15,900,600)});
sh(S0(79)-0.1,{k:'foot',src:'ui_skills',off:0,grade:false,cam:push(S0(79),S1(79),1,1.05,960,540)});
sh(S0(80)-0.1,{k:'statement',x:150,y:320,under:{src:'d_writing',blur:14,wash:.6},lines:[{t:'Format laporan lo,',fs:110,at:S0(80)+0.2},{t:'dijelaskan sekali.',fs:110,st:'italic',color:'#C8643E',at:S0(81),mt:8},{t:'Dipakai konsisten setiap kali Skill digunakan.',fs:44,st:'sans',color:'#3B3934',at:S0(82),mt:50}]});
sh(S0(83)-0.1,{k:'statement',x:150,y:380,lines:[{t:'06',fs:60,st:'anton',color:'#C8643E',at:S0(83)},{t:'Connectors',fs:130,at:S0(83)+0.2,mt:8}]});
sh(S0(84)-0.1,{k:'foot',src:'ui_connect',off:0,grade:false});
sh(S0(84)+3.2,{k:'foot',src:'ui_slack',off:0,grade:false});
sh(S0(84)+6.0,{k:'foot',src:'ui_sheets',off:0,grade:false});
sh(S0(85)-0.1,{k:'ui',ui:'chat',bg:'peach',greet:' ',menu:{at:S0(85)+0.2,items:[{t:'Web search',on:0},{t:'Research'},{t:'Google Drive',icon:'google-drive',on:S0(85)+1.0}]},
  cur:[[S0(85),900,800],[S0(85)+0.15,690,762],[S0(85)+0.9,1100,610]],clicks:[S0(85)+0.15,S0(85)+1.0],
  typeText:'Cari dokumen proposal skripsi gue di Google Drive',typeAt:S0(85)+2.0,cps:24,cam:[[S0(85),...C(1.0,960,540)],[S0(85)+0.5,...C(1.4,880,560)],[S1(85),...C(1.4,880,600)]]});
fx(S0(85)+0.15,'click',-14);fx(S0(85)+1.0,'click',-14);
sh(S0(86)-0.1,{k:'statement',x:150,y:380,lines:[{t:'07',fs:60,st:'anton',color:'#C8643E',at:S0(86)},{t:'Memory & Preferences',fs:130,at:S0(86)+0.2,mt:8}]});
sh(S0(87)-0.1,{k:'ui',ui:'settings',bg:'cream',page:'profile',prefText:'Gunakan bahasa Indonesia yang santai. Jawab dengan poin-poin singkat dan fokus ke kebutuhan penelitian.',prefAt:S0(88)+0.2,cps:26,memAt:S0(87)+1.5,
  cur:[[S0(87),1400,700],[S0(87)+1.2,1505,612]],clicks:[S0(87)+1.45],
  cam:[[S0(87),...C(1.0,960,540)],[S0(87)+0.6,...C(1.35,1150,640)],[S0(88),...C(1.35,1150,640)],[S0(88)+0.4,...C(1.4,1000,400)],[S1(89),...C(1.4,1000,420)]]});
fx(S0(87)+1.45,'click',-14);fx(S0(88)+0.2,'keys',-16);
sh(S0(90)-0.1,{k:'statement',x:150,y:380,lines:[{t:'08',fs:60,st:'anton',color:'#C8643E',at:S0(90)},{t:'Research',fs:130,at:S0(90)+0.2,mt:8}]});
sh(S0(91)-0.1,{k:'split',a:{src:'d_check',off:1},b:{src:'d_office',off:0,rate:1.5},lt:{t:'Web Search: mencari informasi',s:'Research: investigasi yang lebih mendalam',at:S0(91)+0.6}});
sh(S0(92)-0.1,{k:'ui',ui:'research',bg:'sand',report:'Perbandingan teori Uses & Gratifications dan TAM',doneAt:S0(94)+0.3,count:[[S0(92),0],[S0(94),48]],
  steps:[{t:'Menyusun rencana riset',at:S0(92),d:0.8},{t:'Mencari literatur utama',at:S0(92)+1.0,d:1.4},{t:'Mengembangkan pencarian dari temuan awal',at:S0(92)+2.8,d:1.6},{t:'Membandingkan sumber',at:S0(93),d:2.0},{t:'Menyusun laporan dengan sitasi',at:S0(93)+2.6,d:2.4}],
  cam:[[S0(92),...C(1.1,960,520)],[S0(94),...C(1.1,960,560)],[S0(94)+0.6,...C(1.3,960,800)],[S1(94),...C(1.3,960,800)]]});
sh(S0(95)-0.1,{k:'statement',x:150,y:380,lines:[{t:'Dan kemampuan lain',fs:110,at:S0(95)},{t:'yang juga perlu lo kenali.',fs:110,st:'italic',color:'#C8643E',at:w('perlu',95)-0.3,mt:8}]});
sh(S0(96)-0.1,{k:'foot',src:'ui_code',off:1,grade:false,lt:{t:'Claude Code',s:'pemrograman dan pengembangan software',at:S0(96)+0.2}});
sh(S0(97)-0.1,{k:'foot',src:'ui_chrome',off:0,grade:false,lt:{t:'Claude in Chrome',s:'berinteraksi dengan halaman web',at:S0(97)+0.2}});
sh(S0(98)-0.1,{k:'foot',src:'ui_sheets',off:2,grade:false,lt:{t:'Spreadsheet & presentasi',s:'bekerja langsung dengan file',at:S0(98)+0.2}});
sh(w('presentasi',98)+0.4,{k:'foot',src:'ui_deck',off:5,grade:false});
sh(S0(99)-0.1,{k:'statement',x:150,y:400,lines:[{t:'Ketersediaan fitur bisa berbeda',fs:80,at:S0(99)},{t:'tergantung paket, platform, dan pengaturan.',fs:80,st:'italic',color:'#C8643E',at:w('paket',99)-0.3,mt:10}]});

// ===== BAB 05 =====
card(100,'05','Gratis',' atau berbayar?','Paket Claude');
sh(S0(101)-0.1,{k:'statement',x:150,y:390,lines:[{t:'Nggak harus.',fs:180,st:'italic',color:'#C8643E',at:S0(101)}]});
sh(S0(102)-0.1,{k:'foot',src:'d_students',off:0,cam:push(S0(102),S1(102),1,1.06,960,500),lt:{t:'Paket gratis',s:'kemampuan dasar untuk mulai',at:S0(102)+0.4}});
sh(S0(103)-0.1,{k:'ui',ui:'chat',bg:'peach',greet:'Good morning',file:'materi-kuliah.pdf',fileSub:'PDF · 12 halaman',fileAt:S0(103)+0.8,typeText:'Bikinin 5 pertanyaan latihan dari materi ini',typeAt:S0(103)+1.6,cps:24,
  cam:[[S0(103),...C(1.2,960,520)],[S1(104),...C(1.25,960,520)]]});fx(S0(103)+1.6,'keys',-16);
sh(S0(105)-0.1,{k:'statement',x:150,y:360,lines:[{t:'Lalu, apa bedanya',fs:120,at:S0(105)},{t:'dengan paket berbayar?',fs:120,st:'italic',color:'#C8643E',at:w('berbayar',105)-0.4,mt:8}]});
sh(S0(106)-0.1,{k:'numbers',head:'Tiga hal utama',headAt:S0(106),rows:[{t:'Batas penggunaan lebih besar',at:S0(107)},{t:'Lebih banyak model dan kemampuan',at:S0(108)},{t:'Fitur dan kapasitas tambahan',at:S0(109)}]});
sh(S0(110)-0.1,{k:'ui',ui:'plans',bg:'cream',cardAt:[S0(110),S0(110)+0.2,S0(110)+0.4],hl:[[S0(110),-1],[w('Pro',110),1],[w('Max',110),2],[S0(111)+0.5,2]],
  cam:[[S0(110),...C(1.0,960,540)],[w('Pro',110),...C(1.0,960,540)],[w('Pro',110)+0.5,...C(1.4,960,520)],[w('Max',110),...C(1.4,960,520)],[w('Max',110)+0.5,...C(1.25,1250,540)],[S1(111),...C(1.25,1250,540)]]});
sh(S0(112)-0.1,{k:'statement',x:150,y:390,lines:[{t:'Siapa yang butuh paket berbayar?',fs:96,at:S0(112)}]});
sh(S0(113)-0.1,{k:'foot',src:'d_couch',off:3,lt:{t:'Sesekali pakai',s:'paket gratis biasanya cukup',at:S0(113)+1.5}});
sh(S0(114)-0.1,{k:'foot',src:'d_daily',off:2,cam:push(S0(114),S1(114),1,1.06,900,500),lt:{t:'Pakai setiap hari',s:'kuliah, kerja, riset, produksi konten → Pro',at:S0(114)+2.5}});
sh(S0(115)-0.1,{k:'foot',src:'d_office',off:2,lt:{t:'Penggunaan jauh lebih intensif',s:'→ Max',at:S0(115)+0.4}});
sh(S0(116)-0.1,{k:'statement',x:150,y:300,lines:[{t:'Mulai dari gratis.',fs:140,at:S0(116)},{t:'Pelajari, pahami, lalu upgrade saat perlu.',fs:56,st:'sans',color:'#3B3934',at:S0(117),mt:40}]});
sh(S0(118)-0.1,{k:'statement',bg:'terra',x:150,y:380,lines:[{t:'Jangan berlangganan',fs:120,color:'#F7F2EA',at:S0(118)},{t:'karena takut ketinggalan.',fs:120,st:'italic',color:'#fff',at:w('takut',118)-0.3,mt:8}],cam:[[w('takut',118),...C(1)],[w('takut',118)+0.5,...C(1.04,700,560)]]});

// ===== BAB 06 =====
card(119,'06','Kenapa limit',' cepat habis?','Cara kerja limit');
sh(S0(120)-0.1,{k:'ui',ui:'chat',bg:'sand',side:false,ww:1300,wx:310,model:'Opus 5.5',msgs:[{u:'Analisis lagi bab 2 dengan teori yang tadi',at:S0(120)-0.1},{a:'Baik, saya bandingkan kerangka teori di bab 2 dengan temuan dari bab 4...',at:S0(120)+0.5,wps:8,h:160}],banner:{at:w('notifikasi',120),t:'Kamu sudah mencapai batas penggunaan sesi ini · reset pukul 15.00'},
  cam:[[S0(120),...C(1.05,960,500)],[w('notifikasi',120),...C(1.05,960,500)],[w('notifikasi',120)+0.4,...C(1.35,960,700)],[S1(120),...C(1.35,960,700)]]});fx(w('notifikasi',120),'tick',-12);
sh(S0(121)-0.1,{k:'foot',src:'d_frustrated',off:0.5,cam:push(S0(121),S1(122),1,1.08,960,420)});
sh(S0(123)-0.1,{k:'statement',x:150,y:300,lines:[{t:'Bukan cuma berapa kali',fs:110,at:S0(123)},{t:'lo kirim pesan.',fs:110,at:w('mengirim',123)-0.2,mt:4},{t:'Tapi seberapa besar sumber daya yang dipakai.',fs:56,st:'sans',color:'#C8643E',at:w('sumber',123)-0.4,mt:40}]});
sh(S0(124)-0.1,{k:'split',a:{src:'d_couch',off:5},b:{src:'phone',off:1},lt:{t:'Seperti kuota internet di HP',s:'kirim pesan teks ≠ streaming video',at:S0(125)}});
sh(S0(126)-0.1,{k:'statement',x:150,y:390,lines:[{t:'Sama-sama internet,',fs:110,at:S0(126)},{t:'konsumsinya berbeda.',fs:110,st:'italic',color:'#C8643E',at:w('konsumsi',126)-0.3,mt:8}]});
sh(S0(127)-0.1,{k:'index',x:150,y:170,w:1300,head:'Faktor yang memengaruhi limit',fs:72,rows:[{n:'01',t:'Panjang percakapan',at:S0(127)+0.6},{n:'02',t:'File yang diunggah',at:S0(127)+0.9},{n:'03',t:'Model dan Effort',at:S0(127)+1.2},{n:'04',t:'Fitur tambahan',at:S0(127)+1.5}]});
sh(S0(128)-0.1,{k:'statement',x:150,y:380,lines:[{t:'01',fs:60,st:'anton',color:'#C8643E',at:S0(128)},{t:'Panjang percakapan',fs:120,at:S0(128)+0.2,mt:8}]});
sh(S0(130)-0.1,{k:'mg',mg:'context',n:[[S0(130),2],[S1(131),16]]});
sh(S0(132)-0.1,{k:'ui',ui:'chat',bg:'peach',greet:'Good morning',newChatAt:w('baru',132)-0.3,cur:[[S0(132),900,600],[w('baru',132)-0.35,380,230]],clicks:[w('baru',132)-0.3],
  cam:[[S0(132),...C(1.0,960,540)],[w('baru',132)-0.8,...C(1.0,960,540)],[w('baru',132)-0.2,...C(1.6,420,300)],[S1(132),...C(1.6,420,300)]]});fx(w('baru',132)-0.3,'click',-13);
sh(S0(133)-0.1,{k:'statement',x:150,y:380,lines:[{t:'02',fs:60,st:'anton',color:'#C8643E',at:S0(133)},{t:'File yang diunggah',fs:120,at:S0(133)+0.2,mt:8}]});
sh(S0(134)-0.1,{k:'foot',src:'d_docstack',off:2,cam:push(S0(134),S1(135),1.0,1.12,960,460),lt:{t:'Jumlah halaman · ukuran · struktur · kompleksitas',at:w('jumlah',135)}});fx(S0(134),'thump',-14);
sh(S0(136)-0.1,{k:'statement',x:150,y:380,lines:[{t:'03',fs:60,st:'anton',color:'#C8643E',at:S0(136)},{t:'Model dan Effort',fs:120,at:S0(136)+0.2,mt:8}]});
sh(S0(137)-0.1,{k:'foot',src:'ui_effort',off:3,grade:false,cam:[[S0(137),...C(1.6,1150,560)],[S1(138),...C(1.7,1150,560)]]});
sh(S0(139)-0.1,{k:'statement',x:150,y:380,lines:[{t:'04',fs:60,st:'anton',color:'#C8643E',at:S0(139)},{t:'Fitur tambahan',fs:120,at:S0(139)+0.2,mt:8}]});
sh(S0(140)-0.1,{k:'mg',mg:'bars',hl:3,rows:[{t:'Chat biasa',v:.22,at:S0(140)+0.2},{t:'Web Search',v:.45,at:w('Web',140)},{t:'Connectors & tools',v:.6,at:w('tools',140)},{t:'Research',v:.95,at:w('Research',140)+0.2}]});
sh(S0(142)-0.1,{k:'statement',x:150,y:390,lines:[{t:'Bagaimana sistem reset-nya?',fs:110,at:S0(142)}]});
sh(S0(143)-0.1,{k:'ui',ui:'settings',bg:'cream',page:'usage',barAt:S0(143)+0.3,cur:[[S0(143),700,700],[S0(144)+0.3,290,455]],clicks:[S0(144)+0.35],
  cam:[[S0(143),...C(1.0,960,540)],[S0(143)+0.6,...C(1.3,1100,520)],[w('Usage',144),...C(1.3,1100,520)],[w('Usage',144)+0.5,...C(1.55,1150,470)],[S1(146),...C(1.55,1150,470)]]});
sh(S0(147)-0.1,{k:'statement',x:150,y:360,lines:[{t:'5 cara pakai Claude',fs:120,at:S0(147)},{t:'supaya lebih efisien.',fs:120,st:'italic',color:'#C8643E',at:w('efisien',147)-0.3,mt:8}]});
sh(S0(149)-0.1,{k:'ui',ui:'chat',bg:'peach',greet:'Good morning',newChatAt:w('chat',150)-0.2,cur:[[S0(149),900,600],[w('chat',150)-0.3,380,230]],clicks:[w('chat',150)-0.2],
  cam:[[S0(149),...C(1.6,420,300)],[S1(151),...C(1.6,420,300)]],lt:{t:'Tips 1',s:'Pisahkan percakapan per topik',at:S0(149)+0.2}});fx(w('chat',150)-0.2,'click',-13);
sh(S0(152)-0.1,{k:'ui',ui:'compare',bg:'cream',left:['tolong bikinin ringkasan','eh pakai bahasa santai','maksimal 5 poin','fokus ke metode','tambahin kesimpulan juga'],lAt:S0(152)+0.4,lStep:0.45,
  right:'Buat ringkasan bab 3 skripsi gue:\n• bahasa santai\n• maksimal 5 poin\n• fokus ke metode penelitian\n• tutup dengan kesimpulan singkat',rAt:w('susun',153),cps:70,lt:{t:'Tips 2',s:'Instruksi yang jelas sejak awal',at:S0(152)+0.2}});
sh(S0(154)-0.1,{k:'ui',ui:'project',bg:'cream',name:'Skripsi',insText:'Gunakan gaya penulisan akademik, APA 7.',insAt:0,cps:999,files:[{n:'proposal-skripsi.pdf',s:'PDF',k:'pdf2',at:0},{n:'kuesioner-final.docx',s:'DOCX',k:'word',at:0},{n:'data-responden.xlsx',s:'XLSX',k:'excel',at:0}],
  cam:[[S0(154),...C(1.0,960,540)],[S0(155),...C(1.45,1500,560)],[S1(157),...C(1.5,1500,600)]],lt:{t:'Tips 3',s:'Manfaatkan Projects',at:S0(154)+0.2}});
sh(S0(158)-0.1,{k:'ui',ui:'chat',bg:'peach',model:'Haiku 5.5',picker:{at:S0(158)-0.2,sel:[[S0(158),1],[S0(158)+0.6,2]],check:2,effort:[[0,0]]},cur:[[S0(158),1250,540],[S0(158)+0.6,1250,620]],clicks:[S0(158)+0.65],
  cam:[[S0(158),...C(1.45,1330,600)]],lt:{t:'Tips 4',s:'Model dan Effort sesuai kebutuhan',at:S0(158)+0.2}});fx(S0(158)+0.65,'click',-14);
sh(S0(160)-0.1,{k:'ui',ui:'chat',bg:'peach',greet:' ',menu:{at:S0(160)+0.2,items:[{t:'Web search'},{t:'Research'},{t:'Google Drive',icon:'google-drive',on:S0(161)+0.5}]},cur:[[S0(160),900,800],[S0(161)+0.4,1100,610]],clicks:[S0(161)+0.5],
  cam:[[S0(160),...C(1.4,880,560)]],lt:{t:'Tips 5',s:'Connectors dan fitur tambahan secara selektif',at:S0(160)+0.2}});fx(S0(161)+0.5,'click',-14);
sh(S0(162)-0.1,{k:'statement',x:150,y:330,lines:[{t:'Bukan sekadar mengurangi pesan,',fs:96,at:S0(162)},{t:'tapi membuat setiap interaksi',fs:96,at:w('membuat',162)-0.2,mt:6},{t:'lebih efektif.',fs:120,st:'italic',color:'#C8643E',at:w('efektif',162)-0.3,mt:6}]});

// ===== PENUTUP =====
sh(S0(163)-0.2,{k:'index',x:150,y:200,w:1300,head:'3 hal yang perlu diingat',fs:72,rows:[{n:'01',t:'Bukan sekadar chatbot',at:S0(164)},{n:'02',t:'Pahami fungsi setiap fitur',at:S0(166)},{n:'03',t:'Pahami cara kerja limit',at:S0(168)}],
  cam:[[S0(163),...C(1)],[S0(164),...C(1)],[S0(164)+0.4,...C(1.15,700,430)]],t1x:S0(164)+1.4});fx(S0(163)-0.2,'impact',-11);
sh(S0(165)-0.1,{k:'foot',src:'ui_artifact',off:2,grade:false});
sh(w('menulis',165)-0.1,{k:'foot',src:'d_writing',off:6});
sh(w('riset',165)-0.1,{k:'foot',src:'d_check',off:6});
sh(w('menyelesaikan',165)-0.1,{k:'foot',src:'d_whiteboard',off:6});
sh(S0(166)-0.1,{k:'index',x:150,y:200,w:1300,head:'3 hal yang perlu diingat',fs:72,rows:[{n:'01',t:'Bukan sekadar chatbot',at:0},{n:'02',t:'Pahami fungsi setiap fitur',at:0},{n:'03',t:'Pahami cara kerja limit',at:S0(168)}],cam:[[S0(166),...C(1.15,700,560)]]});
sh(S0(167)-0.1,{k:'foot',src:'ui_skills',off:4,grade:false,lt:{t:'Projects · Skills · Connectors · Research',s:'konteks · konsistensi · integrasi · investigasi',at:S0(167)+0.3}});
sh(S0(168)-0.1,{k:'ui',ui:'settings',bg:'cream',page:'usage',barAt:S0(168),cam:[[S0(168),...C(1.45,1150,470)],[S1(169),...C(1.55,1150,470)]]});
sh(S0(170)-0.1,{k:'foot',src:'d_close',off:2,cam:push(S0(170),S1(170),1.12,1.0,960,500)});
sh(S0(170)+3.2,{k:'statement',x:150,y:340,under:{src:'d_close',off:8,blur:12,wash:.55},lines:[{t:'Semakin paham cara kerjanya,',fs:100,at:S0(170)+3.3},{t:'semakin maksimal hasilnya.',fs:100,st:'italic',color:'#C8643E',at:w('maksimal',170)-0.3,mt:8}]});
sh(S0(171)-0.1,{k:'foot',src:'ui_code',off:4,grade:false,lt:{t:'Selanjutnya',s:'Claude untuk menyelesaikan pekerjaan nyata',at:S0(171)+0.6}});
sh(S0(172)-0.2,{k:'end',at:S0(172)-0.1,noWM:true});fx(S0(172)-0.2,'shimmer',-14);

// resolve: sort, each shot ends where the next starts
L.sort((a,b)=>a.t0-b.t0);L.forEach((s,i)=>{s.t1=i<L.length-1?L[i+1].t0:V.dur;});
// auto SFX from the user's pack (video/sfx/user): every cut and UI action gets a cue unless one is already near
{const near=(t,r=0.22)=>FX.some(x=>Math.abs(x[0]-t)<r);const add=(t,n,g,r)=>{if(t>0&&t<V.dur-0.3&&!near(t,r))FX.push([t,n,g]);};
 const TYPE={card:1,statement:1,index:1,numbers:1,reveal:1,triptych:1,compare:1,end:1};let f=0;
 L.forEach((s,i)=>{const t=s.t0;
  if(s.k==='card'){add(t-0.5,'riser',-11,0.1);}
  else if(s.k==='foot'||s.k==='split'){add(t-0.12,(f++%2)?'swoosh':'whoosh',-12);}
  else if(s.k==='ui'){add(t,'pop',-12);}
  else if(s.k==='mg'){add(t,'shimmer',-13);}
  else if(TYPE[s.k]){add(t-0.08,i%3?'streak':'thump',-13);}
  if(s.lt&&s.lt.at!=null)add(s.lt.at,'tick',-11);
  (s.rows||[]).forEach(r=>{if(r&&r.at)add(r.at,'tick',-12,0.15);});
  (s.lines||[]).forEach((l,j)=>{if(j>0&&l.at)add(l.at,'tick',-13,0.15);});
  (s.clicks||[]).forEach(c=>add(c,'click',-11,0.1));
  if(s.typeText&&s.typeAt!=null){const d=s.typeText.length/(s.cps||20);for(let k=0;k<d;k+=0.45)add(s.typeAt+k,'keys',-15,0.2);}
  if(s.sendAt!=null)add(s.sendAt+0.7,'ping',-13,0.3);
 });}
window.EDIT={shots:L,sfx:FX,total:V.dur,watermark:'NotYourLecture'};
})();
