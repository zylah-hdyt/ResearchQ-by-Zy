# Claude Skills vs Prompt: Stop Ngetik Instruksi yang Sama!

Channel NotYourLecture. Target 10 menit. Teks thumbnail: WHAT A SKILL!

## 0:00-0:40 | Hook
VISUAL: Layar dibelah dua. Kiri: prompt panjang diketik. Kanan: satu kalimat "Rangkum laporan ini", hasilnya langsung rapi. Judul besar "Prompt vs Skills".
VO:
Kamu masih ngetik prompt sepanjang ini tiap buka chat baru? Jelasin formatnya, gaya bahasanya, apa yang nggak boleh, terus besok ngulang lagi dari awal.
Sekarang liat layar sebelah kanan. Tugasnya sama, tapi aku cuma ngetik satu kalimat: rangkum laporan ini. Formatnya keluar sesuai aturanku, karena aturannya udah disimpan di sebuah skill.
Di video ini aku jelasin apa itu Claude Skills, bedanya sama prompt biasa, beneran lebih hemat token atau nggak, dan dari mana kamu bisa dapetin skill.

## 0:40-2:00 | Memahami Prompt
VISUAL: Kotak chat Claude asli. Empat bagian prompt muncul satu per satu: konteks, tugas, format, batasan. Lalu chat baru yang kosong.
VO:
Kita mulai dari yang paling kamu kenal: prompt. Prompt itu instruksi yang kamu ketik ke Claude pakai bahasa biasa. Misalnya, ringkas artikel ini, atau bikinin email ke atasan buat minta cuti. Claude baca instruksi kamu, ditambah semua yang ada di obrolan itu, lalu jawab.
Makin jelas prompt kamu, makin pas hasilnya. Prompt yang bagus biasanya punya empat hal. Pertama, konteks: kamu siapa dan ini buat apa. Kedua, tugasnya apa. Ketiga, format hasil yang kamu mau. Keempat, batasan, misalnya jangan lebih dari satu halaman, atau jangan pakai istilah teknis.
Prompt-nya sendiri nggak salah. Masalahnya, instruksi yang kamu ketik itu hidupnya di obrolan itu aja. Buka obrolan baru, kamu harus jelasin lagi. Lupa nulis satu aturan, hasilnya beda. Akhirnya kamu nyimpen prompt di catatan, copy, paste, edit dikit, ulang lagi.
Claude sebenarnya punya tempat buat instruksi yang lebih awet. Ada custom instructions yang berlaku di semua obrolan, dan ada Project buat satu kerjaan tertentu. Dua-duanya nempel terus sebagai latar belakang. Kalau yang kamu butuh adalah cara kerja untuk satu jenis tugas, yang dipanggil pas perlu aja, di situ skill masuk.

## 2:00-3:20 | Memahami Skills
VISUAL: Folder terbuka jadi file SKILL.md: nama, deskripsi, instruksi. Lalu tiga lapis: nama dan deskripsi, instruksi, file tambahan. Menu Settings asli untuk menyalakan fitur.
VO:
Skill itu, gampangnya, buku panduan yang kamu titipin ke Claude. Bayangin ada anak baru di kantor. Kamu nggak mau jelasin cara bikin laporan setiap hari. Kamu kasih dia satu panduan, dan dia buka panduan itu tiap ada tugas yang cocok.
Secara teknis, skill itu sebuah folder. Yang wajib ada cuma satu file, namanya SKILL titik md. Di bagian paling atas ada dua hal: nama dan deskripsi. Deskripsi ini penting banget, karena dari situ Claude tahu kapan skill ini harus dipakai. Di bawahnya baru instruksi lengkapnya: langkah kerja, format hasil, dan contoh. Kalau perlu, folder itu bisa diisi file tambahan, misalnya template, atau kode buat ngitung.
Cara kerjanya bertahap. Di awal, Claude cuma tahu nama dan deskripsi tiap skill kamu. Begitu permintaan kamu cocok sama salah satunya, baru dia buka instruksi lengkapnya. File tambahan dibuka kalau memang dibutuhin.
Jadi kamu nggak harus nyebut nama skill-nya. Cukup minta tugasnya kayak biasa.
Dan skill bisa dipakai di akun gratis. Syaratnya, fitur Code execution and file creation harus kamu nyalain dulu di Settings.

## 3:20-4:50 | Demo langsung
VISUAL: Rekaman layar asli. Babak 1: tempel prompt panjang dan file. Babak 2: chat baru, cukup upload file dan satu kalimat, buka bagian proses berpikir. Dua hasil berdampingan. Iklan tengah pertama tepat sebelum segmen ini.
VO:
Sekarang kita adu. Tugasnya sama: aku punya laporan beberapa halaman, dan aku mau ringkasannya pakai format tetap. Inti dua kalimat, lima poin penting, tabel angka, hal yang masih perlu dicek, dan langkah berikutnya.
Cara pertama, pakai prompt. Aku masukin semua aturannya: format, urutan, bahasa, dan satu aturan yang paling penting, jangan nambahin angka yang nggak ada di dokumen. Upload laporannya, kirim. Hasilnya keluar, dan hasilnya bisa aja udah bagus.
Sekarang anggap ini besoknya. Ada laporan baru, obrolan baru. Prompt tadi harus aku tempel lagi. Kalau lupa nyimpen, ya ngetik dari nol.
Cara kedua, pakai skill. Instruksi yang sama persis udah aku simpan jadi skill bernama ringkas dokumen. Di obrolan baru, aku cuma upload file, terus ketik: rangkum dokumen ini.
Perhatiin bagian proses berpikirnya. Claude ngecek daftar skill, nemu yang cocok, buka panduannya, baru ngerjain.
Bandingin dua hasilnya. Isinya bisa mirip banget, dan itu wajar, karena instruksinya sama. Bedanya ada di kerjaan kamu: yang satu harus diulang tiap kali, yang satu cukup disiapin sekali di awal.
Tapi ada satu hal yang sering dibilang orang: katanya pakai skill lebih hemat token. Beneran?

## 4:50-6:10 | Perbandingan Token
VISUAL: Dua batang "input" dan "output". Angka dari dokumentasi: sekitar 100 token per skill, di bawah 5.000 token instruksi. Lalu hitungan 20.000 vs 3.000 dengan label "contoh hitungan, bukan hasil ukur".
VO:
Token itu potongan teks yang dibaca dan ditulis Claude. Ada dua jenis. Input token: semua yang masuk, mulai dari pesan kamu, file, sampai instruksi skill. Output token: jawaban yang Claude tulis.
Output dulu. Panjang jawaban ditentuin sama apa yang kamu minta. Ringkasan satu halaman tetap satu halaman, mau aturannya datang dari prompt atau dari skill.
Yang beda ada di input. Menurut dokumentasi Anthropic, skill yang lagi nganggur cuma makan sekitar seratus token, yaitu nama dan deskripsinya. Instruksi lengkapnya, biasanya di bawah lima ribu token, baru dibaca waktu dipakai.
Jujur aja: buat satu tugas di satu obrolan, skill nggak otomatis lebih hemat. Instruksinya tetap dibaca. Totalnya bisa hampir sama dengan nempel prompt, bahkan sedikit lebih, karena Claude perlu buka filenya dulu.
Hematnya kerasa kalau instruksi kamu banyak. Ini contoh hitungan ya, bukan hasil ukur. Kamu punya sepuluh instruksi, masing-masing dua ribu token. Kalau semuanya ditempel terus di custom instructions, tiap obrolan bawa dua puluh ribu token. Kalau dijadiin sepuluh skill, yang selalu dibawa cuma sekitar seribu token, ditambah dua ribu dari satu skill yang lagi dipakai. Totalnya tiga ribu.
Kenapa ini penting? Makin sedikit yang dibawa, makin lega ruang buat dokumen kamu, dan jatah pemakaian kamu nggak kebuang buat aturan yang hari itu nggak kepakai.

## 6:10-7:10 | Built-in Skills
VISUAL: Empat ikon asli Excel, Word, PowerPoint, PDF. Tiap satu: perintah diketik, file jadi, dibuka. Rekaman layar asli.
VO:
Sebelum bikin apa-apa, kamu perlu tahu: beberapa skill udah ada di dalam Claude, buatan Anthropic sendiri. Ada empat.
Excel. Minta tabel anggaran bulanan lengkap dengan rumusnya.
Word. Minta surat atau proposal yang rapi, langsung jadi file dokumen.
PowerPoint. Kasih poin-poin rapat, minta dijadiin slide.
PDF. Minta isi file PDF diambil, beberapa file digabung, atau dibikin dokumen baru.
Kamu nggak perlu pasang atau manggil apa pun. Selama fitur pembuatan file nyala, Claude otomatis pakai skill yang cocok. Contohnya, ketik: buatin presentasi lima slide tentang rencana jualan bulan depan. Hasilnya file yang bisa kamu unduh, bukan cuma teks di chat.
Tetap cek hasilnya. Angka dan rumus di file itu tanggung jawab kamu juga.

## 7:10-8:40 | Mendapatkan Skills
VISUAL: 1) Halaman GitHub anthropics/skills asli. 2) Chat meminta Claude membuat skill, lalu alur berputar: bikin, tes, perbaiki, tes lagi, dengan penanda "makan token". 3) Halaman Claude Skill ResearchQ: tinggal pasang, pakai. Iklan tengah kedua tepat sebelum segmen ini.
VO:
Terus kalau butuh skill di luar itu, dapetnya dari mana? Ada tiga jalan. Yang penting, ambil dari sumber yang jelas.
Pertama, GitHub. Anthropic punya repositori resmi, alamatnya github dot com, garis miring anthropics, garis miring skills. Gratis, dan isinya bisa kamu pelajari. Unduh, ambil satu folder skill, jadiin file ZIP, lalu unggah ke Claude. Tapi nggak semua bidang ada. Skill khusus SPSS, SmartPLS, atau cari judul penelitian, nggak ada di sana.
Kedua, bikin sendiri, dan kamu nggak harus bisa coding. Buka chat, ceritain kerjaan yang sering kamu ulang. Misalnya: bikinin aku skill buat balas komplain pelanggan dengan bahasa yang sopan. Claude nyusun filenya, kamu cek, lalu simpan dan aktifin.
Tapi perlu kamu tahu, versi pertama belum tentu langsung berhasil. Kamu harus tes berkali-kali, perbaiki yang kurang, tes lagi. Tiap putaran itu makan token, dan di akun gratis kamu bisa cepet kena limit.
Ketiga, skill siap pakai. Kalau kebutuhan kamu riset akademik, ada ResearchQ, ini punyaku sendiri. Isinya empat puluh empat Claude Skill, dari cari judul sampai olah data SPSS dan SEM-PLS. Udah aku tes, jadi kamu tinggal pasang dan pakai, nggak perlu uji coba dari nol. Jatah akun gratismu dipakai buat ngerjain tugas, bukan buat ngetes skill. Kalau ada yang kurang, bisa aku update atau sesuaikan. Yang dijual cuma file skill-nya, bukan akun Claude.

## 8:40-9:30 | Kapan menggunakan apa
VISUAL: Dua kolom Prompt dan Skills, contoh muncul satu per satu. Penghitung "1, 2, 3 kali".
VO:
Jadi, kapan pakai yang mana?
Pakai prompt kalau tugasnya sekali aja, masih coba-coba, atau lagi diskusi bolak-balik. Nanya ide liburan, minta dijelasin satu istilah, ngerapiin satu pesan. Nggak perlu skill.
Pakai skill kalau tiga hal ini ketemu: tugasnya berulang, formatnya harus konsisten, dan instruksinya panjang.
Contohnya, laporan mingguan tiap Jumat: skill. Nanya arti satu istilah: prompt. Balas komplain pelanggan tiap hari dengan gaya toko kamu: skill. Minta ide nama usaha sekali: prompt.
Tes paling gampang: kalau kamu udah ngetik instruksi yang sama tiga kali, itu tanda buat dijadiin skill.
Dan dua-duanya bukan lawan. Skill ngatur cara kerjanya, prompt ngasih tahu tugas hari ini.

## 9:30-10:00 | Closing
VISUAL: Dua kalimat rangkuman besar. Kolom komentar. Tombol subscribe dengan bunyi lonceng.
VO:
Rangkumannya gini. Prompt itu instruksi buat sekarang. Skill itu cara kerja yang kamu simpan.
Mulai dari satu aja: ambil prompt yang paling sering kamu copy paste, ubah jadi skill hari ini.
Tulis di komentar, tugas apa yang paling sering kamu ulang. Bisa jadi itu skill yang aku bikin di video berikutnya. Subscribe biar nggak ketinggalan.

## Lampiran A: Prompt panjang untuk demo
Kamu akan meringkas dokumen yang aku unggah. Baca seluruh dokumen dulu. Tulis dengan urutan: (1) Inti, 2 kalimat. (2) Poin penting, 5 poin, masing-masing satu kalimat. (3) Tabel angka penting: angka, artinya, dan halaman asalnya. (4) Hal yang perlu dicek. (5) Langkah berikutnya, maksimal 3. Pakai bahasa Indonesia sehari-hari dan jelaskan istilah teknis. Jangan menambah angka atau klaim yang tidak ada di dokumen, kalau tidak ada tulis "tidak disebut". Maksimal satu halaman.

## Lampiran B: Cek sebelum rekam
- Coba dua babak demo di akun kamu. Kalau hasil atau proses berpikirnya beda dari naskah, ubah kalimatnya.
- Nama menu upload skill beda di tampilan lama dan baru (Customize lalu Skills, atau Plugins). Rekam yang muncul di akun kamu.
- Jumlah skill ResearchQ (44) diambil dari situs ResearchQ tanggal 22 Desember 2026.
- Pakai dokumen yang nggak berisi data pribadi.

## Lampiran C: Sumber
- support.claude.com/en/articles/12512176-what-are-skills
- support.claude.com/en/articles/12512180-use-skills-in-claude
- platform.claude.com/docs/en/agents-and-tools/agent-skills/overview
- claude.com/resources/articles/skills-explained
- github.com/anthropics/skills (daftar skill dicek 22 Desember 2026)
- researchqofficial.netlify.app
