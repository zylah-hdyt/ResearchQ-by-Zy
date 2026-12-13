# ResearchQ Brand Film v9 — source

Perubahan dari v8 (permintaan: latar jangan gelap):
- Latar putih lebih terang (#FCFDFF), gradasi biru dan titik-titik dibuat lebih tipis.
- Vignette gelap dan efek desaturasi (mood) dihapus.
- Scrim teks selalu terang (tidak pernah gelap).
- Bagian web yang gelap diganti halaman web yang terang:
  - "Inilah ResearchQ": hero "Research shouldn't be complicated." (rec/home 36–64)
  - "Menghadirkan 44 AI Research Skills": kartu "AI Research Intelligence — 44 Claude Skill" (rec/home 312–336)
  - "dan mentoring": halaman "Booking bimbingan online, satu lawan satu." (rec/booking 4)
  - "Karena setiap penelitian...": daftar lima tahap (rec/olah 982–1016), tanpa blok harga gelap
- Fade awal/akhir ke putih, bukan hitam.

`patch9.py` membuat `video9.html` dari `video8.html` (lihat `source_v8/`). Audio sama dengan v8 (`source_v8/audio8.py`).
