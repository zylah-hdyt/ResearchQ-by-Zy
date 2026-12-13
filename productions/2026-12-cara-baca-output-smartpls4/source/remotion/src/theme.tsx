import React, { createContext, useContext } from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { FONT_CSS } from "./fontcss";

// Fonts embedded as base64 @font-face: no network and no render wait.
if (typeof document !== "undefined" && !document.getElementById("nyl-fonts")) {
  const el = document.createElement("style");
  el.id = "nyl-fonts";
  el.textContent = FONT_CSS;
  document.head.appendChild(el);
}
export const fontFamily = "Inter, sans-serif";
export const mono = "'JetBrains Mono', monospace";

// NotYourLecture standard palette: Dark Navy, Charcoal, Electric Blue, Cyan, White, Light Gray.
export const P = {
  navy: "#0A1324",
  navy2: "#0F1C34",
  charcoal: "#18222F",
  card: "#121D31",
  card2: "#172642",
  line: "#25395C",
  blue: "#2F7BFF",
  blueDeep: "#1D5FE0",
  cyan: "#22D3EE",
  white: "#FFFFFF",
  light: "#E6ECF5",
  gray: "#9AA8C1",
  dim: "#62728F",
  paper: "#F7F9FC",
  ink: "#0B1426",
  green: "#34D399",
  amber: "#FBBF24",
  red: "#F87171",
  yt: "#FF0033",
};

export type Kind = "navy" | "deep" | "light";
export type Surf = { kind: Kind; bg: string; ink: string; sub: string; card: string; cardBorder: string; accent: string; grid: string; shadow: string };
export const SURF: Record<Kind, Surf> = {
  navy: { kind: "navy", bg: P.navy, ink: P.white, sub: P.gray, card: P.card, cardBorder: P.line, accent: P.cyan, grid: "#2F7BFF14", shadow: "0 30px 80px #00000080" },
  deep: { kind: "deep", bg: "#060D1A", ink: P.white, sub: P.gray, card: "#0F1A2E", cardBorder: "#22355A", accent: P.cyan, grid: "#22D3EE10", shadow: "0 30px 80px #000000A0" },
  light: { kind: "light", bg: P.light, ink: P.ink, sub: "#4A5A78", card: P.white, cardBorder: "#CBD5E5", accent: P.blueDeep, grid: "#1D5FE014", shadow: "0 24px 60px #0A132426" },
};
const SurfCtx = createContext<Surf>(SURF.navy);
export const useS = () => useContext(SurfCtx);

/** Background: colour, slowly drifting blueprint grid and two soft glows. Provides tokens to children. */
export const Surface: React.FC<{ kind: Kind; children?: React.ReactNode; seed?: number }> = ({ kind, children, seed = 0 }) => {
  const f = useCurrentFrame();
  const s = SURF[kind];
  const t = f / 30;
  const glowA = kind === "light" ? "#2F7BFF22" : "#2F7BFF30";
  const glowB = kind === "light" ? "#22D3EE22" : "#22D3EE1C";
  return (
    <SurfCtx.Provider value={s}>
      <AbsoluteFill style={{ background: s.bg, fontFamily, color: s.ink, overflow: "hidden" }}>
        <AbsoluteFill
          style={{
            backgroundImage: `linear-gradient(${s.grid} 1.5px, transparent 1.5px), linear-gradient(90deg, ${s.grid} 1.5px, transparent 1.5px)`,
            backgroundSize: "64px 64px",
            backgroundPosition: `${(t * 4) % 64}px ${(t * 2) % 64}px`,
            WebkitMaskImage: "radial-gradient(ellipse 80% 75% at 50% 45%, black 20%, transparent 95%)",
          }}
        />
        <div style={{ position: "absolute", width: 1100, height: 1100, borderRadius: 550, left: -380 + 70 * Math.sin(t * 0.2 + seed), top: -520 + 50 * Math.cos(t * 0.17 + seed), background: `radial-gradient(circle, ${glowA}, transparent 62%)` }} />
        <div style={{ position: "absolute", width: 1200, height: 1200, borderRadius: 600, right: -460 + 60 * Math.cos(t * 0.15 + seed), bottom: -640 + 60 * Math.sin(t * 0.19 + seed), background: `radial-gradient(circle, ${glowB}, transparent 62%)` }} />
        {children}
      </AbsoluteFill>
    </SurfCtx.Provider>
  );
};

export const Eyebrow: React.FC<{ children: React.ReactNode; color?: string }> = ({ children, color }) => {
  const s = useS();
  const c = color ?? s.accent;
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 24, fontWeight: 700, letterSpacing: 5, textTransform: "uppercase", color: c }}>
      <div style={{ width: 34, height: 4, borderRadius: 2, background: c }} />
      {children}
    </div>
  );
};

export const H: React.FC<{ children: React.ReactNode; size?: number; style?: React.CSSProperties }> = ({ children, size = 72, style }) => (
  <div style={{ fontFamily, fontSize: size, fontWeight: 800, letterSpacing: -size * 0.022, lineHeight: 1.12, ...style }}>{children}</div>
);

/** Emphasis inside a headline: cyan with an underline that draws on with `p`. */
export const Em: React.FC<{ children: React.ReactNode; color?: string; p?: number }> = ({ children, color, p = 1 }) => {
  const s = useS();
  const c = color ?? s.accent;
  return (
    <span style={{ position: "relative", color: c, whiteSpace: "nowrap" }}>
      {children}
      <span style={{ position: "absolute", left: 0, bottom: "-0.08em", height: "0.09em", width: `${p * 100}%`, background: c, borderRadius: 4 }} />
    </span>
  );
};

export const Card: React.FC<{ children: React.ReactNode; accent?: string; width?: number | string; style?: React.CSSProperties }> = ({ children, accent, width = 500, style }) => {
  const s = useS();
  return (
    <div style={{ width, padding: "34px 40px", borderRadius: 24, background: s.card, color: s.ink, border: `1.5px solid ${s.cardBorder}`, boxShadow: s.shadow, position: "relative", overflow: "hidden", ...style }}>
      {accent && <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 7, background: accent }} />}
      {children}
    </div>
  );
};

export const Pill: React.FC<{ children: React.ReactNode; color?: string; solid?: boolean; size?: number; style?: React.CSSProperties }> = ({ children, color, solid, size = 24, style }) => {
  const s = useS();
  const c = color ?? s.accent;
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 10, padding: "9px 22px", borderRadius: 999, fontSize: size, fontWeight: 700, color: solid ? P.ink : c, border: `2px solid ${c}`, background: solid ? c : `${c}18`, whiteSpace: "nowrap", ...style }}>
      {children}
    </span>
  );
};

export type IconName = "check" | "x" | "lock" | "book" | "file" | "chart" | "table" | "bolt" | "alert" | "link" | "sparkle" | "layers" | "flow" | "target" | "cpu" | "user" | "bell" | "play" | "search";
export const Icon: React.FC<{ name: IconName; size?: number; color?: string; stroke?: number }> = ({ name, size = 56, color, stroke = 2.4 }) => {
  const s = useS();
  const c = color ?? s.accent;
  const p = { fill: "none", stroke: c, strokeWidth: stroke, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  const paths: Record<IconName, React.ReactNode> = {
    check: <path {...p} d="M6 17l6 6 14-14" />,
    x: <path {...p} d="M8 8l16 16M24 8L8 24" />,
    lock: <><rect {...p} x="6" y="14" width="20" height="14" rx="3" /><path {...p} d="M11 14V10a5 5 0 0 1 10 0v4" /></>,
    book: <><path {...p} d="M4 6c5-2 9-1 12 2v19c-3-3-7-4-12-2z" /><path {...p} d="M28 6c-5-2-9-1-12 2v19c3-3 7-4 12-2z" /></>,
    file: <><path {...p} d="M8 3h11l6 6v18a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" /><path {...p} d="M19 3v6h6M11 16h10M11 21h7" /></>,
    chart: <path {...p} d="M4 27h24M8 23v-7M14 23V9M20 23v-10M26 23V6" />,
    table: <><rect {...p} x="4" y="5" width="24" height="22" rx="2" /><path {...p} d="M4 12h24M4 19h24M13 5v22" /></>,
    bolt: <path {...p} d="M18 3L6 18h9l-1 11 12-15h-9z" />,
    alert: <><path {...p} d="M16 4l13 23H3z" /><path {...p} d="M16 13v6M16 23v.5" /></>,
    link: <><path {...p} d="M13 19l6-6" /><path {...p} d="M11 14l-3 3a4.2 4.2 0 0 0 6 6l3-3M21 18l3-3a4.2 4.2 0 0 0-6-6l-3 3" /></>,
    sparkle: <path {...p} d="M16 3l2.6 8.4L27 14l-8.4 2.6L16 25l-2.6-8.4L5 14l8.4-2.6z" />,
    layers: <><path {...p} d="M16 4l12 6-12 6-12-6z" /><path {...p} d="M4 16l12 6 12-6M4 22l12 6 12-6" /></>,
    flow: <><rect {...p} x="3" y="11" width="8" height="10" rx="2" /><rect {...p} x="21" y="4" width="8" height="9" rx="2" /><rect {...p} x="21" y="19" width="8" height="9" rx="2" /><path {...p} d="M11 16h5v-7.5h5M16 16v7.5h5" /></>,
    target: <><circle {...p} cx="16" cy="16" r="12" /><circle {...p} cx="16" cy="16" r="6" /><circle {...p} cx="16" cy="16" r="1.5" /></>,
    cpu: <><rect {...p} x="8" y="8" width="16" height="16" rx="2" /><path {...p} d="M12 4v4M20 4v4M12 24v4M20 24v4M4 12h4M4 20h4M24 12h4M24 20h4" /></>,
    user: <><circle {...p} cx="16" cy="11" r="5" /><path {...p} d="M6 28c0-6 4-9 10-9s10 3 10 9" /></>,
    bell: <><path {...p} d="M8 22V14a8 8 0 0 1 16 0v8l3 3H5z" /><path {...p} d="M13 28a3 3 0 0 0 6 0" /></>,
    play: <><rect {...p} x="3" y="5" width="26" height="22" rx="3" /><path {...p} d="M13 11l8 5-8 5z" /></>,
    search: <><circle {...p} cx="14" cy="14" r="8" /><path {...p} d="M20 20l7 7" /></>,
  };
  return <svg width={size} height={size} viewBox="0 0 32 32" style={{ flexShrink: 0 }}>{paths[name]}</svg>;
};

/** NotYourLecture wordmark. */
export const NYL: React.FC<{ size?: number; color?: string; accent?: string }> = ({ size = 40, color, accent = P.cyan }) => {
  const s = useS();
  return (
    <span style={{ fontFamily, fontWeight: 800, fontSize: size, letterSpacing: -size * 0.03, color: color ?? s.ink, whiteSpace: "nowrap" }}>
      Not<span style={{ color: accent }}>Your</span>Lecture
    </span>
  );
};
export const NYLAvatar: React.FC<{ size?: number }> = ({ size = 80 }) => (
  <div style={{ width: size, height: size, borderRadius: size / 2, background: P.navy, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, border: `${Math.max(2, size * 0.045)}px solid ${P.cyan}` }}>
    <span style={{ fontFamily, fontWeight: 800, fontSize: size * 0.32, color: P.white, letterSpacing: -1 }}>
      N<span style={{ color: P.cyan }}>Y</span>L
    </span>
  </div>
);

/** Mouse cursor arrow. */
export const Cursor: React.FC<{ size?: number }> = ({ size = 54 }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" style={{ filter: "drop-shadow(0 4px 6px #00000077)", overflow: "visible" }}>
    <path d="M6 3 L6 26 L12 20 L16 29 L20 27 L16 18 L25 18 Z" fill={P.white} stroke={P.ink} strokeWidth={2} strokeLinejoin="round" />
  </svg>
);
