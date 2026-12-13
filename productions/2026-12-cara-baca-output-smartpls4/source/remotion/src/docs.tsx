import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile } from "remotion";
import { P, Icon, fontFamily } from "./theme";
import { useT, springAt, clamp } from "./lib";

// Short "it's in the file" moments: the scene dims and a page from the owner's
// SEM-PLS Playbook toolkit slides in with its section label. Owner rule: every TI/PB page is
// labelled "SEM-PLS Playbook"; the words "Template Interpretasi" never appear on screen.
// [start (s), page image, source, section label, entry side]
type Doc = [number, string, "TI" | "PB" | "WF", string, "right" | "left" | "bottom"];
export const DOCS: Doc[] = [
  [52.6, "ti03", "TI", "Alur analisis SEM-PLS · jangan lewati urutannya", "right"],
  [78.6, "ti05", "TI", "Bab 0 · Prasyarat data", "left"],
  [137.4, "ti11", "TI", "Bab 1 · Indicator reliability", "right"],
  [162.0, "ti12", "TI", "Bab 1 · Contoh output outer loading", "bottom"],
  [188.4, "ti13", "TI", "Bab 2 · Internal consistency reliability", "left"],
  [212.0, "ti16", "TI", "Bab 3 · Convergent validity (AVE)", "right"],
  [230.5, "ti18", "TI", "Bab 4 · Discriminant validity (HTMT)", "bottom"],
  [253.8, "pb09", "PB", "Bagian A · Evaluasi outer model", "left"],
  [277.6, "ti22", "TI", "Bab 5 · Collinearity (VIF)", "right"],
  [290.8, "ti23", "TI", "Bab 5 · Coefficient of determination (R²)", "left"],
  [336.6, "ti25", "TI", "Bab 5 · Predictive power (PLSpredict)", "bottom"],
  [351.6, "pb14", "PB", "Bagian B · Q² dan SRMR", "right"],
  [467.5, "ti27", "TI", "Bab 6 · Uji hipotesis", "left"],
  [518.6, "ti30", "TI", "Bab 7 · Analisis mediasi", "right"],
  [531.0, "pb18", "PB", "Bagian D · Uji mediasi", "bottom"],
  [553.4, "ti32", "TI", "Bab 8 · Analisis moderasi", "left"],
];
export const DOC_DUR = 3.2;
const NAME = { TI: "SEM-PLS Playbook", PB: "SEM-PLS Playbook", WF: "SEM-PLS Workflow" };

export const docDim = (t: number) => {
  for (const [s] of DOCS) {
    if (t >= s - 0.1 && t <= s + DOC_DUR + 0.1) return interpolate(t, [s - 0.1, s + 0.25, s + DOC_DUR - 0.3, s + DOC_DUR + 0.1], [0, 1, 1, 0], clamp);
  }
  return 0;
};

const Peek: React.FC<{ d: Doc }> = ({ d: [s, src, kind, label, side] }) => {
  const t = useT();
  const inP = springAt(t, s, 0.72, 11);
  const out = interpolate(t, [s + DOC_DUR - 0.35, s + DOC_DUR], [0, 1], { ...clamp, easing: Easing.in(Easing.cubic) });
  const pan = interpolate(t, [s + 0.4, s + DOC_DUR], [0, -150], { ...clamp, easing: Easing.inOut(Easing.sin) });
  const W = 820, H = 640;
  const cardX = side === "left" ? 230 : side === "right" ? 870 : 550;
  const enter = side === "left" ? `translateX(${(1 - inP) * -900}px) rotate(${(1 - inP) * -8}deg)` : side === "right" ? `translateX(${(1 - inP) * 900}px) rotate(${(1 - inP) * 8}deg)` : `translateY(${(1 - inP) * 700}px)`;
  const exit = `translateY(${out * 60}px) scale(${1 - out * 0.06})`;
  const tilt = side === "left" ? -1.6 : side === "right" ? 1.6 : 0;
  const shine = interpolate(t, [s + 0.35, s + 1.1], [-0.3, 1.3], clamp);
  const labX = side === "right" ? 150 : side === "left" ? 1110 : 0;
  const labO = interpolate(t, [s + 0.3, s + 0.6], [0, 1], clamp) * (1 - out);
  const isPB = kind !== "WF";
  return (
    <AbsoluteFill style={{ pointerEvents: "none", zIndex: 33, fontFamily }}>
      <div style={{ position: "absolute", left: cardX, top: 150, width: W, transform: `${enter} ${exit} rotate(${tilt}deg)`, opacity: Math.min(1, inP * 1.6) * (1 - out) }}>
        <div style={{ position: "relative", width: W, height: H, borderRadius: 18, overflow: "hidden", background: "#FFFFFF", boxShadow: "0 40px 90px #0F172A40, 0 0 0 1.5px #D5DCE8" }}>
          <Img src={staticFile(`private/docs/${src}.png`)} style={{ width: W, display: "block", transform: `translateY(${pan}px)` }} />
          <div style={{ position: "absolute", top: 0, bottom: 0, width: 160, left: `${shine * 100}%`, background: "linear-gradient(100deg, transparent, #FFFFFF99, transparent)", transform: "skewX(-15deg)" }} />
          <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 90, background: "linear-gradient(0deg, #FFFFFF, #FFFFFF00)" }} />
        </div>
        <div style={{ position: "absolute", left: -18, top: -26, display: "flex", alignItems: "center", gap: 10, padding: "10px 20px", borderRadius: 999, background: isPB ? P.yellow : P.blue, color: isPB ? P.ink : P.pure, fontSize: 24, fontWeight: 800, boxShadow: "0 10px 24px #0F172A33" }}>
          <Icon name={isPB ? "auto_stories" : "description"} size={30} color={isPB ? P.ink : P.pure} />
          {NAME[kind]}
        </div>
      </div>
      {side !== "bottom" && (
        <div style={{ position: "absolute", left: labX, top: 380, width: 640, opacity: labO, transform: `translateY(${(1 - labO) * 20}px)` }}>
          <div style={{ fontSize: 24, fontWeight: 800, letterSpacing: 4, textTransform: "uppercase", color: P.blue }}>Ada di file-nya</div>
          <div style={{ marginTop: 14, fontSize: 46, fontWeight: 800, lineHeight: 1.12, letterSpacing: -1, color: P.ink }}>{label}</div>
          <div style={{ marginTop: 18, display: "inline-flex", alignItems: "center", gap: 10, fontSize: 26, fontWeight: 600, color: P.gray }}>
            <Icon name="check_circle" size={32} color={P.green} /> patokan, template kalimat, sumber kutipan
          </div>
        </div>
      )}
      {side === "bottom" && (
        <div style={{ position: "absolute", left: 0, right: 0, top: 812, textAlign: "center", opacity: labO }}>
          <span style={{ display: "inline-block", padding: "12px 26px", borderRadius: 14, background: "#FFFFFF", boxShadow: "0 10px 30px #0F172A22", fontSize: 30, fontWeight: 800, color: P.ink }}>{label}</span>
        </div>
      )}
    </AbsoluteFill>
  );
};

export const DocPeeks: React.FC = () => {
  const t = useT();
  const d = DOCS.find(([s]) => t >= s - 0.05 && t <= s + DOC_DUR + 0.05);
  const dim = docDim(t);
  return (
    <>
      {dim > 0 && <AbsoluteFill style={{ zIndex: 32, pointerEvents: "none", background: `rgba(246,248,251,${0.72 * dim})`, backdropFilter: `blur(${6 * dim}px)` }} />}
      {d && <Peek d={d} />}
    </>
  );
};
