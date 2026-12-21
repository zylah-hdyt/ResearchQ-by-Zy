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
const L=[];function sc(i0,els,o={}){const s={i0,els,in:o.in||'blur',drift:o.drift??0.11,origin:o.origin};L.push(s);return s;}
const BLUE='#2D5BFF';
{const _BD=BD,_SC=SC;
 var BD2=(t,fs,o={})=>({t,st:'bold',fs:Math.round(fs*0.58),...o});
 var SC2=(t,fs,o={})=>({t,st:'bold',fs:Math.round(fs*0.58),color:BLUE,...o});}

const SX=1340,TX=190;
const LOGO_CY=CY+20;
const bd=(t,fs=84,o={})=>({t,st:'bold',fs,...o}),ky=(t,fs=84,o={})=>({t,st:'bold',fs,color:BLUE,...o}),mi=(t,o={})=>({t,st:'micro',fs:28,color:BLUE,...o});
// blue feature opener: number + name (reference: blue "03" scene)
const open=(n,name,i0)=>sc(i0,[kt(960,CY,[mi(`Fitur`,{color:'#CFE0FF',fs:34}),bd(String(n).padStart(2,'0'),300,{color:'#fff'}),bd(name,96,{color:'#FFE08A'})],S0(i0)-0.1,{stg:0.1})],{in:'push'});
// screen scene: big device screen right, short statement left
const shot=(i0,src,l1,l2,o={})=>sc(i0,[
  kt(TX,CY-30,[bd(l1,o.f1||78),ky(l2,o.f2||78)],S0(i0),{stg:0.1,align:'left'}),
  scr(SX,CY,src,S0(i0)+0.25,{w:o.w||940,dur:14,ry0:o.ry0??-10,ry1:o.ry1??-3,label:o.label})],{in:o.in||'slide'});
const row=(i0,items,o={})=>sc(i0,items.map((it,k)=>clogo(o.x0+k*(o.dx),o.y||LOGO_CY,it[0],it[1],it[2],{size:o.size||150})).concat(o.extra||[]),{in:o.in||'cut'});

// ===== Pembuka =====
sc(0,[kt(960,CY,[bd('Claude bukan lagi',120),ky('sekadar tanya jawab',120)],0.2,{stg:0.12,hl:[1,0],hlAt:w('menjawab',0)})],{in:'cut'});
sc(1,[kt(960,CY,[bd('Kemampuannya berkembang',90),ky('jauh lebih dari itu',110)],S0(1),{stg:0.1})],{in:'blur'});
sc(2,[...[['file-type-excel','Spreadsheet',w('spreadsheet',2)],['android-icon','Widget di hape',w('widget',2)],['claude-icon','Aplikasi sendiri',w('aplikasi',2)],['file-type-word','Dokumen via suara',w('suara',2)]].map((it,k)=>clogo(420+k*360,CY,it[0],it[1],it[2],{size:170}))],{in:'blur'});
sc(3,[kt(960,CY,[bd('Bukan lagi eksperimen,',90),ky('sudah bisa dipakai',110)],S0(3),{stg:0.1})],{in:'cut'});
sc(4,[clogo(960,CY-130,'anthropic-icon','',S0(4),{size:170}),kt(960,CY+120,[bd('Anthropic merilis banyak',80),ky('pembaruan',100)],S0(4)+0.2,{stg:0.1})],{in:'blur'});
sc(5,[kt(960,CY-10,[mi('Sampai Desember 2026',{fs:34}),bd('10',360),bd('fitur terbaru Claude',90)],S0(5),{stg:0.1,hl:[1,0],hlAt:w('sepuluh',5)})],{in:'cut'});
sc(6,[pill(960,CY-60,'Subscribe','black',w('subscribe',6),{fs:48}),pill(960,CY+70,'Aktifkan lonceng notifikasi','white',w('lonceng',6),{fs:36})],{in:'blur'});

// ===== 1 Widget =====
open(1,'Widget di home screen',8);
shot(9,'widgets','Countdown sidang,','target harian',{label:'Widget dari Claude (gambar resmi changelog)'});
sc(11,[logo(620,LOGO_CY,'brands/apple','#1C1C1E','iPhone dan iPad',w('iPhone',11),{size:170}),clogo(1300,LOGO_CY,'android-icon','Android',w('Android',11),{size:170})],{in:'cut'});
sc(12,[pill(960,CY-70,'Beta','amber',S0(12),{fs:56}),pill(960,CY+60,'Pro, Max, Ultra','black',w('Pro',12),{fs:44})],{in:'blur'});

// ===== 2 Sheets =====
open(2,'Claude Sheets',13);
shot(14,'sheets','Tab, formula,','sesuai kebutuhan',{label:'Claude Sheets (gambar resmi changelog)',w:980});
sc(16,[kt(TX,CY,[bd('Diedit bareng',84),ky('Claude dan tim',84)],S0(16),{stg:0.1,align:'left'}),clogo(1180,CY,'file-type-excel','Claude Sheets',S0(16)+0.3,{size:220})],{in:'slide'});
sc(17,[pill(960,CY-70,'Rilis umum 17 Desember','green',S0(17),{fs:48}),pill(960,CY+60,'Termasuk pengguna gratis','white',w('gratis',17),{fs:40})],{in:'blur'});

// ===== 3 Whiteboards =====
open(3,'Claude Whiteboards',18);
shot(19,'board','Papan kolaborasi','bareng Claude',{label:'Claude Whiteboards (gambar resmi changelog)'});
sc(20,[clogo(560,CY,'file-type-word','Dokumen',w('dokumen',20),{size:190}),clogo(1000,CY,'file-type-powerpoint','Presentasi',w('presentasi',20),{size:190}),kt(1470,CY,[bd('Dari papan',64),ky('jadi hasil',64)],S0(20),{stg:0.1,align:'left'})],{in:'slide'});
sc(21,[pill(960,CY,'Rilis umum','green',S0(21),{fs:56})],{in:'blur'});

// ===== 4 Docs, Slides, Design =====
open(4,'Docs, Slides, Design',22);
sc(23,[clogo(520,CY,'file-type-word','Docs',w('Docs',23),{size:190}),clogo(960,CY,'file-type-powerpoint','Slides',w('Slides',23),{size:190}),clogo(1400,CY,'claude-icon','Design',w('Design',23),{size:190}),
  pill(960,CY+250,'Keluar beta sejak Oktober, semua paket','black',w('semua',23),{fs:34})],{in:'slide'});
shot(25,'design','Claude Design','di dalam chat',{label:'Claude Design menyusun deck (demo resmi Anthropic)',w:980,ry0:-8,ry1:-2});
shot(27,'doclink','Link Docs dibuka','tanpa akun Claude',{label:'Diagram resmi changelog'});

// ===== 5 Artifacts =====
open(5,'Claude Artifacts',28);
sc(29,[kt(TX,CY,[bd('Tools interaktif',78),ky('buatan Claude',78)],S0(29),{stg:0.1,align:'left'}),pill(1330,CY-120,'Kalkulator','white',w('kalkulator',29),{fs:44}),pill(1330,CY,'Quiz','white',w('quiz',29),{fs:44}),pill(1330,CY+120,'Aplikasi sederhana','white',w('aplikasi',29),{fs:44})],{in:'slide'});
shot(30,'install','Instal jadi','app desktop',{label:'Install as app (gambar resmi changelog)'});
shot(31,'inart','Ubah artifact','dari dalam tampilannya',{label:'Ask Claude in artifact (gambar resmi changelog)',ry0:-4,ry1:-12});
sc(32,[pill(960,CY,'Kedua kemampuan: beta','amber',S0(32),{fs:52})],{in:'blur'});

// ===== 6 Suara =====
open(6,'Suara dan Voice',33);
sc(34,[kt(960,CY-60,[bd('Voice mode',110),ky('sambil tetap bicara',90)],S0(34),{stg:0.1}),pill(960,CY+190,'Dokumen, presentasi, spreadsheet','white',w('dokumen',34),{fs:38})],{in:'slide'});
shot(35,'watch','Claude di','Apple Watch',{label:'Claude di Apple Watch (gambar resmi changelog)'});
shot(36,'translate','Terjemahan','percakapan langsung',{label:'Live translation (gambar resmi changelog)',ry0:-4,ry1:-12});
shot(38,'qwrite','Quick Write:','dikte ke app lain',{label:'Quick Write (gambar resmi changelog)'});
sc(39,[kt(960,CY-40,[bd('Dukungan bahasa',90),ky('makin luas',110)],S0(39),{stg:0.1}),pill(960,CY+170,'Sebagian besar masih beta, rilis bertahap','amber',S0(40),{fs:36})],{in:'blur'});

// ===== 7 Google Workspace =====
open(7,'Claude for Google Workspace',41);
sc(42,[logo(520,CY,'brands/googledocs','#4285F4','Docs',w('Docs',41),{size:190}),logo(960,CY,'brands/googlesheets','#0F9D58','Sheets',w('Sheets',41),{size:190}),logo(1400,CY,'brands/googleslides','#F4B400','Slides',w('Slides',41),{size:190}),
  pill(960,CY+250,'Claude bekerja langsung di dalam app Google','black',S0(42)+0.2,{fs:34})],{in:'slide'});
sc(43,[kt(960,CY,[bd('Tanpa',100),ky('copy paste',130)],S0(43),{stg:0.1})],{in:'cut'});
sc(44,[pill(960,CY-60,'Beta publik','amber',S0(44),{fs:56}),pill(960,CY+60,'Paket berbayar','black',w('paket',44),{fs:44})],{in:'blur'});

// ===== 8 Konektor =====
open(8,'Konektor Gmail dan Drive',45);
shot(46,'gmail','Lampiran PDF dan','banyak akun Google',{label:'Banyak akun Google (gambar resmi changelog)',w:980});
sc(47,[kt(TX,CY,[bd('Kirim dan simpan',78),ky('file ke app lain',78)],S0(47),{stg:0.1,align:'left'}),clogo(1230,CY,'google-gmail','Gmail',w('mengirim',47),{size:170}),clogo(1500,CY,'google-drive','Drive',w('menyimpan',47),{size:170})],{in:'slide'});
sc(48,[clogo(520,CY,'google-gmail','Gmail',w('Gmail',45),{size:170}),clogo(960,CY,'google-calendar','Kalender',w('Kalender',46),{size:170}),clogo(1400,CY,'google-drive','Drive',w('Drive',46),{size:170})],{in:'cut'});

// ===== 9 Plugins dan Marketplace =====
open(9,'Plugins dan Marketplace',49);
sc(50,[pill(520,CY,'Skill','white',w('skill',50),{fs:56}),pill(960,CY,'Konektor','white',w('konektor',50),{fs:56}),pill(1400,CY,'Plugin','white',w('plugin',50),{fs:56}),kt(960,CY+220,[bd('dulu tersebar di banyak tempat',60)],S0(50)+0.4,{stg:0.1})],{in:'slide'});
sc(51,[kt(960,CY-20,[mi('Sejak November',{fs:34}),bd('Satu halaman',110),ky('Plugins',130)],S0(51),{stg:0.1})],{in:'blur'});
sc(52,[clogo(960,CY-90,'claude-icon','',S0(52),{size:170}),kt(960,CY+140,[bd('Claude Marketplace',92)],S0(52)+0.2,{stg:0.1}),pill(960,CY+260,'Konektor, plugin, produk berbasis Claude','white',w('konektor',52),{fs:34})],{in:'slide'});

// ===== 10 Library =====
open(10,'Library',54);
shot(55,'library','Chat dan artifact','di satu tempat',{label:'Menu Library (gambar resmi changelog)'});
sc(56,[kt(960,CY,[bd('Pindahkan chat lama',100),ky('ke proyek',130)],S0(56),{stg:0.1}),pill(960,CY+200,'Contoh: semua chat skripsi','white',w('skripsi',57),{fs:38})],{in:'slide'});
sc(58,[pill(960,CY-70,'Library: gratis dan berbayar','green',S0(58),{fs:46}),pill(960,CY+60,'Pindah chat ke proyek: beta, Pro, Max, Ultra','amber',S0(59),{fs:34})],{in:'blur'});

// ===== Rekap =====
sc(60,[kt(960,CY-10,[mi('Rekap',{fs:34}),bd('10 pembaruan',150),ky('Claude',130)],S0(60),{stg:0.1})],{in:'push'});
sc(61,[kt(960,CY,[bd('Bukan hanya AI',100),ky('untuk menjawab pertanyaan',100)],S0(61),{stg:0.1})],{in:'blur'});
sc(62,[pill(520,CY,'Membuat tools','white',w('tools',62),{fs:44}),pill(960,CY,'Mengelola kerja','white',w('mengelola',62),{fs:44}),pill(1400,CY,'Berkolaborasi','white',w('berkolaborasi',62),{fs:44})],{in:'cut'});
sc(63,[kt(960,CY,[bd('Sebagian fitur masih beta,',84),ky('ketersediaan beda tiap akun',84)],S0(63),{stg:0.1})],{in:'blur'});
sc(64,[kt(960,CY-80,[mi('Cek sumbernya',{fs:34}),bd('Changelog resmi',110)],S0(64),{stg:0.1}),pill(960,CY+130,'claude.com/changelog','black',w('claude.com',64)-0.1,{fs:50})],{in:'cut'});
sc(65,[clogo(960,CY-80,'claude-icon','',S0(65),{size:150}),kt(960,CY+130,[bd('Claude Design sudah dibahas,',64),ky('link ada di layar',64)],S0(65)+0.2,{stg:0.1})],{in:'blur'});
sc(67,[
  {type:'html',x:960,y:300,at:S0(67),enter:'pop',html:()=>`<div style="display:flex;align-items:center;gap:18px"><span style="line-height:0">${svgIcon('brands/youtube','#FF0000',84)}</span><span style="font-size:64px;font-weight:800;letter-spacing:-.02em">NotYourLecture</span></div>`},
  chips(960,470,[chip('Like',w('like',67)),chip('Subscribe',w('subscribe',67)),chip('Komentar',w('komentar',67))],{w:800,fs:36}),
  text(960,640,'Fitur mana yang paling menarik buat kamu?',w('fitur',67),{fs:40,color:BLUE})],{in:'push'});

L.forEach((s,i)=>{s.t0=i===0?0:S0(s.i0)-0.35;});
{let k=0;L.forEach((s,i)=>{if(i===0)return;if(s.in==='push'){s.in=k++%2?'leak':'streak';}});}
L.forEach((s,i)=>{s.t1=i<L.length-1?L[i+1].t0:V.dur;const nx=L[i+1];s.outT=nx?({whip:'whip',blur:'blur',zoom:'zoom',slide:'slide',streak:'zoom',leak:'blur'}[nx.in]||'cut'):'blur';s.els.forEach(e=>{if(e.at==null)e.at=s.t0+0.15;if(e.type==='full')e.until=s.t1;});});
const bold=['Claude','Anthropic','Sheets','Whiteboards','Docs','Slides','Design','Artifacts','Voice','Library','Marketplace','Plugins','beta','gratis'];
const LT=['#FFFFFF','#EEF2FA'],BL=['#3A63FF','#1F3FD0'];
const OPEN=[8,13,18,22,28,33,41,45,49,54,60];
const secs=[[0,LT]];OPEN.forEach((o,k)=>{secs.push([o,BL,true]);const n=[9,14,19,23,29,34,42,46,50,55,61][k];secs.push([n,LT]);});
window.SPEC={captions:false,lucide:false,bgGrid:0,flatGrid:1,boldFont:'Inter',orbit:0.8,bgTiles:0,bgLife:0,watermark:{logo:'color/youtube-icon',logoSize:46,text:'NotYourLecture'},uiScale:1.1,
 bold,accent:[],scenes:L,total:V.dur,
 sections:secs.map(([i,bg,dark])=>({t0:i?S0(i)-0.35:0,color:BLUE,bg,dark:!!dark}))};
})();
