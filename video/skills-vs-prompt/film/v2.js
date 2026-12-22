// Version 2: fewer boxes of text, some real video, moving backgrounds, softer transitions.
// It edits the shot list of story.js by cue phrase, then builds.
const idx=p=>{const i=Q.findIndex(q=>q[0]===p);if(i<0)throw new Error('no cue '+p);return i};
const redo=(p,fn)=>{Q[idx(p)][1]=fn},ins=(after,p,fn)=>Q.splice(idx(after)+1,0,[p,fn]),orig=p=>Q[idx(p)][1];
window.TRS=['whip','zthru','stack','whipu','push','zthru','whip','cover'];

// every statement card gets a living background
const liveFor=bg=>({black:'ribbons',ink:'beams',amber:'ribbons',green:'waves',terra:'waves',sky:'waves',paper:'beams',warm:'ribbons','#E3DACC':'waves'})[bg];
// no empty screens: a statement whose first word is spoken late is shown from the start of its shot
const early=(sc,t0)=>{const re=/a="mask (\d+\.\d+)/g,lead=Math.min(...[...sc.html.matchAll(re)].map(m=>+m[1]))-t0-.06;
 if(lead>.3&&isFinite(lead))sc.html=sc.html.replace(re,(m,t)=>`a="mask ${(t-lead).toFixed(2)}`);return sc};
const say0=say;say=(c,bg,text,o)=>Object.assign(early(say0(c,bg,text,o),c.t0),{live:liveFor(bg)});
opener=(c,n,label,sub='')=>scene('black',box(150,250,0,0,`font:700 190px/1 SG;letter-spacing:-.05em;color:#E6794F`,`a="mask ${c.t0+.05} .5"`,n)+
 kt(label,{x:150,y:470,w_:1500,size:190,al:'left',at:c.t0+.2,col:'#F5F5F7'})+(sub?box(160,720,1400,0,'font:500 48px IN;color:#B5B3AC',`a="up ${c.t0+.7} .5"`,sub):'')+
 box(1390,330,330,330,'',`a="pop ${c.t0+.15} .7 .3;spin ${c.t0} 1 14"`,spark(330)),{tr:['slab',.75],live:'ribbons',sfx:[[c.t0,'section',0]]});

// ---- layouts without boxes ------------------------------------------------
const hair=bg=>INK[bg]?'rgba(20,20,19,.16)':'rgba(255,255,255,.26)';
const word=(x,y,w_,html,{size=96,col='#F5F5F7',al='left',at=0,k='mask',d=.55,st='',x_=''}={})=>box(x,y,w_,0,`font:600 ${size}px/1.15 SG;letter-spacing:-.042em;text-align:${al};color:${col};${st}`,`a="${k} ${(+at).toFixed(2)} ${d}${x_}"`,html);
const note=(x,y,w_,html,{size=38,col='#B5B3AC',al='left',at=0,st=''}={})=>box(x,y,w_,0,`font:500 ${size}px/1.4 IN;text-align:${al};color:${col};${st}`,`a="up ${(+at).toFixed(2)} .5 30"`,html);
// big lines; the one being spoken is in full ink, earlier ones step back
const lines=(c,bg,title,items,{size=100,x=250,num=true,gap,top,o={}}={})=>{const n=items.length,H=gap||Math.min(178,780/n),y0=top??Math.round(590-n*H/2);
 return scene(bg,(title?head(c,bg,title):'')+items.map(([t,at],i)=>{const nx=items[i+1]?.[1];
  return word(x,y0+i*H,1600,(num?`<span style="display:inline-block;width:1.25em;color:${accent(bg)}">${i+1}</span>`:'')+t,{size,col:ink(bg),at,x_:nx!=null?`;dim ${(+nx).toFixed(2)} .35 .34`:'',st:'white-space:nowrap'})}).join(''),Object.assign({live:liveFor(bg)},o))};
// columns divided by hairlines: icon, name, one line
const IC2={code:'<path d="M9 7l-5 5 5 5M15 7l5 5-5 5"/>',case:'<rect x="3" y="7" width="18" height="12" rx="2"/><path d="M9 7V5h6v2M3 12.5h18"/>',cap:'<path d="M2 9l10-5 10 5-10 5zM6 11.5V16c3 2.5 9 2.5 12 0v-4.5M22 9v6"/>',
 folder:'<path d="M3 6h6l2 2.5h10V19H3z"/>',pen:'<path d="M4 20l1-4.5L16 4.5l3.5 3.5L8.500 19zM14 6.500l3.500 3.500"/>',target:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.500"/>',rule:'<path d="M4 7h16M4 12h11M4 17h7"/>'};
const cols=(c,bg,title,items,{y=290,size=84,o={}}={})=>{const n=items.length,W=1760/n;
 return scene(bg,head(c,bg,title)+items.map((it,i)=>{const x=80+i*W,at=(+it.at).toFixed(2);
  return (i?box(x,y,2,560,`background:${hair(bg)};transform-origin:50% 0`,`a="growy ${at} .6"`):'')+
   box(x+W/2-90,y+30,180,180,'display:flex;justify-content:center;align-items:center',`a="pop ${at} .6 .5"`,it.img?ic(it.img,170):it.icon?sv(it.icon,180,accent(bg),1.3):`<span style="font:700 190px/1 SG;color:${accent(bg)}">${it.num}</span>`)+
   word(x+20,y+270,W-40,it.t,{size,col:ink(bg),al:'center',at:+it.at+.1})+(it.sub?note(x+30,y+400,W-60,it.sub,{col:soft(bg),al:'center',at:+it.at+.3}):'')}).join(''),Object.assign({live:liveFor(bg)},o))};
// full-bleed split screen
const PAINT={black:'#090B0E',warm:'#F4EADD',terra:'linear-gradient(140deg,#B8472A,#EE8A62)',green:'linear-gradient(140deg,#03291E,#0E8A62)',sky:'linear-gradient(140deg,#1F62B0,#57A8E6)',paper:'#F8F7F3'};
const LIGHT={warm:1,paper:1};
const duo=(c,A,B,o={})=>{const side_=(S_,x)=>{const col=LIGHT[S_.bg]?C.ink:'#FFFFFF';
  return word(x+90,S_.wy??300,780,S_.word,{size:S_.size||180,col,at:S_.at??c.t0+.1})+(S_.line?note(x+96,S_.ly??560,760,S_.line,{size:S_.lsize||46,col,at:(S_.at??c.t0)+.4,st:'opacity:.9'}):'')+(S_.extra?S_.extra(x,col):'')};
 return scene(A.bg,box(0,0,960,1080,'','',side_(A,0))+box(960,0,960,1080,`background:${PAINT[B.bg]};box-shadow:-30px 0 70px rgba(0,0,0,.28)`,`a="right ${(c.t0+.05).toFixed(2)} .55 960"`,side_(B,0)),
  Object.assign({ink:LIGHT[A.bg]?'dk':'lt',wm:LIGHT[B.bg]?'dk':'lt',cam:[1,1]},o))};
// a real clip filling the frame
const vbg=(c,name,{dim=.42,zoom=1.09,rate=1,pos='50% 50%',shade=true}={})=>clip(name,c.t0,{rate,pos,at:`a="zoom ${c.t0.toFixed(2)} ${c.d.toFixed(2)} ${zoom}"`})+
 (shade?`<div style="position:absolute;inset:0;background:linear-gradient(12deg,rgba(6,7,9,${Math.min(.93,dim+.42)}),rgba(6,7,9,${dim}) 52%,rgba(6,7,9,${dim*.45}))"></div>`:'');
const vshot=(c,name,html,o={},v={})=>Object.assign({bg:'#050607',ink:'lt',html:vbg(c,name,v)+html,cam:[1,1]},o);
const over=(c,text,{y=760,size=150,after,x=110,w=1700}={})=>kt(text,{x,y,w_:w,size,al:'left',after:after??c.t0,col:'#FFFFFF'});

// ===== hook =====
const hook=orig('Kamu masih ngetik');
redo('Kamu masih ngetik',c=>vshot(c,'typing',over(c,'Kamu masih|ngetik?',{y:420,size:240})));
ins('Kamu masih ngetik','ini tiap buka',hook);
redo('bedanya dengan Prompt',c=>duo(c,{bg:'warm',word:'Prompt',line:'diketik lagi tiap chat baru',size:230},{bg:'terra',word:'Skill',line:'disimpan, lalu dipanggil',size:230,at:c.t0+.25}));
redo('Semakin jelas',c=>{const k=c.a('sesuai',1.4);return duo(c,
 {bg:'black',word:'"buatkan<br>email"',size:130,wy:230,line:'hasilnya umum',ly:620,extra:(x)=>box(96,720,760,0,'font:400 36px/1.6 SS;color:#8E8C85',`a="fade ${c.t0+.8} .5"`,'Halo, dengan ini saya ingin menyampaikan sesuatu terkait pekerjaan...')},
 {bg:'terra',word:'"email cuti 2 hari,<br>sopan, 5 kalimat"',size:96,wy:250,at:k,line:'hasilnya pas',ly:620,extra:()=>box(96,720,760,0,'font:400 36px/1.6 SS;color:#fff',`a="fade ${k+.6} .5"`,'Subjek: Pengajuan cuti 2 hari. Yth. Bapak/Ibu, saya mengajukan cuti dua hari...')})});
redo('Prompt yang bagus',c=>{const k=c.a('4',1.2);return cols(c,'warm','Prompt yang bagus: 4 hal',['Konteks','Tugas','Format','Batasan'].map((t,i)=>({num:i+1,t,at:k+i*.14})),{size:76})});
const FEAT=(c,k,sub,q)=>{const bg=['paper','sky','terra','green'][k],N=['Konteks','Tugas','Format','Batasan'],s=c.a(q,1);
 return scene(bg,box(960,40,900,0,`font:700 860px/1 SG;letter-spacing:-.06em;text-align:right;color:${ink(bg)};opacity:.10`,'',box(0,0,900,0,'',`a="up ${c.t0} .7 90"`,String(k+1)))+
  head(c,bg,'Prompt yang bagus: 4 hal',44)+word(130,330,1500,N[k],{size:260,col:ink(bg),at:c.t0+.1})+note(140,660,1400,sub,{size:62,col:soft(bg),at:s})+
  N.map((t,i)=>box(140+i*420,930,380,0,`font:600 40px/1 SG;letter-spacing:-.03em;color:${ink(bg)};opacity:${i===k?1:.36}`,'',t)+(i===k?box(140+i*420,990,240,8,`background:${accent(bg)};border-radius:4px;transform-origin:0 50%`,`a="growx ${c.t0+.2} .5"`):'')).join(''),{live:liveFor(bg)})};
redo('Pertama konteks',c=>FEAT(c,0,'kamu siapa, dan ini buat apa','kamu'));
redo('Kedua tugasnya',c=>FEAT(c,1,'minta dikerjain apa: ringkas, tulis, bandingkan','apa'));
redo('Ketiga format',c=>FEAT(c,2,'bentuk hasilnya: poin, tabel, atau email','yang'));
redo('Keempat batasan',c=>FEAT(c,3,'misalnya maksimal satu halaman,<br>tanpa istilah teknis','misalnya'));
redo('Masalahnya instruksi',c=>{const k=c.a('hanya',1.5);return appScene(c,'amber',userMsg('Ringkas laporan ini. Pakai 5 poin, bahasa sehari-hari, maksimal satu halaman.',c.t0+.3,{w:900})+answer(230,'Siap. Ini ringkasannya dalam 5 poin...',c.t0+.9)+replyBar()+
 box(0,0,1660,900,'background:rgba(12,8,6,.80)',`a="fade ${k-.1} .4"`,word(0,300,1660,'cuma ada di<br>obrolan ini',{size:150,al:'center',at:k})))});
redo('Lupa menuliskan satu',c=>{const R=['5 poin','bahasa sehari-hari','tabel angka','maksimal satu halaman'],g=c.a('satu',.5);return scene('terra',head(c,'terra','Lupa satu aturan')+
 R.map((t,i)=>word(150,270+i*150,1100,t,{size:96,col:'#fff',at:c.t0+.1+i*.1,x_:i===2?`;shake ${g} .5 26;dim ${g+.4} .5 .18`:''})).join('')+box(150,626,520,10,'background:#fff;border-radius:5px;transform-origin:0 50%',`a="growx ${g+.35} .35"`)+
 word(1160,420,660,'hasilnya<br>beda',{size:150,col:'#fff',al:'center',at:c.a('hasilnya',1.6),k:'pop',d:.5}),{live:'waves'})});
redo('Akhirnya kamu menyimpan',c=>{const W=[['copy,','copy'],['paste,','paste'],['edit sedikit,','edit'],['ulang lagi.','mengulanginya']];
 return vshot(c,'writing',W.map(([t,q],i)=>word(110,i<3?210+i*170:720,1700,t,{size:i<3?130:210,at:c.a(q,.6+i*.8),st:i===3?'color:#FFB59A':''})).join('')+note(116,90,900,'Prompt disimpan di catatan',{col:'#E6E4DD',at:c.t0+.2,size:46}))});
redo('Ada custom instructions',c=>cols(c,'warm','Instruksi yang nempel terus',[{icon:IC.chat,t:'Custom instructions',sub:'berlaku di semua obrolan',at:c.t0+.1},{icon:IC2.folder,t:'Project',sub:'buat satu kerjaan tertentu',at:c.a('dan',2.4)}]));
redo('Keduanya memberikan',c=>say(c,'black','konteks tambahan,|konsisten',{size:180,sub:'custom instructions dan Project',subAt:c.t0+.5}));

// ===== skills =====
redo('buku panduan yang',c=>vshot(c,'pages',over(c,'buku panduan|buat Claude',{y:560,size:200})));
redo('Bayangkan ada anak',c=>vshot(c,'desk',over(c,'anak baru|di kantor',{y:560,size:210}),{},{dim:.5}));
redo('Kamu tentu gak mau',c=>{const D=['Senin','Selasa','Rabu','Kamis','Jumat'];return scene('sky',head(c,'sky','Dijelasin lagi tiap hari?')+
 D.map((d,i)=>{const x=90+i*350,at=(c.t0+.15+i*.22).toFixed(2);return (i?box(x,330,2,430,'background:rgba(255,255,255,.35);transform-origin:50% 0',`a="growy ${at} .5"`):'')+word(x+24,330,320,d,{size:80,col:'#fff',at})+
  note(x+28,470,290,'"jadi gini cara bikin laporannya..."',{size:40,col:'#fff',at:c.t0+.6+i*.35,st:'font-family:SS'})}).join(''),{live:'waves'})});
redo('Kamu berikan satu',c=>{const o=c.a('membuka',2),t1=c.a('tugas',2.6);return scene('warm',head(c,'warm','Kasih satu panduan')+word(140,330,900,'bikin laporan',{size:110,col:C.ink,at:t1})+word(140,480,900,'ringkas rapat',{size:110,col:C.ink,at:t1+.3})+note(146,660,800,'tugas yang cocok masuk, panduannya dibuka',{col:'#6E6D68',at:o+.3})+
 paper(1120,190,600,780,c.t0+.3,{title:'Panduan laporan',lines:13,hl:2,hlAt:o+.3})+cur([[c.t0+1,600,860],[o,1400,400]],[o+.1],80),{live:'ribbons'})});
redo('Secara teknis skill',c=>scene('black',box(560,260,800,560,'',`a="pop ${c.t0+.05} .6 .5"`,box(0,0,340,120,'background:#C9973F;border-radius:30px 30px 0 0')+box(0,70,800,490,'background:#E7B44F;border-radius:0 34px 34px 34px;box-shadow:0 40px 90px rgba(0,0,0,.5)'))+
 kt('sebuah folder',{x:80,y:880,size:120,after:c.t0,col:'#F5F5F7'})+word(560,470,800,'ringkas-dokumen',{size:64,col:C.ink,al:'center',at:c.a('folder',1),st:'font-family:JB;letter-spacing:-.02em'}),{cam:[1,1.08],live:'ribbons'}));
redo('Di bawahnya terdapat',c=>scene('warm',head(c,'warm','Di bawahnya: instruksi lengkap')+skillFile(140,190,1000,800,c.t0,[[6,11,c.t0+.6]])+
 ['langkah kerja','format hasil','contoh'].map((t,i)=>word(1240,330+i*190,640,t,{size:92,col:C.ink,at:c.a(['langkah','format','contoh'][i],.8+i*.6)})).join(''),{live:'beams'}));
const LV=['nama + deskripsi','instruksi lengkap','file tambahan'];
const layers2=(c,bg,k,title,body)=>scene(bg,head(c,bg,title)+box(96,290,4,600,`background:${hair(bg)}`)+LV.map((t,i)=>word(140,300+i*230,660,t,{size:66,col:ink(bg),at:c.t0+.05+i*.08,st:`opacity:${i===k?1:.32}`,k:'left'})).join('')+
 box(94,290+k*230,8,100,`background:${accent(bg)};border-radius:4px`,`a="growy ${c.t0+.3} .5"`)+body,{live:liveFor(bg)});
redo('Pada awalnya Claude',c=>layers2(c,'green',0,'Awalnya cuma kenal judulnya',['ringkas-dokumen|meringkas laporan ke format tetap','balas-komplain|balas komplain pelanggan','pptx|bikin dan ubah presentasi','xlsx|bikin dan ubah spreadsheet'].map((r,i)=>{const[n,d]=r.split('|'),at=c.t0+.5+i*.3;
 return word(880,250+i*180,960,n,{size:60,col:'#fff',at,st:'font-family:JB;letter-spacing:-.03em'})+note(884,336+i*180,960,d,{col:'rgba(255,255,255,.72)',at:at+.1})}).join('')));
redo('Ketika permintaan kamu',c=>layers2(c,'black',1,'Cocok? Baru dibuka',prompt(850,240,990,190,typ('rangkum dokumen ini',c.t0+.3,16),{size:38})+word(866,480,980,'cocok: ringkas-dokumen',{size:60,col:'#FFB59A',at:c.a('cocok',1.6)})+skillFile(850,600,990,340,c.a('membuka',2.6),[[0,3,c.a('membuka',2.6)+.4]],{lines:MD.slice(6),size:28})));
redo('File tambahan juga',c=>layers2(c,'amber',2,'File lain, kalau dibutuhin',tile(1180,380,320,'file-type-word','template.docx',c.a('dibuka',.5),'#fff')));

// ===== demo =====
redo('Aku punya laporan',c=>vshot(c,'reports',over(c,'laporan beberapa|halaman',{y:640,size:150}),{},{dim:.34}));
redo('Intinya dua kalimat',c=>lines(c,'black','Format tetap',[['Inti dua kalimat','intinya'],['5 poin penting','lima'],['Tabel angka','tabel'],['Perlu dicek','hal'],['Langkah berikutnya','dan']].map(([t,q],i)=>[t,c.a(q,.5+i*.7)]),{size:100,x:300}));
redo('dan satu aturan',c=>{const j=c.a('jangan',1.8);return scene('ink',head(c,'ink','Aturan paling penting')+
 box(130,420,1500,120,'background:rgba(217,119,87,.42);border-radius:12px;transform-origin:0 50%',`a="growx ${j} .6"`)+box(130,590,1250,120,'background:rgba(217,119,87,.42);border-radius:12px;transform-origin:0 50%',`a="growx ${j+.5} .5"`)+
 kt('Jangan menambah angka yang|nggak ada di dokumen.',{x:150,y:400,w_:1700,size:112,al:'left',after:j-.1,lh:1.52,col:'#F5F5F7'}),{live:'beams',cam:[1,1.07]})});
redo('Sekarang anggap ini',c=>say(c,'amber','besoknya.',{size:330,sub:'laporan baru, chat baru',subAt:c.t0+.8}));
redo('Prompt tadi harus',c=>scene('black',prompt(360,230,1200,520,typ(LONG.slice(0,330),c.a('tempel',.8),260),{size:34,at:`a="up ${c.t0} .45 60"`})+kt('tempel lagi.',{x:80,y:850,size:130,after:c.t0,col:'#F5F5F7'}),{live:'ribbons'}));
redo('Claude memeriksa skill',c=>{const S_=[['Memeriksa daftar skill','memeriksa'],['Cocok: ringkas-dokumen','menemukan'],['Membaca SKILL.md','membuka'],['Menulis ringkasan','panduannya']];
 return scene('paper',head(c,'paper','Yang Claude kerjakan')+box(338,300,4,540,'background:rgba(20,20,19,.16);transform-origin:50% 0',`a="growy ${c.t0+.3} ${Math.max(1,c.d-1.4).toFixed(2)}"`)+
  S_.map(([t,q],i)=>{const at=c.a(q,.4+i*.8),y=262+i*180;return box(304,y+10,72,72,`border-radius:50%;background:${C.send};display:flex;align-items:center;justify-content:center`,`a="pop ${at.toFixed(2)} .45 .3"`,check(42,'#fff'))+word(450,y,1300,t,{size:82,col:C.ink,at})}).join(''),{live:'beams'})});
redo('Perbedaannya ada pada',c=>{const y=c.a('yang',1),s=c.a('sekali',2.6);return duo(c,
 {bg:'black',word:'Prompt',size:150,wy:200,line:'diulang tiap kali',ly:390,extra:()=>[0,1,2].map(i=>word(90,540+i*130,780,'tempel lagi',{size:100,col:'#fff',at:y+i*.5,st:`opacity:${1-i*.28}`})).join('')},
 {bg:'terra',word:'Skill',size:150,wy:200,line:'disiapin di awal',ly:390,extra:()=>word(90,560,780,'sekali.',{size:250,col:'#fff',at:s,k:'pop'})},{})});

// ===== token =====
redo('Ada dua jenis',c=>duo(c,{bg:'sky',word:'Input',size:260,line:'yang masuk ke Claude',lsize:54,wy:330,ly:660},{bg:'terra',word:'Output',size:260,line:'yang ditulis Claude',lsize:54,wy:330,ly:660,at:c.t0+.3}));
redo('Pertama input token',c=>scene('green',head(c,'green','Input: semua yang masuk')+[['pesan kamu','pesan'],['file','file'],['instruksi skill','instruksi']].map(([t,q],i)=>{const at=c.a(q,.6+i*.6);
  return word(140,290+i*220,700,t,{size:104,col:'#fff',at})+box(850,356+i*220,330,6,'background:rgba(255,255,255,.55);border-radius:3px;transform-origin:0 50%',`a="growx ${at+.15} .4"`)}).join('')+
 box(1180,356,6,446,'background:rgba(255,255,255,.55);transform-origin:50% 0',`a="growy ${c.a('file',1.4)} .5"`)+box(1186,576,120,6,'background:rgba(255,255,255,.55)',`a="fade ${c.a('file',1.4)+.3} .3"`)+
 box(1350,390,380,380,'',`a="pop ${c.t0+.2} .6 .5;spin ${c.t0} 1 16"`,spark(380))+word(1290,810,500,'Claude',{size:90,col:'#fff',al:'center',at:c.t0+.4}),{live:'waves'}));

// ===== getting skills =====
redo('Terus kalau kamu membutuhkan',c=>opener(c,'6','Dapetin skill','di luar yang bawaan'));
redo('Ada 3 cara',c=>cols(c,'warm','Tiga cara',[{img:'github-icon',t:'GitHub',sub:'gratis, bisa dipelajari',at:c.t0+.1},{img:'claude-icon',t:'Bikin sendiri',sub:'nggak harus bisa coding',at:c.t0+.35},{icon:IC2.target,t:'Siap pakai',sub:'tinggal pasang',at:c.t0+.6}],{size:80}));
redo('Kamu bisa mengunduh',c=>{const S_=[['unduh','mengunduh'],['ambil foldernya','mengambil'],['jadiin ZIP','mengemasnya'],['unggah ke Claude','mengunggahnya']];const T=S_.map(([,q],i)=>c.a(q,.3+i*1.8));
 return {bg:'#E0D9CC',ink:'dk',cam:[1,1],html:clip('upload',c.t0,{rate:Math.min(1,4.9/(c.d-.8)),x:240,y:20,w_:1440,h:810})+
  S_.map(([t],i)=>word(0,850,1920,`${i+1}. ${t}`,{size:110,col:C.ink,al:'center',at:T[i],x_:T[i+1]?`;dim ${(T[i+1]-.12).toFixed(2)} .12 0`:''})).join('')+note(0,1020,1920,'Cuplikan demo resmi Anthropic',{size:26,col:'#5F5D57',al:'center',at:c.t0+.3})}});
redo('Selain repositori resmi',c=>vshot(c,'shelf',over(c,'komunitas juga|berbagi skill',{y:560,size:180})+note(118,975,1200,'termasuk untuk kebutuhan akademik',{col:'#E6E4DD',at:c.a('akademik',2),size:44})));
redo('Misalnya AcademicResearchSkills',c=>scene('ink',box(200,230,760,760,'','',app('github-icon',230,40,300,`a="pop ${c.t0+.05} .6 .3"`)+word(0,400,760,'Academic<br>Research Skills',{size:96,al:'center',at:c.t0+.2})+note(0,660,760,'repo komunitas di GitHub',{al:'center',at:c.t0+.6}))+
 [['workflow penelitian','workflow'],['literature review','literature'],['review paper','paper']].map(([t,q],i)=>word(1040,340+i*180,820,t,{size:78,at:c.a(q,1+i)})).join(''),{live:'beams'}));
redo('Ada yang dibuat untuk',c=>cols(c,'terra','Beda skill, beda tujuan',[['coding','coding',IC2.code],['bisnis','bisnis',IC2.case],['akademik','penelitian',IC2.cap]].map(([t,q,icon],i)=>({icon,t,sub:['buat ngoding','buat kerjaan kantor','buat penelitian'][i],at:c.a(q,.2+i*1.6)})),{size:104}));
redo('Periksa isi',c=>lines(c,'green','Periksa dulu',[['isinya','isi'],['kompatibilitasnya','kompatibilitas'],['relevansinya','relevansinya']].map(([t,q],i)=>[t,c.a(q,.1+i*.9)]),{size:150,x:300,gap:230}));
const LOOP=['bikin','tes','perbaiki','tes lagi'];
redo('Menguji dengan beberapa',c=>{const T=LOOP.map((_,i)=>c.t0+.2+i*1.05);return Object.assign(scene('black',head(c,'black','Tes, perbaiki, tes lagi')+
 LOOP.map((t,i)=>word(90+i*450,460,390,t,{size:100,al:'center',at:T[i]})+(i<3?box(455+i*450,488,110,70,'',`a="left ${(T[i]+.5).toFixed(2)} .35 40"`,sv('<path d="M4 12h15M13 6l6 6-6 6"/>',80,'#FFB59A',1.8)):'')).join('')+
 '<svg class="back" width="1920" height="1080" style="position:absolute;left:0;top:0" fill="none" stroke="#FFB59A" stroke-width="7" stroke-linecap="round"><path pathLength="1" stroke-dasharray="1" d="M1635 640 C1600 860 760 870 735 660"/><path pathLength="1" stroke-dasharray="1" d="M718 692 L735 652 L770 680"/></svg>',{cam:[1,1.06],live:'ribbons'}),
 {tick(t,el){$$('.back path',el).forEach((p,i)=>p.style.strokeDashoffset=1-o3((t-(T[3]+.5+i*.45))/(i?.2:.6)))}})});
redo('Setiap proses pengembangan',c=>scene('amber',head(c,'amber','Tiap putaran pakai token')+word(0,250,1920,cnt(1,4,c.t0+.3,Math.max(1.6,c.d-1.4)),{size:430,al:'center',at:c.t0+.1})+word(0,760,1920,'putaran, token terus jalan',{size:84,al:'center',at:c.t0+.6,st:'color:#FFB59A'}),{live:'ribbons'}));
redo('Jadi kalau kamu menggunakan',c=>{const k=c.a('limit',3);return vshot(c,'hourglass',note(116,120,1000,'Kalau pakai akun gratis',{col:'#fff',size:54,at:c.t0+.2})+word(110,500,1500,'limit lebih<br>cepat habis',{size:190,at:k})+
 box(116,1000,1688,12,'background:rgba(255,255,255,.22);border-radius:6px')+box(116,1000,1688,12,'background:#E6794F;border-radius:6px;transform-origin:0 50%',`a="growx ${c.t0+.4} ${Math.max(1.5,c.d-1.2).toFixed(2)}"`),{},{dim:.36,rate:1.2})});
redo('Mulai dari judul',c=>lines(c,'black','Mulai dari judul',[['Judul Generator','judul'],['Gap Finder','gapfinder'],['Scopus Finder','scopus'],['Theory Master','teori']].map(([t,q],i)=>[t,c.a(q,.2+i*.8)]),{size:130,x:300,num:false,o:{live:'ribbons'}}));
redo('method master',c=>lines(c,'green','Sampai olah data',[['Method Master','method'],['Kuesioner Builder','questionnaire'],['SPSS Doctor','spss'],['SmartPLS Doctor','smartpls']].map(([t,q],i)=>[t,c.a(q,.2+i*.8)]),{size:130,x:300,num:false}));
redo('Ada juga skill untuk',c=>lines(c,'terra','Masih ada lagi',[['bantu penulisan','penulisan'],['interpretasi hasil','interpretasi'],['kebutuhan riset lain','berbagai']].map(([t,q],i)=>[t,c.a(q,.3+i)]),{size:140,x:260,num:false,gap:220}));
redo('Jadi kamu tidak harus membangun',c=>{const s=c.a('instruksi',3);return scene('black',head(c,'black','Nggak mulai dari nol')+
 [0,1,2,3,4,5].map(i=>word(130+i*285,330,280,'coba '+(i+1),{size:74,col:'#8E8C85',al:'center',at:c.t0+.4+i*.38,x_:`;dim ${s} .4 .28`})).join('')+box(150,378,1620,6,'background:#E6794F;border-radius:3px;transform-origin:0 50%',`a="growx ${s-.3} .5"`)+
 word(0,540,1920,'langsung pakai.',{size:250,al:'center',at:s,k:'pop'}),{live:'ribbons'})});
redo('Kamu bisa langsung memilih',c=>say(c,'green','pilih sesuai|pekerjaan',{size:210,sub:'lalu langsung dipakai',subAt:c.a('pekerjaan',1.8)}));

// ===== which one =====
redo('Gunakan prompt kalau',c=>lines(c,'sky','Pakai prompt kalau',[['cuma sekali',c.a('sekali',1.2)],['masih eksplorasi',c.a('eksplorasi',2.2)],['diskusi bolak-balik',c.a('diskusi',3.2)]],{size:140,num:false,x:240,gap:220}));
const SK=(c,n,k)=>lines(c,['terra','sky','black'][n-1],'Pakai skill kalau',['tugasnya berulang','formatnya konsisten','instruksinya panjang'].slice(0,n).map((t,i)=>[t,i<n-1?c.t0-1:c.a(k,.5)]),{size:130,x:240,gap:220,top:250});
redo('Sebaliknya gunakan skill',c=>SK(c,1,'pertama'));redo('Kedua format hasilnya',c=>SK(c,2,'format'));
redo('Ketiga instruksinya',c=>{const s=SK(c,3,'instruksinya');s.html+=note(550,870,900,'dan ada prosedurnya',{size:56,col:'#FFB59A',at:c.a('prosedur',2)});return s});
const vd=(c,bg,task,sub,kind,at,video)=>{const inner=word(120,video?150:190,1700,task,{size:124,col:video?'#fff':ink(bg),at:c.t0+.05,k:'up'})+(sub?note(128,video?460:500,1400,sub,{size:48,col:video?'#E6E4DD':soft(bg),at:c.t0+.5}):'')+
 word(110,650,1700,kind+'.',{size:300,col:video?'#FFB59A':accent(bg),at,k:'big',d:.5});
 return video?vshot(c,video,inner,{sfx:[[at,'result',0]]},{dim:.5}):scene(bg,inner,{sfx:[[at,'result',0]],live:liveFor(bg)})};
redo('Contohnya membuat laporan',c=>vd(c,'green','laporan mingguan<br>tiap Jumat','','Skill',c.a('skill',1.8),'calendar'));
redo('Menanyakan arti satu',c=>vd(c,'paper','nanya arti<br>satu istilah','','Prompt',c.a('prompt',1.4)));
redo('Membalas komplain pelanggan',c=>vd(c,'black','balas komplain<br>tiap hari','dengan gaya toko kamu','Skill',c.a('skill',2),'phone'));
redo('Skill mengatur bagaimana',c=>duo(c,{bg:'green',word:'Skill',size:240,line:'cara kerjanya: format, aturan, urutan',wy:300,ly:620},{bg:'warm',word:'Prompt',size:240,line:'tugasnya hari ini',wy:300,ly:620,at:c.a('prompt',1.6)}));
redo('Tes paling gampang',c=>scene('ink',head(c,'ink','Tes paling gampang')+[1,2,3].map((n,i)=>word(200+i*540,260,440,String(n),{size:460,al:'center',at:c.a('mengetik',1)+i*.55,k:'pop',st:i===2?'color:#E6794F':''})).join('')+
 note(0,820,1920,'kali ngetik instruksi yang sama',{size:64,col:'#F5F5F7',al:'center',at:c.a('sama',2)}),{live:'beams'}));
// token figures: number and label are up from the start of the shot, so it never waits half empty
for(const p of['Menurut dokumentasi Anthropic','Instruksi lengkapnya yang','Kalau semuanya ditempel']){const f=orig(p);redo(p,c=>{const sc=f(c);
 const at=(c.t0+.1).toFixed(2);sc.html=sc.html.replace(/a="up [\d.]+ \.45 (40|60)"/g,(m,y)=>`a="up ${at} .45 ${y}"`).replace(/(data-c="[\d.]+,[\d.]+,)[\d.]+/,(m,x)=>x+at).replace(/a="fade [\d.]+ \.5"/,`a="fade ${(c.t0+.4).toFixed(2)} .5"`);return Object.assign(sc,{live:liveFor(sc.bg)})})}
build();
// soft sounds only where the picture changes hands
SC.forEach(s=>{if(s.tr&&s.tr[0]!=='slab')s.sfx=[...(s.sfx||[]),[s.t0,'move',0]]});
