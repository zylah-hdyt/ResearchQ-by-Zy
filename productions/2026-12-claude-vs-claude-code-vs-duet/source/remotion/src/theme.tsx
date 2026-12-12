import React from "react";
import { AbsoluteFill } from "remotion";
import { FONT_CSS } from "./fontcss";

// Fonts embedded as base64 @font-face: no network and no render wait (waiting on font promises
// hung in throttled renderer tabs). Data-URL fonts decode in milliseconds.
if (typeof document !== "undefined" && !document.getElementById("nyl-fonts")) {
  const el = document.createElement("style");
  el.id = "nyl-fonts";
  el.textContent = FONT_CSS;
  document.head.appendChild(el);
}
export const fontFamily = "Inter, sans-serif";
export const mono = "'JetBrains Mono', monospace";

// NotYourLecture palette (production standard §2)
export const C = {
  navy: "#0A1428",
  navy2: "#0F1D38",
  charcoal: "#1C2230",
  charcoal2: "#262D3D",
  blue: "#2F7BFF",
  cyan: "#22D3EE",
  white: "#FFFFFF",
  gray: "#C9D2E0",
  gray2: "#8A96AB",
};

export const Bg: React.FC<{ children?: React.ReactNode; glow?: boolean }> = ({ children, glow = true }) => (
  <AbsoluteFill style={{ background: `radial-gradient(1400px 900px at 50% 40%, ${C.navy2} 0%, ${C.navy} 60%, #060C1A 100%)`, fontFamily, color: C.white }}>
    {/* subtle blueprint grid */}
    <AbsoluteFill
      style={{
        backgroundImage: `linear-gradient(${C.blue}14 1px, transparent 1px), linear-gradient(90deg, ${C.blue}14 1px, transparent 1px)`,
        backgroundSize: "64px 64px",
        maskImage: "radial-gradient(ellipse at center, black 30%, transparent 80%)",
      }}
    />
    {glow && (
      <AbsoluteFill style={{ background: `radial-gradient(600px 300px at 50% 105%, ${C.blue}33, transparent 70%)` }} />
    )}
    {children}
  </AbsoluteFill>
);

export const Eyebrow: React.FC<{ children: React.ReactNode; color?: string }> = ({ children, color = C.cyan }) => (
  <div style={{ fontSize: 26, fontWeight: 600, letterSpacing: 6, textTransform: "uppercase", color }}>{children}</div>
);

export const Card: React.FC<{
  children: React.ReactNode;
  accent?: string;
  width?: number;
  style?: React.CSSProperties;
}> = ({ children, accent = C.blue, width = 500, style }) => (
  <div
    style={{
      width,
      padding: "44px 44px",
      borderRadius: 28,
      background: `linear-gradient(180deg, ${C.charcoal2}EE, ${C.charcoal}EE)`,
      border: `1.5px solid ${accent}55`,
      boxShadow: `0 30px 80px #00000080, 0 0 0 1px #FFFFFF08 inset, 0 0 60px ${accent}22`,
      ...style,
    }}
  >
    {children}
  </div>
);

export const Pill: React.FC<{ children: React.ReactNode; color?: string }> = ({ children, color = C.cyan }) => (
  <span
    style={{
      display: "inline-block",
      padding: "8px 18px",
      borderRadius: 999,
      fontSize: 22,
      fontWeight: 600,
      color,
      border: `1.5px solid ${color}66`,
      background: `${color}14`,
    }}
  >
    {children}
  </span>
);

// Simple line icons (own drawings, no third-party logos)
export const Icon: React.FC<{ name: "chat" | "terminal" | "pulse" | "folder" | "file" | "play" | "git" | "copy" | "task" | "user" | "mail" | "calendar"; size?: number; color?: string }> = ({ name, size = 56, color = C.cyan }) => {
  const p = { fill: "none", stroke: color, strokeWidth: 2.2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  const paths: Record<string, React.ReactNode> = {
    chat: <><path {...p} d="M5 6h22a3 3 0 0 1 3 3v11a3 3 0 0 1-3 3H14l-6 5v-5H5a3 3 0 0 1-3-3V9a3 3 0 0 1 3-3z" /><path {...p} d="M9 13h14M9 17h9" /></>,
    terminal: <><rect {...p} x="2" y="5" width="28" height="22" rx="3" /><path {...p} d="M8 13l4 3-4 3M15 20h8" /></>,
    pulse: <><circle {...p} cx="16" cy="16" r="5" /><circle {...p} cx="16" cy="16" r="11" opacity={0.5} /><path {...p} d="M16 2v3M16 27v3M2 16h3M27 16h3" /></>,
    folder: <path {...p} d="M3 8a2 2 0 0 1 2-2h7l3 3h12a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />,
    file: <><path {...p} d="M8 3h11l6 6v18a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" /><path {...p} d="M19 3v6h6M11 16h10M11 21h7" /></>,
    play: <><rect {...p} x="3" y="5" width="26" height="22" rx="3" /><path {...p} d="M13 11l8 5-8 5z" /></>,
    git: <><circle {...p} cx="9" cy="7" r="3" /><circle {...p} cx="9" cy="25" r="3" /><circle {...p} cx="23" cy="13" r="3" /><path {...p} d="M9 10v12M23 16c0 5-6 5-12 8" /></>,
    copy: <><rect {...p} x="10" y="10" width="17" height="19" rx="2" /><path {...p} d="M6 22V5a2 2 0 0 1 2-2h13" /></>,
    task: <><rect {...p} x="4" y="4" width="24" height="24" rx="4" /><path {...p} d="M10 16l4 4 8-9" /></>,
    user: <><circle {...p} cx="16" cy="11" r="5" /><path {...p} d="M6 28c0-6 4-9 10-9s10 3 10 9" /></>,
    mail: <><rect {...p} x="3" y="7" width="26" height="18" rx="3" /><path {...p} d="M4 9l12 9 12-9" /></>,
    calendar: <><rect {...p} x="4" y="6" width="24" height="22" rx="3" /><path {...p} d="M4 12h24M11 3v6M21 3v6" /></>,
  };
  return <svg width={size} height={size} viewBox="0 0 32 32">{paths[name]}</svg>;
};
