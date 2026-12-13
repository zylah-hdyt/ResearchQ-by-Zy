import React from "react";
import { AbsoluteFill, Easing, interpolate } from "remotion";
import { Kind, P, Surface, fontFamily, mono } from "./theme";
import { SceneCtx, SubscribePop, useT, clamp } from "./lib";
import cues from "./cues.json";
import * as A from "./ScenesA";
import * as B from "./ScenesB";
import * as C from "./ScenesC";

export const DURATION = 658.06;

// [start, end, component, surface] on the master voiceover timeline (seconds)
export const SCENES: [number, number, React.FC, Kind][] = [
  [0, 7.0, A.S01, "navy"],
  [7.0, 16.02, A.S02, "light"],
  [16.02, 22.64, A.S03, "deep"],
  [22.64, 39.7, A.S04, "navy"],
  [39.7, 58.8, A.S05, "navy"],
  [58.8, 64.46, A.S06, "navy"],
  [64.46, 73.1, A.S07, "navy"],
  [73.1, 82.72, A.S08, "navy"],
  [82.72, 99.18, A.S09, "navy"],
  [99.18, 111.18, A.S10, "navy"],
  [111.18, 118.58, A.S11, "navy"],
  [118.58, 132.88, B.S12, "navy"],
  [132.88, 141.76, B.S13, "navy"],
  [141.76, 151.64, B.S14, "deep"],
  [151.64, 173.46, B.S15, "navy"],
  [173.46, 193.46, B.S16, "navy"],
  [193.46, 207.34, B.S17, "navy"],
  [207.34, 221.64, B.S18, "navy"],
  [221.64, 242.34, B.S19, "navy"],
  [242.34, 258.36, B.S20, "navy"],
  [258.36, 272.32, B.S21, "navy"],
  [272.32, 285.36, B.S22, "navy"],
  [285.36, 294.92, B.S23, "navy"],
  [294.92, 307.44, B.S24, "navy"],
  [307.44, 326.62, B.S25, "navy"],
  [326.62, 340.98, B.S26, "navy"],
  [340.98, 356.82, B.S27, "deep"],
  [356.82, 363.8, B.S28, "light"],
  [363.8, 375.88, C.S29, "deep"],
  [375.88, 398.72, C.S30, "navy"],
  [398.72, 406.54, C.S31, "navy"],
  [406.54, 422.88, C.S32, "navy"],
  [422.88, 433.24, C.S33, "navy"],
  [433.24, 441.08, C.S34, "deep"],
  [441.08, 473.22, C.S35, "navy"],
  [473.22, 481.86, C.S36, "navy"],
  [481.86, 503.72, C.S37, "navy"],
  [503.72, 509.12, C.S38, "light"],
  [509.12, 523.0, C.S39, "navy"],
  [523.0, 535.36, C.S40, "navy"],
  [535.36, 557.84, C.S41, "navy"],
  [557.84, 568.46, C.S42, "navy"],
  [568.46, 609.32, C.S43, "deep"],
  [609.32, 637.98, C.S44, "navy"],
  [637.98, 646.58, C.S45, "navy"],
  [646.58, DURATION, C.S46, "deep"],
];

// Transition into scene i+1 at the boundary SCENES[i][1]
export type Tr = "cut" | "fade" | "iris" | "stripes" | "wipe" | "push" | "zoom";
export const TRANS: Tr[] = [
  "zoom", "fade", "iris", "wipe", "cut", "cut", "stripes", "fade", "wipe", "zoom", // 1→11
  "stripes", "fade", "zoom", "fade", "push", "fade", "push", "fade", "push", "wipe", // 11→21
  "fade", "push", "fade", "push", "fade", "zoom", "fade", "iris", "zoom", "fade", // 21→31
  "stripes", "fade", "zoom", "push", "fade", "push", "zoom", "wipe", "fade", "push", // 31→41
  "fade", "stripes", "iris", "zoom", "fade", // 41→46
];
const PRE: Record<Tr, number> = { cut: 0, fade: 0.4, iris: 0, push: 0.3, zoom: 0.3, wipe: 0, stripes: 0 };
const POST: Record<Tr, number> = { cut: 0, fade: 0, iris: 0.55, push: 0.3, zoom: 0.3, wipe: 0, stripes: 0 };
export const SUBSCRIBE_POPS = [364.4];
const inOut = Easing.bezier(0.65, 0, 0.35, 1);

const sceneStyle = (i: number, t: number): React.CSSProperties | null => {
  const [s, e] = SCENES[i];
  const inTr = i > 0 ? TRANS[i - 1] : null;
  const outTr = i < SCENES.length - 1 ? TRANS[i] : null;
  const pre = inTr ? PRE[inTr] : 0;
  const post = outTr ? POST[outTr] : 0;
  if (t < s - pre || t >= e + post) return null;
  const st: React.CSSProperties = {};
  const tf: string[] = [];
  if (inTr && t < s + 0.6) {
    if (inTr === "fade") st.opacity = interpolate(t, [s - 0.4, s], [0, 1], { ...clamp, easing: inOut });
    if (inTr === "push") tf.push(`translateX(${(1 - interpolate(t, [s - 0.3, s + 0.3], [0, 1], { ...clamp, easing: inOut })) * 1920}px)`);
    if (inTr === "zoom") {
      const p = interpolate(t, [s - 0.12, s + 0.3], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
      tf.push(`scale(${0.86 + 0.14 * p})`);
      st.opacity = p;
    }
    if (inTr === "iris") {
      const r = interpolate(t, [s, s + 0.55], [0, 1150], { ...clamp, easing: Easing.bezier(0.5, 0, 0.2, 1) });
      st.clipPath = `circle(${r}px at 50% 50%)`;
    }
  }
  if (outTr && t > e - 0.35) {
    if (outTr === "push") tf.push(`translateX(${-interpolate(t, [e - 0.3, e + 0.3], [0, 1], { ...clamp, easing: inOut }) * 1920}px)`);
    if (outTr === "zoom") {
      const p = interpolate(t, [e - 0.3, e + 0.18], [0, 1], { ...clamp, easing: Easing.in(Easing.cubic) });
      tf.push(`scale(${1 + 0.3 * p})`);
      st.opacity = 1 - p;
    }
  }
  if (tf.length) st.transform = tf.join(" ");
  return st;
};

/** Overlay transitions (cover, hard cut underneath, uncover). */
const Overlay: React.FC = () => {
  const t = useT();
  for (let i = 0; i < TRANS.length; i++) {
    const b = SCENES[i][1];
    const tr = TRANS[i];
    if (Math.abs(t - b) > 0.45) continue;
    if (tr === "wipe") {
      const lag = (k: number) =>
        -2900 +
        2600 * interpolate(t, [b - 0.36 + k, b + k * 0.3], [0, 1], { ...clamp, easing: Easing.in(Easing.cubic) }) +
        2600 * interpolate(t, [b + k * 0.3, b + 0.36 + k], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
      const mid = interpolate(t, [b - 0.08, b, b + 0.08], [0, 1, 0], clamp);
      return (
        <AbsoluteFill style={{ overflow: "hidden", pointerEvents: "none", zIndex: 30 }}>
          <div style={{ position: "absolute", top: -100, left: lag(0.08), width: 2700, height: 1280, background: P.cyan, transform: "skewX(-14deg)" }} />
          <div style={{ position: "absolute", top: -100, left: lag(0.04), width: 2700, height: 1280, background: P.blue, transform: "skewX(-14deg)" }} />
          <div style={{ position: "absolute", top: -100, left: lag(0), width: 2700, height: 1280, background: P.navy2, transform: "skewX(-14deg)" }} />
          {mid > 0 && (
            <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", opacity: mid }}>
              <span style={{ fontFamily, fontWeight: 800, fontSize: 64, color: P.white, letterSpacing: -2 }}>
                N<span style={{ color: P.cyan }}>Y</span>L
              </span>
            </AbsoluteFill>
          )}
        </AbsoluteFill>
      );
    }
    if (tr === "stripes") {
      const cols = [P.blue, P.navy2, P.cyan, P.navy2, P.blue, P.navy2];
      return (
        <AbsoluteFill style={{ pointerEvents: "none", zIndex: 30, overflow: "hidden" }}>
          {cols.map((c, j) => {
            const cs = b - 0.36 + 0.03 * j;
            const cv = interpolate(t, [cs, cs + 0.2], [0, 1], { ...clamp, easing: Easing.in(Easing.cubic) });
            const uv = interpolate(t, [b + 0.03 * j, b + 0.03 * j + 0.2], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
            const y = j % 2 ? (1 - cv) * 1100 - uv * 1100 : -(1 - cv) * 1100 + uv * 1100;
            return <div key={j} style={{ position: "absolute", left: j * 320, top: 0, width: 322, height: 1080, background: c, transform: `translateY(${y}px)` }} />;
          })}
        </AbsoluteFill>
      );
    }
  }
  return null;
};

const kindAt = (t: number): Kind => (SCENES.find(([s, e]) => t >= s && t < e) ?? SCENES[SCENES.length - 1])[3];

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
  const k = kindAt(t - 0.3);
  const light = k === "light";
  const ink = light ? P.ink : P.white;
  const ci = CHAPTERS.filter(([s]) => t >= s).length - 1;
  const [cs] = CHAPTERS[ci];
  const ce = CHAPTERS[ci + 1]?.[0] ?? DURATION;
  const prog = (t - cs) / (ce - cs);
  const show = interpolate(t, [1.0, 1.6], [0, 1], clamp) * interpolate(t, [646.4, 646.9], [1, 0], clamp);
  return (
    <AbsoluteFill style={{ pointerEvents: "none", fontFamily, zIndex: 35 }}>
      <div style={{ position: "absolute", left: 44, top: 34, opacity: show * 0.92, display: "flex", flexDirection: "column", gap: 8 }}>
        <div style={{ fontSize: 20, fontWeight: 800, letterSpacing: 2, color: ink, textTransform: "uppercase" }}>{CHAPTERS[ci][1]}</div>
        <div style={{ display: "flex", gap: 6 }}>
          {CHAPTERS.map((_, j) => (
            <div key={j} style={{ width: 36, height: 5, borderRadius: 3, background: light ? "#0B142622" : "#FFFFFF26", overflow: "hidden" }}>
              <div style={{ height: "100%", width: `${j < ci ? 100 : j === ci ? prog * 100 : 0}%`, background: light ? P.blueDeep : P.cyan }} />
            </div>
          ))}
        </div>
      </div>
      <div style={{ position: "absolute", right: 44, top: 30, opacity: 0.85 * show, display: "flex", alignItems: "center", gap: 10 }}>
        <span style={{ fontSize: 26, fontWeight: 800, letterSpacing: -0.5, color: ink }}>
          Not<span style={{ color: light ? P.blueDeep : P.cyan }}>Your</span>Lecture
        </span>
      </div>
    </AbsoluteFill>
  );
};

const HL = /(SEM-PLS Playbook|SEM-PLS|SmartPLS 4|SmartPLS|PLS Algorithm|Outer Model|Inner Model|Bootstrapping|PLSpredict|HTMT|AVE|VIF|SRMR|rho_A|Cronbach's Alpha|Composite Reliability|R-Square|F-Square|Hair|Zhao|t-statistic|p-value|one-tailed|two-tailed|two-stage approach|0,708|0,50|0,70|0,90|0,95|0,85|1,96|1,65|10\.000)/g;
const Subtitles: React.FC = () => {
  const t = useT();
  const c = (cues as { s: number; e: number; t: string }[]).find((x) => t >= x.s && t < x.e);
  if (!c) return null;
  const o = interpolate(t, [c.s, c.s + 0.1], [0, 1], { extrapolateRight: "clamp" });
  const y = interpolate(t, [c.s, c.s + 0.15], [8, 0], clamp);
  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 46, pointerEvents: "none", zIndex: 50 }}>
      <div style={{ opacity: o, transform: `translateY(${y}px)`, maxWidth: 1460, textAlign: "center", fontFamily, fontSize: 38, fontWeight: 650, lineHeight: 1.34, color: P.white, background: "#060D1AE0", padding: "10px 28px", borderRadius: 14, whiteSpace: "pre-line", border: "1px solid #22355A" }}>
        {c.t.split(HL).map((part, i) => (i % 2 ? <span key={i} style={{ color: P.cyan }}>{part}</span> : part))}
      </div>
    </AbsoluteFill>
  );
};

export const Main: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{ background: P.navy, overflow: "hidden" }}>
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
      <Overlay />
      <Chrome />
      {SUBSCRIBE_POPS.map((p) => <SubscribePop key={p} start={p} />)}
      <Subtitles />
    </AbsoluteFill>
  );
};

export { mono };
