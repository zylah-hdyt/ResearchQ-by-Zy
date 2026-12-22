// yt1 "Claude Complete Beginner's Guide" — look YT-A. IDs in comments = youtube-motion-catalog.md (I# element, T# transition).
// Scenes are keyed to VO sentences (vo_words.js): sc(i0, ...) starts just before sentence i0 and runs until the next scene.
(()=>{
const V=window.VO,S0=i=>V.sents[i].t0,S1=i=>V.sents[i].t1;
const w=(word,i)=>W(word,typeof i==='number'&&i<200?S0(i):i);      // word in sentence i (or after time)
const C={ink:'#1C1C1E',indigo:'#5D5BE4',claude:'#D97757',blue:'#2F80FF',green:'#22C55E',amber:'#F08A3C',red:'#E5484D',grey:'#8E8E93'};
const LX=470,RX=1330,CY=430;                                          // left hero column / right content column
// ---- element helpers ----
const card=(x,y,icon,ic,title,sub,at,o={})=>({type:'card',x,y,w:o.w||440,icon,ic,title,sub,at,enter:o.enter||'fly',fs:o.fs||30,out:o.out,exit:o.exit,k:o.k,sq:o.sq});
const pill=(x,y,text,color,at,o={})=>({type:'pill',x,y,text,color,at,icon:o.icon,fs:o.fs||28,enter:o.enter||'pop',out:o.out,exit:o.exit,k:o.k,z:o.z});
const logo=(x,y,glyph,gc,label,at,o={})=>({type:'logo',x,y,glyph,gc,label,at,size:o.size||120,enter:o.enter||'pop',out:o.out,ls:o.ls});
const wordLogo=(x,y,text,color,label,at,o={})=>({type:'html',x,y,at,enter:o.enter||'pop',html:`<div class="card" style="width:${o.size||120}px;height:${o.size||120}px;border-radius:${(o.size||120)*.24}px;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:${o.fs||22}px;color:${color};letter-spacing:-.01em">${text}</div>${label?`<div style="position:absolute;left:50%;top:${(o.size||120)+22}px;transform:translateX(-50%);font-size:18px;color:#8E8E93;font-weight:600;white-space:nowrap">${label}</div>`:''}`});
const clogo=(x,y,icon,label,at,o={})=>({type:'logo',x,y,glyph:'color/'+icon,label,at,size:o.size||130,enter:o.enter||'pop',ls:o.ls,out:o.out});
const app=(x,y,glyph,mat,label,sub,at,o={})=>({type:'app',x,y,size:o.size||170,mat,glyph,gs:o.gs||0.52,label,sub,at,enter:o.enter||'pop',iso:o.iso,k:o.k,out:o.out,ls:o.ls});
const tile=(x,y,glyph,mat,at,o={})=>({type:'tile',x,y,size:o.size||230,mat,glyph,gs:o.gs||0.5,gc:o.gc,at,enter:o.enter||'drop',upright:true,glow:o.glow,k:o.k,depth:o.depth});
const text=(x,y,t,at,o={})=>({type:'text',x,y,text:t,at,fs:o.fs||48,wt:o.wt||800,color:o.color,enter:o.enter||'rise',out:o.out});
const line=(x,y,dx,dy,at,o={})=>({type:'line',x,y,dx,dy,at,bend:o.bend||0,dash:o.dash,color:o.color,sw:o.sw,dot:o.dot,dur:o.dur,enter:'fade',ed:0.01,z:0});
const NF=window.NF||{};
// real B-roll (Pexels, see footage.json / footage/sources.json)
const foot=(x,y,src,at,o={})=>({type:'footage',x,y,src,at,n:NF[src],loop:o.loop,rate:o.rate,w:o.w||900,h:o.h||Math.round((o.w||900)*9/16),label:o.label,start:o.start,enter:o.enter||'rise',ed:o.ed||0.45,out:o.out,exit:o.exit,k:o.k,r:o.r,z:o.z});
// full-bleed layer: real footage/UI filling the frame, or a full colour panel (o.bg)
const full=(src,at,o={})=>({type:'full',x:960,y:540,src:o.bg?null:src,bg:o.bg,n:NF[src],at,start:o.start,loop:o.loop,rate:o.rate,tint:o.tint,scrim:o.scrim,z0:o.z0,z1:o.z1,enter:o.enter||'fade',ed:o.ed??0.3,out:o.out,exit:o.exit,z:0});
const PANEL={red:'radial-gradient(ellipse 80% 90% at 50% 40%,#E8735A 0%,#C9503A 100%)',blue:'radial-gradient(ellipse 80% 90% at 50% 40%,#E39A5E 0%,#C8743E 100%)',
  indigo:'radial-gradient(ellipse 80% 90% at 50% 40%,#DE8A6A 0%,#C2603F 100%)',claude:'radial-gradient(ellipse 80% 90% at 50% 40%,#E3906F 0%,#C96442 100%)',green:'radial-gradient(ellipse 80% 90% at 50% 40%,#7FB069 0%,#5C8F4A 100%)'};
// v4 (user: "jangan ada lagi icon/animasi tile, kurang realistis"): kinetic typography + real screens instead of iso tiles
const kt=(x,y,lines,at,o={})=>({type:'kt',x,y,lines,at,stg:o.stg,hl:o.hl,hlAt:o.hlAt,hlc:o.hlc,align:o.align,enter:'fade',ed:0.01,out:o.out,exit:o.exit||'blur',k:o.k,sfx:o.sfx});
const BD=(t,fs,o={})=>({t,st:'bold',fs,...o}),SC=(t,fs,o={})=>({t,st:'script',fs,...o}),MI=(t,o={})=>({t,st:'micro',fs:o.fs||28,...o});
const WH={color:'#fff'},WS={color:'#FFF1E8',glow:'rgba(255,255,255,.45)'};
const scr=(x,y,src,at,o={})=>({type:'screen',x,y,src,n:NF[src],at,w:o.w||1000,ry0:o.ry0,ry1:o.ry1,rx:o.rx,dur:o.dur||8,loop:o.loop??true,start:o.start,rate:o.rate,label:o.label,enter:o.enter||'riseblur',ed:o.ed,out:o.out,exit:o.exit,pos:o.pos});
const badge=(x,y,at,ok=true)=>({type:'badge',x,y,at,ok,size:50,enter:'pop',z:3});
const header=(micro,title,at,o={})=>kt(o.x||960,o.y||CY,[MI(micro,{color:'#D97757',fs:30}),...title.split('|').map(l=>BD(l,o.fs||170))],at,{stg:0.08});
const chips=(x,y,items,o={})=>({type:'chips',x,y,w:(o.w||560)*1.12,just:o.just||'center',fs:Math.round((o.fs||24)*1.15),at:items[0].at,enter:'fade',ed:0.01,items});
const chip=(text,at,o={})=>({text,at,...o});
const browser=(x,y,at,o={})=>({type:'html',x,y,at,enter:o.enter||'rise',html:`<div class="card" style="width:${o.w||620}px;border-radius:20px;overflow:hidden">
  <div style="background:#F1F0F4;padding:14px 18px;display:flex;align-items:center;gap:14px"><span style="display:flex;gap:7px"><i style="width:12px;height:12px;border-radius:6px;background:#FF5F57"></i><i style="width:12px;height:12px;border-radius:6px;background:#FEBC2E"></i><i style="width:12px;height:12px;border-radius:6px;background:#28C840"></i></span>
  <span style="flex:1;background:#fff;border-radius:10px;padding:8px 14px;font-size:22px;font-weight:600;color:#3A3A3C;font-family:Mono,monospace">${o.url||'claude.ai'}</span></div>
  <div style="padding:30px 34px;display:flex;flex-direction:column;align-items:center;gap:16px">${o.body||''}</div></div>`});
// feature scene: left iso tile + number + name (I1/I7 hero, T17 title)
const FN={'Chat & File Upload':'Chat &|File Upload','Memory & Preferences':'Memory &|Preferences'};
const feat=(n,name,glyph,mat,i0,extra=[],o={})=>sc(i0,[
  kt(LX,CY-20,[MI(`Fitur 0${n}`,{color:'#D97757'}),...(FN[name]||name).split('|').map(l=>BD(l,FN[name]?104:128))],S0(i0)-0.2,{stg:0.07}),
  ...extra],{in:o.in||'whip'});
const plan=(x,y,name,sub,h,at,col)=>({type:'html',x,y,at,enter:'dot',html:`<div class="card" style="width:300px;height:${h}px;box-sizing:border-box;padding:34px 30px;display:flex;flex-direction:column;justify-content:flex-end;gap:10px;border-radius:34px;background:linear-gradient(170deg,#FFFFFF,#F6EFE7);">
  <div style="font-family:Anton,Inter;font-size:110px;line-height:1;color:${col};text-transform:uppercase">${name}</div><div style="font-size:26px;font-weight:700;color:#6B6B70">${sub}</div></div>`});
// ---- scenes ----
const L=[];function sc(i0,els,o={}){const s={i0,els,in:o.in||'blur',drift:o.drift??0.03,origin:o.origin};L.push(s);return s;}

// ===== BLOK 0 — Pembuka =====
sc(0,[ // I24 chat -> shrinks grey (T5); task cards pop per word (T1)
  kt(960,450,[SC('AI bukan lagi',120),BD('sekadar tempat nanya',150)],0.2,{stg:0.11,hl:[1,2],hlAt:w('nanya',0),out:S0(1)+0.1}),
  full('typing',S0(1)+0.15),
  pill(560,170,'Pekerjaan nyata, bukan cuma tanya jawab','white',S0(1)+0.4,{fs:26,icon:'lucide/briefcase'}),
  card(1240,250,'lucide/file-text',C.blue,'Analisis dokumen','PDF, spreadsheet, laporan',w('menganalisis',1),{w:430,enter:'riseblur'}),
  card(1240,390,'lucide/search',C.indigo,'Riset','cari, bandingkan, rangkum',w('riset',1),{w:430,enter:'riseblur'}),
  card(1240,530,'lucide/presentation',C.amber,'Presentasi','slide siap pakai',w('presentasi',1),{w:430,enter:'riseblur'}),
  pill(1240,660,'Pekerjaan berjam-jam','black',w('berjam',1),{icon:'lucide/hourglass',fs:26})],{in:'cut'});
sc(2,[ // hero reveal: ring + Claude app (I1, I22)
  kt(960,CY+10,[MI('Salah satunya',{fs:32}),SC('Claude',300)],S0(2)+0.1,{stg:0.25,hl:[1,0],hlAt:w('Claude',2)+0.5,hlc:'rgba(217,119,87,.22)'})],{in:'blur'});
sc(3,[ // 4 questions, 2x2 grid (T1 pop per sentence)
  kt(960,CY,[SC('?',220)],S0(3)-0.1),
  card(560,300,'lucide/sparkles',C.claude,'Bisa ngapain aja?','kemampuan Claude',w('ngapain',3),{w:400,enter:'flyL',enter:'riseblur'}),
  card(1360,300,'lucide/layers',C.indigo,'Beda tiap model?','Haiku, Sonnet, Opus',S0(4),{w:400,enter:'riseblur'}),
  card(560,560,'lucide/puzzle',C.blue,'Fitur apa saja?','yang bisa dimanfaatkan',S0(5),{w:400,enter:'flyL',enter:'riseblur'}),
  card(1360,560,'lucide/battery-low',C.red,'Limit cepat habis?','baru beberapa kali pakai',w('limitnya',6),{w:400,enter:'riseblur'})]);
sc(7,[ // roadmap: 3 steps with leader lines (I21)
  kt(960,230,[SC('Di video ini',110)],S0(7)+0.1),
  card(470,CY,'lucide/cpu',C.indigo,'Cara kerja',null,w('cara',7),{w:340,enter:'pop'}),
  line(640,CY,150,0,w('fitur',7)-0.25,{dash:true}),
  card(960,CY,'lucide/puzzle',C.blue,'Fitur penting',null,w('fitur',7),{w:340,enter:'pop'}),
  line(1130,CY,150,0,w('sistem',7)-0.25,{dash:true}),
  card(1450,CY,'lucide/gauge',C.amber,'Sistem limit',null,w('sistem',7),{w:340,enter:'pop'}),
  pill(960,620,'Pakai lebih cerdas','indigo',w('cerdas',8)-0.3,{icon:'lucide/lightbulb'})],{in:'whip'});

// ===== BLOK 1 — Claude itu apa? =====
sc(9,[header('Bagian 01','Claude itu|apa?',S0(9),{fs:190})],{in:'push'});
sc(11,[ // Claude <- Anthropic
  clogo(700,CY-30,'claude-icon','Claude · AI asisten',S0(11),{size:170,ls:28}),
  line(830,CY-30,250,0,w('dikembangkan',11),{dash:true}),
  logo(1240,CY-30,'brands/anthropic','#191919','Anthropic',w('Anthropic',11)-0.1,{size:150})]);
sc(12,[ // I24 chat + capability chips
  foot(960,300,'ui_home',S0(12),{w:720,start:5}),
  chips(960,620,[chip('Menjawab pertanyaan',w('menjawab',12)),chip('Menulis',w('menulis',12)),chip('Merangkum dokumen',w('merangkum',12)),chip('Menganalisis data',w('menganalisis',12)),chip('Membuat file',w('membuat',12))],{w:980,fs:26})]);
sc(13,[ // company vs product (Toyota / Avanza analogy)
  kt(960,CY,[MI('Satu hal yang perlu',{color:'#D97757'}),BD('dibedakan',190)],S0(13)+0.1,{out:w('perusahaannya',14)-0.1}),
  pill(700,175,'Perusahaan','grey',w('perusahaannya',14),{fs:22}),pill(1220,175,'Produk','grey',w('produk',14),{fs:22}),
  logo(700,290,'brands/anthropic','#191919','Anthropic',w('Anthropic',14),{size:120}),
  line(790,290,340,0,w('Claude',14)-0.2,{dash:true}),
  clogo(1220,290,'claude-icon',null,w('Claude',14),{size:120}),
  logo(700,560,'brands/toyota','#EB0A1E','Toyota',w('Toyota',15),{size:120}),
  line(790,560,340,0,w('Avanza',15)-0.2,{dash:true}),
  foot(1260,560,'cars',w('Avanza',15),{w:340,label:'Avanza',r:18}),
  ],{in:'whip'});
sc(17,[ // question, then real footage: huge amounts of text
  pill(960,180,'Bagaimana Claude menjawab?','black',S0(17),{fs:30,icon:'lucide/circle-help'}),
  full('library',w('dilatih',18)-0.2),
  pill(960,470,'Data teks dalam jumlah besar','white',w('besar',18),{fs:34,icon:'lucide/database'})],{in:'zoom',orbAmt:0.5});
sc(19,[ // flow: data -> patterns -> response (I21)
  card(480,CY,'lucide/database',C.blue,'Data teks','jumlah sangat besar',S0(19),{w:380,enter:'pop'}),
  line(680,CY,170,0,w('pola',19)-0.3,{dash:true}),
  card(960,CY,'lucide/brain',C.indigo,'Pola bahasa','dipelajari saat pelatihan',w('pola',19),{w:380,enter:'pop'}),
  line(1160,CY,170,0,w('respons',19)-0.3,{dash:true}),
  card(1440,CY,'lucide/message-circle',C.claude,'Respons','sesuai konteks',w('respons',19),{w:380,enter:'pop'}),
  pill(960,640,'Bahasa sehari-hari','indigo',w('bahasa',20),{fs:26})],{in:'whip'});
sc(21,[ // warning (full red panel)
  full(null,S0(21)-0.3,{bg:PANEL.red,tint:'rgba(0,0,0,0)',scrim:.25}),
  pill(960,200,'Jangan dilupakan','amber',S0(21),{icon:'lucide/triangle-alert'}),
  kt(960,CY,[SC('Terdengar meyakinkan',110,WS),BD('belum tentu benar',170,WH)],S0(22),{stg:0.12}),
  pill(960,610,'Bisa salah dengan sangat percaya diri','red',w('percaya',23)-0.4,{fs:26})],{in:'blur'});
sc(24,[ // verify list + partner
  chips(700,330,[chip('Angka',w('angka',24)),chip('Fakta',w('fakta',24)),chip('Referensi ilmiah',w('referensi',24)),chip('Kutipan',w('kutipan',24)),chip('Info penting',w('informasi',24))],{w:560,fs:26}),
  pill(700,520,'Tetap verifikasi','green',w('verifikasi',24)-0.2,{icon:'lucide/shield-check'}),
  kt(1350,330,[SC('Partner',130)],S0(25)-0.1),
  pill(1350,520,'Partner kerja cerdas','indigo',w('partner',25),{icon:'lucide/check'}),
  pill(1350,610,'bukan sumber kebenaran mutlak','grey',w('bukan',25),{fs:22})]);

// ===== BLOK 2 — Akses =====
sc(26,[header('Bagian 02','Cara|mengakses|Claude',S0(26),{x:620,fs:130}),
  kt(1420,CY-150,[BD('Browser',110,{color:'#D97757'})],S0(27)+0.2),
  kt(1420,CY,[BD('Desktop',110)],S0(27)+0.45),
  kt(1420,CY+150,[BD('Mobile',110,{color:'#D97757'})],S0(27)+0.7)],{in:'push'});
sc(28,[ // browser
  full('ui_home',S0(28)-0.3,{start:3.5,tint:'rgba(10,10,30,.22)',scrim:.8}),
  pill(960,180,'1  Browser  ·  claude.ai','black',S0(28),{fs:32,icon:'lucide/globe'}),
  pill(960,700,'Masuk dengan akun lo','indigo',w('masuk',29),{fs:30,icon:'lucide/user'})],{in:'whip',orbAmt:0.4});
sc(30,[ // desktop + mobile
  pill(560,150,'2  Desktop','black',S0(30),{fs:26}),
  scr(560,370,'ui_desktop',S0(30),{w:660,ry0:8,ry1:2}),
  logo(470,640,'brands/apple','#1C1C1E','Mac',w('Mac',30),{size:100}),
  clogo(650,640,'microsoft-windows-icon','Windows',w('Windows',30),{size:100}),
  pill(1360,150,'3  Mobile','black',S0(31),{fs:26}),
  scr(1360,370,'ui_mobile',S0(31),{w:660,ry0:-2,ry1:-8}),
  logo(1270,640,'brands/apple','#1C1C1E','iOS',w('iOS',31),{size:100}),
  clogo(1450,640,'android-icon','Android',w('Android',31),{size:100})],{in:'whip'});
sc(32,[ // same account, continue on phone
  pill(960,170,'Akun yang sama','indigo',S0(32),{icon:'lucide/user'}),
  kt(560,CY,[BD('Laptop',120)],w('laptop',33)-0.3),
  line(720,CY,480,0,w('dilanjutkan',33)-0.2,{dash:true,dur:0.8}),
  {type:'html',x:960,y:CY-40,at:w('dilanjutkan',33),enter:'pop',html:`<div class="card" style="padding:12px 18px;display:flex;gap:10px;align-items:center;font-size:20px;font-weight:600">${''}<span style="width:12px;height:12px;border-radius:6px;background:#2F80FF"></span>percakapan</div>`,k:[[w('dilanjutkan',33)+0.1,{x:1110},0.9]]},
  kt(1360,CY,[BD('HP',140,{color:'#D97757'})],w('dilanjutkan',33)+0.6),
  ]);
sc(34,[ full('ui_dispatch',S0(34)-0.35,{ed:0.01,tint:'rgba(10,10,30,.18)',scrim:.8}), pill(960,700,'Lanjut kerja di mana saja','green',w('depan',34),{fs:26,icon:'lucide/check'})],{in:'iris'});

// ===== BLOK 3 — Model =====
sc(35,[header('Bagian 03','Mengenal|model|Claude',S0(35),{x:480,fs:130}),
  scr(1300,CY,'ui_effort',S0(35)+0.6,{w:860,ry0:-14,ry1:-6,label:'Pilihan model di kolom chat'})],{in:'push'});
sc(37,[ // three characteristics
  pill(960,180,'Karakter berbeda','black',S0(37),{fs:26}),
  card(470,CY,'lucide/zap',C.amber,'Kecepatan',null,w('kecepatan',38),{w:360,enter:'riseblur'}),
  card(960,CY,'lucide/scale',C.indigo,'Seimbang','sehari-hari',w('seimbang',38),{w:360,enter:'riseblur'}),
  card(1450,CY,'lucide/brain',C.claude,'Tugas kompleks',null,w('jauh',38),{w:360,enter:'riseblur'})]);
sc(39,[ // model family stack (I15) with labels, detail card swaps
  scr(640,CY-10,'ui_effort',S0(39),{w:900,ry0:10,ry1:3,start:2}),
  kt(640,770,[SC('Pilih model sesuai tugas',64)],S0(39)+0.4),
  card(1400,CY-60,'lucide/zap',C.amber,'Haiku 5.5','cepat & efisien: merangkum, klasifikasi, tugas berulang',w('Haiku',40),{w:560,out:w('Sonnet',43),exit:'flyL'}),
  card(1400,CY-60,'lucide/scale',C.indigo,'Sonnet 5.5','seimbang: menulis, analisis, penalaran',w('Sonnet',43),{w:560,out:w('Opus',46),exit:'flyL'}),
  card(1400,CY-60,'lucide/brain',C.claude,'Opus 5.5','kompleks: analisis mendalam, masalah rumit',w('Opus',46),{w:560,out:S0(49),exit:'flyL'}),
  {type:'html',x:1400,y:CY-20,at:S0(49),enter:'pop',html:()=>`<div class="card" style="width:660px;padding:26px 30px;box-sizing:border-box">
    <div style="font-size:20px;font-weight:800;letter-spacing:.12em;color:#8E8E93;margin-bottom:14px">MODEL CLAUDE SAAT INI</div>
    ${[['lucide/zap','#F08A3C','Haiku 5.5','tercepat',''],['lucide/scale','#5D5BE4','Sonnet 5.5','seimbang',''],['lucide/brain','#D97757','Opus 5.5','kompleks',''],['lucide/crown','#B184F5','Fable 5.2','paling mampu','paket berbayar'],['lucide/shield-check','#6B6B70','Mythos 5.2','akses terbatas','program terverifikasi']].map(([ic,c,n,d,tag])=>`<div style="display:flex;align-items:center;gap:16px;padding:9px 0;border-top:1px solid #EFEEF3"><div style="width:44px;height:44px;border-radius:12px;background:${c};display:flex;align-items:center;justify-content:center">${svgIcon(ic,'#fff',26)}</div><div style="font-size:27px;font-weight:800;color:#1C1C1E;white-space:nowrap">${n}</div><div style="font-size:20px;font-weight:600;color:#8E8E93;white-space:nowrap">${d}</div>${tag?`<div style="margin-left:auto;font-size:17px;font-weight:700;color:${c};background:${c}1f;padding:6px 10px;border-radius:8px;white-space:nowrap">${tag}</div>`:''}</div>`).join('')}</div>`},
  pill(1400,CY+250,'Tergantung paket & akun','amber',S0(49)+0.6,{fs:26,icon:'lucide/credit-card'})],{in:'whip',drift:0.02});
sc(50,[ // Effort slider
  kt(960,CY,[MI('Selain memilih model',{color:'#D97757'}),BD('Satu pengaturan lagi',130)],S0(50)+0.1,{out:w('Effort',50)-0.1}),
  kt(960,175,[BD('Effort',130)],w('Effort',50)),
  card(960,320,'lucide/brain',C.indigo,'Upaya penalaran','seberapa dalam model berpikir',S0(51),{w:520,enter:'pop'}),
  {type:'html',x:960,y:500,at:S0(51)+0.5,enter:'fade',html:`<div style="width:640px"><div style="height:14px;border-radius:7px;background:linear-gradient(90deg,#D9D8DE,#5D5BE4)"></div><div style="display:flex;justify-content:space-between;font-size:20px;font-weight:600;color:#8E8E93;margin-top:30px"><span>Rendah</span><span>Standar</span><span>Tinggi</span></div></div>`},
  {type:'html',x:960,y:493,at:S0(51)+0.6,enter:'pop',z:3,html:`<div style="width:34px;height:34px;border-radius:17px;background:#fff;box-shadow:0 4px 12px rgba(0,0,0,.25);border:3px solid #5D5BE4"></div>`,k:[[w('tinggi',52),{x:1265},0.6]]},
  pill(700,650,'Lebih mendalam','green',w('mendalam',52),{fs:24,icon:'lucide/check'}),
  pill(1220,650,'Waktu & sumber daya lebih besar','amber',w('waktu',53),{fs:24,icon:'lucide/clock'})],{in:'whip'});
sc(54,[ // not always the highest
  card(960,250,'lucide/x',C.red,'Nggak harus tertinggi','model / effort maksimal untuk semua tugas',S0(54),{w:640,enter:'pop'}),
  card(700,480,'lucide/check',C.green,'Sehari-hari','pakai pengaturan standar',S0(55),{w:460}),
  card(1220,480,'lucide/zap',C.indigo,'Kompleks','baru tingkatkan',S0(56),{w:460})]);

// ===== BLOK 4 — Fitur =====
const F=[['lucide/file-up','Chat & File'],['lucide/globe','Web Search'],['lucide/folder','Projects'],['lucide/panels-top-left','Artifacts'],['lucide/wand-sparkles','Skills'],['lucide/plug','Connectors'],['lucide/brain','Memory'],['lucide/file-search','Research']];
sc(57,[header('Bagian 04','Fitur-fitur|Claude',S0(57),{x:560,fs:140}),
  ...F.map((f,i)=>kt(1180+(i%2)*400,CY-210+Math.floor(i/2)*130,[BD(f[1],70,{color:i%2?'#1C1C1E':'#D97757'})],S0(57)+1.0+i*0.14))],{in:'push'});
feat(1,'Chat & File Upload','lucide/file-up','indigo',59,[
  clogo(RX-345,280,'file-type-pdf2','PDF',w('PDF',60)),clogo(RX-115,280,'file-type-excel','Spreadsheet',w('spreadsheet',60)),clogo(RX+115,280,'file-type-word','Dokumen teks',w('dokumen',60)),clogo(RX+345,280,'file-type-image','Gambar',w('gambar',60)),
  pill(RX-220,480,'Baca','white',w('membaca',61),{icon:'lucide/book-open'}),pill(RX,480,'Rangkum','white',w('merangkum',61),{icon:'lucide/list-checks'}),pill(RX+230,480,'Analisis','white',w('menganalisis',61),{icon:'lucide/chart-column'})],{fs:44});
sc(62,[ // example: long report -> key points
  full('paperwork',S0(62)-0.3),
  pill(560,CY,'Laporan penelitian, puluhan halaman','white',S0(62)+0.3,{fs:30,icon:'lucide/file-text'}),
  line(910,CY,180,0,w('mengidentifikasi',63)-0.3,{dash:true,color:'#fff'}),
  card(1350,CY,'lucide/list-checks',C.claude,'Poin penting','+ ringkasan',w('poin',63),{w:400,enter:'pop'})]);
feat(2,'Web Search','lucide/globe','indigo',64,[
  card(RX,270,'lucide/globe',C.blue,'Info terbaru','dari internet',w('internet',65),{w:460}),
  {type:'html',x:RX,y:430,at:S0(66),enter:'rise',html:`<div class="card" style="width:620px;padding:18px 24px;display:flex;align-items:center;gap:14px;border-radius:40px;font-size:24px;font-weight:500;color:#3A3A3C">${'<span style="width:22px;height:22px;border:3px solid #8E8E93;border-radius:50%"></span>'}perkembangan teknologi terbaru</div>`},
  chips(RX,580,[chip('Sumber 1',w('sumber',67)),chip('Sumber 2',w('sumber',67)+0.15),chip('Sumber 3',w('sumber',67)+0.3)],{w:620,fs:24})]);
feat(3,'Projects','lucide/folder','indigo',68,[
  pill(RX,200,'Ruang kerja khusus','black',w('ruang',69),{fs:26}),
  card(RX-300,400,'lucide/folder',C.indigo,'Skripsi',null,w('skripsi',70),{w:270,enter:'pop'}),
  card(RX,400,'lucide/folder',C.blue,'Kantor',null,w('kantor',70),{w:260,enter:'pop'}),
  card(RX+300,400,'lucide/folder',C.amber,'Bisnis',null,w('bisnis',70),{w:260,enter:'pop'})]);
sc(71,[ // inside a project
  kt(560,CY-20,[MI('Di dalam',{color:'#D97757'}),SC('Project',150)],S0(71)),
  card(1300,300,'lucide/files',C.blue,'Dokumen referensi',null,w('dokumen',71),{w:440}),
  card(1300,450,'lucide/scroll-text',C.claude,'Instruksi khusus',null,w('instruksi',71),{w:440}),
  line(700,CY-20,370,-130,w('dokumen',71)-0.2,{dash:true}),line(700,CY-20,370,20,w('instruksi',71)-0.2,{dash:true}),
  pill(960,650,'Nggak perlu jelasin ulang','green',S0(72),{fs:26,icon:'lucide/check'})]);
feat(4,'Artifacts','lucide/panels-top-left','indigo',73,[
  scr(RX,430,'ui_artifact',w('ruang',74)-0.2,{w:780,ry0:-12,ry1:-4}),
  chips(RX,610,[chip('Dokumen',w('dokumen',75)),chip('Tabel',w('tabel',75)),chip('Halaman web',w('halaman',75)),chip('Aplikasi',w('aplikasi',75))],{w:680,fs:24}),
  chips(RX,690,[chip('Dilihat',w('dilihat',76),{bg:'#E9E8FB',c:'#5D5BE4'}),chip('Diperiksa',w('diperiksa',76),{bg:'#E9E8FB',c:'#5D5BE4'}),chip('Dikembangkan',w('dikembangkan',76),{bg:'#E9E8FB',c:'#5D5BE4'})],{w:680,fs:24})]);
feat(5,'Skills','lucide/wand-sparkles','indigo',77,[
  pill(RX,185,'Tugas yang berulang','amber',w('berulang',78),{icon:'lucide/repeat',fs:28}),
  scr(RX,450,'ui_skills',w('paket',79)-0.3,{w:780,ry0:-12,ry1:-4,label:'Paket instruksi & prosedur'})]);
sc(80,[ // format -> skill -> consistent
  card(500,CY,'lucide/file-text',C.blue,'Format laporan','khusus milik lo',S0(80),{w:400,enter:'pop'}),
  line(710,CY,170,0,w('Skill',81)-0.3,{dash:true}),
  kt(960,CY-10,[BD('Skill',130,{color:'#D97757'})],w('Skill',81)),
  line(1060,CY,170,0,S0(82),{dash:true}),
  card(1420,CY,'lucide/circle-check-big',C.green,'Hasil konsisten',null,S0(82)+0.2,{w:400,enter:'pop'}),
  pill(960,650,'Nggak perlu jelasin berulang kali','grey',w('berulang',81),{fs:24})]);
feat(6,'Connectors','lucide/plug','indigo',83,[
  clogo(RX-200,260,'google-drive','Google Drive',w('Google',84),{size:130}),
  clogo(RX+200,260,'slack-icon','Slack',w('Slack',84),{size:130}),
  line(LX+150,CY-40,RX-200-LX-210,260-CY+40,w('Google',84)-0.2,{dash:true,bend:-40}),
  scr(RX,560,'ui_connect',S0(85)-0.2,{w:620,ry0:-12,ry1:-4,label:'Cari file tanpa buka folder satu per satu'})]);
feat(7,'Memory & Preferences','lucide/brain','indigo',86,[
  card(RX,240,'lucide/history',C.indigo,'Ingat konteks','dari interaksi sebelumnya',S0(87),{w:520}),
  chips(RX,430,[chip('Bahasa santai',w('santai',88)),chip('Penjelasan terstruktur',w('terstruktur',88)),chip('Gaya penulisan',w('gaya',88))],{w:640,fs:26}),
  pill(RX,600,'Nggak perlu ngulang preferensi','green',S0(89),{fs:24,icon:'lucide/check'})],{fs:40});
feat(8,'Research','lucide/file-search','indigo',90,[
  card(RX-200,330,'lucide/globe',C.blue,'Web Search','cari informasi',w('Web',91),{w:350,enter:'pop'}),
  card(RX+200,330,'lucide/file-search',C.indigo,'Research','riset lebih mendalam',w('Research',91),{w:350,enter:'pop'}),
  pill(RX,500,'vs','grey',w('Research',91),{fs:22})]);
sc(92,[ // research loop -> report
  card(330,CY,'lucide/search',C.blue,'Cari',null,w('beberapa',92),{w:230,enter:'pop'}),
  line(450,CY,110,0,w('mengembangkan',92)-0.2,{dash:true}),
  card(690,CY,'lucide/search',C.blue,'Kembangkan',null,w('mengembangkan',92),{w:300,enter:'pop'}),
  line(845,CY,110,0,w('temuan',92)-0.2,{dash:true}),
  card(1080,CY,'lucide/search',C.blue,'Cari lagi',null,w('temuan',92),{w:270,enter:'pop'}),
  line(1220,CY,110,0,w('menyusun',92)-0.2,{dash:true}),
  card(1520,CY,'lucide/file-text',C.indigo,'Laporan','+ sumber',w('menyusun',92),{w:300,enter:'pop'}),
  ],{in:'blur'});
sc(93,[ full('bookshelf',S0(93)-0.3),
  chips(1440,CY-60,[chip('Bandingkan teori',w('membandingkan',93)),chip('Banyak sumber',w('berbagai',93))],{w:440,fs:26}),
  pill(1440,CY+80,'Lebih sistematis','indigo',w('sistematis',94),{fs:28,icon:'lucide/list-checks'})],{in:'slide'});
sc(95,[ // other capabilities
  pill(960,170,'Kemampuan lain','black',S0(95),{fs:26}),
  scr(440,370,'ui_code',S0(96),{w:500,start:2,ry0:10,ry1:4}),text(440,560,'Claude Code',S0(96)+0.1,{fs:38}),text(440,610,'pemrograman',S0(96)+0.2,{fs:26,wt:600,color:C.grey}),
  scr(960,370,'ui_chrome',S0(97),{w:500,ry0:0,ry1:0}),text(960,560,'Claude in Chrome',S0(97)+0.1,{fs:38}),text(960,610,'berinteraksi dengan web',S0(97)+0.2,{fs:26,wt:600,color:C.grey}),
  scr(1480,370,'ui_sheets',w('spreadsheet',98),{w:500,ry0:-4,ry1:-10}),text(1480,560,'File kerja',w('spreadsheet',98)+0.1,{fs:38}),text(1480,610,'spreadsheet & presentasi',w('spreadsheet',98)+0.2,{fs:26,wt:600,color:C.grey}),
  pill(960,700,'Tergantung paket, platform & akun','amber',S0(99),{fs:26,icon:'lucide/triangle-alert'})],{in:'whip'});

// ===== BLOK 5 — Gratis vs berbayar =====
sc(100,[header('Bagian 05','Gratis atau|berbayar?',S0(100),{x:620,fs:150}),
  pill(1380,CY,'Nggak harus berlangganan','green',S0(101),{icon:'lucide/check',fs:32})],{in:'push'});
sc(102,[ // free plan
  kt(560,CY,[MI('Paket',{color:'#D97757'}),BD('Gratis',210)],S0(102)),
  chips(1320,300,[chip('Chat',w('chat',103)),chip('Unggah file',w('mengunggah',103)),chip('Sejumlah fitur',w('sejumlah',103)),chip('Batas penggunaan',w('batas',103),{bg:'#FFF2DF',c:'#9A5B00'})],{w:620,fs:28}),
  chips(1320,500,[chip('Belajar',w('belajar',104)),chip('Mencoba',w('mencoba',104)),chip('Kebutuhan ringan',w('ringan',104))],{w:620,fs:28}),
  pill(1320,650,'Titik awal','indigo',w('titik',104),{fs:26})]);
sc(105,[ // 3 differences
  kt(960,CY,[SC('Gratis',150),MI('atau'),BD('Berbayar',180)],S0(105)+0.1,{out:S0(106)-0.05}),
  kt(960,CY,[MI('Secara umum',{color:'#D97757'}),BD('3 hal utama',190)],S0(106),{out:S0(107)-0.1}),
  pill(960,170,'Gratis vs berbayar','black',S0(107)-0.3,{fs:26}),
  card(960,320,'lucide/gauge',C.amber,'1  Batas penggunaan lebih besar',null,S0(107),{w:680,enter:'riseblur'}),
  card(960,450,'lucide/layers',C.indigo,'2  Lebih banyak model & kemampuan',null,S0(108),{w:680,enter:'riseblur'}),
  card(960,580,'lucide/zap',C.claude,'3  Fitur & kapasitas tambahan',null,S0(109),{w:680,enter:'riseblur'})]);
sc(110,[ // plans: Free / Pro / Max tiles growing (I1 iso)
  plan(560,CY+20,'Free','mulai di sini',300,S0(110),'#8E8E93'),
  plan(960,CY+20,'Pro','pemakaian harian',360,w('Pro',110),'#D97757'),
  plan(1360,CY+20,'Max','paling intensif',420,w('Max',110),'#1C1C1E'),
  pill(960,180,'Kapasitas & akses makin besar','indigo',S0(111),{fs:24,icon:'lucide/trending-up'})],{in:'whip'});
sc(112,[ // who needs what
  pill(960,160,'Siapa yang butuh?','black',S0(112),{fs:26}),
  card(500,360,'lucide/message-circle',C.grey,'Sesekali','tanya & tugas sederhana',S0(113),{w:400,enter:'pop'}),pill(500,500,'Gratis cukup','white',w('gratis',113),{fs:24}),
  card(960,360,'lucide/graduation-cap',C.indigo,'Setiap hari','kuliah, kerja, riset, coding',w('setiap',114),{w:420,enter:'pop'}),pill(960,500,'Pro','indigo',w('Pro',114),{fs:28}),
  card(1420,360,'lucide/zap',C.ink,'Jauh lebih intensif',null,S0(115),{w:400,enter:'pop'}),pill(1420,500,'Max','black',w('Max',115),{fs:28})]);
sc(116,[ // advice steps
  card(470,CY,'lucide/gift',C.green,'Mulai gratis',null,S0(116),{w:340,enter:'pop'}),
  line(645,CY,140,0,S0(117)-0.2,{dash:true}),
  card(960,CY,'lucide/book-open',C.indigo,'Pelajari fitur',null,S0(117),{w:340,enter:'pop'}),
  line(1135,CY,140,0,w('upgrade',117)-0.2,{dash:true}),
  card(1450,CY,'lucide/arrow-up-right',C.claude,'Upgrade saat butuh',null,w('upgrade',117),{w:360,enter:'pop'}),
  pill(960,640,'Jangan karena takut ketinggalan','red',S0(118),{fs:26,icon:'lucide/x'})]);

// ===== BLOK 6 — Limit =====
sc(119,[header('Bagian 06','Memahami|sistem limit',S0(119),{fs:180})],{in:'push'});
sc(120,[ // limit notification (generic toast)
  {type:'html',x:960,y:330,at:w('notifikasi',120),enter:'drop',html:`<div class="card" style="width:640px;padding:22px 26px;display:flex;gap:18px;align-items:center;"><div style="width:52px;height:52px;border-radius:26px;background:#FFE4E4;display:flex;align-items:center;justify-content:center;font-size:30px;font-weight:800;color:#C0262D">!</div><div><div style="font-size:26px;font-weight:700">Batas penggunaan tercapai</div><div style="font-size:18px;color:#8E8E93;margin-top:4px">coba lagi nanti</div></div></div>`},
  chips(960,520,[chip('Pesan 1',S0(120)+0.3),chip('Pesan 2',S0(120)+0.6),chip('Pesan 3',S0(120)+0.9)],{w:600,fs:24}),
  pill(960,640,'Kenapa bisa begitu?','black',S0(122),{fs:26,icon:'lucide/circle-help'})]);
sc(123,[ // not just message count
  kt(960,230,[SC('Bukan cuma soal',100)],S0(123)+0.1),
  card(600,CY,'lucide/message-square',C.grey,'Jumlah pesan',null,w('berapa',123),{w:380,enter:'pop'}),
  pill(960,CY,'+','grey',w('tetapi',123),{fs:34}),
  card(1320,CY,'lucide/cpu',C.indigo,'Sumber daya','untuk memproses tiap permintaan',w('sumber',123),{w:460,enter:'pop'})]);
sc(124,[ // internet quota analogy (full blue panel)
  full(null,S0(124)-0.35,{bg:PANEL.blue,tint:'rgba(0,0,0,0)',scrim:.3}),
  kt(470,CY,[SC('Kuota',130,WS),BD('internet',150,WH)],S0(124)),
  card(1100,280,'lucide/message-circle',C.blue,'Pesan teks',null,w('pesan',125),{w:360,enter:'flyL'}),
  line(1310,280,70,0,w('pesan',125)+0.2,{sw:22,dot:false,color:C.green,dur:0.4}),
  card(1100,470,'lucide/video',C.red,'Streaming 1 jam HD',null,w('streaming',125),{w:360,enter:'flyL'}),
  line(1310,470,330,0,w('streaming',125)+0.2,{sw:22,dot:false,color:C.red,dur:1.2}),
  pill(1250,640,'Sama-sama internet, beda konsumsi','white',S0(126),{fs:26})],{in:'whip'});
const factor=(n,title,icon,i0,extra,o={})=>sc(i0,[
  kt(LX,CY-20,[MI(`Faktor ${n}`,{color:'#D97757'}),...title.split('|').map(l=>BD(l,112))],S0(i0)-0.1,{stg:0.08}),...extra],{in:o.in||'whip'});
factor(1,'Panjang|percakapan','lucide/messages-square',127,[
  {type:'chips',x:RX,y:CY-40,w:560,just:'center',fs:22,at:S0(130),enter:'fade',ed:0.01,items:[1,2,3,4,5,6,7,8].map(k=>chip(`pesan ${k}`,S0(130)+k*0.35))},
  pill(RX,CY+150,'Konteks makin besar','amber',w('semakin',131),{fs:26,icon:'lucide/trending-up'}),
  pill(RX,CY+250,'Ganti topik → chat baru','green',S0(132),{fs:26,icon:'lucide/check'})],{fs:38});
factor(2,'File yang|diunggah','lucide/file-up',133,[
  card(RX,250,'lucide/file-text',C.blue,'Dokumen diproses',null,S0(134),{w:440}),
  chips(RX,450,[chip('Jumlah halaman',w('jumlah',135)),chip('Ukuran',w('ukuran',135)),chip('Struktur',w('struktur',135)),chip('Kompleksitas',w('kompleksitas',135))],{w:620,fs:26})],{fs:38});
factor(3,'Model &|Effort','lucide/brain',136,[
  scr(RX,CY-60,'ui_effort',S0(137),{w:760,ry0:-12,ry1:-4,start:4}),
  pill(RX,640,'Sesuaikan dengan tingkat kesulitan','green',S0(138),{fs:24,icon:'lucide/check'})]);
factor(4,'Fitur|tambahan','lucide/plug',139,[
  pill(RX,250,'Research','white',w('Research',140),{icon:'lucide/file-search'}),
  pill(RX,350,'Web Search','white',w('Web',140),{icon:'lucide/globe'}),
  pill(RX,450,'Connectors','white',w('Connectors',140),{icon:'lucide/plug'}),
  pill(RX,600,'Pakai saat memang dibutuhkan','green',S0(141),{fs:24,icon:'lucide/check'})]);
sc(142,[ // reset: session + weekly, Settings > Usage
  pill(960,160,'Sistem reset limit','black',S0(142),{fs:26,icon:'lucide/refresh-ccw'}),
  card(680,330,'lucide/clock',C.indigo,'Limit sesi',null,w('sesi',143),{w:380,enter:'pop'}),
  card(1240,330,'lucide/calendar',C.claude,'Limit mingguan',null,w('mingguan',143),{w:380,enter:'pop'}),
  pill(820,500,'Settings','white',w('Settings',144),{icon:'lucide/settings',fs:28}),
  line(940,500,90,0,w('Usage',144)-0.2,{dash:true}),
  pill(1130,500,'Usage','indigo',w('Usage',144),{icon:'lucide/chart-column',fs:28}),
  pill(960,650,'Kuota tiap pengguna bisa berbeda','amber',S0(145),{fs:24,icon:'lucide/triangle-alert'})]);
sc(147,[ // 5 tips intro (I23 counter) on a full indigo panel
  full(null,S0(147)-0.35,{bg:PANEL.indigo,tint:'rgba(0,0,0,0)',scrim:.25}),
  kt(960,300,[SC('Biar lebih efisien',120,WS)],S0(147)),
  {type:'counter',x:960,y:470,from:0,to:5,unit:'cara',fs:120,at:S0(148),dur:0.8,enter:'pop'}],{in:'push'});
const tip=(n,title,icon,i0,extra,o={})=>sc(i0,[
  kt(LX,CY-20,[MI(`Tips ${n}/5`,{color:'#D97757'}),BD(`0${n}`,230,{color:'#D97757'}),SC(title,o.fs?Math.min(84,o.fs*2.1):84)],S0(i0)-0.1,{stg:0.1}),...extra],{in:'whip'});
tip(1,'Pisah per topik','lucide/split',149,[
  card(RX-185,330,'lucide/message-circle',C.blue,'Topik A',null,w('pembahasannya',150),{w:300,enter:'pop'}),
  card(RX+185,330,'lucide/message-circle',C.claude,'Topik B',null,w('chat',150),{w:300,enter:'pop'}),
  pill(RX,520,'Konteks tetap relevan','green',S0(151),{fs:26,icon:'lucide/check'})]);
tip(2,'Instruksi jelas','lucide/list-checks',152,[
  chips(RX-170,330,[1,2,3,4,5].map(k=>chip(`pesan pendek ${k}`,w('lima',153)+k*0.15,{bg:'#F1F0F4',c:'#8E8E93'})),{w:220,fs:18}),
  line(RX-30,330,110,0,w('satu',153,)+0.0,{dash:true}),
  card(RX+220,330,'lucide/list-checks',C.indigo,'1 instruksi lengkap','terstruktur',w('instruksi',153),{w:340,enter:'pop'})]);
tip(3,'Manfaatkan Projects','lucide/folder',154,[
  card(RX,260,'lucide/files',C.indigo,'Referensi & instruksi','dalam satu ruang kerja',S0(155),{w:500}),
  pill(RX,420,'Nggak atur ulang konteks','green',S0(156),{fs:24,icon:'lucide/check'}),
  pill(RX,540,'Dokumen tetap diproses saat diakses','amber',S0(157),{fs:22,icon:'lucide/triangle-alert'})],{fs:36});
tip(4,'Model sesuai kebutuhan','lucide/scale',158,[
  card(RX,300,'lucide/x',C.red,'Model tercanggih','untuk tugas sederhana',S0(159),{w:460,enter:'pop'}),
  pill(RX,460,'Nggak perlu','grey',w('Nggak',159)+0.4,{fs:24})],{fs:34});
tip(5,'Fitur secara selektif','lucide/plug',160,[
  pill(RX,270,'Connectors','white',w('Connectors',160),{icon:'lucide/plug'}),
  pill(RX,370,'Fitur tambahan','white',w('fitur',160),{icon:'lucide/puzzle'}),
  pill(RX,500,'Aktifkan saat membantu','green',S0(161),{fs:24,icon:'lucide/check'})],{fs:34});
sc(162,[ full(null,S0(162)-0.35,{bg:PANEL.claude,tint:'rgba(0,0,0,0)',scrim:.25}), kt(960,CY,[SC('Setiap interaksi',130,WS),BD('lebih efektif',190,WH)],S0(162),{stg:0.14})],{in:'blur'});

// ===== BLOK 7 — Penutup =====
sc(163,[header('Penutup','3 hal yang|perlu diingat',S0(163),{fs:170})],{in:'push'});
sc(164,[
  kt(LX,CY-40,[MI('01',{color:'#D97757'}),BD('Bukan sekadar',96),BD('chatbot',140)],S0(164),{stg:0.09}),
  pill(LX,CY+100,'Partner kerja','indigo',w('partner',165),{fs:28}),
  full('team',w('partner',165)-0.2,{tint:'rgba(8,8,24,.35)'}),
  chips(RX,CY+290,[chip('Menganalisis',w('menganalisis',165)),chip('Menulis',w('menulis',165)),chip('Riset',w('riset',165)),chip('Berbagai pekerjaan',w('berbagai',165))],{w:720,fs:26})],{in:'whip'});
sc(166,[
  pill(960,160,'2  Pahami fungsi tiap fitur','black',S0(166),{fs:26}),
  card(470,CY,'lucide/folder',C.indigo,'Projects','kelola konteks',w('Projects',167),{w:380,enter:'pop'}),
  card(960,CY,'lucide/wand-sparkles',C.claude,'Skills','instruksi konsisten',w('Skills',167),{w:380,enter:'pop'}),
  card(1450,CY,'lucide/file-search',C.blue,'Research','riset mendalam',w('Research',167),{w:380,enter:'pop'})],{in:'whip'});
sc(168,[
  pill(960,160,'3  Pahami cara kerja limit','black',S0(168),{fs:26}),
  card(960,320,'lucide/message-square',C.grey,'Bukan cuma jumlah pesan',null,w('bukan',169),{w:560,enter:'pop'}),
  chips(960,500,[chip('Model',w('model',169)),chip('Konteks',w('konteks',169)),chip('Fitur',w('fiturnya',169))],{w:600,fs:30})],{in:'whip'});
sc(170,[
  kt(960,CY+10,[SC('Semakin paham cara kerjanya,',96),BD('makin maksimal',180)],S0(170),{stg:0.12,hl:[1,1],hlAt:w('maksimal',170)})],{in:'blur'});
sc(171,[ // end card
  {type:'html',x:960,y:300,at:S0(171),enter:'pop',html:()=>`<div style="display:flex;align-items:center;gap:18px"><span style="line-height:0">${svgIcon('brands/youtube','#FF0000',84)}</span><span style="font-size:64px;font-weight:800;letter-spacing:-.02em">NotYourLecture</span></div>`},
  chips(960,450,[chip('Riset',w('riset',171)),chip('Analisis data',w('analisis',171)),chip('Membuat tools',w('tools',171))],{w:700,fs:28}),
  pill(960,580,'Tonton video lanjutan','black',w('tonton',171),{icon:'lucide/play'}),
  text(960,700,'Sampai ketemu!',S0(172),{fs:44,color:C.indigo})],{in:'push'});

// resolve times: each scene starts 0.35 s before its first sentence and ends where the next begins
L.forEach((s,i)=>{s.t0=i===0?0:S0(s.i0)-0.35;});
// transition variety (catalog T#): section openers wipe, others rotate through whip/slide/zoom and blur/iris/zoom
// edit grammar v5 ("editing profesional", not one template): section openers alternate streak / light leak,
// everything else mixes hard cuts (most common, as in pro edits) with whip, glitch, zoom, shape wipe, slide, flash, blur; never the same twice
{const G=['cut','whip','cut','glitch','zoom','cut','shape','slide','cut','flash','whip','cut','blur','glitch','shape','zoom'];let g=0,k=0,prev='';
 L.forEach((s,i)=>{if(i===0)return;if(s.in==='push'){s.in=k++%2?'leak':'streak';prev=s.in;return;}let n=G[g++%G.length];if(n===prev)n=G[g++%G.length];s.in=n;prev=n;});}
L.forEach((s,i)=>{s.t1=i<L.length-1?L[i+1].t0:V.dur;const nx=L[i+1];s.outT=nx?({whip:'whip',blur:'blur',zoom:'zoom',slide:'slide',streak:'zoom',leak:'blur'}[nx.in]||'cut'):'blur';s.els.forEach(e=>{if(e.at==null)e.at=s.t0+0.15;if(e.type==='full')e.until=s.t1;});});

const B=['AI','dokumen','riset','presentasi','berjam-jam','Claude','model','manfaatkan','limit','limitnya','habis','dasar','cerdas','Anthropic','Toyota','Avanza','verifikasi','salah','benar','browser','desktop','mobile','Mac','Windows','iOS','Android','HP','Haiku','Sonnet','Opus','Effort','kecepatan','seimbang','kompleks','penalaran','Chat','File','Upload','Web','Search','Projects','Project','Artifacts','Artifact','Skills','Skill','Connectors','Memory','Preferences','Research','Code','Chrome','gratis','berbayar','Pro','Max','berlangganan','upgrade','kuota','sesi','mingguan','Settings','Usage','topik','instruksi','efisien','efektif','partner','pertama','kedua','ketiga','keempat','kelima','keenam','ketujuh','kedelapan','terakhir','fitur','fitur-fitur','konteks','sumber','PDF','spreadsheet','Google','Drive','Slack'];
const bold=[];B.forEach(x=>{bold.push(x,x+'.',x+'?',x+':');});
window.SPEC={captions:false,lucide:false,bgGrid:0,orbit:0.6,bgTiles:0,watermark:{logo:'color/youtube-icon',logoSize:46,text:'NotYourLecture'},uiScale:1.1,
 bold,accent:['Claude.','Claude?','Claude,'],scenes:L,total:V.dur,
 // per-section worlds: light and dark alternate so the video never sits on one white backdrop
 sections:[[0,'#D97757',['#FBF6F0','#EFE3D6']],[9,'#D97757',['#FFFFFF','#EEEDF1']],[26,'#D97757',['#FBF6F0','#EFE3D6']],[35,'#D97757',['#FFFFFF','#EEEDF1']],
  [57,'#D97757',['#FBF6F0','#EFE3D6']],[100,'#D97757',['#FFFFFF','#EEEDF1']],[119,'#D97757',['#FBF6F0','#EFE3D6']],[163,'#D97757',['#FFFFFF','#EEEDF1']]]
  .map(([i,color,bg,dark])=>({t0:i?S0(i)-0.35:0,color,bg,dark:!!dark}))};
})();
