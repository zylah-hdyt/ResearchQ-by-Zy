// yt1 "Claude Complete Beginner's Guide" — look YT-A. IDs in comments = youtube-motion-catalog.md (I# element, T# transition).
const w=W;
window.SPEC={watermark:{logo:'brands/youtube',logoColor:'#FF0000',logoSize:22,text:'NotYourLecture'},
bold:['AI','dokumen','riset','presentasi','berjam-jam.','Claude.','Claude','model?','manfaatkan?','limitnya','habis?','dasar,','cerdas.'],
accent:['Claude.'],
scenes:[
 // B0 hook: chat card (I24) -> "bukan lagi sekadar" card shrinks grey (T5) -> 3 task cards pop per word (T1) -> clock card
 {t0:0,t1:w('Salah',12),outT:'blur',els:[
   {type:'chat',x:960,y:400,w:620,q:'Apa itu fotosintesis?',at:0.15,enter:'pop',
    k:[[w('bukan'),{x:560,y:330,s:0.62,o:0.45}]]},
   {type:'pill',x:560,y:470,text:'sekadar tanya jawab',color:'grey',fs:24,at:w('sekadar'),enter:'pop'},
   {type:'card',x:1240,y:250,w:430,icon:'lucide/file-text',ic:'#2F80FF',title:'Analisis dokumen',sub:'PDF, spreadsheet, laporan',at:w('menganalisis'),enter:'fly'},
   {type:'card',x:1240,y:390,w:430,icon:'lucide/search',ic:'#5D5BE4',title:'Riset',sub:'cari, bandingkan, rangkum',at:w('riset'),enter:'fly'},
   {type:'card',x:1240,y:530,w:430,icon:'lucide/presentation',ic:'#F08A3C',title:'Presentasi',sub:'slide siap pakai',at:w('presentasi'),enter:'fly'},
   {type:'pill',x:1240,y:660,text:'Pekerjaan berjam-jam',icon:'lucide/hourglass',color:'black',fs:26,at:w('berjam'),enter:'pop'},
 ]},
 // reveal: front app icon Claude (I1+I2), ring pulse (I8)
 {t0:w('Salah',12),t1:w('Tapi',15),in:'blur',els:[
   {type:'ring',x:960,y:525,r:150,at:w('Claude',14)+0.1,enter:'fade',ed:0.01},
   {type:'app',x:960,y:420,size:190,mat:'claude',glyph:'brands/claude',gs:0.56,label:'Claude',sub:'by Anthropic',at:w('Claude',14)-0.25,enter:'pop'},
 ]},
],
total:w('Tapi',15)+0.01};
