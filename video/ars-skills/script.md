# G1 SCRIPT v2: ars-skills (60 s) — revisi 18 Des 2026

Perubahan v2: install = salin link lalu tempel ke Claude Code / Claude chat; cara cari di Google (bisa dari HP); akun gratis juga bisa; suara VO cowok. Install README (2 baris) turun jadi "cara manual".

| # | start s | VO | caption chunks | capture | scene type | mascot |
|---|---|---|---|---|---|---|
| 1 | 0.0 | Skill AI gratis buat riset ini udah dibintangin 61 ribu orang di GitHub. | "Skill AI riset **GRATIS**" / "**61 ribu** bintang" | cap01b (repo header, ring di Star) | hook | m_think |
| 2 | 4.0 | Namanya Academic Research Skills. Alurnya: riset, nulis, review, revisi, sampai finalisasi. | "Academic Research Skills" / "riset > nulis > review" / "> revisi > finalisasi" | cap01b + bullets sintetis | bullet list | - |
| 3 | 9.0 | Isinya lima skill: Deep Research, Academic Paper, Reviewer, Pipeline, dan SR-Screener. | "**5 skill** dalam 1 paket" / "Deep Research, Paper" / "Reviewer, Pipeline" / "SR-Screener" | cap04_features | single card | - |
| 4 | 14.0 | Bukan autopilot. AI-nya copilot, tiap tahap minta konfirmasi kamu. Ada pengecekan referensi juga. | "Bukan **autopilot**" / "AI = **copilot**" / "Tiap tahap **konfirmasi**" / "Cek referensi" | cap07_copilot_quote | bullet list (check) | n_idea |
| 5 | 20.0 | Cara dapetinnya gampang. Cari di Google: Academic Research Skills GitHub. Bisa dari HP juga. | "**Cari di Google**" / "Academic Research Skills GitHub" / "Bisa dari **HP**" | PENDING: screenshot Google di HP kamu | single card (portrait di tengah) | - |
| 6 | 27.0 | Terus salin link repo-nya, tempel ke Claude Code atau Claude chat kamu, lalu minta Claude pasang skill-nya. | "**Salin** link repo" / "**Tempel** ke Claude" / "Claude Code / Claude chat" / "Minta Claude **pasang**" | PENDING (opsional): rekaman tempel link ke Claude. Tanpa itu: kartu URL (teks) + logo Claude | paste-link | - |
| 7 | 35.0 | Mau manual? Dua baris perintah ada di README. | "Mau **manual**?" / "**2 baris** di README" | cap02_install30 (README asli) | single card + highlight | - |
| 8 | 39.0 | Dan nggak harus Claude berbayar. Akun gratis juga bisa lewat upload skill di Claude chat, cuma fiturnya lebih ringan. Paling lengkap tetap di Claude Code. | "Nggak harus **berbayar**" / "Akun **gratis** juga bisa" / "Upload skill di Claude chat" / "Paling lengkap: Claude Code" | cap08 (SETUP.md Method 4a, asli) | single card | - |
| 9 | 49.0 | Save video ini dan follow akun ini biar kamu dapat update menarik soal AI research lainnya. | "**Save** video ini" / "**Follow** akun ini" / "Update **AI research**" | props CTA sintetis | CTA | n_wink |
| 10 | 57.0 | (ujung VO) | kartu follow: TikTok, YouTube, Instagram + @researchq.id | video/assets/logos | follow | - |

~128 kata VO (~48 s bicara + jeda) dalam 60 s. Mascot 3 beat (1, 4, 9).

## Claims to verify
1. 61 ribu bintang: halaman repo 61.1k (18 Des 2026), cek ulang saat render.
2. Lima skill + Reviewer + Pipeline 10 tahap: README "Features at a glance".
3. Install via plugin (2 baris) tetap benar (README Quick install, v3.7.0+).
4. **Salin link, tempel ke Claude Code**: README tidak menulis cara ini. Yang tertulis: Claude Code = plugin 2 baris, atau clone + salin folder skill ke `.claude/skills` (Method 1). Claude Code memang bisa menjalankan clone/salin kalau diminta, tapi saya belum mengujinya. Tolong kamu coba sekali di laptop sebelum rekam.
5. **Tempel link ke Claude chat**: README tidak mendokumentasikan jalur ini. Yang tertulis untuk chat: (a) akun berbayar: Customize > Plugins > Add marketplace dari repo; (b) Project + GitHub connector hanya untuk BACA repo, bukan install skill; (c) upload zip skill (Method 4a). Menempel link biasa kemungkinan hanya membuat Claude membaca halamannya. Perlu kamu uji.
6. **Akun gratis**: SETUP.md Method 4a, mengutip Anthropic: Custom Skills tersedia di Free, Pro, Max, Team, Enterprise; wajib aktifkan code execution di Settings > Capabilities. Repo menyebut upload skill "not recommended for this suite": tiap skill jalan sendiri tanpa agent, command, dan hook ARS (jadi lebih ringan). Claude Code sendiri butuh ANTHROPIC_API_KEY (README), jadi bukan jalur gratis. Cek di akun gratis kamu bahwa menu Customize > Skills muncul.
7. **Cari di Google**: pencarian saya dengan "Academic Research Skills GitHub" tidak menaruh repo asli di urutan atas (hasil teratas mirror GitCode dan repo lain). Hasil Google bisa beda. Pakai screenshot Google dari HP kamu sendiri; kalau repo asli tidak di atas, ganti query jadi "Imbad0202 academic-research-skills".
8. Lisensi CC BY-NC 4.0: review/promosi OK, jangan bundel ke produk berbayar. Showcase README = catatan Maret 2026, tidak dipakai.

## Yang saya butuh dari kamu
- A. Screenshot hasil Google "Academic Research Skills GitHub" dari HP (portrait, repo asli terlihat).
- B. (Opsional, disarankan) Rekaman layar 8-10 dtk: tempel link repo ke Claude Code atau chat. Tanpa itu beat 6 pakai kartu teks + logo Claude, tanpa UI Claude.
- C. Handle @researchq.id benar?
