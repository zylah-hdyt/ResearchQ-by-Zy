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

// ===== yt-newfeat: "10 fitur terbaru Claude" (look v7: kinetic type, real product images inside a device bezel) =====
const SX=1330;                                                       // right column for the device screens
const avail=(at,txt,col,y=700,x=LX)=>pill(x,y,txt,col,at,{fs:26});
// feature opener: micro label + two-line title, section wipe
const open=(n,title,i0,o={})=>sc(i0,[kt(960,CY,[MI(`Fitur ${String(n).padStart(2,'0')}`,{color:'#D97757',fs:34}),...title.split('|').map(l=>BD(l,o.fs||170))],S0(i0)-0.1,{stg:0.08})],{in:'push'});

// ===== BLOK 0 — Pembuka =====
sc(0,[kt(960,CY,[SC('Claude bukan lagi',118),BD('sekadar tanya jawab',150)],0.2,{stg:0.11,hl:[1,1],hlAt:w('menjawab',0)})],{in:'cut'});
sc(1,[kt(960,CY,[SC('Kemampuannya berkembang',100),BD('jauh lebih dari itu',160)],S0(1),{stg:0.1,hl:[1,2],hlAt:w('jauh',1)})],{in:'blur'});
sc(2,[
  kt(LX,CY-10,[MI('Sekarang kamu bisa minta',{fs:30,color:'#D97757'}),BD('Claude buatkan',110),SC('hal-hal ini',120)],S0(2),{stg:0.08}),
  chips(SX,CY-20,[chip('Spreadsheet dengan rumus',w('spreadsheet',2)),chip('Widget di hape',w('widget',2)),chip('Aplikasi sendiri',w('aplikasi',2)),chip('Dokumen lewat suara',w('suara',2))],{w:640,fs:32})],{in:'whip'});
sc(3,[kt(960,CY,[BD('Bukan lagi eksperimen',140),SC('sudah bisa dipakai sekarang',96)],S0(3),{stg:0.1,hl:[1,2],hlAt:w('sekarang',3)})],{in:'blur'});
sc(4,[kt(960,CY,[MI('Beberapa bulan terakhir',{fs:32,color:'#D97757'}),BD('Anthropic merilis',130),SC('banyak pembaruan',130)],S0(4),{stg:0.1,hl:[2,0],hlAt:w('pembaruan',4)})],{in:'push'});
sc(5,[kt(960,CY-10,[MI('Sampai Desember 2026',{fs:34,color:'#D97757'}),BD('10 fitur',230),SC('terbaru Claude',120)],S0(5),{stg:0.12,hl:[1,0],hlAt:w('sepuluh',5)})],{in:'whip'});
sc(6,[
  kt(LX,CY,[BD('Jangan lupa',110),SC('subscribe',150)],S0(6),{stg:0.1,hl:[1,0],hlAt:w('subscribe',6)}),
  pill(SX,CY-40,'Subscribe','black',w('subscribe',6),{fs:34}),
  pill(SX,CY+70,'Aktifkan lonceng notifikasi','white',w('lonceng',6),{fs:30})],{in:'blur'});

// ===== FITUR 1 — Widget =====
open(1,'Widget di|home screen',8);
sc(9,[
  kt(LX,CY-60,[BD('Countdown',110),BD('sidang',110)],S0(9),{stg:0.08,hl:[0,0],hlAt:w('countdown',9)}),
  chips(LX,CY+170,[chip('Target harian',w('target',9)),chip('Pengingat aktivitas',w('pengingat',9))],{w:520,fs:30,just:'flex-start'}),
  scr(SX,CY,'widgets',S0(9)+0.3,{w:900,ry0:-12,ry1:-4,label:'Widget dari Claude, gambar resmi changelog'})],{in:'whip'});
sc(10,[kt(960,CY,[SC('Cukup jelaskan',110),BD('widget yang kamu mau',130)],S0(10),{stg:0.1,hl:[1,1],hlAt:w('widget',10)})],{in:'blur'});
sc(11,[chips(960,CY,[chip('iPhone',w('iPhone',11)),chip('iPad',w('iPad',11)),chip('Android',w('Android',11))],{w:900,fs:56})],{in:'zoom'});
sc(12,[kt(LX,CY,[MI('Status',{fs:30,color:'#D97757'}),BD('Masih beta',130)],S0(12),{stg:0.1}),
  pill(SX,CY-40,'Pro, Max, Ultra','black',w('Pro',12),{fs:34}),pill(SX,CY+70,'Tahap beta','amber',w('beta',12),{fs:30})],{in:'blur'});

// ===== FITUR 2 — Sheets =====
open(2,'Claude|Sheets',13);
sc(14,[
  kt(LX,CY-40,[BD('Spreadsheet',108),SC('lengkap dengan',72),BD('tab dan formula',92)],S0(14),{stg:0.08,hl:[2,0],hlAt:w('formula',14)}),
  scr(SX,CY,'sheets',S0(14)+0.3,{w:940,ry0:-10,ry1:-3,label:'Claude Sheets, gambar resmi changelog'})],{in:'whip'});
sc(15,[
  kt(LX,CY-90,[MI('Contohnya',{fs:30,color:'#D97757'}),BD('Tracker skripsi',90)],S0(15),{stg:0.08}),
  chips(LX,CY+110,[chip('Tracker progres skripsi',S0(15)+0.2),chip('Pencatatan keuangan',w('keuangan',15)),chip('Recap data penelitian',w('recap',15))],{w:560,fs:28,just:'flex-start'}),
  scr(SX,CY,'sheets',S0(15)+0.3,{w:940,ry0:-4,ry1:-12,start:1})],{in:'cut'});
sc(16,[kt(960,CY,[BD('Diedit bersama',140),SC('Claude dan timmu',110)],S0(16),{stg:0.1,hl:[1,1],hlAt:w('tim',16)})],{in:'blur'});
sc(17,[kt(LX,CY,[MI('17 Desember',{fs:30,color:'#D97757'}),BD('Rilis umum',130)],S0(17),{stg:0.1,hl:[1,0],hlAt:w('umum',17)}),
  pill(SX,CY-30,'Termasuk pengguna gratis','green',w('gratis',17),{fs:32})],{in:'whip'});

// ===== FITUR 3 — Whiteboards =====
open(3,'Claude|Whiteboards',18);
sc(19,[
  kt(LX,CY-70,[BD('Papan kolaborasi',100),SC('bersama Claude',92)],S0(19),{stg:0.08}),
  chips(LX,CY+130,[chip('Tuang ide',w('menuangkan',19)),chip('Buat catatan',w('catatan',19)),chip('Susun konsep',w('konsep',19))],{w:560,fs:30,just:'flex-start'}),
  scr(SX,CY,'board',S0(19)+0.3,{w:900,ry0:-10,ry1:-4,label:'Claude Whiteboards, gambar resmi changelog'})],{in:'whip'});
sc(20,[kt(960,CY-20,[SC('Hasil brainstorming bisa jadi',80),BD('dokumen atau presentasi',120)],S0(20),{stg:0.1,hl:[1,0],hlAt:w('dokumen',20)}),
  chips(960,CY+190,[chip('Ide penelitian',w('ide',20)),chip('Kerangka berpikir tim',w('kerangka',20))],{w:760,fs:30})],{in:'blur'});
sc(21,[kt(LX,CY,[MI('Status',{fs:30,color:'#D97757'}),BD('Rilis umum',130)],S0(21),{stg:0.1,hl:[1,0],hlAt:w('umum',21)})],{in:'cut'});

// ===== FITUR 4 — Docs, Slides, Design =====
open(4,'Docs, Slides,|Design',22,{fs:150});
sc(23,[kt(LX,CY-40,[MI('Sejak Oktober',{fs:30,color:'#D97757'}),BD('Keluar dari',100),BD('beta',150)],S0(23),{stg:0.08,hl:[2,0],hlAt:w('beta',23)}),
  pill(SX,CY-70,'Docs, Slides, Design','black',w('Docs',23),{fs:34}),pill(SX,CY+40,'Semua paket, termasuk gratis','green',w('semua',23),{fs:30})],{in:'whip'});
sc(24,[chips(960,CY,[chip('Dokumen',w('dokumen',24)),chip('Presentasi',w('presentasi',24)),chip('Desain',w('desain',24))],{w:1100,fs:56})],{in:'zoom'});
sc(25,[
  kt(LX,CY-40,[BD('Claude Design',100),SC('di dalam chat',96)],S0(25),{stg:0.08,hl:[1,0],hlAt:w('chat',25)}),
  scr(SX,CY,'design',S0(25)+0.2,{w:940,ry0:-10,ry1:-3,dur:12,label:'Claude Design menyusun deck, demo resmi'})],{in:'whip'});
sc(27,[
  kt(LX,CY-40,[BD('Link Docs',110),SC('tanpa akun Claude',96)],S0(27),{stg:0.08,hl:[1,0],hlAt:w('tanpa',27)}),
  scr(SX,CY,'doclink',S0(27)+0.3,{w:900,ry0:-8,ry1:-2,label:'Diagram resmi dari changelog'})],{in:'blur'});

// ===== FITUR 5 — Artifacts =====
open(5,'Claude|Artifacts',28);
sc(29,[kt(LX,CY-40,[MI('Tools interaktif',{fs:30,color:'#D97757'}),BD('Dibuat Claude',100)],S0(29),{stg:0.08}),
  chips(SX,CY,[chip('Kalkulator',w('kalkulator',29)),chip('Quiz',w('quiz',29)),chip('Aplikasi sederhana',w('aplikasi',29))],{w:640,fs:34})],{in:'whip'});
sc(30,[
  kt(LX,CY-60,[BD('Instal jadi',100),BD('app desktop',110),SC('Mac dan Windows',64)],S0(30),{stg:0.08,hl:[1,0],hlAt:w('desktop',30)}),
  scr(SX,CY,'install',S0(30)+0.3,{w:900,ry0:-10,ry1:-4,label:'Install as app, gambar resmi changelog'})],{in:'blur'});
sc(31,[
  kt(LX,CY-60,[SC('Ubah artifact',96),BD('dari dalam',100),BD('tampilannya',100)],S0(31),{stg:0.08,hl:[2,0],hlAt:w('tampilannya',31)}),
  scr(SX,CY,'inart',S0(31)+0.3,{w:900,ry0:-4,ry1:-12,label:'Ask Claude in artifact, gambar resmi changelog'})],{in:'whip'});
sc(32,[kt(LX,CY,[MI('Kedua kemampuan',{fs:30,color:'#D97757'}),BD('Masih beta',130)],S0(32),{stg:0.1})],{in:'cut'});

// ===== FITUR 6 — Voice =====
open(6,'Suara|dan Voice',33);
sc(34,[kt(LX,CY-40,[BD('Voice mode',110),SC('sambil bicara',100)],S0(34),{stg:0.08,hl:[0,1],hlAt:w('voice',34)}),
  chips(SX,CY,[chip('Dokumen',w('dokumen',34)),chip('Presentasi',w('presentasi',34)),chip('Spreadsheet',w('spreadsheet',34))],{w:640,fs:34})],{in:'whip'});
sc(35,[kt(LX,CY-40,[BD('Apple Watch',110),SC('dari pergelangan tangan',72)],S0(35),{stg:0.08,hl:[0,0],hlAt:w('Apple',35)}),
  scr(SX,CY,'watch',S0(35)+0.3,{w:900,ry0:-10,ry1:-4,label:'Claude di Apple Watch, gambar resmi changelog'})],{in:'blur'});
sc(36,[kt(LX,CY-40,[BD('Terjemahan',110),SC('percakapan langsung',80)],S0(36),{stg:0.08,hl:[0,0],hlAt:w('terjemahan',36)}),
  scr(SX,CY,'translate',S0(36)+0.3,{w:900,ry0:-4,ry1:-12,label:'Live translation, gambar resmi changelog'})],{in:'whip'});
sc(38,[kt(LX,CY-40,[BD('Quick Write',110),SC('dikte ke app lain',80)],S0(38),{stg:0.08,hl:[0,0],hlAt:w('Quick',38)}),
  scr(SX,CY,'qwrite',S0(38)+0.3,{w:900,ry0:-10,ry1:-3,label:'Quick Write, gambar resmi changelog'})],{in:'blur'});
sc(39,[kt(960,CY,[SC('Dukungan bahasa',100),BD('makin luas',150)],S0(39),{stg:0.1,hl:[1,1],hlAt:w('diperluas',39)})],{in:'zoom'});
sc(40,[kt(LX,CY,[MI('Status',{fs:30,color:'#D97757'}),BD('Sebagian besar',100),BD('masih beta',100)],S0(40),{stg:0.08}),
  pill(SX,CY-30,'Dirilis bertahap','amber',w('bertahap',40),{fs:34})],{in:'whip'});

// ===== FITUR 7 — Google Workspace =====
open(7,'Claude for|Google Workspace',41,{fs:140});
sc(42,[kt(LX,CY-30,[BD('Bekerja langsung',100),SC('di dalam app Google',80)],S0(42),{stg:0.08}),
  chips(SX,CY,[chip('Google Docs',w('Docs',41)),chip('Google Sheets',w('Sheets',41)),chip('Google Slides',w('Slides',41))],{w:640,fs:34})],{in:'whip'});
sc(43,[kt(960,CY,[BD('Tanpa',120),SC('copy paste',140),BD('antar app',110)],S0(43),{stg:0.1,hl:[1,0],hlAt:w('copy',43)})],{in:'blur'});
sc(44,[kt(LX,CY,[MI('Status',{fs:30,color:'#D97757'}),BD('Beta publik',120)],S0(44),{stg:0.1}),
  pill(SX,CY-30,'Paket berbayar','black',w('paket',44),{fs:34})],{in:'cut'});

// ===== FITUR 8 — Konektor =====
open(8,'Konektor|Gmail dan Drive',45,{fs:140});
sc(46,[
  kt(LX,CY-70,[BD('Lampiran email',96),SC('PDF dan Office',84)],S0(46),{stg:0.08,hl:[1,0],hlAt:w('PDF',46)}),
  chips(LX,CY+130,[chip('Banyak akun Gmail',w('lebih',46)),chip('Google Kalender',w('Kalender',46)),chip('Google Drive',w('Drive',46))],{w:560,fs:28,just:'flex-start'}),
  scr(SX,CY,'gmail',S0(46)+0.3,{w:900,ry0:-10,ry1:-4,label:'Banyak akun Google, gambar resmi changelog'})],{in:'whip'});
sc(47,[
  kt(LX,CY-70,[MI('Sejak 18 Desember',{fs:30,color:'#D97757'}),BD('Kirim dan simpan',92),SC('file ke app lain',84)],S0(47),{stg:0.08}),
  scr(SX,CY,'files',S0(47)+0.3,{w:900,ry0:-4,ry1:-12,label:'File dan konektor, gambar resmi changelog'})],{in:'blur'});
sc(48,[kt(960,CY,[SC('Baca dan pindahkan file',90),BD('jadi lebih praktis',130)],S0(48),{stg:0.1,hl:[1,1],hlAt:w('praktis',48)})],{in:'zoom'});

// ===== FITUR 9 — Plugins dan Marketplace =====
open(9,'Plugins dan|Marketplace',49,{fs:150});
sc(50,[kt(LX,CY-40,[MI('Dulu tersebar',{fs:30,color:'#D97757'}),BD('Skill, konektor,',90),BD('plugin',120)],S0(50),{stg:0.08}),
  chips(SX,CY,[chip('Skill',w('skill',50)),chip('Konektor',w('konektor',50)),chip('Plugin',w('plugin',50))],{w:640,fs:38})],{in:'whip'});
sc(51,[kt(960,CY,[MI('Sejak November',{fs:32,color:'#D97757'}),BD('Satu halaman',140),SC('Plugins',150)],S0(51),{stg:0.1,hl:[2,0],hlAt:w('Plugins',51)})],{in:'blur'});
sc(52,[kt(LX,CY-40,[BD('Claude',100),BD('Marketplace',100)],S0(52),{stg:0.08,hl:[1,0],hlAt:w('Marketplace',52)}),
  chips(SX,CY,[chip('Konektor',w('konektor',52)),chip('Plugin',w('plugin',52)),chip('Produk berbasis Claude',w('produk',52))],{w:640,fs:32})],{in:'whip'});

// ===== FITUR 10 — Library =====
open(10,'Library',54,{fs:190});
sc(55,[
  kt(LX,CY-40,[BD('Chat dan artifact',96),SC('satu tempat',100)],S0(55),{stg:0.08,hl:[1,0],hlAt:w('satu',55)}),
  scr(SX,CY,'library',S0(55)+0.3,{w:900,ry0:-10,ry1:-4,label:'Menu Library, gambar resmi changelog'})],{in:'whip'});
sc(56,[kt(960,CY,[SC('Pindahkan chat lama',100),BD('ke proyek',160)],S0(56),{stg:0.1,hl:[1,1],hlAt:w('proyek',56)})],{in:'blur'});
sc(57,[chips(960,CY,[chip('Semua chat skripsi',w('skripsi',57)),chip('Satu proyek',w('proyek',57)),chip('Lebih rapi',w('terorganisir',57))],{w:1200,fs:50})],{in:'zoom'});
sc(58,[kt(LX,CY,[MI('Library',{fs:30,color:'#D97757'}),BD('Gratis dan',110),BD('berbayar',110)],S0(58),{stg:0.08}),
  pill(SX,CY-30,'Pindah chat ke proyek: beta','amber',S0(59),{fs:30}),pill(SX,CY+80,'Pro, Max, Ultra','black',w('Pro',59),{fs:30})],{in:'whip'});

// ===== BLOK 11 — Rekap =====
sc(60,[kt(960,CY,[MI('Rekap',{fs:34,color:'#D97757'}),BD('10 pembaruan',150),SC('Claude',140)],S0(60),{stg:0.1,hl:[1,0],hlAt:w('sepuluh',60)})],{in:'push'});
sc(61,[kt(960,CY,[SC('Bukan hanya AI',100),BD('untuk menjawab',130),BD('pertanyaan',130)],S0(61),{stg:0.1,hl:[2,0],hlAt:w('pertanyaan',61)})],{in:'blur'});
sc(62,[chips(960,CY,[chip('Membuat tools',w('tools',62)),chip('Mengelola pekerjaan',w('mengelola',62)),chip('Berkolaborasi',w('berkolaborasi',62))],{w:1300,fs:50})],{in:'whip'});
sc(63,[kt(960,CY,[SC('Sebagian fitur masih beta,',90),BD('ketersediaan beda',110),BD('tiap akun',110)],S0(63),{stg:0.1,hl:[2,0],hlAt:w('akun',63)})],{in:'blur'});
sc(64,[kt(960,CY-80,[MI('Cek sumbernya',{fs:34,color:'#D97757'}),BD('Changelog resmi',120)],S0(64),{stg:0.1}),
  pill(960,CY+130,'claude.com/changelog','black',w('claude.com',64)-0.1,{fs:46})],{in:'zoom'});
sc(65,[kt(LX,CY,[BD('Claude Design',100),SC('sudah dibahas',90),MI('Link ada di layar',{fs:30})],S0(65),{stg:0.08,hl:[0,0],hlAt:w('Design',65)})],{in:'blur'});
sc(67,[ // end card
  {type:'html',x:960,y:300,at:S0(67),enter:'pop',html:()=>`<div style="display:flex;align-items:center;gap:18px"><span style="line-height:0">${svgIcon('brands/youtube','#FF0000',84)}</span><span style="font-size:64px;font-weight:800;letter-spacing:-.02em">NotYourLecture</span></div>`},
  chips(960,450,[chip('Like',w('like',67)),chip('Subscribe',w('subscribe',67)),chip('Komentar',w('komentar',67))],{w:800,fs:36}),
  text(960,640,'Fitur mana yang paling menarik buat kamu?',w('fitur',67),{fs:44,color:C.indigo})],{in:'push'});

// resolve times: each scene starts 0.35 s before its first sentence and ends where the next begins
L.forEach((s,i)=>{s.t0=i===0?0:S0(s.i0)-0.35;});
// transition variety (catalog T#): section openers wipe, others rotate through whip/slide/zoom and blur/iris/zoom
// edit grammar v5 ("editing profesional", not one template): section openers alternate streak / light leak,
// everything else mixes hard cuts (most common, as in pro edits) with whip, glitch, zoom, shape wipe, slide, flash, blur; never the same twice
{const G=['cut','whip','cut','glitch','zoom','cut','shape','slide','cut','flash','whip','cut','blur','glitch','shape','zoom'];let g=0,k=0,prev='';
 L.forEach((s,i)=>{if(i===0)return;if(s.in==='push'){s.in=k++%2?'leak':'streak';prev=s.in;return;}let n=G[g++%G.length];if(n===prev)n=G[g++%G.length];s.in=n;prev=n;});}
L.forEach((s,i)=>{s.t1=i<L.length-1?L[i+1].t0:V.dur;const nx=L[i+1];s.outT=nx?({whip:'whip',blur:'blur',zoom:'zoom',slide:'slide',streak:'zoom',leak:'blur'}[nx.in]||'cut'):'blur';s.els.forEach(e=>{if(e.at==null)e.at=s.t0+0.15;if(e.type==='full')e.until=s.t1;});});

const bold=[];['Claude','Anthropic','widget','Sheets','Whiteboards','Docs','Slides','Design','Artifacts','Voice','Quick','Write','Library','Marketplace','Plugins','beta','gratis','Desember'].forEach(x=>{bold.push(x,x+'.',x+'?',x+':',x+',');});
window.SPEC={captions:false,lucide:false,bgGrid:0,orbit:0.6,bgTiles:0,watermark:{logo:'color/youtube-icon',logoSize:46,text:'NotYourLecture'},uiScale:1.1,
 bold,accent:['Claude.','Claude?','Claude,'],scenes:L,total:V.dur,
 sections:[[0,'#D97757',['#FBF6F0','#EFE3D6']],[8,'#D97757',['#FFFFFF','#EEEDF1']],[13,'#D97757',['#FBF6F0','#EFE3D6']],[18,'#D97757',['#FFFFFF','#EEEDF1']],[22,'#D97757',['#FBF6F0','#EFE3D6']],
  [28,'#D97757',['#FFFFFF','#EEEDF1']],[33,'#D97757',['#FBF6F0','#EFE3D6']],[41,'#D97757',['#FFFFFF','#EEEDF1']],[45,'#D97757',['#FBF6F0','#EFE3D6']],[49,'#D97757',['#FFFFFF','#EEEDF1']],[54,'#D97757',['#FBF6F0','#EFE3D6']],[60,'#D97757',['#FFFFFF','#EEEDF1']]]
  .map(([i,color,bg,dark])=>({t0:i?S0(i)-0.35:0,color,bg,dark:!!dark}))};
})();
