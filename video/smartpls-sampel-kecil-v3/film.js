// "Meja maskot": responden = orang sungguhan (ilustrasi) yang berdiri, antre, dan ditumpuk; maskot yang menjelaskan. render(t) deterministik.
const W = 1080, H = 1920, NAVY = '#1D1F3F', OR = '#F0641E', INK = '#14151F', MUT = '#70728A', BG = '#FBFBFA', BLUE = '#DFE7FA', PEACH = '#FCE3D5', DESK = '#F3C9B4', SKY = '#8FA6DE';
const TOTAL = 46.8, FN = 'BL';
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), eo = p => 1 - (1 - p) ** 3, eio = p => p < .5 ? 4 * p * p * p : 1 - (-2 * p + 2) ** 3 / 2, lerp = (a, b, p) => a + (b - a) * p;
const back = p => p <= 0 ? 0 : p >= 1 ? 1 : 1 + 2.1 * (p - 1) ** 3 + 1.1 * (p - 1) ** 2, seg = (t, a, d) => clamp((t - a) / d);
const hash = i => { const v = Math.sin(i * 127.1 + 3.7) * 43758.5453; return v - Math.floor(v) };
let g, cv, LOG = null;
// ---------- orang ----------
const KULIT = ['#FDD3A5', '#F2B98A', '#D99A6C', '#B97A50'], RAMBUT = ['#1B1B22', '#3A2A25', '#5A3A28', '#1B1B22'], BAJU = [OR, NAVY, '#FFFFFF', SKY, '#F7B48C', '#F4C95D', '#5B6BB0', '#E98A5B'], CELANA = ['#2B2E55', '#4B4D63', '#1B1C2C', '#6D5A55'];
const NV = 24, spr = {};
function orang(v, pose, face) {
  const key = v + pose + face; if (spr[key]) return spr[key];
  const c = document.createElement('canvas'); c.width = 300; c.height = 440; const q = c.getContext('2d'), X = 150;
  const k = KULIT[[0, 1, 0, 2, 1, 3, 0, 1][v % 8]], rb = RAMBUT[(v * 5 + 1) % 4], bj = BAJU[(v * 3 + (v >> 3)) % 8], cl = CELANA[(v * 7) % 4], jenis = [0, 4, 1, 3, 5, 4, 2, 6][v % 8], kacamata = v % 5 == 3;
  q.lineWidth = 9; q.lineJoin = q.lineCap = 'round'; q.strokeStyle = INK;
  const bentuk = (fill, f) => { q.beginPath(); f(); q.fillStyle = fill; q.fill(); q.stroke() };
  const lengan = (pts, ujung) => { const jalur = () => { q.beginPath(); q.moveTo(...pts[0]); q.quadraticCurveTo(...pts[1], ...pts[2]) };
    q.strokeStyle = INK; q.lineWidth = 37; jalur(); q.stroke(); q.strokeStyle = bj; q.lineWidth = 20; jalur(); q.stroke(); q.strokeStyle = INK; q.lineWidth = 8; bentuk(k, () => q.arc(pts[2][0], pts[2][1], 16, 0, 7)); q.lineWidth = 9 };
  const ky = jenis == 4 ? '#' + ['F0641E', '8FA6DE', 'FFFFFF', '5B6BB0', 'F4C95D'][v % 5 == 0 ? 1 : v % 5] : 0;
  // rambut belakang
  if (jenis == 3) bentuk(rb, () => q.roundRect(X - 82, 62, 164, 160, 60)); if (jenis == 2) bentuk(rb, () => q.arc(X, 40, 30, 0, 7));
  // kaki, badan
  bentuk(cl, () => q.roundRect(X - 46, 300, 40, 104, 10)); bentuk(cl, () => q.roundRect(X + 6, 300, 40, 104, 10));
  bentuk('#fff', () => q.roundRect(X - 56, 392, 50, 28, 12)); bentuk('#fff', () => q.roundRect(X + 6, 392, 50, 28, 12));
  const L = [X - 46, 222], R = [X + 46, 222];
  const turunL = () => lengan([L, [X - 82, 260], [X - 72, 306]]), turunR = () => lengan([R, [X + 82, 260], [X + 72, 306]]);
  if (pose == 'd') { turunL(); turunR() } if (pose == 'w') turunL();
  bentuk(bj, () => q.roundRect(X - 56, 190, 112, 128, 34));
  if (v % 4 == 2) { q.fillStyle = OR; q.globalAlpha = bj == OR ? 0 : 1; q.fillRect(X - 51, 246, 102, 16); q.globalAlpha = 1 }
  // kepala
  if (jenis == 4) { bentuk(ky, () => { q.moveTo(X - 84, 130); q.bezierCurveTo(X - 88, 20, X + 88, 20, X + 84, 130); q.bezierCurveTo(X + 84, 190, X + 70, 226, X, 252); q.bezierCurveTo(X - 70, 226, X - 84, 190, X - 84, 130) }); bentuk(k, () => q.ellipse(X, 128, 56, 58, 0, 0, 7)) }
  else { bentuk(k, () => q.arc(X - 74, 130, 14, 0, 7)); bentuk(k, () => q.arc(X + 74, 130, 14, 0, 7)); bentuk(k, () => q.ellipse(X, 122, 74, 72, 0, 0, 7));
    if (jenis == 0) bentuk(rb, () => { q.moveTo(X - 78, 112); q.bezierCurveTo(X - 86, 20, X + 86, 20, X + 78, 112); q.quadraticCurveTo(X + 50, 72, X + 16, 82); q.quadraticCurveTo(X - 34, 92, X - 78, 112) });
    if (jenis == 1) bentuk(rb, () => { q.moveTo(X - 78, 118); q.bezierCurveTo(X - 92, 10, X + 70, 10, X + 80, 110); q.quadraticCurveTo(X + 20, 100, X - 22, 66); q.quadraticCurveTo(X - 46, 100, X - 78, 118) });
    if (jenis == 2 || jenis == 3) bentuk(rb, () => { q.moveTo(X - 78, 120); q.bezierCurveTo(X - 88, 24, X + 88, 24, X + 78, 120); q.quadraticCurveTo(X + 62, 76, X, 74); q.quadraticCurveTo(X - 62, 76, X - 78, 120) });
    if (jenis == 5) { [[-60, 82], [-36, 52], [0, 42], [36, 52], [60, 82]].forEach(([a, b]) => bentuk(rb, () => q.arc(X + a, b, 27, 0, 7))); q.fillStyle = rb; q.beginPath(); q.ellipse(X, 72, 58, 26, 0, 0, 7); q.fill() }
    if (jenis == 6) { bentuk(rb, () => q.roundRect(X - 76, 84, 152, 26, 8)); bentuk(INK, () => { q.moveTo(X - 70, 88); q.lineTo(X - 58, 34); q.lineTo(X + 58, 34); q.lineTo(X + 70, 88); q.closePath() }) } }
  // wajah
  q.fillStyle = INK; for (const s of [-1, 1]) { q.beginPath(); q.ellipse(X + s * 25, 132, 7.5, face == 'o' ? 12 : 10, 0, 0, 7); q.fill() }
  q.lineWidth = 6; if (face == 's') { q.beginPath(); q.arc(X, 178, 15, Math.PI * 1.15, Math.PI * 1.85); q.stroke() } else if (face == 'o') { q.beginPath(); q.ellipse(X, 162, 9, 11, 0, 0, 7); q.fill() } else { q.beginPath(); q.arc(X, 148, 17, .15 * Math.PI, .85 * Math.PI); q.stroke() }
  if (kacamata) { q.lineWidth = 5; for (const s of [-1, 1]) { q.beginPath(); q.arc(X + s * 25, 132, 19, 0, 7); q.stroke() } q.beginPath(); q.moveTo(X - 6, 130); q.lineTo(X + 6, 130); q.stroke() } q.lineWidth = 9;
  if (pose == 'u') { lengan([L, [X - 112, 190], [X - 104, 78]]); lengan([R, [X + 112, 190], [X + 104, 78]]) } if (pose == 'w') lengan([R, [X + 112, 190], [X + 104, 78]]);
  return spr[key] = c }
// berdiri di (x,y) = telapak kaki; h = tinggi badan
function O(v, x, y, h, pose = 'd', o = {}) { const p = o.p === undefined ? 1 : o.p; if (p <= 0) return; const s = h / 400, c = orang(v % NV, pose, o.face || 'h'), b = 1 + .018 * Math.sin((o.t || 0) * 5 + v * 2.3);
  if (!o.tanpaBayang) { g.fillStyle = 'rgba(29,31,63,.16)'; g.beginPath(); g.ellipse(x, y - 2, h * .2 * p, h * .035, 0, 0, 7); g.fill() }
  g.save(); g.translate(x, y - (o.lompat || 0)); if (o.miring) g.rotate(o.miring); g.scale(s * p * (o.balik ? -1 : 1) * (2 - b), s * p * b); g.drawImage(c, -150, -420); g.restore() }
const hop = (t, a, d = .45, h = 60) => h * Math.sin(seg(t, a, d) * Math.PI);
// ---------- maskot ----------
const IMG = {}, MD = {"m_open": [900, 876, 405, 371, 123, 73], "m_thumb": [900, 876, 405, 371, 127, 74], "m_think": [900, 873, 463, 374, 44, 48], "m_point": [900, 872, 408, 376, 125, 74], "m_warn": [900, 881, 431, 418, 70, 50], "n_present": [1198, 1177, 512, 535, 166, 103], "n_idea": [951, 1180, 442, 538, 166, 103], "n_shrug": [1233, 1179, 547, 534, 162, 95], "n_wink": [858, 1182, 401, 545, 164, 93]};
// pose m_: duduk di meja, garis meja jatuh di yMeja; pose n_: pinggang di yMeja (ditutup meja yang digambar sesudahnya)
function maskot(pose, cx, yMeja, w, t, p = 1) { const [iw, ih, mx, my, mw, mh] = MD[pose], s = w / iw, m = pose[0] == 'm', h = ih * s, top = m ? yMeja - h * .955 : yMeja - h + 14;
  const naik = (1 - eo(p)) * 160, b = 1 + .006 * Math.sin(t * 2.6); g.save(); g.translate(cx, yMeja + naik); g.scale(1, m ? 1 : b); g.translate(-cx, -yMeja);
  g.drawImage(IMG['b_' + pose], cx - w / 2, top, w, h); const lv = window.ENV[Math.min(window.ENV.length - 1, Math.floor(t * 30))] || 0;
  const sy = [.12, .42, .72, 1][lv]; g.drawImage(IMG['mo_' + pose], cx - w / 2 + mx * s, top + my * s + mh * s * .08 * (1 - sy), mw * s, mh * s * sy); g.restore() }
function meja(y, w = 7) { g.fillStyle = DESK; g.fillRect(0, y, W, H - y); g.fillStyle = INK; g.fillRect(0, y - w / 2, W, w) }
function lantai(y, c) { g.fillStyle = c; g.fillRect(0, y, W, H - y); g.fillStyle = INK; g.fillRect(0, y - 3, W, 6) }
// ---------- teks: satu frasa naik sekaligus ----------
function font(sz, w = 800) { g.font = `${w} ${sz}px ${FN}`; g.letterSpacing = (-sz * .022).toFixed(2) + 'px' }
const catat = (s, sz, x, y, m) => { if (!LOG) return; const M = g.getTransform(); LOG.push({ s, sz: Math.round(sz * M.a), x0: M.e + M.a * (x - m.actualBoundingBoxLeft), x1: M.e + M.a * (x + m.actualBoundingBoxRight), y0: M.f + M.a * (y - m.actualBoundingBoxAscent), y1: M.f + M.a * (y + m.actualBoundingBoxDescent) }) };
function teks(t, a, b, s, y, sz, c = NAVY, o = {}) { if (t < a || t >= b) return; font(sz, o.w); let w = g.measureText(s).width; const max = o.max || 840; if (w > max) { sz = Math.floor(sz * max / w); font(sz, o.w); w = g.measureText(s).width }
  const cx = o.cx !== undefined ? o.cx : w > 756 ? 920 - w / 2 - .5 : 540, p = a <= 0 ? 1 : eo(seg(t, a, .2)), x = o.kiri !== undefined ? o.kiri : cx - w / 2; g.save(); g.globalAlpha = clamp(p * 1.6); g.beginPath(); g.rect(0, y - sz * 1.02, W, sz * 1.42); g.clip(); g.fillStyle = c; g.fillText(s, x, y + (1 - p) * sz * .6); const m = g.measureText(s); g.restore(); if (p >= 1) catat(s, sz, x, y, m) }
const kotak = (x, y, w, h, r, f, lw = 8) => { g.beginPath(); g.roundRect(x, y, w, h, r); g.fillStyle = f; g.fill(); if (lw) { g.strokeStyle = INK; g.lineWidth = lw; g.stroke() } };
function tulis(s, cx, y, sz, c, w = 800) { font(sz, w); const m = g.measureText(s), x = cx - m.width / 2; g.fillStyle = c; g.fillText(s, x, y); catat(s, sz, x, y, m) }
// papan yang diangkat orang
function papan(x, y, w, h, s, f, c, sz, p = 1) { if (p <= 0) return; g.save(); g.translate(x, y); g.scale(p, p); g.translate(-x, -y); kotak(x - w / 2, y - h, w, h, 20, f); tulis(s, x, y - h / 2 + sz * .3, sz, c); g.restore() }
function topi(x, y, w, rot = 0) { const h = w * .72; g.save(); g.translate(x, y); g.rotate(rot); g.lineWidth = 9; g.strokeStyle = INK; g.fillStyle = NAVY; g.beginPath(); g.moveTo(-w * .36, 0); g.lineTo(-w * .42, -h); g.lineTo(w * .42, -h); g.lineTo(w * .36, 0); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = OR; g.beginPath(); g.moveTo(-w * .402, -h * .72); g.lineTo(-w * .417, -h * .95); g.lineTo(w * .417, -h * .95); g.lineTo(w * .402, -h * .72); g.closePath(); g.fill();
  g.fillStyle = INK; g.beginPath(); g.ellipse(0, -h, w * .66, w * .105, 0, 0, 7); g.fillStyle = NAVY; g.fill(); g.stroke(); g.fillStyle = INK; g.beginPath(); g.ellipse(0, -h, w * .41, w * .06, 0, 0, 7); g.fill(); g.fillStyle = NAVY; g.beginPath(); g.ellipse(0, 0, w * .36, w * .05, 0, 0, Math.PI); g.fill(); g.stroke(); g.restore() }
function bibirTopi(x, y, w) { const h = w * .72; g.save(); g.translate(x, y - h); g.beginPath(); g.ellipse(0, 0, w * .66, w * .105, 0, 0, Math.PI); g.ellipse(0, 0, w * .41, w * .06, 0, Math.PI, 0, true); g.closePath(); g.fillStyle = NAVY; g.fill(); g.lineWidth = 9; g.strokeStyle = INK; g.beginPath(); g.ellipse(0, 0, w * .66, w * .105, 0, 0, Math.PI); g.stroke(); g.lineWidth = 6; g.beginPath(); g.ellipse(0, 0, w * .41, w * .06, 0, 0, Math.PI); g.stroke(); g.restore() }
function logo(x, y, w, a = 1) { const l = IMG.logo, h = w * l.height / l.width; g.save(); g.globalAlpha = a; g.drawImage(l, x - w / 2, y - h / 2, w, h); g.restore() }
function centang(x, y, r, p) { if (p <= 0) return; g.save(); g.translate(x, y); g.scale(back(p), back(p)); g.beginPath(); g.arc(0, 0, r, 0, 7); g.fillStyle = OR; g.fill(); g.lineWidth = r * .13; g.strokeStyle = INK; g.stroke(); g.strokeStyle = '#fff'; g.lineWidth = r * .24; g.lineCap = g.lineJoin = 'round'; g.beginPath(); g.moveTo(-r * .42, r * .04); g.lineTo(-r * .1, r * .36); g.lineTo(r * .46, -r * .32); g.stroke(); g.restore() }
function laptop(x, y, w, isi) { const h = w * .62; kotak(x - w / 2, y - h, w, h, 24, INK, 8); kotak(x - w / 2 + 18, y - h + 18, w - 36, h - 36, 10, '#fff', 0); g.save(); g.beginPath(); g.rect(x - w / 2 + 18, y - h + 18, w - 36, h - 36); g.clip(); isi(x, y - h / 2, w, h); g.restore(); kotak(x - w * .6, y - 4, w * 1.2, 34, 14, '#C9CEDF', 8) }
// tumpukan orang: baris bawah ke atas, [jumlah per baris]
function tumpuk(baris, cx, y, h, dx, dy, urut) { let n = 0; const L = []; baris.forEach((k, r) => { for (let i = 0; i < k; i++) L.push([cx + (i - (k - 1) / 2) * dx, y - r * dy, n++, r, i]) }); for (let r = baris.length - 1; r >= 0; r--) L.filter(a => a[3] == r).forEach(a => urut(...a, h)); return L }
function kotakPengaruh(x, y, w, a = 1) { g.save(); g.globalAlpha = a; kotak(x - w / 2, y - w * .42, w, w * .42, 16, '#F4C95D', 8); tulis('Pengaruh', x, y - w * .135, w * .185, INK); g.restore() }
// ---------- adegan ----------
const S = [
  // 1 hook: segelintir orang kecil di meja maskot
  [0, BG, t => { meja(1175); maskot('m_think', 540, 1175, 710, t); for (let i = 0; i < 5; i++) O([1, 3, 0, 6, 4][i], 240 + i * 150, 1390, 250, i == 2 ? 'w' : 'd', { t, lompat: hop(t, .25 + i * .36, .4, 46) });
    teks(t, 0, 9, 'SmartPLS bisa pakai', 320, 68); teks(t, 0, 9, 'sampel kecil?', 450, 130, OR) }],
  // 2 tunggu dulu
  [2.5, PEACH, t => { const k = t < 3.4; if (k) { meja(1300); maskot('m_warn', 540, 1300, 940, t, seg(t, 2.35, .3)); teks(t, 2.5, 3.4, 'Tunggu dulu', 368, 140) }
    else { lantai(1340, DESK); [[300, 7, 3.42, 'Follow', OR, 3.6], [760, 2, 3.95, 'Save', NAVY, 4.18]].forEach(([x, v, a, s, c, tk], i) => { const p = back(seg(t, a, .28)), on = t > tk; O(v, x, 1340, 560, 'u', { p, t, lompat: hop(t, tk, .35, 60) }); papan(x, 885 - hop(t, tk, .35, 60), 400, 180, s, on ? c : '#fff', on ? '#fff' : INK, 112, p) }) } }],
  // 3 nentuin sampel: antrean orang, maskot menunjuk
  [4.72, BG, t => { meja(860); maskot('m_point', 540, 860, 600, t); for (let i = 0; i < 7; i++) { const x = lerp(1250 + i * 40, 150 + i * 130, eo(seg(t, 4.7 + i * .09, .75))), pilih = t > 6.1 && (i == 1 || i == 3 || i == 4); O(i * 3 + 2, x, 1120 + (pilih ? 24 : 0), 260, pilih ? 'u' : 'd', { t, balik: 1, lompat: pilih ? hop(t, 6.1, .4, 50) : Math.abs(Math.sin(t * 13 + i)) * 10 * (1 - seg(t, 5.2 + i * .09, .2)) }) }
    teks(t, 4.75, 9, 'biar nggak salah', 1275, 72); teks(t, 5.75, 9, 'nentuin sampel', 1405, 124, OR) }],
  // 4 topi sulap
  [7.1, BLUE, t => { lantai(1340, '#C7D3F2'); const g0 = Math.sin(t * 16) * 5 * (1 - seg(t, 8.75, .1)) * seg(t, 7.9, .5); topi(540 + g0, 1300, 560); [[-120, 5, 8.8], [120, 9, 8.9], [0, 2, 9.0]].forEach(([dx, v, a]) => { const p = seg(t, a, .4); if (p > 0) { g.save(); g.beginPath(); g.rect(0, 0, W, 912); g.clip(); O(v, 540 + dx, 1160 - 210 * back(p), 330, 'u', { t, tanpaBayang: 1 }); g.restore() } }); bibirTopi(540 + g0, 1300, 560); kotak(440 + g0, 1055, 200, 130, 20, '#fff', 7); logo(540 + g0, 1120, 160);
    teks(t, 7.15, 9.6, 'Banyak yang ngira', 320, 72); teks(t, 7.95, 9.6, 'PLS itu ajaib', 455, 136, OR) }],
  // 5 tiga puluh orang keluar dari topi
  [9.55, BLUE, t => { lantai(1340, '#C7D3F2'); topi(540, 1420, 420); for (let r = 0; r < 3; r++)for (let i = 0; i < 10; i++) { const n = r * 10 + i, a = 9.55 + n * .022, p = seg(t, a, .42), e = eo(p); if (p <= 0) continue; const x = lerp(540, 540 + (i - 4.5) * 92, e), y = lerp(1120, 720 + r * 190, e) - Math.sin(p * Math.PI) * 130; O(n, x, y, 176 * lerp(.4, 1, e), t > 10.7 ? 'u' : 'd', { t, tanpaBayang: p < 1, lompat: hop(t, 10.75 + i * .03, .35, 26) }) } bibirTopi(540, 1420, 420);
    teks(t, 9.6, 12, 'Sampel puluhan pun', 320, 72); teks(t, 10.45, 12, 'pasti aman?', 450, 136, OR) }],
  // 6 kata Hair dkk.: topinya roboh
  [11.6, BG, t => { meja(1200); maskot(t < 13 ? 'm_point' : 'm_warn', 540, 1200, 560, t); g.save(); g.translate(215, 1410); kotak(-105, -270, 210, 270, 12, OR, 8); kotak(-86, -270, 14, 270, 0, NAVY, 0); tulis('Hair', 12, -150, 60, '#fff'); tulis('dkk.', 12, -92, 52, '#fff'); g.restore();
    const f = seg(t, 13.0, .5), y = 1420; if (t < 13) topi(850, y, 190, 0); else { const r = eo(f) * 1.75; topi(850 - 20 * f, y - 62 * f - Math.sin(f * Math.PI) * 90, 190, r) }
    teks(t, 11.68, 13, 'Kata Hair dkk.', 430, 124); teks(t, 13, 15.5, 'nggak ada', 370, 140, OR); teks(t, 13.34, 15.5, 'metode yang punya', 470, 72); teks(t, 14.06, 15.5, 'keajaiban kayak gitu', 560, 72) }],
  // 7 populasi yang memang kecil: satu panggung kecil
  [15.45, PEACH, t => { g.lineWidth = 8; g.strokeStyle = INK; g.fillStyle = OR; g.beginPath(); g.ellipse(540, 1118, 400, 96, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#fff'; g.beginPath(); g.ellipse(540, 1088, 400, 96, 0, 0, 7); g.fill(); g.stroke();
    const A = [[330, 1050], [470, 1040], [610, 1040], [750, 1050], [260, 1100], [400, 1112], [540, 1118], [680, 1112], [820, 1100]]; A.forEach(([x, y], i) => { const a = 17.1 + i * .1, ok = i % 4 != 3; O(i * 5 + 1, x, y, 290, ok && t > a ? 'u' : 'd', { t, p: back(seg(t, 15.5 + i * .045, .3)), lompat: ok ? hop(t, a, .35, 36) : 0 }) });
    teks(t, 15.5, 18.4, 'Sampel kecil', 330, 72); teks(t, 16.3, 18.4, 'masih wajar', 460, 134); teks(t, 16.88, 18.4, 'kalau populasinya', 1310, 68); teks(t, 17.5, 18.4, 'memang kecil', 1415, 100, OR) }],
  // 8 antarperusahaan: satu wakil di depan tiap kantor
  [18.3, BLUE, t => { lantai(1290, '#C7D3F2'); [[170, 420, NAVY], [417, 560, OR], [664, 470, SKY], [911, 380, '#5B6BB0']].forEach(([x, h, c], i) => { const q = back(seg(t, 18.3 + i * .07, .4)), hh = h * q, w = 220; kotak(x - w / 2, 1290 - hh, w, hh, 8, c, 8); g.save(); g.beginPath(); g.rect(x - w / 2 + 6, 1290 - hh + 6, w - 12, Math.max(0, hh - 6)); g.clip(); for (let r = 0; r < 8; r++)for (let k = 0; k < 3; k++) { const yy = 1290 - h + 34 + r * 70; if (yy > 1290 - 150) continue; g.fillStyle = hash(r * 7 + k * 3 + i + Math.floor(t * 3)) > .25 ? '#FFF3C9' : 'rgba(255,255,255,.35)'; g.fillRect(x - 78 + k * 58, yy, 40, 44) } g.fillStyle = INK; g.fillRect(x - 34, 1290 - 110, 68, 110); g.restore(); O([0, 1, 6, 3][i], x, 1400, 300, t > 19.5 + i * .1 ? 'w' : 'd', { t, p: back(seg(t, 18.9 + i * .1, .3)) }) });
    teks(t, 18.36, 20.6, 'misalnya riset', 370, 72); teks(t, 19.3, 20.6, 'antarperusahaan', 500, 124, OR) }],
  // 9 kerumunan beragam memenuhi layar
  [20.5, BG, t => { for (let r = 0; r < 7; r++)for (let i = 0; i < 8; i++) { const n = r * 8 + i, a = 20.5 + hash(n) * .55, x = -10 + i * 156 + (r % 2) * 78; O(n * 7 + r, x, 1000 + r * 175, 380, hash(n + 5) > .7 ? 'w' : 'd', { t, p: back(seg(t, a, .3)), lompat: hop(t, 21.25 + i * .05 + r * .03, .35, 34) }) }
    teks(t, 20.55, 22.5, 'Tapi makin', 320, 72); teks(t, 21.2, 22.5, 'beragam', 460, 150, OR); teks(t, 21.56, 22.5, 'populasinya', 555, 72) }],
  // 10 tumpukan orang makin tinggi
  [22.45, PEACH, t => { lantai(1420, DESK); tumpuk([8, 7, 6, 5, 4, 3], 540, 1420, 250, 118, 128, (x, y, n, r, i, h) => { const a = 22.45 + r * .27 + i * .03, p = seg(t, a, .25); if (p > 0) O(n * 5 + 3, x, lerp(y - (r > 3 ? 30 : 200), y, p * p), h, r == 5 ? 'u' : 'd', { t, tanpaBayang: r > 0 }) });
    const naik = t > 23.9; teks(t, 22.5, 24.6, 'makin banyak', 352, 128, OR); teks(t, 23.04, 24.6, 'responden yang dibutuhin', 436, 66) }],
  // 11 sampel kurang: tumpukannya nggak nyampe
  [24.55, BG, t => { lantai(1400, '#E8EAF3'); const ada = t >= 25.95; if (ada) { const p = eo(seg(t, 25.95, .35)); g.fillStyle = INK; g.fillRect(lerp(1080, 560, p), 820, 520, 14); kotakPengaruh(lerp(1300, 760, p), 820 - hop(t, 26.88, .35, 50), 330) }
    const lom = t > 27.15 ? Math.abs(Math.sin((t - 27.15) * 7)) * 46 : 0; tumpuk([3, 2, 1], ada ? 700 : 540, 1400, 250, 128, 132, (x, y, n, r, i, h) => { O([8, 1, 14, 3, 5, 0][n], x, y, h, r == 2 && ada ? 'u' : 'd', { t, tanpaBayang: r > 0, p: back(seg(t, 24.55 + n * .06, .28)), lompat: r == 2 ? lom : 0, face: t > 27.15 ? 'o' : 'h' }) });
    teks(t, 24.6, 25.95, 'Kalau sampelnya', 380, 72); teks(t, 25.3, 25.95, 'kurang', 530, 170, OR); teks(t, 26, 27.15, 'pengaruh yang sebenarnya', 330, 66); teks(t, 26.8, 27.15, 'ada', 480, 160, OR); teks(t, 27.15, 29, 'bisa nggak', 335, 104); teks(t, 27.75, 29, 'kedeteksi', 474, 140, OR) }],
  // 12 hasilnya nggak signifikan
  [28.28, PEACH, t => { maskot('n_shrug', 540, 1260, 800, t, seg(t, 28.2, .3)); meja(1240); for (let i = 0; i < 6; i++) O([8, 1, 14, 3, 5, 0][i], 190 + i * 140, 1420, 230, 'd', { t, face: 's', lompat: 0, miring: Math.sin(t * 2 + i) * .02 });
    teks(t, 28.3, 31, 'Hasilnya kelihatan', 320, 72); teks(t, 29.7, 31, 'nggak signifikan', 440, 124, OR) }],
  // 13 hitung dulu: orang diberi nomor
  [30.65, BLUE, t => { maskot('n_idea', 540, 1150, 540, t, seg(t, 30.55, .3)); meja(1130); for (let i = 0; i < 5; i++) { const a = 31.2 + i * .16, x = 200 + i * 170; O(i * 4 + 9, x, 1450, 270, t > a ? 'u' : 'd', { t, lompat: hop(t, a, .3, 30) }); const p = back(seg(t, a, .22)); if (p > 0) { g.save(); g.translate(x, 1146); g.scale(p, p); g.beginPath(); g.arc(0, 0, 38, 0, 7); g.fillStyle = '#fff'; g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke(); tulis(String(i + 1), 0, 17, 52, OR); g.restore() } }
    teks(t, 30.7, 31.95, 'Jadi', 306, 66); teks(t, 31.2, 31.95, 'hitung dulu', 428, 130, OR); teks(t, 31.95, 34, 'misalnya pakai', 306, 66); teks(t, 32.5, 34, 'G*Power', 424, 130, OR) }],
  // 14 empat prediktor: empat orang dengan papan
  [33.5, BG, t => { lantai(1030, '#E8EAF3'); for (let i = 0; i < 4; i++) { const a = 33.75 + i * .15, p = back(seg(t, a, .28)), x = 162 + i * 228, l = hop(t, 34.55 + i * .07, .3, 34); O([0, 1, 12, 3][i], x, 1060, 440, 'u', { t, p, lompat: l }); papan(x, 700 - l, 190, 150, 'X' + (i + 1), i % 2 ? NAVY : OR, '#fff', 92, p) }
    teks(t, 33.55, 36, 'Contoh,', 1210, 72); teks(t, 34.3, 36, '4 prediktor', 1350, 140) }],
  // 15 efek sedang: kecil, sedang, besar
  [35.25, PEACH, t => { lantai(1330, DESK); [[200, 250, 'kecil', 9], [480, 420, 'sedang', 12], [810, 640, 'besar', 6]].forEach(([x, h, s, v], i) => { const on = i == 1 && t > 35.75; if (i == 1 && on) { g.fillStyle = '#fff'; g.beginPath(); g.ellipse(x, 1330, 150, 34, 0, 0, 7); g.fill(); g.lineWidth = 7; g.strokeStyle = OR; g.stroke() } O(v, x, 1330, h, on ? 'u' : 'd', { t, p: back(seg(t, 35.25 + i * .07, .25)), lompat: on ? hop(t, 35.78, .3, 40) : 0 }); tulis(s, x, 1420, 52, on ? OR : NAVY) });
    teks(t, 35.3, 37, 'efek size', 340, 72); teks(t, 35.75, 37, 'sedang', 480, 150, OR) }],
  // 16 delapan puluh lima orang: 13+12+...+4, sampai ke kotaknya
  [36.15, BLUE, t => { lantai(1400, '#C7D3F2'); const n85 = n => 36.15 + .97 * Math.pow(n / 84, .8); let n = 0; tumpuk([13, 12, 11, 10, 9, 8, 7, 6, 5, 4], 540, 1400, 128, 64, 62, (x, y, k, r, i, h) => { const a = n85(k), p = seg(t, a, .14); if (p > 0) { n++; const top = r == 9 && t > 37.1; O(k * 7 + r, x, lerp(y - 170, y, p * p), h, top ? 'u' : 'd', { t, tanpaBayang: r > 0, lompat: hop(t, 37.35 + i * .03 + r * .05, .35, 16) }) } });
    const q = seg(t, 36.9, .25); if (q > 0) kotakPengaruh(540, lerp(560, 704, q * q) - hop(t, 37.35 + .47, .35, 16), 250, q);
    const s = t >= 37.12 ? 85 : Math.min(84, n); g.save(); const z = 1 + .1 * (1 - eo(seg(t, 37.12, .25))) * (t >= 37.12); g.translate(330, 490); g.scale(z, z); tulis(String(s), 0, 0, 270, OR); g.restore(); teks(t, 36.5, 39, 'minimal', 395, 76, NAVY, { kiri: 530 }); teks(t, 37.35, 39, 'responden', 480, 76, NAVY, { kiri: 530 }); teks(t, 37.5, 39, 'α 0,05 · power 0,80 · f² 0,15', 1455, 38, NAVY, { w: 600 }) }],
  // 17 mau praktik, laptopnya masih kosong
  [38.78, BG, t => { meja(1130); const blm = t > 40.84; maskot(blm ? 'm_think' : 'm_open', 540, 1130, 640, t); laptop(540, 1385, 480, (x, y) => { if (!blm) logo(x, y, 300 * back(seg(t, 39.75, .3)) || 1); else { g.fillStyle = '#EEF0F6'; g.fillRect(0, 0, W, H); logo(x, y - 20, 260, .18); tulis('belum terpasang', x, y + 92, 44, MUT, 700) } }); [150, 930].forEach((x, i) => O([4, 11][i], x, 1420, 260, blm ? 'd' : 'w', { t, face: blm ? 's' : 'h', balik: i == 0 }));
    teks(t, 38.85, 40.84, 'Mau langsung praktik di', 320, 68); teks(t, 39.8, 40.84, 'SmartPLS 4 Pro', 440, 124, OR); teks(t, 40.86, 43, 'tapi belum', 320, 72); teks(t, 41.25, 43, 'terpasang?', 455, 140, OR) }],
  // 18 dibantu pasang: orang menggotong logonya ke laptop
  [42.2, PEACH, t => { meja(1130); const ok = t > 43.5; maskot(ok ? 'm_thumb' : 'm_open', 540, 1130, 640, t); laptop(540, 1385, 480, (x, y) => { g.fillStyle = ok ? '#fff' : '#EEF0F6'; g.fillRect(0, 0, W, H); if (ok) logo(x, y, 300) }); const p = eio(seg(t, 42.25, 1.0)), x = lerp(-260, 540, p), masuk = eo(seg(t, 43.25, .25)), lng = Math.abs(Math.sin(t * 13)) * 12 * (p < 1 && p > 0);
    if (!ok) { [-120, 0, 120].forEach((d, i) => O([2, 13, 7][i], x + d, 1440, 230, 'u', { t, lompat: lng * (i % 2 ? 1 : .6) })); g.save(); g.translate(x, 1160 - 0 + masuk * 60 - lng); g.scale(1 - .25 * masuk, 1 - .25 * masuk); kotak(-180, -90, 360, 150, 18, '#fff', 8); logo(0, -15, 210); g.restore() } else [170, 300, 780, 910].forEach((a, i) => O([2, 13, 7, 16][i], a, 1440, 240, 'u', { t, lompat: hop(t, 43.55 + i * .06, .4, 44) + hop(t, 44.05 + i * .05, .35, 30) })); centang(760, 1100, 56, seg(t, 43.52, .25));
    teks(t, 42.24, 45, 'ResearchQ', 362, 140); teks(t, 42.94, 45, 'bisa bantu instalasinya', 452, 72, OR) }],
  // 19 penutup
  [44.45, BLUE, t => { lantai(1330, '#C7D3F2'); [130, 265, 815, 950].forEach((x, i) => O([6, 1, 3, 12][i], x, 1400 - (i % 3 ? 0 : 40), 330, 'u', { t, lompat: hop(t, 44.9 + i * .09, .4, 50) + hop(t, 45.9 + i * .07, .4, 40) })); maskot('n_wink', 540, 1480, 480, t, seg(t, 44.4, .3)); g.fillStyle = '#C7D3F2'; g.fillRect(0, 1466, W, 454); g.fillStyle = INK; g.fillRect(0, 1463, W, 6);
    teks(t, 44.5, 47, 'Cek', 310, 72); teks(t, 44.75, 47, 'link di bio', 440, 142, OR); const p = back(seg(t, 45.5, .28)), tk = t > 46.14, z = p * (1 - .06 * Math.sin(seg(t, 46.1, .22) * Math.PI)); if (p > 0) { g.save(); g.translate(540, 590); g.scale(z, z); kotak(-320, -75, 640, 150, 75, tk ? OR : '#fff', 9); tulis('Official Website', 0, 24, 76, tk ? '#fff' : INK); g.restore(); const q = eio(seg(t, 45.65, .42)); g.save(); g.translate(lerp(960, 770, q), lerp(900, 612, q)); g.fillStyle = INK; g.strokeStyle = '#fff'; g.lineWidth = 7; g.beginPath();[[0, 0], [0, 78], [20, 61], [35, 93], [52, 85], [37, 55], [63, 53]].forEach((a, i) => i ? g.lineTo(...a) : g.moveTo(...a)); g.closePath(); g.stroke(); g.fill(); g.restore() } }]];
window.ready = async () => { await document.fonts.load('800 60px BL'); await document.fonts.load('600 60px BL'); await Promise.all(Object.entries(window.ASET).map(async ([k, u]) => { const i = new Image(); i.src = u; await i.decode(); IMG[k] = i })) };
window.render = (t, log) => { cv = cv || document.querySelector('canvas'); g = g || cv.getContext('2d'); LOG = log ? [] : null; g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.textAlign = 'left'; g.lineJoin = 'round'; let i = 0; while (i < S.length - 1 && t >= S[i + 1][0]) i++; g.fillStyle = S[i][1]; g.fillRect(0, 0, W, H); S[i][2](t); g.globalAlpha = 1; font(34, 700); g.fillStyle = MUT; const a = '@researchq.id', m = g.measureText(a); const hy = 236; g.fillText(a, 540 - m.width / 2, hy); catat(a, 34, 540 - m.width / 2, hy, m); return LOG };
