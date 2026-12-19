// Promo 30 s for yt1 "Claude Tutorial Untuk Pemula" (NotYourLecture). UI stills are frames of the yt1 video itself
// (illustrated UI is labelled "Ilustrasi" there; desktop/mobile shots are Anthropic's official demo footage). Engine: video/engine/shorts.
(function(){
const g='grid';
const S=[
 { start:0, end:3.1, bg:g, glow:'#F28C28', out:'blur', els:[
   { type:'cap', chunks:[0,1], y:200 },
   { type:'img', src:'assets/ui_chat.jpg', x:540, y:640, w:1000, rx:14, ry:-10, at:0.35, from:'left' },
   { type:'mascot', pose:'n_present', at:0.3 } ] },
 { start:3.1, end:4.6, glow:'#F28C28', els:[
   { type:'cap', chunks:[2], y:240 },
   { type:'img', src:'assets/thumb.png', x:540, y:520, w:1000, rx:10, ry:8, at:3.2 },
   { type:'label', text:'Tutorial pemula', at:wt('buat'), y:1180, size:72 } ] },
 { start:4.6, end:10.8, bg:'dots', els:[
   { type:'cap', chunks:[3,4,5,6,7], y:170 },
   { type:'list', x:300, y:520, gap:170, size:92, items:[
     { at:wt('riset'), icon:'search', text:'Riset' }, { at:wt('dokumen'), icon:'copy', text:'Baca dokumen' },
     { at:wt('penelitian'), icon:'book', text:'Penelitian', bold:1 } ] },
   { type:'img', src:'assets/ui_research.jpg', x:540, y:990, w:800, rx:12, ry:-8, at:4.75, from:'right' } ] },
 { start:10.8, end:13.6, bg:g, glow:'#F28C28', out:'blur', els:[
   { type:'cap', chunks:[8], y:380 },
   { type:'title', text:'DARI NOL', at:wt('dari'), y:560, size:230, weight:800, sfx:'impact-bass-1', sfxGain:-9 },
   { type:'label', text:'mulai dari dasar', at:wt('nol')+0.3, y:900, size:72 } ] },
 { start:13.6, end:15.1, els:[
   { type:'title', text:'Cara akses', at:13.65, y:200, size:110, weight:800, anim:'track' },
   { type:'img', src:'assets/ui_desktop.jpg', x:540, y:420, w:980, rx:10, ry:-8, at:13.7, from:'right' },
   { type:'img', src:'assets/ui_mobile.jpg', x:540, y:1180, w:520, rx:10, ry:8, at:14.3, from:'left' } ] },
 { start:15.1, end:16.5, bg:'dots', glow:'#3B82F6', els:[
   { type:'title', text:'Model', at:wt('model'), y:220, size:150, weight:800 },
   { type:'img', src:'assets/ui_picker.jpg', x:540, y:480, w:960, rx:12, ry:-8, at:15.2, from:'left' },
   { type:'cap', chunks:[11], y:1220 } ] },
 { start:16.5, end:20.1, bg:g, glow:'#F28C28', els:[
   { type:'title', text:'Fitur penting', at:16.6, y:180, size:100, weight:800 },
   { type:'list', x:220, y:400, gap:190, size:92, chip:1, items:[
     { at:wt('Projects'), icon:'bookmark', text:'Projects' }, { at:wt('Skills'), icon:'light-bulb', text:'Skills' },
     { at:wt('Research'), icon:'search', text:'Research', bold:1 } ] },
   { type:'img', src:'assets/ui_project.jpg', x:540, y:1080, w:760, rx:12, ry:8, at:16.7, from:'right' } ] },
 { start:20.1, end:24.2, bg:'dots', out:'blur', els:[
   { type:'cap', chunks:[15,16,17], y:220 },
   { type:'title', text:'Pelan-pelan', at:wt('Semuanya')+0.5, y:700, size:150, weight:800 },
   { type:'label', text:'tanpa ribet', at:wt('ribet'), y:960, size:80 },
   { type:'mascot', pose:'n_idea', at:20.3 } ] },
 { start:24.2, end:28.5, glow:'#F28C28', els:[
   { type:'title', text:'Gampang', at:wt('gampang'), y:150, size:150, weight:800, sfx:'riser', sfxAt:wt('gampang')-0.5, sfxGain:-11 },
   { type:'img', src:'assets/thumb.png', x:540, y:420, w:1000, rx:8, ry:0, at:24.3 },
   { type:'cap', chunks:[19,20], y:1050, size:62, big:96 },
   { type:'chip', img:'../assets/logos/youtube.png', x:420, y:1460, d:200, at:wt('YouTube'), k:0.6 },
   { type:'mascot', pose:'n_wink', at:24.4 } ] }
];
window.SPEC={ fps:30, total:28.5, watermark:'@researchq.id', scenes:S, clips:{} };
})();
