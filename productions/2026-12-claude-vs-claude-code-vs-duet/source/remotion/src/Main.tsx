import React from "react";
import { AbsoluteFill, Easing, interpolate } from "remotion";
import { Kind, P, Spark, Surface, fontFamily } from "./theme";
import { SceneCtx, SubscribePop, useT, clamp } from "./lib";
import cues from "./cues.json";
import * as S from "./Scenes";

export const DURATION = 354.4;

// [start, end, component, surface] on the master voiceover timeline (seconds)
export const SCENES: [number, number, React.FC, Kind][] = [
  [0, 19.4, S.S01Open, "cream"],
  [19.4, 26.2, S.S03Questions, "orange"],
  [26.2, 35.4, S.S04Roadmap, "cream"],
  [35.4, 42.46, S.S05Claude, "white"],
  [42.46, 51.3, S.S06Skripsi, "cream"],
  [51.3, 58.38, S.S07Kerja, "white"],
  [58.38, 70.6, S.S08Devices, "cream"],
  [70.6, 77.4, S.S09Loop, "black"],
  [77.4, 85.5, S.S10CodeIntro, "black"],
  [85.5, 107.9, S.S11Compare, "cream"],
  [107.9, 120.1, S.S12Agentic, "black"],
  [120.1, 132.26, S.S13Surfaces, "white"],
  [132.26, 144.2, S.S14Req, "cream"],
  [144.2, 158.26, S.S15Duet, "orange"],
  [158.26, 169.6, S.S16Connect, "cream"],
  [169.6, 189.2, S.S17Day, "white"],
  [189.2, 201.3, S.S18Cloud, "black"],
  [201.3, 222.0, S.S19Control, "cream"],
  [222.0, 236.6, S.S20Avail, "white"],
  [236.6, 248.3, S.S20Quota, "cream"],
  [248.3, 279.4, S.S21Recap, "white"],
  [279.4, 293.2, S.S22Together, "black"],
  [293.2, 328.8, S.S23Fit, "cream"],
  [328.8, 335.0, S.S24Statement, "orange"],
  [335.0, DURATION, S.S25Outro, "cream"],
];

// Transition into scene i+1 at the boundary SCENES[i][1]
export type Tr = "iris" | "stripes" | "wipe" | "push" | "zoom";
export const TRANS: Tr[] = ["iris", "stripes", "wipe", "push", "push", "zoom", "iris", "stripes", "wipe", "iris", "zoom", "push", "stripes", "wipe", "push", "iris", "zoom", "wipe", "push", "stripes", "iris", "zoom", "iris", "stripes"];
const OVER: Record<Tr, [number, number]> = { iris: [0, 0.55], push: [0.3, 0.3], zoom: [0.3, 0.3], wipe: [0, 0], stripes: [0, 0] }; // [incoming pre, outgoing post]
export const SUBSCRIBE_POPS = [29.6, 194.0];
const inOut = Easing.bezier(0.65, 0, 0.35, 1);

const sceneStyle = (i: number, t: number): React.CSSProperties | null => {
  const [s, e] = SCENES[i];
  const inTr = i > 0 ? TRANS[i - 1] : null;
  const outTr = i < SCENES.length - 1 ? TRANS[i] : null;
  const pre = inTr ? OVER[inTr][0] : 0;
  const post = outTr ? OVER[outTr][1] : 0;
  if (t < s - pre || t >= e + post) return null;
  const st: React.CSSProperties = {};
  const tf: string[] = [];
  if (inTr && t < s + 0.6) {
    if (inTr === "push") tf.push(`translateX(${(1 - interpolate(t, [s - 0.3, s + 0.3], [0, 1], { ...clamp, easing: inOut })) * 1920}px)`);
    if (inTr === "zoom") {
      const p = interpolate(t, [s - 0.12, s + 0.3], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
      tf.push(`scale(${0.82 + 0.18 * p})`);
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
      tf.push(`scale(${1 + 0.35 * p})`);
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
    if (Math.abs(t - b) > 0.4) continue;
    if (tr === "wipe") {
      const c = interpolate(t, [b - 0.34, b], [0, 1], { ...clamp, easing: Easing.in(Easing.cubic) });
      const u = interpolate(t, [b, b + 0.34], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
      const x = -2900 + 2600 * c + 2600 * u;
      const lag = (k: number) => -2900 + 2600 * interpolate(t, [b - 0.34 + k, b + k * 0.3], [0, 1], { ...clamp, easing: Easing.in(Easing.cubic) }) + 2600 * interpolate(t, [b + k * 0.3, b + 0.34 + k], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
      return (
        <AbsoluteFill style={{ overflow: "hidden", pointerEvents: "none", zIndex: 30 }}>
          <div style={{ position: "absolute", top: -100, left: lag(0.07), width: 2700, height: 1280, background: P.ink, transform: "skewX(-14deg)" }} />
          <div style={{ position: "absolute", top: -100, left: x, width: 2700, height: 1280, background: P.orange, transform: "skewX(-14deg)" }} />
          {c > 0.9 && u < 0.15 && <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}><Spark size={170} color={P.ivory} rotate={t * 360} /></AbsoluteFill>}
        </AbsoluteFill>
      );
    }
    if (tr === "stripes") {
      const cols = [P.orange, P.ink, P.kraft, P.ink, P.orange, P.ink];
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

const CHAPTERS: [number, string][] = [[0, "Intro"], [35.4, "01 · Claude"], [77.4, "02 · Claude Code"], [144.2, "03 · Claude Duet"], [248.3, "Rangkuman"], [335.0, "Penutup"]];
const Chrome: React.FC = () => {
  const t = useT();
  const k = kindAt(t - 0.3);
  const ink = k === "black" ? P.ivory : P.ink;
  const ci = CHAPTERS.filter(([s]) => t >= s).length - 1;
  const [cs] = CHAPTERS[ci];
  const ce = CHAPTERS[ci + 1]?.[0] ?? DURATION;
  const prog = (t - cs) / (ce - cs);
  const show = interpolate(t, [1.0, 1.6], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ pointerEvents: "none", fontFamily, zIndex: 35 }}>
      {/* chapter indicator */}
      <div style={{ position: "absolute", left: 44, top: 34, opacity: show * 0.92, display: "flex", flexDirection: "column", gap: 8 }}>
        <div style={{ fontSize: 20, fontWeight: 800, letterSpacing: 2, color: ink, textTransform: "uppercase" }}>{CHAPTERS[ci][1]}</div>
        <div style={{ display: "flex", gap: 6 }}>
          {CHAPTERS.map((_, j) => (
            <div key={j} style={{ width: 44, height: 5, borderRadius: 3, background: k === "orange" ? "#14141333" : k === "black" ? "#FAF9F533" : "#14141322", overflow: "hidden" }}>
              <div style={{ height: "100%", width: `${j < ci ? 100 : j === ci ? prog * 100 : 0}%`, background: k === "orange" ? P.ink : P.orange }} />
            </div>
          ))}
        </div>
      </div>
      {/* NotYourLecture watermark */}
      <div style={{ position: "absolute", right: 44, top: 30, opacity: 0.8, display: "flex", alignItems: "center", gap: 10 }}>
        <Spark size={26} color={k === "orange" ? P.ink : P.orange} />
        <span style={{ fontSize: 26, fontWeight: 800, letterSpacing: -0.5, color: ink }}>
          Not<span style={{ color: k === "orange" ? P.ivory : P.orange }}>Your</span>Lecture
        </span>
      </div>
    </AbsoluteFill>
  );
};

const HL = /(Claude Code|Claude Duet|Claude|Duet|Anthropic|NotYourLecture)/g;
const Subtitles: React.FC = () => {
  const t = useT();
  const c = (cues as { s: number; e: number; t: string }[]).find((x) => t >= x.s && t < x.e);
  if (!c) return null;
  const o = interpolate(t, [c.s, c.s + 0.1], [0, 1], { extrapolateRight: "clamp" });
  const y = interpolate(t, [c.s, c.s + 0.15], [8, 0], clamp);
  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 50, pointerEvents: "none", zIndex: 50 }}>
      <div style={{ opacity: o, transform: `translateY(${y}px)`, maxWidth: 1400, textAlign: "center", fontFamily, fontSize: 40, fontWeight: 650, lineHeight: 1.35, color: P.ivory, background: "#141413E6", padding: "10px 26px", borderRadius: 14, whiteSpace: "pre-line" }}>
        {c.t.split(HL).map((part, i) => (i % 2 ? <span key={i} style={{ color: "#F0A483" }}>{part}</span> : part))}
      </div>
    </AbsoluteFill>
  );
};

export const Main: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{ background: P.cream, overflow: "hidden" }}>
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
