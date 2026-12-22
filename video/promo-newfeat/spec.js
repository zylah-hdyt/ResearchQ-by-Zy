// Promo ~47 s for the YouTube video "Semua Hal Baru di Claude Sebelum 2027" (NotYourLecture). Vertical, Shorts look v3 "clean" (video/engine/clean).
// Visuals are crops of the designed scenes of the yt-newfeat video (assets/img) + the new thumbnail; icons from video/assets/icons/color.
(function(){
const I='assets/img/',IC='../assets/icons/color/';
// grid / collage card: crop with fixed height + label
const card=(src,label,x,y,h=370,w=500,pos='50% 20%',fit='cover')=>({x,y,w,h,pad:'14px 14px 18px',
  html:`<img src="${I}${src}" style="width:100%;height:${h-96}px;object-fit:${fit};object-position:${pos};background:#F4F1EB;border-radius:18px;display:block">${label?`<div style="font-size:40px;font-weight:800;letter-spacing:-0.02em;margin-top:14px;padding:0 6px">${label}</div>`:''}`});
const logos=(...n)=>`<div style="height:230px;display:flex;align-items:center;justify-content:center;gap:22px;background:#F6F4F0;border-radius:18px">${n.map(x=>`<img src="${IC}${x}.svg" style="width:84px;height:84px">`).join('')}</div>`;
const S=[
 // 1 hook: Claude starburst + headline (first word under 0.3 s)
 { start:0, end:3.45, cam:[[0,1,0],[1.0,1,0],[3.4,1.07,-60]], els:[
   { type:'burst', x:540, y:230, size:240, at:0.05 },
   { type:'head', text:'Kamu kenal\n_Claude_ sebagai…', at:0.1, y:380, size:108 },
   { type:'chat', x:540, y:820, w:860, at:0.9, say:'Claude itu apa?', t0:1.1, t1:2.5, tilt:6 },
   { type:'mascot', pose:'n_present', at:0.35, until:3.4 } ] },
 // 2 the three things you already know it for: orange dots turn into blue checks on the spoken word
 { start:3.45, end:6.95, tr:'up', cam:[[3.45,1,0],[6.9,1.06,-40]], els:[
   { type:'head', text:'Cuma untuk', at:3.5, y:330, size:104 },
   { type:'checks', x:230, y:580, gap:180, size:84, at:3.55, items:[
     { text:'Chatting', on:wt('chatting') }, { text:'Menulis', on:wt('menulis') }, { text:'Kerjaan', on:wt('pekerjaan') } ] } ] },
 // 3 kinetic letters: the turn ("Tapi, gimana kalau...")
 { start:6.95, end:9.8, tr:'zoom', cam:[[6.95,1,0],[9.8,1.08,-50]], els:[
   { type:'head', text:'Tapi,\n_gimana_\n_kalau…_', letters:true, by:0.04, at:7.05, y:470, size:170, sfx:'thump', sfxAt:7.1 } ] },
 // 4 spreadsheet with formulas: prompt card, then the two generated tables
 { start:9.8, end:12.15, tr:'up', cam:[[9.8,1,0],[12.1,1.05,-30]], els:[
   { type:'head', text:'Bikin\n_spreadsheet_', at:9.85, y:250, size:124 },
   { type:'shot', src:I+'composer.png', w:960, y:640, at:9.95 },
   { type:'shot', src:I+'tables.png', w:960, y:860, at:wt('lengkap')-0.1 },
   { type:'tag', text:'Lengkap dengan *formula*', at:wt('formula')-0.15, y:1210, size:48 } ] },
 // 5 build your own app: artifact "Install as app"
 { start:12.15, end:13.95, tr:'down', cam:[[12.15,1.04,10],[13.9,1,0]], els:[
   { type:'head', text:'Bangun\n_aplikasi_ sendiri', at:12.2, y:250, size:112 },
   { type:'shot', src:I+'artifact.png', w:980, y:610, at:12.3, ry:-6 } ] },
 // 6 voice mode
 { start:13.95, end:17.45, tr:'zoom', cam:[[13.95,1,0],[17.4,1.07,-40]], els:[
   { type:'head', text:'Kerja pakai\n_suara?_', at:14.0, y:250, size:124 },
   { type:'shot', src:I+'voice.png', w:980, y:610, at:14.15, ry:5 } ] },
 // 7 "just a small part": Claude app icon with a notification badge that grows
 { start:17.45, end:20.3, tr:'up', cam:[[17.45,1,0],[20.3,1.06,-30]], els:[
   { type:'head', text:'Itu baru\n_sebagian kecil!_', at:17.6, y:250, size:124 },
   { type:'badge', x:540, y:800, size:340, count:10, at:17.9, grow:1.6 } ] },
 // 8a / 8b / 8c "Dalam beberapa bulan terakhir, Anthropic merilis banyak fitur baru yang mungkin belum pernah kamu coba"
 { start:20.3, end:22.1, tr:'down', els:[
   { type:'head', text:'Dalam beberapa\n_bulan terakhir_', at:20.4, y:620, size:120 } ] },
 { start:22.1, end:24.0, tr:'up', els:[
   { type:'tag', text:'*Anthropic* merilis', img:IC+'anthropic-icon.svg', at:22.15, y:240, size:60 },
   { type:'build', at:22.4, g0:0.32, g1:0.2, seed:3, items:[
     card('widget.png','Widget',30,430,350,500,'30% 50%'), card('voice.png','Voice mode',550,430,350,500,'40% 30%'), card('board.png','Whiteboards',290,820,350,500,'50% 30%') ] } ] },
 { start:24.0, end:26.0, tr:'zoom', els:[
   { type:'burst', x:540, y:260, size:210, at:24.05 },
   { type:'head', text:'Mungkin belum\n_pernah_ kamu coba', at:24.1, y:420, size:116 } ] },
 // 9 four labelled cards, each lands on its spoken word (build stagger 1.0 -> 1.1 s)
 { start:26.0, end:32.2, tr:'down', cam:[[26,1,0],[32.2,1.05,-40]], els:[
   { type:'head', text:'Mulai dari', at:26.1, y:170, size:96 },
   { type:'build', at:wt('Sheets')-0.05, g0:wt('Whiteboards')-wt('Sheets'), g1:1.1, dur:0.5, seed:5, items:[
     card('sheets_combo.png','Claude <span class="acc">Sheets</span>',30,330,380,500,'50% 50%','contain'), card('board.png','<span class="acc">Whiteboards</span>',550,330,380,500,'50% 30%'),
     card('artifact.png','<span class="acc">Artifacts</span>',30,740,380,500,'30% 30%'),
     { x:550, y:740, w:500, h:380, pad:'14px 14px 18px', html:`${logos('google-drive','google-gmail','slack-icon','notion-icon')}<div style="font-size:40px;font-weight:800;letter-spacing:-0.02em;margin-top:14px;padding:0 6px"><span class="acc">Integrasi</span> aplikasi</div>` } ] } ] },
 // 10a number counts up to 10, 10b the new thumbnail card enters
 { start:32.2, end:34.95, tr:'up', cam:[[32.2,1,0],[34.9,1.05,-30]], els:[
   { type:'head', text:'Sudah\n_dirangkum_', at:32.3, y:200, size:124 },
   { type:'num', x:540, y:650, w:640, from:0, to:10, dur:0.55, text:'10', size:260, sub:'fitur terbaru *Claude*', at:32.45 },
   { type:'tag', text:'sampai *Desember 2026*', at:wt('Desember')-0.1, y:1100, size:48 } ] },
 { start:34.95, end:37.7, tr:'zoom', cam:[[34.95,1.06,40],[37.7,1,0]], els:[
   { type:'head', text:'Semua dalam\n_satu video_', at:35.0, y:170, size:112 },
   { type:'video', src:'assets/img/thumb.jpg', title:'Semua Hal Baru di Claude Sebelum 2027', sub:'NotYourLecture · 10 fitur', y:520, w:940, ry:-8, rx:6, at:35.1 } ] },
 // 11 curiosity: collage of the other features moving in
 { start:37.7, end:41.15, tr:'down', cam:[[37.7,1,0],[41.1,1.05,-40]], els:[
   { type:'head', text:'Penasaran _fitur_\nlainnya?', at:37.75, y:170, size:116 },
   { type:'build', at:37.95, g0:0.45, g1:0.25, seed:11, items:[
     card('widget.png','',30,470,290,500,'30% 50%'), card('gmail.png','',550,470,290,500,'50% 40%'),
     card('voice.png','',30,780,290,500,'40% 30%'), card('artifact.png','',550,780,290,500,'30% 30%') ] } ] },
 // 12 watch the full video: thumbnail card, cursor taps it on "sekarang"
 { start:41.15, end:43.7, tr:'up', cam:[[41.15,1,0],[43.6,1.05,-30]], els:[
   { type:'head', text:'Tonton\n_video lengkapnya_', at:41.2, y:170, size:104 },
   { type:'video', src:'assets/img/thumb.jpg', title:'Semua Hal Baru di Claude Sebelum 2027', sub:'NotYourLecture · 10 fitur', y:540, w:920, ry:6, rx:4, at:41.35 },
   { type:'tag', text:'Tonton di *YouTube*', img:IC+'youtube-icon.svg', at:wt('YouTube')-0.1, y:1250, size:46 },
   { type:'cursor', x0:920, y0:1380, x:700, y:760, at:42.0, dur:0.6, click:wt('sekarang',42), until:43.5 } ] },
 // 13 end card: YouTube channel + "link di bio" button, mascot winks
 { start:43.7, end:47.4, tr:'zoom', els:[
   { type:'head', text:'Caranya _gampang!_', at:43.75, until:44.95, y:240, size:112 },
   { type:'head', text:'Klik link\ndi _bio_', at:45.0, y:180, size:128 },
   { type:'tag', text:'NotYourLecture', img:IC+'youtube-icon.svg', at:45.1, y:560, size:58 },
   { type:'btn', text:'Link di bio', done:'Dibuka', icon:'link-24', primary:true, at:45.3, y:760, click:wt('bio')-0.1, size:62 },
   { type:'cursor', x0:980, y0:1350, x:620, y:850, at:45.5, dur:0.6, click:wt('bio')-0.1, until:46.7 },
   { type:'mascot', pose:'n_wink', at:43.9 } ] }
];
window.SPEC={ fps:30, total:47.4, watermark:'@researchq.id', capY:1380, noIll:true,
  // English line under each caption chunk (same order as the chunks of vo_phr.js)
  en:["Until now,", "you've probably only", "known Claude", "as an AI", "for chatting,", "writing,", "or helping with", "work.", "But,", "what if", "Claude can now", "also", "make a spreadsheet", "complete", "with formulas,", "build", "your own app,", "even help you", "work", "just by voice?", "And that's", "only a small part", "of the updates!", "Over the last few months,", "Anthropic released", "lots of new features", "you may", "not have tried yet.", "Starting with Claude Sheets,", "Whiteboards,", "Artifacts,", "through to integrations", "with all kinds of other apps.", "I've summed up", "the 10 newest", "Claude features", "up to December 2026", "in one video.", "Curious", "what other features there are", "and how", "to use them?", "Watch the full video", "on YouTube now!", "It's easy!", "Just tap the link", "in the bio."], scenes:S };
})();
