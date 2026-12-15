// 04 · Kapan memilih (data), Rangkuman, Penutup. 418.8 – end on the VO timeline.
import React from "react";
import { AbsoluteFill } from "remotion";
import { P, Eyebrow, H, Em, Icon, NYL, mono } from "./theme";
import { useT, springAt, Appear, Latent, Arrow, BookSnip, Broll } from "./lib";
import { win, lerp, Phase, StepHead } from "./kit";
import { At, Tag, ECard, MethodBadge, Row, Strike, trim, Gauge } from "./cbkit";

const CITE = "Hair, Hult, Ringle & Sarstedt (2022)";

/* S23 418.8–450.88 · data characteristics: the common misconception */
export const S23: React.FC = () => {
  const t = useT();
  const neq = lerp(t, 446.3, 446.9, 0, 1);
  return (
    <>
      <StepHead k="3" title="Data characteristics" sub="karakteristik data" at={419.2} color={P.yellow} />
      <Phase from={418.7} to={435.0}>
        <At x={1180} y={150} at={425.9}><Tag icon="priority_high" size={28} color={P.red}>Sering disalahpahami</Tag></At>
        <At x={360} y={330} at={427.5}>
          <ECard w={1200} accent={P.gray} pad={44}>
            <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 30, fontWeight: 700, color: P.gray }}><Icon name="chat" size={40} color={P.gray} /> Anggapan umum</div>
            <div style={{ fontSize: 50, fontWeight: 800, marginTop: 18, letterSpacing: -1 }}>“PLS-SEM hanya dipakai ketika…”</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 16, marginTop: 26 }}>
              <Appear at={430.8}><Tag icon="groups" size={32} color={P.ink}>jumlah sampel sedikit</Tag></Appear>
              <Appear at={432.4}><Tag icon="bar_chart" size={32} color={P.ink}>data tidak berdistribusi normal</Tag></Appear>
            </div>
          </ECard>
        </At>
      </Phase>
      <Phase from={435.0} to={445.4}>
        <At x={120} y={280} at={435.1}><H size={54}>Memang, PLS-SEM…</H></At>
        <div style={{ position: "absolute", left: 140, top: 400, display: "flex", flexDirection: "column", gap: 34, width: 1500 }}>
          <Row at={436.5} size={36}>unggul menangani data yang tidak berdistribusi normal</Row>
          <Row at={440.4} size={36}>dapat digunakan ketika keterbatasan populasi membuat ukuran sampel relatif kecil</Row>
        </div>
      </Phase>
      <Phase from={445.4}>
        <At x={120} y={250} at={445.5}><Eyebrow color={P.red}>Namun</Eyebrow></At>
        <div style={{ position: "absolute", left: 0, right: 0, top: 380, display: "flex", justifyContent: "center", alignItems: "center", gap: 40 }}>
          <Appear at={447.9}><Tag icon="groups" size={50} color={P.ink}>Sampel kecil</Tag></Appear>
          <div style={{ position: "relative", width: 120, height: 120, opacity: neq > 0 ? 1 : 0 }}>
            <div style={{ position: "absolute", left: 10, right: 10, top: 40, height: 10, borderRadius: 5, background: P.ink }} />
            <div style={{ position: "absolute", left: 10, right: 10, top: 70, height: 10, borderRadius: 5, background: P.ink }} />
            <div style={{ position: "absolute", left: 56, top: 10, width: 10, height: 100 * neq, borderRadius: 5, background: P.red, transform: "rotate(28deg)", transformOrigin: "50% 0" }} />
          </div>
          <Appear at={449.9}><MethodBadge m="pls" size={64} /></Appear>
        </div>
        <At x={0} y={580} at={448.5} w={1920}>
          <div style={{ textAlign: "center", fontSize: 50, fontWeight: 800 }}>
            bukan berarti <Em p={lerp(t, 448.6, 449.2, 0, 1)}>otomatis</Em> harus PLS-SEM
          </div>
        </At>
      </Phase>
    </>
  );
};

/* S24 450.88–462.3 · large samples too; minimum sample size → statistical power */
export const S24: React.FC = () => {
  const t = useT();
  const grow = lerp(t, 453.4, 455.6, 0, 1);
  const N = Math.round(8 + grow * 112);
  return (
    <>
      <Phase from={450.8} to={456.1}>
        <At x={120} y={140} at={451.3}><H size={52}>PLS-SEM juga bekerja baik pada <Em p={lerp(t, 455.2, 455.8, 0, 1)}>sampel besar</Em></H></At>
        <div style={{ position: "absolute", left: 140, top: 280, width: 1640, height: 150, display: "flex", flexWrap: "wrap", gap: 6, alignContent: "flex-start" }}>
          {Array.from({ length: N }).map((_, i) => <div key={i} style={{ width: 20, height: 20, borderRadius: 10, background: i < 8 ? P.ink : P.blue, opacity: 0.85 }} />)}
        </div>
        <div style={{ position: "absolute", left: 140, top: 430, width: 1640, display: "flex", justifyContent: "space-between", fontSize: 24, fontWeight: 700, color: P.gray, opacity: win(t, 453.4, Infinity) }}>
          <span>sampel kecil</span><span>sampel besar</span>
        </div>
        <BookSnip src="p62small" at={452.4} cite={`${CITE}, Exhibit 1.10`} width={1150} x={385} y={520} tilt={-0.6} />
      </Phase>
      <Phase from={456.1}>
        <At x={120} y={140} at={456.2}><H size={52}>Minimum sample size tetap mempertimbangkan</H></At>
        <div style={{ position: "absolute", left: 140, top: 270, display: "flex", gap: 30, alignItems: "center" }}>
          <Appear at={459.7}><Tag icon="checklist" size={34} color={P.ink}>Kebutuhan analisis</Tag></Appear>
          <Appear at={460.7}><span style={{ fontSize: 40, fontWeight: 800 }}>+</span></Appear>
          <Appear at={461.0}><Tag icon="bolt" size={34} solid>Statistical power</Tag></Appear>
        </div>
        <BookSnip src="p57" at={457.3} cite={`${CITE}, Bab 1`} width={1150} x={385} y={440} tilt={-0.6} />
        <At x={1450} y={640} at={461.0}><Gauge value={lerp(t, 461.0, 462.0, 0.1, 0.7)} label="Power" size={300} color={P.blue} /></At>
      </Phase>
    </>
  );
};

/* S25 462.3–481.7 · other data characteristics */
export const S25: React.FC = () => {
  const t = useT();
  const sc = springAt(t, 475.0, 0.62, 12);
  return (
    <>
      <At x={120} y={140} at={462.7}><H size={54}>Karakteristik data lainnya</H></At>
      <At x={120} y={260} at={468.4}>
        <ECard w={800} h={300} accent={P.blue}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <Icon name="database" size={60} color={P.blue} />
            <div style={{ fontSize: 40, fontWeight: 800 }}>Secondary data</div>
          </div>
          <Appear at={470.4}><div style={{ fontSize: 30, fontWeight: 600, color: P.light, marginTop: 20, lineHeight: 1.35 }}>Mungkin tidak memiliki landasan measurement theory yang komprehensif</div></Appear>
        </ECard>
      </At>
      <At x={1000} y={260} at={474.4}>
        <ECard w={800} h={300} accent={P.blue}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <Icon name="table_chart" size={60} color={P.blue} />
            <div style={{ fontSize: 40, fontWeight: 800 }}>Latent variable scores</div>
          </div>
          <Appear at={476.0}><div style={{ fontSize: 30, fontWeight: 600, color: P.light, marginTop: 20 }}>untuk analisis lanjutan</div></Appear>
        </ECard>
      </At>
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        <g opacity={win(t, 475.0, Infinity)}>
          <Latent x={1480} y={470} label="" r={40} p={sc} />
          <Arrow x1={1535} y1={470} x2={1600} y2={470} p={lerp(t, 475.4, 475.8, 0, 1)} color={P.blue} />
          {[0, 1, 2, 3].map((i) => <rect key={i} x={1615} y={420 + i * 26} width={120 * Math.min(1, Math.max(0, (t - 475.6 - i * 0.1) * 3))} height={18} rx={4} fill={P.blue} opacity={0.35 + i * 0.12} />)}
        </g>
      </svg>
      <BookSnip src="p62other" at={477.8} cite={`${CITE}, Exhibit 1.10`} width={880} x={520} y={590} tilt={-0.5} />
    </>
  );
};

/* S26 481.7–512.55 · summary decision framework */
export const S26: React.FC = () => {
  const t = useT();
  const pulse = (a: number) => (t > a && t < a + 1.2 ? 1 + 0.06 * Math.sin(((t - a) / 1.2) * Math.PI) : 1);
  return (
    <>
      <At x={120} y={130} at={481.9}><Eyebrow>Rangkuman</Eyebrow></At>
      <At x={120} y={180} at={482.8}><H size={50}>Pertimbangkan tujuan, model, dan data</H></At>
      <At x={120} y={290} at={483.9}>
        <ECard w={810} h={560} accent={P.ink}>
          <div style={{ display: "flex", alignItems: "center", gap: 16, transform: `scale(${pulse(494.4)})`, transformOrigin: "0 50%" }}>
            <MethodBadge m="cb" size={36} /><span style={{ fontSize: 32, fontWeight: 800 }}>patut dipertimbangkan jika…</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 26, marginTop: 34 }}>
            <Row at={486.1} color={P.ink} size={28} tag="tujuan">Theory testing &amp; confirmation</Row>
            <Row at={488.4} color={P.ink} size={28} tag="model">Butuh evaluasi global goodness-of-fit</Row>
            <Row at={490.9} color={P.ink} size={28} tag="model">Spesifikasi seperti kovarians antar-error</Row>
          </div>
        </ECard>
      </At>
      <At x={990} y={290} at={495.6}>
        <ECard w={810} h={560} accent={P.blue}>
          <div style={{ display: "flex", alignItems: "center", gap: 16, transform: `scale(${pulse(509.7)})`, transformOrigin: "0 50%" }}>
            <MethodBadge m="pls" size={36} /><span style={{ fontSize: 32, fontWeight: 800 }}>relevan jika…</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 26, marginTop: 34 }}>
            <Row at={498.9} size={28} tag="tujuan">Prediction &amp; explanation of target constructs</Row>
            <Row at={501.5} size={28} tag="model">Model yang kompleks</Row>
            <Row at={503.4} size={28} tag="model">Formative measurement</Row>
            <Row at={505.6} size={28} tag="data">Karakteristik data tertentu</Row>
          </div>
        </ECard>
      </At>
    </>
  );
};

/* Balance (neither superior) */
const Balance: React.FC<{ at: number }> = ({ at }) => {
  const t = useT();
  const p = springAt(t, at, 0.6, 10);
  const tilt = Math.sin((t - at) * 3.2) * 9 * Math.exp(-(t - at) * 0.9) * (t > at ? 1 : 0);
  return (
    <div style={{ position: "relative", width: 1000, height: 420, opacity: Math.min(1, p * 1.5) }}>
      <div style={{ position: "absolute", left: 490, top: 70, width: 20, height: 300, background: P.ink, borderRadius: 10 }} />
      <div style={{ position: "absolute", left: 380, top: 360, width: 240, height: 22, background: P.ink, borderRadius: 11 }} />
      <div style={{ position: "absolute", left: 0, top: 60, width: 1000, height: 0, transform: `rotate(${tilt}deg)` }}>
        <div style={{ position: "absolute", left: 60, top: 0, width: 880, height: 16, background: P.ink, borderRadius: 8 }} />
        {[[120, "cb"], [880, "pls"]].map(([x, m]) => (
          <div key={m as string} style={{ position: "absolute", left: (x as number) - 150, top: 8, width: 300, transform: `rotate(${-tilt}deg)`, transformOrigin: "50% 0" }}>
            <div style={{ margin: "0 auto", width: 4, height: 110, background: P.gray }} />
            <div style={{ width: 300, height: 26, borderRadius: "0 0 150px 150px", background: "#D9DEE7" }} />
            <div style={{ position: "absolute", top: 40, width: 300, display: "flex", justifyContent: "center" }}><MethodBadge m={m as "cb" | "pls"} size={40} /></div>
          </div>
        ))}
        <div style={{ position: "absolute", left: 482, top: -14, width: 36, height: 36, borderRadius: 18, background: P.yellow, border: `4px solid ${P.ink}` }} />
      </div>
    </div>
  );
};

/* S27 512.55–534.95 · not a universal substitute; neither generally superior */
export const S27: React.FC = () => {
  const t = useT();
  return (
    <>
      <At x={120} y={130} at={512.8}><Eyebrow>Satu hal yang perlu diingat</Eyebrow></At>
      <At x={120} y={180} at={515.4}>
        <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 50, fontWeight: 800, letterSpacing: -1 }}>
          <MethodBadge m="pls" size={40} /> bukan pengganti universal <MethodBadge m="cb" size={40} />
          <span style={{ opacity: win(t, 518.7, Infinity), color: P.gray, fontSize: 40 }}>· dan sebaliknya</span>
        </div>
      </At>
      <div style={{ position: "absolute", left: 460, top: 280, transform: `scale(${1 - 0.25 * lerp(t, 526.7, 527.4, 0, 1)}) translateY(${-lerp(t, 526.7, 527.4, 0, 1) * 30}px)`, transformOrigin: "50% 0" }}>
        <Balance at={513.4} />
      </div>
      <Phase from={520.8} to={526.8}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 740, display: "flex", justifyContent: "center", gap: 20, alignItems: "center" }}>
          <span style={{ fontSize: 34, fontWeight: 700, color: P.gray }}>Berbeda:</span>
          <Appear at={522.4}><Tag size={32} color={P.ink}>karakteristik</Tag></Appear>
          <Appear at={523.5}><Tag size={32} color={P.ink}>tujuan</Tag></Appear>
          <Appear at={524.3}><Tag size={32} solid>filosofi pengukuran</Tag></Appear>
        </div>
      </Phase>
      <BookSnip src="p62a" at={527.0} cite={`${CITE}, Bab 1`} width={1200} x={360} y={640} tilt={-0.5} />
    </>
  );
};

/* S28 534.95–549.0 · bad reasons to pick a method */
export const S28: React.FC = () => {
  const reasons: [string, string, number, number][] = [
    ["groups", "SmartPLS — karena teman memakainya", 537.0, 539.2],
    ["school", "AMOS — karena dianggap lebih akademis", 540.8, 542.9],
    ["sentiment_satisfied", "Metode — karena lebih mudah dapat hasil yang diinginkan", 544.6, 548.3],
  ];
  return (
    <>
      <Broll src="typing" originX={75} />
      <At x={120} y={170} at={535.1}><Eyebrow>Jangan memilih hanya karena…</Eyebrow></At>
      <div style={{ position: "absolute", left: 120, top: 260, display: "flex", flexDirection: "column", gap: 34 }}>
        {reasons.map(([ic, txt, a, s]) => (
          <Appear key={txt} at={a} x={-40} y={0}>
            <div style={{ display: "flex", alignItems: "center", gap: 22, padding: "24px 34px", borderRadius: 20, background: "#FFFFFFF0", border: "1.5px solid #E4E2DC", boxShadow: "0 14px 34px #1C243014", width: 1060 }}>
              <Icon name={ic} size={52} color={P.gray} />
              <span style={{ fontSize: 36, fontWeight: 700 }}><Strike at={s}>{txt}</Strike></span>
            </div>
          </Appear>
        ))}
      </div>
    </>
  );
};

/* S29 549.0–559.0 · understand first */
export const S29: React.FC = () => {
  const t = useT();
  return (
    <>
      <At x={120} y={140} at={549.1}><H size={62}>Pahami terlebih dahulu:</H></At>
      <div style={{ position: "absolute", left: 140, top: 290, display: "flex", flexDirection: "column", gap: 34, width: 1100 }}>
        <Row at={551.0} icon="target" size={42}>Tujuan penelitianmu</Row>
        <Row at={552.3} icon="rule" size={42}>Bagaimana konstruk diukur</Row>
        <Row at={554.4} icon="account_tree" size={42}>Seperti apa model yang dibangun</Row>
        <Row at={556.5} icon="database" size={42}>Karakteristik data yang dimiliki</Row>
      </div>
      <div style={{ position: "absolute", right: 170, top: 300, opacity: win(t, 549.6, Infinity) * 0.9, transform: `rotate(${(t - 549) * 6}deg)` }}>
        <Icon name="explore" size={420} color="#1D4ED81F" />
      </div>
    </>
  );
};

/* S30 559.0–571.35 · method = scientific decision */
export const S30: React.FC = () => {
  const t = useT();
  return (
    <>
      <Phase from={558.9} to={564.8}>
        <div style={{ position: "absolute", left: 160, right: 160, top: 300, textAlign: "center" }}>
          <Appear at={561.1}><div style={{ fontSize: 84, fontWeight: 800, letterSpacing: -2, lineHeight: 1.15 }}>Metode analisis bukan sekadar alat untuk menghasilkan angka</div></Appear>
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 640, display: "flex", justifyContent: "center", gap: 40, opacity: win(t, 563.0, Infinity) * 0.5 }}>
          {["calculate", "bar_chart", "table_chart"].map((i) => <Icon key={i} name={i} size={90} color={P.ink} />)}
        </div>
      </Phase>
      <Phase from={564.8}>
        <div style={{ position: "absolute", left: 160, right: 160, top: 280, textAlign: "center" }}>
          <Appear at={564.9}>
            <div style={{ fontSize: 84, fontWeight: 800, letterSpacing: -2, lineHeight: 1.15 }}>
              Metode analisis merupakan bagian dari <Em color={P.ink} p={lerp(t, 566.9, 567.6, 0, 1)}>keputusan ilmiah</Em>
            </div>
          </Appear>
          <Appear at={568.3}><div style={{ fontSize: 44, fontWeight: 700, color: "#4B4220", marginTop: 34 }}>yang menentukan bagaimana pertanyaan penelitian dijawab</div></Appear>
        </div>
      </Phase>
    </>
  );
};

/* S31 571.35–end · closing card */
export const S31: React.FC = () => {
  const t = useT();
  return (
    <>
      <Broll src="library" side="full" originX={50} />
      <AbsoluteFill style={{ background: "#FFFFFFB3" }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 330, textAlign: "center" }}>
        <Appear at={571.5}>
          <div style={{ fontSize: 104, fontWeight: 800, letterSpacing: -3 }}>
            Think before choosing <Em p={lerp(t, 573.2, 573.8, 0, 1)}>your method.</Em>
          </div>
        </Appear>
        <Appear at={574.0}>
          <div style={{ marginTop: 50, display: "flex", flexDirection: "column", alignItems: "center", gap: 22 }}>
            <NYL size={46} />
            <div style={{ fontSize: 22, fontWeight: 600, color: P.gray, maxWidth: 1300, lineHeight: 1.45 }}>
              Referensi: Hair, J. F., Hult, G. T. M., Ringle, C. M., &amp; Sarstedt, M. (2022). <i>A Primer on Partial Least Squares Structural Equation Modeling (PLS-SEM)</i> (3rd ed.). SAGE.
            </div>
          </div>
        </Appear>
      </div>
    </>
  );
};

export { mono, trim };
