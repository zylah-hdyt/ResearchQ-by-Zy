# Audit promo-yt1 v3 vs referensi New_Style.mp4

Ini audit versi sebelum koreksi (31 dtk) terhadap referensi asli (70 dtk, 1080x1920, 60 fps).

Cara ukur:
- Contact sheet referensi per 1 dtk (0-36 dtk).
- Filmstrip 15 fps di 7 transisi referensi.
- Sinyal gerak dihitung per frame: beda rata-rata antar-frame dalam skala abu-abu 90x160.
- Analisis audio: transien pita tinggi dan persentil level per 100 ms.

## Angka kunci

| Metrik | Referensi | Kita (sebelum) | Kita (sesudah) |
|---|---|---|---|
| Gerak rata-rata per frame | 1.65 | 0.62 | 1.19 |
| Frame yang bergerak (>0.5) | 50% | 29% | 51% |
| Event perubahan besar | 36 / 70 dtk (1 per 1.9 dtk) | 9 / 31 dtk | 17 / 31 dtk |
| Level lantai audio p5 / p20 | -41 / -24 dBFS | -62 / -33 dBFS | -36 / -30 dBFS |
| Rasio energi pita tinggi | 0.255 | 0.178 | 0.179 |
| Background (tengah / tepi) | #FDFDFD / #F1F0F5 (sejuk) | #FAFAFA / #E6E5E7 (lebih gelap, netral) | #FDFDFD / #ECECF1 |

Catatan: kepadatan transien SFX sudah setara (0.61/dtk vs 0.58/dtk), jadi jumlah SFX tidak diubah.

## Ketidaksesuaian dan koreksi

**1. Transition behavior**
- Kita: setiap pergantian scene di 3.15, 4.65, 6.65, 10.85, 13.65, 15.15, 16.55, 20.15, 24.25, 27.6.
- Referensi: 7.4-7.8 (dashboard turun + mengecil + motion blur vertikal), 28.8-29.2 (seluruh layout whip ke atas dengan blur arah), 11.4-11.6 (kartu "viral" push ke kamera lalu larut).
- Beda: kita pakai blur bulat 0.22 dtk dan opacity turun ke 40%, lalu hard cut ke background kosong. Elemen baru baru naik setelahnya, jadi ada 1-3 frame kosong (QA 4.70 dtk kosong). Referensi tidak pernah kosong: layer lama keluar sambil layer baru masuk (overlap), dengan blur searah gerak.
- Kenapa belum sesuai: blur bulat + fade terbaca sebagai "dissolve". Bahasa referensi adalah whip berarah.
- Koreksi (sudah dikerjakan):
  - Layer scene lama dirender terus selama 0.3 dtk. Gerakannya translateY ±520 px dan scale 0.92, dengan blur Gaussian vertikal (SVG `stdDeviation 0 38`).
  - Layer baru masuk dari arah berlawanan (±360 px) dengan blur vertikal yang menghilang dalam 0.4 dtk.
  - Arah selang-seling up/down. Mode `zoom` (push 1.4x + blur + fade) dipakai di 6.65 dan 24.25, meniru 11.4 dtk.
  - Whoosh dipindah ke -0.06 dtk sebelum whip.

**2. Shot duration / cutting rhythm**
- Kita: scene "Cara akses" 13.65-15.15 (1.5 dtk), "Pilih model" 15.15-16.55 (1.4 dtk), "Video ini" 3.15-4.65 (1.5 dtk). Setiap scene di-reset total.
- Referensi: satu hero bertahan 3-8 dtk dan isinya berganti di dalamnya. Dashboard 0-7.6 dtk. "YouTube Agent Skills" → "11" → daftar skill di 11.5-19.5 (label tetap, angka muncul, lalu daftar).
- Beda: kita memotong tiap kalimat VO jadi scene baru, jadi ritmenya patah-patah dan tidak ada kontinuitas elemen.
- Koreksi (sudah dikerjakan):
  - 13.65-20.15 digabung jadi satu hero 6.5 dtk.
  - Slot headline tetap di posisi yang sama. Isinya bergantian Cara akses → Pilih model → Fitur penting lewat `until` dengan exit naik + blur, overlap 0.15 dtk dengan elemen berikutnya.
  - Kamera me-reframe di tiap pergantian.
  - Ketukan pendek 3.15-4.65 dipertahankan sebagai ketukan tipografi (setara "crazy" di 8.0-8.9).

**3. Camera movement**
- Kita: semua scene (0-27.6) pakai push linear seragam 1.0→1.035.
- Referensi: 1.0-2.3 zoom ke angka subscriber (kotak highlight), 3.0-4.5 kamera turun ke composer chat, 4.5-6 push mengikuti kursor, lalu pull-out lagi.
- Beda: kamera kita tidak punya tujuan. Pergerakan 3.5% praktis tidak terlihat.
- Kenapa belum sesuai: referensi memakai kamera untuk menunjuk elemen yang sedang dibicarakan.
- Koreksi (sudah dikerjakan): keyframe kamera per scene (`cam:[[t,scale,dy]]`, easing cubic).
  - Hook: push ke chat yang sedang mengetik (1.1→2.9 dtk, 1.0→1.08).
  - Daftar: drift ke item aktif.
  - Countdown: pull-out 1.06→1.0.
  - Thumbnail: pull-out dari 1.08.
  - Default kalau tidak ada keyframe: 6%.

**4. Camera framing**
- Kita: di 6.65-10.85, 20.15-24.25 dan 13.65-15.15, konten berhenti di y≈900-1000. Ruang 1000-1650 kosong, caption menempel di bawah.
- Referensi: hero mengisi y≈15-75% (0-8 dtk, 23-29 dtk), caption langsung di bawah hero.
- Koreksi (sudah dikerjakan):
  - Hero dipindah ke 300-1250.
  - Caption naik ke y 1330, dengan subtitle English di bawahnya (lihat poin 9).

**5. Typography animation**
- Kita: semua headline 0-27.6 pakai animasi yang sama, per-kata naik + blur.
- Referensi:
  - 8.0-8.9: huruf per huruf jatuh dengan rotasi dan overshoot ("crazy").
  - 22.0-22.4: "FREE" slam (skala besar → normal).
  - 14.9-15.2: tile "11" masuk dari blur + skala turun.
- Beda: referensi punya kosakata animasi berbeda per jenis kata. Kita monoton.
- Koreksi (sudah dikerjakan):
  - `letters:true`: huruf jatuh -150 px dengan rotasi ±27°, stagger 0.035-0.07 dtk. Dipakai di "Video ini buat lo." (3.2) dan "pelan-pelan." (20.25; stagger lambat sesuai makna kata).
  - Tile angka sekarang slam-in (skala 1.3→1, 0.12 dtk).

**6. Motion graphics (angka)**
- Kita: 10.85-13.65, tile "0" statis.
- Referensi: 20.0-21.8 counter $3,73x → $0 berputar dengan blur odometer, 24-26 counter 10→21.
- Koreksi (sudah dikerjakan): countdown 99→0 yang mendarat tepat di kata "nol", dengan blur vertikal selama hitungan.

**7. Color treatment**
- Kita: background tepi #E6E5E7 / #DFDEE0, lebih gelap ±12 level dan agak hangat.
- Referensi: tepi #F1F0F5, bawah #ECEDF2, sedikit biru (B +4-6).
- Koreksi (sudah dikerjakan): gradient #FDFDFD → #F4F3F7 → #ECECF1, dan shadow kartu dikurangi (alpha .16 → .10).

**8. Sound design**
- Kita: di semua jeda VO (mis. 2.7-3.4, 4.3-4.8, 23.7-24.4) audio turun ke -62 dBFS (hening).
- Referensi: lantai -41 dBFS di jeda dan p20 -24 dBFS, jadi ada bed musik tipis terus-menerus.
- Koreksi (sudah dikerjakan):
  - Bed musik sintetis orisinal (`engine/ed/music.py`, 112 bpm, pulse → outro di 27.4) di -19 dB dengan sidechain ducking ke VO.
  - Lantai sekarang -36 dBFS.
  - Rasio pita tinggi masih lebih rendah (0.18 vs 0.26). Referensi lebih "airy", dan ini belum dikoreksi supaya tidak menambah efek baru.

**9. Penempatan subtitle**
- Kita (versi sebelumnya): baris English di dalam pill caption di y 1650-1760. Zona ini tertutup teks caption/UI platform.
- Referensi: caption di y≈1560-1600. Referensi tidak punya baris kedua.
- Koreksi (sudah dikerjakan): pill caption di y 1330 dan baris English polos (abu gelap, 30 px) tepat di bawahnya. Keduanya di atas zona UI platform dan tidak lagi bertumpuk dengan maskot.

**10. Overall visual pacing**
- Gerak rata-rata naik dari 0.62 ke 1.19 (referensi 1.65).
- Frame bergerak naik dari 29% ke 51% (referensi 50%).
- Sisa selisih: referensi punya lebih banyak mikro-ketukan di dalam hero (angka naik di dashboard 5-7 dtk, chip "Script written"), sedangkan kita tidak punya data UI sebanyak itu.

## Yang tidak diubah (dan kenapa)

- Kepadatan SFX: sudah setara.
- Gaya caption pill dan aksen serif biru: sudah sesuai.
- Maskot dan end card Follow/Save: permintaan user, tidak ada di referensi.
