// Promo 30 s for yt1 "Claude Tutorial Untuk Pemula" in the approved Shorts look v2 (same grammar as video/ars-skills):
// icon hub + flying chips, icon lists, big headline + black label, HP/Laptop list, tilted card (the user's thumbnail) at the CTA.
(function(){
const g='grid', CL='../assets/icons/color/claude-icon.svg';
const S=[
 { start:0, end:3.1, bg:g, glow:'#F28C28', out:'blur', els:[
   { type:'cap', chunks:[0,1], y:170 },
   { type:'seg', x1:540, y1:1000, x2:190, y2:840, at:0.25 }, { type:'seg', x1:540, y1:1000, x2:890, y2:840, at:0.32 },
   { type:'seg', x1:540, y1:1000, x2:170, y2:1170, at:0.39 }, { type:'seg', x1:540, y1:1000, x2:910, y2:1170, at:0.46 },
   { type:'chip', icon:'search', x:190, y:840, d:132, at:0.3, fly:[-520,-620] }, { type:'chip', icon:'pencil', x:890, y:840, d:132, at:0.37, fly:[520,-620] },
   { type:'chip', icon:'copy', x:170, y:1170, d:132, at:0.44, fly:[-520,620] }, { type:'chip', icon:'light-bulb', x:910, y:1170, d:132, at:0.51, fly:[520,620] },
   { type:'chip', img:CL, x:540, y:1000, d:280, at:0.05, k:0.6 },
   { type:'title', text:'Claude', at:wt('Claude'), y:470, size:220, weight:800, anim:'track' },
   { type:'mascot', pose:'n_present', at:0.3 } ] },
 { start:3.1, end:4.6, glow:'#3B82F6', els:[
   { type:'cap', chunks:[2], y:300 },
   { type:'title', text:'Pemula', at:wt('buat'), y:470, size:230, weight:800 },
   { type:'label', text:'mulai dari sini', at:wt('lo',2), y:800, size:72 } ] },
 { start:4.6, end:6.6, bg:'dots', els:[
   { type:'cap', chunks:[3,4], y:300 },
   { type:'list', x:230, y:640, gap:190, size:100, items:[ { at:wt('nanya'), icon:'x-circle', text:'Cuma nanya', cross:1 } ] } ] },
 { start:6.6, end:10.8, bg:g, glow:'#F28C28', out:'blur', els:[
   { type:'cap', chunks:[5,6,7], y:220 },
   { type:'list', x:280, y:640, gap:190, size:104, items:[
     { at:wt('riset'), icon:'search', text:'Riset' }, { at:wt('dokumen'), icon:'copy', text:'Dokumen' },
     { at:wt('penelitian'), icon:'book', text:'Penelitian', bold:1 } ] } ] },
 { start:10.8, end:13.6, glow:'#F28C28', els:[
   { type:'cap', chunks:[8], y:380 },
   { type:'title', text:'Dari NOL', at:wt('dari'), y:540, size:240, weight:800, sfx:'impact-bass-1', sfxGain:-9 },
   { type:'label', text:'tutorial Claude', at:wt('nol')+0.3, y:880, size:72 },
   { type:'chip', img:CL, x:540, y:1230, d:220, at:wt('nol')+0.5, k:0.6 } ] },
 { start:13.6, end:15.1, bg:'dots', out:'blur', els:[
   { type:'cap', chunks:[10], y:330 },
   { type:'list', x:320, y:620, gap:190, size:104, items:[
     { at:13.9, icon:'device-mobile', text:'HP', bold:1 }, { at:14.3, icon:'device-desktop', text:'Laptop', bold:1 } ] } ] },
 { start:15.1, end:16.5, glow:'#8B5CF6', els:[
   { type:'cap', chunks:[11], y:250 },
   { type:'title', text:'Haiku\nSonnet\nOpus', at:wt('model'), y:470, size:170, weight:800, lh:1.02, anim:'track' } ] },
 { start:16.5, end:20.1, bg:'dots', els:[
   { type:'title', text:'Fitur penting', at:16.55, y:170, size:110, weight:800, noanim:1 },
   { type:'list', x:170, y:400, gap:220, size:72, chip:1, items:[
     { at:wt('Projects'), icon:'bookmark', text:'Projects', sub:'ruang kerja per topik' },
     { at:wt('Skills'), icon:'light-bulb', text:'Skills', sub:'tugas berulang jadi konsisten' },
     { at:wt('Research'), icon:'search', text:'Research', sub:'riset mendalam dengan sumber' } ] } ] },
 { start:20.1, end:24.2, bg:g, out:'blur', els:[
   { type:'cap', chunks:[15,16,17], y:240 },
   { type:'list', x:250, y:620, gap:190, size:100, items:[
     { at:wt('Semuanya')+0.6, icon:'check-circle', text:'Pelan-pelan', bold:1 },
     { at:wt('ribet'), icon:'x-circle', text:'Teknis ribet', cross:1 } ] },
   { type:'mascot', pose:'n_idea', at:20.3 } ] },
 { start:24.2, end:28.5, glow:['#F28C28','#3B82F6'], els:[
   { type:'cap', chunks:[18,19], y:170, size:62, big:96 },
   { type:'img', src:'assets/thumb.png', x:540, y:560, w:900, rx:14, ry:-10, at:24.3, from:'right' },
   { type:'cap', chunks:[20], y:1130, size:62, big:100 },
   { type:'chip', icon:'link', x:250, y:1400, d:170, at:wt('link') },
   { type:'seg', x1:250, y1:1400, x2:470, y2:1400, at:wt('YouTube')-0.1 },
   { type:'chip', img:'../assets/logos/youtube.png', x:470, y:1400, d:170, at:wt('YouTube'), k:0.58 },
   { type:'mascot', pose:'n_wink', at:24.4 } ] }
];
window.SPEC={ fps:30, total:28.5, watermark:'@researchq.id', scenes:S, clips:{} };
})();
