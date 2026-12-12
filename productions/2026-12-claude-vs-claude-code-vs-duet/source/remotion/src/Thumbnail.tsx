import React from "react";
import { AbsoluteFill } from "remotion";
import { P, Spark, SparkTile, CodeIcon, DuetMark, fontFamily, serif } from "./theme";

// YouTube thumbnail 1280x720. Title carries the names; the thumbnail carries the three jobs.
const COLS = [
  { mark: <SparkTile size={210} />, word: "NGOBROL", bg: P.ivory, ink: P.ink },
  { mark: <div style={{ borderRadius: 54, boxShadow: "0 0 0 5px #FAF9F5, 0 0 60px #D9775766" }}><CodeIcon size={210} style={{ filter: "none", display: "block" }} /></div>, word: "NGODING", bg: P.ink, ink: P.ivory },
  { mark: <DuetMark size={210} />, word: "PROAKTIF", bg: P.orange, ink: P.ink },
];
export const Thumbnail: React.FC = () => (
  <AbsoluteFill style={{ background: P.ink, fontFamily, flexDirection: "row" }}>
    {COLS.map((c, i) => (
      <div key={i} style={{ flex: 1, background: c.bg, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 46, position: "relative", overflow: "hidden" }}>
        {i === 0 && <div style={{ position: "absolute", left: -120, bottom: -140, opacity: 0.12 }}><Spark size={520} /></div>}
        {i === 2 && <div style={{ position: "absolute", right: -130, top: -150, opacity: 0.16 }}><Spark size={520} color={P.ink} /></div>}
        <div style={{ transform: `rotate(${(i - 1) * 5}deg)` }}>{c.mark}</div>
        <div style={{ fontSize: 76, fontWeight: 800, letterSpacing: -2, color: c.ink }}>{c.word}</div>
      </div>
    ))}
  </AbsoluteFill>
);
