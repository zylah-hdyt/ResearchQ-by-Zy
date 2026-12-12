import React from "react";
import { AbsoluteFill } from "remotion";
import { P, Spark, DuetMark, Icon, IconName, fontFamily } from "./theme";

// YouTube thumbnail 1280x720, focused on Claude Duet. The title carries the product names;
// the thumbnail carries the one idea that sets Duet apart (it works proactively).
// Bottom-right stays clear for YouTube's duration stamp.
type V = { size: number; bg: string; ink: string; hi: string; spark: string; words: [string, string, string] };
export const THUMB_VARIANTS: Record<string, V> = {
  a: { size: 132, bg: P.orange, ink: P.ink, hi: P.ivory, spark: P.ink, words: ["KERJA", "TANPA", "DISURUH"] },
  b: { size: 114, bg: P.ink, ink: P.ivory, hi: P.orange, spark: P.orange, words: ["NGGAK", "NUNGGU", "PERINTAH"] },
};

const ORBIT: { name: IconName; x: number; y: number; r: number }[] = [
  { name: "mail", x: 60, y: 120, r: -8 },
  { name: "calendar", x: 445, y: 92, r: 7 },
  { name: "check", x: 470, y: 470, r: -6 },
  { name: "globe", x: 40, y: 500, r: 6 },
];

export const Thumbnail: React.FC<{ variant?: string }> = ({ variant = "a" }) => {
  const v = THUMB_VARIANTS[variant] ?? THUMB_VARIANTS.a;
  return (
    <AbsoluteFill style={{ background: v.bg, fontFamily, overflow: "hidden" }}>
      <div style={{ position: "absolute", right: -170, top: -190, opacity: 0.14 }}><Spark size={640} color={v.spark} /></div>
      {/* Duet icon with the work it handles orbiting around it */}
      <div style={{ position: "absolute", left: 40, top: 40, width: 600, height: 640 }}>
        <div style={{ position: "absolute", left: 90, top: 120, width: 420, height: 420, borderRadius: "50%", background: v.hi, opacity: 0.16 }} />
        <div style={{ position: "absolute", left: 115, top: 140, transform: "rotate(-6deg)" }}><DuetMark size={370} /></div>
        {ORBIT.map((o) => (
          <div key={o.name} style={{ position: "absolute", left: o.x, top: o.y, width: 104, height: 104, borderRadius: 30, background: P.white, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 10px 24px #0000003A", transform: `rotate(${o.r}deg)` }}>
            <Icon name={o.name} size={58} color={o.name === "check" ? P.green : P.orangeDeep} stroke={2.6} />
          </div>
        ))}
      </div>
      {/* three words, stacked; last line ends well above the duration stamp */}
      <div style={{ position: "absolute", left: 650, top: v.size > 120 ? 92 : 112, display: "flex", flexDirection: "column", gap: 0 }}>
        {v.words.map((w, i) => (
          <div key={w} style={{ fontSize: v.size, fontWeight: 800, letterSpacing: -4, lineHeight: 1.02, color: i === 2 ? v.hi : v.ink }}>{w}</div>
        ))}
        <div style={{ marginTop: 18, width: 300, height: 14, borderRadius: 7, background: v.hi }} />
      </div>
    </AbsoluteFill>
  );
};
