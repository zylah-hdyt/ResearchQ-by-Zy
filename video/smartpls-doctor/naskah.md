# Naskah: SmartPLS Doctor (NotYourLecture)

Judul kerja: Output SmartPLS Bermasalah? Skill Claude Ini Bantu Diagnosa
Susunan A (dipilih): skill dijelaskan dulu, baru contoh. Sekitar 770 kata, perkiraan 5-6 menit, tergantung kecepatan baca.
Angka contoh adalah data ilustrasi, bukan dari penelitian nyata.

## 1. Skill ini apa
[Layar: tabel output penuh angka merah, lalu berubah jadi daftar diagnosa]

Kamu sudah olah data di SmartPLS, angkanya keluar semua, tapi ada yang merah. Atau nggak merah, tapi kamu nggak yakin itu aman.

Di video ini aku kenalkan SmartPLS Doctor. Ini skill untuk Claude. Skill itu sederhananya berkas berisi panduan kerja, yang dibaca Claude sebelum menjawab. Dengan skill ini, Claude diarahkan bekerja seperti konsultan SmartPLS.

Kamu kasih angkanya, atau upload tangkapan layarnya. Claude bilang apa yang bermasalah, berapa nilai yang seharusnya, kenapa bisa begitu, apa yang bisa kamu lakukan, dan acuannya dari mana.

## 2. Apa saja yang bisa dicek
[Layar: peta empat area, menyala satu per satu]

Cakupannya ada empat.

Pertama, outer model, yaitu cara konstruk diukur. Di sini ada loading factor, AVE, composite reliability, HTMT, dan juga indikator formatif.

Kedua, inner model, yaitu hubungan antar konstruk. Ada R square, f square, path coefficient, dan hasil bootstrapping.

Ketiga, analisis lanjutan. Mediasi, moderasi, perbandingan antar kelompok, dan importance performance map.

Keempat, persiapan presentasi hasil. Ada daftar periksa, dan latihan menjawab pertanyaan metodologi.

Ada beberapa aturan yang membuatnya beda dari sekadar tanya biasa. Sebelum menilai, ia memastikan dulu indikatormu reflektif atau formatif, karena kriterianya berbeda. Kalau angka di gambar nggak terbaca, ia diminta bertanya, bukan menebak. Ia juga dilarang mengarang nomor halaman atau DOI. Dan kalau outer model masih bermasalah, inner model jangan dibaca dulu.

## 3. Cara pasang
[Layar: claude.ai, Settings, Skills, upload]

Cara pasangnya singkat. Buka claude.ai lewat browser di laptop. Klik nama akunmu, masuk ke Settings, lalu pilih Skills. Klik tambah, pilih upload, lalu masukkan berkas SmartPLS Doctor.

Setelah itu buka chat baru, dan tulis kebutuhanmu seperti biasa. Nggak perlu mengetik instruksi panjang lagi.

## 4. Contoh pertama: AVE nggak lolos
[Layar: chat Claude, lima loading, AVE 0,468]

Sekarang contohnya. Angka di sini data ilustrasi.

Ada satu konstruk reflektif dengan lima item. Loading-nya 0,78, 0,76, 0,72, 0,70, dan 0,38. AVE-nya 0,468, padahal batasnya minimal 0,50.

[Layar: kuadrat tiap loading dijumlahkan]

AVE itu gampang dihitung. Setiap loading dikuadratkan, dijumlahkan, lalu dibagi jumlah item. Jumlah kuadratnya sekitar 2,34, dibagi lima, hasilnya 0,468. Artinya konstruk ini menjelaskan kurang dari separuh variasi item-itemnya.

[Layar: diagnosa, item 0,38 disorot]

Diagnosanya menunjuk item kelima. Loading 0,38 itu di bawah 0,40, jadi item ini kandidat kuat untuk dihapus.

[Layar: item dihapus, AVE naik ke 0,549]

Setelah item itu dikeluarkan dan model dihitung ulang, rumusnya tinggal empat item. AVE naik jadi 0,549. Lolos.

Tapi jangan asal hapus. Baca dulu isi pertanyaannya. Kalau item itu mewakili bagian penting dari konsepmu, kamu perlu alasan yang jelas, dan penghapusannya harus dilaporkan. Sisakan juga minimal tiga item.

## 5. Contoh kedua: hipotesis ditolak
[Layar: path 0,082, t 1,21, p 0,226]

Contoh kedua. Path coefficient 0,082, t statistik 1,21, p value 0,226. Hipotesisnya nggak didukung.

Banyak orang langsung panik dan ganti-ganti item sampai signifikan. Itu cara yang salah.

[Layar: urutan pengecekan]

Diagnosanya berurutan. Cek dulu outer model, karena pengukuran yang lemah bikin hasil struktural nggak bisa dipercaya. Lalu cek apakah jumlah sampelmu memang cukup, idealnya lewat analisis power. Pastikan juga bootstrapping-nya memadai, minimal lima ribu subsampel.

Menambah subsampel cuma membuat hasilnya lebih stabil, bukan alat untuk mengejar signifikan.

Kalau semuanya sudah benar dan tetap nggak signifikan, itu temuan yang sah. Laporkan apa adanya, lalu bahas kemungkinan penyebabnya dengan dukungan literatur.

## 6. Contoh ketiga: kenapa bukan AMOS
[Layar: dua jalur, PLS-SEM dan CB-SEM]

Contoh ketiga bukan soal angka. Pertanyaannya, kenapa pakai PLS-SEM, bukan AMOS?

Jawaban "karena lebih gampang" gampang sekali dipatahkan.

Skill ini membantu menyusun jawaban dari ciri penelitianmu. Misalnya tujuanmu memprediksi, bukan mengonfirmasi teori yang sudah mapan. Modelmu rumit dengan banyak konstruk. Ada indikator formatif. Atau datanya nggak berdistribusi normal. Pilih yang memang sesuai, jangan semuanya. Sampel kecil saja juga bukan alasan yang kuat.

## 7. Batasannya, dan cara dapatnya
[Layar: tiga batasan]

Ada batasnya, dan ini penting.

Skill ini nggak menjalankan SmartPLS. Kamu tetap yang menghitung.

Jawaban AI bisa salah. Cocokkan angkanya dengan output aslimu, dan cek sumbernya sebelum kamu kutip.

Dan menu SmartPLS berbeda antar versi. Contohnya, di SmartPLS 4, blindfolding untuk Q square sudah dihapus. Gantinya PLSpredict dan CVPAT. Jadi sebutkan versi yang kamu pakai waktu bertanya.

[Layar: urutan cek, lalu ajakan]

Urutan sederhananya: cek tipe indikator, bereskan outer model, baru baca inner model.

SmartPLS Doctor adalah bagian dari ResearchQ Skills Library. Link-nya ada di deskripsi. Kalau kamu punya output yang bikin bingung, tulis di komentar. Sampai ketemu di video berikutnya.
