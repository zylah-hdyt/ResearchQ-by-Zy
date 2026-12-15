import React from "react";
import { Easing, interpolate } from "remotion";
import { P, Icon, IconName, mono, useS } from "./theme";
import { useT, springAt, clamp, Appear, SectionTitle } from "./lib";

/** Opacity window: fades in at `a`, out at `b`. */
export const win = (t: number, a: number, b = Infinity, d = 0.35) => {
  const i = interpolate(t, [a, a + d], [0, 1], clamp);
  const o = Number.isFinite(b) ? interpolate(t, [b - d, b], [1, 0], clamp) : 1;
  return Math.min(i, o);
};
export const lerp = (t: number, a: number, b: number, from: number, to: number, e = Easing.bezier(0.65, 0, 0.35, 1)) =>
  interpolate(t, [a, b], [from, to], { ...clamp, easing: e });

/** Absolute box in 1920x1080 coordinates. */
export const Abs: React.FC<{ x: number; y: number; w?: number; h?: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ x, y, w, h, children, style }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: h, ...style }}>{children}</div>
);

/** Phase: renders children only inside [from, to) with a short cross-fade. */
export const Phase: React.FC<{ from: number; to?: number; children: React.ReactNode; d?: number }> = ({ from, to = Infinity, children, d = 0.35 }) => {
  const t = useT();
  if (t < from || t >= to) return null;
  const o = win(t, from, to, d);
  return <div style={{ position: "absolute", inset: 0, opacity: o }}>{children}</div>;
};

/** Section opener that docks into the top-left corner at `dock`. */
export const SceneHead: React.FC<{ n: string; title: string; sub?: string; at: number; dock: number }> = ({ n, title, sub, at, dock }) => {
  const t = useT();
  const d = lerp(t, dock, dock + 0.7, 0, 1);
  const top = 370 - (370 - 112) * d;
  const sc = 1 - 0.6 * d;
  const subO = win(t, at + 0.5, dock + 0.2, 0.3);
  return (
    <div style={{ position: "absolute", left: 120, top, transform: `scale(${sc})`, transformOrigin: "0 0", zIndex: 4 }}>
      <SectionTitle n={n} title={title} at={at} />
      {sub && <div style={{ position: "absolute", left: 0, top: 210, fontSize: 36, fontWeight: 600, color: P.gray, opacity: subO, whiteSpace: "nowrap" }}>{sub}</div>}
    </div>
  );
};

/** Sub-step heading (numbered tile + title). */
export const StepHead: React.FC<{ k: string; title: string; sub?: string; at: number; subAt?: number; top?: number; color?: string }> = ({ k, title, sub, at, subAt, top = 118, color = P.cyan }) => (
  <div style={{ position: "absolute", left: 120, top, zIndex: 4 }}>
    <Appear at={at} x={-30} y={0}>
      <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
        <div style={{ minWidth: 78, height: 78, padding: "0 14px", borderRadius: 18, background: color, color: color === P.yellow || color === P.amber ? P.ink : P.pure, fontFamily: mono, fontWeight: 800, fontSize: 40, display: "flex", alignItems: "center", justifyContent: "center" }}>{k}</div>
        <div>
          <div style={{ fontSize: 50, fontWeight: 800, letterSpacing: -1, lineHeight: 1.05 }}>{title}</div>
          {sub && (
            <Appear at={subAt ?? at + 0.2} y={10}>
              <div style={{ fontSize: 28, fontWeight: 600, color: P.gray, marginTop: 6 }}>{sub}</div>
            </Appear>
          )}
        </div>
      </div>
    </Appear>
  </div>
);

export const CheckBadge: React.FC<{ at: number; size?: number; color?: string; icon?: IconName }> = ({ at, size = 52, color = P.green, icon = "check" }) => {
  const t = useT();
  const p = springAt(t, at, 0.5, 16);
  if (p <= 0) return <div style={{ width: size, height: size, flexShrink: 0 }} />;
  return (
    <div style={{ width: size, height: size, borderRadius: size / 2, background: color, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${p})`, flexShrink: 0 }}>
      <Icon name={icon} size={size * 0.62} color={P.pure} stroke={3.4} />
    </div>
  );
};

/* ---------------- Roadmap (5 stages) ---------------- */
export const RM: [string, IconName, string][] = [
  ["Data & Model", "table", "persiapan"],
  ["PLS Algorithm", "cpu", "estimasi awal"],
  ["Outer Model", "target", "kualitas pengukuran"],
  ["Inner Model", "flow", "hubungan struktural"],
  ["Bootstrapping", "layers", "uji hipotesis"],
];
const BX = (i: number) => 140 + i * 340; // left edge, width 280
export const RM_Y = 440; // top edge, height 160

export const Roadmap: React.FC<{
  show: number; // first box appears
  lit?: number[]; // light-up times per box
  subs?: boolean;
  checks?: number[];
  branch?: number;
  branchLabel?: string;
  branchSub?: string;
  branchSubAt?: number;
  branchDim?: number;
  jump?: number;
  lock?: number;
  lockBox?: number;
}> = ({ show, lit = [], subs = true, checks = [], branch, branchLabel = "Mediasi / Moderasi", branchSub, branchSubAt, branchDim = 0, jump, lock, lockBox = 2 }) => {
  const t = useT();
  const bx = BX(4) + 140;
  const bp = branch !== undefined ? lerp(t, branch, branch + 0.7, 0, 1) : 0;
  const jp = jump !== undefined ? lerp(t, jump, jump + 1.0, 0, 0.5, Easing.out(Easing.cubic)) : 0;
  const lp = lock !== undefined ? springAt(t, lock, 0.45, 16) : 0;
  const shake = lock !== undefined && t > lock ? Math.sin((t - lock) * 40) * 10 * Math.exp(-(t - lock) * 5) : 0;
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        {RM.slice(0, 4).map((_, i) => {
          const p = lerp(t, show + 0.15 * (i + 1), show + 0.15 * (i + 1) + 0.4, 0, 1);
          const on = lit[i + 1] !== undefined && t >= lit[i + 1];
          return <line key={i} x1={BX(i) + 288} y1={RM_Y + 80} x2={BX(i) + 288 + 44 * p} y2={RM_Y + 80} stroke={on ? P.cyan : "#B8C2D3"} strokeWidth={4} strokeLinecap="round" />;
        })}
        {bp > 0 && (
          <g opacity={1 - branchDim * 0.65}>
            <path d={`M${bx} ${RM_Y + 160} L${bx} ${RM_Y + 160 + 120 * bp}`} stroke={P.cyan} strokeWidth={4} strokeDasharray="12 10" fill="none" />
          </g>
        )}
        {jump !== undefined && jp > 0 && (
          <g>
            <path d={`M${BX(0) + 140} ${RM_Y - 10} Q ${BX(2) + 140} ${RM_Y - 200} ${BX(4) + 140} ${RM_Y - 10}`} fill="none" stroke="#B8C2D388" strokeWidth={4} strokeDasharray="10 12" />
            <path d={`M${BX(0) + 140} ${RM_Y - 10} Q ${BX(2) + 140} ${RM_Y - 200} ${BX(4) + 140} ${RM_Y - 10}`} fill="none" stroke={P.amber} strokeWidth={7} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - jp} strokeLinecap="round" />
          </g>
        )}
      </svg>
      {RM.map(([name, icon, sub], i) => {
        const p = springAt(t, show + 0.15 * i, 0.7, 13);
        const on = lit[i] !== undefined ? interpolate(t, [lit[i], lit[i] + 0.3], [0, 1], clamp) : 0;
        const pulse = lit[i] !== undefined && t > lit[i] ? Math.exp(-(t - lit[i]) * 3) : 0;
        const locked = lock !== undefined && i === lockBox && t >= lock;
        const bc = locked ? P.amber : on > 0.5 ? P.cyan : "#D5DCE8";
        return (
          <div key={i} style={{ position: "absolute", left: BX(i), top: RM_Y, width: 280, height: 160, opacity: Math.min(1, p * 1.5), transform: `translateY(${(1 - p) * 40}px) scale(${1 + pulse * 0.06})` }}>
            <div style={{ width: "100%", height: "100%", borderRadius: 22, background: on > 0.5 ? P.card2 : P.card, border: `3px solid ${bc}`, boxShadow: on > 0 ? `0 0 ${40 * on}px ${P.cyan}55` : "none", display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 24px", gap: 12 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <span style={{ fontFamily: mono, fontWeight: 800, fontSize: 24, color: on > 0.5 ? P.cyan : P.dim }}>0{i + 1}</span>
                <Icon name={icon} size={34} color={on > 0.5 ? P.cyan : P.dim} />
              </div>
              <div style={{ fontSize: 31, fontWeight: 800, color: on > 0.3 ? P.white : P.gray, letterSpacing: -0.5 }}>{name}</div>
            </div>
            {subs && lit[i] !== undefined && (
              <div style={{ position: "absolute", top: 176, left: 0, width: 280, textAlign: "center", fontSize: 24, fontWeight: 600, color: P.gray, opacity: on }}>{sub}</div>
            )}
            {checks[i] !== undefined && (
              <div style={{ position: "absolute", right: -18, top: -18 }}>
                <CheckBadge at={checks[i]} size={50} />
              </div>
            )}
            {locked && (
              <div style={{ position: "absolute", left: 140 - 46, top: -151, transform: `scale(${lp}) rotate(${shake}deg)` }}>
                <div style={{ width: 92, height: 92, borderRadius: 24, background: P.amber, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: `0 0 40px ${P.amber}88` }}>
                  <Icon name="lock" size={56} color={P.ink} stroke={2.8} />
                </div>
              </div>
            )}
          </div>
        );
      })}
      {bp > 0.6 && (
        <div style={{ position: "absolute", left: bx - 170, top: RM_Y + 290, width: 340, opacity: Math.min(1, (bp - 0.6) * 2.5) * (1 - branchDim * 0.65), textAlign: "center" }}>
          <div style={{ display: "inline-block", padding: "16px 26px", borderRadius: 18, border: `3px dashed ${P.cyan}`, background: "#EAF2FF", fontSize: 28, fontWeight: 800 }}>{branchLabel}</div>
          {branchSub && (
            <Appear at={branchSubAt ?? branch! + 0.6} y={10}>
              <div style={{ marginTop: 12, fontSize: 23, fontWeight: 700, color: P.cyan }}>{branchSub}</div>
            </Appear>
          )}
        </div>
      )}
    </div>
  );
};

/* ---------------- Zone scale with per-zone timing ---------------- */
export type Zone = { a: number; b: number; c: string; label?: string; at: number };
export const ZoneScale: React.FC<{ min: number; max: number; zones: Zone[]; marks: number[]; show: number; width?: number; fmt?: (v: number) => string; marker?: number; markerAt?: number; markerLabel?: string }> = ({ min, max, zones, marks, show, width = 1500, fmt = (v) => v.toFixed(2).replace(".", ","), marker, markerAt, markerLabel }) => {
  const t = useT();
  const X = (v: number) => ((v - min) / (max - min)) * width;
  const p = lerp(t, show, show + 0.8, 0, 1);
  const mp = markerAt !== undefined ? springAt(t, markerAt, 0.6, 12) : 0;
  return (
    <div style={{ position: "relative", width, height: 190 }}>
      <div style={{ position: "absolute", top: 46, left: 0, width, height: 54, borderRadius: 14, overflow: "hidden", background: "#E8ECF3", clipPath: `inset(0 ${(1 - p) * 100}% 0 0)` }}>
        {zones.map((z, i) => {
          const zp = lerp(t, z.at, z.at + 0.5, 0, 1);
          return <div key={i} style={{ position: "absolute", left: X(z.a), width: (X(z.b) - X(z.a)) * zp, top: 0, bottom: 0, background: z.c }} />;
        })}
      </div>
      {zones.map((z, i) =>
        z.label ? (
          <div key={`l${i}`} style={{ position: "absolute", left: X(z.a) - 40, width: X(z.b) - X(z.a) + 80, top: 0, textAlign: "center", fontSize: 25, fontWeight: 800, color: z.c, opacity: win(t, z.at + 0.2) }}>{z.label}</div>
        ) : null,
      )}
      {marks.map((m) => (
        <div key={m} style={{ position: "absolute", left: X(m) - 70, width: 140, top: 108, textAlign: "center", fontFamily: mono, fontSize: 30, fontWeight: 700, color: P.light, opacity: p }}>
          <div style={{ width: 3, height: 16, background: P.light, margin: "0 auto 6px" }} />
          {fmt(m)}
        </div>
      ))}
      {marker !== undefined && mp > 0 && (
        <div style={{ position: "absolute", left: X(marker) - 16, top: 26 - (1 - mp) * 30, opacity: Math.min(1, mp * 1.5), width: 32, height: 94, borderRadius: 9, border: `5px solid ${P.white}`, boxShadow: `0 0 26px ${P.cyan}` }}>
          {markerLabel && <div style={{ position: "absolute", top: -50, left: -80, width: 190, textAlign: "center", fontFamily: mono, fontSize: 26, fontWeight: 800, color: P.white }}>{markerLabel}</div>}
        </div>
      )}
    </div>
  );
};

/** Glass panel used for diagrams. */
export const Panel: React.FC<{ x: number; y: number; w: number; h: number; children: React.ReactNode; title?: string; accent?: string; at?: number; style?: React.CSSProperties }> = ({ x, y, w, h, children, title, accent = P.cyan, at, style }) => {
  const t = useT();
  const p = at !== undefined ? springAt(t, at, 0.7, 12) : 1;
  const s = useS();
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, borderRadius: 24, background: s.card, border: `1.5px solid ${s.cardBorder}`, boxShadow: s.shadow, opacity: Math.min(1, p * 1.6), transform: `translateY(${(1 - p) * 50}px)`, overflow: "hidden", ...style }}>
      {title && <div style={{ position: "absolute", left: 28, top: 22, fontSize: 28, fontWeight: 800, color: accent, letterSpacing: 0.5 }}>{title}</div>}
      {children}
    </div>
  );
};

/** Normal curve path (for tails). */
export const normY = (z: number) => Math.exp(-(z * z) / 2);
export const curvePath = (W: number, H: number, z0 = -3.6, z1 = 3.6, from = z0, to = z1, closed = false) => {
  const X = (z: number) => ((z - z0) / (z1 - z0)) * W;
  const Y = (z: number) => H - normY(z) * (H - 20);
  const pts: string[] = [];
  const n = 80;
  for (let i = 0; i <= n; i++) {
    const z = from + ((to - from) * i) / n;
    pts.push(`${X(z).toFixed(1)} ${Y(z).toFixed(1)}`);
  }
  let d = `M${pts[0]} L${pts.slice(1).join(" L")}`;
  if (closed) d += ` L${X(to).toFixed(1)} ${H} L${X(from).toFixed(1)} ${H} Z`;
  return d;
};
