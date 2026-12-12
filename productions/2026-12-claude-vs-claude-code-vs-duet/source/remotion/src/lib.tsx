import React, { createContext, useContext } from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig, Img, staticFile, AbsoluteFill } from "remotion";
import words from "./words.json";
import { C, Icon } from "./theme";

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

const ease = Easing.bezier(0.22, 1, 0.36, 1);
/** 0→1 progress of an entrance that starts at `start` seconds. */
export const useIn = (start: number, dur = 0.5) => {
  const t = useT();
  return interpolate(t, [start, start + dur], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease });
};

export const Appear: React.FC<{ at: number; children: React.ReactNode; y?: number; x?: number; dur?: number; style?: React.CSSProperties; scale?: boolean }> = ({ at: start, children, y = 24, x = 0, dur = 0.5, style, scale }) => {
  const p = useIn(start, dur);
  return (
    <div style={{ opacity: p, transform: `translate(${(1 - p) * x}px, ${(1 - p) * y}px) ${scale ? `scale(${0.92 + 0.08 * p})` : ""}`, ...style }}>
      {children}
    </div>
  );
};

/** Highlight 0→1 between `on` and optional `off`. */
export const useOn = (on: number, off = Infinity, dur = 0.35) => {
  const t = useT();
  const a = interpolate(t, [on, on + dur], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const b = Number.isFinite(off) ? interpolate(t, [off, off + dur], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 1;
  return Math.min(a, b);
};

export const SceneCtx = createContext<{ start: number; end: number }>({ start: 0, end: 0 });
export const useScene = () => useContext(SceneCtx);

/** Cinematic B-roll still with slow push-in and brand-colour grade. */
export const Broll: React.FC<{ src: string; dim?: number; from?: number; to?: number; originX?: number; originY?: number }> = ({ src, dim = 0.55, from = 1.04, to = 1.14, originX = 50, originY = 50 }) => {
  const t = useT();
  const { start, end } = useScene();
  const s = interpolate(t, [start, end], [from, to], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <Img src={staticFile(`broll/${src}.jpg`)} style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${s})`, transformOrigin: `${originX}% ${originY}%` }} />
      <AbsoluteFill style={{ background: `linear-gradient(90deg, ${C.navy}F2 0%, ${C.navy}${Math.round(dim * 255).toString(16).padStart(2, "0")} 55%, ${C.navy}66 100%)` }} />
      <AbsoluteFill style={{ background: `linear-gradient(0deg, ${C.navy}EE 0%, transparent 35%)` }} />
    </AbsoluteFill>
  );
};

export const Chip: React.FC<{ at: number; children: React.ReactNode; color?: string; icon?: Parameters<typeof Icon>[0]["name"] }> = ({ at: start, children, color = C.cyan, icon }) => (
  <Appear at={start} x={-30} y={0}>
    <div style={{ display: "inline-flex", alignItems: "center", gap: 16, padding: "18px 28px", borderRadius: 18, background: `${C.charcoal}E6`, border: `1.5px solid ${color}66`, boxShadow: `0 16px 40px #00000066`, fontSize: 36, fontWeight: 600 }}>
      {icon && <Icon name={icon} color={color} size={40} />}
      {children}
    </div>
  </Appear>
);

export const SectionTag: React.FC<{ n: string; name: string; at: number }> = ({ n, name, at: start }) => (
  <Appear at={start} y={16}>
    <div style={{ display: "flex", alignItems: "baseline", gap: 22 }}>
      <span style={{ fontSize: 30, fontWeight: 700, color: C.cyan, letterSpacing: 4 }}>{n}</span>
      <span style={{ fontSize: 30, fontWeight: 600, color: C.gray, letterSpacing: 4, textTransform: "uppercase" }}>{name}</span>
    </div>
  </Appear>
);

export const IllustrationTag: React.FC = () => (
  <div style={{ position: "absolute", top: 18, right: 22, fontSize: 18, fontWeight: 600, letterSpacing: 2, color: C.gray2, textTransform: "uppercase" }}>Ilustrasi antarmuka</div>
);
