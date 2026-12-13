# Naskah — Cara Baca Output SmartPLS 4 untuk BAB 4 (2026)

NotYourLecture · faceless VO + motion graphics + UI SmartPLS 4 · target 10:00 · 16:9 1080p30
Sumber isi: SEM-PLS Toolkit ResearchQ.id (SmartPLS Playbook, Template Interpretasi Edisi 2, Workflow,
Prompt AI, Outline BAB 4), dikoreksi ke dokumentasi resmi smartpls.com (dicek 13 Des 2026).
Contoh berjalan: model Playbook Bagian H — Kualitas Layanan (KL), Kualitas Produk (KP) → Kepuasan
Pelanggan (KEP) → Minat Beli Ulang (MBU), n = 116, mediasi.

Status: DRAF untuk disetujui. Storyboard dan produksi menunggu persetujuan naskah ini.

---

## Hook terpilih (0:00–0:15)

> Kemungkinan besar, yang pertama lo cari di output SmartPLS itu P-value.
> Nah, kebiasaan itu yang bikin BAB 4 balik dengan coretan,
> bahkan sebelum ada yang baca hipotesis lo.

[ON SCREEN: layar output SmartPLS 4 penuh tabel; kursor langsung lari ke kolom P Values; tabel lain
(Outer Loadings, HTMT, R-square) memudar abu-abu. Teks kecil: "urutan baca ≠ urutan tabel".]

## 0:11 — Belokan

> Di video ini kita baca output SmartPLS 4 dengan urutan yang benar: lima langkah,
> pakai satu contoh model yang sama dari awal sampai akhir.
> Tiap langkah ada angka batasnya, dan ada kalimat yang bisa lo tulis di BAB 4.
> Plus, ada tiga hal yang masih sering ditulis di BAB 4 padahal sudah usang di SmartPLS 4.

[ON SCREEN: roadmap 5 langkah muncul satu per satu — 0 Model · 1 Outer · 2 Inner · 3 Hipotesis ·
4 Mediasi/Moderasi. Ikon kecil "3 hal usang" di pojok, dikunci gembok sampai menit 8.]

## 0:34 — Contoh model kita

> Contohnya begini. Ada 116 responden.
> Kualitas Layanan dan Kualitas Produk memengaruhi Kepuasan Pelanggan,
> lalu Kepuasan memengaruhi Minat Beli Ulang.
> Jadi ini model mediasi: Kepuasan jadi jalur perantara.

[ON SCREEN: diagram jalur animasi — KL dan KP di kiri, KEP di tengah, MBU di kanan; panah muncul
berurutan; label "n = 116". Panah KL→MBU dan KP→MBU putus-putus (direct effect).]

## 0:44 — Langkah 0: tentukan model dan kenali tiga menu

> Sebelum buka tabel apa pun, tentukan dulu model lo yang mana.
> Cuma X ke Y? Ada mediator? Ada moderator? Atau dua-duanya?
> Jawabannya menentukan tabel mana yang nanti lo baca di langkah terakhir.
>
> Lalu kenali tiga menu di SmartPLS 4.
> PLS Algorithm buat angka alat ukur dan model.
> Bootstrapping buat uji signifikansi.
> PLSpredict buat kemampuan prediksi.
> Urutannya juga begitu. Kalau lo hapus satu indikator, ulang dari PLS Algorithm.

[ON SCREEN: kartu 4 jenis model (X→Y · X→M→Y · X×Z→Y · Med+Mod), yang mediasi menyala. Lalu UI
SmartPLS 4: menu Calculate dibuka, tiga item disorot berurutan: PLS Algorithm, Bootstrapping, PLSpredict.]

> Satu lagi sebelum klik apa pun: cek datanya.
> Ada responden yang jawabannya sama semua, misalnya empat semua dari awal sampai akhir?
> Gampangnya, di Excel bikin kolom standar deviasi per responden. Kalau nilainya nol, itu jawaban asal isi. Keluarkan.
> Lalu cek data kosong. Kalau satu responden atau satu item kosongnya lebih dari 15 persen, keluarkan juga.
> Dan cek jumlah sampelnya. Pegangan praktis untuk skripsi: minimal 100 responden.
> Kalau model lo banyak jalurnya, lebih aman 150 sampai 200.

[ON SCREEN: spreadsheet responden; kolom "SD per responden" ditambahkan; satu baris SD = 0 menyala merah
lalu dicoret. Dua badge: "kosong > 15% → keluarkan" · "n ≥ 100 (model kompleks 150–200)".]

## 1:42 — Langkah 1: Outer model (alat ukur)

> Langkah pertama: cek alat ukurnya dulu.
> Kalau kuesioner lo nggak valid dan reliabel, hasil hipotesis apa pun nggak bisa dipercaya.
> Gampangnya begini: timbangan rusak, angka beratnya nggak ada artinya.

[ON SCREEN: metafora timbangan dengan jarum goyang → berubah jadi ikon kuesioner.]

> Pertama, outer loading. Ini seberapa kuat tiap item mewakili variabelnya.
> Patokannya 0,708, sering dibulatkan jadi 0,70.
> Di contoh kita, semua loading ada di rentang 0,718 sampai 0,909. Aman.
> Kalau ada yang di bawah 0,40, hapus.
> Yang di antara 0,40 dan 0,70 baru dihapus kalau penghapusannya menaikkan AVE atau CR.

[ON SCREEN: tabel Outer Loadings, baris disorot hijau; skala batang horizontal 0 — 0,40 — 0,708 — 1,
tiap zona berwarna (merah: hapus, kuning: pertimbangkan, hijau: valid).]

> Kedua, reliabilitas.
> Cronbach's Alpha dan Composite Reliability idealnya di atas 0,70.
> Tapi hati-hati kalau di atas 0,95: itu tanda item-itemnya terlalu mirip, kayak pertanyaan yang diulang.
> Di contoh kita, CR Kualitas Layanan 0,971. Ini angka yang layak lo siapin jawabannya kalau ditanya penguji.

[ON SCREEN: tabel Construct Reliability and Validity; kolom Alpha dan CR; angka 0,971 diberi
lingkaran kuning dan catatan kecil "> 0,95 → siap-siap ditanya".]

> Ketiga, AVE, harus di atas 0,50.
> Artinya variabel lo menjelaskan lebih dari separuh variasi item-itemnya.
> Di contoh kita, AVE terendah 0,668. Lolos.

[ON SCREEN: kolom AVE; garis batas 0,50; empat batang semua melewati garis.]

> Keempat, validitas diskriminan: apakah dua variabel benar-benar beda.
> Metode utamanya sekarang HTMT, batasnya di bawah 0,85.
> Boleh sampai 0,90, tapi hanya kalau dua konsepnya memang mirip.
> Fornell-Larcker boleh lo lampirkan kalau dosen minta, tapi bukan alat utama lagi.
> Di contoh kita, HTMT tertinggi 0,735, antara Kepuasan dan Kualitas Produk. Lolos.

[ON SCREEN: matriks HTMT segitiga; sel 0,735 menyala; label "batas 0,85 (0,90 jika konsep mirip)".]

> Terus, kalau gagal gimana?
> Misalnya ada item dengan loading 0,38. Hapus item itu, jalankan ulang PLS Algorithm,
> lalu cek lagi dari loading. Jangan langsung lompat ke hasil hipotesis lama, karena semua angkanya ikut berubah.
> Kalau yang gagal HTMT, artinya dua variabel lo mungkin mengukur hal yang sama.
> Cek item-item yang mirip di dua variabel itu, dan diskusikan dengan pembimbing sebelum menghapus.
> Dan catat semua item yang lo hapus. Itu juga ditulis di BAB 4, lengkap dengan alasannya.

[ON SCREEN: animasi loop — item KP4 0,38 merah → dihapus → tombol "PLS Algorithm" diklik lagi → tabel
loading ter-refresh. Lalu kartu kecil "catat: item dihapus + alasan".]

> Kalimat BAB 4-nya kira-kira begini.

[ON SCREEN: kartu kalimat, kata kunci angka disorot: "Seluruh indikator memiliki outer loading di atas
0,70 (0,718–0,909) dan AVE seluruh konstruk di atas 0,50, sehingga validitas konvergen terpenuhi
(Hair et al., 2022)."]

> Empat gerbang ini lolos? Baru boleh lanjut.

## 3:34 — Langkah 2: Inner model (kualitas model)

> Langkah kedua: cek model strukturalnya.
>
> Mulai dari VIF di level konstruk, yang sering kelewat.
> Ini cek apakah dua prediktor saling tumpang tindih.
> Idealnya di bawah 3, dan di atas 5 itu masalah.

[ON SCREEN: tabel Collinearity statistics (VIF) – inner model; garis batas 3 dan 5. Badge "sering kelewat".]

> Lalu R kuadrat: seberapa besar variasi Y yang dijelaskan model.
> Di contoh kita, R kuadrat Kepuasan 0,574 dan Minat Beli Ulang 0,579.
> Artinya model menjelaskan sekitar 57 sampai 58 persen variasinya. Itu kategori moderat.

[ON SCREEN: dua batang R² 0,574 dan 0,579; skala 0,25 lemah · 0,50 moderat · 0,75 kuat.]

> Kalimatnya bisa begini: "Kualitas Layanan dan Kualitas Produk menjelaskan 57,4 persen variasi Kepuasan Pelanggan,
> sisanya dijelaskan variabel lain di luar model."
> Dan hati-hati juga kalau R kuadrat lo terlalu tinggi, misalnya di atas 0,90.
> Itu bukan prestasi. Biasanya tanda ada item yang terlalu mirip antar variabel, atau modelnya overfit.

[ON SCREEN: kartu kalimat R²; lalu batang R² 0,93 berkedip kuning dengan label "terlalu tinggi → cek dulu".]

> Lalu f kuadrat: prediktor mana yang paling besar kontribusinya.
> Patokannya 0,02 kecil, 0,15 sedang, 0,35 besar.
> Di contoh kita, Kualitas Produk ke Kepuasan dapat 0,607. Itu efek besar, prediktor paling dominan.

[ON SCREEN: tabel f-square; baris KP → KEP 0,607 menyala; tiga baris lain redup dengan label kategori.]

> Terakhir, kemampuan prediksi lewat PLSpredict.
> Yang lo baca: nilai Q kuadrat predict. Asal di atas nol, model lo memprediksi lebih baik
> daripada sekadar pakai rata-rata.
> SRMR boleh lo laporkan sebagai pelengkap, di bawah 0,08, tapi jangan jadikan alasan utama model lo bagus.

[ON SCREEN: UI SmartPLS 4 PLSpredict — setting Number of folds 10, Number of repetitions 10 (default);
hasil kolom Q²predict dengan nilai contoh disamarkan "> 0 ✓". SRMR kecil di sudut sebagai "opsional".]

## 4:50 — Langkah 3: Uji hipotesis

> Nah, baru sekarang P-value.
> Jalankan bootstrapping. Default SmartPLS 4 itu 10.000 subsample, dan SmartPLS menyarankan
> 10.000 untuk hasil final.
> Dan tulis jumlahnya di BAB 4, karena ini yang sering ditanya.

[ON SCREEN: dialog Bootstrapping SmartPLS 4 — Subsamples 10000; Test type disorot.]

> Lalu satu keputusan yang harus lo ambil sebelum lihat hasil: one-tailed atau two-tailed.
> Kalau hipotesis lo bilang arahnya, misalnya "berpengaruh positif", boleh one-tailed,
> batas T-nya 1,65.
> Kalau cuma "berpengaruh signifikan", pakai two-tailed, batasnya 1,96.
> Jangan ganti pilihan setelah lihat hasilnya.

[ON SCREEN: split screen — kiri "berpengaruh positif…" → one-tailed, T > 1,65; kanan "berpengaruh
signifikan…" → two-tailed, T > 1,96. Ikon gembok: "putuskan sebelum run".]

> Cara bacanya, tiga kolom.
> Original sample itu koefisien: lihat tandanya, positif atau negatif.
> T statistics dan P values: signifikan kalau P di bawah 0,05.
> Dan kalau ada confidence interval, intervalnya nggak boleh melewati nol.
>
> Contoh: Kualitas Layanan ke Minat Beli Ulang. Koefisien 0,361, T 3,946, P 0,000.
> Positif dan signifikan. H1 diterima.
> Contoh ini pakai one-tailed, karena hipotesisnya berarah.

[ON SCREEN: tabel Path Coefficients bootstrapping; kolom Original sample, T statistics, P values disorot
berurutan; baris H1 menyala; lalu kartu kalimat: "Kualitas Layanan berpengaruh positif dan signifikan
terhadap Minat Beli Ulang (β = 0,361; T = 3,946; p < 0,001). H1 diterima."]

> Nah, gimana kalau hasilnya nggak signifikan?
> Misalnya T 1,20 dan P 0,12. Tulis apa adanya: "tidak berpengaruh signifikan, H ditolak."
> Hipotesis ditolak itu bukan berarti penelitian lo gagal.
> Yang dicari penguji itu penjelasan lo di pembahasan: kenapa hasilnya begitu di konteks responden lo,
> dan apakah sejalan atau berbeda dengan penelitian sebelumnya.
> Yang bermasalah justru kalau angkanya diakal-akali supaya semua hipotesis diterima.

[ON SCREEN: baris contoh T 1,20 · P 0,12 berwarna abu; kartu kalimat "tidak berpengaruh signifikan … H ditolak";
lalu dua bubble "kenapa di konteks ini?" · "sejalan / beda dengan riset sebelumnya?".]

> Satu catatan lagi: signifikan belum tentu besar.
> Makanya f kuadrat tadi tetap lo bahas di pembahasan.

## 6:12 — Langkah 4: Mediasi dan moderasi

> Langkah terakhir, sesuai model lo.
> Kalau ada mediasi, buka Specific Indirect Effects, bukan Total Indirect Effects.
> Yang total itu menggabungkan semua jalur, jadi kalau mediator lo lebih dari satu, angkanya campur.

[ON SCREEN: panel hasil bootstrapping, tab Specific indirect effects disorot hijau; Total indirect effects dicoret.]

> Di contoh kita, jalur Kualitas Produk lewat Kepuasan ke Minat Beli Ulang:
> indirect effect 0,176, signifikan, P 0,000.
> Efek langsungnya juga tetap signifikan, 0,230.
> Dua-duanya signifikan dan searah, jadi ini mediasi parsial.
> Banyak dosen masih minta VAF. Hitungannya indirect dibagi total: 0,176 dibagi 0,406, jadi 43,3 persen. Juga parsial.

[ON SCREEN: diagram KP→KEP→MBU dengan angka 0,176 di jalur tidak langsung dan 0,230 di jalur
langsung; rumus VAF terbentuk: 0,176 ÷ (0,176 + 0,230) = 43,3% → "Partial".]

> Kalau model lo pakai moderasi, yang dibaca baris interaksinya, X kali Z ke Y.
> Koefisien positif artinya memperkuat, negatif artinya memperlemah.
> Dan tulis arahnya. "Memoderasi" doang belum cukup.
> Untuk membuat variabel interaksinya, pakai pendekatan two-stage, yang memang disarankan Hair dan kawan-kawan.
> Lalu tambahkan simple slope plot di BAB 4, biar pembaca langsung lihat bedanya saat Z rendah dan Z tinggi.

[ON SCREEN: diagram X×Z→Y; baris interaction term di tabel; dua mini-plot simple slope: garis
makin curam (memperkuat) vs makin landai (memperlemah).]

## 7:08 — Tiga hal usang yang masih sering ditulis

> Sekarang tiga hal yang tadi gue janjiin.
>
> Satu: blindfolding. Di SmartPLS 4 menu ini sudah nggak ada.
> SmartPLS sendiri menyebutnya prosedur lama yang digantikan PLSpredict.
> Jadi kalau tabel Q kuadrat lo masih pakai kolom SSO dan SSE, itu cara SmartPLS 3.

[ON SCREEN: kartu "USANG #1" — tabel SSO/SSE dicoret, panah ke PLSpredict Q²predict. Sumber kecil:
"smartpls.com/documentation — Blindfolding (legacy)".]

> Dua: patokan R kuadrat 0,67, 0,33, 0,19.
> Itu patokan Chin tahun 1998. Hair dan kawan-kawan pakai 0,75, 0,50, dan 0,25.
> Boleh pakai yang mana pun, asal sitasinya sesuai sumber angkanya.

[ON SCREEN: kartu "USANG #2" — dua skala berdampingan: Chin (1998) vs Hair et al. (2019, 2022);
tanda "= sitasi harus cocok".]

> Tiga: Fornell-Larcker sebagai bukti utama validitas diskriminan.
> Sekarang yang utama HTMT. Fornell-Larcker jadi pendukung saja.

[ON SCREEN: kartu "USANG #3" — Fornell-Larcker turun ke posisi kedua, HTMT naik ke atas.]

## 7:42 — Susunan subbab BAB 4

> Terus, semua ini ditaruh di mana di BAB 4?
> Susunan yang umum begini.
> Pertama, gambaran responden: jenis kelamin, usia, dan profil lain yang relevan.
> Kedua, analisis deskriptif tiap variabel: rata-rata dan standar deviasi tiap item.
> Ketiga, evaluasi outer model: loading, reliabilitas, AVE, dan HTMT, masing-masing dengan tabelnya sendiri.
> Keempat, evaluasi inner model: VIF, R kuadrat, f kuadrat, dan PLSpredict.
> Kelima, uji hipotesis, termasuk mediasi atau moderasi.
> Baru setelah itu pembahasan, satu hipotesis satu subbab.
> Satu tips kecil: nomor tabel dan judul tabel sering ketuker waktu copy-paste.
> Misalnya tabel Q kuadrat masih berjudul f kuadrat. Kelihatannya sepele, tapi itu yang pertama dilihat penguji.

[ON SCREEN: daftar isi BAB 4 terbentuk baris demi baris (4.1 Responden · 4.2 Deskriptif · 4.3 Outer Model ·
4.4 Inner Model · 4.5 Hipotesis · 4.6 Pembahasan), tiap baris diberi ikon tabel. Lalu contoh judul tabel salah
"Tabel 4.21 Hasil Uji F Square" di atas tabel Q² dengan coretan merah.]

## 8:23 — Payoff: dari angka ke kalimat, dengan AI

> Jadi urutannya: model, alat ukur, kualitas model, hipotesis, lalu mediasi atau moderasi.
>
> Kalau mau lebih cepat, lo bisa upload semua tabel ke ChatGPT atau Claude,
> dan minta interpretasi per tabel.
> Kasih konteksnya dulu: nama variabel X, mediator, Y, dan jumlah responden.
> Lalu minta tiga versi untuk tiap tabel: ringkas, standar satu paragraf, dan detail.
> Dan minta tiap variabel dijelaskan terpisah, jangan digabung, biar nggak ada tabel yang kelewat.
> Tapi yang pegang kendali tetap lo.
> AI bisa salah salin angka, atau salah pakai patokan.
> Cocokkan setiap angka di kalimat dengan angka di tabel, satu per satu, sebelum dikirim ke pembimbing.

[ON SCREEN: checklist 5 langkah tercentang berurutan. Lalu layar chat AI: tabel di-upload → paragraf
muncul; satu angka di paragraf disorot dan dicocokkan dengan tabel (garis penghubung).]

> Tabel batas angka, template kalimat untuk tiap kondisi, dan prompt AI-nya
> gue rangkum di SEM-PLS Toolkit. Link-nya ada di deskripsi.

[ON SCREEN: mockup sampul SmartPLS Practical Playbook + 4 file toolkit; teks "Link di deskripsi".]

## 9:11 — Penutup

> Model lo yang mana: mediasi, moderasi, atau dua-duanya?
> Cerita dong di kolom komentar, nanti gue bahas yang paling banyak diminta.
> Kalau video ini membantu, like dan subscribe. Sampai ketemu di video selanjutnya.

[ON SCREEN: empat kartu jenis model sebagai "polling"; end screen dengan video Install SmartPLS 4 dan
Olah Data SEM-PLS Mediasi.]

---

## Catatan sumber (untuk QC fakta)

| Klaim di naskah | Sumber |
|---|---|
| Blindfolding tidak ada di SmartPLS 4; prosedur lama yang digantikan PLSpredict dan CVPAT | smartpls.com/documentation/algorithms-and-techniques/ ("legacy procedure… superseded by PLSpredict and CVPAT"); forum.smartpls.com t=30485 |
| PLSpredict default: Number of folds 10, Number of repetitions 10; Q²predict > 0 = lebih baik dari prediksi rata-rata | smartpls.com/documentation/…/prediction-and-segmentation/predict/ |
| Bootstrapping default 10.000 subsample; 10.000 disarankan untuk hasil final | smartpls.com/documentation/…/resampling-and-inference/bootstrapping/ |
| Loading 0,708; reliabilitas ≥ 0,70 dan > 0,95 bermasalah; AVE ≥ 0,50; HTMT 0,85/0,90; VIF < 3 / ≥ 5; Fornell-Larcker bukan metode utama | Template Interpretasi Edisi 2 (mengutip Hair et al., 2022) |
| R² 0,75/0,50/0,25 (Hair et al.) vs 0,67/0,33/0,19 (Chin, 1998) | Hair et al. (2019), European Business Review 31(1) — perlu dicek ulang di naskah aslinya sebelum rekam |
| Semua angka contoh (loading, CR, AVE, HTMT, R², f², koefisien, indirect, VAF) | SmartPLS Playbook Bagian A–D dan H; VAF dan indirect sudah dihitung ulang dan cocok (0,316×0,312 = 0,099; 0,565×0,312 = 0,176) |
| P-value contoh sesuai one-tailed (T 2,755 → p 0,003) | dihitung ulang; two-tailed akan memberi ≈ 0,006 |

Perkiraan durasi: 1409 kata VO. Pada 150 kata/menit (tempo tutorial) ≈ 9:24, ditambah jeda baca tabel ±20–30 detik ≈ 10 menit. Pada tempo video Claude vs Duet (±186 kata/menit) ≈ 7:35; kalau dibaca secepat itu, video jadi ±8 menit.
