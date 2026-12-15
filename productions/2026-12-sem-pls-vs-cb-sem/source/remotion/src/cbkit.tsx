import React from "react";
import { Easing, interpolate } from "remotion";
import { P, Icon, IconName, fontFamily, mono, useS } from "./theme";
import { useT, springAt, clamp, ease } from "./lib";
import { win, lerp } from "./kit";

/** Shorten a segment by a at the start and b at the end (to stop arrows at circle / box edges). */
export const trim = (x1: number, y1: number, x2: number, y2: number, a: number, b: number) => {
  const d = Math.hypot(x2 - x1, y2 - y1) || 1;
  const ux = (x2 - x1) / d, uy = (y2 - y1) / d;
  return { x1: x1 + ux * a, y1: y1 + uy * a, x2: x2 - ux * b, y2: y2 - uy * b };
};

/** Fade + rise wrapper at absolute position. */
export const At: React.FC<{ x: number; y: number; at: number; out?: number; w?: number; children: React.ReactNode; rise?: number; style?: React.CSSProperties; z?: number }> = ({ x, y, at, out = Infinity, w, children, rise = 24, style, z }) => {
  const t = useT();
  const o = win(t, at, out, 0.35);
  if (o <= 0) return null;
  const sp = springAt(t, at, 0.72, 12);
  return <div style={{ position: "absolute", left: x, top: y, width: w, opacity: o, transform: `translateY(${(1 - sp) * rise}px)`, zIndex: z, ...style }}>{children}</div>;
};

/** Animated strike-through over its children. */
export const Strike: React.FC<{ at: number; children: React.ReactNode; color?: string }> = ({ at, children, color = P.red }) => {
  const t = useT();
  const p = interpolate(t, [at, at + 0.35], [0, 1], { ...clamp, easing: ease });
  return (
    <span style={{ position: "relative", display: "inline-block" }}>
      <span style={{ opacity: 1 - 0.45 * p }}>{children}</span>
      <span style={{ position: "absolute", left: -6, top: "52%", height: 6, borderRadius: 3, width: `calc(${p * 100}% + 12px)`, background: color, transform: "rotate(-2deg)" }} />
    </span>
  );
};

/** Labelled chip/tag. */
export const Tag: React.FC<{ children: React.ReactNode; color?: string; solid?: boolean; size?: number; icon?: IconName; style?: React.CSSProperties }> = ({ children, color = P.blue, solid, size = 26, icon, style }) => (
  <span style={{ display: "inline-flex", alignItems: "center", gap: 10, padding: `${size * 0.34}px ${size * 0.8}px`, borderRadius: 999, fontFamily, fontSize: size, fontWeight: 700, color: solid ? (color === P.yellow ? P.ink : P.pure) : color, background: solid ? color : `${color}14`, border: `2px solid ${solid ? color : `${color}55`}`, whiteSpace: "nowrap", ...style }}>
    {icon && <Icon name={icon} size={size * 1.15} color={solid ? (color === P.yellow ? P.ink : P.pure) : color} />}
    {children}
  </span>
);

/** Editorial card with a coloured top rule. */
export const ECard: React.FC<{ children: React.ReactNode; w: number; h?: number; accent?: string; pad?: number; style?: React.CSSProperties }> = ({ children, w, h, accent = P.blue, pad = 34, style }) => {
  const s = useS();
  return (
    <div style={{ width: w, height: h, padding: pad, borderRadius: 22, background: s.card, border: `1.5px solid ${s.cardBorder}`, boxShadow: s.shadow, position: "relative", overflow: "hidden", boxSizing: "border-box", ...style }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 7, background: accent }} />
      {children}
    </div>
  );
};

/** Method badge: CB-SEM (charcoal) or PLS-SEM (cobalt). */
export const METHOD = { cb: { name: "CB-SEM", color: P.ink, long: "Covariance-Based SEM" }, pls: { name: "PLS-SEM", color: P.blue, long: "Partial Least Squares SEM" } };
export const MethodBadge: React.FC<{ m: "cb" | "pls"; size?: number; style?: React.CSSProperties }> = ({ m, size = 30, style }) => (
  <span style={{ display: "inline-flex", alignItems: "center", padding: `${size * 0.28}px ${size * 0.7}px`, borderRadius: size * 0.4, background: METHOD[m].color, color: P.pure, fontFamily, fontWeight: 800, fontSize: size, letterSpacing: -0.3, whiteSpace: "nowrap", ...style }}>{METHOD[m].name}</span>
);

const SUB = "₀₁₂₃₄₅₆₇₈₉";
const sub = (n: number) => String(n).split("").map((d) => SUB[+d]).join("");
// fixed pseudo-random "pattern" of covariation strengths (illustrative shading only, no values)
const PAT = [
  [1.0, 0, 0, 0],
  [0.72, 1.0, 0, 0],
  [0.38, 0.55, 1.0, 0],
  [0.22, 0.3, 0.64, 1.0],
];
const OFF = [
  [0, 0, 0, 0],
  [-0.4, 0, 0, 0],
  [0.42, -0.3, 0, 0],
  [0.48, 0.45, -0.38, 0],
];
/** Symbolic covariance matrix (lower triangle). kind "s" = sample, "h" = model-implied. fit 0..1 pulls the implied pattern onto the sample pattern. */
export const Matrix: React.FC<{ kind: "s" | "h" | "r"; at: number; fit?: number; cell?: number; title: string; sub?: string; color?: string }> = ({ kind, at, fit = 0, cell = 84, title, sub: subtitle, color = P.blue }) => {
  const t = useT();
  const n = 4;
  return (
    <div style={{ fontFamily }}>
      <div style={{ fontSize: 30, fontWeight: 800, color: P.ink, marginBottom: 4, letterSpacing: -0.5 }}>{title}</div>
      {subtitle && <div style={{ fontSize: 22, fontWeight: 600, color: P.gray, marginBottom: 16 }}>{subtitle}</div>}
      <div style={{ position: "relative", padding: "10px 16px", display: "inline-block" }}>
        <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 12, borderLeft: `4px solid ${P.ink}`, borderTop: `4px solid ${P.ink}`, borderBottom: `4px solid ${P.ink}` }} />
        <div style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: 12, borderRight: `4px solid ${P.ink}`, borderTop: `4px solid ${P.ink}`, borderBottom: `4px solid ${P.ink}` }} />
        {Array.from({ length: n }).map((_, i) => (
          <div key={i} style={{ display: "flex" }}>
            {Array.from({ length: n }).map((__, j) => {
              const lower = j <= i;
              const p = springAt(t, at + 0.06 * (i * n + j), 0.7, 14);
              let v = PAT[i][j];
              if (kind === "h") v = PAT[i][j] + OFF[i][j] * (1 - fit);
              if (kind === "r") v = Math.abs(OFF[i][j]) * (1 - fit) * 1.6;
              v = Math.max(0, Math.min(1, v));
              const label = kind === "s" ? `s${sub(i + 1)}${sub(j + 1)}` : kind === "h" ? `σ${sub(i + 1)}${sub(j + 1)}` : i === j ? "" : "";
              return (
                <div key={j} style={{ width: cell, height: cell, margin: 3, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", opacity: lower ? Math.min(1, p * 1.4) : 0.18 * Math.min(1, p * 1.4), transform: `scale(${0.6 + 0.4 * p})`, background: lower ? (kind === "r" ? `rgba(224,57,62,${0.08 + 0.55 * v})` : `${color}${Math.round(26 + v * 190).toString(16).padStart(2, "0")}`) : "#E6E9EF", fontFamily: mono, fontSize: cell * 0.27, fontWeight: 700, color: lower && v > 0.55 && kind !== "r" ? P.pure : P.ink }}>
                  {lower ? label : ""}
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
};

/** Semi-circular gauge (no numbers). value 0..1. */
export const Gauge: React.FC<{ value: number; label: string; size?: number; color?: string; lo?: string; hi?: string }> = ({ value, label, size = 360, color = P.ink, lo = "", hi = "" }) => {
  const r = size / 2 - 20, cx = size / 2, cy = size / 2;
  const a = Math.PI * (1 - value);
  const arc = (from: number, to: number) => {
    const x1 = cx + r * Math.cos(Math.PI * (1 - from)), y1 = cy - r * Math.sin(Math.PI * (1 - from));
    const x2 = cx + r * Math.cos(Math.PI * (1 - to)), y2 = cy - r * Math.sin(Math.PI * (1 - to));
    return `M${x1} ${y1} A${r} ${r} 0 0 1 ${x2} ${y2}`;
  };
  return (
    <div style={{ width: size, fontFamily, textAlign: "center" }}>
      <svg width={size} height={size / 2 + 30} style={{ overflow: "visible" }}>
        <path d={arc(0, 1)} stroke="#E3E6EC" strokeWidth={26} fill="none" strokeLinecap="round" />
        <path d={arc(0, Math.max(0.001, value))} stroke={color} strokeWidth={26} fill="none" strokeLinecap="round" />
        <line x1={cx} y1={cy} x2={cx + (r - 34) * Math.cos(a)} y2={cy - (r - 34) * Math.sin(a)} stroke={P.ink} strokeWidth={8} strokeLinecap="round" />
        <circle cx={cx} cy={cy} r={14} fill={P.ink} />
        {lo && <text x={20} y={cy + 34} fontSize={20} fontWeight={700} fill={P.gray} fontFamily={fontFamily}>{lo}</text>}
        {hi && <text x={size - 20} y={cy + 34} textAnchor="end" fontSize={20} fontWeight={700} fill={P.gray} fontFamily={fontFamily}>{hi}</text>}
      </svg>
      <div style={{ fontSize: 26, fontWeight: 800, color: P.ink, marginTop: 4 }}>{label}</div>
    </div>
  );
};

/** Particles travelling along a straight segment (data flow). */
export const Flow: React.FC<{ x1: number; y1: number; x2: number; y2: number; on: number; off?: number; color?: string; n?: number; speed?: number }> = ({ x1, y1, x2, y2, on, off = Infinity, color = P.blue, n = 3, speed = 0.9 }) => {
  const t = useT();
  const o = win(t, on, off, 0.3);
  if (o <= 0) return null;
  return (
    <g opacity={o}>
      {Array.from({ length: n }).map((_, k) => {
        const f = (((t - on) * speed + k / n) % 1 + 1) % 1;
        return <circle key={k} cx={x1 + (x2 - x1) * f} cy={y1 + (y2 - y1) * f} r={7} fill={color} opacity={Math.sin(f * Math.PI)} />;
      })}
    </g>
  );
};

/** Curved double-headed arrow (covariance). */
export const CovArc: React.FC<{ x1: number; y1: number; x2: number; y2: number; bend?: number; p?: number; color?: string; label?: string }> = ({ x1, y1, x2, y2, bend = -80, p = 1, color = P.red, label }) => {
  if (p <= 0) return null;
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
  const d = Math.hypot(x2 - x1, y2 - y1);
  const nx = -(y2 - y1) / d, ny = (x2 - x1) / d;
  const cx = mx + nx * bend, cy = my + ny * bend;
  const head = (x: number, y: number, fx: number, fy: number) => {
    const a = Math.atan2(y - fy, x - fx), h = 16;
    return `M${x} ${y} L${x - h * Math.cos(a - 0.42)} ${y - h * Math.sin(a - 0.42)} L${x - h * Math.cos(a + 0.42)} ${y - h * Math.sin(a + 0.42)} Z`;
  };
  return (
    <g opacity={Math.min(1, p * 2)}>
      <path d={`M${x1} ${y1} Q${cx} ${cy} ${x2} ${y2}`} fill="none" stroke={color} strokeWidth={3.5} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} />
      {p > 0.95 && <path d={head(x1, y1, cx, cy)} fill={color} />}
      {p > 0.95 && <path d={head(x2, y2, cx, cy)} fill={color} />}
      {label && p > 0.95 && (
        <text x={cx} y={cy + (bend < 0 ? -4 : 26)} textAnchor="middle" fontFamily={fontFamily} fontWeight={700} fontSize={22} fill={color}>{label}</text>
      )}
    </g>
  );
};

/** Small error-term circle. */
export const ErrC: React.FC<{ x: number; y: number; label: string; p?: number }> = ({ x, y, label, p = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${p})`} opacity={Math.min(1, p * 1.5)}>
    <circle r={24} fill={P.pure} stroke="#9AA3B2" strokeWidth={2.5} />
    <text y={8} textAnchor="middle" fontFamily={fontFamily} fontWeight={600} fontSize={21} fill={P.gray}>{label}</text>
  </g>
);

/** Dashed outline "concept" bubble (unobservable). */
export const Concept: React.FC<{ x: number; y: number; label: string; at: number; r?: number; dim?: number; focus?: number }> = ({ x, y, label, at, r = 120, dim = 0, focus = 0 }) => {
  const t = useT();
  const p = springAt(t, at, 0.6, 12);
  if (p <= 0) return null;
  const bob = Math.sin((t - at) * 1.3 + x) * 6;
  const sc = p * (1 + 0.25 * focus);
  return (
    <div style={{ position: "absolute", left: x - r, top: y - r + bob, width: 2 * r, height: 2 * r, borderRadius: r, border: `3.5px dashed ${focus > 0.5 ? P.blue : "#8C96A8"}`, background: focus > 0.5 ? "#1D4ED80F" : "#FFFFFFB3", display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", padding: 18, boxSizing: "border-box", fontFamily, fontWeight: 800, fontSize: 30, color: P.ink, lineHeight: 1.15, transform: `scale(${sc})`, opacity: Math.min(1, p * 1.5) * (1 - 0.75 * dim) }}>
      {label}
    </div>
  );
};

/** Numbered decision pillar card. */
export const Pillar: React.FC<{ icon: IconName; title: string; sub: string; at: number; w?: number; lit?: number; color?: string }> = ({ icon, title, sub: s2, at, w = 470, lit = 0, color = P.blue }) => {
  const t = useT();
  const p = springAt(t, at, 0.68, 12);
  return (
    <div style={{ width: w, opacity: Math.min(1, p * 1.5), transform: `translateY(${(1 - p) * 50}px) scale(${1 + 0.04 * lit})` }}>
      <ECard w={w} accent={color} style={{ boxShadow: lit > 0 ? "0 24px 60px #1D4ED833" : undefined }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ width: 70, height: 70, borderRadius: 18, background: `${color}16`, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Icon name={icon} size={44} color={color} />
          </div>
          <div>
            <div style={{ fontSize: 34, fontWeight: 800, letterSpacing: -0.6, color: P.ink }}>{title}</div>
            <div style={{ fontSize: 23, fontWeight: 600, color: P.gray, marginTop: 2 }}>{s2}</div>
          </div>
        </div>
      </ECard>
    </div>
  );
};

/** Check / cross row used in lists. */
export const Row: React.FC<{ at: number; icon?: IconName; color?: string; children: React.ReactNode; size?: number; tag?: string }> = ({ at, icon = "check", color = P.blue, children, size = 30, tag }) => {
  const t = useT();
  const p = springAt(t, at, 0.7, 13);
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 16, opacity: Math.min(1, p * 1.5), transform: `translateX(${(1 - p) * -30}px)`, fontFamily, fontSize: size, fontWeight: 700, color: P.ink, lineHeight: 1.2 }}>
      <div style={{ width: size * 1.45, height: size * 1.45, borderRadius: size * 0.4, background: color, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
        <Icon name={icon} size={size * 0.95} color={color === P.yellow ? P.ink : P.pure} />
      </div>
      <div style={{ flex: 1 }}>{children}</div>
      {tag && <span style={{ fontSize: size * 0.62, fontWeight: 800, letterSpacing: 1.5, textTransform: "uppercase", color: P.gray, border: "1.5px solid #D5D9E0", borderRadius: 8, padding: "4px 10px", whiteSpace: "nowrap" }}>{tag}</span>}
    </div>
  );
};

export { win, lerp, Easing, fontFamily, mono };
