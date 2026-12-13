# Brand film v5 (gaya iklan)

- Latar cream brand (#F2EFE9) dengan aksen oranye (#EE6A1F). Judul Plus Jakarta Sans 800, kata kunci Instrument Serif italic oranye. Watermark "ResearchQ" + titik oranye di kiri bawah sepanjang video.
- 0–25.6 dtk: cerita dengan ikon 3D (Microsoft Fluent Emoji 3D, lisensi MIT, folder `ico/`). Satu kamera bergerak terus (pan/zoom + motion blur), tanpa cut.
- 25–46 dtk: rekaman website asli tampil full layar (tanpa mockup HP). Masuk lewat transisi lingkaran dari adegan ekosistem. Antarhalaman memakai whip-pan dengan motion blur terarah, ada zoom halus ke detail (template, tombol konsultasi, Premium Mentoring) dengan sorotan oranye, dan kilau tipis tiap halaman baru. Teks VO kinetik tampil di bagian bawah di atas scrim lembut (gelap saat intro situs yang gelap).
- `video5_phone_draft.html` = draf sebelumnya dengan mockup HP (tidak dipakai).
- 45.2 dtk ke akhir: lingkaran cream menutup web, lalu logo, "ResearchQ", tagline, CTA, dan pill URL.
- Judul di layar = kalimat VO, muncul kata per kata sesuai waktu ucapan dan tetap di tengah.
- Render: `VH=video5.html FD=frames5 node recp.js 0 1590` (frame rekaman `rec/<clip>/NNNN.jpg` dibuat dengan `node screc.js <clip>`).
- Audio: `python3 audio5.py` (SFX dari Studio Pack), dimix sekitar 16 dB di bawah VO, lalu loudnorm, hasilnya -14.4 LUFS dan puncak -1.0 dBFS.
