// Promo 30 s for yt1 "Claude Tutorial Untuk Pemula" in Shorts look v3 "clean" (user reference New_Style.mp4).
// Engine: video/engine/clean. Chat and model picker are illustrations (labelled "Ilustrasi"); the video card uses the user's thumbnail.
(function(){
const S=[
 // 1 hook: hero chat card, camera pushes in on the typing (reference 4-6 s push to the composer)
 { start:0, end:3.15, cam:[[0,1,0],[1.1,1,0],[2.9,1.08,-70]], els:[
   { type:'burst', x:540, y:230, size:200, at:0.15 },
   { type:'head', text:'Baru mulai\npakai _Claude?_', at:0.2, y:340, size:128 },
   { type:'chat', x:540, y:760, w:860, at:0.9, say:'Mulai dari mana ya?', t0:1.2, t1:2.6, tilt:6 },
   { type:'mascot', pose:'n_present', at:0.4, until:3.1 } ] },
 // 2 kinetic letters beat (reference "crazy" 8.0-8.9 s)
 { start:3.15, end:4.65, tr:'up', els:[
   { type:'tag', text:'Tutorial *pemula*', img:'../assets/icons/color/youtube-icon.svg', at:3.2, y:540, size:48 },
   { type:'head', text:'Video ini\n_buat lo._', letters:true, by:0.035, at:wt('Video'), y:700, size:150 } ] },
 { start:4.65, end:6.65, tr:'down', cam:[[4.65,1,0],[6.6,1.07,-40]], els:[
   { type:'head', text:'Bukan cuma\nbuat _nanya._', at:4.75, y:330, size:128 },
   { type:'chat', x:540, y:720, w:860, at:5.0, say:'Apa itu Claude?', t0:5.2, t1:5.9, sendAt:6.1 } ] },
 { start:6.65, end:10.85, tr:'zoom', cam:[[6.65,1,0],[wt('dokumen'),1.05,-30],[10.8,1.1,-90]], els:[
   { type:'head', text:'Bisa buat', at:6.7, y:380, size:96 },
   { type:'checks', x:300, y:600, gap:150, size:72, at:6.75, items:[
     { text:'Riset', on:wt('riset') }, { text:'Baca dokumen', on:wt('dokumen') }, { text:'Penelitian lo', on:wt('penelitian') } ] } ] },
 // countdown to zero with odometer blur, slam-in tile (reference $3,73x -> $0 at 20-22 s, "11" tile at 14.9 s)
 { start:10.85, end:13.65, tr:'up', cam:[[10.85,1.06,40],[13.6,1,0]], els:[
   { type:'num', x:540, y:380, w:520, from:99, to:0, dur:Math.max(0.8,wt('nol')-11.1), text:'0', size:340, sub:'dari _nol_', at:10.95 },
   { type:'head', text:'Tutorial _Claude_\nuntuk pemula', at:wt('ajarin'), y:980, size:96 } ] },
 // one persistent hero slot for the outline (reference keeps one hero 3-8 s and swaps its content)
 { start:13.65, end:20.15, tr:'down', cam:[[13.65,1,0],[15.1,1.04,0],[15.2,1,0],[16.5,1.05,-30],[16.6,1,0],[20.1,1.08,-60]], els:[
   { type:'head', text:'Cara _akses_', at:13.7, until:15.2, y:330, size:128 },
   { type:'checks', x:150, y:640, cols:2, colW:420, gap:150, size:64, at:13.75, until:15.2, items:[
     { text:'Browser', on:14.0 }, { text:'Desktop', on:14.25 }, { text:'Mobile', on:14.5 } ] },
   { type:'head', text:'Pilih _model_', at:15.05, until:16.62, y:300, size:120 },
   { type:'picker', x:540, y:520, w:780, at:15.1, until:16.62, models:[['Haiku 5.5','tercepat'],['Sonnet 5.5','seimbang, kerja sehari-hari'],['Opus 5.5','tugas kompleks'],['Fable 5.2','paling mampu · paket berbayar'],['Mythos 5.2','akses terbatas · program terverifikasi']], sel:[[15.2,0],[15.5,1],[15.8,2],[16.1,3]] },
   { type:'head', text:'Fitur _penting_', at:16.45, y:300, size:120 },
   { type:'checks', x:220, y:580, gap:170, size:76, at:16.5, items:[
     { text:'Projects', sub:'ruang kerja', on:wt('Projects') }, { text:'Skills', sub:'tugas berulang', on:wt('Skills') }, { text:'Research', sub:'riset + sumber', on:wt('Research') } ] } ] },
 { start:20.15, end:24.25, tr:'up', cam:[[20.15,1,0],[24.2,1.06,-20]], els:[
   { type:'head', text:'Dijelasin\n_pelan-pelan._', letters:true, by:0.07, at:20.25, y:460, size:140 },
   { type:'tag', text:'Tanpa teknis yang *ribet*', at:wt('ribet')-0.2, y:900, size:50 },
   { type:'mascot', pose:'n_idea', at:20.4, until:24.2 } ] },
 { start:24.25, end:27.6, tr:'zoom', cam:[[24.25,1.08,60],[25.6,1,0],[27.6,1.03,-20]], els:[
   { type:'head', text:'Caranya _gampang._', at:24.3, y:230, size:110 },
   { type:'video', src:'assets/thumb.png', title:'Claude Tutorial Untuk Pemula', sub:'NotYourLecture · 13 menit', y:430, w:920, ry:-8, rx:6, at:24.45 },
   { type:'tag', text:'Klik *link di bio*  →  YouTube', img:'../assets/icons/color/youtube-icon.svg', at:wt('link'), y:1170, size:46 },
   { type:'cursor', x0:900, y0:1500, x:700, y:1210, at:wt('pilih')-0.5, dur:0.5, click:wt('YouTube') } ] },
 // end card after the VO: Follow + Save CTA, mascot winks
 { start:27.6, end:31.0, tr:'up', els:[
   { type:'head', text:'Biar ga ketinggalan,\n_follow & save!_', at:27.65, y:330, size:112 },
   { type:'btn', text:'Follow @researchq.id', done:'Followed', icon:'people-24', primary:true, at:27.95, y:740, click:28.95 },
   { type:'btn', text:'Save video ini', done:'Tersimpan', icon:'bookmark-24', at:28.15, y:930, click:29.85 },
   { type:'cursor', x0:980, y0:1400, x:640, y:810, at:28.3, dur:0.6, click:28.95, until:29.25 },
   { type:'cursor', x0:640, y0:810, x:600, y:1000, at:29.25, dur:0.5, click:29.85 },
   { type:'mascot', pose:'n_wink', at:27.75 } ] }
];
window.SPEC={ fps:30, total:31.0, watermark:'@researchq.id',
  // English line under each caption chunk (same order as the chunks of vo_phr.js)
  en:['Just starting out with Claude','but not sure where to begin?','This video is for you.','Claude isn\'t just','a place to ask questions.',
   'Use it for research,','reading documents,','even your own research projects.','In this tutorial','I teach you from zero:','how to access it,',
   'the models in Claude,','key features like','Projects, Skills,','and Research.','All explained step by step,','no need to understand',
   'complicated tech stuff.','It\'s easy.','Tap the link in bio,','then pick YouTube.'], scenes:S };
})();
