import React from "react";
import { interpolate } from "remotion";
import { P, Eyebrow, H, Em, Pill, Icon, Card, mono } from "./theme";
import { useT, useW, useScene, springAt, clamp, Appear, KT, Latent, Ind, Arrow, IconTile, DemoTag, BookSnip, Table, useCount } from "./lib";
import { Abs, Phase, SceneHead, StepHead, CheckBadge, win, lerp, Panel, ZoneScale } from "./kit";

const f2 = (v: number) => v.toFixed(2).replace(".", ",");

/* Shared reflective construct diagram */
const IND_Y = [380, 490, 600, 710];
const Outer: React.FC<{ show: number; loads?: number[]; loadAt?: number; weakAt?: number; x?: number }> = ({ show, loads, loadAt = 0, weakAt, x = 760 }) => {
  const t = useT();
  const p = springAt(t, show, 0.7, 12);
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
      {IND_Y.map((y, i) => {
        const ap = lerp(t, show + 0.3 + i * 0.12, show + 0.8 + i * 0.12, 0, 1);
        const v = loads?.[i];
        const lp = v !== undefined ? lerp(t, loadAt + i * 0.25, loadAt + i * 0.25 + 0.4, 0, 1) : 0;
        const weak = v !== undefined && v < 0.4;
        const col = lp > 0 ? (weak ? P.red : v! >= 0.7 ? P.cyan : P.amber) : "#6B7280";
        const dim = weakAt !== undefined && weak ? lerp(t, weakAt, weakAt + 0.5, 0, 1) : 0;
        return (
          <g key={i}>
            <Arrow x1={x - 125} y1={540} x2={x - 330} y2={y} p={ap} color={col} width={lp > 0 ? 2 + v! * 8 : 3} label={lp > 0.9 ? f2(v!) : undefined} labelColor={col} />
            <Ind x={x - 385} y={y} label={`X${i + 1}`} p={p} w={100} h={64} dim={dim} />
          </g>
        );
      })}
      <Latent x={x} y={540} label="Konstruk" r={100} p={p} />
    </svg>
  );
};

/* S12 · 03 Outer Model */
export const S12: React.FC = () => {
  const w = useW();
  const { start } = useScene();
  const dock = w("outer", 3) - 0.4;
  return (
    <>
      <SceneHead n="03" title="Outer Model" sub="Evaluasi model pengukuran" at={start + 0.1} dock={dock} />
      <Outer show={dock + 0.5} />
      <Abs x={1100} y={340} w={700}>
        <Appear at={w("mengevaluasi")} x={30} y={0}>
          <Card width={700} accent={P.cyan}>
            <div style={{ fontSize: 24, fontWeight: 700, color: P.cyan, letterSpacing: 3, textTransform: "uppercase" }}>Pertanyaannya</div>
            <div style={{ fontSize: 42, fontWeight: 800, marginTop: 14, lineHeight: 1.2 }}>Apakah indikator sudah mampu mengukur konstruknya?</div>
          </Card>
        </Appear>
        <div style={{ height: 34 }} />
        <Appear at={w("reflektif")} x={30} y={0}>
          <Pill size={30}>
            Konstruk reflektif: konstruk → indikator
          </Pill>
        </Appear>
        <div style={{ height: 16 }} />
        <Appear at={w("aspek")} x={30} y={0}>
          <div style={{ fontSize: 30, fontWeight: 700, color: P.gray }}>4 aspek yang dievaluasi ↓</div>
        </Appear>
      </Abs>
    </>
  );
};

/* S13 · Indicator reliability */
export const S13: React.FC = () => {
  const w = useW();
  const { start } = useScene();
  return (
    <>
      <StepHead k="1" title="Indicator reliability" sub="dilihat dari nilai outer loading" at={start} subAt={w("melalui")} />
      <Outer show={start - 2} loads={[0.82, 0.77, 0.64, 0.35]} loadAt={w("loading")} />
      <DemoTag style={{ top: 130, right: 120 }} />
      <Abs x={1100} y={380} w={700}>
        <Appear at={w("menunjukkan")} x={30} y={0}>
          <Card width={700} accent={P.cyan}>
            <div style={{ fontSize: 38, fontWeight: 800, lineHeight: 1.25 }}>
              Outer loading = seberapa <Em>kuat</Em> indikator terhubung dengan konstruknya
            </div>
          </Card>
        </Appear>
      </Abs>
    </>
  );
};

/* S14 · 0,708² = 0,50 */
export const S14: React.FC = () => {
  const w = useW();
  const t = useT();
  const pa = springAt(t, w("708"), 0.6, 12);
  const pb = springAt(t, w("dikuadratkan"), 0.5, 14);
  const pc = springAt(t, w("50"), 0.6, 12);
  const big: React.CSSProperties = { fontFamily: mono, fontWeight: 800, fontSize: 168, letterSpacing: -4, display: "inline-block" };
  return (
    <>
      <Abs x={120} y={130}>
        <Appear at={w("patokan")}>
          <Eyebrow>Patokan outer loading</Eyebrow>
        </Appear>
      </Abs>
      <Abs x={0} y={210} w={1920} style={{ textAlign: "center" }}>
        <span style={{ ...big, opacity: Math.min(1, pa * 1.5), transform: `translateY(${(1 - pa) * 40}px)`, color: P.cyan }}>0,708</span>
        <span style={{ ...big, fontSize: 110, verticalAlign: "top", opacity: Math.min(1, pb * 1.5), transform: `scale(${pb})`, color: P.white }}>²</span>
        <span style={{ ...big, marginLeft: 40, opacity: Math.min(1, pc * 1.5), transform: `translateX(${(1 - pc) * 60}px)` }}>
          = <span style={{ color: P.green }}>0,50</span>
        </span>
      </Abs>
      <Abs x={0} y={440} w={1920} style={{ textAlign: "center" }}>
        <Appear at={w("praktik")} y={14}>
          <Pill size={34} color={P.amber}>Praktiknya: 0,70 dianggap sudah cukup dekat</Pill>
        </Appear>
      </Abs>
      <BookSnip src="p150a" at={w("karena")} cite="Hair et al. (2022), Primer 3e · Bab 4" width={1340} x={290} y={560} tilt={-0.8} />
    </>
  );
};

/* S15 · Decision tree for loadings */
export const S15: React.FC = () => {
  const w = useW();
  const t = useT();
  const { start } = useScene();
  const aAt = start + 0.2;
  const bAt = w("antara");
  const cAt = w("40", 18);
  const cards: [number, number, string, string, string, number, React.ReactNode?][] = [
    [120, 470, P.green, "≥ 0,70", "Pertahankan", aAt],
    [650, 620, P.amber, "0,40 – 0,70", "Evaluasi dulu", bAt,
      <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 16, fontSize: 25, fontWeight: 600, color: P.light, lineHeight: 1.3 }}>
        <Appear at={w("kalau")} y={10}>
          <div>• Hapus hanya jika menaikkan reliabilitas / AVE melewati batas</div>
        </Appear>
        <Appear at={w("validitas")} y={10}>
          <div>• Pertimbangkan validitas isi & landasan teori</div>
        </Appear>
      </div>],
    [1330, 470, P.red, "< 0,40", "Hapus", cAt],
  ];
  return (
    <>
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        {cards.map(([x, cw, c, , , at], i) => (
          <path key={i} d={`M960 214 C960 250, ${x + cw / 2} 230, ${x + cw / 2} 268`} stroke={c} strokeWidth={4} fill="none" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - lerp(t, at - 0.3, at + 0.2, 0, 1)} />
        ))}
      </svg>
      <Abs x={760} y={124} w={400}>
        <Appear at={start} y={10}>
          <div style={{ textAlign: "center", padding: "18px 0", borderRadius: 18, background: "#EAF2FF", border: `2px solid ${P.blue}`, fontSize: 32, fontWeight: 800 }}>Outer loading</div>
        </Appear>
      </Abs>
      {cards.map(([x, cw, c, val, verdict, at, extra], i) => (
        <Abs key={i} x={x} y={270} w={cw}>
          <Appear at={at} y={30}>
            <div style={{ borderRadius: 22, padding: "24px 30px", background: P.card, border: `3px solid ${c}`, boxShadow: `0 20px 50px #0F172A22`, minHeight: 170 }}>
              <div style={{ fontFamily: mono, fontSize: 46, fontWeight: 800, color: c }}>{val}</div>
              <div style={{ fontSize: 36, fontWeight: 800, marginTop: 6 }}>{verdict}</div>
              {extra}
            </div>
          </Appear>
        </Abs>
      ))}
      <BookSnip src="p150b" at={w("teoritisnya")} cite="Hair et al. (2022), Primer 3e · Bab 4 (Exhibit 4.5)" width={1000} x={460} y={600} tilt={0.6} />
    </>
  );
};

/* S16 · Internal consistency: alpha / rho_A / CR */
export const S16: React.FC = () => {
  const w = useW();
  const t = useT();
  const { start } = useScene();
  const bars: [string, number, number, string][] = [
    ["Cronbach's α", 0.78, w("cronbox"), P.blue],
    ["rho_A", 0.81, w("rho"), P.cyan],
    ["Composite reliability", 0.86, w("composite"), P.blue],
  ];
  const lo = w("rendah");
  const hi = w("tinggi");
  const mid = w("antara");
  return (
    <>
      <StepHead k="2" title="Internal consistency reliability" sub="konsistensi indikator mengukur konstruk yang sama" at={start} subAt={w("pengujian")} />
      <DemoTag style={{ top: 130, right: 120 }} />
      {bars.map(([name, v, at, c], i) => {
        const x = 430 + i * 400;
        const g = lerp(t, at, at + 0.9, 0, v);
        const hl = i === 1 ? win(t, mid) : 0;
        const H0 = 400;
        return (
          <React.Fragment key={i}>
            <div style={{ position: "absolute", left: x, top: 790 - H0, width: 220, height: H0, borderRadius: 18, background: "#F1F4F9", border: "1.5px solid #DCE2EC", opacity: win(t, at - 0.2) }} />
            <div style={{ position: "absolute", left: x, top: 790 - H0 * g, width: 220, height: H0 * g, borderRadius: 18, background: hl > 0 ? `linear-gradient(180deg, ${P.cyan}, ${P.blueDeep})` : c, boxShadow: hl > 0 ? `0 0 ${50 * hl}px ${P.cyan}88` : "none" }} />
            <div style={{ position: "absolute", left: x - 60, width: 340, top: 800, textAlign: "center", fontSize: 30, fontWeight: 800, opacity: win(t, at) }}>{name}</div>
            <div style={{ position: "absolute", left: x, width: 220, top: 790 - H0 * g - 56, textAlign: "center", fontFamily: mono, fontSize: 36, fontWeight: 800, opacity: win(t, at + 0.5) }}>{f2(g)}</div>
          </React.Fragment>
        );
      })}
      <Abs x={330} y={300} w={420} style={{ textAlign: "center" }}>
        <Appear at={lo} y={-14}>
          <Pill color={P.amber} size={26}>↓ cenderung terlalu rendah</Pill>
        </Appear>
      </Abs>
      <Abs x={1130} y={300} w={420} style={{ textAlign: "center" }}>
        <Appear at={hi} y={-14}>
          <Pill color={P.amber} size={26}>↑ cenderung terlalu tinggi</Pill>
        </Appear>
      </Abs>
      <Abs x={730} y={240} w={420} style={{ textAlign: "center" }}>
        <Appear at={mid} y={-14}>
          <Pill solid size={28}>di antara keduanya</Pill>
        </Appear>
      </Abs>
    </>
  );
};

/* S17 · Reliability thresholds */
export const S17: React.FC = () => {
  const w = useW();
  const { start } = useScene();
  return (
    <>
      <StepHead k="2" title="Patokan reliabilitas" sub="Cronbach's α · rho_A · composite reliability" at={start} />
      <Abs x={210} y={300}>
        <ZoneScale
          min={0.5}
          max={1.0}
          show={start + 0.1}
          marks={[0.6, 0.7, 0.9, 0.95]}
          zones={[
            { a: 0.7, b: 0.9, c: P.green, label: "memuaskan", at: w("70") },
            { a: 0.6, b: 0.7, c: P.amber, label: "eksploratori", at: w("6") },
            { a: 0.95, b: 1.0, c: P.red, label: "redundan", at: w("95") },
          ]}
        />
      </Abs>
      <BookSnip src="p152" at={w("masih")} cite="Hair et al. (2022), Primer 3e · Bab 4" width={1300} x={310} y={560} tilt={-0.6} />
    </>
  );
};

/* S18 · Convergent validity (AVE) */
export const S18: React.FC = () => {
  const w = useW();
  const t = useT();
  const { start } = useScene();
  const fAt = w("50");
  const fill = lerp(t, fAt, fAt + 1.4, 0, 0.56);
  return (
    <>
      <StepHead k="3" title="Convergent validity" sub="Average Variance Extracted (AVE)" at={start} subAt={w("average")} />
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        <Latent x={520} y={420} label="Konstruk" r={130} fill={fill} p={springAt(t, start + 0.3, 0.7, 12)} sub={fill > 0.01 ? `AVE ${f2(fill)}` : undefined} />
        <line x1={330} x2={710} y1={420 + 130 - 260 * 0.5} y2={420 + 130 - 260 * 0.5} stroke={P.white} strokeWidth={3} strokeDasharray="10 8" opacity={win(t, fAt)} />
        <text x={730} y={420 + 130 - 130 + 10} fontFamily={mono} fontWeight={800} fontSize={28} fill={P.white} opacity={win(t, fAt)}>0,50</text>
      </svg>
      <Abs x={1000} y={280} w={800}>
        <Appear at={fAt - 0.4} x={30} y={0}>
          <div style={{ fontFamily: mono, fontSize: 92, fontWeight: 800, color: P.cyan }}>AVE ≥ 0,50</div>
        </Appear>
        <Appear at={w("menjelaskan")} x={30} y={0}>
          <div style={{ fontSize: 38, fontWeight: 700, marginTop: 18, lineHeight: 1.3 }}>
            Konstruk menjelaskan <Em>setidaknya 50%</Em> varians indikator-indikatornya
          </div>
        </Appear>
      </Abs>
      <BookSnip src="p154" at={w("menunjukkan")} cite="Hair et al. (2022), Primer 3e · Bab 4" width={1400} x={260} y={650} tilt={0.5} />
    </>
  );
};

/* S19 · Discriminant validity (HTMT) */
export const S19: React.FC = () => {
  const w = useW();
  const t = useT();
  const { start } = useScene();
  const sep = lerp(t, w("berbeda"), w("berbeda") + 1.0, 0, 1);
  const p = springAt(t, start + 0.4, 0.7, 12);
  return (
    <>
      <StepHead k="4" title="Discriminant validity" sub="konstruk benar-benar berbeda dari konstruk lain" at={start} subAt={w("bertujuan")} />
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        <g opacity={0.9}>
          <Latent x={440 - 130 * sep} y={430} label="A" r={110} p={p} />
          <Latent x={560 + 130 * sep} y={430} label="B" r={110} p={p} color={P.cyan} />
        </g>
      </svg>
      <Abs x={1000} y={250} w={820}>
        <Appear at={w("htmt")} x={30} y={0}>
          <div style={{ fontFamily: mono, fontSize: 70, fontWeight: 800, color: P.cyan }}>HTMT</div>
          <div style={{ fontSize: 26, fontWeight: 600, color: P.gray, marginTop: 4 }}>Heterotrait-Monotrait ratio</div>
        </Appear>
        <div style={{ marginTop: 26 }}>
          <ZoneScale
            min={0.7}
            max={1.0}
            width={800}
            show={w("batasnya")}
            marks={[0.85, 0.9]}
            zones={[
              { a: 0.7, b: 0.85, c: P.green, at: w("85") },
              { a: 0.85, b: 0.9, c: P.amber, at: w("90") },
              { a: 0.9, b: 1.0, c: P.red, label: "masalah", at: w("90") },
            ]}
          />
        </div>
      </Abs>
      <Abs x={140} y={590} w={800}>
        <Appear at={w("90") + 0.3} y={12}>
          <div style={{ fontSize: 30, fontWeight: 700 }}>
            <span style={{ fontFamily: mono, color: P.amber }}>&lt; 0,90</span> · konsep konstruk mirip
          </div>
        </Appear>
        <Appear at={w("85") + 0.3} y={12}>
          <div style={{ fontSize: 30, fontWeight: 700, marginTop: 10 }}>
            <span style={{ fontFamily: mono, color: P.green }}>&lt; 0,85</span> · konsep jelas berbeda
          </div>
        </Appear>
      </Abs>
      <BookSnip src="p156" at={w("untuk", 13)} cite="Hair et al. (2022), Primer 3e · Bab 4" width={940} x={900} y={640} tilt={-0.5} />
    </>
  );
};

/* S20 · All outer criteria → but formative differs */
export const S20: React.FC = () => {
  const w = useW();
  const t = useT();
  const { start } = useScene();
  const sw = w("namun") + 0.2;
  const items = ["Indicator reliability", "Internal consistency", "Convergent validity (AVE)", "Discriminant validity (HTMT)"];
  return (
    <>
      <Phase from={start - 1} to={sw}>
        <Abs x={460} y={250} w={1000}>
          <Card width={1000} accent={P.green}>
            <div style={{ fontSize: 26, fontWeight: 700, color: P.green, letterSpacing: 3, textTransform: "uppercase" }}>Outer model · reflektif</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 20, marginTop: 22 }}>
              {items.map((it, i) => (
                <div key={it} style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 36, fontWeight: 700 }}>
                  <CheckBadge at={start + 0.3 + i * 0.35} size={48} />
                  {it}
                </div>
              ))}
            </div>
          </Card>
          <Appear at={w("melanjutkan")} y={12}>
            <div style={{ marginTop: 30, textAlign: "center", fontSize: 38, fontWeight: 800 }}>
              → baru lanjut ke <Em>tahap berikutnya</Em>
            </div>
          </Appear>
        </Abs>
      </Phase>
      <Phase from={sw}>
        <Abs x={0} y={150} w={1920}>
          <KT text="Kriteria tadi tidak berlaku untuk semua jenis konstruk." start={w("kriteria", sw - start)} size={60} hl={["semua", "jenis"]} per={0.06} />
        </Abs>
        <Panel x={200} y={300} w={700} h={430} title="Reflektif" at={w("jenis")}>
          <svg width={700} height={430}>
            {[170, 350, 530].map((x, i) => (
              <g key={i}>
                <Arrow x1={350} y1={200} x2={x} y2={320} color={P.cyan} width={4} />
                <Ind x={x} y={355} label={`x${i + 1}`} />
              </g>
            ))}
            <Latent x={350} y={150} label="K" r={62} />
          </svg>
          <div style={{ position: "absolute", right: 28, top: 26, fontSize: 24, color: P.gray, fontWeight: 600 }}>konstruk → indikator</div>
        </Panel>
        <Panel x={1020} y={300} w={700} h={430} title="Formatif" accent={P.amber} at={w("formatif")}>
          <svg width={700} height={430}>
            {[170, 350, 530].map((x, i) => (
              <g key={i}>
                <Arrow x1={x} y1={320} x2={350 + (x - 350) * 0.25} y2={215} color={P.amber} width={4} />
                <Ind x={x} y={355} label={`x${i + 1}`} />
              </g>
            ))}
            <Latent x={350} y={150} label="K" r={62} color={P.amber} />
          </svg>
          <div style={{ position: "absolute", right: 28, top: 26, fontSize: 24, color: P.gray, fontWeight: 600 }}>indikator → konstruk</div>
        </Panel>
        <Abs x={0} y={770} w={1920} style={{ textAlign: "center" }}>
          <Appear at={w("pendekatan")} y={12}>
            <Pill color={P.amber} size={28}>Formatif: kriteria evaluasi berbeda · Hair et al. (2022) Bab 5</Pill>
          </Appear>
        </Abs>
      </Phase>
    </>
  );
};

/* S21 · 04 Inner Model */
export const S21: React.FC = () => {
  const w = useW();
  const t = useT();
  const { start } = useScene();
  const dock = w("jika") - 0.4;
  const show = dock + 0.4;
  const p = springAt(t, show, 0.7, 12);
  const glow = lerp(t, w("hubungan"), w("hubungan") + 0.6, 0, 1);
  const indDim = lerp(t, w("inner", 4), w("inner", 4) + 0.6, 0, 1);
  const ind = (x: number, y: number, k: string, side: number) =>
    [-70, 0, 70].map((d, i) => (
      <g key={k + i} opacity={1 - indDim * 0.7}>
        <Arrow x1={x + side * 95} y1={y} x2={x + side * 185} y2={y + d} p={p} color="#3A3A3A" width={3} />
        <Ind x={x + side * 235} y={y + d} label={`${k}${i + 1}`} p={p} w={92} h={52} />
      </g>
    ));
  return (
    <>
      <SceneHead n="04" title="Inner Model" sub="Evaluasi model struktural" at={start + 0.1} dock={dock} />
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        {ind(620, 420, "a", -1)}
        {ind(620, 720, "b", -1)}
        {ind(1260, 570, "c", 1)}
        <Arrow x1={712} y1={440} x2={1160} y2={545} p={p} color={glow > 0 ? P.cyan : "#7B8496"} width={4 + 4 * glow} />
        <Arrow x1={712} y1={700} x2={1160} y2={595} p={p} color={glow > 0 ? P.cyan : "#7B8496"} width={4 + 4 * glow} />
        <Latent x={620} y={420} label="X1" r={74} p={p} />
        <Latent x={620} y={720} label="X2" r={74} p={p} />
        <Latent x={1260} y={570} label="Y" r={80} p={p} color={P.cyan} />
      </svg>
      <Abs x={150} y={250}>
        <Appear at={w("outer")} y={12}>
          <Pill size={27} color={P.gray}>Outer model → kualitas pengukuran</Pill>
        </Appear>
      </Abs>
      <Abs x={880} y={250}>
        <Appear at={w("inner", 4)} y={12}>
          <Pill size={27} solid>Inner model → hubungan antarvariabel</Pill>
        </Appear>
      </Abs>
    </>
  );
};

/* S22 · VIF */
export const S22: React.FC = () => {
  const w = useW();
  const t = useT();
  const { start } = useScene();
  const sw = w("kolinearitas") - 0.3;
  return (
    <>
      <StepHead k="1" title="Collinearity statistics (VIF)" sub="adakah kolinearitas antar prediktor?" at={start} subAt={w("melihat")} />
      <Phase from={start} to={sw}>
        <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
          <Arrow x1={790} y1={430} x2={1110} y2={510} color="#7B8496" />
          <Arrow x1={790} y1={650} x2={1110} y2={570} color="#7B8496" />
          <path d="M650 480 C560 540, 560 580, 650 620" stroke={P.amber} strokeWidth={4} strokeDasharray="10 8" fill="none" opacity={win(t, w("apakah"))} />
          <Latent x={720} y={420} label="X1" r={66} />
          <Latent x={720} y={660} label="X2" r={66} />
          <Latent x={1190} y={540} label="Y" r={70} color={P.cyan} />
        </svg>
      </Phase>
      <Phase from={sw}>
        <Abs x={210} y={290}>
          <ZoneScale
            min={1}
            max={7}
            show={sw}
            fmt={(v) => String(v)}
            marks={[1, 3, 5, 7]}
            marker={1.8}
            markerAt={w("nilai")}
            markerLabel="VIF 1,8"
            zones={[
              { a: 1, b: 3, c: P.green, label: "ideal < 3", at: w("3") },
              { a: 3, b: 5, c: P.amber, at: w("5") },
              { a: 5, b: 7, c: P.red, label: "≥ 5 bermasalah", at: w("5") },
            ]}
          />
        </Abs>
        <DemoTag style={{ top: 130, right: 120 }} />
        <BookSnip src="p217" at={w("sebaiknya")} cite="Hair et al. (2022), Primer 3e · Bab 6" width={1380} x={270} y={590} tilt={-0.5} />
      </Phase>
    </>
  );
};

/* S23 · R² */
export const S23: React.FC = () => {
  const w = useW();
  const t = useT();
  const { start } = useScene();
  const r2 = lerp(t, w("menunjukkan"), w("menunjukkan") + 1.6, 0, 0.48);
  return (
    <>
      <StepHead k="2" title="Coefficient of determination (R²)" sub="daya jelaskan model" at={start} />
      <DemoTag style={{ top: 130, right: 120 }} />
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        <Arrow x1={560} y1={400} x2={920} y2={490} color={P.cyan} width={5} />
        <Arrow x1={560} y1={680} x2={920} y2={590} color={P.cyan} width={5} />
        <Latent x={480} y={390} label="X1" r={70} />
        <Latent x={480} y={690} label="X2" r={70} />
        <Latent x={1060} y={540} label="Y" r={120} fill={r2} color={P.cyan} sub={r2 > 0.01 ? `R² = ${f2(r2)}` : undefined} />
      </svg>
      <Abs x={1300} y={420} w={520}>
        <Appear at={w("dijelaskan")} x={30} y={0}>
          <Card width={520} accent={P.cyan}>
            <div style={{ fontFamily: mono, fontSize: 64, fontWeight: 800, color: P.cyan }}>48%</div>
            <div style={{ fontSize: 30, fontWeight: 700, marginTop: 8, lineHeight: 1.3 }}>varians Y dijelaskan oleh X1 dan X2</div>
          </Card>
        </Appear>
      </Abs>
    </>
  );
};

/* S24 · R² depends on context */
export const S24: React.FC = () => {
  const w = useW();
  const t = useT();
  const { start } = useScene();
  const ctx = w("konteks");
  const cards: [string, string, string, number][] = [
    ["Return saham", "R² 0,10 bisa memuaskan", P.green, ctx],
    ["Kepuasan pelanggan (ACSI)", "biasanya R² > 0,65", P.green, ctx + 0.35],
    ["Sikap · persepsi · niat", "R² 0,90 → curiga overfit", P.red, w("terlalu")],
  ];
  const g = lerp(t, start + 0.2, w("proporsi") + 0.6, 0, 1);
  return (
    <>
      <Abs x={120} y={130} w={1680}>
        <Appear at={start}>
          <Eyebrow>R² dibaca sesuai konteks</Eyebrow>
        </Appear>
        <div style={{ display: "flex", alignItems: "center", gap: 24, marginTop: 26, opacity: win(t, start + 0.1) }}>
          <span style={{ fontFamily: mono, fontSize: 30, fontWeight: 800 }}>0</span>
          <div style={{ width: 1300, height: 26, borderRadius: 13, background: "#E8ECF3", overflow: "hidden" }}>
            <div style={{ width: `${g * 100}%`, height: "100%", background: `linear-gradient(90deg, ${P.blueDeep}, ${P.cyan})` }} />
          </div>
          <span style={{ fontFamily: mono, fontSize: 30, fontWeight: 800 }}>1</span>
        </div>
        <Appear at={w("proporsi")} y={10}>
          <div style={{ fontSize: 28, fontWeight: 600, color: P.gray, marginTop: 12 }}>makin besar → makin besar proporsi varians yang dijelaskan</div>
        </Appear>
      </Abs>
      <div style={{ position: "absolute", left: 120, top: 360, display: "flex", gap: 40 }}>
        {cards.map(([a, b, c, at]) => (
          <Appear key={a} at={at} y={30}>
            <div style={{ width: 533, padding: "26px 30px", borderRadius: 22, background: P.card, border: `3px solid ${c}55`, boxShadow: "0 20px 50px #0F172A22" }}>
              <div style={{ fontSize: 28, fontWeight: 700, color: P.gray }}>{a}</div>
              <div style={{ fontSize: 36, fontWeight: 800, marginTop: 8, color: c === P.red ? P.red : P.white }}>{b}</div>
            </div>
          </Appear>
        ))}
      </div>
      <BookSnip src="p221" at={ctx + 0.9} cite="Hair et al. (2022), Primer 3e · Bab 6" width={1380} x={270} y={600} tilt={0.5} />
    </>
  );
};

/* S25 · f² effect size */
export const S25: React.FC = () => {
  const w = useW();
  const t = useT();
  const { start } = useScene();
  const out = w("dikeluarkan");
  const drop = lerp(t, out, out + 0.9, 0, 1);
  const r2 = 0.48 - 0.09 * drop;
  const th: [string, string, number][] = [["0,02", "kecil", w("02")], ["0,15", "sedang", w("15")], ["0,35", "besar", w("35")]];
  const fin = w("besar", 17) + 0.4;
  return (
    <>
      <StepHead k="3" title="Effect size (f²)" sub="kontribusi satu prediktor terhadap R²" at={start} subAt={w("melihat")} />
      <DemoTag style={{ top: 130, right: 120 }} />
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        <Arrow x1={385} y1={400} x2={640} y2={480} color={P.cyan} width={5} />
        <g opacity={1 - drop * 0.8}>
          <Arrow x1={385} y1={680} x2={640} y2={600} color={P.amber} width={5} />
          <Latent x={310} y={690} label="X2" r={62} color={P.amber} />
        </g>
        <Latent x={310} y={390} label="X1" r={62} />
        <Latent x={760} y={540} label="Y" r={96} color={P.cyan} />
        <rect x={930} y={330} width={70} height={420} rx={14} fill="#F1F4F9" stroke="#DCE2EC" />
        <rect x={930} y={330 + 420 * (1 - r2)} width={70} height={420 * r2} rx={14} fill={P.cyan} />
        <text x={965} y={320 + 420 * (1 - r2)} textAnchor="middle" fontFamily={mono} fontWeight={800} fontSize={30} fill={P.white}>{f2(r2)}</text>
        <text x={965} y={795} textAnchor="middle" fontFamily={mono} fontWeight={800} fontSize={28} fill={P.gray}>R²</text>
      </svg>
      <Abs x={1120} y={290} w={700}>
        <Appear at={w("kontribusi")} x={30} y={0}>
          <Card width={700}>
            <div style={{ fontFamily: mono, fontSize: 27, fontWeight: 700, lineHeight: 1.5, whiteSpace: "nowrap", letterSpacing: -0.5 }}>
              f² = <span style={{ color: P.cyan }}>(R²incl − R²excl)</span> / (1 − R²incl)
            </div>
            {t > out + 0.9 && (
              <Appear at={out + 0.9} y={8}>
                <div style={{ fontFamily: mono, fontSize: 30, fontWeight: 700, color: P.gray, marginTop: 10 }}>
                  = (0,48 − 0,39) / 0,52 ≈ <span style={{ color: P.white }}>0,17</span>
                </div>
              </Appear>
            )}
          </Card>
        </Appear>
        <div style={{ display: "flex", gap: 18, marginTop: 34 }}>
          {th.map(([v, l, at], i) => {
            const on = i === 1 && t > fin;
            return (
              <Appear key={v} at={at} y={16}>
                <div style={{ width: 210, padding: "20px 0", textAlign: "center", borderRadius: 18, background: on ? P.cyan : P.card, color: on ? P.pure : P.white, border: `2px solid ${on ? P.cyan : "#D5DCE8"}` }}>
                  <div style={{ fontFamily: mono, fontSize: 38, fontWeight: 800 }}>{v}</div>
                  <div style={{ fontSize: 26, fontWeight: 700, marginTop: 4 }}>{l}</div>
                </div>
              </Appear>
            );
          })}
        </div>
      </Abs>
    </>
  );
};

/* S26 · PLSpredict */
export const S26: React.FC = () => {
  const w = useW();
  const t = useT();
  const { start } = useScene();
  const qAt = w("q");
  const okAt = w("atas");
  const cmp = w("bandingkan");
  const bm = w("benchmark");
  const rows: [string, string, string, string][] = [
    ["Y1.1", "0,312", "0,846", "0,861"],
    ["Y1.2", "0,284", "0,871", "0,889"],
    ["Y1.3", "0,251", "0,902", "0,915"],
    ["Y1.4", "0,198", "0,925", "0,941"],
  ];
  const qh = win(t, qAt, cmp + 0.2, 0.3);
  const rh = win(t, cmp);
  const cell = (s: string, hl: number, ok?: boolean, okP = 0) => (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 10, color: hl > 0.5 ? P.white : undefined }}>
      {s}
      {ok && okP > 0 && <span style={{ color: P.green, fontWeight: 900, opacity: okP }}>✓</span>}
    </span>
  );
  return (
    <>
      <StepHead k="4" title="Predictive power" sub="PLSpredict (out-of-sample)" at={start} subAt={w("menggunakan")} />
      <Panel x={120} y={260} w={1000} h={470} at={w("pls") - 0.2}>
        <DemoTag />
        <div style={{ position: "absolute", left: 0, top: 0, width: 1000, height: 470 }}>
          <div style={{ position: "absolute", left: 450, top: 40, width: 540, height: 410, borderRadius: 14, background: `rgba(34,211,238,${0.1 * rh})`, border: `2px solid rgba(34,211,238,${rh})` }} />
          <div style={{ position: "absolute", left: 220, top: 40, width: 230, height: 410, borderRadius: 14, background: `rgba(34,211,238,${0.1 * qh})`, border: `2px solid rgba(34,211,238,${qh})` }} />
        </div>
        <div style={{ position: "absolute", left: 20, top: 60 }}>
          <Table
            head={["Indikator", "Q²predict", "RMSE PLS", "RMSE LM"]}
            widths={[200, 230, 270, 270]}
            size={30}
            rows={rows.map((r) => [r[0], cell(r[1], qh, true, win(t, okAt)), cell(r[2], rh), cell(r[3], 0)])}
          />
        </div>
      </Panel>
      <Abs x={1180} y={280} w={640}>
        <Appear at={okAt} x={30} y={0}>
          <Card width={640} accent={P.green}>
            <div style={{ fontFamily: mono, fontSize: 40, fontWeight: 800 }}>Q²predict &gt; 0</div>
            <div style={{ fontSize: 26, fontWeight: 600, color: P.gray, marginTop: 6 }}>syarat awal daya prediksi</div>
          </Card>
        </Appear>
        <div style={{ height: 28 }} />
        <Appear at={cmp} x={30} y={0}>
          <Card width={640} accent={P.cyan}>
            <div style={{ fontFamily: mono, fontSize: 36, fontWeight: 800 }}>RMSE / MAE: PLS vs LM</div>
            <div style={{ fontSize: 26, fontWeight: 600, color: P.gray, marginTop: 6 }}>benchmark regresi linear</div>
            {t > bm && (
              <Appear at={bm} y={8}>
                <div style={{ marginTop: 14 }}>
                  <Pill color={P.green} size={26}>PLS lebih kecil → daya prediksi baik</Pill>
                </div>
              </Appear>
            )}
          </Card>
        </Appear>
      </Abs>
    </>
  );
};

/* S27 · SRMR: Hair advises against */
export const S27: React.FC = () => {
  const w = useW();
  const t = useT();
  const { start } = useScene();
  const sAt = w("srmr");
  const no = w("menyarankan");
  const strike = lerp(t, no, no + 0.5, 0, 1);
  const stamp = springAt(t, no + 0.3, 0.45, 14);
  return (
    <>
      <Abs x={120} y={130}>
        <Appear at={start}>
          <Eyebrow color={P.amber}>Bagaimana dengan model fit?</Eyebrow>
        </Appear>
      </Abs>
      <Abs x={120} y={200} w={620}>
        <Appear at={sAt} y={30}>
          <div style={{ position: "relative", padding: "30px 40px", borderRadius: 24, background: P.card, border: "2px solid #D5DCE8", opacity: 1 - strike * 0.35 }}>
            <div style={{ fontSize: 26, fontWeight: 700, color: P.gray }}>ukuran model fit</div>
            <div style={{ fontFamily: mono, fontSize: 72, fontWeight: 800, marginTop: 4 }}>SRMR &lt; 0,08</div>
            <div style={{ position: "absolute", left: 24, top: "54%", height: 8, width: `${strike * 92}%`, background: P.red, borderRadius: 4, transform: "rotate(-4deg)" }} />
          </div>
        </Appear>
      </Abs>
      {stamp > 0 && (
        <Abs x={780} y={230} style={{ transform: `scale(${2 - stamp}) rotate(-6deg)`, opacity: Math.min(1, stamp * 1.4) }}>
          <div style={{ padding: "18px 30px", borderRadius: 14, border: `5px solid ${P.red}`, color: P.red, fontSize: 40, fontWeight: 900, letterSpacing: 1, textTransform: "uppercase", background: "#FDECEC" }}>Tidak disarankan untuk PLS-SEM</div>
        </Abs>
      )}
      <Abs x={1440} y={350}>
        <Appear at={w("cb")} y={12}>
          <Pill color={P.amber} size={26}>batas 0,08 berasal dari CB-SEM</Pill>
        </Appear>
      </Abs>
      <BookSnip src="p216" at={w("justru")} cite="Hair et al. (2022), Primer 3e · Bab 6" width={1400} x={260} y={460} tilt={-0.4} />
      <Abs x={0} y={790} w={1920} style={{ textAlign: "center" }}>
        <Appear at={w("laporkan")} y={12}>
          <Pill size={28} color={P.cyan}>
            <Icon name="alert" size={28} color={P.cyan} /> Diminta dosen? Laporkan sebagai info tambahan, bukan dasar keputusan
          </Pill>
        </Appear>
      </Abs>
    </>
  );
};

/* S28 · Each measure has a function */
export const S28: React.FC = () => {
  const w = useW();
  const tiles: [string, string][] = [["VIF", "kolinearitas"], ["R²", "daya jelaskan"], ["f²", "kontribusi prediktor"], ["PLSpredict", "daya prediksi"]];
  const at0 = w("ukuran");
  return (
    <>
      <Abs x={120} y={140}>
        <Appear at={w("ingat")}>
          <Eyebrow>Rekap inner model</Eyebrow>
          <H size={60} style={{ marginTop: 14 }}>Setiap ukuran punya fungsi berbeda</H>
        </Appear>
      </Abs>
      <div style={{ position: "absolute", left: 120, top: 360, display: "flex", gap: 40 }}>
        {tiles.map(([a, b], i) => (
          <Appear key={a} at={at0 + 0.25 * i} y={30}>
            <Card width={390} style={{ textAlign: "center", padding: "40px 20px" }}>
              <div style={{ fontFamily: mono, fontSize: 60, fontWeight: 800, color: P.blueDeep }}>{a}</div>
              <div style={{ fontSize: 30, fontWeight: 700, marginTop: 12 }}>{b}</div>
            </Card>
          </Appear>
        ))}
      </div>
      <Abs x={0} y={660} w={1920}>
        <KT text="Jangan cuma dicatat. Pahami maknanya." start={w("jangan")} size={64} hl={["maknanya."]} per={0.1} />
      </Abs>
    </>
  );
};
