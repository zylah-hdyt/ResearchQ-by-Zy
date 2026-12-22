# Prompt Manus: Voice Over (copy semua di bawah garis)

---
Buat voice over (VO) bahasa Indonesia untuk video TikTok vertikal 60 detik. Hanya narasi: tanpa musik, tanpa efek suara.

SUARA & GAYA
- Suara COWOK, Indonesia natural, hangat, percaya diri, seperti kreator edukasi riset menjelaskan ke teman. Bukan suara iklan, bukan terlalu formal.
- Kecepatan sedang-cepat (sekitar 2,7 kata/detik), energi naik sedikit di kalimat pembuka dan CTA. Jeda napas pendek (0,2-0,3 dtk) antar kalimat, jangan ada hening lebih dari 0,4 dtk.
- Kata pertama mulai di bawah 0,3 detik dari awal file.

NASKAH (bacakan persis, jangan ubah atau tambah kata)
[S1] Ada satu skill yang berguna banget untuk riset, dan ini gratis!
[S2] Namanya Academic Research Skills, udah dibintangin 61 ribu orang di GitHub. Alurnya: riset, nulis, review, revisi, sampai finalisasi.
[S3] Isinya lima skill: Deep Research, Academic Paper, Reviewer, Pipeline, dan SR-Screener.
[S4] Bukan autopilot. AI-nya copilot, tiap tahap minta konfirmasi kamu. Ada pengecekan referensi juga.
[S5] Cara dapetinnya gampang. Open Google: Cukup Ketik Academic Research Skills GitHub. Bisa dari HP or Laptop kamu!
[S6] Salin link repo-nya, tempel ke Claude Code atau Claude chat kamu, terus minta Claude pasang skill-nya.
[S7] Setelah terinstall kamu Tinggal pencet Save skill dan skill akan tersimpan langsung di Claude kamu.
[S8] Faktanya ini nggak harus Claude berbayar. Akun gratis juga bisa!
[S9] Save video ini dan follow akun ini biar kamu dapat update menarik soal AI research lainnya.

PELAFALAN
- GitHub = "git-hab". Claude = "klod". Claude Code = "klod kod". Copilot = "ko-pailot". Autopilot = "oto-pailot".
- "Academic Research Skills", "Deep Research", "Academic Paper", "Reviewer", "Pipeline", "SR-Screener", "README" dibaca aksen Inggris natural ("rid-mi" untuk README).
- "61 ribu" = "enam puluh satu ribu". "Google" = "gugel".

OUTPUT YANG SAYA BUTUHKAN
1. Satu file utuh: vo_full.wav (48 kHz, 16-bit) dan vo_full.mp3 (192 kbps).
2. Per segmen: vo_S1.wav ... vo_S9.wav (tanpa hening di awal/akhir lebih dari 0,15 dtk).
3. Timing kata: vo_words.json berisi [{"word","start_s","end_s"}] untuk tiap kata, dan vo_segments.json berisi start_s/end_s tiap segmen S1-S9. Kalau tidak bisa akurat, tulis jelas "estimasi".
4. Loudness: -14 LUFS terintegrasi, true peak maksimal -1 dBTP, tanpa clipping.
5. Total durasi 48-56 detik (video 60 detik, sisanya untuk kartu follow). Jika lebih dari 56 detik, percepat sedikit, jangan potong kata.
6. Laporkan: durasi total, durasi tiap segmen, dan jumlah kata.

Jangan tambah kata, jangan ubah naskah, jangan beri musik latar.
---
