import React, { createContext, useContext } from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig, Img, staticFile, AbsoluteFill } from "remotion";
import words from "./words.json";
import { Icon, IconName, P, useS, Cursor, NYLAvatar, fontFamily, mono } from "./theme";

type W = { s: number; e: number; w: string };
const WORDS = words as W[];

/** Start time (s) of the first spoken token `w` at or after `after` seconds. Throws if missing so mistakes surface at render time. */
export const at = (w: string, after = 0): number => {
  const hit = WORDS.find((o) => o.s >= after - 0.05 && o.w === w.toLowerCase());
  if (!hit) throw new Error(`word "${w}" not found after ${after}s`);
  return hit.s;
};
/** End time of that token. */
export const atEnd = (w: string, after = 0): number => {
  const hit = WORDS.find((o) => o.s >= after - 0.05 && o.w === w.toLowerCase());
  if (!hit) throw new Error(`word "${w}" not found after ${after}s`);
  return hit.e;
};

/** Global time in seconds (scenes are rendered against the master voiceover timeline). */
export const useT = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return f / fps;
};

export const ease = Easing.bezier(0.22, 1, 0.36, 1);
export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const useIn = (start: number, dur = 0.5) => {
  const t = useT();
  return interpolate(t, [start, start + dur], [0, 1], { ...clamp, easing: ease });
};
/** Damped spring 0→1. */
export const springAt = (t: number, start: number, zeta = 0.62, omega = 14) => {
  const x = t - start;
  if (x <= 0) return 0;
  const wd = omega * Math.sqrt(1 - zeta * zeta);
  return 1 - Math.exp(-zeta * omega * x) * (Math.cos(wd * x) + ((zeta * omega) / wd) * Math.sin(wd * x));
};
export const useSpring = (start: number, zeta?: number, omega?: number) => springAt(useT(), start, zeta, omega);

export const Appear: React.FC<{ at: number; children: React.ReactNode; y?: number; x?: number; dur?: number; style?: React.CSSProperties; scale?: boolean }> = ({ at: start, children, y = 26, x = 0, dur = 0.35, style, scale }) => {
  const t = useT();
  const op = interpolate(t, [start, start + dur], [0, 1], clamp);
  const sp = springAt(t, start);
  return <div style={{ opacity: op, transform: `translate(${(1 - sp) * x}px, ${(1 - sp) * y}px) ${scale ? `scale(${0.75 + 0.25 * sp})` : ""}`, ...style }}>{children}</div>;
};

/** Highlight 0→1 between `on` and optional `off`. */
export const useOn = (on: number, off = Infinity, dur = 0.3) => {
  const t = useT();
  const a = interpolate(t, [on, on + dur], [0, 1], clamp);
  const b = Number.isFinite(off) ? interpolate(t, [off, off + dur], [1, 0], clamp) : 1;
  return Math.min(a, b);
};

export const SceneCtx = createContext<{ start: number; end: number }>({ start: 0, end: 0 });
export const useScene = () => useContext(SceneCtx);
/** Word time inside the current scene. */
export const useW = () => {
  const { start } = useScene();
  return (w: string, offset = 0) => at(w, start + offset);
};

/** Full-bleed stage with standard safe area (top bar 110px, subtitles bottom 170px). */
export const Stage: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <AbsoluteFill style={{ padding: "130px 120px 190px", ...style }}>{children}</AbsoluteFill>
);
export const Center: React.FC<{ children: React.ReactNode; gap?: number; style?: React.CSSProperties }> = ({ children, gap = 30, style }) => (
  <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", flexDirection: "column", gap, padding: "110px 120px 170px", ...style }}>{children}</AbsoluteFill>
);

export const SectionTag: React.FC<{ n: string; name: string; at: number }> = ({ n, name, at: start }) => {
  const s = useS();
  return (
    <Appear at={start} y={14}>
      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
        <span style={{ fontSize: 24, fontWeight: 800, color: P.ink, background: P.yellow, borderRadius: 10, padding: "6px 14px", letterSpacing: 2, fontFamily: mono }}>{n}</span>
        <span style={{ fontSize: 26, fontWeight: 700, color: s.sub, letterSpacing: 5, textTransform: "uppercase" }}>{name}</span>
      </div>
    </Appear>
  );
};

/** Big section opener: number + title wipe in. */
export const SectionTitle: React.FC<{ n: string; title: string; sub?: string; at: number }> = ({ n, title, sub, at: start }) => {
  const t = useT();
  const p = springAt(t, start, 0.7, 11);
  const w = interpolate(t, [start + 0.1, start + 0.6], [0, 1], { ...clamp, easing: ease });
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 46 }}>
      <div style={{ fontFamily: mono, fontWeight: 700, fontSize: 170, color: P.blue, lineHeight: 1, transform: `translateY(${(1 - p) * 60}px)`, opacity: Math.min(1, p * 1.4) }}>{n}</div>
      <div style={{ width: 10, height: 170, background: P.yellow, borderRadius: 5, transform: `scaleY(${w})` }} />
      <div style={{ clipPath: `inset(0 ${(1 - w) * 100}% 0 0)` }}>
        <div style={{ fontSize: 96, fontWeight: 800, letterSpacing: -2, lineHeight: 1.05 }}>{title}</div>
        {sub && <div style={{ fontSize: 34, fontWeight: 600, color: P.gray, marginTop: 14 }}>{sub}</div>}
      </div>
    </div>
  );
};

/** Primer excerpt on a paper card with citation footer. */
export const BookSnip: React.FC<{ src: string; at: number; cite: string; width?: number; x?: number; y?: number; tilt?: number; style?: React.CSSProperties }> = ({ src, at: start, cite, width = 1100, x, y, tilt = -1.2, style }) => {
  const t = useT();
  const { end } = useScene();
  const p = springAt(t, start, 0.7, 12);
  const zoom = interpolate(t, [start, end], [1, 1.035], clamp);
  const pos: React.CSSProperties = x !== undefined ? { position: "absolute", left: x, top: y } : {};
  return (
    <div style={{ ...pos, width, transform: `translateY(${(1 - p) * 70}px) rotate(${tilt}deg) scale(${zoom})`, opacity: Math.min(1, p * 1.6), ...style }}>
      <div style={{ background: P.paper, borderRadius: 14, padding: "22px 26px 16px", boxShadow: "0 26px 60px #0F172A2E", border: "1px solid #D9E0EC" }}>
        <Img src={staticFile(`private/primer/${src}.png`)} style={{ width: "100%", display: "block" }} />
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 14, paddingTop: 12, borderTop: "1.5px solid #DCE3EE", color: "#3B4A66", fontSize: 21, fontWeight: 700 }}>
          <Icon name="book" size={26} color={P.blueDeep} stroke={2.6} />
          {cite}
        </div>
      </div>
    </div>
  );
};

/** Playbook page (owner's product) on a tilted card. */
export const PageShot: React.FC<{ src: string; at: number; width?: number; x?: number; y?: number; tilt?: number; label?: string; style?: React.CSSProperties }> = ({ src, at: start, width = 520, x, y, tilt = 0, label, style }) => {
  const t = useT();
  const p = springAt(t, start, 0.66, 12);
  const pos: React.CSSProperties = x !== undefined ? { position: "absolute", left: x, top: y } : {};
  return (
    <div style={{ ...pos, width, transform: `translateY(${(1 - p) * 90}px) rotate(${tilt + (1 - p) * 4}deg)`, opacity: Math.min(1, p * 1.6), ...style }}>
      <div style={{ borderRadius: 12, overflow: "hidden", boxShadow: "0 26px 60px #0F172A33", border: "1.5px solid #D5DCE8", background: P.pure }}>
        <Img src={staticFile(`private/playbook/${src}.png`)} style={{ width: "100%", display: "block" }} />
      </div>
      {label && <div style={{ marginTop: 14, fontSize: 22, fontWeight: 700, color: P.gray, letterSpacing: 1 }}>{label}</div>}
    </div>
  );
};

/** Full-bleed photo with slow push-in and a navy grade (text side on the left). */
export const Broll: React.FC<{ src: string; from?: number; to?: number; originX?: number; originY?: number; side?: "left" | "full" }> = ({ src, from = 1.04, to = 1.14, originX = 50, originY = 50, side = "left" }) => {
  const t = useT();
  const s = useS();
  const { start, end } = useScene();
  const k = interpolate(t, [start, end], [from, to], clamp);
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <Img src={staticFile(`broll/${src}.jpg`)} style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${k})`, transformOrigin: `${originX}% ${originY}%`, filter: "saturate(0.9) brightness(1.08) contrast(0.95)" }} />
      {side === "left" ? (
        <AbsoluteFill style={{ background: "linear-gradient(90deg, #FFFFFFF7 0%, #FFFFFFE6 34%, #FFFFFF55 66%, #FFFFFF00 100%)" }} />
      ) : (
        <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, #FFFFFF66, #FFFFFFE6 85%)" }} />
      )}
      <AbsoluteFill style={{ background: "linear-gradient(0deg, #FFFFFFD9 0%, transparent 30%)" }} />
    </AbsoluteFill>
  );
};

/** Small corner tag: example values are fictitious. */
export const DemoTag: React.FC<{ text?: string; style?: React.CSSProperties }> = ({ text = "Ilustrasi · data contoh", style }) => (
  <div style={{ position: "absolute", top: 14, right: 18, fontSize: 15, fontWeight: 700, letterSpacing: 2, color: P.dim, textTransform: "uppercase", zIndex: 5, ...style }}>{text}</div>
);

/** SmartPLS-style app window (own illustration). */
export const AppWindow: React.FC<{ title: string; children: React.ReactNode; width?: number; height?: number; style?: React.CSSProperties }> = ({ title, children, width = 1200, height = 640, style }) => (
  <div style={{ width, height, borderRadius: 16, overflow: "hidden", background: P.pure, border: "1.5px solid #D5DCE8", boxShadow: "0 30px 80px #0F172A33", position: "relative", ...style }}>
    <div style={{ height: 52, background: "#F1F3F6", display: "flex", alignItems: "center", gap: 10, padding: "0 20px", borderBottom: "1.5px solid #E1E5EB" }}>
      {["#FF5F57", "#FEBC2E", "#28C840"].map((c) => <div key={c} style={{ width: 14, height: 14, borderRadius: 7, background: c }} />)}
      <div style={{ marginLeft: 16, fontSize: 20, fontWeight: 600, color: "#4B5563" }}>{title}</div>
    </div>
    <DemoTag style={{ top: 66 }} />
    <div style={{ position: "absolute", top: 52, left: 0, right: 0, bottom: 0 }}>{children}</div>
  </div>
);

/** Simple table for illustrated outputs. `hl` = column index to highlight (fractional fade via hlP). */
export const Table: React.FC<{ head: string[]; rows: (string | React.ReactNode)[][]; widths: number[]; hl?: number; hlP?: number; rowHl?: number; size?: number }> = ({ head, rows, widths, hl = -1, hlP = 0, rowHl = -1, size = 26 }) => (
  <div style={{ fontFamily: mono, fontSize: size, color: P.light }}>
    <div style={{ display: "flex", borderBottom: "2px solid #C9D2E0", color: P.gray, fontWeight: 700, fontSize: size * 0.82, background: "#F4F6FA" }}>
      {head.map((h, i) => <div key={i} style={{ width: widths[i], padding: "12px 16px", background: i === hl ? `rgba(255,210,31,${0.55 * hlP})` : undefined, color: i === hl && hlP > 0.5 ? P.ink : undefined }}>{h}</div>)}
    </div>
    {rows.map((r, j) => (
      <div key={j} style={{ display: "flex", borderBottom: "1px solid #E5E9F0", background: j === rowHl ? "#1463F314" : undefined }}>
        {r.map((c, i) => <div key={i} style={{ width: widths[i], padding: "13px 16px", background: i === hl ? `rgba(255,210,31,${0.28 * hlP})` : undefined, color: i === 0 ? P.white : undefined }}>{c}</div>)}
      </div>
    ))}
  </div>
);

/* ---------- Path-model primitives (SVG coordinates in px) ---------- */
/** SmartPLS 4 construct: solid blue circle, name underneath, value (R², AVE) inside in white. */
const spColor = (c?: string) => (!c || c === P.cyan || c === P.blue ? P.spBlue : c === P.amber ? "#F5A524" : c);
export const Latent: React.FC<{ x: number; y: number; label: string; r?: number; p?: number; fill?: number; color?: string; sub?: string }> = ({ x, y, label, r = 80, p = 1, fill = 0, color, sub }) => {
  const R = r * 1.12;
  const c = spColor(color);
  const id = `lc-${label}-${Math.round(x)}-${Math.round(y)}`;
  return (
    <g transform={`translate(${x} ${y}) scale(${p})`} opacity={Math.min(1, p * 1.5)}>
      <defs>
        <clipPath id={id}><circle cx={0} cy={0} r={R} /></clipPath>
      </defs>
      <circle cx={0} cy={4} r={R} fill="#0F172A" opacity={0.08} />
      <circle cx={0} cy={0} r={R} fill={c} />
      {fill > 0 && <rect x={-R} y={R - 2 * R * fill} width={R * 2} height={2 * R * fill} fill={P.spBlueDeep} clipPath={`url(#${id})`} />}
      {sub && <text x={0} y={r * 0.13} textAnchor="middle" fontFamily={fontFamily} fontWeight={700} fontSize={Math.min(r * 0.34, 44)} fill={P.pure}>{sub}</text>}
      <text x={0} y={R + Math.max(28, r * 0.42)} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={Math.max(24, r * 0.36)} fill={P.ink}>{label}</text>
    </g>
  );
};
/** SmartPLS 4 indicator: yellow rectangle. */
export const Ind: React.FC<{ x: number; y: number; label: string; p?: number; w?: number; h?: number; dim?: number }> = ({ x, y, label, p = 1, w = 96, h = 60, dim = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${p})`} opacity={Math.min(1, p * 1.5) * (1 - dim * 0.75)}>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={3} fill={P.spYellow} stroke="#D8CB3A" strokeWidth={1.5} />
    <text x={0} y={8} textAnchor="middle" fontFamily={fontFamily} fontWeight={600} fontSize={23} fill={P.ink}>{label}</text>
  </g>
);
/** Arrow from (x1,y1) to (x2,y2), drawn on with p (0..1). SmartPLS look: thin dark line, value on a white tag. */
export const Arrow: React.FC<{ x1: number; y1: number; x2: number; y2: number; p?: number; color?: string; width?: number; dash?: boolean; label?: string; labelColor?: string; head?: boolean; labelAt?: number }> = ({ x1, y1, x2, y2, p = 1, color = P.spArrow, width = 3, dash, label, labelColor = P.ink, head = true, labelAt = 0.5 }) => {
  if (p <= 0) return null;
  const xe = x1 + (x2 - x1) * p, ye = y1 + (y2 - y1) * p;
  const ang = Math.atan2(y2 - y1, x2 - x1);
  const hs = 10 + width * 2.2;
  const hx1 = xe - hs * Math.cos(ang - 0.4), hy1 = ye - hs * Math.sin(ang - 0.4);
  const hx2 = xe - hs * Math.cos(ang + 0.4), hy2 = ye - hs * Math.sin(ang + 0.4);
  const lw = label ? Math.max(84, label.length * 14 + 26) : 0;
  return (
    <g>
      <line x1={x1} y1={y1} x2={xe - Math.cos(ang) * (head ? hs * 0.6 : 0)} y2={ye - Math.sin(ang) * (head ? hs * 0.6 : 0)} stroke={color} strokeWidth={width} strokeLinecap="round" strokeDasharray={dash ? "12 10" : undefined} />
      {head && p > 0.15 && <path d={`M${xe} ${ye} L${hx1} ${hy1} L${hx2} ${hy2} Z`} fill={color} />}
      {label && p > 0.9 && (
        <g transform={`translate(${x1 + (x2 - x1) * labelAt} ${y1 + (y2 - y1) * labelAt})`}>
          <rect x={-lw / 2} y={-21} width={lw} height={38} rx={8} fill={P.pure} stroke={labelColor === P.ink ? "#CBD2DD" : labelColor} strokeWidth={1.5} />
          <text x={0} y={7} textAnchor="middle" fontFamily={fontFamily} fontWeight={700} fontSize={22} fill={labelColor}>{label}</text>
        </g>
      )}
    </g>
  );
};

/** Horizontal threshold scale with coloured zones and a marker. */
export const Scale: React.FC<{ min: number; max: number; zones: [number, number, string, string?][]; marks: number[]; p?: number; marker?: number; markerP?: number; width?: number; fmt?: (v: number) => string }> = ({ min, max, zones, marks, p = 1, marker, markerP = 0, width = 1400, fmt = (v) => v.toFixed(2).replace(".", ",") }) => {
  const X = (v: number) => ((v - min) / (max - min)) * width;
  return (
    <div style={{ position: "relative", width, height: 170 }}>
      <div style={{ position: "absolute", top: 40, left: 0, width, height: 46, borderRadius: 12, overflow: "hidden", background: "#E8ECF3", clipPath: `inset(0 ${(1 - p) * 100}% 0 0)` }}>
        {zones.map(([a, b, c], i) => <div key={i} style={{ position: "absolute", left: X(a), width: X(b) - X(a), top: 0, bottom: 0, background: c }} />)}
      </div>
      {zones.map(([a, b, c, lab], i) => lab ? <div key={`l${i}`} style={{ position: "absolute", left: X(a), width: X(b) - X(a), top: 0, textAlign: "center", fontSize: 22, fontWeight: 700, color: c, opacity: p }}>{lab}</div> : null)}
      {marks.map((m) => (
        <div key={m} style={{ position: "absolute", left: X(m) - 60, width: 120, top: 96, textAlign: "center", fontFamily: mono, fontSize: 28, fontWeight: 700, color: P.light, opacity: p }}>
          <div style={{ width: 3, height: 16, background: P.light, margin: "0 auto 6px" }} />
          {fmt(m)}
        </div>
      ))}
      {marker !== undefined && markerP > 0 && (
        <div style={{ position: "absolute", left: X(marker) - 14, top: 22 - (1 - markerP) * 30, opacity: markerP, width: 28, height: 84, borderRadius: 8, border: `4px solid ${P.ink}`, boxShadow: "0 0 0 4px #FFD21F88" }} />
      )}
    </div>
  );
};

/** Kinetic statement: words rise in one by one starting at `start`. */
export const KT: React.FC<{ text: string; start: number; size?: number; hl?: string[]; per?: number; style?: React.CSSProperties; color?: string }> = ({ text, start, size = 78, hl = [], per = 0.07, style, color }) => {
  const t = useT();
  const ws = text.split(" ");
  return (
    <div style={{ fontSize: size, fontWeight: 800, letterSpacing: -size * 0.02, lineHeight: 1.18, textAlign: "center", color, ...style }}>
      {ws.map((w, i) => {
        const p = springAt(t, start + i * per, 0.7, 13);
        const isH = hl.some((h) => w.toLowerCase().includes(h.toLowerCase()));
        return (
          <span key={i} style={{ display: "inline-block", marginRight: size * 0.26, transform: `translateY(${(1 - p) * 40}px)`, opacity: Math.min(1, p * 1.5), color: isH ? P.cyan : undefined }}>{w}</span>
        );
      })}
    </div>
  );
};

/** Big number counter. */
export const useCount = (from: number, to: number, start: number, dur = 1.2) => {
  const t = useT();
  return from + (to - from) * interpolate(t, [start, start + dur], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
};

export const IconTile: React.FC<{ name: IconName; color?: string; size?: number }> = ({ name, color = P.cyan, size = 74 }) => (
  <div style={{ width: size, height: size, borderRadius: size * 0.26, background: `${color}1F`, border: `2px solid ${color}55`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
    <Icon name={name} color={color} size={size * 0.58} />
  </div>
);

/** Subscribe call-to-action pop-up. */
export const SUB_CLICK = 1.55;
export const SUB_BELL = 2.45;
export const SubscribePop: React.FC<{ start: number; dur?: number }> = ({ start, dur = 5 }) => {
  const t = useT();
  const x = t - start;
  if (x < 0 || x > dur + 0.6) return null;
  const inP = springAt(t, start, 0.62, 12);
  const outP = interpolate(t, [start + dur, start + dur + 0.45], [0, 1], { ...clamp, easing: Easing.in(Easing.cubic) });
  const clickSub = start + SUB_CLICK, clickBell = start + SUB_BELL;
  const subbed = t >= clickSub;
  const pressS = t >= clickSub && t < clickSub + 0.16 ? 0.92 : 1;
  const ring = t >= clickBell ? Math.sin((t - clickBell) * 30) * 22 * Math.exp(-(t - clickBell) * 3) : 0;
  const keys = [start + 0.7, clickSub - 0.05, clickSub + 0.35, clickBell - 0.05, start + 3.4];
  const cx = interpolate(t, keys, [560, 190, 190, 345, 620], { ...clamp, easing: ease });
  const cy = interpolate(t, keys, [300, 150, 150, 150, 330], { ...clamp, easing: ease });
  const cs = (t >= clickSub && t < clickSub + 0.14) || (t >= clickBell && t < clickBell + 0.14) ? 0.85 : 1;
  return (
    <div style={{ position: "absolute", right: 56, bottom: 200, width: 600, height: 230, transform: `translateX(${(1 - inP) * 700 + outP * 700}px)`, zIndex: 40 }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: 26, background: P.pure, boxShadow: "0 26px 60px #0F172A33", border: "1.5px solid #E1E6EE", padding: "26px 30px", fontFamily, color: P.ink }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <NYLAvatar size={74} />
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 30, fontWeight: 800, letterSpacing: -0.5 }}>NotYourLecture</div>
            <div style={{ fontSize: 20, color: P.gray, fontWeight: 600, marginTop: 2 }}>Skripsi, SEM-PLS & AI untuk riset</div>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 26 }}>
          <div style={{ transform: `scale(${pressS})`, padding: "16px 34px", borderRadius: 999, background: subbed ? "#E8EBF0" : P.yt, color: subbed ? P.gray : P.pure, fontSize: 28, fontWeight: 800, letterSpacing: 1, minWidth: 250, textAlign: "center" }}>
            {subbed ? "✓ SUBSCRIBED" : "SUBSCRIBE"}
          </div>
          <div style={{ width: 62, height: 62, borderRadius: 31, background: t >= clickBell ? P.yellow : "#EEF1F5", display: "flex", alignItems: "center", justifyContent: "center", transform: `rotate(${ring}deg)`, transformOrigin: "50% 15%" }}>
            <Icon name="bell" size={36} color={t >= clickBell ? P.ink : P.gray} />
          </div>
        </div>
      </div>
      <div style={{ position: "absolute", left: cx, top: cy, transform: `scale(${cs})`, opacity: interpolate(t, [start + 0.6, start + 0.8, start + 3.3, start + 3.5], [0, 1, 1, 0], clamp) }}>
        <Cursor />
      </div>
    </div>
  );
};
