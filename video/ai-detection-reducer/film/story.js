// Full video, style B (split layout: a solid colour panel with type, real material beside it).
// Every time below is seconds of the voice-over (vo_final.wav).
const K={blue:'#1B3BD6',red:'#C93A18',green:'#0F6B4C',black:'#141414',cream:'#EFEDE6',white:'#FFFFFF'};
const isLight=c=>c===K.cream||c===K.white;
const inkOf=c=>isLight(c)?'#141414':'#FFFFFF';
const softOf=c=>isLight(c)?'#6B6960':'rgba(255,255,255,.72)';
const SHOTS=[];const shot=(t,fn)=>SHOTS.push([t,fn]);
const f2=n=>(+n).toFixed(2);

// a single line of type; lines sharing a group are shrunk together until the widest fits
const tx=(x,y,w_,html,size,{col,at=0,k='mask',d=.5,al='left',g='a',wt=650,ls=-.04}={})=>
 `<div class="fit" data-w="${w_}" data-g="${g}" style="position:absolute;left:${x}px;top:${y}px;width:${w_}px;font:${wt} ${size}px/1.08 SG;letter-spacing:${ls}em;text-align:${al};white-space:nowrap;color:${col}" a="${k} ${f2(at)} ${d}">${html}</div>`;
const lines=(x,y,w_,arr,size,o={})=>arr.map((l,i)=>tx(x,y+i*size*1.1,w_,l,size,Object.assign({},o,{at:o.at+i*(o.step??.12)}))).join('');
const block=(x,y,w,h,col,inner='',a='')=>`<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;overflow:hidden;background:${col}" ${a?`a="${a}"`:''}>${inner}</div>`;

// real material ----------------------------------------------------------
// still image: show region starting at (rx,ry) of width rw (source px) inside a W x H panel
const pic=(src,rx,ry,rw,W,cy,H=1080)=>({bg:K.white,draw:(t0,d)=>{const s=W/rw;return `<div style="position:absolute;inset:0;transform-origin:50% 45%" a="zoom ${f2(t0)} ${f2(d+.5)} 1.05"><img src="assets/${src}" style="position:absolute;left:${-rx*s}px;top:${cy==null?-ry*s:540-cy*s}px;transform-origin:0 0;transform:scale(${s});max-width:none"></div>`}});
// recording: clip `name` from `from` seconds, optional punch-in at (ox,oy) percent
const vid=(name,from,{zoom=1,ox=50,oy=50,rate=1,bg='#1b1b19'}={})=>({bg,draw:(t0,d,W,H=1080)=>`<div style="position:absolute;inset:0;transform:scale(${zoom});transform-origin:${ox}% ${oy}%"><div style="position:absolute;inset:0;transform-origin:${ox}% ${oy}%" a="zoom ${f2(t0+.2)} ${f2(d)} 1.05">${clip(name,t0-from/rate,{x:0,y:0,w_:W,h:H,fit:'cover',rate,pos:`${ox}% ${oy}%`})}</div></div>`});
const gp=n=>`g-${String(n+1).padStart(2,'0')}.png`;              // guide page by its printed number

// layouts ----------------------------------------------------------------
// big type on a solid colour
function big(t,col,arr,{size=210,sub='',subAt,label='',al='left',y}={}){shot(t,(t0,t1)=>{const n=arr.length,top=y??Math.round(540-n*size*1.1/2-(sub?60:0));
 return {bg:col,html:(label?tx(110,70,1500,label,56,{col:softOf(col),at:t0+.05,g:'l'}):'')+lines(100,top,1720,arr,size,{col:inkOf(col),at:t0+.04,al})+
 (sub?tx(110,top+n*size*1.1+50,1700,sub,66,{col:softOf(col),at:subAt??t0+.6,k:'up',g:'s',al}):'')}})}
// type panel + material panel
function split(t,col,arr,media,{side='right',size=150,sub='',subAt,label='',pw=760,wm}={}){shot(t,(t0,t1)=>{const d=t1-t0,MW=1920-pw,tX=side==='right'?0:MW,mX=side==='right'?pw:0,n=arr.length,top=Math.round(540-n*size*1.1/2-(sub?60:0));
 const light=media.bg===K.white;
 return {bg:col,wm:wm||(side==='right'?(light?'dk':'lt'):(isLight(col)?'dk':'lt')),html:
 (label?tx(tX+80,70,pw-150,label,52,{col:softOf(col),at:t0+.05,g:'l'}):'')+
 lines(tX+80,top,pw-140,arr,size,{col:inkOf(col),at:t0+.05})+
 (sub?tx(tX+84,top+n*size*1.1+46,pw-150,sub,58,{col:softOf(col),at:subAt??t0+.6,k:'up',g:'s'}):'')+
 block(mX,0,MW,1080,media.bg,media.draw(t0,d,MW),`${side==='right'?'left':'right'} ${f2(t0)} .45 260`)}})}
// two horizontal halves: what goes and what replaces it
function two(t,[ca,la,a],[cb,lb,b],{tb,size=130}={}){shot(t,(t0,t1)=>({bg:ca,html:
 tx(100,90,1500,la,56,{col:softOf(ca),at:t0+.05,g:'l'})+tx(100,230,1720,a,size,{col:inkOf(ca),at:t0+.08})+
 block(0,540,1920,540,cb,tx(100,80,1500,lb,56,{col:softOf(cb),at:(tb??t0+.7)+.1,g:'l'})+tx(100,220,1720,b,size,{col:inkOf(cb),at:(tb??t0+.7)+.15}),`up ${f2(tb??t0+.7)} .4 300`)}))}
// numbered / plain rows, one per spoken item
function rows(t,col,title,items,{size=104,gap=170,y=260}={}){shot(t,(t0,t1)=>({bg:col,html:tx(100,80,1500,title,64,{col:softOf(col),at:t0+.05,g:'l'})+
 items.map(([at,s],i)=>tx(100,y+i*gap,1720,s,size,{col:inkOf(col),at:Math.max(t0+.05,at-.1),k:'left',g:'r'})).join('')}))}
// vertical colour columns, each enters when spoken
function cols(t,items){shot(t,(t0,t1)=>{const w=1920/items.length;return {bg:K.black,html:items.map(([at,c,head_,sub],i)=>block(i*w,0,w+1,1080,c,
 tx(60,360,w-110,head_,150,{col:inkOf(c),at:Math.max(t0+.1,at),g:'h'})+tx(64,590,w-110,sub,54,{col:softOf(c),at:Math.max(t0+.3,at+.3),g:'s',k:'up'}),`up ${f2(Math.max(t0,at-.15))} .45 500`)).join('')}})}

// ======================= 0:00 opening =======================
shot(0,(t0)=>({bg:K.blue,wm:'dk',html:block(1000,0,920,1080,K.white,pic('p_old-01.png',90,60,570,920).draw(0,6,920),'left 0 .5 300')+
 tx(90,230,860,cnt(0,67,0,1.1,{suf:'%'}),420,{col:'#fff',at:0,k:'fade'})+tx(100,720,840,'terdeteksi AI',100,{col:'#fff',at:1.2,g:'s'})}));
split(3.0,K.blue,['67%','jadi'],pic('p_new-01.png',90,60,570,920),{pw:1000,size:250,sub:'setelah 1 kali rewrite'});
shot(4.6,(t0)=>({bg:K.green,wm:'dk',html:block(1000,0,920,1080,K.white,pic('p_new-01.png',90,60,570,920).draw(t0,3,920))+
 tx(90,230,880,cnt(67,5.6,t0,.9,{dec:1,suf:'%'}),390,{col:'#fff',at:t0,k:'fade'})+tx(100,720,840,'sesudah rewrite',100,{col:'#fff',at:t0+.4,g:'s'})}));
split(6.0,K.black,['Tes di','ZeroGPT'],vid('r67',1.5,{zoom:1.1,oy:30,bg:K.white}),{size:170,sub:'BAB 1 yang sama'});
big(8.8,K.red,['Jangan percaya','angka itu dulu'],{size:220});
rows(11.3,K.cream,'Di video ini',[[11.6,'caranya'],[12.6,'apa saja yang diubah'],[14.0,'kenapa hasilmu bisa beda']],{size:150,gap:230,y:250});
// ======================= 0:16 why text reads as AI =======================
split(16.0,K.black,['Coba','perhatikan'],pic(gp(2),60,520,460,1160,690),{size:140,sub:'contoh dari panduan'});
big(18.4,K.red,['Dalam era digital','yang semakin','berkembang'],{size:210,label:'contoh kalimat'});
big(21.3,K.blue,['memiliki peran','yang sangat penting'],{size:200,label:'contoh kalimat'});
big(23.0,K.cream,['Pernah baca.','Mungkin pernah nulis.'],{size:170});
two(25.6,[K.black,'kedengarannya','Akademik'],[K.cream,'isinya','Hampir kosong'],{tb:26.9,size:210});
big(29.0,K.green,['Peran apa?'],{size:300,al:'center'});
big(30.0,K.blue,['Buat siapa?'],{size:300,al:'center'});
big(31.0,K.red,['Buktinya mana?'],{size:270,al:'center'});
two(32.4,[K.cream,'pola seperti ini','Cuma tanda'],[K.black,'bukan','Bukti'],{tb:33.9,size:230});
big(35.0,K.green,['Manusia juga','nulis begitu'],{size:210,sub:'apalagi kalau dikejar tenggat',subAt:37.2});
big(39.3,K.cream,['Tujuannya:','jelas dan','enak dibaca'],{size:220});
// ======================= 0:42 the skill =======================
split(43.4,K.blue,['AI','Detection','Reducer'],pic(gp(2),40,50,900,1160),{size:165,label:'skill yang aku pakai',sub:'dari ResearchQ'});
big(47.6,K.black,['Panduan yang','kamu titipkan','ke Claude'],{size:200});
big(50.8,K.cream,['Satu tugas,','cara yang sama'],{size:200,sub:'setiap kali'});
big(53.2,K.red,['Yang tidak','boleh berubah'],{size:240});
rows(56.2,K.black,'Tidak boleh berubah',[[57.0,'angka'],[57.8,'sitasi'],[58.6,'nama variabel'],[59.6,'hasil statistik'],[60.6,'tingkat keyakinan klaim']],{size:120,gap:160,y:220});
two(62.6,[K.green,'kalau aslinya','dapat meningkatkan'],[K.red,'tidak boleh jadi','meningkatkan'],{tb:64.4,size:170});
split(67.0,K.cream,['Dikembangkan','dari proyek','terbuka'],pic(gp(2),40,50,900,1160),{size:110,sub:'avoid-ai-writing, Conor Bronsdon'});
// ======================= 1:12 how it works =======================
big(72.6,K.blue,['Empat','langkah'],{size:330});
split(74.8,K.blue,['1. Input'],pic(gp(2),60,285,300,1160,405),{size:150,sub:'tempel teks atau upload file'});
split(78.0,K.green,['2. Audit'],pic(gp(2),200,285,300,1160,405),{side:'left',size:150,sub:'setiap pola ditandai'});
split(81.6,K.green,['plus tingkat','keparahannya'],pic(gp(6),55,810,890,1160),{side:'left',size:120});
split(83.9,K.red,['3. Rewrite'],pic(gp(2),350,285,300,1160,405),{size:140,sub:'sesuai jenis dan gaya'});
split(87.6,K.black,['4. Cek','kedua'],pic(gp(2),500,285,300,1160,405),{side:'left',size:160,sub:'sisa pola ditangkap'});
two(92.2,[K.cream,'bukan yang','versi pertama'],[K.blue,'yang kamu pakai','versi setelah cek kedua'],{tb:92.6,size:140});
// ======================= 1:35 patterns =======================
big(95.8,K.black,['Kosakata ada','tingkatannya'],{size:230});
split(97.8,K.red,['Selalu','ditandai'],pic(gp(6),50,235,900,1160),{size:160,sub:'delve, robust, leverage'});
big(102.8,K.cream,['delve','robust','leverage'],{size:230,label:'di tulisan bahasa Inggris'});
split(105.6,K.blue,['Ditandai','kalau','bergerombol'],pic(gp(6),50,520,900,1160),{side:'left',size:130,sub:'dalam satu paragraf'});
split(109.0,K.green,['Kalau','terlalu','padat'],pic(gp(6),50,620,900,1160),{size:150,sub:'signifikan, efektif'});
big(114.6,K.black,['Susunan tulisan:','tiga tingkat'],{size:220});
split(117.3,K.red,['P0'],pic(gp(6),55,840,330,900),{pw:1020,size:420,sub:'perbaiki segera'});
rows(120.0,K.red,'P0, perbaiki segera',[[120.2,'sisa obrolan chatbot'],[121.6,'"para ahli percaya" tanpa nama'],[124.6,'bagian kosong lupa diisi']],{size:110,gap:220,y:260});
split(127.2,K.blue,['P1'],pic(gp(6),345,840,330,900),{pw:1020,size:420,sub:'sebelum dikumpulkan'});
rows(130.0,K.blue,'P1, sebelum dikumpulkan',[[130.2,'pembuka klise'],[131.2,'huruf tebal di mana-mana'],[133.2,'kata penguat yang kosong']],{size:120,gap:220,y:260});
split(135.4,K.green,['P2'],pic(gp(6),625,840,330,900),{pw:1020,size:420,sub:'kalau masih ada waktu'});
rows(137.3,K.green,'P2, kalau masih ada waktu',[[137.4,'penutup yang umum'],[138.8,'serba tiga hal'],[141.0,'paragraf seragam semua']],{size:120,gap:220,y:260});
// ======================= 2:23 Indonesian =======================
split(143.3,K.black,['Sekarang','bahasa','Indonesia'],pic(gp(9),55,290,890,1160,585),{size:150});
big(145.8,K.cream,['Paling sering','di skripsi'],{size:240});
two(148.2,[K.red,'yang dibuang','Seiring perkembangan zaman'],[K.black,'gantinya','Apa, kapan, di mana'],{tb:150.4,size:124});
two(154.4,[K.red,'yang dibuang','Tidak dapat dipungkiri bahwa'],[K.black,'gantinya','Klaim dan buktinya'],{tb:156.4,size:122});
two(159.2,[K.red,'yang dibuang','Memberikan kontribusi signifikan'],[K.black,'gantinya','Sebut kontribusinya'],{tb:161.2,size:112});
two(162.9,[K.red,'yang dibuang','Secara komprehensif'],[K.black,'gantinya','Apa saja yang dicakup'],{tb:164.6,size:130});
two(167.4,[K.red,'hati-hati','Tidak hanya, namun juga'],[K.black,'dipakai hanya kalau','Kontrasnya ada'],{tb:169.2,size:130});
// ======================= 2:51 before and after =======================
big(170.8,K.blue,['Contoh','kecil'],{size:300});
big(173.6,K.cream,['Tidak dapat dipungkiri bahwa','media sosial memiliki peran','yang sangat penting'],{size:118,label:'sebelum (contoh)'});
big(178.6,K.cream,['dan memberikan kontribusi','yang signifikan terhadap','prestasi akademik mahasiswa.'],{size:118,label:'sebelum (contoh)'});
big(182.8,K.green,['Media sosial berperan penting','bagi mahasiswa dan berkontribusi','signifikan terhadap prestasi','akademik mereka.'],{size:100,label:'sesudah (contoh)'});
big(189.8,K.black,['Lebih pendek.','Klaimnya sama kuat.'],{size:180});
rows(193.0,K.black,'Tidak bertambah',[[193.2,'tidak ada temuan baru'],[194.4,'tidak ada angka tambahan'],[196.0,'yang hilang cuma pembukanya']],{size:110,gap:220,y:260});
big(198.3,K.red,['Kekurangannya','kelihatan'],{size:230});
two(200.9,[K.blue,'belum jelas','Perannya apa?'],[K.black,'belum ada','Sumbernya siapa?'],{tb:201.8,size:180});
big(203.0,K.cream,['Isi sendiri','dari bacaanmu'],{size:230});
// ======================= 3:25 three modes =======================
cols(205.6,[[206.4,K.blue,'Rewrite','ditulis ulang'],[206.7,K.red,'Detect','ditandai saja'],[207.0,K.green,'Edit','diubah di file']]);
split(207.8,K.blue,['Rewrite'],pic(gp(4),50,210,310,900),{pw:1020,size:180,sub:'mode bawaan'});
rows(211.0,K.blue,'Rewrite',[[211.2,'temuan didaftar'],[212.2,'teks ditulis ulang'],[213.6,'perubahan diringkas']],{size:140,gap:230,y:260});
split(214.6,K.red,['Detect'],pic(gp(4),345,210,310,900),{pw:1020,size:180,sub:'hanya menandai'});
split(217.8,K.green,['Edit'],pic(gp(4),640,210,310,900),{pw:1020,size:200,sub:'langsung di file'});
two(220.8,[K.cream,'draft sudah jadi','Pakai rewrite'],[K.black,'mau tahu dulu','Pakai detect'],{tb:224.2,size:170});
split(229.0,K.black,['Cukup','ketik'],pic(gp(4),50,740,900,1160,890),{size:150,sub:'"tandai saja, jangan diubah"',subAt:229.6});
big(231.8,K.red,['Dosen minta','revisi kecil?'],{size:220});
big(234.3,K.green,['detect dulu,','lalu rewrite','paling ringan'],{size:210});
// ======================= 3:57 settings =======================
split(237.3,K.cream,['Bisa diatur'],pic(gp(5),40,230,910,1160,480),{size:120,sub:'tidak wajib, tapi membantu'});
split(241.4,K.blue,['Context'],pic(gp(7),50,230,900,1160,575),{side:'left',size:160,sub:'jenis tulisan'});
rows(244.0,K.blue,'Context: ada 12, misalnya',[[245.2,'thesis, untuk skripsi'],[247.2,'journal, untuk artikel'],[249.2,'methodology, bab metode']],{size:130,gap:230,y:260});
big(252.2,K.black,['Makin akademik,','makin ketat'],{size:220,sub:'angka, istilah, dan sitasi dijaga',subAt:254.4});
split(257.4,K.red,['Intensity'],pic(gp(5),40,740,910,1160,860),{size:140,sub:'seberapa banyak diubah'});
cols(261.2,[[261.8,K.cream,'minimal','paling sedikit'],[262.6,K.blue,'light','bawaan'],[263.3,K.green,'moderate','sedang'],[264.0,K.red,'heavy','rombak besar']]);
big(266.6,K.red,['Heavy bisa bikin','tidak terdengar','seperti kamu'],{size:200});
big(270.4,K.cream,['Author','sample'],{size:300,sub:'jarang dipakai, padahal berguna',subAt:272.2});
split(274.2,K.green,['Tempel 2-3','paragraf','tulisanmu'],pic(gp(8),50,230,900,1160,600),{side:'left',size:120});
rows(277.7,K.green,'Claude mengikuti',[[278.2,'panjang kalimat'],[279.8,'pilihan kata'],[281.0,'caramu berpindah ide']],{size:140,gap:230,y:260});
// ======================= 4:42 thesis mode =======================
split(283.2,K.black,['Mode','skripsi'],pic(gp(8),40,840,910,1160,970),{size:170,sub:'tiap bab punya aturan'});
split(287.3,K.blue,['BAB 1'],pic(gp(8),50,880,900,1160,945),{size:180,sub:'alur sampai urgensi'});
big(289.8,K.blue,['fenomena, masalah,','bukti, celah,','urgensi'],{size:190,label:'BAB 1 menjaga alur'});
split(294.0,K.red,['BAB 2'],pic(gp(8),50,940,900,1160,1045),{side:'left',size:180,sub:'tinjauan pustaka'});
big(296.4,K.red,['definisi, teori,','temuan, sintesis'],{size:190,label:'BAB 2 memisahkan'});
split(299.4,K.green,['BAB 3'],pic(gp(8),50,1010,900,1160,1150),{size:180,sub:'ketepatan'});
big(302.0,K.green,['rumus, sampel,','prosedur:','tidak diutak-atik'],{size:200,label:'BAB 3'});
split(305.2,K.cream,['BAB 4'],pic(gp(9),40,40,910,1160,90),{side:'left',size:180,sub:'angka dijaga'});
split(308.6,K.black,['BAB 5'],pic(gp(9),40,110,910,1160,190),{size:180,sub:'simpulan dari temuan'});
// ======================= 5:11 report =======================
split(312.2,K.blue,['Laporan','status'],pic(gp(10),40,610,560,1160,800),{size:160,sub:'pass atau review'});
big(316.8,K.red,['Klaim berstatus','review?'],{size:220});
big(319.5,K.cream,['Cek: "mungkin"','berubah jadi','"pasti"?'],{size:210});
// ======================= 5:23 install =======================
big(323.4,K.black,['Cara pasang','pendek'],{size:250,sub:'aku pakai akun gratis',subAt:325});
rows(326.6,K.blue,'Pasang di claude.ai',[[327.0,'1. Buka Settings'],[328.4,'2. Masuk ke Capabilities'],[330.2,'3. Nyalakan Code execution and file creation']],{size:104,gap:230,y:260});
rows(333.3,K.green,'Lalu',[[333.6,'4. Upload file ZIP skill-nya'],[335.0,'5. Pastikan tombolnya aktif']],{size:120,gap:260,y:300});
split(337.5,K.black,['Ketik /','lalu nama','skill'],vid('menu',2,{zoom:1.2,oy:42}),{size:130});
// ======================= 5:41 practice: titles =======================
big(341.4,K.red,['Sekarang','praktiknya'],{size:280,sub:'mulai dari nol',subAt:342.6});
shot(344.2,(t0)=>({bg:K.black,html:tx(100,80,1500,'Tutorial judul sampai BAB 1 sudah ada di channel ini',62,{col:'#fff',at:t0+.05,g:'l'})+
 block(100,230,1720,309,'#0f0f0f','<img src="assets/chan1.jpg" style="width:1720px;display:block">',`left ${f2(t0)} .5 300`)+
 block(100,560,1720,290,'#0f0f0f','<img src="assets/chan2.jpg" style="width:1720px;display:block">',`right ${f2(t0+.15)} .5 300`)+
 tx(100,930,1720,'linknya di deskripsi',80,{col:'#fff',at:Math.max(t0+.4,348.6),g:'s'})}));
split(350.7,K.green,['Panggil','judul','generator'],vid('menu',0,{zoom:1.2,oy:42}),{size:130,pw:560});
split(353.0,K.green,['bidang','metode'],vid('type',1,{zoom:1.15,oy:44}),{pw:560,size:150,label:'isi datanya'});
split(357.0,K.blue,['objek','lokasi'],vid('type',5,{zoom:1.15,oy:44,}),{pw:560,size:150,label:'isi datanya'});
split(360.4,K.blue,['responden'],vid('type',8,{zoom:1.15,oy:44,}),{pw:560,size:120,sub:'Gen Z pembeli Fore'});
big(363.0,K.red,['5 judul yang','tidak pasaran'],{size:240});
big(365.3,K.cream,['Makin lengkap isianmu,','makin bisa dipakai'],{size:150});
split(368.4,K.black,['Claude','cari data','dulu'],vid('search',0,{zoom:1.2,rate:1,oy:30}),{pw:560,size:140,sub:'dipercepat'});
split(371.0,K.green,['5 judul'],vid('titles',1,{zoom:1.22,}),{pw:560,size:150,sub:'plus pembeda'});
split(374.2,K.green,['tingkat','kesulitan,','tantangan'],vid('titles',9,{zoom:1.22,oy:40,}),{pw:560,size:120});
split(376.6,K.blue,['Pilih','nomor 3'],vid('titles',13,{zoom:1.22,oy:55,}),{side:'left',pw:560,size:160});
big(378.6,K.cream,['Gamifikasi dan','personalisasi','aplikasi Fore'],{size:190,label:'judul nomor 3',sub:'ke keterlibatan pelanggan dan beli ulang',subAt:380.4});
// ======================= 6:22 practice: chapter 1 =======================
big(383.6,K.red,['Lanjut ke','BAB 1'],{size:300});
split(385.6,K.black,['Panggil','problem','master'],vid('bab',0,{zoom:1.15,oy:70}),{pw:560,size:130,sub:'8 halaman Word'});
split(389.4,K.blue,['Cari data','tiap','variabel'],vid('gen',2,{zoom:1.2,oy:35,}),{side:'left',pw:560,size:130});
split(391.6,K.blue,['Grafik, lalu','dokumen'],vid('doc',1,{zoom:1.0,bg:'#1b1b19'}),{pw:560,size:120,sub:'plus 2 halaman pustaka'});
split(395.6,K.cream,['Bagian yang','sering','dilewati'],vid('list',0,{zoom:1.08,oy:40}),{pw:560,size:120});
split(398.6,K.red,['5 hal untuk','ditindak','lanjuti'],vid('list',3,{zoom:1.08,oy:40}),{pw:560,size:120});
split(401.8,K.red,['2 data','masih','kosong'],vid('list',4,{zoom:1.08,oy:24,}),{pw:560,size:150});
split(403.8,K.red,['1 data bukan','khusus','Indonesia'],vid('list',5,{zoom:1.08,oy:40,}),{pw:560,size:120});
split(405.3,K.red,['Peringkat','jurnal belum','dicek'],vid('list',5.5,{zoom:1.08,oy:54,}),{pw:560,size:120});
split(408.2,K.red,['Celah','penelitian','masih awal'],vid('list',6,{zoom:1.08,oy:67,}),{pw:560,size:120});
split(410.6,K.red,['1 sumber','tanpa tahun'],vid('list',7,{zoom:1.08,oy:78,}),{pw:560,size:130});
big(412.3,K.black,['Disalin mentah?','Lima masalah','ikut masuk'],{size:200});
// ======================= 6:56 first check =======================
split(416.0,K.blue,['Sekarang','kita cek'],vid('scan',0,{bg:K.white}),{pw:640,size:140,sub:'ZeroGPT'});
split(418.8,K.blue,['Upload file','Word tadi'],vid('scan',2.5,{zoom:1.35,oy:45,bg:K.white}),{pw:640,size:130,sub:'lalu tekan detect'});
split(422.0,K.red,['67%'],vid('r67',1,{zoom:1.15,oy:35,bg:K.white}),{pw:700,size:300,sub:'hasilnya'});
split(424.2,K.black,['Kuning:','dicurigai','AI'],vid('r67',6,{zoom:1.2,oy:70,bg:K.white}),{side:'left',pw:640,size:140});
big(427.4,K.cream,['Akun gratis:','hanya 15.000','karakter pertama'],{size:200,label:'catatan ZeroGPT'});
split(432.0,K.cream,['Angka ini','mewakili','bagian awal'],vid('r67',8,{zoom:1.05,bg:K.white}),{pw:700,size:120});
// ======================= 7:15 rewrite =======================
split(434.8,K.green,['Balik ke','Claude'],vid('cmd',0,{zoom:1.2,oy:30}),{pw:560,size:150,sub:'chat yang sama'});
split(437.6,K.green,['Panggil AI','detection','reducer'],vid('cmd',2,{zoom:1.15,oy:30}),{pw:640,size:120});
big(440.8,K.black,['Rewrite dengan','intensitas moderate.'],{size:170,label:'perintahnya'});
big(443.4,K.black,['Jangan tambah atau hapus','data, angka, sitasi, klaim.'],{size:140,label:'perintahnya'});
big(448.6,K.black,['Urutan paragraf tetap.','Versi final dalam PDF.'],{size:160,label:'perintahnya'});
split(452.3,K.blue,['17 titik'],vid('cmd',8,{zoom:1.2,oy:55,}),{pw:560,size:190,sub:'yang diubah'});
split(456.0,K.red,['Kata','penghubung','berulang'],vid('diff',0,{zoom:1.22,oy:45,}),{pw:560,size:120,sub:'dibuang'});
split(458.8,K.red,['Penekan','kosong'],vid('diff',1,{zoom:1.22,oy:52,}),{pw:560,size:140,sub:'"benar-benar" dihapus'});
two(460.8,[K.cream,'dari','bukan ini, melainkan itu'],[K.green,'jadi','kalimat langsung'],{tb:462.4,size:140});
split(465.0,K.black,['Satu bagian','janggal'],vid('diff',2,{zoom:1.22,oy:75,}),{side:'left',pw:560,size:130,sub:'dirapikan'});
big(468.2,K.cream,['Disebut 2 hal,','terbaca ada','hal ketiga'],{size:210});
big(471.6,K.green,['Sebagian besar','paragraf','tidak disentuh'],{size:200});
split(474.2,K.blue,['Angka dan','sitasi sudah','dicocokkan'],vid('cmd',12,{zoom:1.2,oy:60}),{pw:560,size:115,sub:'menurut laporan Claude'});
// ======================= 7:58 second check =======================
split(479.2,K.black,['File final','dicek lagi'],vid('scan2',0,{bg:K.white}),{pw:640,size:125,sub:'ZeroGPT'});
split(483.0,K.green,['5,6%'],vid('r56',0,{zoom:1.2,oy:35,bg:K.white}),{pw:760,size:260,sub:'hasilnya'});
split(485.8,K.green,['Kemungkinan','besar ditulis','manusia'],vid('r56',3,{zoom:1.35,oy:30,bg:K.white}),{side:'left',pw:760,size:120});
split(488.6,K.cream,['Masih ada','kalimat','kuning'],vid('r56',7,{bg:K.white}),{pw:640,size:140,sub:'itu wajar'});
two(491.4,[K.red,'sebelum','diupload sebagai Word'],[K.blue,'sesudah','diupload sebagai PDF'],{tb:495.2,size:140});
big(497.6,K.cream,['Format bisa ikut','memengaruhi skor'],{size:200,sub:'jangan anggap semua penurunan dari skill',subAt:500});
big(502.4,K.black,['Aku perlu','jujur'],{size:300});
big(504.2,K.red,['Skill ini hanya','mengurangi'],{size:240});
big(506.6,K.red,['Tidak ada','jaminan 0%'],{size:260});
big(509.0,K.black,['"Pasti 0%"?'],{size:330,al:'center',sub:'janji dari kreator atau siapa pun',subAt:511});
big(514.3,K.red,['Fix, dia','lagi jualan'],{size:280});
big(516.9,K.cream,['Tidak semua','penelitian sama'],{size:220});
rows(519.6,K.blue,'Yang berbeda',[[520.1,'topiknya'],[521.0,'datanya'],[521.6,'gaya tulisnya'],[522.6,'detektornya']],{size:130,gap:190,y:240});
split(524.2,K.green,['BAB 1-ku','belum tentu','sama dengan','punyamu'],pic('p_new-01.png',90,60,570,1160),{pw:760,size:115});
big(528.2,K.black,['Tiap AI detector','berbeda'],{size:220});
two(532.0,[K.blue,'satu teks yang sama','Rendah di ZeroGPT'],[K.red,'di detektor lain','Bisa tinggi'],{tb:535.6,size:160});
split(537.6,K.cream,['Aku cuma','tes di','ZeroGPT'],vid('r56',9,{bg:K.white}),{pw:700,size:140});
big(540.2,K.blue,['Kampusmu pakai','detektor lain?'],{size:210,sub:'hasil di sana yang perlu kamu perhatikan',subAt:542});
big(545.0,K.black,['Satu situs bukan','hasil akhir'],{size:210});
big(548.0,K.green,['Alat bantu.','Cek sendiri','hasilnya.'],{size:240});
// ======================= 9:13 still high =======================
big(553.2,K.red,['Skor masih','tinggi?'],{size:290});
split(555.4,K.cream,['Salin yang','kuning saja'],vid('r67',7,{zoom:1.35,oy:70,bg:K.white}),{pw:700,size:130});
big(557.6,K.black,['"Perbaiki kalimat ini tanpa','mengubah makna, angka,','atau sitasi."'],{size:130,label:'lalu minta Claude'});
big(562.0,K.blue,['1 atau 2 putaran'],{size:220,al:'center',sub:'setelah itu tulis ulang sendiri',subAt:564});
// ======================= 9:26 checklist =======================
rows(567.4,K.cream,'Sebelum dipakai, kerjakan ini',[[569.1,'1. isi data yang masih kosong'],[572.0,'2. buka dan cocokkan tiap sumber'],],{size:104,gap:220,y:250});
big(576.2,K.blue,['3. Bandingkan angka','lama dan baru'],{size:170});
rows(579.6,K.cream,'Sebelum dipakai, kerjakan ini',[[579.8,'4. baca keras-keras'],[581.8,'ganti yang bukan caramu bicara']],{size:104,gap:220,y:250});
big(584.6,K.green,['5. Ikuti aturan','AI di kampusmu'],{size:190,sub:'termasuk kalau harus dicantumkan',subAt:586.4});
big(590.0,K.black,['Detektor','bisa salah'],{size:270,sub:'ZeroGPT: hasilnya tidak untuk menghukum mahasiswa',subAt:592});
// ======================= 9:57 offer =======================
split(597.0,K.blue,['Mau skill','yang sama?'],pic('g-01.png',0,0,992,900),{pw:1020,size:170});
split(600.3,K.blue,['AI','Detection','Reducer'],pic(gp(2),40,50,900,1160),{size:165,sub:'beli lewat link di deskripsi',subAt:603.6});
rows(605.3,K.green,'Panduan siap pakai untuk Claude',[[607.6,'tiga mode'],[609.2,'pola bahasa Indonesia']],{size:120,gap:220,y:300});
rows(611.0,K.black,'Panduan siap pakai untuk Claude',[[611.2,'aturan khusus tiap bab'],[613.2,'penjagaan angka dan sitasi']],{size:120,gap:220,y:300});
big(615.4,K.cream,['Upload sekali,','panggil kapan saja'],{size:200});
big(620.6,K.red,['Iya, aku','juga jualan'],{size:290});
big(623.2,K.black,['Tapi tidak janji','nol persen'],{size:220,sub:'alat bantu supaya revisimu terarah',subAt:625.4});
// ======================= 10:28 close =======================
rows(628.0,K.blue,'Urutannya',[[628.6,'judul yang jelas'],[629.8,'susun BAB 1, lalu cek'],[632.6,'rewrite dengan batasan tegas'],[634.4,'cek ulang, periksa sendiri']],{size:112,gap:190,y:240});
big(636.2,K.green,['Link skill ada','di deskripsi'],{size:220});
shot(638.6,(t0)=>({bg:K.black,wm:'off',sfx:[[t0+1,'click',-3]],html:
 `<img src="avatar.png" style="position:absolute;left:810px;top:100px;width:300px;height:300px;border-radius:50%" a="pop ${f2(t0+.1)} .6 .5">`+
 tx(60,460,1800,'NotYourLecture',150,{col:'#fff',at:t0+.2,al:'center'})+
 box(730,690,460,140,'background:#E62117;border-radius:70px;color:#fff;font:700 56px/140px IN;text-align:center',`a="pop ${f2(t0+.5)} .5 .5;punch ${f2(t0+1.1)} .4"`,'Subscribe')+
 tx(60,900,1800,'kalimat AI apa yang paling sering kamu temukan?',56,{col:'rgba(255,255,255,.75)',at:t0+2.4,al:'center',g:'s',k:'up'})+
 cur([[t0+.3,1500,960],[t0+1.1,960,770],[t0+2.4,1420,940]],[t0+1.1],80)}));

// build -------------------------------------------------------------------
const TRS=['left',null,'up','wipe',null,'right','push',null,'cover','left',null,'up'];
const snap=t=>{let best=t,d=.45;for(const x of WD){const q=Math.abs(x[1]-t);if(q<d){d=q;best=x[1]}}return t?Math.max(0,best-.08):0};
const T=SHOTS.map(s=>snap(s[0]));
SHOTS.forEach(([,fn],i)=>{const t0=T[i],t1=i+1<T.length?T[i+1]:WD[WD.length-1][2]+2.2;const o=fn(t0,t1);
 if(TRS[i%TRS.length]&&i)o.tr=[TRS[i%TRS.length],.36];o.cam=o.cam||(i%2?[1,1.028]:[1.028,1]);o.ink=isLight(o.bg)?'dk':'lt';
 o.tick=(t,el)=>{if(el._fit)return;el._fit=1;const G={};$$('.fit',el).forEach(e=>(G[e.dataset.g]=G[e.dataset.g]||[]).push(e));
  for(const k in G){let r=1;for(const e of G[k])r=Math.min(r,+e.dataset.w/Math.max(1,e.scrollWidth));
   if(r<1)for(const e of G[k])e.style.fontSize=Math.floor(parseFloat(e.style.fontSize)*r*.98)+'px'}};
 S(t0,t1,o)});
