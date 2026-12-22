// Demo of every reference-DNA primitive in the clean engine. Hard cuts only (the references' language); effects via SPEC.fx.
// Render a frame: node video/engine/clean/render.js video/dna-demo shot 1.0 /tmp/a.png ...
(function(){
const CL='../assets/icons/color/claude-icon.svg';
const S=[
 { start:0, end:2.2, tr:'cut', cam:[[0,1,0],[2.2,1.06,-30]], els:[
   { type:'pullout', text:'Tired', y:620, size:360, at:0.1, dur:0.55 },
   { type:'head', text:'of _flat_ videos?', at:0.8, y:1010, size:96 } ] },
 { start:2.2, end:4.4, tr:'cut', els:[
   { type:'iconhead', parts:['This',{icon:CL},'graphic'], at:2.25, y:640, size:112, click:3.1, by:0.14 },
   { type:'head', text:'took _one_ prompt', at:3.0, y:900, size:88 } ] },
 { start:4.4, end:6.4, tr:'cut', els:[
   { type:'scramble', text:'It can edit too', at:4.5, y:520, size:96, rate:13 },
   { type:'typecam', text:'Create a 10 second motion graphic', at:4.9, t0:4.9, t1:6.2, y:900, size:100, z0:1, z1:1.5 } ] },
 { start:6.4, end:8.6, tr:'cut', els:[
   { type:'build', at:6.45, dur:0.4, g0:0.4, g1:0.1, items:[
     {x:90,y:360,w:420,h:260,html:'<b style="font-size:40px">Photo</b>'},{x:570,y:330,w:420,h:260,html:'<b style="font-size:40px">Weather 24°</b>'},
     {x:90,y:660,w:420,h:260,html:'<b style="font-size:40px">Reviews ★★★★★</b>'},{x:570,y:630,w:420,h:260,html:'<b style="font-size:40px">Collection</b>'},
     {x:90,y:960,w:900,h:300,html:'<b style="font-size:46px">Dashboard</b>'} ] },
   { type:'ncursor', x0:900, y0:1500, x:760, y:1100, label:'You', color:'#E5462F', at:7.2, dur:0.7, click:7.95 } ] },
 { start:8.6, end:10.8, tr:'cut', els:[
   { type:'tilt', title:'Core Systems', y:420, at:8.65, dur:1.8, rows:[{label:'Authentication',color:'#F26B3A'},{label:'Payment',color:'#F5B82E'},{label:'Security',color:'#4D90DC'},{label:'User Flow',color:'#4D90DC'}] } ] },
 { start:10.8, end:12.6, tr:'cut', els:[
   { type:'blurwall', logo:'DNA', sub:'Comment DNA for the link', at:10.85, dur:1.4, y:760 } ] }
];
window.SPEC={ fps:30, total:12.6, watermark:'@researchq.id', scenes:S, en:[],
  fx:[ {type:'mosaic',at:2.45,sizes:[36,16,6]}, {type:'gradwipe',at:6.15,dur:0.5}, {type:'flash',at:8.6,frames:2,color:'#ffffff'} ] };
})();
