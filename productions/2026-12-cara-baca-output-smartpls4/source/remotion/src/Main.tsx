import React from "react";
import { AbsoluteFill, Easing, interpolate } from "remotion";
import { Kind, P, Surface, fontFamily, mono } from "./theme";
import { SceneCtx, SubscribePop, useT, clamp } from "./lib";
import cues from "./cues.json";
import { DocPeeks } from "./docs";
import * as A from "./ScenesA";
import * as B from "./ScenesB";
import * as C from "./ScenesC";

export const DURATION = 658.06;

// [start, end, component, surface] on the master voiceover timeline (seconds)
export const SCENES: [number, number, React.FC, Kind][] = [
  [0, 7.0, A.S01, "paper"],
  [7.0, 16.02, A.S02, "sky"],
  [16.02, 22.64, A.S03, "yellow"],
  [22.64, 39.7, A.S04, "paper"],
  [39.7, 58.8, A.S05, "mist"],
  [58.8, 64.46, A.S06, "sun"],
  [64.46, 73.1, A.S07, "grid"],
  [73.1, 82.72, A.S08, "yellow"],
  [82.72, 99.18, A.S09, "paper"],
  [99.18, 111.18, A.S10, "sky"],
  [111.18, 118.58, A.S11, "grid"],
  [118.58, 132.88, B.S12, "split"],
  [132.88, 141.76, B.S13, "mist"],
  [141.76, 151.64, B.S14, "sun"],
  [151.64, 173.46, B.S15, "paper"],
  [173.46, 193.46, B.S16, "sky"],
  [193.46, 207.34, B.S17, "grid"],
  [207.34, 221.64, B.S18, "mint"],
  [221.64, 242.34, B.S19, "paper"],
  [242.34, 258.36, B.S20, "mint"],
  [258.36, 272.32, B.S21, "yellow"],
  [272.32, 285.36, B.S22, "grid"],
  [285.36, 294.92, B.S23, "sky"],
  [294.92, 307.44, B.S24, "paper"],
  [307.44, 326.62, B.S25, "mist"],
  [326.62, 340.98, B.S26, "sun"],
  [340.98, 356.82, B.S27, "blush"],
  [356.82, 363.8, B.S28, "yellow"],
  [363.8, 375.88, C.S29, "paper"],
  [375.88, 398.72, C.S30, "mist"],
  [398.72, 406.54, C.S31, "yellow"],
  [406.54, 422.88, C.S32, "split"],
  [422.88, 433.24, C.S33, "grid"],
  [433.24, 441.08, C.S34, "sky"],
  [441.08, 473.22, C.S35, "paper"],
  [473.22, 481.86, C.S36, "mist"],
  [481.86, 503.72, C.S37, "grid"],
  [503.72, 509.12, C.S38, "yellow"],
  [509.12, 523.0, C.S39, "sky"],
  [523.0, 535.36, C.S40, "paper"],
  [535.36, 557.84, C.S41, "grid"],
  [557.84, 568.46, C.S42, "mint"],
  [568.46, 609.32, C.S43, "blush"],
  [609.32, 637.98, C.S44, "sun"],
  [637.98, 646.58, C.S45, "yellow"],
  [646.58, DURATION, C.S46, "paper"],
];

// Transition into scene i+1 at the boundary SCENES[i][1]. No type repeats back to back.
export type Tr = "cut" | "fade" | "blur" | "slide" | "slideUp" | "zoom" | "iris" | "diag" | "cube" | "wipe" | "panels";
export const TRANS: Tr[] = [
  "zoom", "diag", "slide", "blur", "slideUp", "iris", "wipe", "slide", "panels", "blur", // 1→11
  "wipe", "slideUp", "zoom", "diag", "slide", "blur", "cube", "slideUp", "iris", "panels", // 11→21
  "slide", "blur", "diag", "zoom", "slideUp", "cube", "iris", "fade", "zoom", "diag", // 21→31
  "wipe", "slide", "zoom", "blur", "slideUp", "cube", "iris", "panels", "slide", "blur", // 31→41
  "diag", "wipe", "zoom", "slideUp", "fade", // 41→46
];
// seconds the incoming scene starts before the boundary / the outgoing scene stays after it
const PRE: Record<Tr, number> = { cut: 0, fade: 0.3, blur: 0.3, slide: 0.38, slideUp: 0.38, zoom: 0.18, iris: 0, diag: 0.08, cube: 0.38, wipe: 0, panels: 0 };
const POST: Record<Tr, number> = { cut: 0, fade: 0.3, blur: 0.3, slide: 0.38, slideUp: 0.38, zoom: 0.22, iris: 0.6, diag: 0.55, cube: 0.38, wipe: 0, panels: 0 };
export const SUBSCRIBE_POPS = [364.4];
const inOut = Easing.bezier(0.65, 0, 0.35, 1);
const smooth = Easing.bezier(0.45, 0, 0.15, 1);

const sceneStyle = (i: number, t: number): React.CSSProperties | null => {
  const [s, e] = SCENES[i];
  const inTr = i > 0 ? TRANS[i - 1] : null;
  const outTr = i < SCENES.length - 1 ? TRANS[i] : null;
  const pre = inTr ? PRE[inTr] : 0;
  const post = outTr ? POST[outTr] : 0;
  if (t < s - pre || t >= e + post) return null;
  const st: React.CSSProperties = {};
  const tf: string[] = [];
  const filters: string[] = [];
  const I = (a: number, b: number, ez = inOut) => interpolate(t, [a, b], [0, 1], { ...clamp, easing: ez });
  if (inTr && t < s + 0.7) {
    if (inTr === "fade") st.opacity = I(s - 0.3, s + 0.3);
    if (inTr === "blur") {
      const p = I(s - 0.3, s + 0.3);
      st.opacity = p;
      filters.push(`blur(${(1 - p) * 14}px)`);
      tf.push(`scale(${1.04 - 0.04 * p})`);
    }
    if (inTr === "slide") tf.push(`translateX(${(1 - I(s - 0.38, s + 0.38, smooth)) * 1920}px)`);
    if (inTr === "slideUp") tf.push(`translateY(${(1 - I(s - 0.38, s + 0.38, smooth)) * 1080}px)`);
    if (inTr === "zoom") {
      const p = I(s - 0.18, s + 0.35, Easing.out(Easing.cubic));
      tf.push(`scale(${0.88 + 0.12 * p})`);
      st.opacity = p;
    }
    if (inTr === "iris") {
      const r = interpolate(t, [s, s + 0.6], [0, 1150], { ...clamp, easing: Easing.bezier(0.5, 0, 0.2, 1) });
      st.clipPath = `circle(${r}px at 50% 50%)`;
    }
    if (inTr === "diag") {
      const p = I(s - 0.08, s + 0.55, smooth);
      const x = -700 + p * 3300;
      st.clipPath = `polygon(0 0, ${x}px 0, ${x - 700}px 1080px, 0 1080px)`;
    }
    if (inTr === "cube") {
      const p = I(s - 0.38, s + 0.38, smooth);
      tf.push(`perspective(2200px) translateX(${(1 - p) * 1920}px) rotateY(${-(1 - p) * 38}deg)`);
      st.transformOrigin = "0% 50%";
    }
  }
  if (outTr && t > e - 0.45) {
    if (outTr === "slide") tf.push(`translateX(${-I(e - 0.38, e + 0.38, smooth) * 640}px) scale(${1 - 0.06 * I(e - 0.38, e + 0.38, smooth)})`);
    if (outTr === "slideUp") tf.push(`translateY(${-I(e - 0.38, e + 0.38, smooth) * 360}px)`);
    if (outTr === "blur") filters.push(`blur(${I(e - 0.3, e + 0.3) * 12}px)`);
    if (outTr === "zoom") {
      const p = I(e - 0.3, e + 0.2, Easing.in(Easing.cubic));
      tf.push(`scale(${1 + 0.25 * p})`);
      filters.push(`blur(${p * 8}px)`);
      st.opacity = 1 - p;
    }
    if (outTr === "cube") {
      const p = I(e - 0.38, e + 0.38, smooth);
      tf.push(`perspective(2200px) translateX(${-p * 1920}px) rotateY(${p * 38}deg)`);
      st.transformOrigin = "100% 50%";
    }
  }
  if (tf.length) st.transform = tf.join(" ");
  if (filters.length) st.filter = filters.join(" ");
  return st;
};

/** Overlay transitions (cover, hard cut underneath, uncover). */
const Overlay: React.FC = () => {
  const t = useT();
  for (let i = 0; i < TRANS.length; i++) {
    const b = SCENES[i][1];
    const tr = TRANS[i];
    if (Math.abs(t - b) > 0.5) continue;
    if (tr === "wipe") {
      const lag = (k: number) =>
        -2900 +
        2600 * interpolate(t, [b - 0.4 + k, b + k * 0.3], [0, 1], { ...clamp, easing: Easing.in(Easing.cubic) }) +
        2600 * interpolate(t, [b + k * 0.3, b + 0.4 + k], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
      const mid = interpolate(t, [b - 0.1, b, b + 0.1], [0, 1, 0], clamp);
      return (
        <AbsoluteFill style={{ overflow: "hidden", pointerEvents: "none", zIndex: 30 }}>
          <div style={{ position: "absolute", top: -100, left: lag(0.08), width: 2700, height: 1280, background: P.blue, transform: "skewX(-14deg)" }} />
          <div style={{ position: "absolute", top: -100, left: lag(0.04), width: 2700, height: 1280, background: P.yellow, transform: "skewX(-14deg)" }} />
          <div style={{ position: "absolute", top: -100, left: lag(0), width: 2700, height: 1280, background: "#FFFFFF", transform: "skewX(-14deg)" }} />
          {mid > 0 && (
            <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", opacity: mid }}>
              <span style={{ fontFamily, fontWeight: 800, fontSize: 64, color: P.ink, letterSpacing: -2 }}>
                N<span style={{ color: P.blue }}>Y</span>L
              </span>
            </AbsoluteFill>
          )}
        </AbsoluteFill>
      );
    }
    if (tr === "panels") {
      const cols = [P.yellow, "#FFFFFF", P.blue, "#FFFFFF", P.yellow, "#FFFFFF"];
      return (
        <AbsoluteFill style={{ pointerEvents: "none", zIndex: 30, overflow: "hidden" }}>
          {cols.map((c, j) => {
            const cs = b - 0.4 + 0.035 * j;
            const cv = interpolate(t, [cs, cs + 0.22], [0, 1], { ...clamp, easing: Easing.in(Easing.cubic) });
            const uv = interpolate(t, [b + 0.035 * j, b + 0.035 * j + 0.22], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
            const y = j % 2 ? (1 - cv) * 1100 - uv * 1100 : -(1 - cv) * 1100 + uv * 1100;
            return <div key={j} style={{ position: "absolute", left: j * 320, top: 0, width: 322, height: 1080, background: c, transform: `translateY(${y}px)`, boxShadow: "0 0 30px #0F172A22" }} />;
          })}
        </AbsoluteFill>
      );
    }
  }
  return null;
};


export const CHAPTERS: [number, string][] = [
  [0, "Intro"],
  [73.1, "01 · Data & Model"],
  [99.18, "02 · PLS Algorithm"],
  [118.58, "03 · Outer Model"],
  [258.36, "04 · Inner Model"],
  [363.8, "SEM-PLS Playbook"],
  [406.54, "05 · Bootstrapping"],
  [509.12, "06 · Mediasi & Moderasi"],
  [568.46, "Kesalahan umum"],
  [609.32, "Penutup"],
];
const Chrome: React.FC = () => {
  const t = useT();
  const ci = CHAPTERS.filter(([s]) => t >= s).length - 1;
  const [cs] = CHAPTERS[ci];
  const ce = CHAPTERS[ci + 1]?.[0] ?? DURATION;
  const prog = (t - cs) / (ce - cs);
  const show = interpolate(t, [1.0, 1.6], [0, 1], clamp) * interpolate(t, [646.4, 646.9], [1, 0], clamp);
  return (
    <AbsoluteFill style={{ pointerEvents: "none", fontFamily, zIndex: 35 }}>
      <div style={{ position: "absolute", left: 44, top: 34, opacity: show * 0.92, display: "flex", flexDirection: "column", gap: 8 }}>
        <div style={{ fontSize: 20, fontWeight: 800, letterSpacing: 2, color: P.ink, textTransform: "uppercase" }}>{CHAPTERS[ci][1]}</div>
        <div style={{ display: "flex", gap: 6 }}>
          {CHAPTERS.map((_, j) => (
            <div key={j} style={{ width: 36, height: 5, borderRadius: 3, background: "#11182722", overflow: "hidden" }}>
              <div style={{ height: "100%", width: `${j < ci ? 100 : j === ci ? prog * 100 : 0}%`, background: P.blue }} />
            </div>
          ))}
        </div>
      </div>
      <div style={{ position: "absolute", right: 44, top: 30, opacity: 0.9 * show, display: "flex", alignItems: "center", gap: 10 }}>
        <span style={{ fontSize: 26, fontWeight: 800, letterSpacing: -0.5, color: P.ink }}>
          Not<span style={{ color: P.blue }}>Your</span>Lecture
        </span>
      </div>
    </AbsoluteFill>
  );
};

/** Single-line subtitles, regular weight, no highlighting (owner request). */
const Subtitles: React.FC = () => {
  const t = useT();
  const c = (cues as { s: number; e: number; t: string }[]).find((x) => t >= x.s && t < x.e);
  if (!c) return null;
  const o = interpolate(t, [c.s, c.s + 0.08], [0, 1], { extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 54, pointerEvents: "none", zIndex: 50 }}>
      <div style={{ opacity: o, whiteSpace: "nowrap", fontFamily, fontSize: 40, fontWeight: 500, lineHeight: 1.3, color: "#FFFFFF", background: "#111827D1", padding: "8px 26px", borderRadius: 12 }}>{c.t}</div>
    </AbsoluteFill>
  );
};

export const Main: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{ background: "#FFFFFF", overflow: "hidden" }}>
      {SCENES.map(([s, e, Comp, kind], i) => {
        const st = sceneStyle(i, t);
        if (!st) return null;
        return (
          <SceneCtx.Provider key={i} value={{ start: s, end: e }}>
            <AbsoluteFill style={st}>
              <Surface kind={kind} seed={i}>
                <Comp />
              </Surface>
            </AbsoluteFill>
          </SceneCtx.Provider>
        );
      })}
      <DocPeeks />
      <Overlay />
      <Chrome />
      {SUBSCRIBE_POPS.map((p) => <SubscribePop key={p} start={p} />)}
      <Subtitles />
    </AbsoluteFill>
  );
};

export { mono };
