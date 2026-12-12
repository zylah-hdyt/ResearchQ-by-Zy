import React, { createContext, useContext } from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { FONT_CSS } from "./fontcss";

// Fonts embedded as base64 @font-face: no network and no render wait.
if (typeof document !== "undefined" && !document.getElementById("nyl-fonts")) {
  const el = document.createElement("style");
  el.id = "nyl-fonts";
  el.textContent = FONT_CSS;
  document.head.appendChild(el);
}
export const fontFamily = "Inter, sans-serif";
export const serif = "'Source Serif 4', Georgia, serif";
export const mono = "'JetBrains Mono', monospace";

// Claude-style palette (owner override of the standard palette for this video)
export const P = {
  cream: "#F3EEE4",
  ivory: "#FAF9F5",
  white: "#FFFFFF",
  ink: "#141413",
  ink2: "#262624",
  stone: "#5E5D59",
  sand: "#E3DACB",
  orange: "#D97757",
  orangeDeep: "#C15F3C",
  kraft: "#D4A27F",
  sky: "#6A9BCC",
  olive: "#788C5D",
  green: "#3F9B6B",
  yt: "#FF0033",
};

export type Kind = "cream" | "white" | "black" | "orange";
export type Surf = { kind: Kind; bg: string; ink: string; sub: string; faint: string; card: string; cardBorder: string; accent: string; dot: string; shadow: string };
export const SURF: Record<Kind, Surf> = {
  cream: { kind: "cream", bg: P.cream, ink: P.ink, sub: P.stone, faint: "#14141314", card: P.white, cardBorder: P.sand, accent: P.orange, dot: "#1414132A", shadow: "0 24px 60px #3B2A1A1F" },
  white: { kind: "white", bg: P.white, ink: P.ink, sub: P.stone, faint: "#14141310", card: P.ivory, cardBorder: "#E9E3D8", accent: P.orange, dot: "#14141322", shadow: "0 24px 60px #3B2A1A1A" },
  black: { kind: "black", bg: P.ink, ink: P.ivory, sub: "#ABA89E", faint: "#FAF9F516", card: "#21201E", cardBorder: "#3A3935", accent: P.orange, dot: "#FAF9F52A", shadow: "0 30px 80px #00000099" },
  orange: { kind: "orange", bg: P.orange, ink: P.ink, sub: "#4A2617", faint: "#1414131F", card: P.ivory, cardBorder: "#14141322", accent: P.ink, dot: "#14141330", shadow: "0 26px 60px #5A2A1544" },
};
const SurfCtx = createContext<Surf>(SURF.cream);
export const useS = () => useContext(SurfCtx);
export const SurfProvider: React.FC<{ kind: Kind; children: React.ReactNode }> = ({ kind, children }) => <SurfCtx.Provider value={SURF[kind]}>{children}</SurfCtx.Provider>;

/** Claude-style spark (own procedural drawing of the motif). */
const RAYS: [number, number][] = [[0, 1], [31, 0.86], [62, 0.97], [95, 0.8], [124, 1], [153, 0.88], [184, 0.96], [214, 0.82], [242, 1], [272, 0.9], [303, 0.98], [333, 0.84]];
export const Spark: React.FC<{ size?: number; color?: string; rotate?: number; grow?: number; style?: React.CSSProperties }> = ({ size = 80, color = P.orange, rotate = 0, grow = 1, style }) => (
  <svg width={size} height={size} viewBox="-50 -50 100 100" style={{ transform: `rotate(${rotate}deg)`, flexShrink: 0, overflow: "visible", ...style }}>
    {RAYS.map(([a, l], i) => {
      const r = (a * Math.PI) / 180;
      const g = Math.max(0, Math.min(1, grow * 1.6 - (i / RAYS.length) * 0.6));
      const len = 6 + (46 * l - 6) * g;
      return g > 0 ? <line key={i} x1={Math.cos(r) * 6} y1={Math.sin(r) * 6} x2={Math.cos(r) * len} y2={Math.sin(r) * len} stroke={color} strokeWidth={8.5} strokeLinecap="round" /> : null;
    })}
  </svg>
);

/** Background surface: colour, drifting dot grid, soft blobs and floating sparks. Provides tokens to children. */
export const Surface: React.FC<{ kind: Kind; children?: React.ReactNode; deco?: "full" | "min" | "none"; seed?: number }> = ({ kind, children, deco = "full", seed = 0 }) => {
  const f = useCurrentFrame();
  const s = SURF[kind];
  const t = f / 30;
  const blobA = kind === "orange" ? "#F0A080AA" : kind === "black" ? "#D9775738" : "#D9775733";
  const blobB = kind === "orange" ? "#B9573A99" : kind === "black" ? "#6A9BCC26" : "#D4A27F3A";
  const sparks = [
    { x: 4, y: 14, s: 46 }, { x: 93, y: 10, s: 34 }, { x: 90, y: 74, s: 58 }, { x: 7, y: 76, s: 30 }, { x: 52, y: 4, s: 24 },
  ];
  return (
    <SurfCtx.Provider value={s}>
      <AbsoluteFill style={{ background: s.bg, fontFamily, color: s.ink, overflow: "hidden" }}>
        {deco !== "none" && (
          <>
            <AbsoluteFill
              style={{
                backgroundImage: `radial-gradient(${s.dot} 1.7px, transparent 1.8px)`,
                backgroundSize: "36px 36px",
                backgroundPosition: `${(t * 6) % 36}px ${(t * 3) % 36}px`,
                WebkitMaskImage: "radial-gradient(ellipse 75% 70% at 50% 50%, transparent 25%, black 95%)",
              }}
            />
            <div style={{ position: "absolute", width: 900, height: 900, borderRadius: 450, left: -260 + 60 * Math.sin(t * 0.3 + seed), top: -380 + 40 * Math.cos(t * 0.25 + seed), background: `radial-gradient(circle, ${blobA}, transparent 65%)` }} />
            <div style={{ position: "absolute", width: 1000, height: 1000, borderRadius: 500, right: -330 + 50 * Math.cos(t * 0.22 + seed), bottom: -460 + 50 * Math.sin(t * 0.28 + seed), background: `radial-gradient(circle, ${blobB}, transparent 65%)` }} />
          </>
        )}
        {deco === "full" &&
          sparks.map((p, i) => (
            <div key={i} style={{ position: "absolute", left: `${p.x}%`, top: `${p.y + 1.5 * Math.sin(t * 0.6 + i * 1.7 + seed)}%`, opacity: kind === "orange" ? 0.25 : 0.2 }}>
              <Spark size={p.s} color={kind === "orange" ? P.ink : P.orange} rotate={t * (i % 2 ? -12 : 9) + i * 40} />
            </div>
          ))}
        {children}
      </AbsoluteFill>
    </SurfCtx.Provider>
  );
};

export const Eyebrow: React.FC<{ children: React.ReactNode; color?: string }> = ({ children, color }) => {
  const s = useS();
  const c = color ?? s.accent;
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 26, fontWeight: 700, letterSpacing: 5, textTransform: "uppercase", color: c }}>
      <Spark size={28} color={c} />
      {children}
    </div>
  );
};

export const H: React.FC<{ children: React.ReactNode; size?: number; style?: React.CSSProperties; sans?: boolean }> = ({ children, size = 72, style, sans }) => (
  <div style={{ fontFamily: sans ? fontFamily : serif, fontSize: size, fontWeight: sans ? 800 : 600, letterSpacing: sans ? -1.5 : -0.5, lineHeight: 1.12, ...style }}>{children}</div>
);

/** Emphasis inside a headline: orange italic serif with a hand-drawn underline that draws on with `p`. */
export const Em: React.FC<{ children: React.ReactNode; color?: string; p?: number }> = ({ children, color, p = 1 }) => {
  const s = useS();
  const c = color ?? (s.kind === "orange" ? P.ivory : P.orange);
  return (
    <span style={{ position: "relative", color: c, fontStyle: "italic", whiteSpace: "nowrap" }}>
      {children}
      <svg viewBox="0 0 100 10" preserveAspectRatio="none" style={{ position: "absolute", left: 0, bottom: "-0.14em", width: "100%", height: "0.22em", overflow: "visible" }}>
        <path d="M1 7 C 25 2, 60 2, 99 5" fill="none" stroke={c} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} vectorEffect="non-scaling-stroke" style={{ strokeWidth: 5 }} />
      </svg>
    </span>
  );
};

export const Card: React.FC<{ children: React.ReactNode; accent?: string; width?: number; style?: React.CSSProperties; dark?: boolean }> = ({ children, accent, width = 500, style, dark }) => {
  const s = useS();
  return (
    <div
      style={{
        width,
        padding: "40px 44px",
        borderRadius: 28,
        background: dark ? P.ink : s.card,
        color: dark ? P.ivory : s.kind === "black" ? P.ivory : P.ink,
        border: `1.5px solid ${dark ? "#3A3935" : s.cardBorder}`,
        boxShadow: s.shadow,
        position: "relative",
        overflow: "hidden",
        ...style,
      }}
    >
      {accent && <div style={{ position: "absolute", left: 0, top: 0, right: 0, height: 8, background: accent }} />}
      {children}
    </div>
  );
};

export const Pill: React.FC<{ children: React.ReactNode; color?: string; solid?: boolean; size?: number }> = ({ children, color, solid, size = 24 }) => {
  const s = useS();
  const c = color ?? s.accent;
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 10, padding: "10px 22px", borderRadius: 999, fontSize: size, fontWeight: 700, color: solid ? (c === P.ink ? P.ivory : P.white) : c, border: `2px solid ${c}`, background: solid ? c : `${c}14` }}>
      {children}
    </span>
  );
};

export type IconName = "chat" | "terminal" | "pulse" | "folder" | "file" | "play" | "git" | "copy" | "task" | "user" | "mail" | "calendar" | "thumb" | "bell" | "globe" | "lock" | "sun" | "moon" | "bolt" | "check" | "cloud" | "code" | "phone" | "laptop" | "book" | "chart";
export const Icon: React.FC<{ name: IconName; size?: number; color?: string; stroke?: number }> = ({ name, size = 56, color, stroke = 2.2 }) => {
  const s = useS();
  const c = color ?? s.accent;
  const p = { fill: "none", stroke: c, strokeWidth: stroke, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  const paths: Record<IconName, React.ReactNode> = {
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
    thumb: <><path {...p} d="M10 14l5-10c2 0 4 1.5 3.5 4L18 12h7a3 3 0 0 1 3 3.5l-2 9A3 3 0 0 1 23 27H10z" /><rect {...p} x="3" y="14" width="7" height="13" rx="1.5" /></>,
    bell: <><path {...p} d="M8 22V14a8 8 0 0 1 16 0v8l3 3H5z" /><path {...p} d="M13 28a3 3 0 0 0 6 0" /></>,
    globe: <><circle {...p} cx="16" cy="16" r="12" /><path {...p} d="M4 16h24M16 4c4 4 4 20 0 24M16 4c-4 4-4 20 0 24" /></>,
    lock: <><rect {...p} x="6" y="14" width="20" height="14" rx="3" /><path {...p} d="M11 14V10a5 5 0 0 1 10 0v4" /></>,
    sun: <><circle {...p} cx="16" cy="16" r="6" /><path {...p} d="M16 2v4M16 26v4M2 16h4M26 16h4M6 6l3 3M23 23l3 3M6 26l3-3M23 9l3-3" /></>,
    moon: <path {...p} d="M24 20A10 10 0 0 1 12 6a10 10 0 1 0 12 14z" />,
    bolt: <path {...p} d="M18 3L6 18h9l-1 11 12-15h-9z" />,
    check: <path {...p} d="M6 17l6 6 14-14" />,
    cloud: <path {...p} d="M9 25a6 6 0 0 1-1-12 8 8 0 0 1 15-2 6 6 0 0 1 1 14z" />,
    code: <path {...p} d="M11 9l-7 7 7 7M21 9l7 7-7 7M18 6l-4 20" />,
    phone: <><rect {...p} x="9" y="3" width="14" height="26" rx="3" /><path {...p} d="M14 25h4" /></>,
    laptop: <><rect {...p} x="6" y="6" width="20" height="14" rx="2" /><path {...p} d="M3 25h26l-2-4H5z" /></>,
    book: <><path {...p} d="M4 6c5-2 9-1 12 2v19c-3-3-7-4-12-2z" /><path {...p} d="M28 6c-5-2-9-1-12 2v19c3-3 7-4 12-2z" /></>,
    chart: <path {...p} d="M4 27h24M8 23v-7M14 23V9M20 23v-10M26 23V6" />,
  };
  return <svg width={size} height={size} viewBox="0 0 32 32" style={{ flexShrink: 0 }}>{paths[name]}</svg>;
};

/* ---------- Brand marks ---------- */
export const ClaudeLogo: React.FC<{ height?: number; light?: boolean }> = ({ height = 80, light }) => (
  <Img src={staticFile(`brand/${light ? "claude-logo-light" : "claude-logo"}.png`)} style={{ height, width: "auto" }} />
);
/** Claude Code tile: black app tile with an orange pixel-block ">_" prompt, in the style of the pixel CLAUDE CODE logo. */
const CODE_PX: [number, number][] = [[2, 2], [3, 3], [4, 4], [3, 5], [2, 6], [5, 6], [6, 6], [7, 6]];
export const CodeIcon: React.FC<{ size?: number; style?: React.CSSProperties }> = ({ size = 90, style }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{ flexShrink: 0, filter: "drop-shadow(0 8px 18px #0000002A)", ...style }}>
    <rect x="2" y="2" width="96" height="96" rx="24" fill={P.ink} />
    {CODE_PX.map(([c, r], i) => <rect key={`s${i}`} x={10 + c * 8 + 2.4} y={14 + r * 8 + 2.4} width={8} height={8} fill="#000000" />)}
    {CODE_PX.map(([c, r], i) => <rect key={i} x={10 + c * 8} y={14 + r * 8} width={8} height={8} fill={P.orange} stroke="#9E4A2E" strokeWidth={0.6} />)}
  </svg>
);
export const CodePixel: React.FC<{ width?: number }> = ({ width = 600 }) => <Img src={staticFile("brand/claude-code-pixel.png")} style={{ width, height: "auto" }} />;

/** Claude Duet app icon (official SVG from assets.claude.com). */
export const DuetMark: React.FC<{ size?: number }> = ({ size = 90 }) => (
  <Img src={staticFile("brand/claude-duet-icon.svg")} style={{ width: size, height: size, filter: "drop-shadow(0 8px 18px #0000002A)", flexShrink: 0 }} />
);
export const SparkTile: React.FC<{ size?: number }> = ({ size = 90 }) => (
  <div style={{ width: size, height: size, borderRadius: size * 0.24, background: P.ivory, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 8px 18px #0000002A", flexShrink: 0 }}>
    <Spark size={size * 0.68} />
  </div>
);

/** YouTube logo (red rounded rectangle with play triangle). */
export const YouTubeLogo: React.FC<{ height?: number; word?: boolean; dark?: boolean }> = ({ height = 60, word = true, dark }) => (
  <div style={{ display: "inline-flex", alignItems: "center", gap: height * 0.14 }}>
    <svg height={height} width={height * 1.42} viewBox="0 0 142 100" style={{ flexShrink: 0 }}>
      <rect x="0" y="0" width="142" height="100" rx="26" fill={P.yt} />
      <path d="M57 28 L97 50 L57 72 Z" fill="#FFFFFF" />
    </svg>
    {word && <span style={{ fontFamily, fontWeight: 800, fontSize: height * 0.72, letterSpacing: -height * 0.03, color: dark ? P.ivory : P.ink }}>YouTube</span>}
  </div>
);

/** NotYourLecture wordmark. */
export const NYL: React.FC<{ size?: number; color?: string; accent?: string }> = ({ size = 40, color, accent = P.orange }) => {
  const s = useS();
  return (
    <span style={{ fontFamily, fontWeight: 800, fontSize: size, letterSpacing: -size * 0.03, color: color ?? s.ink, whiteSpace: "nowrap" }}>
      Not<span style={{ color: accent }}>Your</span>Lecture
    </span>
  );
};
export const NYLAvatar: React.FC<{ size?: number }> = ({ size = 80 }) => (
  <div style={{ width: size, height: size, borderRadius: size / 2, background: P.ink, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, border: `${Math.max(2, size * 0.045)}px solid ${P.orange}` }}>
    <span style={{ fontFamily, fontWeight: 800, fontSize: size * 0.32, color: P.ivory, letterSpacing: -1 }}>
      N<span style={{ color: P.orange }}>Y</span>L
    </span>
  </div>
);

/** Mouse cursor arrow. */
export const Cursor: React.FC<{ size?: number }> = ({ size = 54 }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" style={{ filter: "drop-shadow(0 4px 6px #00000055)", overflow: "visible" }}>
    <path d="M6 3 L6 26 L12 20 L16 29 L20 27 L16 18 L25 18 Z" fill={P.white} stroke={P.ink} strokeWidth={2} strokeLinejoin="round" />
  </svg>
);
