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

import { MS, BRAND } from "./icons";

// Editorial light palette (owner's master prompt for this video): white / warm white, cobalt blue, academic yellow, charcoal.
// Token names are kept from v1 so scene code stays readable: `white`/`light` are now the main text colours.
export const P = {
  navy: "#FFFFFF",
  navy2: "#F2F5FA",
  charcoal: "#1F2937",
  card: "#FFFFFF",
  card2: "#EEF4FF",
  line: "#D9DFE9",
  blue: "#1D4ED8",
  blueDeep: "#1E3A8A",
  cyan: "#1D4ED8", // accent (was cyan on navy)
  white: "#1F2937", // primary text (charcoal)
  light: "#2B3441", // body text
  gray: "#5B6475",
  dim: "#8A93A4",
  paper: "#FFFFFF",
  ink: "#1C2430",
  green: "#12A150",
  amber: "#E39B00",
  red: "#E0393E",
  yt: "#FF0033",
  yellow: "#FFD21F",
  pure: "#FFFFFF",
  // SmartPLS 4 model editor look
  spBlue: "#3196FF",
  spBlueDeep: "#1F6FD6",
  spYellow: "#FFF36B",
  spArrow: "#3A3A3A",
};

export type Kind = "paper" | "mist" | "sun" | "sky" | "grid" | "yellow" | "mint" | "split" | "blush" | "warm";
export type Surf = { kind: Kind; bg: string; ink: string; sub: string; card: string; cardBorder: string; accent: string; grid: string; shadow: string };
const base = { ink: P.ink, sub: P.gray, card: P.pure, cardBorder: "#E4E2DC", accent: P.blue, grid: "#1D4ED812", shadow: "0 18px 50px #1C243014" };
export const SURF: Record<Kind, Surf> = {
  paper: { kind: "paper", bg: "#FFFFFF", ...base },
  mist: { kind: "mist", bg: "linear-gradient(160deg, #F7F9FC 0%, #E8EDF4 100%)", ...base },
  sun: { kind: "sun", bg: "linear-gradient(135deg, #FFFBEA 0%, #FFF0B8 100%)", ...base, cardBorder: "#F1E3A8" },
  sky: { kind: "sky", bg: "linear-gradient(135deg, #F3F8FF 0%, #DCEAFF 100%)", ...base, cardBorder: "#CFE0FA" },
  grid: { kind: "grid", bg: "#FBFBF8", ...base },
  yellow: { kind: "yellow", bg: P.yellow, ...base, sub: "#4B4220", accent: P.blueDeep, cardBorder: "#E8BE10", shadow: "0 18px 50px #5A4A0033" },
  mint: { kind: "mint", bg: "linear-gradient(135deg, #F1FCF7 0%, #D8F3E6 100%)", ...base, cardBorder: "#C6EAD8" },
  split: { kind: "split", bg: "#FFFFFF", ...base },
  warm: { kind: "warm", bg: "linear-gradient(170deg, #FCFAF5 0%, #F5F0E6 100%)", ...base, cardBorder: "#E9E1D1" },
  blush: { kind: "blush", bg: "linear-gradient(135deg, #FFF6F5 0%, #FDE3E1 100%)", ...base, cardBorder: "#F5D0CD" },
};
const SurfCtx = createContext<Surf>(SURF.paper);
export const useS = () => useContext(SurfCtx);

/** Background per scene kind: a light colour with its own slow-moving motif, so consecutive scenes never look alike. */
export const Surface: React.FC<{ kind: Kind; children?: React.ReactNode; seed?: number }> = ({ kind, children, seed = 0 }) => {
  const f = useCurrentFrame();
  const s = SURF[kind];
  const t = f / 30;
  const drift = (a: number, b: number) => `translate(${a * Math.sin(t * 0.18 + seed)}px, ${b * Math.cos(t * 0.15 + seed)}px)`;
  let motif: React.ReactNode = null;
  if (kind === "paper")
    motif = (
      <>
        <AbsoluteFill style={{ backgroundImage: "radial-gradient(#11182722 1.6px, transparent 1.8px)", backgroundSize: "38px 38px", backgroundPosition: `${(t * 3) % 38}px 0px`, WebkitMaskImage: "radial-gradient(ellipse 85% 80% at 50% 45%, black 30%, transparent 100%)" }} />
        <div style={{ position: "absolute", right: -260, top: -300, width: 900, height: 900, borderRadius: 450, background: "radial-gradient(circle, #1D4ED81F, transparent 65%)", transform: drift(50, 40) }} />
      </>
    );
  if (kind === "mist")
    motif = (
      <>
        {[0, 1, 2].map((i) => (
          <div key={i} style={{ position: "absolute", left: 1250 - i * 90, top: -200 + i * 60, width: 900 + i * 260, height: 900 + i * 260, borderRadius: "50%", border: "2px solid #1D4ED81A", transform: drift(30 + i * 10, 20) }} />
        ))}
      </>
    );
  if (kind === "sun")
    motif = (
      <>
        <div style={{ position: "absolute", right: -220, bottom: -320, width: 1000, height: 1000, borderRadius: 500, background: "radial-gradient(circle, #FFD21F66, transparent 66%)", transform: drift(40, 30) }} />
        <div style={{ position: "absolute", left: -160, top: -200, width: 600, height: 600, borderRadius: 300, background: "radial-gradient(circle, #FFFFFFAA, transparent 70%)" }} />
      </>
    );
  if (kind === "sky")
    motif = (
      <AbsoluteFill style={{ backgroundImage: "repeating-linear-gradient(-45deg, #1D4ED80C 0 2px, transparent 2px 46px)", backgroundPosition: `${(t * 6) % 65}px 0px` }} />
    );
  if (kind === "grid")
    motif = (
      <AbsoluteFill
        style={{
          backgroundImage: "linear-gradient(#1D4ED814 1.5px, transparent 1.5px), linear-gradient(90deg, #1D4ED814 1.5px, transparent 1.5px), linear-gradient(#1D4ED80A 1px, transparent 1px), linear-gradient(90deg, #1D4ED80A 1px, transparent 1px)",
          backgroundSize: "120px 120px, 120px 120px, 24px 24px, 24px 24px",
          backgroundPosition: `${(t * 4) % 120}px ${(t * 2) % 120}px`,
        }}
      />
    );
  if (kind === "yellow")
    motif = (
      <>
        <div style={{ position: "absolute", left: -300, bottom: -420, width: 1100, height: 1100, borderRadius: 550, background: "#FFE15C", transform: drift(40, 30) }} />
        <div style={{ position: "absolute", right: -200, top: -260, width: 700, height: 700, borderRadius: 350, border: "3px solid #11182714", transform: drift(30, 30) }} />
      </>
    );
  if (kind === "mint")
    motif = <div style={{ position: "absolute", left: -240, top: -300, width: 1000, height: 1000, borderRadius: 500, background: "radial-gradient(circle, #12A1501F, transparent 65%)", transform: drift(50, 40) }} />;
  if (kind === "split")
    motif = (
      <>
        <div style={{ position: "absolute", right: -200, top: -100, width: 760, height: 1300, background: P.yellow, transform: `skewX(-12deg) translateX(${8 * Math.sin(t * 0.3)}px)` }} />
        <div style={{ position: "absolute", right: 520, top: -100, width: 14, height: 1300, background: "#11182714", transform: "skewX(-12deg)" }} />
      </>
    );
  if (kind === "warm")
    motif = (
      <>
        <AbsoluteFill style={{ backgroundImage: "linear-gradient(90deg, #1C24300A 1px, transparent 1px)", backgroundSize: "160px 100%", backgroundPosition: `${(t * 2) % 160}px 0px` }} />
        <div style={{ position: "absolute", left: -260, bottom: -380, width: 900, height: 900, borderRadius: 450, background: "radial-gradient(circle, #FFD21F2E, transparent 65%)", transform: drift(40, 30) }} />
      </>
    );
  if (kind === "blush")
    motif = <div style={{ position: "absolute", right: -200, top: -260, width: 900, height: 900, borderRadius: 450, background: "radial-gradient(circle, #E0393E1A, transparent 65%)", transform: drift(40, 30) }} />;
  return (
    <SurfCtx.Provider value={s}>
      <AbsoluteFill style={{ background: s.bg, fontFamily, color: s.ink, overflow: "hidden" }}>
        {motif}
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

/** Emphasis inside a headline: brand-yellow marker that sweeps in behind the word (like the Playbook cover). */
export const Em: React.FC<{ children: React.ReactNode; color?: string; p?: number }> = ({ children, color, p = 1 }) => {
  const s = useS();
  const marker = s.kind === "yellow" || s.kind === "sun" ? "#FFFFFF" : P.yellow;
  return (
    <span style={{ position: "relative", color: color ?? s.ink, whiteSpace: "nowrap", zIndex: 0 }}>
      <span style={{ position: "absolute", left: "-0.12em", right: `${(1 - p) * 100}%`, top: "0.12em", bottom: "0.02em", background: marker, borderRadius: "0.18em", zIndex: -1 }} />
      {children}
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
    <span style={{ display: "inline-flex", alignItems: "center", gap: 10, padding: "9px 22px", borderRadius: 999, fontSize: size, fontWeight: 700, color: solid ? P.pure : c, border: `2px solid ${c}`, background: solid ? c : `${c}14`, whiteSpace: "nowrap", ...style }}>
      {children}
    </span>
  );
};

/** v1 icon names mapped onto Google Material Symbols (rounded). Any Material Symbol name in icons.ts also works. */
const ALIAS: Record<string, string> = {
  check: "check", x: "close", lock: "lock", book: "menu_book", file: "description", chart: "bar_chart", table: "table_chart", bolt: "bolt",
  alert: "warning", link: "link", sparkle: "star", layers: "layers", flow: "account_tree", target: "target", cpu: "memory", user: "person",
  bell: "notifications", play: "play_arrow", search: "search",
};
export type IconName = "check" | "x" | "lock" | "book" | "file" | "chart" | "table" | "bolt" | "alert" | "link" | "sparkle" | "layers" | "flow" | "target" | "cpu" | "user" | "bell" | "play" | "search" | (string & {});
export const Icon: React.FC<{ name: IconName; size?: number; color?: string; stroke?: number }> = ({ name, size = 56, color }) => {
  const s = useS();
  const d = MS[ALIAS[name] ?? name];
  if (!d) throw new Error(`icon ${name} missing`);
  return (
    <svg width={size} height={size} viewBox="0 -960 960 960" style={{ flexShrink: 0 }}>
      <path d={d} fill={color ?? s.accent} />
    </svg>
  );
};
/** Brand logo (Simple Icons). */
export const Brand: React.FC<{ name: keyof typeof BRAND | string; size?: number; color?: string }> = ({ name, size = 56, color }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" style={{ flexShrink: 0 }}>
    <path d={BRAND[name].d} fill={color ?? BRAND[name].color} />
  </svg>
);

/** NotYourLecture wordmark. */
export const NYL: React.FC<{ size?: number; color?: string; accent?: string }> = ({ size = 40, color, accent = P.blue }) => {
  const s = useS();
  return (
    <span style={{ fontFamily, fontWeight: 800, fontSize: size, letterSpacing: -size * 0.03, color: color ?? s.ink, whiteSpace: "nowrap" }}>
      Not<span style={{ color: accent }}>Your</span>Lecture
    </span>
  );
};
export const NYLAvatar: React.FC<{ size?: number }> = ({ size = 80 }) => (
  <div style={{ width: size, height: size, borderRadius: size / 2, background: P.yellow, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, border: `${Math.max(2, size * 0.045)}px solid ${P.ink}` }}>
    <span style={{ fontFamily, fontWeight: 800, fontSize: size * 0.32, color: P.ink, letterSpacing: -1 }}>
      N<span style={{ color: P.blue }}>Y</span>L
    </span>
  </div>
);

/** Mouse cursor arrow. */
export const Cursor: React.FC<{ size?: number }> = ({ size = 54 }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" style={{ filter: "drop-shadow(0 4px 6px #00000055)", overflow: "visible" }}>
    <path d="M6 3 L6 26 L12 20 L16 29 L20 27 L16 18 L25 18 Z" fill={P.pure} stroke={P.ink} strokeWidth={2} strokeLinejoin="round" />
  </svg>
);
