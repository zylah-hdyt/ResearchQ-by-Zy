// Remotion (React) versions of the reference-DNA primitives. Same numbers as ../primitives.js and ../catalog.json.
// Everything is a pure function of useCurrentFrame(); no state, no randomness except hash(index, frame).
// Use:  import {Pullout, IconHead, Scramble, StaggerBuild, TiltPanel, CameraPush} from './Primitives'
import React from 'react';
import {interpolate, useCurrentFrame, useVideoConfig, Easing} from 'remotion';

export const out3 = Easing.bezier(0.215, 0.61, 0.355, 1);
export const out4 = Easing.bezier(0.165, 0.84, 0.44, 1);
export const inOut3 = Easing.bezier(0.645, 0.045, 0.355, 1);
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const hash = (n: number) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const prog = (frame: number, fps: number, at: number, dur: number, ease = out3) =>
  interpolate(frame / fps, [at, at + dur], [0, 1], {...clamp, easing: ease});

/** Huge blurred word shrinks to rest size (V1 4.56-5.2, V2 0.33-1.1). dur 0.3-0.6 s, out4. */
export const Pullout: React.FC<{text: string; at?: number; dur?: number; from?: number; blur?: number; size?: number}> =
  ({text, at = 0, dur = 0.5, from = 3.5, blur = 40, size = 200}) => {
    const f = useCurrentFrame(); const {fps} = useVideoConfig();
    const p = prog(f, fps, at, dur, out4);
    return <div style={{fontSize: size, fontWeight: 800, letterSpacing: '-0.045em', textAlign: 'center', transform: `scale(${from + (1 - from) * p})`,
      filter: `blur(${(1 - prog(f, fps, at, dur, out3)) * blur}px)`, opacity: interpolate(f / fps, [at, at + 0.08], [0, 1], clamp)}}>{text}</div>;
  };

/** Words rise one by one; an item can be an icon (replaces a word) or an array forming one word (glyph swap). */
export const IconHead: React.FC<{parts: Array<string | {icon: string} | Array<string | {icon: string}>>; at?: number; by?: number; size?: number}> =
  ({parts, at = 0, by = 0.12, size = 120}) => {
    const f = useCurrentFrame(); const {fps} = useVideoConfig();
    const rend = (z: string | {icon: string}, i: number) => typeof z === 'string' ? z : <img key={i} src={z.icon} style={{height: '0.82em', verticalAlign: '-0.12em'}} />;
    return <div style={{fontSize: size, fontWeight: 800, letterSpacing: '-0.045em', textAlign: 'center', lineHeight: 1.05}}>
      {parts.map((p, i) => {
        const q = prog(f, fps, at + i * by, 0.35);
        const isIcon = !Array.isArray(p) && typeof p !== 'string';
        return <span key={i} style={{display: 'inline-block', marginRight: '0.25em', opacity: q, transform: `translateY(${(1 - q) * 40}px) scale(${isIcon ? 0.5 + 0.5 * q : 1})`, filter: `blur(${(1 - q) * 8}px)`}}>
          {Array.isArray(p) ? p.map(rend) : rend(p, i)}</span>;
      })}</div>;
  };

/** Characters resolve left to right, the next two cycle through random glyphs (V2 2.6-3.35). */
export const Scramble: React.FC<{text: string; at?: number; rate?: number; size?: number; pool?: string}> =
  ({text, at = 0, rate = 14, size = 84, pool = '▲●■◆✦#%&@?!01'}) => {
    const f = useCurrentFrame(); const {fps} = useVideoConfig();
    const n = Math.floor(Math.max(0, f / fps - at) * rate); if (f / fps < at) return null;
    const s = [...text].map((ch, i) => i < n || ch === ' ' ? ch : i < n + 2 ? pool[Math.floor(hash(i * 31 + Math.floor(f / 2)) * pool.length)] : '').join('');
    return <div style={{fontSize: size, fontWeight: 700, letterSpacing: '-0.02em', whiteSpace: 'pre', textAlign: 'center'}}>{s}</div>;
  };

/** Cards fly in and assemble; the stagger ACCELERATES from g0 to g1 seconds (V3 7.0-11.1). */
export const StaggerBuild: React.FC<{items: Array<{x: number; y: number; w: number; h: number; node: React.ReactNode}>; at?: number; g0?: number; g1?: number; dur?: number}> =
  ({items, at = 0, g0 = 0.4, g1 = 0.1, dur = 0.42}) => {
    const f = useCurrentFrame(); const {fps} = useVideoConfig();
    let start = at; const n = items.length;
    return <>{items.map((it, i) => {
      const s0 = start; start += g0 + (g1 - g0) * (n > 1 ? i / (n - 1) : 0);
      const p = prog(f, fps, s0, dur); const side = Math.floor(hash(i + 1) * 4);
      const dx = [-1, 1, 0, 0][side] * 900, dy = [0, 0, -1, 1][side] * 900, rot = (hash(i * 7 + 3) - 0.5) * 16;
      return <div key={i} style={{position: 'absolute', left: it.x, top: it.y, width: it.w, height: it.h, background: '#fff', borderRadius: 30, boxShadow: '0 40px 80px rgba(20,24,40,.10)',
        opacity: p > 0 ? 1 : 0, transform: `translate(${dx * (1 - p)}px,${dy * (1 - p)}px) rotate(${rot * (1 - p)}deg) scale(${0.92 + 0.08 * p})`}}>{it.node}</div>;
    })}</>;
  };

/** Dark panel in 3D perspective that grows (V3 13-15.2). perspective ~1200 px, rotateY -18 -> -12, scale 0.9 -> 1.15 (angles are estimates). */
export const TiltPanel: React.FC<{title: string; rows: Array<{label: string; color: string}>; at?: number; dur?: number}> = ({title, rows, at = 0, dur = 1.8}) => {
  const f = useCurrentFrame(); const {fps} = useVideoConfig(); const p = prog(f, fps, at, dur, inOut3);
  return <div style={{width: 780, padding: 34, background: '#191417', color: '#fff', borderRadius: 34, boxShadow: '0 50px 90px rgba(20,16,24,.35)',
    transform: `perspective(1200px) rotateY(${-18 + 6 * p}deg) scale(${0.9 + 0.25 * p})`}}>
    <div style={{fontSize: 48, fontWeight: 700, marginBottom: 26}}>{title}</div>
    {rows.map((r, i) => { const q = prog(f, fps, at + 0.3 + i * 0.18, 0.35);
      return <div key={i} style={{display: 'flex', alignItems: 'center', gap: 22, padding: '18px 22px', borderRadius: 18, background: 'rgba(255,255,255,.06)', marginBottom: 16, opacity: q, transform: `translateX(${(1 - q) * 40}px)`}}>
        <div style={{width: 58, height: 58, borderRadius: 16, background: r.color}} /><div style={{fontSize: 42, fontWeight: 600}}>{r.label}</div></div>; })}
  </div>;
};

/** Virtual camera push on a UI shot: scale 1 -> 1.08..1.25 over the shot, inOut3. Wrap the whole scene. */
export const CameraPush: React.FC<{children: React.ReactNode; from?: number; to?: number; durationInFrames: number; dy?: number}> =
  ({children, from = 1, to = 1.12, durationInFrames, dy = 0}) => {
    const f = useCurrentFrame(); const p = interpolate(f, [0, durationInFrames], [0, 1], {...clamp, easing: inOut3});
    return <div style={{width: '100%', height: '100%', transformOrigin: '50% 45%', transform: `translateY(${dy * p}px) scale(${from + (to - from) * p})`}}>{children}</div>;
  };

/** 2-frame flash cut (V2 18.400/18.467): render as a Sequence of 2 frames. */
export const Flash: React.FC<{color?: string}> = ({color = '#fff'}) => <div style={{position: 'absolute', inset: 0, background: color}} />;

/** Typewriter with a live caret; the text slides/zooms so the caret stays at the horizontal centre (V1 12.9-13.9, V3 16.3-19). 0.05 s/char. */
export const TypeCam: React.FC<{text: string; t0?: number; t1?: number; size?: number; z0?: number; z1?: number; caret?: string}> =
  ({text, t0 = 0, t1 = 1.2, size = 110, z0 = 1, z1 = 1.5, caret = '#2F6BEF'}) => {
    const f = useCurrentFrame(); const {fps, width} = useVideoConfig(); const t = f / fps;
    const p = interpolate(t, [t0, t1], [0, 1], clamp); const n = Math.floor(p * text.length); const typed = text.slice(0, n);
    const w = React.useMemo(() => { const c = document.createElement('canvas').getContext('2d')!; c.font = `700 ${size}px Inter, sans-serif`; return c.measureText(typed).width; }, [typed, size]);
    const z = z0 + (z1 - z0) * inOut3(p); const blink = n < text.length || Math.floor(t * 2.2) % 2 === 0;
    return <div style={{position: 'absolute', left: 0, top: 0, whiteSpace: 'pre', fontSize: size, fontWeight: 700, letterSpacing: '-0.03em', transformOrigin: '0 50%', transform: `translateX(${width / 2 - w * z}px) scale(${z})`}}>
      {typed}<span style={{display: 'inline-block', width: size * 0.06, height: size * 0.95, background: caret, marginLeft: size * 0.03, verticalAlign: '-0.12em', opacity: blink ? 1 : 0}} /></div>;
  };

/** Named cursor on a bezier path with a 3-frame click dip and a ripple (V2 8-23). Coordinates in px. */
export const NamedCursor: React.FC<{x0: number; y0: number; x: number; y: number; at?: number; dur?: number; click?: number; label?: string; color?: string; bend?: number}> =
  ({x0, y0, x, y, at = 0, dur = 0.8, click, label, color = '#111', bend = 70}) => {
    const f = useCurrentFrame(); const {fps} = useVideoConfig(); const t = f / fps;
    if (t < at) return null;
    const p = interpolate(t, [at, at + dur], [0, 1], {...clamp, easing: inOut3}); const mx = (x0 + x) / 2 + bend, my = (y0 + y) / 2 - bend;
    const px = (1 - p) * (1 - p) * x0 + 2 * (1 - p) * p * mx + p * p * x, py = (1 - p) * (1 - p) * y0 + 2 * (1 - p) * p * my + p * p * y;
    const dip = click !== undefined && t >= click && t < click + 3 / fps; const rip = click !== undefined && t >= click && t < click + 0.3;
    return <div style={{position: 'absolute', left: px, top: py, zIndex: 9, transform: `scale(${dip ? 0.9 : 1})`}}>
      <svg width={58} viewBox="0 0 24 24"><path d="M5 3l14 8-6.2 1.6L10 19z" fill={color} stroke="#fff" strokeWidth={1.4} /></svg>
      {label && <div style={{position: 'absolute', left: 40, top: 46, background: color, color: '#fff', fontSize: 26, fontWeight: 700, padding: '6px 16px', borderRadius: 999, whiteSpace: 'nowrap'}}>{label}</div>}
      {rip && <div style={{position: 'absolute', left: -18, top: -18, width: 56, height: 56, borderRadius: '50%', border: '4px solid #2F6BEF', opacity: 1 - (t - (click as number)) / 0.3, transform: `scale(${1 + (t - (click as number)) * 2})`}} />}
    </div>;
  };

/** End card: a tile wall blurs progressively behind a logo (V2 32-34.6). */
export const BlurWall: React.FC<{logo: string; sub?: string; at?: number; dur?: number; max?: number; colors?: string[]}> =
  ({logo, sub, at = 0, dur = 1.5, max = 28, colors = ['#F45F49', '#DC9C94', '#4D90DC', '#E0D9E1', '#FFFFFF', '#191417']}) => {
    const f = useCurrentFrame(); const {fps} = useVideoConfig(); const bl = prog(f, fps, at, dur) * max; const lg = prog(f, fps, at + 0.3, 0.3);
    return <>
      <div style={{position: 'absolute', inset: 0, filter: `blur(${bl}px)`}}>{Array.from({length: 24}).map((_, i) =>
        <div key={i} style={{position: 'absolute', left: (i % 4) * 270 + 20, top: Math.floor(i / 4) * 300 + 40, width: 230, height: 260, borderRadius: 30, background: colors[Math.floor(hash(i + 5) * colors.length)], opacity: 0.85}} />)}</div>
      <div style={{position: 'absolute', left: 60, right: 60, top: 690, padding: '40px 0', borderRadius: 44, background: 'rgba(255,255,255,.82)', textAlign: 'center', opacity: lg}}>
        <div style={{fontSize: 130, fontWeight: 800, letterSpacing: '-0.04em'}}>{logo}</div>{sub && <div style={{fontSize: 44, fontWeight: 600, marginTop: 20}}>{sub}</div>}</div></>;
  };

/** Button press feedback: scale 0.96 for 3 frames from `at` (V3 22-23, V2 8-11). */
export const Press: React.FC<{at: number; children: React.ReactNode}> = ({at, children}) => {
  const f = useCurrentFrame(); const {fps} = useVideoConfig(); const s = f >= Math.round(at * fps) && f < Math.round(at * fps) + 3;
  return <div style={{display: 'inline-block', transform: `scale(${s ? 0.96 : 1})`}}>{children}</div>;
};
