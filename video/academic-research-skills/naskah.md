# Audit dan Revisi Naskah YouTube
## Academic Research Skills untuk Claude

**Channel:** NotYourLecture  
**Format:** YouTube 16:9  
**Target durasi:** 8–9 menit  
**Bahasa:** Indonesia percakapan  
**Status:** Revisi editorial dan fact-check dokumentasi; belum merupakan hasil uji langsung

---

# A. Hasil audit editorial

## Kesimpulan

Naskah awal sudah punya struktur yang kuat: hook berbasis contoh, pengenalan lima skill, gambaran alur, contoh penggunaan, instalasi, biaya, keterbatasan, lisensi, dan penutup. Masalah utamanya bukan struktur besar, melainkan beberapa klaim yang perlu diberi konteks dan beberapa bagian yang terlalu menjelaskan fitur tanpa cukup menunjukkan manfaatnya bagi mahasiswa.

### Perubahan penting yang diterapkan

1. **Angka 21 dari 68 dipertahankan, tetapi konteksnya diperjelas.** Angka tersebut berasal dari audit terpisah terhadap referensi final pada contoh pipeline Maret 2026, setelah tiga putaran pemeriksaan integritas. Itu bukan pengukuran performa versi 3.24.7. Dokumentasi repositori sendiri menyatakan contoh tersebut menggunakan versi lama dan performa versi sekarang belum diukur pada paper yang sama.
2. **Lima skill dijelaskan sesuai dokumentasi versi 3.24.7:** Deep Research, Academic Paper, Academic Paper Reviewer, Academic Pipeline, dan SR-Screener. Nama “Paper Reviewer” diperjelas menjadi “Academic Paper Reviewer”.
3. **Klaim “tiga reviewer AI” diberi konteks.** Dokumentasi menjelaskan panel yang mencakup Journal-Fit Reviewer, tiga reviewer dinamis, dan Devil’s Advocate. Untuk SR-Screener, dua reviewer melakukan penyaringan secara terpisah dan reviewer ketiga mengadjudikasi konflik.
4. **Academic Pipeline tidak diposisikan sebagai otomatisasi yang dijamin.** Checkpoint dan aturan tahap adalah protokol yang diikuti agen, bukan jaminan runtime bahwa setiap kontrol selalu berjalan sempurna.
5. **Instalasi dibedakan berdasarkan kanal.** Claude Code harus terpasang dan sudah login (akun langganan atau API key). Claude.ai/Claude Desktop menggunakan marketplace pada paket berbayar, tetapi hook dan plugin agent tidak berjalan di chat biasa. Ketersediaan kontrol dapat berbeda menurut kanal instalasi.
6. **Estimasi biaya: US$2,80 sampai US$7.** README (dibaca 24 Desember 2026) menyebut estimasi satu proses penuh untuk paper 15.000 kata dengan harga daftar API Desember 2026, sebelum diskon cache.
7. **Keterbatasan dibuat lebih presisi.** ARS dapat memeriksa naskah dan proses yang dilaporkan, tetapi tidak membuktikan bahwa prosedur penelitian benar-benar dilakukan, data mentah autentik, atau hasil dapat direplikasi.
8. **Lisensi dijelaskan lebih akurat.** CC BY-NC 4.0 mengizinkan berbagi dan adaptasi dengan atribusi, tetapi melarang penggunaan komersial atas materi berlisensi tersebut.
9. **Contoh penggunaan dibuat lebih jujur.** Naskah menyatakan contoh topik merupakan ilustrasi alur, bukan demonstrasi hasil uji langsung.
10. **Bahasa VO dipadatkan.** Pengulangan dikurangi, transisi diperkuat, dan istilah teknis diberi konteks yang mudah dipahami mahasiswa.

## Catatan sebelum rekaman

- Naskah ini tetap berdasarkan dokumentasi repositori, bukan pengujian langsung terhadap semua fitur.
- Sebelum merekam tutorial instalasi, buka ulang halaman Claude karena label dan letak menu dapat berubah.
- Bila ingin menyebut angka biaya, tampilkan catatan “estimasi API, bukan tarif tetap” di layar.
- Jangan menyebut ARS sebagai produk resmi Anthropic. Ini proyek pihak ketiga yang dibuat dan dipelihara Cheng-I Wu.
- Untuk contoh 21/68, tampilkan keterangan “audit terpisah atas contoh Maret 2026; versi lama” agar tidak terbaca sebagai benchmark versi terbaru.

---

# B. Naskah VO final

*Teks biasa dibaca untuk VO. Baris “Layar:” tidak dibaca.*

## 1. Opening: masalah sebelum memperkenalkan tool

Layar: Tampilan mahasiswa sedang mengerjakan skripsi. Muncul potongan prompt: “Carikan referensi jurnal untuk topik ini”, lalu daftar pustaka yang terlihat rapi.

Kalau kamu sedang mengerjakan skripsi atau tesis, kemungkinan kamu pernah menggunakan AI untuk membantu mencari referensi, menyusun kajian pustaka, atau bahkan mengembangkan draf tulisan.

Memang praktis. Dalam beberapa menit, AI bisa menghasilkan banyak judul jurnal, merangkai argumen, dan menyusun tulisan yang kelihatannya akademis.

Tapi ada satu masalah: siapa yang memastikan semua itu benar?

Karena referensi yang terlihat meyakinkan belum tentu benar-benar ada. Dan artikel yang memang ada pun belum tentu mendukung klaim yang ditulis AI.

Layar: Daftar pustaka yang rapi berubah menjadi tanda tanya. Muncul teks: **AI membantu menulis. Tapi siapa yang memeriksa hasilnya?**

Nah, ternyata ada proyek yang mencoba menjawab masalah ini. Namanya Academic Research Skills, kumpulan lima skill gratis untuk Claude yang dirancang untuk membantu proses riset akademik, sekaligus memberi struktur pada proses penulisan dan penelaahan paper.

Tapi menariknya, tool yang dirancang untuk membantu memeriksa penelitian ini juga punya catatan keterbatasan yang cukup serius.

Dalam salah satu contoh yang dipublikasikan pembuatnya, ada 21 dari 68 referensi yang masih bermasalah, bahkan setelah tiga putaran pemeriksaan integritas.

Layar: Angka **21 dari 68** memenuhi layar. Tambahkan catatan kecil: **Contoh audit Maret 2026 · versi lama · bukan benchmark versi terbaru**.

Angka itu bukan hasil pengujian yang aku lakukan, dan bukan pengukuran untuk versi terbarunya. Tapi ini memberi kita pertanyaan yang menarik: seberapa jauh AI bisa membantu menjaga kualitas sebuah penelitian?

Di video ini kita akan membedah lima skill di dalamnya, melihat bagaimana alur kerjanya, cara memasangnya, berapa perkiraan biayanya, dan yang paling penting, apa saja yang tetap harus kamu periksa sendiri.

## 2. Masalah yang ingin diselesaikan

Layar: Dua contoh berdampingan: judul artikel yang tidak ditemukan dan artikel yang nyata tetapi tidak mendukung klaim.

Ada dua masalah yang perlu dibedakan.

Pertama, referensi yang ternyata tidak valid. Judulnya terlihat meyakinkan, nama penulis dan tahunnya masuk akal, tetapi ketika ditelusuri, artikelnya tidak ditemukan.

Kedua, referensinya memang nyata, tetapi isi artikelnya tidak mendukung pernyataan yang kamu buat.

Masalah kedua ini sering lebih sulit disadari. Karena artikelnya ada, kita bisa merasa kutipannya sudah aman. Padahal, kita tetap harus membaca dan memastikan konteksnya.

Di sinilah Academic Research Skills mencoba membantu: bukan hanya menghasilkan tulisan, tetapi menyediakan alur untuk mencari sumber, menelaah naskah, mengkritik argumen, dan memeriksa kembali hasil revisi.

Tetapi perlu diingat, membantu memeriksa bukan berarti bisa menjamin semuanya benar.

## 3. Apa itu Academic Research Skills?

Layar: Halaman GitHub. Lima nama skill muncul bergantian.

Academic Research Skills dibuat oleh Cheng-I Wu. Ini proyek independen, bukan produk resmi Anthropic.

Sederhananya, skill adalah kumpulan instruksi dan panduan kerja yang digunakan Claude untuk tugas tertentu. Jadi, kamu tidak perlu merangkai instruksi panjang dari nol setiap kali bekerja.

Di versi 3.24.7, ada lima skill utama.

Pertama, **Deep Research**, untuk merumuskan pertanyaan riset, mencari dan menelaah literatur, fact-checking, hingga tinjauan sistematis.

Kedua, **Academic Paper**, untuk membantu perencanaan, penulisan, dan revisi paper. Format sitasinya mencakup APA 7, Chicago, MLA, IEEE, dan Vancouver.

Ketiga, **Academic Paper Reviewer**, untuk menilai naskah dari beberapa perspektif, termasuk kesesuaian jurnal, reviewer dengan fokus berbeda, dan Devil’s Advocate.

Keempat, **Academic Pipeline**, yang menghubungkan proses riset, penulisan, pemeriksaan integritas, review, revisi, sampai ringkasan proses.

Kelima, **SR-Screener**, untuk membantu menyaring artikel systematic review, scoping review, atau rapid review berdasarkan kriteria inklusi dan eksklusi.

Jadi, masing-masing skill punya peran berbeda dalam proses akademik.

## 4. Bagaimana alur kerjanya?

Layar: Diagram bertahap: riset, penulisan, pemeriksaan integritas, review, revisi, review ulang, finalisasi.

Bagian menariknya ada pada Academic Pipeline.

Alih-alih meminta AI membuat paper dari awal sampai akhir, pekerjaan dibagi menjadi beberapa tahap. Ada riset, penulisan, pemeriksaan integritas, review, revisi, pemeriksaan ulang, sampai finalisasi.

Di antara tahap tersebut, pengguna diminta memberikan konfirmasi atau mengambil keputusan.

Kamu tetap perlu menentukan pertanyaan penelitian, memilih metode, memastikan data, dan menafsirkan hasilnya.

Namun ada catatan: checkpoint ini merupakan protokol yang dirancang untuk diikuti agen, bukan jaminan bahwa setiap kontrol selalu berjalan sempurna di semua kondisi.

Prinsipnya: AI adalah kopilot, bukan pilot.

## 5. Fitur menarik: Devil’s Advocate

Layar: Klaim penelitian muncul di kiri. Di kanan, Devil’s Advocate menampilkan kritik.

Salah satu fitur paling menarik menurutku adalah Devil’s Advocate.

AI kadang terlalu mudah mengikuti arah pembicaraan. Ketika kita menyampaikan argumen, jawabannya bisa terlalu cepat menyetujui.

Di ARS, Devil’s Advocate diberi tugas menantang argumen dan mencari kelemahannya. Dokumentasinya juga menjelaskan aturan agar peran ini tidak terlalu cepat menarik kritik hanya karena pengguna membantah.

Setelah kamu merevisi paper, tahap re-review dapat memeriksa apakah perubahan yang kamu klaim memang sudah dilakukan.

Misalnya, reviewer meminta penjelasan tambahan tentang metode. Kamu mengatakan bagian itu sudah diperbaiki. Re-review digunakan untuk memeriksa perubahan tersebut.

Tetapi kritik AI tetap harus kamu nilai. Jangan menganggap semua komentar reviewer AI otomatis benar.

## 6. Contoh penggunaan

Layar: Topik “Pengaruh penggunaan AI terhadap kemandirian belajar mahasiswa”. Beri label **ILUSTRASI, BUKAN DEMO UJI LANGSUNG**.

Misalnya, kamu ingin meneliti pengaruh penggunaan AI terhadap kemandirian belajar mahasiswa.

Pertama, gunakan Deep Research untuk mempersempit topik. Mahasiswa yang mana? Penggunaan AI seperti apa? Kemandirian belajar diukur dengan indikator apa?

Setelah pertanyaan riset lebih jelas, Academic Paper bisa membantu menyusun kerangka dan mengembangkan draf berdasarkan bahan yang kamu berikan.

Tapi data dan hasil analisis harus berasal dari penelitian yang benar-benar kamu lakukan. ARS bukan pengganti pengumpulan data atau eksperimen.

Kalau draf sudah ada, gunakan Academic Paper Reviewer untuk mendapatkan kritik dari beberapa perspektif. Setelah revisi, gunakan re-review untuk memeriksa tanggapanmu.

Lalu, kalau kamu mengerjakan systematic review dengan banyak artikel, SR-Screener membantu menyaring artikel berdasarkan kriteria yang sudah ditentukan. Dua reviewer AI melakukan penyaringan secara terpisah, lalu reviewer ketiga membantu mengadjudikasi konflik.

Keputusan akhir dan angka pelaporan tetap perlu diverifikasi oleh peneliti.

## 7. Cara memasang

Layar: Dua jalur terpisah: Claude Code dan Claude.ai/Desktop.

Ada beberapa cara menggunakan ARS. Kita fokus pada dua jalur.

Pertama, melalui Claude Code. Kamu perlu memasang Claude Code dan login, bisa pakai akun langganan Claude atau API key. Setelah itu, buka terminal dan jalankan dua perintah berikut.

Layar: Tampilkan perintah satu per satu.

`/plugin marketplace add Imbad0202/academic-research-skills`

`/plugin install academic-research-skills`

Setelah instalasi, kamu bisa menguji dengan `/ars-plan` untuk mulai menyusun struktur paper melalui dialog bertahap.

Kedua, melalui claude.ai atau Claude Desktop. Dokumentasi menyebut jalur marketplace ini tersedia untuk paket berbayar. Tambahkan repositori melalui menu Customize, Plugins, Add marketplace, lalu Add from a repository.

Ada perbedaan penting: pada chat biasa di claude.ai atau Claude Desktop, hook dan plugin agent tidak berjalan. Jadi, jangan menganggap semua kontrol di Claude Code otomatis aktif di sana.

Untuk output Word atau PDF, ada dependensi tambahan seperti Pandoc untuk DOCX dan Tectonic untuk PDF. Markdown bisa digunakan tanpa keduanya.

## 8. Biaya penggunaan

Layar: **Skill: gratis** / **Eksekusi: menggunakan resource Claude/API**. Tampilkan **US$2,80 sampai US$7, estimasi API**.

Skill-nya bisa diakses gratis dari GitHub. Tapi menjalankannya tetap membutuhkan resource model.

Dokumentasi memperkirakan satu proses penuh untuk paper sekitar lima belas ribu kata membutuhkan biaya API sekitar dua dolar delapan puluh sen sampai tujuh dolar. Angka ini menggunakan harga daftar API Desember 2026, sebelum diskon cache.

Itu estimasi, bukan harga tetap. Biaya aktual bisa berubah tergantung model, panjang konteks, jumlah tahap, dan pengulangan proses.

Kalau menggunakan paket langganan Claude, pemakaian mengikuti batas dan mekanisme paket tersebut. Jadi, jangan menyamakan estimasi API tadi dengan biaya tambahan yang pasti muncul untuk setiap pelanggan.

Saran praktisnya: jangan jalankan seluruh pipeline kalau kebutuhanmu hanya memeriksa satu bagian. Mulai dari skill yang memang kamu perlukan, siapkan bahan sejak awal, dan simpan hasil setiap tahap.

## 9. Batasan yang wajib dipahami

Layar: Empat poin: **bukan bukti penelitian**, **AI bisa salah**, **aturan bukan jaminan**, **verifikasi manusia tetap perlu**.

Ini bagian paling penting.

Pertama, ARS tidak bisa membuktikan penelitian benar-benar dilakukan. Sistem dapat memeriksa naskah dan proses yang dilaporkan, tetapi tidak otomatis membuktikan pengumpulan data benar terjadi, data mentah autentik, atau hasil penelitian bisa direplikasi.

Kedua, reviewer AI bisa salah membaca atau menilai naskah. Jangan menerima semua kritik tanpa memeriksa dasarnya.

Ketiga, sebagian kontrol merupakan aturan yang harus diikuti agen, bukan jaminan bahwa sistem selalu mematuhinya.

Keempat, beberapa pemeriksaan bersifat opsional dan sebagian menggunakan penilaian AI. Hasil verifikasi tetap punya batas.

Kembali ke angka di awal: 21 dari 68 referensi. Angka itu berasal dari audit terpisah terhadap contoh paper pada Maret 2026 yang menggunakan versi ARS lebih lama. Dokumentasi terbaru menyatakan performa versi sekarang belum diukur ulang pada paper yang sama.

Jadi, angka tersebut bukan bukti bahwa versi terbaru memiliki tingkat kesalahan yang sama. Tapi juga bukan alasan untuk menganggap masalah referensi sudah selesai.

## 10. Cara memeriksa referensi sendiri

Layar: Tiga langkah: buka DOI, cocokkan metadata, baca isi sumber.

Apa pun AI yang kamu gunakan, lakukan tiga pemeriksaan.

Pertama, buka DOI atau tautan artikel. Kalau tidak tersedia, cari judulnya secara persis melalui database akademik atau Google Scholar.

Kedua, cocokkan judul, penulis, tahun, nama jurnal, dan DOI.

Ketiga, baca bagian artikel yang mendukung klaimmu. Pastikan sumber itu memang menyatakan hal yang kamu tulis, bukan sekadar membahas topik yang mirip.

Artikel yang benar-benar ada pun belum tentu mendukung interpretasimu.

Pada akhirnya, nama yang tercantum sebagai penulis adalah namamu, bukan nama Claude.

## 11. Lisensi dan etika penggunaan

Layar: **CC BY-NC 4.0**. Tiga kata: atribusi, nonkomersial, adaptasi.

ARS menggunakan lisensi Creative Commons Attribution-NonCommercial 4.0.

Artinya, kamu boleh membagikan dan mengadaptasi materi dengan memberikan atribusi yang sesuai. Tetapi kamu tidak boleh menggunakan materi berlisensi tersebut untuk tujuan komersial.

Cek juga kebijakan kampus atau jurnal tentang penggunaan AI. Jangan gunakan tool ini untuk menyamarkan kontribusi AI. Dokumentasinya justru mendorong transparansi dan menyediakan bantuan untuk menyusun pernyataan penggunaan AI.

## 12. Penutup

Layar: Dua kolom: **Cocok untuk** dan **Belum perlu**. Akhiri dengan halaman repositori.

Jadi, apakah Academic Research Skills layak dicoba?

Tool ini menarik kalau kamu sedang menyusun artikel ilmiah, melakukan tinjauan literatur, mempersiapkan revisi, atau membutuhkan alur kerja riset yang lebih terstruktur.

Tapi kalau kebutuhanmu hanya mencari satu referensi, merangkum jurnal, atau memperbaiki satu paragraf, mungkin kamu belum membutuhkan seluruh pipeline.

Ingat, banyaknya agent, tahap pemeriksaan, atau reviewer AI tidak otomatis membuat penelitian menjadi benar.

Gunakan AI untuk membantu proses berpikir dan pekerjaan teknis. Tapi keputusan akademik, validitas data, dan tanggung jawab atas isi penelitian tetap ada di tangan peneliti.

Repositorinya sudah aku cantumkan di deskripsi. Subscribe NotYourLecture untuk pembahasan tools AI dan riset akademik lainnya. Tulis juga di komentar: bagian mana dari proses penelitian yang paling ingin kamu bantu dengan AI?

---

# C. Sumber klaim dan verifikasi

Sumber utama:
- Repositori: https://github.com/Imbad0202/academic-research-skills
- README: https://github.com/Imbad0202/academic-research-skills/blob/main/README.md
- Setup: https://github.com/Imbad0202/academic-research-skills/blob/main/docs/SETUP.md
- Performance & cost: https://github.com/Imbad0202/academic-research-skills/blob/main/docs/PERFORMANCE.md
- License: https://github.com/Imbad0202/academic-research-skills/blob/main/LICENSE
- Architecture: https://github.com/Imbad0202/academic-research-skills/blob/main/docs/ARCHITECTURE.md

Poin yang perlu dicocokkan lagi jika repositori berubah:
- Versi plugin dan daftar skill.
- Langkah dan menu instalasi pada Claude.ai/Desktop.
- Prasyarat Claude Code.
- Estimasi biaya dan harga API yang menjadi acuannya.
- Status kontrol yang aktif pada masing-masing kanal instalasi.

**Batas audit:** Naskah ini telah dicocokkan dengan dokumentasi repositori yang tersedia pada 24 Desember 2026. Fitur belum dijalankan langsung dalam sesi ini. Karena itu, naskah tidak mengklaim telah menguji output, kualitas reviewer, akurasi screening, atau keberhasilan instalasi.

---

# D. Deskripsi YouTube

Academic Research Skills adalah kumpulan lima skill untuk Claude yang membantu proses riset akademik: mulai dari mencari literatur, menyusun paper, melakukan review, sampai screening artikel untuk systematic review.

Di video ini kita membahas fitur, alur kerja, cara instalasi, estimasi biaya, dan keterbatasannya.

**Repositori:**  
https://github.com/Imbad0202/academic-research-skills

**Claude Code:**
```bash
/plugin marketplace add Imbad0202/academic-research-skills
/plugin install academic-research-skills
```

Mulai dengan:
```text
/ars-plan
```

Catatan:
- Skill dapat diakses gratis, tetapi penggunaannya tetap membutuhkan resource Claude/API.
- Biaya API yang disebutkan adalah estimasi dokumentasi, bukan tarif tetap.
- Periksa kembali kompatibilitas dan langkah instalasi pada dokumentasi resmi repositori.
- Pastikan penggunaan AI sesuai kebijakan kampus atau jurnal.

Based on Academic Research Skills by Cheng-I Wu.  
https://github.com/Imbad0202/academic-research-skills

Channel ini tidak berafiliasi dengan Anthropic maupun pembuat Academic Research Skills.
