// Promo 30 s for yt1 "Claude Tutorial Untuk Pemula" in Shorts look v3 "clean" (user reference New_Style.mp4).
// Engine: video/engine/clean. Chat and model picker are illustrations (labelled "Ilustrasi"); the video card uses the user's thumbnail.
(function(){
const S=[
 { start:0, end:3.15, els:[
   { type:'burst', x:540, y:200, size:200, at:0.15 },
   { type:'head', text:'Baru mulai\npakai _Claude?_', at:0.2, y:330, size:128 },
   { type:'chat', x:540, y:800, w:860, at:0.9, say:'Mulai dari mana ya?', t0:1.2, t1:2.6, tilt:6 },
   { type:'mascot', pose:'n_present', at:0.4, until:3.1 } ] },
 { start:3.15, end:4.65, els:[
   { type:'tag', text:'Tutorial *pemula*', img:'../assets/icons/color/youtube-icon.svg', at:3.2, y:520, size:48 },
   { type:'head', text:'Video ini\n_buat lo._', at:wt('Video'), y:700, size:150 } ] },
 { start:4.65, end:6.65, els:[
   { type:'head', text:'Bukan cuma\nbuat _nanya._', at:4.75, y:300, size:128 },
   { type:'chat', x:540, y:720, w:860, at:5.0, say:'Apa itu Claude?', t0:5.2, t1:5.9, sendAt:6.1 } ] },
 { start:6.65, end:10.85, els:[
   { type:'head', text:'Bisa buat', at:6.7, y:330, size:96 },
   { type:'checks', x:300, y:560, gap:150, size:72, at:6.75, items:[
     { text:'Riset', on:wt('riset') }, { text:'Baca dokumen', on:wt('dokumen') }, { text:'Penelitian lo', on:wt('penelitian') } ] } ] },
 { start:10.85, end:13.65, els:[
   { type:'num', x:540, y:420, w:520, text:'0', size:340, sub:'dari _nol_', at:10.95 },
   { type:'head', text:'Tutorial _Claude_\nuntuk pemula', at:wt('ajarin'), y:1050, size:96 } ] },
 { start:13.65, end:15.15, els:[
   { type:'head', text:'Cara _akses_', at:13.7, y:380, size:128 },
   { type:'checks', x:150, y:640, cols:2, colW:420, gap:150, size:64, at:13.75, items:[
     { text:'Browser', on:14.0 }, { text:'Desktop', on:14.25 }, { text:'Mobile', on:14.5 } ] } ] },
 { start:15.15, end:16.55, els:[
   { type:'head', text:'Pilih _model_', at:15.2, y:300, size:120 },
   { type:'picker', x:540, y:560, w:780, at:15.25, models:[['Haiku 5.5','tercepat'],['Sonnet 5.5','seimbang, kerja sehari-hari'],['Opus 5.5','tugas kompleks'],['Fable 5.2','paling mampu · paket berbayar'],['Mythos 5.2','akses terbatas · program terverifikasi']], sel:[[15.2,0],[15.5,1],[15.8,2],[16.1,3]] } ] },
 { start:16.55, end:20.15, els:[
   { type:'head', text:'Fitur _penting_', at:16.6, y:300, size:120 },
   { type:'checks', x:220, y:560, gap:170, size:76, at:16.65, items:[
     { text:'Projects', sub:'ruang kerja', on:wt('Projects') }, { text:'Skills', sub:'tugas berulang', on:wt('Skills') }, { text:'Research', sub:'riset + sumber', on:wt('Research') } ] } ] },
 { start:20.15, end:24.25, els:[
   { type:'head', text:'Dijelasin\n_pelan-pelan._', at:20.25, y:420, size:140 },
   { type:'tag', text:'Tanpa teknis yang *ribet*', at:wt('ribet')-0.2, y:900, size:50 },
   { type:'mascot', pose:'n_idea', at:20.4, until:24.2 } ] },
 { start:24.25, end:27.6, els:[
   { type:'head', text:'Caranya _gampang._', at:24.3, y:200, size:110 },
   { type:'video', src:'assets/thumb.png', title:'Claude Tutorial Untuk Pemula', sub:'NotYourLecture · 13 menit', y:420, w:920, ry:-8, rx:6, at:24.45 },
   { type:'tag', text:'Klik *link di bio*  →  YouTube', img:'../assets/icons/color/youtube-icon.svg', at:wt('link'), y:1250, size:46 },
   { type:'cursor', x0:900, y0:1600, x:700, y:1290, at:wt('pilih')-0.5, dur:0.5, click:wt('YouTube') } ] },
 // end card after the VO: Follow + Save CTA (user request), mascot winks
 { start:27.6, end:31.0, els:[
   { type:'head', text:'Biar ga ketinggalan,\n_follow & save!_', at:27.65, y:300, size:112 },
   { type:'btn', text:'Follow @researchq.id', done:'Followed', icon:'people-24', primary:true, at:27.95, y:720, click:28.95 },
   { type:'btn', text:'Save video ini', done:'Tersimpan', icon:'bookmark-24', at:28.15, y:910, click:29.85 },
   { type:'cursor', x0:980, y0:1400, x:640, y:790, at:28.3, dur:0.6, click:28.95, until:29.25 },
   { type:'cursor', x0:640, y0:790, x:600, y:980, at:29.25, dur:0.5, click:29.85 },
   { type:'mascot', pose:'n_wink', at:27.75 } ] }
];
window.SPEC={ fps:30, total:31.0, watermark:'@researchq.id',
  // English line under each caption chunk (same order as the chunks of vo_phr.js)
  en:['Just starting out with Claude','but not sure where to begin?','This video is for you.','Claude isn\'t just','a place to ask questions.',
   'Use it for research,','reading documents,','even your own research projects.','In this tutorial','I teach you from zero:','how to access it,',
   'the models in Claude,','key features like','Projects, Skills,','and Research.','All explained step by step,','no need to understand',
   'complicated tech stuff.','It\'s easy.','Tap the link in bio,','then pick YouTube.'], scenes:S };
})();
