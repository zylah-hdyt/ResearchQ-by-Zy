// Intro + 01 · Apa itu SEM (0 – 164.55 s). Times are seconds on the master VO timeline.
import React from "react";
import { Img, staticFile, interpolate } from "remotion";
import { P, Eyebrow, H, Em, Icon, fontFamily, mono } from "./theme";
import { useT, springAt, clamp, Appear, Broll, Latent, Ind, Arrow, KT, DemoTag, BookSnip } from "./lib";
import { win, lerp, Phase, StepHead, SceneHead } from "./kit";
import { At, Tag, ECard, MethodBadge, Concept, trim, Flow } from "./cbkit";

/* S01 0–7.05 · the confusion */
export const S01: React.FC = () => {
  const t = useT();
  return (
    <>
      <Broll src="student" originX={72} originY={40} />
      <At x={120} y={250} at={0.15}><Eyebrow>Menyusun penelitian</Eyebrow></At>
      <At x={120} y={310} at={1.0} w={1200}><H size={62} style={{ color: P.gray }}>Saat mulai menyusun penelitian,</H></At>
      <At x={120} y={400} at={4.0} w={1150}>
        <H size={88}>
          kamu justru bingung memilih <Em p={lerp(t, 4.9, 5.6, 0, 1)}>metode analisis</Em>.
        </H>
      </At>
      <At x={120} y={660} at={5.9}><Tag icon="help" size={28}>Pakai yang mana?</Tag></At>
    </>
  );
};

/* S02 7.05–12.38 · two advisors */
const Bubble: React.FC<{ at: number; side: "l" | "r"; tool: string; who: string }> = ({ at, side, tool, who }) => {
  const t = useT();
  const p = springAt(t, at, 0.6, 12);
  return (
    <div style={{ position: "absolute", top: 300, [side === "l" ? "left" : "right"]: 150, width: 560, opacity: Math.min(1, p * 1.5), transform: `translateY(${(1 - p) * 40}px) scale(${0.9 + 0.1 * p})`, transformOrigin: side === "l" ? "100% 100%" : "0% 100%" } as React.CSSProperties}>
      <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 16, justifyContent: side === "l" ? "flex-start" : "flex-end" }}>
        <div style={{ width: 58, height: 58, borderRadius: 29, background: "#E8ECF4", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Icon name="person" size={36} color={P.gray} />
        </div>
        <div style={{ fontSize: 24, fontWeight: 700, color: P.gray }}>{who}</div>
      </div>
      <ECard w={560} accent={side === "l" ? P.blue : P.ink} pad={30}>
        <div style={{ fontSize: 26, fontWeight: 600, color: P.gray }}>Saran:</div>
        <div style={{ fontSize: 50, fontWeight: 800, color: P.ink, letterSpacing: -1, marginTop: 6 }}>
          Pakai <span style={{ fontFamily: mono, color: side === "l" ? P.blue : P.ink }}>{tool}</span>
        </div>
      </ECard>
    </div>
  );
};
export const S02: React.FC = () => {
  const t = useT();
  const q = 0.5 + 0.5 * Math.sin(t * 5);
  return (
    <>
      <Bubble at={7.5} side="l" tool="SmartPLS" who="Teman" />
      <Bubble at={10.6} side="r" tool="AMOS" who="Senior" />
      <At x={860} y={600} at={7.3}>
        <div style={{ width: 200, height: 200, borderRadius: 100, background: P.pure, border: `3px solid ${P.line}`, boxShadow: "0 20px 50px #1C24301A", display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
          <Icon name="school" size={110} color={P.ink} />
          <div style={{ position: "absolute", right: -18, top: -18, width: 70, height: 70, borderRadius: 35, background: P.yellow, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${0.92 + 0.1 * q})` }}>
            <Icon name="help" size={46} color={P.ink} />
          </div>
        </div>
      </At>
    </>
  );
};

/* S03 12.38–21.8 · the quick rules people repeat */
const RuleRow: React.FC<{ at: number; arrowAt: number; badgeAt: number; icon: string; text: string; m: "cb" | "pls" }> = ({ at, arrowAt, badgeAt, icon, text, m }) => {
  const t = useT();
  const a = lerp(t, arrowAt, arrowAt + 0.6, 0, 1);
  const b = springAt(t, badgeAt, 0.55, 13);
  return (
    <Appear at={at} y={30}>
      <div style={{ display: "flex", alignItems: "center", gap: 30 }}>
        <div style={{ width: 600, display: "flex", alignItems: "center", gap: 18, padding: "26px 32px", borderRadius: 20, background: "#FFF8D6", border: "2px solid #F1DE8A", transform: "rotate(-0.8deg)", boxShadow: "0 14px 30px #5A4A0014" }}>
          <Icon name={icon} size={48} color={P.ink} />
          <span style={{ fontSize: 40, fontWeight: 800, color: P.ink, letterSpacing: -0.5 }}>{text}</span>
        </div>
        <svg width={220} height={40}>
          <line x1={10} y1={20} x2={10 + 180 * a} y2={20} stroke={P.ink} strokeWidth={5} strokeLinecap="round" />
          {a > 0.9 && <path d="M202 20 L182 8 L182 32 Z" fill={P.ink} />}
        </svg>
        <div style={{ transform: `scale(${b})`, opacity: Math.min(1, b * 2) }}>
          <MethodBadge m={m} size={50} />
        </div>
      </div>
    </Appear>
  );
};
export const S03: React.FC = () => (
  <>
    <At x={260} y={170} at={12.7}><Eyebrow>Yang sering kamu dengar</Eyebrow></At>
    <div style={{ position: "absolute", left: 260, top: 300, display: "flex", flexDirection: "column", gap: 70 }}>
      <RuleRow at={14.8} arrowAt={16.3} badgeAt={17.3} icon="groups" text="Sampel sedikit" m="pls" />
      <RuleRow at={19.0} arrowAt={20.4} badgeAt={21.0} icon="science" text="Ingin menguji teori" m="cb" />
    </div>
  </>
);

/* S04 21.8–26.99 · is it that simple? */
export const S04: React.FC = () => {
  const t = useT();
  const q = springAt(t, 25.4, 0.5, 14);
  return (
    <>
      <div style={{ position: "absolute", left: 160, right: 160, top: 300 }}>
        <KT text="Apakah memang sesederhana itu?" start={22.05} size={104} per={0.16} hl={["sesederhana"]} />
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 560, display: "flex", justifyContent: "center", gap: 60, opacity: win(t, 22.6, Infinity) }}>
        {[["Sampel sedikit", "pls"], ["Menguji teori", "cb"]].map(([a, m]) => (
          <div key={a} style={{ display: "flex", alignItems: "center", gap: 20, padding: "18px 28px", borderRadius: 18, background: "#FFFFFFB8" }}>
            <span style={{ fontSize: 34, fontWeight: 700 }}>{a}</span>
            <div style={{ position: "relative", width: 90, height: 50 }}>
              <span style={{ position: "absolute", inset: 0, fontSize: 40, fontWeight: 800, opacity: 1 - q, textAlign: "center" }}>→</span>
              <span style={{ position: "absolute", inset: 0, fontSize: 46, fontWeight: 800, color: P.blueDeep, opacity: q, transform: `scale(${0.5 + 0.5 * q})`, textAlign: "center" }}>?</span>
            </div>
            <MethodBadge m={m as "cb" | "pls"} size={32} />
          </div>
        ))}
      </div>
    </>
  );
};

/* S05 26.99–41.88 · surface vs foundation */
export const S05: React.FC = () => {
  const t = useT();
  const dig = lerp(t, 35.9, 37.0, 0, 1);
  const dimTop = lerp(t, 36.0, 36.8, 0, 1);
  return (
    <>
      <At x={120} y={140} at={27.7}><Eyebrow>Ada yang lebih mendasar</Eyebrow></At>
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 1500, transform: `translateY(${-dig * 230}px)` }}>
        {/* surface */}
        <div style={{ position: "absolute", left: 120, top: 330, fontSize: 22, fontWeight: 800, letterSpacing: 4, color: P.dim, textTransform: "uppercase" }}>Permukaan</div>
        <div style={{ position: "absolute", left: 340, top: 300, display: "flex", gap: 40, opacity: 1 - 0.6 * dimTop }}>
          <Appear at={31.4}><Tag icon="memory" color={P.gray} size={34}>Memilih software</Tag></Appear>
          <Appear at={32.8}><Tag icon="groups" color={P.gray} size={34}>Ikut metode peneliti lain</Tag></Appear>
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 430, height: 4, background: P.ink, opacity: 0.85 }} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 434, height: 900, background: "linear-gradient(180deg, #F3EEE3 0%, #EAE2D0 100%)" }}>
          {[0, 1, 2, 3].map((i) => (
            <div key={i} style={{ position: "absolute", left: 0, right: 0, top: 70 + i * 150, height: 2, background: "#D9CFB8" }} />
          ))}
        </div>
        <div style={{ position: "absolute", left: 120, top: 640, fontSize: 22, fontWeight: 800, letterSpacing: 4, color: "#8A7A55", textTransform: "uppercase" }}>Fondasi</div>
        <div style={{ position: "absolute", left: 340, top: 600, display: "flex", gap: 44, perspective: 1400 }}>
          {[
            { at: 37.4, icon: "target", title: "Tujuan penelitian", sub: "apa yang ingin dijawab" },
            { at: 39.6, icon: "settings", title: "Cara kerja metode", sub: "bagaimana model diestimasi" },
          ].map((c) => {
            const p = springAt(t, c.at, 0.66, 11);
            return (
              <div key={c.title} style={{ opacity: Math.min(1, p * 1.5), transform: `rotateX(${(1 - p) * 40}deg) translateY(${(1 - p) * 60}px)`, transformOrigin: "50% 100%" }}>
                <ECard w={560} accent={P.blue} pad={34}>
                  <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                    <Icon name={c.icon === "settings" ? "function" : c.icon} size={60} color={P.blue} />
                    <div>
                      <div style={{ fontSize: 42, fontWeight: 800, letterSpacing: -0.8 }}>{c.title}</div>
                      <div style={{ fontSize: 26, fontWeight: 600, color: P.gray }}>{c.sub}</div>
                    </div>
                  </div>
                </ECard>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
};

/* S06 41.88–65.75 · the reference book */
export const S06: React.FC = () => {
  const t = useT();
  const p = springAt(t, 47.6, 0.7, 9);
  const shift = lerp(t, 57.3, 58.1, 0, 1);
  return (
    <>
      <At x={120} y={130} at={42.3}><Eyebrow>Referensi utama video ini</Eyebrow></At>
      <div style={{ position: "absolute", left: 170, top: 210, perspective: 1600, transform: `scale(${1 - 0.18 * shift}) translate(${-shift * 40}px, ${-shift * 30}px)`, transformOrigin: "0 0" }}>
        <div style={{ width: 400, opacity: Math.min(1, p * 1.6), transform: `rotateY(${-34 + 22 * p}deg) rotateX(4deg) translateY(${(1 - p) * 80}px)`, boxShadow: "30px 40px 70px #1C243038", borderRadius: 6, overflow: "hidden" }}>
          <Img src={staticFile("private/primer/cover.jpg")} style={{ width: "100%", display: "block" }} />
        </div>
      </div>
      <div style={{ position: "absolute", left: 700, top: 220, width: 1100 }}>
        <Appear at={48.0}>
          <div style={{ fontSize: 54, fontWeight: 800, letterSpacing: -1.2, lineHeight: 1.12 }}>A Primer on Partial Least Squares Structural Equation Modeling (PLS-SEM)</div>
        </Appear>
        <div style={{ display: "flex", gap: 16, marginTop: 26 }}>
          <Appear at={52.2}><Tag color={P.blue} solid size={26}>Edisi ketiga</Tag></Appear>
          <Appear at={56.1}><Tag color={P.ink} size={26}>2022 · SAGE</Tag></Appear>
        </div>
        <Appear at={54.0}>
          <div style={{ fontSize: 30, fontWeight: 600, color: P.gray, marginTop: 24, lineHeight: 1.4 }}>
            Joseph F. Hair, Jr. · G. Tomas M. Hult
            <br />
            Christian M. Ringle · Marko Sarstedt
          </div>
        </Appear>
      </div>
      <div style={{ position: "absolute", left: 700, top: 680, opacity: win(t, 57.5, Infinity) }}>
        <div style={{ fontSize: 26, fontWeight: 700, color: P.gray, letterSpacing: 3, textTransform: "uppercase", marginBottom: 18 }}>Dipakai untuk memahami</div>
        <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
          <Appear at={60.2}><Tag icon="lightbulb" size={30}>Konsep</Tag></Appear>
          <Appear at={61.1}><Tag icon="tune" size={30}>Karakteristik</Tag></Appear>
          <Appear at={62.3}><Tag icon="balance" size={30} solid>Pertimbangan memilih</Tag></Appear>
        </div>
        <Appear at={63.9}>
          <div style={{ display: "flex", gap: 16, alignItems: "center", marginTop: 24 }}>
            <MethodBadge m="pls" size={32} />
            <span style={{ fontSize: 30, fontWeight: 800, color: P.gray }}>vs</span>
            <MethodBadge m="cb" size={32} />
          </div>
        </Appear>
      </div>
    </>
  );
};

/* S07 65.75–90.34 · 01 · unobservable concepts */
export const S07: React.FC = () => {
  const t = useT();
  const focus = lerp(t, 86.7, 87.4, 0, 1);
  const C: [number, number, string, number][] = [
    [300, 520, "Kepuasan pelanggan", 79.6],
    [610, 690, "Motivasi", 82.1],
    [960, 540, "Kepercayaan", 80.9],
    [1310, 690, "Loyalitas", 83.15],
    [1620, 520, "Persepsi terhadap produk", 84.45],
  ];
  return (
    <>
      <SceneHead n="01" title="Apa itu SEM?" sub="Structural Equation Modeling" at={65.9} dock={72.0} />
      <At x={1020} y={130} at={76.4}>
        <Tag icon="visibility_off" color={P.ink} size={28}>Tidak bisa diamati secara langsung</Tag>
      </At>
      {C.map(([x, y, l, a]) => (
        <Concept key={l} x={x} y={y} label={l} at={a} r={l.length > 12 ? 128 : 112} dim={l === "Kepercayaan" ? 0 : focus} focus={l === "Kepercayaan" ? focus : 0} />
      ))}
      <At x={1120} y={300} at={87.7}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "16px 24px", borderRadius: 16, background: P.pure, border: `2px solid ${P.line}`, boxShadow: "0 14px 34px #1C243018" }}>
          <Icon name="rule" size={44} color={P.red} />
          <span style={{ fontSize: 30, fontWeight: 800 }}>Tidak bisa diukur langsung</span>
        </div>
      </At>
    </>
  );
};

/* S08 90.34–105.6 · indicators represent the construct */
export const S08: React.FC = () => {
  const t = useT();
  const rows = [
    ["KP1", "keyakinan", 102.3],
    ["KP2", "kejujuran", 103.25],
    ["KP3", "kemampuan perusahaan", 104.15],
  ] as const;
  const lat = springAt(t, 93.7, 0.62, 12);
  const indP = (i: number) => springAt(t, 92.8 + i * 0.18, 0.62, 13);
  const IY = [370, 520, 670];
  return (
    <>
      <At x={120} y={130} at={91.5}><H size={56}>Konstruk diwakili oleh <Em p={lerp(t, 92.8, 93.4, 0, 1)}>indikator</Em></H></At>
      <At x={120} y={270} at={99.6}>
        <ECard w={800} accent={P.yellow} pad={30}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 26, fontWeight: 800, color: P.gray, letterSpacing: 2, textTransform: "uppercase" }}>
            <Icon name="description" size={34} color={P.gray} /> Kuesioner · Kepercayaan pelanggan
          </div>
          <div style={{ marginTop: 18, display: "flex", flexDirection: "column", gap: 14 }}>
            {rows.map(([k, l, a], i) => {
              const on = win(t, a, Infinity, 0.25);
              return (
                <div key={k} style={{ display: "flex", alignItems: "center", gap: 18, padding: "14px 16px", borderRadius: 14, background: on > 0 ? `rgba(255,210,31,${0.35 * on})` : "#F5F6F8" }}>
                  <span style={{ fontFamily: mono, fontWeight: 700, fontSize: 26, color: P.ink, width: 70 }}>{k}</span>
                  <span style={{ flex: 1, fontSize: 30, fontWeight: 700 }}>Pernyataan tentang {l}</span>
                  <div style={{ display: "flex", gap: 8 }}>
                    {[1, 2, 3, 4, 5].map((n) => <div key={n} style={{ width: 22, height: 22, borderRadius: 11, border: `2.5px solid ${P.dim}`, background: n === 4 + (i % 2) ? P.ink : "transparent" }} />)}
                  </div>
                </div>
              );
            })}
          </div>
        </ECard>
      </At>
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        {IY.map((y, i) => {
          const e = trim(1520, 520, 1150, y, 106, 52);
          return <Arrow key={i} {...e} p={lerp(t, 94.0 + i * 0.12, 94.6 + i * 0.12, 0, 1)} />;
        })}
        {IY.map((y, i) => {
          const hl = rows[i][2];
          const pulse = t > hl && t < hl + 0.8 ? 1 + 0.12 * Math.sin((t - hl) * Math.PI / 0.8) : 1;
          return <Ind key={i} x={1100} y={y} label={rows[i][0]} p={indP(i) * pulse} />;
        })}
        <Latent x={1520} y={520} label="Kepercayaan" r={92} p={lat} />
      </svg>
      <DemoTag text="Ilustrasi" style={{ top: 140, right: 60 }} />
    </>
  );
};

/* Shared two-construct model for S09 / S10 */
const TM = { a: [700, 560], b: [1220, 560], iy: [410, 560, 710], ax: 390, bx: 1530, r: 82 };
const TwoModel: React.FC<{ show: number; mHi?: number; sHi?: number; labelH1?: number }> = ({ show, mHi = 0, sHi = 0, labelH1 }) => {
  const t = useT();
  const [ax, ay] = TM.a, [bx, by] = TM.b;
  const lp = springAt(t, show, 0.62, 12);
  const mc = mHi > 0.5 ? P.blue : P.spArrow;
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
      {TM.iy.map((y, i) => {
        const e1 = trim(ax, ay, TM.ax, y, 94, 50);
        const e2 = trim(bx, by, TM.bx, y, 94, 50);
        return (
          <g key={i}>
            <Arrow {...e1} p={lerp(t, show + 0.3, show + 0.8, 0, 1)} color={mc} width={3 + mHi * 1.5} />
            <Arrow {...e2} p={lerp(t, show + 0.3, show + 0.8, 0, 1)} color={mc} width={3 + mHi * 1.5} />
            {mHi > 0.05 && <Flow {...trim(ax, ay, TM.ax, y, 94, 50)} on={show} color={P.blue} n={2} />}
          </g>
        );
      })}
      {(() => {
        const e = trim(ax, ay, bx, by, 94, 94);
        return (
          <g>
            <Arrow {...e} p={lerp(t, show + 0.6, show + 1.2, 0, 1)} color={sHi > 0.5 ? P.blue : P.spArrow} width={3 + sHi * 3} label={labelH1 !== undefined && t > labelH1 ? "H1" : undefined} labelColor={P.blue} />
            {sHi > 0.05 && <Flow {...e} on={show} color={P.blue} n={3} speed={0.7} />}
          </g>
        );
      })()}
      {TM.iy.map((y, i) => <Ind key={`a${i}`} x={TM.ax} y={y} label={`KP${i + 1}`} p={springAt(t, show + 0.1 + i * 0.08, 0.62, 13)} />)}
      {TM.iy.map((y, i) => <Ind key={`b${i}`} x={TM.bx} y={y} label={`LY${i + 1}`} p={springAt(t, show + 0.2 + i * 0.08, 0.62, 13)} />)}
      <Latent x={ax} y={ay} label="Kepercayaan" r={TM.r} p={lp} />
      <Latent x={bx} y={by} label="Loyalitas" r={TM.r} p={springAt(t, show + 0.15, 0.62, 12)} />
    </svg>
  );
};

/* S09 105.6–122.19 · what SEM does */
export const S09: React.FC = () => {
  const t = useT();
  const mHi = win(t, 112.3, 118.6, 0.3);
  const sHi = win(t, 118.6, Infinity, 0.3);
  return (
    <>
      <At x={120} y={130} at={106.6}><H size={60}>Structural Equation Modeling <span style={{ color: P.blue }}>(SEM)</span></H></At>
      <TwoModel show={108.6} mHi={mHi} sHi={sHi} />
      <At x={170} y={835} at={112.4} out={118.6}><Tag icon="sync_alt" size={28}>Konstruk ↔ indikator pengukurannya</Tag></At>
      <At x={760} y={420} at={119.4}><Tag icon="sync_alt" size={28} solid>Konstruk ↔ konstruk</Tag></At>
      <DemoTag text="Ilustrasi" style={{ top: 140, right: 60 }} />
    </>
  );
};

/* S10 122.19–140.32 · measurement vs structural model */
export const S10: React.FC = () => {
  const t = useT();
  const m = win(t, 127.3, 132.8, 0.35);
  const s = win(t, 134.2, Infinity, 0.35);
  const box = (x: number, w: number, o: number) => (
    <div style={{ position: "absolute", left: x, top: 330, width: w, height: 470, borderRadius: 30, border: `3px dashed ${P.blue}`, background: "#FFD21F24", opacity: o }} />
  );
  return (
    <>
      <At x={120} y={130} at={122.4}><H size={56}>Dua bagian penting dalam model SEM</H></At>
      {box(300, 520, m)}
      {box(1100, 520, m)}
      <div style={{ position: "absolute", left: 780, top: 470, width: 360, height: 180, borderRadius: 30, border: `3px dashed ${P.blue}`, background: "#1D4ED812", opacity: s }} />
      <TwoModel show={100} mHi={m} sHi={s} labelH1={138.9} />
      <At x={300} y={250} at={127.3} out={133.0}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <span style={{ fontFamily: mono, fontWeight: 800, fontSize: 30, background: P.yellow, borderRadius: 10, padding: "4px 14px" }}>1</span>
          <span style={{ fontSize: 40, fontWeight: 800 }}>Measurement model</span>
          <span style={{ fontSize: 28, fontWeight: 600, color: P.gray }}>(outer model) · konstruk diukur lewat indikator</span>
        </div>
      </At>
      <At x={560} y={250} at={134.2}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <span style={{ fontFamily: mono, fontWeight: 800, fontSize: 30, background: P.yellow, borderRadius: 10, padding: "4px 14px" }}>2</span>
          <span style={{ fontSize: 40, fontWeight: 800 }}>Structural model</span>
          <span style={{ fontSize: 28, fontWeight: 600, color: P.gray }}>(inner model)</span>
        </div>
      </At>
      <At x={640} y={830} at={137.9}><Tag icon="menu_book" size={28}>Berdasarkan landasan teori &amp; hipotesis penelitian</Tag></At>
    </>
  );
};

/* S11 140.32–164.55 · two SEM approaches */
export const S11: React.FC = () => {
  const t = useT();
  const l1 = lerp(t, 144.3, 145.0, 0, 1), l2 = lerp(t, 148.2, 148.9, 0, 1);
  const q = (a: number) => (
    <span style={{ fontFamily: mono, fontWeight: 800, color: P.blue, opacity: 0.55 + 0.45 * Math.abs(Math.sin((t - a) * 3)) }}>?</span>
  );
  const MCard: React.FC<{ m: "cb" | "pls"; at: number; x: number; long: string }> = ({ m, at, x, long }) => (
    <At x={x} y={370} at={at}>
      <ECard w={660} accent={m === "cb" ? P.ink : P.blue} pad={34}>
        <MethodBadge m={m} size={44} />
        <div style={{ fontSize: 30, fontWeight: 700, color: P.gray, marginTop: 14 }}>{long}</div>
        <div style={{ marginTop: 24, display: "flex", flexDirection: "column", gap: 12, opacity: win(t, 158.3, Infinity) }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 28, fontWeight: 700, padding: "10px 16px", background: "#F4F6FA", borderRadius: 12 }}>Pendekatan pengukuran {q(158.4)}</div>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 28, fontWeight: 700, padding: "10px 16px", background: "#F4F6FA", borderRadius: 12, opacity: win(t, 159.7, Infinity) }}>Tujuan estimasi {q(159.7)}</div>
        </div>
      </ECard>
    </At>
  );
  return (
    <>
      <At x={860} y={150} at={141.5}>
        <div style={{ width: 200, padding: "18px 0", textAlign: "center", borderRadius: 20, background: P.ink, color: P.pure, fontSize: 54, fontWeight: 800, letterSpacing: 1 }}>SEM</div>
      </At>
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        <path d={`M960 245 L960 300 L${960 - 520 * l1} 300 L${960 - 520 * l1} ${300 + 66 * l1}`} stroke={P.ink} strokeWidth={4} fill="none" opacity={l1 > 0 ? 1 : 0} />
        <path d={`M960 300 L${960 + 520 * l2} 300 L${960 + 520 * l2} ${300 + 66 * l2}`} stroke={P.blue} strokeWidth={4} fill="none" opacity={l2 > 0 ? 1 : 0} />
      </svg>
      <MCard m="cb" at={144.9} x={110} long="Covariance-Based SEM" />
      <MCard m="pls" at={148.7} x={1150} long="Partial Least Squares SEM" />
      <At x={460} y={800} at={152.8} out={161.2}>
        <Tag icon="link" color={P.ink} size={28}>Sama-sama menganalisis model hubungan antar konstruk</Tag>
      </At>
      <At x={620} y={800} at={161.3}>
        <Tag icon="compare_arrows" solid size={32}>Perbedaan fundamentalnya</Tag>
      </At>
    </>
  );
};

export { BookSnip, interpolate, clamp, fontFamily };
