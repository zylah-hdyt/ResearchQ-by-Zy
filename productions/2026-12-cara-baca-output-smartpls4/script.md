# Naskah final — SEM-PLS GUIDE: From Zero to Proper Analysis!

Naskah dari owner (13 Des 2026). Revisi dibuat seminimal mungkin dan hanya untuk dua hal: supaya isinya cocok dengan
**Hair, Hult, Ringle & Sarstedt (2022), *A Primer on PLS-SEM*, edisi ke-3**, dan supaya ada jembatan ke SEM-PLS Playbook.
Gaya bahasa owner ("kita/kalian") dipertahankan.

| | |
|---|---|
| Judul | **SEM-PLS GUIDE: From Zero to Proper Analysis!** (final, dari owner) |
| Perkiraan durasi | 1425 kata VO → ±9:30 pada 150 kata/menit (±7:40 pada tempo video sebelumnya, 186 kata/menit) |
| Produk | SEM-PLS Playbook: `lynk.id/resq/ymljmkqv26zj` |
| Status | Menunggu persetujuan owner → rekam VO → storyboard |

**Cara baca dokumen ini**
- Baris yang diawali `>` adalah teks VO yang dibaca.
- ✏️ = bagian yang direvisi atau ditambahkan, beserta alasannya.
- 📖 = halaman Primer yang ditampilkan di layar. Nomor halaman adalah nomor halaman di file PDF yang diunggah,
  karena e-book ini tidak punya nomor cetak. Di layar, tulis sitasinya per bab/bagian.
- 📘 = halaman SEM-PLS Playbook yang ditampilkan.
  - TI = Template Interpretasi (37 hlm).
  - PB = SmartPLS Playbook (43 hlm).
  - WF = SEM-PLS Workflow.

---

## [0:00] Hook

> Memulai analisis SEM-PLS bukan sekadar membuka SmartPLS, memasukkan data, lalu menekan tombol Calculate.
>
> Ada tahapan yang harus dipahami. Ada pengujian yang harus dilakukan secara berurutan. Dan yang paling penting, setiap hasil pengujian punya tujuan yang berbeda.
>
> Karena salah satu kesalahan yang sering terjadi adalah melakukan pengujian tanpa benar-benar memahami apa yang sedang diuji.
>
> Nah, di video ini kita akan membahas alur analisis SEM-PLS dari awal sampai pengujian hipotesis, mengacu pada buku Hair dan kawan-kawan tahun 2022. Jadi, bukan cuma tahu cara menjalankannya, tetapi juga memahami apa yang harus dilakukan dan bagaimana membaca hasilnya.

- ✏️ Ditambahkan "mengacu pada buku Hair dan kawan-kawan tahun 2022". Ini menegaskan sejak awal bahwa video punya dasar teori.
- ON SCREEN:
  - Tombol Calculate di SmartPLS 4 ditekan, lalu layar membeku dan muncul tanda tanya.
  - 📖 Sampul Primer edisi ke-3, muncul 2 detik. Teks: "Hair et al. (2022)".

## [0:37] Alur besar

> Sebelum masuk ke pengujian, kita perlu memahami dulu alur analisis SEM-PLS secara keseluruhan.
>
> Secara umum, prosesnya dimulai dari persiapan data dan model penelitian, dilanjutkan dengan menjalankan PLS Algorithm, mengevaluasi Outer Model, mengevaluasi Inner Model, kemudian melakukan Bootstrapping untuk pengujian hipotesis.
>
> Jika penelitian melibatkan mediasi atau moderasi, pengujiannya juga dilakukan pada tahap yang sesuai.
>
> Jadi, setiap tahapan punya fungsi masing-masing. Kita tidak bisa langsung melompat ke pengujian hipotesis tanpa memastikan model pengukurannya sudah memenuhi kriteria.

- ON SCREEN:
  - Diagram alur 5 kotak (Data & Model → PLS Algorithm → Outer → Inner → Bootstrapping), plus cabang Mediasi/Moderasi.
  - 📖 p144, Exhibit 4.1: evaluasi dua tahap, measurement model dulu, baru structural model.
  - 📘 TI hlm 3–4, "Decision Gate", sebagai pembanding visual singkat.

## [1:07] Persiapan data dan model

> Pertama, persiapkan data dan model penelitian.
>
> Pastikan data sudah bersih, tidak ada kesalahan input, dan seluruh indikator sudah sesuai dengan instrumen penelitian.
>
> Setelah itu, tentukan model penelitian yang akan dianalisis.
>
> Apakah hanya terdapat hubungan langsung antara variabel independen dan dependen? Apakah ada variabel mediasi? Atau justru terdapat variabel moderasi?
>
> Bentuk model ini penting karena akan menentukan jenis pengujian yang perlu dilakukan.

- ON SCREEN:
  - Tiga mini-diagram: X→Y, X→M→Y, X→Y dengan Z.
  - 📖 Bab 2, "Specifying the Model and Examining Data". Cukup judul babnya.
  - 📘 TI hlm 5, BAB 0 "Prasyarat Data".

## [1:31] PLS Algorithm

> Selanjutnya, kita masuk ke SmartPLS dan menjalankan PLS Algorithm.
>
> Tahap ini menghasilkan estimasi awal model yang akan digunakan untuk mengevaluasi kualitas pengukuran dan hubungan antarvariabel.
>
> Pengaturannya cukup gunakan path weighting scheme, dan jumlah iterasi maksimum biarkan sesuai bawaan SmartPLS 4.

- ✏️ Kalimat terakhir ditambahkan.
  - Primer p126–127: path weighting, stop criterion 10⁻⁷, iterasi maksimum "at least 300".
  - SmartPLS 4 bawaannya 3.000 iterasi.
  - VO sengaja tidak menyebut angka, karena PB hlm 33 masih menulis "300 (default)".
- ON SCREEN:
  - Dialog PLS Algorithm SmartPLS 4: Weighting scheme = Path, Max iterations = 3000.
  - 📖 p127, potongan kalimat "at least 300".

## [1:47] Outer Model — loading

> Pengujian pertama yang perlu diperhatikan adalah Outer Model.
>
> Outer Model digunakan untuk mengevaluasi apakah indikator yang kita gunakan sudah mampu mengukur konstruk atau variabel laten secara memadai.
>
> Untuk konstruk reflektif, ada beberapa aspek yang perlu diperhatikan.
>
> Pertama, Indicator Reliability melalui nilai Outer Loading.
>
> Outer Loading menunjukkan seberapa kuat hubungan antara indikator dengan konstruk yang diukurnya.
>
> Patokan yang direkomendasikan adalah 0,708, karena 0,708 dikuadratkan hasilnya 0,50. Dalam praktik, 0,70 dianggap sudah cukup dekat.
>
> Namun, jangan langsung menghapus indikator hanya karena nilainya berada di bawah 0,70. Indikator dengan loading antara 0,40 sampai 0,70 baru dipertimbangkan untuk dihapus kalau penghapusannya menaikkan reliabilitas atau AVE melewati batasnya. Kita juga tetap perlu mempertimbangkan validitas isi dan landasan teoritisnya. Yang di bawah 0,40, itu yang sebaiknya dihapus.

- ✏️ Diubah dari "0,70 atau lebih menjadi acuan yang baik" menjadi 0,708 dengan alasannya, ditambah aturan 0,40–0,70 dan < 0,40.
  - Sumber: Primer p150, Exhibit 4.5 di p151.
- ON SCREEN:
  - 📖 p150, sorot kalimat "0.708 or higher… 0.70 is considered close enough".
  - 📖 p151, Exhibit 4.5 (diagram keputusan), crop.
  - 📘 TI hlm 11, tabel "Decision Tree Outer Loading". Isinya sama dengan Exhibit 4.5, cocok ditampilkan berdampingan.

## [2:36] Outer Model — reliabilitas, AVE, HTMT

> Kedua, Internal Consistency Reliability.
>
> Pengujian ini digunakan untuk melihat konsistensi indikator dalam mengukur konstruk yang sama.
>
> Beberapa ukuran yang umum digunakan adalah Cronbach's Alpha, rho_A, dan Composite Reliability. Cronbach's Alpha cenderung terlalu rendah, Composite Reliability cenderung terlalu tinggi, dan rho_A berada di antara keduanya.
>
> Nilai 0,70 sampai 0,90 tergolong memuaskan. Untuk penelitian eksploratori, 0,60 sampai 0,70 masih dapat diterima. Tapi di atas 0,95 justru tidak diharapkan, karena itemnya kemungkinan terlalu mirip satu sama lain.
>
> Ketiga, Convergent Validity.
>
> Pengujian ini biasanya dilihat melalui nilai Average Variance Extracted atau AVE.
>
> Nilai AVE sebesar 0,50 atau lebih menunjukkan bahwa konstruk mampu menjelaskan setidaknya 50 persen varians indikator-indikatornya.
>
> Keempat, Discriminant Validity.
>
> Pengujian ini bertujuan memastikan bahwa suatu konstruk benar-benar berbeda dari konstruk lainnya.
>
> Pendekatan yang direkomendasikan adalah Heterotrait-Monotrait Ratio atau HTMT. Batasnya 0,90 untuk konstruk yang konsepnya mirip, dan 0,85 untuk konstruk yang konsepnya jelas berbeda.
>
> Setelah seluruh kriteria Outer Model dievaluasi, barulah kita melanjutkan ke tahap berikutnya.
>
> Namun, perlu diingat bahwa kriteria evaluasi tersebut tidak bisa diterapkan begitu saja pada semua jenis konstruk. Konstruk formatif memiliki pendekatan evaluasi yang berbeda dari konstruk reflektif.

- ✏️ Reliabilitas: ditambahkan urutan α < ρA < ρC dan batas 0,70 / 0,60–0,70 / 0,95.
  - Sumber: Primer p152 dan ringkasan p159.
- ✏️ HTMT: "salah satu pendekatan" diubah menjadi "pendekatan yang direkomendasikan", ditambah batas 0,90/0,85.
  - Sumber: Primer p156 (Henseler et al., 2015).
  - Fornell-Larcker sengaja tidak disebut, karena Primer 3e menempatkan HTMT sebagai kriteria utama.
- ON SCREEN:
  - 📖 p152, kalimat "0.60 to 0.70… 0.70 and 0.90… above 0.95".
  - 📖 p154, kalimat AVE "more than half of the variance".
  - 📖 p156, kalimat HTMT 0.90 / 0.85.
  - 📖 Bab 5 (formatif), judul bab saja.
  - 📘 TI hlm 13 (reliabilitas), hlm 16 (AVE), hlm 18 (HTMT).
  - Tabel Construct Reliability and Validity SmartPLS 4, dengan contoh data fiktif.

## [3:48] Inner Model

> Selanjutnya, kita masuk ke Inner Model.
>
> Jika Outer Model berfokus pada kualitas pengukuran, Inner Model berfokus pada hubungan antarvariabel dalam model struktural penelitian.
>
> Ada beberapa hal yang perlu dievaluasi.
>
> Pertama, Collinearity Statistics atau VIF.
>
> Pengujian ini digunakan untuk melihat apakah terdapat masalah kolinearitas antarvariabel prediktor. Nilai VIF sebaiknya di bawah 5, dan idealnya di bawah 3.
>
> Kedua, Coefficient of Determination atau R-Square.
>
> Nilai R-Square menunjukkan seberapa besar varians konstruk endogen dapat dijelaskan oleh konstruk-konstruk yang memprediksinya.
>
> Semakin besar nilainya, semakin besar proporsi varians yang dapat dijelaskan oleh model. Namun, interpretasinya tetap harus mempertimbangkan konteks penelitian. R-Square yang terlalu tinggi malah bisa menjadi tanda model overfit.
>
> Ketiga, Effect Size atau F-Square.
>
> Berbeda dengan R-Square, F-Square digunakan untuk melihat kontribusi suatu konstruk prediktor terhadap nilai R-Square konstruk endogen ketika konstruk tersebut dimasukkan atau dikeluarkan dari model. Patokannya 0,02 kecil, 0,15 sedang, dan 0,35 besar.
>
> Keempat, Predictive Power.
>
> Pada tahap ini, kita mengevaluasi kemampuan prediksi model menggunakan PLSpredict. Nilai Q-Square predict harus di atas nol, lalu bandingkan nilai RMSE atau MAE model dengan benchmark regresi linear.
>
> Lalu bagaimana dengan SRMR? Hair dan kawan-kawan justru tidak menyarankan ukuran model fit seperti SRMR untuk PLS-SEM, karena batas 0,08 itu berasal dari CB-SEM. Kalau dosen tetap memintanya, laporkan sebagai informasi tambahan saja, bukan dasar keputusan.
>
> Ingat, setiap ukuran memiliki fungsi yang berbeda. Jangan sampai semua nilai tersebut hanya dicatat tanpa memahami maknanya.

- ✏️ **VIF:** ditambahkan batas < 5, idealnya < 3. Sumber: Primer p217.
- ✏️ **R²:** ditambahkan kalimat overfit. Sumber: Primer p221 dan p243.
  - Sengaja tidak ada patokan 0,75/0,50/0,25. Patokan itu tidak ada di teks Primer 3e (lihat tabel verifikasi).
- ✏️ **f²:** ditambahkan 0,02/0,15/0,35. Sumber: Primer p222 (Cohen, 1988).
- ✏️ **"Predictive Relevance" diubah menjadi "Predictive Power"**, ditambah kriteria Q²predict dan RMSE/MAE.
  - "Predictive relevance" adalah istilah untuk Q² blindfolding. Hair 2022 menyarankan tidak memakainya (p223).
  - Blindfolding juga sudah tidak ada di SmartPLS 4.
  - PLSpredict: Primer p233.
- ✏️ **SRMR (revisi wajib).** Naskah asli menyebut SRMR "ukuran model fit yang relevan". Ini bertentangan langsung dengan Primer p215–216:
  - "it is highly questionable whether this threshold can be transferred to PLS-SEM"
  - "we advise against the use of such statistics in the context of PLS-SEM"
- ON SCREEN:
  - 📖 p217, kalimat VIF "below 5 and preferably below a value of 3".
  - 📖 p221, kalimat "R2 should always be interpreted in relation to the context of the study".
  - 📖 p216, sorot kalimat **"we advise against"**. Ini momen visual terkuat di video.
  - 📘 TI hlm 21 (VIF), hlm 23 (konteks R²), hlm 25 (cara run PLSpredict).

## [5:18] Jembatan ke SEM-PLS Playbook

> Sampai di sini, mungkin kalian mulai sadar. Setiap tahap punya patokan, punya pengecualian, dan punya sumber yang harus dikutip. Itu yang biasanya membuat BAB 4 lama, bukan karena SmartPLS-nya yang susah.
>
> Karena itu saya menyusun SEM-PLS Playbook. Isinya bukan satu file. Ada Template Interpretasi yang mengikuti urutan evaluasi Hair dan kawan-kawan tahun 2022, dari outer loading sampai moderasi, lengkap dengan decision tree dan template kalimatnya. Ada SEM-PLS Workflow untuk alur kerjanya, contoh BAB 4, outline BAB 4, dan prompt AI untuk membantu menyusun narasi.
>
> Linknya ada di deskripsi. Tapi lanjut dulu, karena bagian berikutnya adalah yang paling sering membuat revisi: pengujian hipotesis.

- ✏️ Bagian baru. Ini soft sell di sekitar menit ke-5, sesuai arahan owner sebelumnya.
  - Hanya klaim yang bisa dibuktikan dari file.
  - Tidak menyebut harga (bisa berubah).
  - Tidak menyebut "90+ template", karena hitungan saya sekitar 60–70.
- ON SCREEN:
  - 5 kartu file muncul berurutan: Template Interpretasi, SEM-PLS Workflow, SmartPLS Playbook, Outline BAB 4, Prompt ChatGPT.
  - 📘 TI hlm 1, struktur 8 BAB.
  - 📘 TI hlm 11, decision tree, berdampingan dengan 📖 Exhibit 4.5. Pesannya: "ini sejalan dengan bukunya".
  - 📘 PB hlm 28, BAGIAN H "Contoh BAB 4 Lengkap".
  - 📘 WF hlm 1.
  - Teks bawah: `lynk.id/resq` → SEM-PLS Playbook.
- ⚠️ **Jangan tampilkan:**
  - PB hlm 24 (judul "SHORTCUT RAHASIA").
  - PB BAGIAN K (hlm 39–43, "lolos Turnitin").
  - Alasannya ada di "Syarat sebelum tayang".

## [5:59] Bootstrapping dan pengujian hipotesis

> Setelah evaluasi Outer Model dan Inner Model selesai, kita masuk ke tahap pengujian hipotesis menggunakan Bootstrapping. Di buku Hair, pengujian signifikansi jalur ini sebenarnya langkah kedua dalam evaluasi Inner Model, tepat setelah VIF. Di sini kita bahas terpisah supaya lebih jelas.
>
> Bootstrapping merupakan prosedur resampling yang digunakan untuk memperoleh hasil inferensial, seperti standard error, t-statistic, p-value, dan confidence interval.
>
> Hair dan kawan-kawan merekomendasikan minimal 10.000 subsamples, dan angka ini juga yang menjadi bawaan SmartPLS 4.
>
> Dari hasil Bootstrapping, kita dapat mengevaluasi hubungan antarvariabel melalui beberapa informasi utama.
>
> Pertama, Path Coefficient.
>
> Nilai ini menunjukkan arah dan besarnya hubungan antara konstruk prediktor dengan konstruk yang diprediksi.
>
> Kedua, T-Statistic.
>
> Nilai ini digunakan untuk mengevaluasi signifikansi hubungan berdasarkan pendekatan pengujian yang digunakan.
>
> Ketiga, P-Value.
>
> Nilai ini digunakan untuk menentukan apakah hasil pengujian memenuhi tingkat signifikansi yang telah ditetapkan.
>
> Kita juga perlu memperhatikan Confidence Interval untuk melihat rentang estimasi koefisien. Kalau rentangnya tidak melewati nol, hubungannya signifikan.
>
> Satu hal yang tidak boleh terlewat adalah menentukan apakah hipotesis menggunakan pengujian one-tailed atau two-tailed.
>
> Karena batas pengambilan keputusan harus disesuaikan dengan arah hipotesis dan rancangan pengujian yang digunakan. Pada taraf signifikansi 5 persen, batas t-statistic untuk two-tailed adalah 1,96, sedangkan untuk one-tailed 1,65.
>
> Jadi, jangan asal menggunakan satu batas signifikansi untuk semua penelitian.

- ✏️ **Urutan langkah:** ditambahkan catatan bahwa di Primer, signifikansi jalur adalah Stage 6 Step 2. Sumber: daftar isi p17–18 dan p214.
  - Alur naskah tetap boleh dipakai, asalkan catatan ini ada.
- ✏️ **"5.000 umum digunakan" diubah menjadi "minimal 10.000" (revisi wajib).**
  - Primer p185: "at least 10,000 bootstrap samples" (Streukens & Leroi-Werelds, 2016).
  - Glosarium p327: "10,000 or more samples are recommended".
  - Studi kasus Primer juga memakai 10.000 (p164–165).
  - Bawaan SmartPLS 4 adalah 10.000 (smartpls.com, dicek 13 Des 2026).
- ✏️ **CI:** ditambahkan aturan "tidak memuat nol = signifikan". Sumber: Primer p218.
- ✏️ **Batas kritis:** ditambahkan 1,96 (two-tailed) dan 1,65 (one-tailed) pada α 5%. Sumber: Primer p218.
- ON SCREEN:
  - Dialog Bootstrapping SmartPLS 4: Subsamples = 10000.
  - 📖 p185, kalimat "at least 10,000".
  - Grafik kurva distribusi: dua ekor 1,96, lalu satu ekor 1,65.
  - 📘 TI hlm 27, tabel Two-Tailed vs One-Tailed.
  - 📘 PB hlm 16, BAGIAN C, tabel hipotesis.

## [7:21] Mediasi dan moderasi

> Berikutnya, bagaimana jika penelitian menggunakan variabel mediasi atau moderasi?
>
> Untuk mediasi, kita perlu mengevaluasi pengaruh tidak langsung atau indirect effect, yang di SmartPLS dilihat pada Specific Indirect Effects.
>
> Tujuannya adalah mengetahui apakah pengaruh suatu variabel terhadap variabel lainnya terjadi melalui variabel perantara. Jenis mediasinya kemudian ditentukan dengan pendekatan Zhao dan kawan-kawan, bukan lagi Baron dan Kenny.
>
> Sementara itu, moderasi digunakan untuk melihat apakah hubungan antara dua variabel berubah karena adanya variabel moderator.
>
> Pengujiannya dilakukan melalui interaction term dalam model. Hair dan kawan-kawan merekomendasikan two-stage approach untuk sebagian besar kasus.
>
> Hasilnya kemudian dievaluasi berdasarkan koefisien jalur, signifikansi, dan arah hubungan yang terbentuk.
>
> Perlu diingat, pengujian mediasi dan moderasi tidak wajib dilakukan pada semua penelitian. Keduanya hanya diperlukan jika memang sesuai dengan model dan hipotesis penelitian.

- ✏️ **Mediasi:** ditambahkan Specific Indirect Effects dan Zhao, Lynch & Chen (2010) sebagai pengganti Baron & Kenny.
  - Sumber: Primer p257 dan p261.
  - VAF sengaja tidak disebut (PB masih memakai VAF).
- ✏️ **Moderasi:** ditambahkan two-stage approach.
  - Primer p274: "We recommend the use of the two-stage approach in most instances", dengan data terstandardisasi.
- ON SCREEN:
  - 📖 p257, bagan jenis mediasi Zhao et al.
  - 📖 p274, kalimat "We recommend the use of the two-stage approach".
  - Simple slope plot (contoh data fiktif). Primer p285 menunjukkan menu ini di SmartPLS.
  - 📘 TI hlm 30 (mediasi Zhao) dan hlm 32 (moderasi Two-Stage).
  - 📘 PB hlm 18 dan hlm 20.

## [8:11] Lima kesalahan

> Nah, dari seluruh tahapan tadi, ada beberapa kesalahan yang perlu dihindari.
>
> Pertama, langsung melakukan Bootstrapping tanpa mengevaluasi kualitas Outer Model dan Inner Model.
>
> Kedua, menghapus indikator hanya karena nilai Outer Loading berada di bawah 0,70 tanpa mempertimbangkan aspek lainnya.
>
> Ketiga, menganggap nilai R-Square yang tinggi otomatis membuat seluruh model penelitian menjadi baik.
>
> Keempat, menyimpulkan hipotesis diterima atau ditolak hanya berdasarkan satu angka tanpa memahami arah koefisien dan hasil signifikansinya.
>
> Dan kelima, melakukan pengujian mediasi atau moderasi tanpa memastikan bahwa model penelitian memang membutuhkan pengujian tersebut.

- Tidak ada revisi. Kelima poin sejalan dengan Primer:
  1. p146: model struktural baru dinilai setelah reliabilitas dan validitas terpenuhi.
  2. p150: aturan penghapusan indikator.
  3. p221 dan p243: R² tinggi bisa berarti overfit.
  4. p218: koefisien, t, p, dan CI dibaca bersama.
  5. Bab 7: analisis mediasi/moderasi harus berangkat dari hipotesis.
- ON SCREEN: lima kartu bernomor dengan ikon ✕, masing-masing diberi label halaman Primer kecil di pojok.

## [8:45] Penutup dan CTA

> Pada akhirnya, memahami SEM-PLS bukan hanya tentang menguasai fitur-fitur di SmartPLS.
>
> Yang jauh lebih penting adalah memahami alur analisisnya, mengetahui tujuan setiap pengujian, memahami kriteria evaluasinya, dan mampu mengambil keputusan berdasarkan hasil yang diperoleh.
>
> Karena analisis yang benar bukan dimulai dari seberapa cepat kita menjalankan software, tetapi dari seberapa tepat kita memahami proses analisisnya.
>
> Itulah panduan SEM-PLS dari nol sampai pengujian hipotesis.
>
> Kalau kalian ingin semua patokan tadi dalam satu paket, lengkap dengan template kalimat dan sumber kutipannya, SEM-PLS Playbook ada di link deskripsi.
>
> Semoga setelah menonton video ini, kalian tidak lagi sekadar mengikuti langkah-langkah di SmartPLS, tetapi benar-benar memahami apa yang sedang dilakukan dalam setiap tahap analisis.
>
> Sampai jumpa di video berikutnya!

- ✏️ Ditambahkan satu kalimat CTA sebelum penutup.
- ON SCREEN:
  - Ringkasan alur 5 kotak, dicentang satu per satu.
  - Kartu CTA: SEM-PLS Playbook + `lynk.id/resq`.
  - End screen.

---

## Verifikasi terhadap Hair et al. (2022)

| # | Klaim di naskah asli | Status | Rujukan Primer 3e (PDF hlm) |
|---|---|---|---|
| 1 | Alur: data → PLS Algorithm → outer → inner → bootstrapping | ✅ OK + catatan | Bab 1 dan 4, Exhibit 4.1 p144. Di Primer, signifikansi jalur termasuk Stage 6 Step 2 (p17–18) |
| 2 | Persiapan data dan bentuk model | ✅ OK | Bab 2 |
| 3 | PLS Algorithm = estimasi awal | ✅ OK | Bab 3, p126–127 |
| 4 | Loading "0,70 atau lebih" | ✅ OK, dipertajam | p150: 0,708, dan "0.70 is considered close enough" |
| 5 | Jangan hapus indikator hanya karena < 0,70 | ✅ OK | p150: aturan 0,40–0,70 dan < 0,40, Exhibit 4.5 |
| 6 | α, rho_A, CR | ✅ OK, ditambah batas | p152 dan p159 |
| 7 | AVE ≥ 0,50 = ≥ 50% varians | ✅ OK | p154 |
| 8 | HTMT "salah satu pendekatan" | ⚠️ Dipertajam | p156: HTMT kriteria utama, 0,90/0,85 |
| 9 | Formatif dievaluasi berbeda | ✅ OK | Bab 5, p167 |
| 10 | VIF | ✅ OK, ditambah batas | p217: < 5, idealnya < 3 |
| 11 | R² harus pertimbangkan konteks | ✅ OK | p221 |
| 12 | f² = perubahan R² bila prediktor dikeluarkan | ✅ OK | p222 |
| 13 | "Predictive Relevance … PLSpredict" | ⚠️ Istilah diganti | p223 (Q² blindfolding tidak disarankan), p233 (PLSpredict) |
| 14 | **SRMR "ukuran model fit yang relevan"** | ❌ **Bertentangan** | p215–216: "we advise against the use of such statistics in the context of PLS-SEM" |
| 15 | **"5.000 subsamples umum digunakan"** | ❌ **Bertentangan** | p185 dan p327: minimal 10.000 |
| 16 | Path coefficient, t, p, CI | ✅ OK | p218 |
| 17 | One-tailed vs two-tailed | ✅ OK, ditambah angka | p186 dan p218 |
| 18 | Mediasi = indirect effect | ✅ OK, ditambah Zhao | p257 dan p261 |
| 19 | Moderasi = interaksi | ✅ OK, ditambah two-stage | p271–274 |
| 20 | Mediasi/moderasi tidak wajib | ✅ OK | Bab 7 |
| 21 | Lima kesalahan | ✅ OK | lihat T11 |

Ringkasnya: dua klaim bertentangan dengan Hair 2022 dan wajib diubah (SRMR dan 5.000). Dua klaim perlu dipertajam
(HTMT dan istilah "predictive relevance"). Sisanya sudah benar.

---

## Syarat sebelum tayang: isi SEM-PLS Playbook harus disamakan dulu dengan Hair 2022

Video ini menyebut Playbook mengacu pada Hair 2022 dan menampilkan halamannya berdampingan dengan buku. Di bawah ini
daftar isi Playbook yang **belum** sesuai Primer 3e. Kalau penonton yang membeli menemukan isi yang berbeda dari yang
diajarkan di video, kerugiannya ada pada kepercayaan.

**Template Interpretasi** (sebagian besar sudah sesuai Hair 2022; ini yang tersisa):

| Hlm | Sekarang | Seharusnya |
|---|---|---|
| 23 | "Hair et al. (2022) mengupdate threshold: 0.75/0.50/0.25 (sebelumnya 0.67/0.33/0.19 di Hair 2011)" | Kedua set angka itu **tidak ada** di teks Primer 3e. Patokan 0,75/0,50/0,25 biasanya dikutip dari Hair, Risher, Sarstedt & Ringle (2019, *European Business Review*). Angka 0,67/0,33/0,19 berasal dari Chin (1998). Ini dari ingatan saya, cek dulu sebelum dikutip. Saran: tulis tabelnya dengan sitasi yang benar, lalu tekankan bahwa Hair 2022 menilai R² menurut konteks (p221) |
| 25 | SRMR "Opsional… sering diminta penguji" + template kalimat | Tambahkan bahwa Hair 2022 menyarankan **tidak** memakainya (p216). Template kalimat diberi label "jika diminta penguji" |
| 25 | Q² blindfolding boleh dilaporkan | Blindfolding tidak tersedia di SmartPLS 4, dan Hair 2022 tidak menyarankan Q² (p223). Hapus, atau beri catatan "versi lama" |
| 27, 30 | "minimum 5.000, idealnya 10.000" | "minimal 10.000" (p185) |
| 27 | Tabel kekuatan β 0,50/0,30/0,10 diatribusikan ke Hair 2022 | Tabel ini tidak ada di Primer 3e. Hapus atribusinya, atau ganti sumbernya |

**SmartPLS Playbook (43 hlm)** masih memakai patokan versi lama:
- α > 0,60 sebagai batas umum. Seharusnya 0,70, dengan 0,60–0,70 hanya untuk riset eksploratori (p152).
- R² 0,67/0,33/0,19 disebut "Hair 2019". Atribusi salah, lihat di atas.
- Q² lewat blindfolding, omission distance 7. Seharusnya PLSpredict (p233).
- Mediasi dengan VAF. Seharusnya Zhao et al. (2010) (p257).
- Bootstrap 5.000. Seharusnya 10.000.
- Iterasi "300 (default)" di hlm 33. Primer menulis "minimal 300", sedangkan bawaan SmartPLS 4 adalah 3.000.
- VIF inner model belum ada. Seharusnya langkah pertama Stage 6 (p217).
- Fornell-Larcker disejajarkan dengan HTMT. Seharusnya HTMT utama (p156).
- Link `lynk.id/researchq` (hlm 31) mati. Ganti dengan `lynk.id/resq`.
- Hlm 24 "SHORTCUT RAHASIA" dan BAGIAN K "lolos Turnitin". Jangan ditampilkan di video. Sebaiknya juga diubah redaksinya, karena bertentangan dengan citra channel yang mengajar analisis yang benar.

**SEM-PLS Workflow:** sama dengan PB untuk α, R², Q², VAF, dan 5.000.

Pilihan kalau Playbook belum sempat direvisi sebelum tayang: di jembatan T8, klaim "mengikuti urutan evaluasi Hair 2022"
hanya ditempelkan ke **Template Interpretasi**. Begitulah naskah ini ditulis sekarang, dan itu benar untuk TI hlm 4.
Jangan menyebut seluruh paket "berdasarkan Hair 2022" sampai PB dan WF selesai direvisi.

---

## Menampilkan halaman buku: batas aman

Primer © 2022 SAGE Publications, "All rights reserved". Menampilkan kutipan untuk kepentingan pendidikan masih wajar,
tapi YouTube bisa memproses klaim hak cipta dari penerbit. Supaya risikonya kecil:
- Tampilkan **sampul** dan **potongan pendek**: satu kalimat atau satu tabel ambang, di-crop dan disorot.
  Jangan satu halaman penuh, dan maksimal sekitar 3–4 detik per potongan.
- Selalu tulis sitasinya di layar, misalnya "Hair et al. (2022), Bab 6".
- Jangan menggulir banyak halaman berurutan, dan jangan menampilkan Exhibit/gambar utuh terlalu lama.
  Lebih aman menggambar ulang diagramnya dengan gaya channel, lalu beri keterangan "diadaptasi dari Hair et al. (2022)".
- File PDF tidak di-commit ke repo dan tidak dibagikan di deskripsi.
- Halaman Playbook bebas ditampilkan karena milik sendiri. Tetap tampilkan sebagian saja, supaya isi produk tidak terbagi gratis.

---

## Catatan sumber

| Fakta | Sumber | Dicek |
|---|---|---|
| Semua rujukan "p…" | Hair, Hult, Ringle & Sarstedt (2022), *A Primer on PLS-SEM* 3e, PDF yang diunggah owner (464 hlm PDF) | 13 Des 2026 |
| Bootstrapping SmartPLS 4 bawaan 10.000 subsamples | smartpls.com, dokumentasi Bootstrapping | 13 Des 2026 |
| PLSpredict bawaan 10 folds, 10 repetitions | smartpls.com, dokumentasi PLSpredict; Primer p233 | 13 Des 2026 |
| Blindfolding tidak ada di SmartPLS 4 | forum smartpls.com (t=30485) | 13 Des 2026 |
| Iterasi maksimum bawaan SmartPLS 4 = 3.000 | PDF studi kasus Primer 3e (SmartPLS) | 13 Des 2026 |
| Produk dan link | `lynk.id/resq/ymljmkqv26zj` | 13 Des 2026 |
