// Preview engine. render(t): t < 25 is the motion sample (VO 0-15.6 s, then VO 350.8-360 s); t >= 100 are style stills.
const $ = (s, el = document) => el.querySelector(s);
const world = $('#world'), hud = $('#hud');
const cl = x => Math.max(0, Math.min(1, x));
const out = x => 1 - Math.pow(1 - cl(x), 3);
const io = x => (x = cl(x)) < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
const prog = (t, a, d) => cl((t - a) / d);
const lerp = (a, b, k) => a + (b - a) * k;
// camera keyframes: [time, focusX, focusY, zoom, rotZ, tiltX]
function cam(t, K) {
  let i = 0; while (i < K.length - 2 && t > K[i + 1][0]) i++;
  const a = K[i], b = K[i + 1] || a, k = io((t - a[0]) / ((b[0] - a[0]) || 1));
  const [x, y, z, r, tx] = [1, 2, 3, 4, 5].map(j => lerp(a[j], b[j], k));
  world.style.transform = `scale(${z}) rotateX(${tx}deg) rotateZ(${r}deg) translate(${960 - x}px,${540 - y}px)`;
}
const words = (s, cls = '') => s.split(' ').map(w => `<span class="m ${cls}"><i>${w}</i></span>`).join(' ');
function reveal(el, t, at, gap = .09) {
  el.querySelectorAll('.m>i').forEach((w, i) => w.style.transform = `translateY(${(1 - out(prog(t, at + i * gap, .55))) * 115}%)`);
}
const at = (x, y, w, h) => `left:${x}px;top:${y}px;` + (w ? `width:${w}px;` : '') + (h ? `height:${h}px;` : '');
function stampIn(el, t, t0, rot) {
  const k = out(prog(t, t0, .28));
  el.style.opacity = prog(t, t0, .08); el.style.transform = `rotate(${rot}deg) scale(${lerp(2.3, 1, k)})`;
}
const draw = (p, k) => { const n = p.getTotalLength(); p.style.strokeDasharray = n; p.style.strokeDashoffset = n * (1 - cl(k)); p.style.opacity = k > 0 ? 1 : 0; };
const BAB = ['Kopi telah bergeser dari sekadar minuman menjadi', 'bagian dari rutinitas generasi muda perkotaan. Survei', 'Jakpat pada April 2026 terhadap 1.238 responden', 'mencatat bahwa 67% Gen Z dan 74% Milenial',
  'mengonsumsi kopi dalam enam bulan terakhir, sejajar', 'dengan teh dan susu sebagai minuman utama kedua', 'generasi (GoodStats, 2026). Gambar 1.1 memperlihatkan', 'posisi kopi dibandingkan dua minuman tersebut.',
  'Selisih antara Gen Z dan Milenial pada konsumsi kopi', 'hanya tujuh poin persentase, dan konsumsi kopi Gen Z', 'hampir setara dengan konsumsi tehnya (65%).'];
const doc = (x, y, w, h, extra = '') => `<div class="paper doc" style="${at(x, y, w, h)}"><b>BAB I<br>PENDAHULUAN</b><br>${BAB.map(l => `<span class="ln">${l}<span class="hl" style="width:0"></span></span>`).join('')}${extra}</div>`;
const sweep = (els, t, a, gap, d, off) => els.forEach((h, i) => { const w = h.parentNode.offsetWidth + 8; const k = out(prog(t, a + i * gap, d)), e = off == null ? 0 : io(prog(t, off + i * gap * .5, .3)); h.style.width = w * k * (1 - e) + 'px'; h.style.left = -4 + w * e + 'px'; });

const SCENES = {
  hook: {
    html: () => doc(560, 70, 800, 940) + `<div class="stamp red" id="s1" style="${at(880, 560)}">67% AI</div><div class="stamp green" id="s2" style="${at(880, 560)}">5,6% AI</div><div class="chip" id="c" style="${at(900, 850)}">ZeroGPT, BAB 1 yang sama</div>`,
    tick(t, el) {
      sweep([...el.querySelectorAll('.hl')], t, .1, .07, .45, 4.5);
      stampIn($('#s1', el), t, 1.0, -8);
      const gone = io(prog(t, 4.45, .35)); $('#s1', el).style.opacity *= 1 - gone; $('#s1', el).style.translate = `${-500 * gone}px 0`;
      stampIn($('#s2', el), t, 4.65, -5);
      const k = out(prog(t, 6.6, .5)); $('#c', el).style.opacity = k; $('#c', el).style.translate = `0 ${(1 - k) * 40}px`;
      cam(t, [[0, 900, 420, 1.55, -5, 14], [1.0, 960, 560, 1.22, -2, 8], [4.3, 1050, 640, 1.34, -1, 6], [5.6, 1050, 640, 1.42, 1, 5], [8.3, 960, 540, 1.04, 0, 0]]);
    }
  },
  compare: {
    html: () => doc(-20, 180, 800, 940) + doc(1140, 180, 800, 940) + `<div class="tab" style="${at(230, 150)}background:#FFE14D">DOCX</div><div class="tab" style="${at(1420, 150)}background:#1F8A5B;color:#fff">PDF</div>
      <div class="big red" id="n1" style="${at(180, 470)}font-size:190px;background:#FFFDF8;padding:0 30px;border-radius:20px">67%</div><div class="big green" id="n2" style="${at(1360, 470)}font-size:190px;background:#FFFDF8;padding:0 30px;border-radius:20px">5,6%</div>
      <div class="big red" id="q" style="${at(900, 380)}font-size:340px;font-family:C">?</div><div class="big" id="h" style="${at(0, 915, 1920)}font-size:76px;text-align:center"><span style="background:#FFFDF8;padding:10px 34px;border-radius:18px">${words('Jangan percaya angkanya dulu.')}</span></div>`,
    tick(t, el) {
      el.querySelectorAll('.paper').forEach((p, i) => { p.style.translate = `${(i ? 1 : -1) * (1 - out(prog(t, 8.55 + i * .1, .6))) * 800}px 0`; p.style.rotate = (i ? 2.5 : -2.5) + 'deg'; });
      el.querySelectorAll('.paper:first-of-type .hl').forEach(h => h.style.width = h.parentNode.offsetWidth + 8 + 'px');
      reveal($('#h', el), t, 9.1);
      const k = out(prog(t, 10.45, .4)); $('#q', el).style.opacity = k; $('#q', el).style.transform = `scale(${lerp(.3, 1, k)}) rotate(${Math.sin(t * 2.4) * 5}deg)`;
      [['#n1', 8.9], ['#n2', 9.1]].forEach(([s, a]) => stampIn($(s, el), t, a, 0));
      cam(t, [[8.55, 960, 540, 1.12, 0, 0], [10.5, 960, 540, 1.0, 0, 0], [15.6, 960, 600, 1.09, 0, 7]]);
    }
  },
  prompt: {
    html: () => `<div class="paper" style="${at(150, 250, 1620, 660)}background:#1A1A18;border-radius:28px;overflow:hidden"><img id="rec" style="${at(0, 8, 1620, 643)}position:absolute"></div>
      <div class="chip" id="k" style="${at(150, 190)}background:#D6402F">Rekaman asli: skill Judul Generator</div>
      <svg width="1920" height="1080" style="left:0;top:0"><path id="u1" d="M 505 602 q 180 10 372 -2"/><path id="u2" d="M 1040 602 q 130 10 250 -2"/></svg>
      <div class="chip" id="h1" style="${at(420, 800)}background:#D6402F">bidang + metode</div><div class="chip" id="h2" style="${at(940, 800)}background:#D6402F">objek + lokasi + responden</div>`,
    tick(t, el) {
      const lt = t - 15.6; $('#rec', el).src = `assets/v1/${String(1 + Math.round(cl(lt / 2.6) * 62)).padStart(4, '0')}.jpg`;
      const k = out(prog(t, 15.6, .6)); el.style.translate = `0 ${(1 - k) * 500}px`; $('#k', el).style.opacity = prog(t, 16.0, .3);
      draw($('#u1', el), 0); draw($('#u2', el), 0);
      [['#h1', 19.7], ['#h2', 21.3]].forEach(([s, a]) => { const e = $(s, el), w = out(prog(t, a, .7)); e.style.clipPath = `inset(-20% ${100 - w * 100}% -30% 0)`; });
      cam(t, [[15.6, 960, 560, .98, -1.5, 9], [18.2, 960, 560, 1.02, 0, 0], [19.6, 640, 620, 1.55, 0, 0], [21.0, 660, 620, 1.55, 0, 0], [22.0, 1180, 640, 1.5, 0, 0], [23.3, 1180, 640, 1.5, 0, 0], [24.8, 960, 560, 1.0, 0, 0]]);
    }
  },
  klise: {
    html: () => `<div class="paper" style="${at(260, 120, 1260, 880)}rotate:-1.5deg"></div>
      ${['Dalam era digital yang semakin berkembang,', 'media sosial memiliki peran yang sangat penting', 'dalam kehidupan mahasiswa.'].map((l, i) => `<div class="a" style="${at(350, 290 + i * 120)}font-family:S;font-size:44px;white-space:nowrap"><span class="ln">${l}<span class="hl" style="width:0;top:14px;height:44px"></span></span></div>`).join('')}
      <div class="hand" style="${at(1580, 250)}rotate:-6deg">peran apa?</div><div class="hand" style="${at(1590, 420)}rotate:3deg">buat siapa?</div><div class="hand" style="${at(1580, 610)}rotate:-3deg">buktinya?</div>
      <svg width="1920" height="1080" style="left:0;top:0"><path d="M 1570 290 q -70 -10 -120 30"/><path d="M 1578 455 q -55 20 -105 -5"/><path d="M 1565 650 q -300 60 -520 -75"/></svg>`,
    tick(t, el) { sweep([...el.querySelectorAll('.hl')].slice(0, 2), t, 99, .2, .5); cam(t, [[0, 1030, 540, 1.02, 0, 6], [200, 1030, 540, 1.02, 0, 6]]); }
  },
  indo: {
    html: () => `<div class="paper" style="${at(120, 130, 1700, 830)}"></div><div class="big" style="${at(270, 200)}font-size:64px">Pola bahasa Indonesia</div>
      ${[['Tidak dapat dipungkiri bahwa', 'hapus, tulis klaimnya'], ['Seiring perkembangan zaman', 'perubahan apa, kapan, di mana'], ['Kontribusi yang signifikan', 'sebutkan kontribusinya']].map(([a, b], i) => `<div class="a" style="${at(270, 380 + i * 185)}font-family:S;font-size:52px;white-space:nowrap">${a}</div><div class="hand" style="${at(1090, 352 + i * 185)}font-size:56px;rotate:-2deg">${b}</div><svg style="${at(270, 380 + i * 185)}"><path d="M -6 40 q 320 -14 ${[660, 655, 610][i]} -4"/></svg>`).join('')}`,
    tick() { cam(0, [[0, 960, 545, 1.06, -.8, 4], [1, 960, 545, 1.06, -.8, 4]]); }
  },
  tools: {
    html: () => [['Rewrite', 'ditulis ulang', 'draft sudah jadi', '#D6402F'], ['Detect', 'ditandai saja', 'mau tahu dulu', '#E0B400'], ['Edit', 'diubah di file', 'revisi kecil', '#1F8A5B']].map(([n, d, w, c], i) => `
      <div class="paper" style="${at(150 + i * 570, 230 + (i == 1 ? -40 : 0), 500, 660)}rotate:${[-2.5, .5, 2.5][i]}deg;border-top:22px solid ${c}">
        <div class="big" style="left:44px;top:50px;font-size:92px">${n}</div><div class="a" style="left:46px;top:170px;font-size:40px;color:#66625a">${d}</div>
        ${[0, 1, 2, 3, 4].map(j => `<div class="a" style="left:46px;top:${270 + j * 46}px;width:${[400, 360, 410, 300, 380][j]}px;height:14px;border-radius:7px;background:#ddd7ca"></div>${(j == 1 || j == 3) ? (i == 1 ? `<div class="a" style="left:40px;top:${262 + j * 46}px;width:${j == 1 ? 372 : 312}px;height:30px;background:#FFE14D;mix-blend-mode:multiply"></div>` : i == 0 ? `<div class="a" style="left:40px;top:${274 + j * 46}px;width:${j == 1 ? 372 : 312}px;height:7px;background:#D6402F"></div>` : `<div class="a" style="left:46px;top:${270 + j * 46}px;width:${j == 1 ? 360 : 300}px;height:14px;border-radius:7px;background:#1F8A5B"></div>`) : ''}`).join('')}
        <div class="hand" style="left:46px;top:540px">${w}</div></div>`).join(''),
    tick() { cam(0, [[0, 960, 545, 1.03, 0, 10], [1, 960, 545, 1.03, 0, 10]]); }
  },
  zero: {
    html: () => `<div class="paper" style="${at(210, 110, 1100, 860)}overflow:hidden;rotate:-1.2deg"><img src="assets/z67.jpg" style="width:1100px"></div>
      <svg width="1920" height="1080" style="left:0;top:0"><path id="o" d="M 750 790 C 900 790 915 965 750 972 C 590 980 580 810 720 792 C 745 788 780 790 810 800"/></svg>
      <div class="stamp red" style="${at(1270, 380)}rotate:-7deg;font-size:200px">67%</div><div class="hand" style="${at(1360, 700)}">sebelum pakai skill</div>
      <div class="chip" style="${at(1300, 820)}">hanya 15.000 karakter<br>pertama</div>`,
    tick() { cam(0, [[0, 960, 550, 1.04, 0, 5], [1, 960, 550, 1.04, 0, 5]]); }
  },
  diff: {
    html: () => `<div class="paper" style="${at(150, 130, 1620, 350)}rotate:-.8deg"></div><div class="paper" style="${at(150, 540, 1620, 380)}rotate:.8deg"></div>
      <div class="tab" style="${at(230, 165)}background:#FFE14D">Sebelum</div><div class="tab" style="${at(230, 575)}background:#1F8A5B;color:#fff">Sesudah</div>
      <div class="a" style="${at(230, 270)}font-family:S;font-size:46px;line-height:80px;white-space:nowrap">Selain itu, pengaruh langsung gamifikasi terhadap niat<br>pembelian ulang tidak signifikan pada Fauzia et al. (2026),</div>
      <div class="a" style="${at(230, 680)}font-family:S;font-size:46px;line-height:80px;white-space:nowrap">Pada Fauzia et al. (2026), pengaruh langsung gamifikasi<br>terhadap niat pembelian ulang tidak signifikan,</div>
      <svg width="1920" height="1080" style="left:0;top:0"><path d="M 222 312 q 100 -10 222 -4"/></svg>
      <div class="hand" style="${at(1240, 418)}rotate:-4deg">penghubung dibuang</div><div class="hand green" style="${at(1150, 830)}color:#1F8A5B">sitasi tetap</div>`,
    tick() { cam(0, [[0, 960, 540, 1.02, 0, 4], [1, 960, 540, 1.02, 0, 4]]); }
  }
};
const els = {};
for (const [k, s] of Object.entries(SCENES)) { const d = document.createElement('div'); d.className = 'a'; d.style.cssText = 'left:0;top:0;width:1920px;height:1080px'; d.innerHTML = s.html(); world.appendChild(d); els[k] = d; }
hud.innerHTML = `<div id="wm"><img src="../../skills-vs-prompt/film/avatar.png">NotYourLecture</div>`;
const STILLS = ['klise', 'indo', 'tools', 'zero', 'diff'];
window.TOTAL = 24.8;
window.render = t => {
  const id = t >= 100 ? STILLS[Math.round(t - 100)] : t < 8.55 ? 'hook' : t < 15.6 ? 'compare' : 'prompt';
  for (const [k, d] of Object.entries(els)) d.style.display = k === id ? '' : 'none';
  SCENES[id].tick(t, els[id]);
  return Promise.all([...els[id].querySelectorAll('img')].map(i => i.decode().catch(() => { })));
};
