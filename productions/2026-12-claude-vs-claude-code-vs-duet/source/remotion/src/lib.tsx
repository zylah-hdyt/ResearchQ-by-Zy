import React, { createContext, useContext } from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig, Img, staticFile, AbsoluteFill } from "remotion";
import words from "./words.json";
import { Icon, IconName, P, Spark, useS, Cursor, NYLAvatar, YouTubeLogo, fontFamily } from "./theme";

type W = { s: number; e: number; w: string };
const WORDS = words as W[];

/** Start time (s) of the first spoken word `w` at or after `after` seconds. Throws if missing so mistakes surface at render time. */
export const at = (w: string, after = 0): number => {
  const hit = WORDS.find((o) => o.s >= after - 0.05 && o.w === w.toLowerCase());
  if (!hit) throw new Error(`word "${w}" not found after ${after}s`);
  return hit.s;
};

/** Global time in seconds (scenes are rendered against the master voiceover timeline). */
export const useT = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return f / fps;
};

export const ease = Easing.bezier(0.22, 1, 0.36, 1);
export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
/** 0→1 progress of an entrance that starts at `start` seconds. */
export const useIn = (start: number, dur = 0.5) => {
  const t = useT();
  return interpolate(t, [start, start + dur], [0, 1], { ...clamp, easing: ease });
};
/** Damped spring 0→1 (overshoots, rings out) — the "lands" feel instead of a fade. */
export const springAt = (t: number, start: number, zeta = 0.55, omega = 15) => {
  const x = t - start;
  if (x <= 0) return 0;
  const wd = omega * Math.sqrt(1 - zeta * zeta);
  return 1 - Math.exp(-zeta * omega * x) * (Math.cos(wd * x) + ((zeta * omega) / wd) * Math.sin(wd * x));
};
export const useSpring = (start: number, zeta?: number, omega?: number) => springAt(useT(), start, zeta, omega);

export const Appear: React.FC<{ at: number; children: React.ReactNode; y?: number; x?: number; dur?: number; style?: React.CSSProperties; scale?: boolean; rot?: number }> = ({ at: start, children, y = 30, x = 0, dur = 0.35, style, scale, rot = 0 }) => {
  const t = useT();
  const op = interpolate(t, [start, start + dur], [0, 1], clamp);
  const sp = springAt(t, start);
  return (
    <div style={{ opacity: op, transform: `translate(${(1 - sp) * x}px, ${(1 - sp) * y}px) ${scale ? `scale(${0.7 + 0.3 * sp})` : ""} rotate(${(1 - sp) * rot}deg)`, ...style }}>
      {children}
    </div>
  );
};

/** Highlight 0→1 between `on` and optional `off`. */
export const useOn = (on: number, off = Infinity, dur = 0.35) => {
  const t = useT();
  const a = interpolate(t, [on, on + dur], [0, 1], clamp);
  const b = Number.isFinite(off) ? interpolate(t, [off, off + dur], [1, 0], clamp) : 1;
  return Math.min(a, b);
};

export const SceneCtx = createContext<{ start: number; end: number }>({ start: 0, end: 0 });
export const useScene = () => useContext(SceneCtx);

/** Full-bleed photo with slow push-in and a grade toward the surface colour (text side on the left). */
export const Broll: React.FC<{ src: string; from?: number; to?: number; originX?: number; originY?: number }> = ({ src, from = 1.04, to = 1.14, originX = 50, originY = 50 }) => {
  const t = useT();
  const s = useS();
  const { start, end } = useScene();
  const k = interpolate(t, [start, end], [from, to], clamp);
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <Img src={staticFile(`broll/${src}.jpg`)} style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${k})`, transformOrigin: `${originX}% ${originY}%`, filter: s.kind === "black" ? "saturate(0.7) brightness(0.8)" : "saturate(0.85) sepia(0.12)" }} />
      <AbsoluteFill style={{ background: `linear-gradient(90deg, ${s.bg}F7 0%, ${s.bg}E6 38%, ${s.bg}55 70%, ${s.bg}10 100%)` }} />
      <AbsoluteFill style={{ background: `linear-gradient(0deg, ${s.bg}CC 0%, transparent 30%)` }} />
    </AbsoluteFill>
  );
};

/** Halftone paper-collage B-roll: pieces assemble from empty (print, coloured paper, tape, sticker). */
export const Collage: React.FC<{ src: string; start: number; x?: number; y?: number; w?: number; tilt?: number; paper?: string; sticker?: React.ReactNode; tag?: string }> = ({ src, start, x = 960, y = 150, w = 820, tilt = -3, paper = P.orange, sticker, tag }) => {
  const t = useT();
  const { end } = useScene();
  const h = w * 0.5625;
  const piece = (d: number) => springAt(t, start + d, 0.6, 13);
  const pA = piece(0), pB = piece(0.12), pC = piece(0.3), pD = piece(0.45), pE = piece(0.6);
  const drift = interpolate(t, [start, Math.max(start + 1, end)], [0, 1], clamp);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h + 120 }}>
      <div style={{ position: "absolute", left: 50, top: 40, width: w, height: h, background: paper, transform: `translate(${(1 - pA) * 500}px, ${(1 - pA) * -80}px) rotate(${4 + (1 - pA) * 20}deg)`, boxShadow: "0 18px 40px #3B2A1A33", opacity: Math.min(1, pA * 2) }} />
      <div style={{ position: "absolute", left: -70, top: h - 120, width: 200, height: 200, borderRadius: 100, background: P.kraft, transform: `scale(${pB})`, boxShadow: "0 10px 26px #3B2A1A33" }} />
      <div style={{ position: "absolute", left: 0, top: 0, width: w, height: h, padding: 12, background: P.ivory, boxShadow: "0 26px 50px #3B2A1A40", transform: `translate(${(1 - pC) * -600}px, ${(1 - pC) * 120}px) rotate(${tilt + (1 - pC) * -14}deg)`, opacity: Math.min(1, pC * 2), overflow: "hidden" }}>
        <div style={{ width: "100%", height: "100%", overflow: "hidden" }}>
          <Img src={staticFile(`broll/ht_${src}.jpg`)} style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${1.04 + drift * 0.08})` }} />
        </div>
      </div>
      <div style={{ position: "absolute", left: w * 0.42, top: -26, width: 170, height: 44, background: "#EBDBBCD0", transform: `rotate(${-6 + (1 - pD) * 30}deg) scale(${pD})`, boxShadow: "0 4px 10px #3B2A1A22" }} />
      <div style={{ position: "absolute", left: -40, top: 40, width: 140, height: 40, background: "#EBDBBCC8", transform: `rotate(-38deg) scale(${pD})` }} />
      <div style={{ position: "absolute", right: -50, bottom: 60, transform: `scale(${pE}) rotate(${(1 - pE) * -90 + 8}deg)` }}>
        {sticker ?? (
          <div style={{ width: 150, height: 150, borderRadius: 75, background: P.ink, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 12px 26px #0000004D" }}>
            <Spark size={96} rotate={t * 20} />
          </div>
        )}
      </div>
      {tag && (
        <div style={{ position: "absolute", left: 40, top: h + 34, transform: `translateY(${(1 - pE) * 40}px) rotate(-2deg)`, opacity: Math.min(1, pE), background: P.ink, color: P.ivory, fontFamily, fontWeight: 700, fontSize: 26, padding: "10px 20px", letterSpacing: 1 }}>{tag}</div>
      )}
    </div>
  );
};

export const Chip: React.FC<{ at: number; children: React.ReactNode; color?: string; icon?: IconName; size?: number }> = ({ at: start, children, color, icon, size = 36 }) => {
  const s = useS();
  const c = color ?? P.orange;
  return (
    <Appear at={start} x={-60} y={0}>
      <div style={{ display: "inline-flex", alignItems: "center", gap: 18, padding: "14px 30px 14px 14px", borderRadius: 20, background: s.kind === "black" ? "#21201EF0" : "#FFFFFFF2", color: s.kind === "black" ? P.ivory : P.ink, border: `1.5px solid ${s.cardBorder}`, boxShadow: s.shadow, fontSize: size, fontWeight: 650 }}>
        {icon && (
          <div style={{ width: 62, height: 62, borderRadius: 16, background: `${c}22`, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Icon name={icon} color={c} size={38} />
          </div>
        )}
        {children}
      </div>
    </Appear>
  );
};

export const SectionTag: React.FC<{ n: string; name: string; at: number }> = ({ n, name, at: start }) => {
  const s = useS();
  return (
    <Appear at={start} y={16}>
      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
        <span style={{ fontSize: 26, fontWeight: 800, color: s.kind === "orange" ? P.orange : P.ivory, background: s.kind === "orange" ? P.ink : P.orange, borderRadius: 999, padding: "6px 18px", letterSpacing: 2 }}>{n}</span>
        <span style={{ fontSize: 28, fontWeight: 700, color: s.sub, letterSpacing: 5, textTransform: "uppercase" }}>{name}</span>
      </div>
    </Appear>
  );
};

export const IllustrationTag: React.FC<{ dark?: boolean }> = ({ dark }) => (
  <div style={{ position: "absolute", top: 16, right: 20, fontSize: 16, fontWeight: 700, letterSpacing: 2, color: dark ? "#8D8A80" : P.stone, textTransform: "uppercase", zIndex: 5 }}>Ilustrasi antarmuka</div>
);

/** Subscribe call-to-action pop-up: card slides in, cursor clicks Subscribe, then the bell rings. */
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
  const b1 = interpolate(t, [clickSub, clickSub + 0.45], [0, 1], clamp);
  return (
    <div style={{ position: "absolute", right: 56, bottom: 200, width: 600, height: 230, transform: `translateX(${(1 - inP) * 700 + outP * 700}px)`, zIndex: 40 }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: 30, background: P.white, boxShadow: "0 30px 70px #00000040", border: `1.5px solid ${P.sand}`, padding: "26px 30px", fontFamily, color: P.ink }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <NYLAvatar size={74} />
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 30, fontWeight: 800, letterSpacing: -0.5 }}>NotYourLecture</div>
            <div style={{ fontSize: 20, color: P.stone, fontWeight: 600, marginTop: 2 }}>AI & teknologi, tanpa ribet</div>
          </div>
          <YouTubeLogo height={34} word={false} />
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 26, position: "relative" }}>
          <div style={{ position: "relative", transform: `scale(${pressS})` }}>
            {b1 > 0 && b1 < 1 && <div style={{ position: "absolute", left: "50%", top: "50%", width: 300 * b1, height: 300 * b1, marginLeft: -150 * b1, marginTop: -150 * b1, borderRadius: "50%", border: `4px solid ${P.yt}`, opacity: 1 - b1 }} />}
            <div style={{ padding: "16px 34px", borderRadius: 999, background: subbed ? "#E9E6DF" : P.yt, color: subbed ? P.stone : P.white, fontSize: 28, fontWeight: 800, letterSpacing: 1, display: "flex", alignItems: "center", gap: 10, minWidth: 250, justifyContent: "center" }}>
              {subbed ? "✓ SUBSCRIBED" : "SUBSCRIBE"}
            </div>
          </div>
          <div style={{ width: 62, height: 62, borderRadius: 31, background: t >= clickBell ? P.ink : "#F0ECE4", display: "flex", alignItems: "center", justifyContent: "center", transform: `rotate(${ring}deg)`, transformOrigin: "50% 15%" }}>
            <Icon name="bell" size={36} color={t >= clickBell ? P.orange : P.stone} stroke={2.6} />
          </div>
          {t >= clickBell && <div style={{ fontSize: 20, fontWeight: 700, color: P.orange, opacity: interpolate(t, [clickBell, clickBell + 0.3], [0, 1], clamp) }}>Notifikasi ON</div>}
        </div>
      </div>
      <div style={{ position: "absolute", left: cx, top: cy, transform: `scale(${cs})`, opacity: interpolate(t, [start + 0.6, start + 0.8, start + 3.3, start + 3.5], [0, 1, 1, 0], clamp) }}>
        <Cursor />
      </div>
    </div>
  );
};
