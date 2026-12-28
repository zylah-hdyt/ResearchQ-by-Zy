# python3 -I typography.py STILLS OUT.html : storyboard of the text in every shot, 4:02 to the end
import sys
S,O=sys.argv[1:];U='Naik per baris mengikuti VO; hilang bersama cut';F='Bagian dari tampilan'
R=[('246.00','4:02','Nama tugas di kartu','Tersebar di kartu','Kiri, di dalam kartu','Kecil','Kartu merapikan diri, “Done” muncul satu per satu',F),
('252.00','4:07','Prompt dan daftar langkah','Di layar Claude','Sesuai tampilan aplikasi','Kecil','Status berubah mengikuti VO',F),
('259.30','4:14','What needs a person?','Kiri atas','Kiri','Besar, 112 px',U,'Pot dan tangan di tengah-kanan, alas gelap di kiri atas kosong'),
('265.30','4:19','Needs a person / Can be handed over','Dua kolom','Tengah di tiap kolom','Sedang, 88 dan 56 px',U,'Perbandingan dua sisi'),
('270.80','4:25','Spend your time better','Atas tengah','Tengah','Sedang, 84 px',U,'Judul di atas jadwal, blok jadwal yang bergerak'),
('276.50','4:31','From passive user to critical thinker','Kiri atas ke kanan bawah','Kiri, lalu kanan','Besar, 190 px',U,'Perpindahan dibaca melintasi layar'),
('284.00','4:37','Prompt dan jawaban','Di layar Claude','Sesuai tampilan aplikasi','Kecil','Diketik, lalu dua asumsi disorot',F),
('287.50','4:44','The case for / The case against','Menempel garis tengah','Kanan dan kiri, bercermin','Sedang, 92 dan 56 px',U,'Dua pihak saling berhadapan'),
('292.00','4:48','Kutipan dan tabel sumber','Dua jendela','Kiri, di dalam jendela','Sedang','Jendela sumber masuk, angka salah dicoret','Contoh cek sumber'),
('298.00','4:52','Can you judge the answer?','Atas','Tengah','Sedang, 92 px','Muncul 3,8 detik setelah gambar; hilang bersama cut','Tangan memenuhi bagian bawah'),
('304.80','4:59','Label dua batang','Di atas tiap batang','Kiri','Sedang, 56 px','Batang mengisi dengan kecepatan berbeda','Tanpa judul, gambarnya sudah jelas'),
('309.50','5:05','Handing over our thinking','Dasbor, di samping HP','Kiri','Sedang, 92 px',U,'Ditaruh sejajar HP yang memandu jalan'),
('313.50','5:10','Judul makalah','Di halaman makalah','Tengah','Sedang','Halaman naik, nama kampus disorot',F),
('316.50','5:14','319 knowledge workers surveyed','Kanan','Kiri','Sangat besar, 300 px',U,'Orang di kiri, terowongan gelap di kanan'),
('321.50','5:17','936 real examples of AI at work','Kiri','Kiri','Sangat besar, 300 px','Angka naik bersama jumlah kotak','Kebalikan dari shot sebelumnya'),
('325.80','5:22','Presented at CHI 2025','Penuh satu layar','Tengah','Sangat besar, 400 px',U,'Penanda sumber'),
('331.80','5:26','More confidence in AI, Less critical thinking','Label sumbu dan garis','Kanan dan kiri','Sedang, 60 dan 92 px','Garis turun dulu, lalu labelnya','Teks jadi bagian dari grafik'),
('338.00','5:32','More confidence in yourself, More critical thinking','Label sumbu dan garis','Kanan dan kiri','Sedang, 60 dan 92 px','Garis naik dulu, lalu labelnya','Pasangan grafik sebelumnya'),
('343.50','5:38','Critical thinking changes with AI','Tengah','Tengah','Besar, 200 px',U,'Kalimat penting, tanpa gambar lain'),
('351.80','5:44','Verify, Integrate, Oversee','Kiri atas, tengah, kanan bawah','Kiri, tengah, kanan','Besar, 180 px','Turun satu langkah tiap kata, yang lama meredup','Tiga tahap dibaca sebagai langkah'),
('357.00','5:52','Critical thinking is still necessary','Kanan bawah','Kanan','Kecil, 42 dan 96 px','Muncul 2,3 detik setelah gambar; hilang bersama cut','Pria duduk di kiri'),
('360.20','5:58','We apply it differently','Hampir penuh satu layar','Kiri','Sangat besar, 300 px',U,'Kontras dengan teks kecil sebelumnya'),
('365.00','6:01',None,'','','','Kamera maju pelan ke kemudi','Tangan yang tetap menyetir sudah bercerita'),
('370.50','6:07','What is the real advantage of AI?','Kanan, sedikit di atas tengah','Kanan','Besar, 150 px',U,'Jeda setelah shot tanpa teks'),
('374.20','6:11','More work / less time?','Kiri dan kanan jam','Tengah di tiap sisi','Besar, 150 px','Kamera mundur dulu, lalu kata muncul','Jam jadi pusat kalimat'),
('380.00','6:15','Nama bidang ilmu','Di ujung tiap cabang','Tengah, di dalam label','Kecil, 42 px','Cabang tumbuh keluar dari “You”','Judul lama dihapus'),
('384.40','6:23','The case for / The case against','Menempel garis tengah','Kanan dan kiri, bercermin','Sedang, 92 dan 56 px','Sudah tampil sejak awal','Mengingatkan contoh di 4:44'),
('386.60','6:25','Different perspectives','Kiri atas','Kiri','Kecil, 62 px',U,'Rak dan lantai perpustakaan tetap terbuka'),
('390.00','6:27',None,'','','','Kamera mundur dari si pendaki','Satu orang di lereng besar sudah jelas'),
('396.40','6:31','Willing to think','Sisi kiri, bertumpuk','Kiri','Sedang, 96 px','Satu kata per baris','Mengisi celah rumput di samping badan'),
('400.20','6:37','AI doesn’t automatically make you smarter','Penuh satu layar','Tengah','Sangat besar, 530 px','Kalimat kecil dulu, lalu “smarter”','Penekanan terbesar di bagian ini'),
('407.20','6:41','Technology creates possibilities, lalu label dua jalur','Tengah atas, lalu di sepanjang jalur','Tengah, lalu kiri','Besar 110 px, lalu kecil 48 px','Judul keluar saat jalur mulai tergambar','Diagram mengambil alih dari teks'),
('413.40','6:48','Stop seeing AI as quick answers','Kiri atas dan kanan bawah','Kiri, lalu kanan','Sangat besar, 250 px','“Quick answers” dicoret mengikuti VO','Kalimatnya melintasi layar'),
('417.20','6:54','Expand','Di belakang roket','Tengah','Sangat besar, 440 px','Roket lewat di depan huruf','Teks menyatu dengan adegan'),
('421.00','6:58','Use AI to learn','Kanan','Kanan','Besar, 120 px',U,'Tangan dan buku di kiri dan tengah'),
('426.00','7:01','Use it to challenge your ideas','Tengah','Tengah','Besar, 190 px',U,'Kalimat penting, tanpa footage'),
('431.50','7:06','Daftar langkah dan tombol','Di layar Claude','Sesuai tampilan aplikasi','Kecil','Kursor menekan “Review before sending”',F),
('437.00','7:12','Don’t stop thinking','Langit kiri atas','Kiri','Besar, 170 px',U,'Siluet di kanan'),
('442.20','7:18','Almost everyone has access to the same technology','Tengah','Tengah','Kecil 42 px dan besar 128 px','Masuk per baris, keluar sebelum kamera maju','HP yang sama mengelilingi teks'),
('445.20','7:23','The difference is the user','Di samping HP yang menyala','Kanan','Besar, 112 px','Muncul saat satu HP menyala','Teks menunjuk ke HP itu'),
('447.70','7:26','It’s who knows how to use it.','Hampir penuh satu layar','Kiri','Sangat besar, 250 px',U,'Kesimpulan video'),
('451.50','7:28','Not your lecture, lalu Ideas, Technology, The way we think','Tengah, di bawah avatar','Tengah','Besar, 170 px','Kata berganti di tempat yang sama','Penutup channel'),
('459.00','7:36','See things differently','Kiri','Kiri','Besar, 150 px',U,'Bumi di kanan')]
L=['Teks','Posisi','Perataan','Skala','Muncul dan hilang','Alasan']
h="""<!doctype html><html lang=id><meta charset=utf-8><title>Storyboard teks</title><style>@font-face{font-family:I;src:url(file:///home/user/ResearchQ-by-Zy/video/thumb-sem/inter600.woff2)}@page{size:A4;margin:12mm}*{margin:0;box-sizing:border-box}body{font:400 8.6pt/1.35 Arial,sans-serif;color:#14181F}h1{font:600 22pt I;letter-spacing:-.035em;margin-bottom:3mm}p{margin-bottom:6mm;max-width:150mm}.r{display:flex;gap:6mm;margin-bottom:5mm;break-inside:avoid}.r img{width:84mm;height:47.25mm}.r>div{flex:1}h2{font:600 12pt I;letter-spacing:-.02em;margin-bottom:1.2mm}dl{display:grid;grid-template-columns:24mm 1fr;gap:.6mm 2mm}dt{color:#555c67}</style><h1>Storyboard teks, 4:02 sampai akhir</h1><p>Posisi teks ditentukan per shot dari letak subjek dan ruang kosongnya. Dua shot sengaja tanpa teks.</p>"""
for f,t,*v in R:
    d=dict(zip(L,v));n=d['Teks'] is None
    if n:d={'Teks':'Tanpa teks','Gerak kamera':d['Muncul dan hilang'],'Alasan':d['Alasan']}
    h+=f'<div class=r><img src="file://{S}/{f}.jpg"><div><h2>{t}</h2><dl>'+''.join(f'<dt>{a}</dt><dd>{b}</dd>' for a,b in d.items())+'</dl></div></div>'
open(O,'w').write(h);print(len(R))
