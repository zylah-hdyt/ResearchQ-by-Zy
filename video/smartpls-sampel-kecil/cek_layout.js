// Pakai: node cek_layout.js video.html 30     (video.html harus punya window.render(detik))
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const [file, dur] = process.argv.slice(2);
if (!file || !dur) { console.error('Pakai: node cek_layout.js video.html <durasi_detik>'); process.exit(2); }
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  const jsErr = []; p.on('pageerror', e => jsErr.push(e.message));
  await p.goto('file://' + path.resolve(file) + '?render'); await p.evaluate(() => document.fonts.ready);
  if (!(await p.evaluate(() => typeof window.render === 'function'))) { console.error('GAGAL: window.render(t) tidak ada'); process.exit(1); }
  fs.mkdirSync('cek_frames', { recursive: true });
  const found = new Map(); let prev = new Set(), lastShot = null, still = 0, flat = 0;
  for (let t = 0; t < Number(dur); t += 0.5) {
    await p.evaluate(x => window.render(x), t);
    const issues = await p.evaluate(() => {
      const SAFE = { l: 80, t: 220, r: 920, b: 1470 }, out = [], seen = [];
      const name = el => el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') + ' "' + (el.textContent || el.alt || '').trim().replace(/\s+/g, ' ').slice(0, 30) + '"';
      const chain = el => { const a = []; for (let e = el; e && e !== document.documentElement; e = e.parentElement) a.push(e); return a; };
      const opacity = el => chain(el).reduce((o, e) => { const s = getComputedStyle(e); return s.display === 'none' || s.visibility === 'hidden' ? 0 : o * Number(s.opacity); }, 1);
      const texts = [];
      for (const el of document.body.querySelectorAll('*')) {
        if (el.closest('[data-bebas],script,style')) continue;
        const nodes = [...el.childNodes].filter(n => n.nodeType === 3 && n.textContent.trim());
        const isText = nodes.length > 0;
        if (!isText && !el.matches('img,[data-penting]')) continue;
        if (opacity(el) < 0.95) continue;
        let r;
        if (isText) {
          const rs = nodes.flatMap(n => { const g = document.createRange(); g.selectNodeContents(n); return [...g.getClientRects()]; });
          if (!rs.length) continue;
          r = { l: Math.min(...rs.map(x => x.left)), t: Math.min(...rs.map(x => x.top)), r: Math.max(...rs.map(x => x.right)), b: Math.max(...rs.map(x => x.bottom)) };
        } else { const x = el.getBoundingClientRect(); r = { l: x.left, t: x.top, r: x.right, b: x.bottom }; }
        if (r.r <= 0 || r.l >= 1080 || r.b <= 0 || r.t >= 1920) continue;
        const add = (jenis, extra) => out.push({ jenis, el: name(el), extra: extra || '' });
        if (r.l < SAFE.l - 2 || r.t < SAFE.t - 2 || r.r > SAFE.r + 2 || r.b > SAFE.b + 2) add('KELUAR AREA AMAN', `x ${r.l | 0}-${r.r | 0}, y ${r.t | 0}-${r.b | 0}`);
        let scale = 1, miring = false;
        for (const e of chain(el)) { const tf = getComputedStyle(e).transform; if (tf === 'none') continue; const m = new DOMMatrix(tf);
          if (!m.is2D || Math.abs(m.b) > 0.01 || Math.abs(m.c) > 0.01) miring = true; scale *= Math.hypot(m.a, m.b) || 1; }
        if (miring) add('MIRING / DIPUTAR');
        if (isText) {
          const size = parseFloat(getComputedStyle(el).fontSize) * scale;
          if (size < 32) add('TEKS KEKECILAN', size.toFixed(0) + 'px');
          const box = chain(el).find(e => { const s = getComputedStyle(e); return e !== document.body && (s.backgroundColor !== 'rgba(0, 0, 0, 0)' || parseFloat(s.borderTopWidth) > 0); });
          if (box) { const x = box.getBoundingClientRect(); if (r.l < x.left - 4 || r.r > x.right + 4 || r.t < x.top - 6 || r.b > x.bottom + 6) add('TEKS KELUAR KOTAK'); }
          if (['hidden', 'clip'].includes(getComputedStyle(el).overflow) && (el.scrollWidth > el.clientWidth + 2 || el.scrollHeight > el.clientHeight + 4)) add('TEKS TERPOTONG');
          const fam = getComputedStyle(el).fontFamily.split(',')[0].replace(/["']/g, '').trim();
          if (![...document.fonts].some(f => f.family.replace(/["']/g, '') === fam && f.status === 'loaded')) add('FONT TIDAK TERTANAM', fam);
          const trim = (r.b - r.t) * 0.12; seen.push({ t: r.t, b: r.b, size });
          texts.push({ el, r: { l: r.l, t: r.t + trim, r: r.r, b: r.b - trim }, n: name(el) });
        }
      }
      for (let i = 0; i < texts.length; i++) for (let j = i + 1; j < texts.length; j++) {
        const A = texts[i], B = texts[j]; if (A.el.contains(B.el) || B.el.contains(A.el)) continue;
        const w = Math.min(A.r.r, B.r.r) - Math.max(A.r.l, B.r.l), h = Math.min(A.r.b, B.r.b) - Math.max(A.r.t, B.r.t);
        const area = x => (x.r.r - x.r.l) * (x.r.b - x.r.t);
        if (w > 0 && h > 0 && w * h > 0.1 * Math.min(area(A), area(B))) out.push({ jenis: 'TEKS BERTUMPUK', el: A.n + ' + ' + B.n, extra: '' });
      }
      if (seen.length) {
        const top = Math.min(...seen.map(x => x.t)), bot = Math.max(...seen.map(x => x.b));
        const imgs = [...document.querySelectorAll('img,[data-penting]')].length;
        if (!imgs && (bot - top < 420 || (top + bot) / 2 > 1150)) out.push({ jenis: 'KOMPOSISI GEPENG / NUMPUK DI BAWAH', el: 'layar', extra: `teks hanya y ${top | 0}-${bot | 0}` });
        if (Math.max(...seen.map(x => x.size)) < 110) out.push({ jenis: 'TIDAK ADA TEKS BESAR SEBAGAI FOKUS', el: 'layar', extra: '' });
      }
      return out;
    });
    // masalah dihitung kalau bertahan >= 0,5 dtk (gerak masuk yang miring sebentar itu boleh)
    const now = new Set();
    for (const i of issues) { const k = i.jenis + ' | ' + i.el; now.add(k);
      if ((prev.has(k) || i.jenis.startsWith('FONT')) && !found.has(k)) found.set(k, { t: Math.max(0, t - 0.5), extra: i.extra }); }
    prev = now;
    const shot = await p.screenshot({ type: 'jpeg', quality: 60 });
    still = lastShot && shot.equals(lastShot) ? still + 0.5 : 0; lastShot = shot;
    if (still >= 2 && !flat) { flat = 1; found.set('LAYAR DIAM TOTAL | lebih dari 2 detik', { t: t - 2, extra: 'tambah gerak kamera atau elemen' }); }
    if (t % 2 === 0) await p.screenshot({ path: `cek_frames/t${String(t).padStart(3, '0')}.jpg`, type: 'jpeg', quality: 80 });
  }
  await b.close();
  for (const e of jsErr) found.set('ERROR SKRIP | ' + e, { t: 0, extra: '' });
  for (const [k, v] of found) console.log(`[detik ${v.t}] ${k} ${v.extra}`);
  console.log(found.size ? `GAGAL: ${found.size} masalah. Perbaiki lalu jalankan lagi.` : 'LOLOS: 0 masalah. Tetap lihat gambar di cek_frames/.');
  process.exit(found.size ? 1 : 0);
})();
