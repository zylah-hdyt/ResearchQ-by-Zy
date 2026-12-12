import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { Bg, C } from "./theme";
import { SceneCtx, useT } from "./lib";
import cues from "./cues.json";
import * as S from "./Scenes";

export const DURATION = 354.4;
const FADE = 0.3;

// [start, end, component] on the master voiceover timeline (seconds)
export const SCENES: [number, number, React.FC][] = [
  [0, 19.4, S.S01Open],
  [19.4, 26.2, S.S03Questions],
  [26.2, 35.4, S.S04Roadmap],
  [35.4, 42.46, S.S05Claude],
  [42.46, 51.3, S.S06Skripsi],
  [51.3, 58.38, S.S07Kerja],
  [58.38, 70.6, S.S08Devices],
  [70.6, 77.4, S.S09Loop],
  [77.4, 85.5, S.S10CodeIntro],
  [85.5, 107.9, S.S11Compare],
  [107.9, 120.1, S.S12Agentic],
  [120.1, 132.26, S.S13Surfaces],
  [132.26, 144.2, S.S14Req],
  [144.2, 158.26, S.S15Duet],
  [158.26, 169.6, S.S16Connect],
  [169.6, 189.2, S.S17Day],
  [189.2, 201.3, S.S18Cloud],
  [201.3, 222.0, S.S19Control],
  [222.0, 236.6, S.S20Avail],
  [236.6, 248.3, S.S20Quota],
  [248.3, 279.4, S.S21Recap],
  [279.4, 293.2, S.S22Together],
  [293.2, 328.8, S.S23Fit],
  [328.8, 335.0, S.S24Statement],
  [335.0, DURATION, S.S25Outro],
];

const Subtitles: React.FC = () => {
  const t = useT();
  const c = (cues as { s: number; e: number; t: string }[]).find((x) => t >= x.s && t < x.e);
  if (!c) return null;
  const o = interpolate(t, [c.s, c.s + 0.12], [0, 1], { extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 56, pointerEvents: "none" }}>
      <div style={{ opacity: o, maxWidth: 1400, textAlign: "center", fontSize: 42, fontWeight: 600, lineHeight: 1.35, color: C.white, background: "#050A16D9", padding: "10px 26px", borderRadius: 12, whiteSpace: "pre-line" }}>
        {c.t}
      </div>
    </AbsoluteFill>
  );
};

export const Main: React.FC = () => {
  const t = useT();
  return (
    <Bg>
      {SCENES.map(([s, e, Comp], i) => {
        const end = i === SCENES.length - 1 ? e : e + FADE;
        if (t < s || t >= end) return null;
        const fin = i === 0 ? 1 : interpolate(t, [s, s + FADE], [0, 1], { extrapolateRight: "clamp" });
        const fout = i === SCENES.length - 1 ? interpolate(t, [e - 1.0, e], [1, 0], { extrapolateLeft: "clamp" }) : interpolate(t, [e, e + FADE], [1, 0], { extrapolateLeft: "clamp" });
        return (
          <SceneCtx.Provider key={i} value={{ start: s, end: e }}>
            <AbsoluteFill style={{ opacity: Math.min(fin, fout) }}>
              <Comp />
            </AbsoluteFill>
          </SceneCtx.Provider>
        );
      })}
      <Subtitles />
    </Bg>
  );
};
