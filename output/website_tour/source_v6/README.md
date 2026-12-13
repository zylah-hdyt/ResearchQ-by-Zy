# Brand film v6

Perubahan dari v5 (masukan: latar jangan cream, perlu efek bercerita, akhir tanpa link):
- Latar putih kebiruan (#F5F7FC). Aksen biru situs (#2453E8), oranye hanya untuk titik brand dan sorotan tombol.
- Cerita dengan tokoh maskot ResearchQ (pose asli dari Studio Pack, tidak diubah): bingung, kesal, angkat bahu, lalu dapat ide. Pose berganti mengikuti VO.
- Efek suasana: bagian masalah lebih redup (vignette + warna diredam), kamera bergoyang di "mudah." dan "diselesaikan.", sinar cahaya saat "satu ekosistem?", partikel bokeh.
- Web full layar dari v5 (whip-pan, zoom ke detail, teks VO kinetik). Maskot muncul acung jempol di "proses yang tepat."
- Penutup: logo dan tagline, lalu screenshot Linktree (`img/linktree.jpg`, dipotong tanpa bar URL dan tanpa ikon Linktree) dengan teks "Klik link di bio / Pilih Product & Service", animasi tap di tombol Product & Service, dan maskot menunjuk. Tidak ada link yang ditampilkan.
- Render: `python3 patch6.py` (dari video5.html) menghasilkan video6.html; `VH=video6.html FD=frames6 node recp.js 0 1590`. Audio `python3 audio6.py`, -14.4 LUFS.
