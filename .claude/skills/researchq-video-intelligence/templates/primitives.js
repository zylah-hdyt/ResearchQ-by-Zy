/* ResearchQ Video Intelligence: motion primitives observed in the 3 references (see ../catalog.json, ../motion-design/).
 * Deterministic: every function is a pure function of the time t, no timers, no randomness except a hash of (index, frame).
 * Registered into the Shorts "clean" engine (video/engine/clean/template.html) with
 *     RQ_PRIMS.register(R, {SC:()=>SC, cl, eo, sp, BL, $})   and   RQ_PRIMS.global(t)   at the end of render(t).
 * Element types added: pullout, iconhead, scramble, typecam, build, tilt, ncursor, blurwall, slide.
 * Global effects (SPEC.fx = [{type, at, ...}]): mosaic (3-frame pixel reveal), flash (2-frame), gradwipe (colour sweep).
 * Evidence level of every number: catalog.json ("tag"). Durations and eases are estimates, tune per video.
 */
(function () {
  const FPS = 30;
  const cl = x => Math.max(0, Math.min(1, x));
  const out3 = x => 1 - Math.pow(1 - cl(x), 3);
  const out4 = x => 1 - Math.pow(1 - cl(x), 4);
  const inOut3 = x => { x = cl(x); return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
  const lerp = (a, b, k) => a + (b - a) * k;
  const hash = n => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
  let X = null; // ctx from the engine
  const node = (css, html, cap) => {
    const n = document.createElement('div'); n.className = 'a'; n.style.cssText = css; if (html != null) n.innerHTML = html;
    if (cap) n.dataset.cap = 1; return n;
  };
  const measure = (txt, style) => {
    let m = document.getElementById('rq-measure');
    if (!m) { m = document.createElement('span'); m.id = 'rq-measure'; m.style.cssText = 'position:absolute;visibility:hidden;white-space:pre;left:-9999px;top:0'; document.body.appendChild(m); }
    m.style.cssText = 'position:absolute;visibility:hidden;white-space:pre;left:-9999px;top:0;' + style; m.textContent = txt; return m.offsetWidth;
  };
  const rich = s => String(s).replace(/_([^_]+)_/g, '<span class="acc">$1</span>').replace(/\*([^*]+)\*/g, '<span class="blue">$1</span>');
  const icon = (src, h) => `<img src="${src}" style="height:${h}em;vertical-align:-0.12em;display:inline-block">`;

  const R = {
    /* pullout: huge blurred word shrinks to its resting size (V1 4.56-5.2, V2 0.33-1.1). e: text,y,size,from(3.5),dur(0.5),blur(40),orb */
    pullout(e, t) {
      const k = t - e.at; if (k < 0) return;
      const d = e.dur ?? 0.5, p = out4(k / d), sc = lerp(e.from ?? 3.5, 1, p), bl = (1 - out3(k / d)) * (e.blur ?? 40);
      const body = e.orb
        ? `<div style="width:${e.size ?? 220}px;height:${e.size ?? 220}px;border-radius:50%;background:radial-gradient(circle at 35% 35%,${e.c0 ?? '#2F9E8F'},${e.c1 ?? '#F3C73B'})"></div>`
        : `<div style="font-size:${e.size ?? 200}px;font-weight:800;letter-spacing:-0.045em;line-height:1;white-space:pre;text-align:center">${rich(e.text ?? '')}</div>`;
      X.SC().appendChild(node(`left:0;width:1080px;top:${e.y}px;display:flex;justify-content:center;opacity:${cl(k / 0.08)};transform:scale(${sc});filter:blur(${bl}px)`, body));
    },
    /* iconhead: words appear one by one; an item can be {icon} (replaces a word) or an array of chars/icons forming one word (glyph swap).
       e.parts = ['This', {icon:'x.svg'}, 'graphic'] | ['doesn’t just th', {icon:'bulb.svg'}, 'nk'] inside an array element */
    iconhead(e, t) {
      const k = t - e.at; if (k < 0) return;
      const sz = e.size ?? 130, by = e.by ?? 0.12;
      const one = (p, i) => {
        const kk = k - i * by, q = out3(kk / 0.35), sp = X.sp(kk / 0.45);
        const inner = Array.isArray(p) ? p.map(z => typeof z === 'string' ? rich(z) : icon(z.icon, z.h ?? 0.82)).join('')
          : (typeof p === 'string' ? rich(p) : icon(p.icon, p.h ?? 0.82));
        const isI = !Array.isArray(p) && typeof p !== 'string';
        return `<span style="display:inline-block;opacity:${cl(kk / 0.1)};transform:translateY(${(1 - q) * 40}px) scale(${isI ? 0.5 + 0.5 * sp : 1});filter:blur(${(1 - q) * 8}px)">${inner}</span>`;
      };
      let html = e.parts.map(one).join(' ');
      if (e.click != null) { // cursor click on the icon: scale dip 3 frames
        const c = t >= e.click && t < e.click + 3 / FPS;
        html += `<span style="display:inline-block;margin-left:-0.2em;transform:scale(${c ? 0.85 : 1})"><svg width="${sz * .38}" viewBox="0 0 24 24"><path d="M5 3l14 8-6.2 1.6L10 19z" fill="#111" stroke="#fff" stroke-width="1.4"/></svg></span>`;
      }
      X.SC().appendChild(node(`left:${e.x ?? 60}px;width:${e.w ?? 960}px;top:${e.y}px;text-align:center;font-size:${sz}px;font-weight:800;letter-spacing:-0.045em;line-height:1.05`, html));
    },
    /* scramble: characters resolve left to right; the next 2 characters cycle through random glyphs (V2 2.6-3.35). e.rate chars/s (14) */
    scramble(e, t) {
      const k = t - e.at; if (k < 0) return;
      const rate = e.rate ?? 14, n = Math.floor(k * rate), pool = e.pool ?? '▲●■◆✦#%&@?!01', fr = Math.floor(t * FPS);
      let s = '';
      [...e.text].forEach((ch, i) => {
        if (i < n || ch === ' ') s += ch;
        else if (i < n + 2) s += pool[Math.floor(hash(i * 31 + Math.floor(fr / 2)) * pool.length)];
      });
      X.SC().appendChild(node(`left:${e.x ?? 60}px;width:${e.w ?? 960}px;top:${e.y}px;text-align:${e.align ?? 'center'};font-size:${e.size ?? 84}px;font-weight:700;letter-spacing:-0.02em;white-space:pre`,
        s.replace(/[<>&]/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;' }[c]))));
    },
    /* typecam: typewriter with a caret, and the view scrolls/zooms so the caret stays at the centre (V1 12.9-13.9). e.text,t0,t1,z0,z1 */
    typecam(e, t) {
      const k = t - e.at; if (k < 0) return;
      const t0 = e.t0 ?? e.at, t1 = e.t1 ?? e.at + 1.2, p = cl((t - t0) / (t1 - t0)), n = Math.floor(p * e.text.length), typed = e.text.slice(0, n);
      const sz = e.size ?? 110, st = `font-size:${sz}px;font-weight:700;letter-spacing:-0.03em`;
      const caretX = measure(typed, st), z = lerp(e.z0 ?? 1, e.z1 ?? 1.5, inOut3(p));
      const blink = (Math.floor(t * 2.2) % 2 === 0 || n < e.text.length) ? 1 : 0;
      const cx = 540 - caretX * z;
      X.SC().appendChild(node(`left:0;top:${e.y}px;width:1080px;height:${sz * 1.4}px;overflow:visible`,
        `<div style="position:absolute;left:0;top:0;transform-origin:0 50%;transform:translateX(${cx}px) scale(${z});white-space:pre;${st}">${typed.replace(/[<>&]/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;' }[c]))}<span style="display:inline-block;width:${sz * .06}px;height:${sz * .95}px;background:${X.BL};vertical-align:-0.12em;margin-left:${sz * .03}px;opacity:${blink}"></span></div>`));
    },
    /* build: cards fly in from random sides and assemble; the stagger ACCELERATES (V3 7.0-11.1). e.items=[{x,y,w,h,html}], g0=0.4, g1=0.1 */
    build(e, t) {
      const k = t - e.at; if (k < 0) return;
      const n = e.items.length, g0 = e.g0 ?? 0.4, g1 = e.g1 ?? 0.1; let start = 0;
      e.items.forEach((it, i) => {
        const kk = k - start, p = out3(kk / (e.dur ?? 0.42)); start += lerp(g0, g1, n > 1 ? i / (n - 1) : 0);
        if (kk < 0) return;
        const side = Math.floor(hash(i + (e.seed ?? 1)) * 4), dx = [-1, 1, 0, 0][side] * 900, dy = [0, 0, -1, 1][side] * 900, rot = (hash(i * 7 + 3) - .5) * 16;
        const nd = node(`left:${it.x}px;top:${it.y}px;width:${it.w}px;${it.h ? `height:${it.h}px;` : ''}opacity:${cl(kk / 0.1)};transform:translate(${dx * (1 - p)}px,${dy * (1 - p)}px) rotate(${rot * (1 - p)}deg) scale(${0.92 + 0.08 * p})`, it.html ?? '');
        nd.className = 'a card'; nd.style.padding = it.pad ?? '22px 26px'; nd.style.boxSizing = 'border-box';
        X.SC().appendChild(nd);
      });
    },
    /* tilt: dark panel in 3D perspective that grows; rows reveal one by one (V3 13-15.2). e.rows=[{label,color}] */
    tilt(e, t) {
      const k = t - e.at; if (k < 0) return;
      const d = e.dur ?? 1.8, p = inOut3(k / d), ry = lerp(e.ry0 ?? -18, e.ry1 ?? -12, p), sc = lerp(e.s0 ?? 0.9, e.s1 ?? 1.15, p);
      const w = e.w ?? 780, rows = e.rows.map((r, i) => {
        const q = out3((k - 0.3 - i * 0.18) / 0.35);
        return `<div style="display:flex;align-items:center;gap:22px;padding:18px 22px;border-radius:18px;background:rgba(255,255,255,.06);margin-bottom:16px;opacity:${q};transform:translateX(${(1 - q) * 40}px)">
          <div style="width:58px;height:58px;border-radius:16px;background:${r.color ?? '#F26B3A'}"></div><div style="font-size:42px;font-weight:600;color:#fff">${r.label}</div></div>`;
      }).join('');
      X.SC().appendChild(node(`left:${(e.x ?? 540) - w / 2}px;top:${e.y}px;width:${w}px;padding:34px;box-sizing:border-box;background:#191417;border-radius:34px;color:#fff;box-shadow:0 50px 90px rgba(20,16,24,.35);opacity:${cl(k / 0.2)};transform:perspective(${e.persp ?? 1200}px) rotateY(${ry}deg) scale(${sc})`,
        `<div style="font-size:48px;font-weight:700;margin-bottom:26px">${e.title ?? ''}</div>${rows}`));
    },
    /* ncursor: cursor with a name pill, bezier path, click = 3-frame dip + ripple (V2 8-23). e.x0,y0,x,y,label,click */
    ncursor(e, t) {
      const k = t - e.at; if (k < 0 || t > (e.until ?? 1e9)) return;
      const p = inOut3(k / (e.dur ?? 0.8)), mx = (e.x0 + e.x) / 2 + (e.bend ?? 70), my = (e.y0 + e.y) / 2 - (e.bend ?? 70);
      const x = (1 - p) * (1 - p) * e.x0 + 2 * (1 - p) * p * mx + p * p * e.x, y = (1 - p) * (1 - p) * e.y0 + 2 * (1 - p) * p * my + p * p * e.y;
      const c = e.click != null && t >= e.click && t < e.click + 3 / FPS, rip = e.click != null && t >= e.click && t < e.click + 0.3;
      X.SC().appendChild(node(`left:${x}px;top:${y}px;z-index:9;opacity:${cl(k / 0.12)};transform:scale(${c ? 0.9 : 1})`,
        `<svg width="58" viewBox="0 0 24 24"><path d="M5 3l14 8-6.2 1.6L10 19z" fill="${e.color ?? '#111'}" stroke="#fff" stroke-width="1.4"/></svg>
         ${e.label ? `<div style="position:absolute;left:40px;top:46px;background:${e.color ?? '#111'};color:#fff;font-size:26px;font-weight:700;padding:6px 16px;border-radius:999px;white-space:nowrap">${e.label}</div>` : ''}
         ${rip ? `<div style="position:absolute;left:-18px;top:-18px;width:56px;height:56px;border-radius:50%;border:4px solid ${X.BL};opacity:${1 - (t - e.click) / 0.3};transform:scale(${1 + (t - e.click) * 2})"></div>` : ''}`));
    },
    /* blurwall: tile wall behind a logo whose blur grows (V2 32-34.6 end card). e.logo,sub,max(28),dur(1.5) */
    blurwall(e, t) {
      const k = t - e.at; if (k < 0) return;
      const bl = out3(k / (e.dur ?? 1.5)) * (e.max ?? 28), cs = e.colors ?? ['#F45F49', '#DC9C94', '#4D90DC', '#E0D9E1', '#FFFFFF', '#191417'];
      let tiles = ''; for (let i = 0; i < 24; i++) { const c = cs[Math.floor(hash(i + 5) * cs.length)], x = (i % 4) * 270 + 20, y = Math.floor(i / 4) * 300 + 40; tiles += `<div style="position:absolute;left:${x}px;top:${y}px;width:230px;height:260px;border-radius:30px;background:${c};opacity:.85"></div>`; }
      const o = X.SC();
      o.appendChild(node(`left:0;top:0;width:1080px;height:1920px;filter:blur(${bl}px);opacity:${cl(k / 0.2)}`, tiles));
      o.appendChild(node(`left:60px;width:960px;top:${(e.y ?? 800) - 70}px;height:${(e.size ?? 130) + 190}px;border-radius:44px;background:rgba(255,255,255,.82);opacity:${cl((k - 0.25) / 0.3)};z-index:2`));
      o.appendChild(node(`left:0;width:1080px;top:${e.y ?? 800}px;text-align:center;opacity:${cl((k - 0.3) / 0.3)};z-index:3`,
        `<div style="font-size:${e.size ?? 130}px;font-weight:800;letter-spacing:-0.04em;color:#141414">${e.logo ?? ''}</div><div style="font-size:44px;font-weight:600;margin-top:20px;color:#141414">${e.sub ?? ''}</div>`));
    },
    /* slide: side panel slides in from the left (V2 ~6-7). e.html,w,y,h,from('left'|'right') */
    slide(e, t) {
      const k = t - e.at; if (k < 0) return;
      const p = out3(k / (e.dur ?? 0.4)), w = e.w ?? 760, dir = e.from === 'right' ? 1 : -1, x = e.from === 'right' ? 1080 - w : 0;
      X.SC().appendChild(node(`left:${x + dir * (1 - p) * (w + 40)}px;top:${e.y}px;width:${w}px;${e.h ? `height:${e.h}px;` : ''}background:${e.bg ?? '#141414'};color:${e.fg ?? '#fff'};padding:36px;box-sizing:border-box;border-radius:${e.from === 'right' ? '34px 0 0 34px' : '0 34px 34px 0'}`, e.html ?? ''));
    },
  };

  /* global effects: SPEC.fx = [{type:'mosaic', at, frames:3, sizes:[36,16,6]}, {type:'flash', at, frames:2, color:'#fff'}, {type:'gradwipe', at, dur:0.5, c0, c1}] */
  function ensureFilter(size) {
    let f = document.getElementById('rqmos');
    if (!f) {
      document.body.insertAdjacentHTML('afterbegin', `<svg width="0" height="0" style="position:absolute"><filter id="rqmos" x="0" y="0" width="1080" height="1920" filterUnits="userSpaceOnUse"><feFlood id="rqm_f" x="0" y="0" width="1" height="1"/><feComposite id="rqm_c" width="8" height="8" result="a"/><feTile in="a" result="b"/><feComposite in="SourceGraphic" in2="b" operator="in"/><feMorphology id="rqm_m" operator="dilate" radius="4"/></filter></svg>`);
    }
    const h = size / 2;
    document.getElementById('rqm_f').setAttribute('x', h); document.getElementById('rqm_f').setAttribute('y', h);
    document.getElementById('rqm_c').setAttribute('width', size); document.getElementById('rqm_c').setAttribute('height', size);
    document.getElementById('rqm_m').setAttribute('radius', h);
  }
  function global(t) {
    const S = window.SPEC, c = document.getElementById('c'), sc = document.getElementById('scene');
    (S.fx || []).forEach(f => {
      const k = t - f.at, fr = Math.floor(k * FPS + 1e-6);
      if (f.type === 'mosaic') {
        const sizes = f.sizes ?? [36, 16, 6];
        if (k >= 0 && fr < sizes.length) { ensureFilter(sizes[fr]); sc.style.filter = 'url(#rqmos)'; }
      } else if (f.type === 'flash') {
        if (k >= 0 && fr < (f.frames ?? 2)) c.appendChild(node(`left:0;top:0;width:1080px;height:1920px;background:${f.color ?? '#fff'};z-index:20`, null, true));
      } else if (f.type === 'gradwipe') {
        const d = f.dur ?? 0.5; if (k < 0 || k > d) return;
        const p = inOut3(k / d), x = lerp(-1300, 1300, p);
        c.appendChild(node(`left:${x}px;top:-100px;width:1300px;height:2120px;z-index:20;background:linear-gradient(105deg,${f.c0 ?? '#7C5CFF'} 0%,${f.c1 ?? '#FF6AA8'} 100%);transform:skewX(-8deg)`, null, true));
      }
    });
  }
  window.RQ_PRIMS = { register(Rt, ctx) { X = ctx; Object.assign(Rt, R); }, global, out3, out4, inOut3, hash };
})();
