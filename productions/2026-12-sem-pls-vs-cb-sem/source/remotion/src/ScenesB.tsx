// 02 · CB-SEM, 03 · PLS-SEM, 04 · Kapan memilih (part 1). 164.55 – 418.8 s on the VO timeline.
import React from "react";
import { P, Eyebrow, H, Em, Icon, mono } from "./theme";
import { useT, springAt, Appear, Latent, Ind, Arrow, KT, DemoTag, BookSnip } from "./lib";
import { win, lerp, Phase, StepHead } from "./kit";
import { At, Tag, ECard, MethodBadge, Matrix, Gauge, Flow, CovArc, ErrC, trim, Pillar, Strike } from "./cbkit";

const CITE = "Hair, Hult, Ringle & Sarstedt (2022)";

/* S12 164.55–191.14 · CB-SEM minimises the covariance discrepancy */
export const S12: React.FC = () => {
  const t = useT();
  const fit = lerp(t, 179.8, 182.6, 0, 1);
  const up = lerp(t, 185.8, 186.6, 0, 1);
  return (
    <>
      <StepHead k="02" title="CB-SEM" sub="Covariance-based SEM · berbasis kovarians" at={165.0} />
      <At x={1150} y={140} at={172.4}>
        <Tag icon="functions" color={P.ink} size={28}>Tujuan estimasi: meminimalkan selisih</Tag>
      </At>
      <div style={{ position: "absolute", left: 0, right: 0, top: 290, transform: `translateY(${-up * 30}px) scale(${1 - 0.12 * up})`, transformOrigin: "50% 0" }}>
        <div style={{ position: "absolute", left: 200, opacity: win(t, 174.7, Infinity), perspective: 1600 }}>
          <div style={{ transform: "rotateY(10deg)" }}>
            <Matrix kind="h" at={174.8} fit={fit} cell={66} title="Σ(θ) · dari model teoritis" sub="matriks kovarians implied model" color={P.ink} />
          </div>
        </div>
        <div style={{ position: "absolute", left: 650, top: 210, fontSize: 80, fontWeight: 800, color: P.gray, opacity: win(t, 178.2, Infinity) }}>vs</div>
        <div style={{ position: "absolute", left: 790, opacity: win(t, 178.2, Infinity), perspective: 1600 }}>
          <div style={{ transform: "rotateY(-10deg)" }}>
            <Matrix kind="s" at={178.2} cell={66} title="S · dari data penelitian" sub="matriks kovarians sampel" color={P.blue} />
          </div>
        </div>
        <div style={{ position: "absolute", left: 1280, opacity: win(t, 179.5, Infinity) }}>
          <Matrix kind="r" at={179.5} fit={fit} cell={66} title="Selisih  S − Σ(θ)" sub={fit > 0.95 ? "makin kecil = makin sesuai" : "diminimalkan"} />
        </div>
      </div>
      <BookSnip src="p65cb" at={186.2} cite={`${CITE}, Bab 1`} width={1150} x={385} y={700} tilt={-0.6} />
      <DemoTag text="Notasi simbolik · tanpa angka" style={{ top: 140, right: 60, opacity: 0 }} />
    </>
  );
};

/* S13 191.14–209.40 · theory testing + global goodness-of-fit */
const MiniPath: React.FC<{ x: number; y: number; color?: string; p?: number }> = ({ x, y, color = P.spBlue, p = 1 }) => (
  <g transform={`translate(${x} ${y})`} opacity={p}>
    <Arrow {...trim(0, 0, 230, -90, 56, 56)} color={P.ink} width={3} />
    <Arrow {...trim(0, 0, 230, 90, 56, 56)} color={P.ink} width={3} />
    <Arrow {...trim(230, -90, 230, 90, 56, 56)} color={P.ink} width={3} />
    <Latent x={0} y={0} label="" r={44} color={color} />
    <Latent x={230} y={-90} label="" r={44} color={color} />
    <Latent x={230} y={90} label="" r={44} color={color} />
  </g>
);
export const S13: React.FC = () => {
  const t = useT();
  const g = lerp(t, 199.0, 200.6, 0.1, 0.78);
  const g2 = lerp(t, 205.4, 207.0, 0.1, 0.8);
  return (
    <>
      <Phase from={191.1} to={201.8}>
        <At x={120} y={140} at={191.4}><H size={58}>Relevan untuk <Em p={lerp(t, 195.6, 196.4, 0, 1)}>pengujian &amp; konfirmasi teori</Em></H></At>
        <At x={150} y={300} at={192.6}>
          <ECard w={620} h={400} accent={P.ink}>
            <div style={{ fontSize: 28, fontWeight: 800 }}>Model teoritis</div>
            <svg width={560} height={300} style={{ position: "absolute", left: 30, top: 90 }}><MiniPath x={150} y={150} color={P.ink} /></svg>
          </ECard>
        </At>
        <At x={1150} y={300} at={193.4}>
          <ECard w={620} h={400} accent={P.blue}>
            <div style={{ fontSize: 28, fontWeight: 800 }}>Data empiris</div>
            <svg width={560} height={300} style={{ position: "absolute", left: 30, top: 90 }}>
              {Array.from({ length: 46 }).map((_, i) => {
                const x = 40 + ((i * 97) % 480), y = 250 - (x - 40) * 0.38 - ((i * 53) % 90);
                return <circle key={i} cx={x} cy={y} r={7} fill={P.blue} opacity={0.65} />;
              })}
            </svg>
          </ECard>
        </At>
        <At x={790} y={340} at={198.5}>
          <Gauge value={g} label="Kesesuaian model" size={340} color={P.ink} />
        </At>
      </Phase>
      <Phase from={201.8}>
        <At x={120} y={140} at={201.9}><H size={58}>Ciri penting CB-SEM</H></At>
        <At x={160} y={290} at={205.3}>
          <Gauge value={g2} label="Global goodness-of-fit" size={400} color={P.ink} />
        </At>
        <At x={660} y={300} at={204.6}>
          <div style={{ fontSize: 40, fontWeight: 800, letterSpacing: -0.8, width: 1100, lineHeight: 1.25 }}>
            Global goodness-of-fit measures untuk mengevaluasi kesesuaian model secara keseluruhan
          </div>
        </At>
        <BookSnip src="p35" at={206.4} cite={`${CITE}, Bab 1`} width={1100} x={660} y={500} tilt={-0.6} />
      </Phase>
    </>
  );
};

/* S14 209.40–227.18 · PLS-SEM is composite-based */
export const S14: React.FC = () => {
  const t = useT();
  const L = { x: 450, y: 210 }, R = { x: 1390, y: 470 };
  const IX = [-170, 0, 170];
  const cbP = springAt(t, 217.0, 0.62, 12);
  const plsP = springAt(t, 220.6, 0.62, 12);
  const w = lerp(t, 221.8, 222.6, 0, 1);
  return (
    <>
      <StepHead k="03" title="PLS-SEM" sub="Composite-based SEM · berbasis komposit" at={209.5} />
      <At x={1130} y={140} at={213.1}><Tag icon="layers" size={28} solid>Pendekatan berbasis komposit</Tag></At>
      <At x={130} y={290} at={216.9}>
        <ECard w={780} h={560} accent={P.ink}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}><MethodBadge m="cb" size={28} /><span style={{ fontSize: 30, fontWeight: 800 }}>common factor model</span></div>
          <div style={{ fontSize: 23, fontWeight: 600, color: P.gray, marginTop: 8 }}>faktor bersama menjelaskan kovariasi antar-indikator</div>
        </ECard>
      </At>
      <At x={1010} y={290} at={220.6}>
        <ECard w={780} h={560} accent={P.blue}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}><MethodBadge m="pls" size={28} /><span style={{ fontSize: 30, fontWeight: 800 }}>komposit</span></div>
          <div style={{ fontSize: 23, fontWeight: 600, color: P.gray, marginTop: 8 }}>kombinasi linear indikator berbobot</div>
        </ECard>
      </At>
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        <g opacity={Math.min(1, cbP * 1.5)} transform={`translate(${130 + 390 - L.x} ${290 + 120})`}>
          {IX.map((dx, i) => (
            <g key={i}>
              <Arrow {...trim(L.x, L.y, L.x + dx, L.y + 200, 88, 34)} p={lerp(t, 217.4, 218.0, 0, 1)} />
              <Arrow {...trim(L.x + dx, L.y + 310, L.x + dx, L.y + 200, 26, 32)} p={lerp(t, 217.8, 218.3, 0, 1)} color="#9AA3B2" width={2.5} />
              <Ind x={L.x + dx} y={L.y + 200} label={`x${i + 1}`} p={cbP} />
              <ErrC x={L.x + dx} y={L.y + 310} label={`e${i + 1}`} p={cbP} />
            </g>
          ))}
          <Latent x={L.x} y={L.y} label="" r={70} p={cbP} color={P.ink} />
        </g>
        <g opacity={Math.min(1, plsP * 1.5)}>
          {IX.map((dx, i) => {
            const e = trim(R.x + dx, R.y, R.x, R.y + 220, 32, 88);
            return (
              <g key={i}>
                <Arrow {...e} p={lerp(t, 221.0, 221.7, 0, 1)} color={P.blue} width={3.5} label={w > 0.5 ? `w${i + 1}` : undefined} labelColor={P.blue} labelAt={0.42} />
                <Flow {...e} on={221.4} color={P.blue} n={2} speed={1.1} />
                <Ind x={R.x + dx} y={R.y} label={`x${i + 1}`} p={plsP} />
              </g>
            );
          })}
          <Latent x={R.x} y={R.y + 220} label="" r={70} p={springAt(t, 221.8, 0.6, 12)} />
        </g>
      </svg>
      <At x={1100} y={790} at={222.0}>
        <div style={{ fontFamily: mono, fontSize: 30, fontWeight: 700, color: P.ink, background: "#FFD21F55", borderRadius: 10, padding: "6px 14px" }}>Komposit = w₁x₁ + w₂x₂ + w₃x₃</div>
      </At>
      <At x={1590} y={640} at={224.4}><Tag size={24} color={P.blue}>proksi konstruk</Tag></At>
    </>
  );
};

/* S15 227.18–257.47 · iterative OLS, maximise explained variance of endogenous constructs */
export const S15: React.FC = () => {
  const t = useT();
  const fill = lerp(t, 235.3, 238.6, 0, 0.62);
  const X1 = [1150, 380], X2 = [1150, 700], Y = [1600, 540];
  const mp = springAt(t, 233.6, 0.62, 12);
  const it = Math.max(1, Math.min(9, Math.floor((t - 229.3) / 0.7) + 1));
  const rot = (t - 229) * 70;
  const slope = 0.25 + 0.35 * (1 - Math.exp(-Math.max(0, t - 230.5) * 1.2));
  return (
    <>
      <Phase from={227.0} to={248.5}>
        <At x={120} y={140} at={227.5}><H size={54}>Estimasi iteratif · serangkaian regresi OLS</H></At>
        <At x={140} y={290} at={229.3} out={239.7}>
          <ECard w={760} h={500} accent={P.blue}>
            <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
              <div style={{ transform: `rotate(${rot}deg)` }}><Icon name="autorenew" size={70} color={P.blue} /></div>
              <div>
                <div style={{ fontSize: 32, fontWeight: 800 }}>Iterasi</div>
                <div style={{ fontFamily: mono, fontSize: 26, color: P.gray }}>putaran {it} …</div>
              </div>
            </div>
            <div style={{ display: "flex", gap: 18, marginTop: 30 }}>
              {[0, 1, 2].map((k) => (
                <div key={k} style={{ opacity: win(t, 230.7 + k * 0.4, Infinity), width: 210, height: 230, borderRadius: 16, background: "#F4F6FA", position: "relative" }}>
                  <svg width={210} height={190}>
                    {Array.from({ length: 12 }).map((_, i) => {
                      const x = 20 + ((i * 37 + k * 11) % 170);
                      const y = 170 - x * (0.55 + k * 0.08) - ((i * 29 + k * 7) % 46) + 20;
                      return <circle key={i} cx={x} cy={y} r={5} fill={P.blue} opacity={0.6} />;
                    })}
                    <line x1={15} y1={175 - 15 * slope * (1.6 + k * 0.15)} x2={195} y2={175 - 195 * slope * (1.6 + k * 0.15)} stroke={P.ink} strokeWidth={3.5} />
                  </svg>
                  <div style={{ position: "absolute", bottom: 10, width: "100%", textAlign: "center", fontFamily: mono, fontWeight: 700, fontSize: 22 }}>OLS</div>
                </div>
              ))}
            </div>
          </ECard>
        </At>
        <BookSnip src="p49" at={240.2} cite={`${CITE}, Bab 1`} width={860} x={110} y={330} tilt={-0.8} />
        <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
          <Arrow {...trim(X1[0], X1[1], Y[0], Y[1], 76, 96)} p={lerp(t, 234.0, 234.6, 0, 1)} />
          <Arrow {...trim(X2[0], X2[1], Y[0], Y[1], 76, 96)} p={lerp(t, 234.1, 234.7, 0, 1)} />
          <Latent x={X1[0]} y={X1[1]} label="Eksogen 1" r={66} p={mp} />
          <Latent x={X2[0]} y={X2[1]} label="Eksogen 2" r={66} p={springAt(t, 233.8, 0.62, 12)} />
          <Latent x={Y[0]} y={Y[1]} label="Endogen" r={86} p={springAt(t, 234.0, 0.62, 12)} fill={fill} sub={fill > 0.05 ? "R²" : undefined} />
        </svg>
        <At x={1440} y={280} at={237.0}><Tag icon="pie_chart" size={26} solid>Varians yang dijelaskan</Tag></At>
        <At x={1440} y={720} at={246.0}><Tag icon="target" size={26} color={P.ink}>Konstruk target</Tag></At>
        <At x={1110} y={815} at={247.3}><Tag icon="trending_up" size={28}>Mendukung tujuan prediksi</Tag></At>
        <DemoTag text="Ilustrasi" style={{ top: 140, right: 60 }} />
      </Phase>
      <Phase from={248.5}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 300, display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}>
          <Appear at={250.6}><MethodBadge m="pls" size={40} /></Appear>
          <Appear at={251.8}><div style={{ fontSize: 110, fontWeight: 800, letterSpacing: -3 }}>variance-based SEM</div></Appear>
          <Appear at={254.8}>
            <div style={{ fontSize: 44, fontWeight: 700, color: P.gray }}>
              berorientasi pada <Em p={lerp(t, 255.9, 256.6, 0, 1)}>penjelasan varians</Em>
            </div>
          </Appear>
        </div>
      </Phase>
    </>
  );
};

/* S16 257.47–275.9 · not about software: measurement philosophy + estimation goal */
export const S16: React.FC = () => {
  const t = useT();
  const cell = (at: number, children: React.ReactNode, color = P.ink, w = 600) => (
    <div style={{ width: w, padding: "20px 26px", opacity: win(t, at, Infinity), fontSize: 30, fontWeight: 700, color, lineHeight: 1.25 }}>{children}</div>
  );
  return (
    <>
      <At x={120} y={140} at={259.4}>
        <div style={{ display: "flex", alignItems: "center", gap: 26 }}>
          <span style={{ fontSize: 50, fontWeight: 800, letterSpacing: -1 }}>Bukan sekadar</span>
          <Strike at={260.4}><Tag icon="memory" color={P.gray} size={30}>SmartPLS</Tag></Strike>
          <Strike at={260.6}><Tag icon="memory" color={P.gray} size={30}>AMOS</Tag></Strike>
        </div>
      </At>
      <At x={170} y={270} at={261.7}>
        <div style={{ borderRadius: 22, background: P.pure, border: "1.5px solid #E4E2DC", boxShadow: "0 18px 50px #1C243014", overflow: "hidden" }}>
          <div style={{ display: "flex", background: "#F4F1EA", borderBottom: "2px solid #E4E2DC" }}>
            {cell(261.7, "", P.gray, 380)}
            {cell(261.8, <MethodBadge m="cb" size={30} />, P.ink, 600)}
            {cell(261.9, <MethodBadge m="pls" size={30} />, P.ink, 600)}
          </div>
          <div style={{ display: "flex", borderBottom: "1px solid #ECE8DF", background: t > 263.1 && t < 265.0 ? "#FFD21F22" : undefined }}>
            {cell(263.1, "Filosofi pengukuran", P.gray, 380)}
            {cell(263.5, "Common factor")}
            {cell(263.7, "Komposit", P.blue)}
          </div>
          <div style={{ display: "flex", background: t > 264.6 ? "#FFD21F22" : undefined }}>
            {cell(264.6, "Tujuan estimasi", P.gray, 380)}
            {cell(267.5, "Meminimalkan selisih matriks kovarians (model vs data)")}
            {cell(272.2, "Memaksimalkan varians yang dijelaskan (R²) pada konstruk endogen", P.blue)}
          </div>
        </div>
      </At>
      <BookSnip src="p65both" at={273.0} cite={`${CITE}, Bab 1`} width={1100} x={410} y={680} tilt={-0.5} />
    </>
  );
};

/* S17 275.9–294.5 · when? three considerations */
export const S17: React.FC = () => {
  const t = useT();
  const up = lerp(t, 283.0, 283.8, 0, 1);
  return (
    <>
      <div style={{ position: "absolute", left: 0, right: 0, top: 360 - up * 230, transform: `scale(${1 - 0.35 * up})`, transformOrigin: "50% 0" }}>
        <div style={{ display: "flex", justifyContent: "center", gap: 40, alignItems: "center" }}>
          <Appear at={278.2}><div style={{ display: "flex", alignItems: "center", gap: 18 }}><span style={{ fontSize: 80, fontWeight: 800 }}>Kapan</span><MethodBadge m="pls" size={64} /><span style={{ fontSize: 80, fontWeight: 800 }}>?</span></div></Appear>
          <Appear at={281.5}><div style={{ display: "flex", alignItems: "center", gap: 18 }}><span style={{ fontSize: 80, fontWeight: 800 }}>Kapan</span><MethodBadge m="cb" size={64} /><span style={{ fontSize: 80, fontWeight: 800 }}>?</span></div></Appear>
        </div>
      </div>
      <BookSnip src="p62b" at={283.6} cite={`${CITE}, Bab 1`} width={1200} x={360} y={290} tilt={-0.5} />
      <div style={{ position: "absolute", left: 150, top: 560, display: "flex", gap: 40 }}>
        <Pillar icon="target" title="Research objective" sub="tujuan penelitian" at={289.1} w={510} />
        <Pillar icon="database" title="Data characteristics" sub="karakteristik data" at={290.5} w={510} />
        <Pillar icon="account_tree" title="Model setup" sub="karakteristik model" at={291.9} w={510} />
      </div>
      <At x={720} y={770} at={292.8}><Tag icon="format_list_numbered" size={28} color={P.ink}>Kita bahas satu per satu</Tag></At>
    </>
  );
};

/* Persona card */
const Persona: React.FC<{ at: number; name: string; goal: string; goalAt: number; color?: string }> = ({ at, name, goal, goalAt, color = P.ink }) => (
  <At x={120} y={280} at={at}>
    <ECard w={760} accent={color}>
      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
        <div style={{ width: 76, height: 76, borderRadius: 38, background: `${color}14`, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Icon name="person" size={50} color={color} />
        </div>
        <div style={{ fontSize: 36, fontWeight: 800 }}>{name}</div>
      </div>
      <Appear at={goalAt}>
        <div style={{ fontSize: 34, fontWeight: 700, lineHeight: 1.3, marginTop: 20 }}>{goal}</div>
      </Appear>
    </ECard>
  </At>
);

/* S18 294.5–316.3 · objective A: confirm an established theory */
export const S18: React.FC = () => {
  const t = useT();
  const ov = lerp(t, 310.5, 311.5, 0, 1);
  return (
    <>
      <StepHead k="1" title="Research objective" sub="tujuan penelitian" at={294.6} color={P.yellow} />
      <Persona at={298.5} name="Peneliti A" goalAt={300.3} goal="Menguji & mengkonfirmasi kerangka teori yang sudah punya landasan konseptual kuat" />
      <At x={120} y={600} at={306.8}>
        <Tag icon="help" size={28} color={P.ink}>Sejauh mana model sesuai dengan data empiris?</Tag>
      </At>
      <At x={1000} y={260} at={301.7}>
        <div style={{ width: 800, height: 440, borderRadius: 22, background: "#EEF3FF", border: "2px solid #C9D6F5", backgroundImage: "linear-gradient(#1D4ED81A 1px, transparent 1px), linear-gradient(90deg, #1D4ED81A 1px, transparent 1px)", backgroundSize: "40px 40px", position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", left: 24, top: 18, fontSize: 24, fontWeight: 800, color: P.blueDeep, letterSpacing: 2, textTransform: "uppercase" }}>Kerangka teori</div>
          <svg width={800} height={440} style={{ position: "absolute", inset: 0 }}>
            {Array.from({ length: 30 }).map((_, i) => (
              <circle key={i} cx={120 + ((i * 113) % 560)} cy={110 + ((i * 71) % 290)} r={6} fill={P.blue} opacity={0.55 * ov} />
            ))}
            <MiniPath x={260} y={240} color={P.ink} />
          </svg>
        </div>
      </At>
      <At x={1000} y={730} at={313.3}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <MethodBadge m="cb" size={40} />
          <span style={{ fontSize: 38, fontWeight: 800 }}>sangat relevan</span>
          <Icon name="check_circle" size={52} color={P.green} />
        </div>
      </At>
      <BookSnip src="p63a" at={313.6} cite="Exhibit 1.10 · Use CB-SEM when" width={720} x={130} y={660} tilt={-0.8} />
    </>
  );
};

/* S19 316.3–345.6 · objective B: explain variance + predict; theory extension */
export const S19: React.FC = () => {
  const t = useT();
  const fill = lerp(t, 323.9, 325.8, 0, 0.58);
  const F = [[1060, 330], [1060, 530], [1060, 730]];
  const T = [1530, 530];
  const nx = springAt(t, 334.9, 0.6, 12);
  return (
    <>
      <Phase from={316.2} to={339.3}>
        <Persona at={317.3} name="Peneliti B" color={P.blue} goalAt={319.6} goal="Memahami faktor yang memengaruhi kepuasan pelanggan" />
        <div style={{ position: "absolute", left: 120, top: 560, display: "flex", flexDirection: "column", gap: 16, alignItems: "flex-start" }}>
          <Appear at={323.1}><Tag icon="pie_chart" size={28}>Menjelaskan varians konstruk target</Tag></Appear>
          <Appear at={325.4}><Tag icon="trending_up" size={28}>Mengembangkan kemampuan prediksi</Tag></Appear>
          <Appear at={329.9}>
            <div style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 10 }}>
              <MethodBadge m="pls" size={38} /><span style={{ fontSize: 36, fontWeight: 800 }}>lebih sesuai</span>
            </div>
          </Appear>
        </div>
        <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
          {F.map(([x, y], i) => <Arrow key={i} {...trim(x, y, T[0], T[1], 66, 100)} p={lerp(t, 320.9 + i * 0.15, 321.5 + i * 0.15, 0, 1)} />)}
          <Arrow {...trim(1530, 250, T[0], T[1], 60, 100)} p={nx} color={P.blue} dash />
          {F.map(([x, y], i) => <Latent key={i} x={x} y={y} label={`Faktor ${"ABC"[i]}`} r={58} p={springAt(t, 320.7 + i * 0.15, 0.62, 12)} />)}
          <Latent x={T[0]} y={T[1]} label="Kepuasan pelanggan" r={92} p={springAt(t, 321.9, 0.62, 12)} fill={fill} sub={fill > 0.05 ? "R²" : undefined} />
          {nx > 0 && <g opacity={Math.min(1, nx * 1.5)}><circle cx={1530} cy={250} r={64} fill="none" stroke={P.blue} strokeWidth={4} strokeDasharray="12 9" /><text x={1530} y={258} textAnchor="middle" fontSize={24} fontWeight={800} fill={P.blue} fontFamily="Inter, sans-serif">Baru</text></g>}
        </svg>
        <At x={1620} y={210} at={337.3}><Tag size={24} color={P.blue}>Perluasan teori</Tag></At>
        <At x={1150} y={835} at={334.9}><Tag icon="explore" size={26} solid>Eksploratif · pengembangan teori</Tag></At>
        <DemoTag text="Ilustrasi" style={{ top: 140, right: 60 }} />
      </Phase>
      <Phase from={339.3}>
        <At x={120} y={140} at={339.4}><H size={56}>Tujuan penelitian: <Em p={lerp(t, 342.6, 343.3, 0, 1)}>pertimbangan utama</Em></H></At>
        <BookSnip src="p62obj" at={339.8} cite={`${CITE}, Exhibit 1.10`} width={1100} x={410} y={270} tilt={-0.5} />
      </Phase>
    </>
  );
};

/* S20 345.6–368.24 · model characteristics: simple → complex */
export const S20: React.FC = () => {
  const t = useT();
  const n = (x: number, y: number, label: string, at: number, r = 62, color?: string) => <Latent x={x} y={y} label={label} r={r} p={springAt(t, at, 0.62, 12)} color={color} />;
  const A = [420, 540], B = [780, 540], C = [1140, 540], E = [780, 270], M = [960, 790], L1 = [170, 360], L2 = [170, 720];
  const med = win(t, 364.4, Infinity, 0.3);
  const ar = (p1: number[], p2: number[], at: number, opt: Partial<React.ComponentProps<typeof Arrow>> = {}) => <Arrow {...trim(p1[0], p1[1], p2[0], p2[1], 72, 72)} p={lerp(t, at, at + 0.5, 0, 1)} {...opt} />;
  const legend: [string, number][] = [["Banyak konstruk", 361.2], ["Indikator", 362.0], ["Hubungan langsung", 363.1], ["Mediasi", 364.4], ["Moderasi", 365.35], ["Higher-order construct", 366.5]];
  return (
    <>
      <StepHead k="2" title="Model characteristics" sub="karakteristik model" at={346.0} color={P.yellow} />
      <At x={900} y={150} at={357.9} out={358.9}><Tag size={28} color={P.ink}>Model sederhana</Tag></At>
      <At x={900} y={150} at={358.9}><Tag size={28} solid>Model kompleks</Tag></At>
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        {ar(A, B, 355.3, { color: med > 0.5 ? P.blue : P.spArrow, width: 3 + 2 * med })}
        {ar(B, C, 355.5, { color: med > 0.5 ? P.blue : P.spArrow, width: 3 + 2 * med })}
        {ar(A, E, 363.1)}
        {ar(E, C, 363.2)}
        {(() => {
          const p = lerp(t, 365.4, 365.9, 0, 1);
          return <Arrow x1={M[0]} y1={M[1] - 72} x2={960} y2={548} p={p} color={P.amber} width={3.5} />;
        })()}
        {[430, 540, 650].map((y, i) => (
          <g key={i}>
            <Arrow {...trim(C[0], C[1], 1330, y, 72, 40)} p={lerp(t, 362.0, 362.4, 0, 1)} />
            <Ind x={1340} y={y} label={`i${i + 1}`} w={70} h={48} p={springAt(t, 362.0 + i * 0.08, 0.62, 13)} />
          </g>
        ))}
        {ar(A, L1, 366.6, { color: P.blueDeep })}
        {ar(A, L2, 366.7, { color: P.blueDeep })}
        {n(A[0], A[1], t > 366.5 ? "HOC" : "A", 354.5)}
        {n(B[0], B[1], "B", 354.7)}
        {n(C[0], C[1], "C", 354.9)}
        {n(E[0], E[1], "D", 361.2)}
        {n(M[0], M[1], "M", 365.3, 56, P.amber)}
        {n(L1[0], L1[1], "LOC 1", 366.6, 52)}
        {n(L2[0], L2[1], "LOC 2", 366.7, 52)}
      </svg>
      <div style={{ position: "absolute", left: 1470, top: 270, display: "flex", flexDirection: "column", gap: 14 }}>
        {legend.map(([l, a]) => <Appear key={l} at={a} x={30} y={0}><Tag size={24} color={l === "Mediasi" ? P.blue : l === "Moderasi" ? P.amber : P.ink} solid={l === "Mediasi" || l === "Moderasi"}>{l}</Tag></Appear>)}
      </div>
      <DemoTag text="Ilustrasi" style={{ top: 140, right: 60 }} />
    </>
  );
};

/* reflective / formative mini diagrams */
const MeasureDiag: React.FC<{ cx: number; cy: number; kind: "ref" | "form"; at: number; color?: string }> = ({ cx, cy, kind, at, color = P.spArrow }) => {
  const t = useT();
  const p = springAt(t, at, 0.62, 12);
  const xs = [-150, 0, 150];
  return (
    <g>
      {xs.map((dx, i) => {
        const ix = cx + dx, iy = cy + 230;
        const e = kind === "ref" ? trim(cx, cy, ix, iy, 88, 32) : trim(ix, iy, cx, cy, 32, 88);
        return <Arrow key={i} {...e} p={lerp(t, at + 0.3, at + 0.8, 0, 1)} color={color} width={3.5} />;
      })}
      {xs.map((dx, i) => <Ind key={i} x={cx + dx} y={cy + 230} label={`x${i + 1}`} p={p} />)}
      <Latent x={cx} y={cy} label="" r={72} p={p} />
    </g>
  );
};

/* S21 368.24–395.7 · PLS-SEM flexibility */
export const S21: React.FC = () => {
  const t = useT();
  return (
    <>
      <At x={120} y={140} at={368.8}>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}><MethodBadge m="pls" size={40} /><span style={{ fontSize: 52, fontWeight: 800, letterSpacing: -1 }}>fleksibel menangani konfigurasi model</span></div>
      </At>
      <Phase from={368.2} to={376.5}>
        <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
          <MeasureDiag cx={560} cy={420} kind="ref" at={373.6} />
          <MeasureDiag cx={1360} cy={420} kind="form" at={374.5} color={P.blue} />
        </svg>
        <At x={330} y={790} at={373.6}><div style={{ width: 460, textAlign: "center" }}><div style={{ fontSize: 40, fontWeight: 800 }}>Reflektif</div><div style={{ fontSize: 26, color: P.gray, fontWeight: 600 }}>konstruk → indikator</div></div></At>
        <At x={1130} y={790} at={374.5}><div style={{ width: 460, textAlign: "center" }}><div style={{ fontSize: 40, fontWeight: 800, color: P.blue }}>Formatif</div><div style={{ fontSize: 26, color: P.gray, fontWeight: 600 }}>indikator → konstruk</div></div></At>
      </Phase>
      <Phase from={376.5} to={385.9}>
        <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
          <Arrow {...trim(330, 380, 820, 560, 64, 82)} p={lerp(t, 377.0, 377.5, 0, 1)} />
          <Arrow {...trim(330, 740, 820, 560, 64, 82)} p={lerp(t, 377.1, 377.6, 0, 1)} />
          <Arrow {...trim(560, 820, 820, 560, 56, 82)} p={lerp(t, 381.3, 381.8, 0, 1)} color={P.amber} width={4} />
          <Latent x={330} y={380} label="X" r={58} p={springAt(t, 376.8, 0.62, 12)} />
          <Latent x={330} y={740} label="M" r={58} p={springAt(t, 376.9, 0.62, 12)} />
          <Latent x={820} y={560} label="Y" r={74} p={springAt(t, 377.0, 0.62, 12)} />
          <Latent x={560} y={820} label="" sub="X × M" r={50} color={P.amber} p={springAt(t, 381.2, 0.55, 13)} />
          <Arrow {...trim(1420, 380, 1250, 700, 82, 56)} p={lerp(t, 384.2, 384.7, 0, 1)} color={P.blueDeep} />
          <Arrow {...trim(1420, 380, 1590, 700, 82, 56)} p={lerp(t, 384.3, 384.8, 0, 1)} color={P.blueDeep} />
          <Latent x={1420} y={380} label="" sub="HOC" r={74} p={springAt(t, 384.1, 0.62, 12)} />
          <Latent x={1250} y={700} label="LOC 1" r={50} p={springAt(t, 384.3, 0.62, 12)} />
          <Latent x={1590} y={700} label="LOC 2" r={50} p={springAt(t, 384.4, 0.62, 12)} />
        </svg>
        <At x={610} y={270} at={381.2}><Tag size={26} color={P.amber} solid>Interaction term → moderasi</Tag></At>
        <At x={1250} y={250} at={384.1}><Tag size={26} solid>Higher-order construct</Tag></At>
      </Phase>
      <Phase from={385.9}>
        <At x={120} y={270} at={386.0}><H size={46}>Relevan saat struktur model <Em p={lerp(t, 391.3, 391.9, 0, 1)}>kompleks</Em></H></At>
        <BookSnip src="p62model" at={387.0} cite={`${CITE}, Exhibit 1.10`} width={1000} x={120} y={380} tilt={-0.6} />
        <At x={1180} y={380} at={392.0}>
          <ECard w={620} accent={P.amber}>
            <div style={{ display: "flex", gap: 18, alignItems: "flex-start" }}>
              <Icon name="warning" size={56} color={P.amber} />
              <div style={{ fontSize: 34, fontWeight: 800, lineHeight: 1.3 }}>Selama persyaratan analisis &amp; ukuran sampelnya terpenuhi</div>
            </div>
          </ECard>
        </At>
      </Phase>
    </>
  );
};

/* S22 395.7–418.8 · formative (PLS) vs error covariance + global fit (CB) */
export const S22: React.FC = () => {
  const t = useT();
  const cv = lerp(t, 409.3, 410.1, 0, 1);
  return (
    <>
      <Phase from={395.6} to={414.2}>
        <At x={120} y={150} at={396.1}>
          <ECard w={800} h={680} accent={P.blue}>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}><MethodBadge m="pls" size={30} /><span style={{ fontSize: 32, fontWeight: 800 }}>konstruk diukur formatif</span></div>
          </ECard>
        </At>
        <At x={1000} y={150} at={403.0}>
          <ECard w={800} h={680} accent={P.ink}>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}><MethodBadge m="cb" size={30} /><span style={{ fontSize: 32, fontWeight: 800 }}>spesifikasi tambahan</span></div>
          </ECard>
        </At>
        <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
          <g opacity={win(t, 396.1, Infinity)}><MeasureDiag cx={520} cy={360} kind="form" at={401.9} color={P.blue} /></g>
          <g opacity={win(t, 403.0, Infinity)}>
            <Arrow {...trim(1400, 350, 1250, 560, 86, 32)} p={lerp(t, 403.5, 404.0, 0, 1)} />
            <Arrow {...trim(1400, 350, 1550, 560, 86, 32)} p={lerp(t, 403.5, 404.0, 0, 1)} />
            <Arrow {...trim(1250, 670, 1250, 560, 24, 32)} p={lerp(t, 407.9, 408.3, 0, 1)} color="#9AA3B2" width={2.5} />
            <Arrow {...trim(1550, 670, 1550, 560, 24, 32)} p={lerp(t, 407.9, 408.3, 0, 1)} color="#9AA3B2" width={2.5} />
            <Ind x={1250} y={560} label="x1" p={springAt(t, 403.3, 0.62, 13)} />
            <Ind x={1550} y={560} label="x2" p={springAt(t, 403.4, 0.62, 13)} />
            <ErrC x={1250} y={670} label="e1" p={springAt(t, 407.9, 0.62, 13)} />
            <ErrC x={1550} y={670} label="e2" p={springAt(t, 408.0, 0.62, 13)} />
            <CovArc x1={1272} y1={684} x2={1528} y2={684} bend={-70} p={cv} color={P.red} label="kovarians antar-error" />
            <Latent x={1400} y={350} label="" r={70} p={springAt(t, 403.2, 0.62, 12)} color={P.ink} />
          </g>
        </svg>
        <At x={1060} y={740} at={412.3}><Tag icon="query_stats" size={26} color={P.ink} solid>Butuh global goodness-of-fit criterion</Tag></At>
      </Phase>
      <Phase from={414.2}>
        <At x={120} y={150} at={414.3}><H size={54}>Karakteristik model = bagian dari pertimbangan</H></At>
        <BookSnip src="p63b" at={414.6} cite="Exhibit 1.10 · Use CB-SEM when" width={820} x={550} y={300} tilt={-0.6} />
      </Phase>
    </>
  );
};

export { KT, Eyebrow, Ind, Pillar };
