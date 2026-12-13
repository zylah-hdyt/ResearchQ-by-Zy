# Naskah v3 — Semua Hipotesis Diterima, Tapi BAB 4 SmartPLS Tetap Revisi

NotYourLecture · faceless VO + motion graphics (tanpa demo software) · target ±10:00 · 16:9 1080p30

**Format:** edukasi dulu, soft selling. Isi teori dan kesalahan diambil dari *Template Interpretasi Output
SmartPLS Edisi 2* (mengacu Hair et al., 2022). SEM-PLS Practical Playbook diperkenalkan sekitar menit
ke-5 sebagai jembatan, lalu disebut lagi di penutup. Tidak ada demo software. Visualnya diagram, angka
batas, dan kutipan halaman.

**Status:** DRAF v3 untuk disetujui. v1 (cara baca output) dan v2 (video demo dan jualan) diganti sesuai
arahan: edukasi dulu, tanpa demo, Playbook di menit ke-5.

## Packaging

| | Pilihan | Skor title.py |
|---|---|---|
| **Judul utama** | Semua Hipotesis Diterima, Tapi BAB 4 SmartPLS Tetap Revisi | 98 (58 karakter) |
| Judul A/B | BAB 4 SmartPLS Lo Ditulis Pakai Patokan Tahun Berapa? | 100 (53 karakter) |
| **Teks thumbnail** | KOK DICORET? | pasangan 100 (kata berbeda dari judul) |

Video "7 Kesalahan PLS-SEM" di channel ini hanya dapat 0,1× median. Karena itu judulnya tidak dibuat
"X Kesalahan…". Judul memakai pola yang terbukti jalan (nama tool + tindakan), sedangkan isinya tetap
berupa kesalahan dan teori.

**Brief thumbnail:**
- Latar dark navy.
- Kiri: kartu angka lama dicoret merah ("α > 0,60", "Q² blindfolding", "VAF").
- Kanan: kartu angka baru dengan aksen cyan ("ρA", "HTMT", "PLSpredict").
- Teks besar "KOK DICORET?" di atas tabel hipotesis yang semuanya bertanda "Diterima ✓" tapi dilingkari tinta merah pembimbing.
- Sampul buku tidak perlu, karena video ini bukan video produk.

**Deskripsi, baris pertama:** satu kalimat inti video. Baris kedua: link SEM-PLS Practical Playbook
(lynk.id/resq/ymljmkqv26zj). Link yang sama dipasang di komentar yang disematkan.

---

## Hook (0:00)

> Semua hipotesis lo diterima. Tapi BAB 4 lo tetap balik penuh coretan.
> Masalahnya bukan di hasil, tapi di patokan yang lo pakai: alpha 0,60, Q kuadrat dari blindfolding, mediasi pakai VAF.
> Acuan yang paling sering dipakai, Hair dan kawan-kawan tahun 2022, sudah memakai patokan yang berbeda.

[ON SCREEN: tabel hipotesis H1–H5 semua "Diterima ✓"; tinta merah pembimbing melingkari tabel outer model di halaman
sebelumnya. Lalu tiga kartu angka muncul seperti potongan BAB 4 lama: "α > 0,60", "Q² (blindfolding)", "VAF 43%".
Lalu sampul buku "A Primer on PLS-SEM, 3rd ed. (Hair et al., 2022)" sebagai ilustrasi sitasi; ketiga kartu
diberi stempel "PATOKAN LAMA".]

## 0:18 — Belokan

> Di video ini kita bahas cara interpretasi output SmartPLS sesuai Hair 2022,
> urut dari outer model sampai mediasi dan moderasi.
> Di tiap tahap, gue tunjukin satu kesalahan yang paling sering muncul di BAB 4, dan patokan yang benar.
> Tujuannya simpel: waktu penguji nanya "kenapa pakai angka ini?", lo bisa jawab dengan sumbernya.

[ON SCREEN: roadmap horizontal: Data · Urutan · Reliabilitas · Diskriminan · VIF · R² & f² · Prediksi ·
Hipotesis · Mediasi · Moderasi. Titik pertama menyala.]

## 0:39 — Sebelum klik apa pun: cek datanya

> Sebelum masuk ke kesalahan pertama, satu hal yang sering dilewati: memeriksa data sebelum diolah.
> Hair menulis, kalau datanya nggak layak, semua analisis setelahnya nggak ada artinya.
> Ada empat yang dicek.
> Jumlah sampel: pegangan praktis untuk skripsi minimal 100 responden, dan lebih aman 150 sampai 200 kalau modelnya banyak jalur.
> Data kosong: kalau satu responden atau satu item kosongnya lebih dari 15 persen, keluarkan.
> Jawaban asal isi, misalnya semua dijawab angka yang sama: keluarkan juga.
> Dan distribusi: PLS-SEM memang nggak butuh data normal, tapi kalau skewness atau kurtosis lewat dari plus minus 2,
> pakai confidence interval BCa saat bootstrapping.
> Semua pemeriksaan ini ditulis di BAB 3, bukan cuma dikerjakan diam-diam.

[ON SCREEN: kutipan "garbage in, garbage out" kecil. Empat kartu checklist: n ≥ 100 (150–200 untuk model kompleks) ·
kosong > 15% → keluarkan · jawaban seragam → keluarkan · skewness/kurtosis di luar ±2 → BCa. Kartu terakhir "tulis di BAB 3".]

## 1:23 — Kesalahan 1: Lompat ke hipotesis

> Kesalahan pertama, dan yang paling mendasar: langsung lompat ke tabel hipotesis.
> Di Hair 2022, evaluasinya berurutan, dan tiap tahap itu gerbang.
> Pertama indicator reliability, lewat outer loading.
> Lalu internal consistency, lalu convergent validity, lalu discriminant validity.
> Baru setelah empat gerbang ini lolos, lo masuk ke inner model dan hipotesis.
> Logikanya: nggak ada gunanya menguji hubungan antar variabel kalau alat ukurnya sendiri belum bisa dipercaya.
>
> Patokan outer loading itu 0,708. Angka ini bukan asal: 0,708 dikuadratkan hasilnya sekitar 0,50,
> artinya variabel lo menjelaskan setidaknya separuh variasi item itu.
> Di bawah 0,40, item dihapus.
> Di antara 0,40 dan 0,70, item dihapus hanya kalau penghapusannya menaikkan CR atau AVE sampai lolos.
> Dan hapusnya satu per satu, lalu jalankan ulang, karena loading item lain ikut berubah.

[ON SCREEN: empat gerbang berurutan (Indicator reliability → Internal consistency → Convergent → Discriminant)
lalu pintu "Inner model". Animasi 0,708² = 0,50. Pohon keputusan loading: ≥ 0,708 pertahankan · 0,40–0,707 evaluasi ·
< 0,40 hapus. Ikon "hapus satu per satu → run ulang".]

## 2:12 — Kesalahan 2: Reliabilitas cuma pakai Cronbach's Alpha

> Kesalahan kedua: reliabilitas cuma dilaporkan pakai Cronbach's Alpha, dengan batas 0,60.
> Hair 2022 melaporkan tiga ukuran.
> Cronbach's Alpha itu batas bawah, cenderung konservatif.
> Composite Reliability itu batas atas, cenderung longgar.
> Dan rho A ada di antara keduanya, yang Hair sebut sebagai jalan tengah.
> Patokannya 0,70 untuk penelitian konfirmatori. Angka 0,60 sampai 0,70 hanya untuk penelitian eksploratori.
>
> Dan ini yang sering bikin kaget: reliabilitas di atas 0,95 itu bukan prestasi.
> Itu tanda item-item lo terlalu mirip, kayak pertanyaan yang sama ditulis ulang dengan kata lain.

[ON SCREEN: penggaris horizontal dengan tiga penanda: α (lower bound) · ρA (tengah, disorot cyan) · CR (upper bound).
Zona warna: < 0,60 merah · 0,60–0,70 kuning "eksploratori" · 0,70–0,95 hijau · > 0,95 oranye "item redundant".
Dua kalimat kuesioner yang nyaris identik muncul berdampingan sebagai contoh redundant.]

## 2:45 — Kesalahan 3: Fornell-Larcker sebagai bukti utama

> Kesalahan ketiga: validitas diskriminan dibuktikan pakai Fornell-Larcker saja.
> Penelitian Henseler dan kawan-kawan tahun 2015 menunjukkan Fornell-Larcker dan cross-loading
> sering gagal mendeteksi masalah validitas diskriminan.
> Jadi di Hair 2022, metode utamanya HTMT.
> Batasnya 0,85 untuk dua konsep yang memang berbeda, dan 0,90 untuk dua konsep yang dekat,
> misalnya kepuasan secara afektif dan kognitif.
> Fornell-Larcker tetap boleh lo lampirkan, karena banyak penguji masih memintanya. Tapi posisinya pendukung.
> Kalau mau lebih kuat lagi, lihat confidence interval HTMT dari bootstrapping: batas atasnya harus di bawah 0,85.
> Dan kalau HTMT lo gagal, artinya dua variabel lo mungkin mengukur hal yang sama dengan dua nama.
> Cek item yang tumpang tindih, dan diskusikan dengan pembimbing sebelum menghapus atau menggabungkan variabel.

[ON SCREEN: dua lingkaran konsep "Kepuasan" dan "Loyalitas" yang saling tumpang tindih sedikit; matriks HTMT dengan
garis batas 0,85 dan 0,90. Badge "Henseler et al. (2015)". Fornell-Larcker turun ke posisi "pendukung".]

## 3:30 — Kesalahan 4: Lupa VIF di inner model

> Kesalahan keempat, dan ini yang paling sering kelewat: langsung uji hipotesis tanpa cek VIF.
> Banyak yang mengira VIF cuma untuk model formatif.
> Yang benar: VIF di level indikator memang untuk model formatif.
> Tapi VIF di level konstruk, di inner model, wajib untuk semua model, termasuk yang reflektif.
> Hair 2022 menaruhnya sebagai langkah pertama evaluasi inner model.
> Kalau dua prediktor terlalu tumpang tindih, koefisien jalurnya jadi nggak stabil, bahkan tandanya bisa terbalik.
> Idealnya di bawah 3. Di atas 5 itu masalah.

[ON SCREEN: tabel dua kolom: "Outer VIF → hanya formatif" · "Inner VIF → semua model ✓". Animasi dua panah prediktor
yang menyatu; koefisien +0,32 berubah jadi −0,18 ("sign reversal"). Skala VIF: < 3 hijau · 3–5 kuning · ≥ 5 merah.]

## 4:02 — Kesalahan 5: Salah baca R² dan f²

> Kesalahan kelima: salah membaca R kuadrat dan f kuadrat.
> Patokan R kuadrat yang dipakai Hair adalah 0,75 kuat, 0,50 moderat, 0,25 lemah.
> Patokan 0,67, 0,33, 0,19 itu dari Chin tahun 1998. Boleh dipakai, asal sitasinya sesuai.
>
> Tapi yang lebih penting: R kuadrat itu relatif terhadap bidang penelitian lo.
> R kuadrat 0,20 di penelitian perilaku konsumen belum tentu buruk.
> Kalau R kuadrat lo rendah, jangan hapus hipotesisnya. Bandingkan dengan penelitian sejenis, dan tulis sebagai keterbatasan di BAB 5.
> Sebaliknya, R kuadrat di atas 0,90 di penelitian sosial justru patut dicurigai: kemungkinan model lo overfit.
>
> Dan f kuadrat yang kecil itu bukan alasan menolak hipotesis.
> Diterima atau ditolaknya hipotesis ditentukan signifikansi koefisien jalur. f kuadrat hanya menunjukkan seberapa besar kontribusinya.

[ON SCREEN: skala R² 0,25 · 0,50 · 0,75 dengan sitasi Hair; skala kecil di bawahnya 0,19 · 0,33 · 0,67 berlabel "Chin (1998)".
Lalu dua batang: R² 0,20 "perilaku konsumen → wajar" dan R² 0,93 "penelitian sosial → cek overfit". Terakhir kartu
"f² kecil ≠ H ditolak".]

## 4:50 — Kesalahan 6: Q² dari blindfolding

> Kesalahan keenam: kemampuan prediksi masih dilaporkan pakai Q kuadrat dari blindfolding.
> Hair 2022 tidak lagi menyarankannya, karena Q kuadrat itu mencampur data yang dipakai untuk membangun model
> dengan data untuk mengujinya.
> Gantinya PLSpredict, yang menguji prediksi di data yang tidak dipakai saat membangun model.
> Di SmartPLS 4, menu blindfolding sendiri sudah tidak ada.
> Jadi kalau penguji minta Q kuadrat, lo bisa jelaskan bahwa yang dilaporkan sekarang adalah Q kuadrat predict dari PLSpredict.

[ON SCREEN: diagram data dibagi 10 bagian (k-fold): 9 bagian "latih" dan 1 bagian "uji", berputar; label "PLSpredict
(Shmueli et al., 2019)". Kartu "Blindfolding — tidak ada di SmartPLS 4" dengan sumber kecil "smartpls.com".]

## 5:18 — Jembatan: SEM-PLS Practical Playbook

> Sampai sini, mungkin lo mikir: oke, patokannya gue ngerti. Tapi nulis kalimatnya di BAB 4 gimana?
> Karena masalah terbesar biasanya bukan analisisnya, tapi menuliskannya.
> Tiap kondisi butuh kalimat yang beda: loading yang lolos, item yang dihapus, hipotesis yang ditolak, mediasi parsial.
>
> Itu yang gue susun di SEM-PLS Practical Playbook.
> Isinya tabel kondisi dan template kalimat untuk tiap kondisi tadi, dari outer model sampai moderated mediation.
> Ada daftar kesalahan yang sering bikin revisi di akhir tiap bagian, prompt AI untuk interpretasi,
> dan contoh BAB 4 lengkap sebagai referensi.
> Playbook ini buat lo yang sudah selesai olah data dan tinggal menulis BAB 4. Link-nya ada di deskripsi.
>
> Oke, kita lanjut ke tiga kesalahan terakhir, yang paling sering ditanya waktu sidang.

[ON SCREEN: kutipan pertanyaan "Patokannya ngerti… nulis kalimatnya gimana?". Sampul SEM-PLS Practical Playbook masuk
dari kanan; tiga cuplikan halaman muncul berurutan sebagai kartu statis (bukan demo): tabel kondisi → template,
kotak "Kesalahan Fatal", halaman Prompt AI. Teks "Link di deskripsi". Lalu sampul mengecil ke pojok dan roadmap
kembali ke titik 7.]

## 6:06 — Kesalahan 7: Ganti one-tailed dan two-tailed setelah lihat hasil

> Kesalahan ketujuh ada di uji hipotesis.
> Two-tailed dipakai kalau hipotesis lo cuma bilang "berpengaruh", batas T-nya 1,96.
> One-tailed dipakai kalau hipotesis lo menyebut arah, misalnya "berpengaruh positif", dan arahnya didukung teori. Batasnya 1,65.
> Yang nggak boleh: pindah ke one-tailed setelah lihat hasilnya nggak signifikan di two-tailed.
> Itu termasuk p-hacking. Jenis ujinya ditentukan dari awal, dan ditulis di BAB 3.
>
> Dua hal lagi dari Hair 2022.
> Laporkan juga confidence interval: kalau intervalnya nggak melewati nol, jalurnya signifikan.
> Kalau data lo sangat nggak normal, yang tadi skewness atau kurtosisnya lewat dari 2, pakai jenis interval BCa.
> Dan signifikan belum tentu relevan. Dengan sampel besar, koefisien 0,05 pun bisa signifikan, padahal hampir nggak ada artinya.

[ON SCREEN: dua kurva distribusi: two-tailed (dua ekor, T 1,96) dan one-tailed (satu ekor, T 1,65). Kartu merah
"ganti setelah lihat hasil = p-hacking" dengan ikon gembok "tentukan di BAB 3". Garis confidence interval: satu tidak
melewati nol (signifikan), satu melewati nol (tidak). Terakhir kartu "β 0,05 · p 0,01 → signifikan, tapi relevan?".]

## 6:50 — Kesalahan 8: Mediasi pakai Baron-Kenny atau VAF

> Kesalahan kedelapan: mediasi.
> Banyak yang masih pakai langkah Baron dan Kenny, atau cuma menghitung VAF.
> Hair 2022 memakai pendekatan Zhao dan kawan-kawan tahun 2010.
> Caranya: lihat dua hal, indirect effect dan direct effect, dua-duanya dari bootstrapping.
> Untuk indirect effect, buka tabel Specific Indirect Effects, bukan Total Indirect Effects.
> Yang total menggabungkan semua jalur, jadi kalau mediator lo lebih dari satu, angkanya campur.
> Kalau indirect signifikan dan direct nggak signifikan, itu mediasi penuh, indirect-only.
> Kalau dua-duanya signifikan dan searah, itu complementary, mediasi parsial.
> Kalau dua-duanya signifikan tapi arahnya berlawanan, itu competitive.
> Dan kalau indirect-nya nggak signifikan, berarti nggak ada mediasi.
> VAF boleh lo tambahkan kalau dosen memintanya, tapi klasifikasi utamanya dari signifikansi.

[ON SCREEN: tabel 2×2 Zhao et al. (2010): baris "Indirect sig / tidak sig", kolom "Direct sig / tidak sig", tiap sel
menyala saat disebut: Indirect-only (full) · Complementary (partial, searah) · Competitive (berlawanan) · Direct-only /
No-effect (tidak ada mediasi). Kartu kecil "VAF = pelengkap".]

## 7:35 — Kesalahan 9: Moderasi tanpa arah

> Kesalahan kesembilan: moderasi.
> Hair 2022 menyarankan two-stage approach untuk membuat variabel interaksinya, karena lebih stabil
> daripada product indicator.
> Lalu baca koefisien interaksinya. Positif dan signifikan artinya memperkuat. Negatif dan signifikan artinya memperlemah.
> Jadi jangan cuma tulis "memoderasi". Tulis arahnya.
> Kalimatnya kira-kira: "semakin tinggi moderatornya, semakin kuat pengaruh X terhadap Y."
> Dan tambahkan simple slope plot, biar penguji langsung lihat bedanya saat moderator rendah dan tinggi.

[ON SCREEN: diagram X → Y dengan W menempel di panah; label "Two-stage approach". Dua mini plot simple slope: garis makin
curam (memperkuat) vs makin landai (memperlemah), pada W −1 SD, mean, +1 SD.]

## 8:01 — Penutup

> Kalau diringkas jadi satu kalimat: cek data, cek alat ukur, cek model, baru uji hipotesis, dan semua patokannya pakai sumber yang sama.
> Jadi ini sembilan hal yang paling sering bikin BAB 4 SmartPLS direvisi:
> urutan evaluasi, reliabilitas, HTMT, VIF, R kuadrat dan f kuadrat, PLSpredict, jenis uji hipotesis, mediasi, dan moderasi.
> Kalau lo butuh template kalimat untuk tiap kondisinya, SEM-PLS Practical Playbook ada di link deskripsi.
> Dari sembilan ini, mana yang paling sering ditanya pembimbing lo? Cerita dong di kolom komentar.
> Sampai ketemu di video selanjutnya.

[ON SCREEN: checklist 9 poin tercentang satu per satu dalam satu layar (bisa di-screenshot penonton). Lalu sampul Playbook
kecil + "Link di deskripsi". End screen: video Install SmartPLS 4 dan Olah Data SEM-PLS Mediasi.]

---

## Syarat sebelum tayang

Video ini mengajarkan patokan Hair 2022. Playbook yang dijual di menit 5:30 masih memuat beberapa patokan
lama. Pembeli dari video ini akan langsung melihat perbedaannya. Perbarui dulu:

| Bagian Playbook | Sekarang | Ubah jadi (sesuai video) |
|---|---|---|
| A.3 Reliabilitas | Alpha > 0,60, CR > 0,70 | α, ρA, CR ≥ 0,70 (0,60–0,70 hanya eksploratori); > 0,95 = item redundant |
| A.4 Diskriminan | HTMT dan Fornell-Larcker setara; 0,85–0,90 "dapat diterima" | HTMT utama; 0,90 hanya untuk konsep yang mirip; Fornell-Larcker pendukung |
| B Inner model | Tidak ada VIF | Tambah Inner VIF (< 3 ideal, ≥ 5 bermasalah) sebagai langkah pertama |
| B.1 R² | 0,67/0,33/0,19 disitasi Hair 2019 | 0,75/0,50/0,25 (Hair), atau sitasi Chin (1998) untuk angka lama |
| B.3, J.0 Q² | Blindfolding, "Omission Distance 7" | PLSpredict: folds 10, repetitions 10; Q²predict |
| D Mediasi | VAF sebagai penentu | Zhao et al. (2010) sebagai penentu; VAF pelengkap |
| E Moderasi | Two-stage disebut di catatan saja | Sudah sesuai; pertahankan |
| J.0 | Max iterations 300; bootstrapping 5000 | Default SmartPLS 4: 3.000 iterasi; 10.000 subsample |
| Hlm. 31 | Lynk.id/researchq (akun tidak ada) | lynk.id/resq |
| Template Interpretasi 5.2 | "0,67/0,33/0,19 di Hair 2011" | Ganti sitasi ke Chin (1998) |

## Catatan sumber (untuk QC fakta)

| Klaim di naskah | Sumber |
|---|---|
| Urutan dan gerbang outer model; loading 0,708 (0,708² ≈ 0,50); < 0,40 hapus; 0,40–0,70 hapus jika menaikkan CR/AVE; hapus satu per satu | Template Interpretasi BAB 1 (Hair et al., 2022) |
| α lower bound, CR upper bound, ρA kompromi; ≥ 0,70; 0,60–0,70 eksploratori; > 0,95 redundant | Template Interpretasi BAB 2 |
| HTMT utama (Henseler et al., 2015); 0,85 / 0,90; Fornell-Larcker dan cross-loading pendukung | Template Interpretasi BAB 4 |
| Inner VIF wajib untuk semua model; langkah pertama inner model; < 3 / ≥ 5; risiko tanda terbalik | Template Interpretasi BAB 5.1 |
| R² 0,75/0,50/0,25; relatif terhadap konteks; > 0,90 di penelitian sosial indikasi overfit; f² kecil ≠ H ditolak | Template Interpretasi BAB 5.2–5.3; Hair et al. (2019) |
| 0,67/0,33/0,19 berasal dari Chin (1998) | Chin, W. W. (1998), dalam *Modern Methods for Business Research*. Template menyebut "Hair 2011". Cek ulang sebelum rekam. |
| Q² blindfolding tidak lagi disarankan; PLSpredict (Shmueli et al., 2019); blindfolding tidak ada di SmartPLS 4 | Template Interpretasi BAB 5.4; smartpls.com/documentation (legacy, superseded by PLSpredict and CVPAT) |
| Two-tailed 1,96 / one-tailed 1,65; ganti jenis uji setelah lihat hasil = p-hacking; CI; signifikan ≠ relevan | Template Interpretasi BAB 6 |
| Mediasi Zhao et al. (2010): indirect-only, complementary, competitive, direct-only, no-effect; VAF pendekatan lama | Template Interpretasi BAB 7 |
| Moderasi two-stage; arah dari tanda koefisien interaksi; simple slope | Template Interpretasi BAB 8 |
| Isi Playbook dan target pembeli | Playbook; lynk.id/resq/ymljmkqv26zj (dicek 13 Des 2026) |

Perkiraan durasi: 1288 kata VO. Pada 150 kata/menit ≈ 8:35; ditambah jeda animasi dan tabel (±40–60 detik) ≈ 10 menit. Pada tempo video Claude vs Duet (±186 kata/menit) ≈ 6:55.
