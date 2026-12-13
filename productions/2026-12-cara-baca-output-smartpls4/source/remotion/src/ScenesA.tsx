import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile } from "remotion";
import { P, Eyebrow, H, Em, Pill, Icon, Cursor, mono, NYL } from "./theme";
import { useT, useW, useScene, springAt, clamp, Appear, Broll, KT, AppWindow, Latent, Ind, Arrow, IconTile, DemoTag, Center, BookSnip, useIn } from "./lib";
import { Abs, Phase, SceneHead, Roadmap, CheckBadge, win, lerp, Panel } from "./kit";

/* S1 · Hook: not just pressing Calculate */
export const S01: React.FC = () => {
  const w = useW();
  const t = useT();
  const cut = w("membuka");
  const calc = w("calculate");
  const winP = springAt(t, cut, 0.72, 11);
  const cx = lerp(t, cut + 0.6, calc - 0.15, 760, 350);
  const cy = lerp(t, cut + 0.6, calc - 0.15, 470, 38);
  const press = t >= calc && t < calc + 0.15 ? 0.86 : 1;
  const run = interpolate(t, [calc + 0.05, calc + 0.6], [0, 0.62], clamp);
  const q = springAt(t, calc + 0.5, 0.5, 12);
  return (
    <>
      {t < cut + 0.5 && (
        <AbsoluteFill style={{ opacity: interpolate(t, [cut, cut + 0.5], [1, 0], clamp) }}>
          <Broll src="student" side="left" />
          <Abs x={120} y={330} w={1000}>
            <Appear at={0.2}>
              <Eyebrow>Analisis SEM-PLS</Eyebrow>
            </Appear>
            <div style={{ height: 26 }} />
            <KT text="Bukan sekadar membuka SmartPLS." start={w("bukan")} size={84} style={{ textAlign: "left" }} hl={["SmartPLS."]} />
          </Abs>
        </AbsoluteFill>
      )}
      {t >= cut && (
        <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", paddingBottom: 60 }}>
          <div style={{ transform: `scale(${0.85 + 0.15 * winP})`, opacity: Math.min(1, winP * 1.4), position: "relative" }}>
            <AppWindow title="SmartPLS 4 · Model.splsm" width={1300} height={700}>
              <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 230, background: "#0B1428", borderRight: "1.5px solid #22355A", padding: 22, fontSize: 21, color: P.gray, display: "flex", flexDirection: "column", gap: 14 }}>
                <div style={{ fontWeight: 800, color: P.light }}>Workspace</div>
                <div>▸ Skripsi_SEM</div>
                <div style={{ paddingLeft: 18 }}>data_kuesioner.csv</div>
                <div style={{ paddingLeft: 18, color: P.cyan }}>Model.splsm</div>
              </div>
              <div style={{ position: "absolute", left: 260, top: 18, padding: "12px 26px", borderRadius: 12, background: t >= calc ? P.blueDeep : P.blue, fontSize: 24, fontWeight: 800, transform: `scale(${press})`, display: "flex", gap: 10, alignItems: "center" }}>
                <Icon name="play" size={24} color={P.white} /> Calculate
              </div>
              <svg width={1070} height={640} style={{ position: "absolute", left: 230, top: 0 }}>
                <Arrow x1={400} y1={340} x2={640} y2={340} color="#6B83B0" />
                <Latent x={310} y={340} label="X" r={64} />
                <Latent x={740} y={340} label="Y" r={64} />
                {[250, 340, 430].map((y, i) => (
                  <g key={i}>
                    <Arrow x1={230} y1={340} x2={150} y2={y} color="#4A6390" width={3} />
                    <Ind x={100} y={y} label={`X${i + 1}`} />
                    <Arrow x1={820} y1={340} x2={900} y2={y} color="#4A6390" width={3} />
                    <Ind x={950} y={y} label={`Y${i + 1}`} />
                  </g>
                ))}
              </svg>
              {run > 0 && (
                <div style={{ position: "absolute", left: 230, right: 0, bottom: 0, height: 10, background: "#16243F" }}>
                  <div style={{ width: `${run * 100}%`, height: "100%", background: P.cyan }} />
                </div>
              )}
              {q > 0 && <div style={{ position: "absolute", inset: 0, background: `rgba(6,13,26,${0.55 * Math.min(1, q)})` }} />}
              <div style={{ position: "absolute", left: cx, top: cy, opacity: win(t, cut + 0.4, calc + 0.6, 0.2) }}>
                <Cursor />
              </div>
            </AppWindow>
            {q > 0 && (
              <div style={{ position: "absolute", left: 650 - 90, top: 350 - 110, transform: `scale(${q})` }}>
                <div style={{ width: 180, height: 180, borderRadius: 90, background: P.amber, color: P.ink, fontSize: 130, fontWeight: 900, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: `0 0 70px ${P.amber}88` }}>?</div>
              </div>
            )}
          </div>
        </AbsoluteFill>
      )}
    </>
  );
};

/* S2 · Stages, order, purpose */
export const S02: React.FC = () => {
  const w = useW();
  const rows: [string, React.ReactNode, number, "layers" | "flow" | "target"][] = [
    ["01", <>Ada <Em>tahapan</Em> yang harus dipahami</>, w("tahapan"), "layers"],
    ["02", <>Pengujian dilakukan <Em>berurutan</Em></>, w("pengujian"), "flow"],
    ["03", <>Tiap hasil punya <Em>tujuan</Em> berbeda</>, w("setiap"), "target"],
  ];
  return (
    <Center gap={40} style={{ alignItems: "flex-start", paddingLeft: 300 }}>
      {rows.map(([n, txt, at, ic]) => (
        <Appear key={n} at={at} x={-40} y={0}>
          <div style={{ display: "flex", alignItems: "center", gap: 34 }}>
            <IconTile name={ic} size={104} color={P.blueDeep} />
            <span style={{ fontFamily: mono, fontSize: 34, fontWeight: 800, color: "#7A8AA8" }}>{n}</span>
            <H size={70}>{txt}</H>
          </div>
        </Appear>
      ))}
    </Center>
  );
};

/* S3 · The common mistake */
export const S03: React.FC = () => {
  const w = useW();
  return (
    <Center gap={44}>
      <Appear at={w("kesalahan")} scale>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <Icon name="alert" size={64} color={P.amber} stroke={2.6} />
          <Eyebrow color={P.amber}>Kesalahan yang sering terjadi</Eyebrow>
        </div>
      </Appear>
      <KT text="Menguji tanpa benar-benar paham apa yang sedang diuji." start={w("melakukan")} size={92} per={0.11} hl={["diuji."]} style={{ maxWidth: 1500 }} />
    </Center>
  );
};

/* S4 · Title card + Primer reference */
export const S04: React.FC = () => {
  const w = useW();
  const t = useT();
  const cov = springAt(t, w("buku"), 0.7, 10);
  return (
    <>
      <Abs x={120} y={200} w={1150}>
        <Appear at={w("video")}>
          <Eyebrow>NotYourLecture · panduan lengkap</Eyebrow>
        </Appear>
        <div style={{ height: 30 }} />
        <Appear at={w("membahas")} y={40}>
          <div style={{ fontSize: 132, fontWeight: 900, letterSpacing: -4, lineHeight: 0.98 }}>
            SEM-PLS <span style={{ color: P.cyan }}>GUIDE</span>
          </div>
        </Appear>
        <Appear at={w("alur")} y={20}>
          <div style={{ fontSize: 56, fontWeight: 800, marginTop: 22, color: P.light, letterSpacing: -1 }}>From Zero to Proper Analysis!</div>
        </Appear>
        <Appear at={w("awal")} y={16}>
          <div style={{ display: "flex", alignItems: "center", gap: 18, marginTop: 34, fontSize: 32, fontWeight: 700, color: P.gray }}>
            <span style={{ fontFamily: mono, color: P.cyan }}>Data</span>
            <div style={{ width: 160, height: 4, background: `linear-gradient(90deg, ${P.cyan}, ${P.blue})`, borderRadius: 2 }} />
            <span style={{ fontFamily: mono, color: P.cyan }}>Uji hipotesis</span>
          </div>
        </Appear>
        <div style={{ display: "flex", flexDirection: "column", gap: 18, marginTop: 56 }}>
          <Appear at={w("bukan")} x={-30} y={0}>
            <Pill color={P.red} size={30} style={{ opacity: 0.85 }}>
              <Icon name="x" size={30} color={P.red} /> cuma tahu cara menjalankan
            </Pill>
          </Appear>
          <Appear at={w("memahami")} x={-30} y={0}>
            <Pill color={P.green} size={30}>
              <Icon name="check" size={30} color={P.green} /> paham apa yang harus dilakukan
            </Pill>
          </Appear>
          <Appear at={w("membaca")} x={-30} y={0}>
            <Pill color={P.green} size={30}>
              <Icon name="check" size={30} color={P.green} /> bisa membaca hasilnya
            </Pill>
          </Appear>
        </div>
      </Abs>
      {cov > 0 && (
        <Abs x={1340} y={170} w={420} style={{ transform: `translateX(${(1 - cov) * 500}px) rotate(${3 - 2 * cov}deg)`, opacity: Math.min(1, cov * 1.5) }}>
          <Img src={staticFile("private/primer/cover.jpg")} style={{ width: 420, borderRadius: 10, boxShadow: "0 40px 90px #000000C0", display: "block" }} />
          <div style={{ marginTop: 22, fontSize: 26, fontWeight: 800, color: P.white }}>Hair et al. (2022)</div>
          <div style={{ fontSize: 21, fontWeight: 600, color: P.gray, marginTop: 4 }}>A Primer on PLS-SEM, 3rd ed.</div>
        </Abs>
      )}
    </>
  );
};

/* Shared roadmap header */
const RoadHead: React.FC<{ at: number; title?: React.ReactNode }> = ({ at, title }) => (
  <Abs x={140} y={150} w={1640}>
    <Appear at={at}>
      <Eyebrow>Alur besar</Eyebrow>
      <H size={60} style={{ marginTop: 16 }}>{title ?? <>Alur analisis SEM-PLS secara <Em>keseluruhan</Em></>}</H>
    </Appear>
  </Abs>
);

/* S5 · Roadmap builds */
export const S05: React.FC = () => {
  const w = useW();
  return (
    <>
      <RoadHead at={w("sebelum")} />
      <Roadmap show={w("perlu")} lit={[w("persiapan"), w("menjalankan"), w("outer"), w("inner"), w("bootstrapping")]} />
    </>
  );
};
const ALL_LIT = [-10, -10, -10, -10, -10];

/* S6 · Optional branch */
export const S06: React.FC = () => {
  const w = useW();
  return (
    <>
      <RoadHead at={-10} />
      <Roadmap show={-10} lit={ALL_LIT} branch={w("mediasi")} branchSub="opsional · sesuai model" branchSubAt={w("tahap")} />
    </>
  );
};

/* S7 · You cannot jump straight to hypotheses */
export const S07: React.FC = () => {
  const w = useW();
  return (
    <>
      <RoadHead at={-10} title={<>Tidak bisa <Em color={P.amber}>melompat</Em> langsung ke hipotesis</>} />
      <Roadmap show={-10} lit={ALL_LIT} branch={-10} branchSub="opsional · sesuai model" branchSubAt={-10} branchDim={1} jump={w("melompat")} lock={w("tanpa")} subs={false} />
      <Abs x={140} y={690} w={1250}>
        <Appear at={w("memastikan")} y={16}>
          <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 36, fontWeight: 700 }}>
            <Icon name="lock" size={42} color={P.amber} />
            <span>
              Model pengukuran harus <span style={{ color: P.amber }}>memenuhi kriteria</span> dulu
            </span>
          </div>
        </Appear>
      </Abs>
    </>
  );
};

/* S8 · 01 Data & Model */
const likert = (i: number, j: number) => ((i * 7 + j * 13 + ((i * j) % 3)) % 5) + 1;
export const S08: React.FC = () => {
  const w = useW();
  const t = useT();
  const { start } = useScene();
  const dock = w("pastikan") - 0.6;
  const errOn = w("kesalahan");
  const fixAt = w("input") + 0.4;
  const head = ["Resp", "X1.1", "X1.2", "X1.3", "Y1.1", "Y1.2", "Y1.3"];
  return (
    <>
      <SceneHead n="01" title="Data & Model" sub="Persiapan sebelum analisis" at={start + 0.1} dock={dock} />
      <Panel x={120} y={250} w={880} h={560} at={dock + 0.3}>
        <DemoTag />
        <div style={{ padding: "60px 30px 0", fontFamily: mono, fontSize: 25 }}>
          <div style={{ display: "flex", color: P.gray, fontWeight: 700, borderBottom: "2px solid #2A3E63" }}>
            {head.map((h) => <div key={h} style={{ width: 117, padding: "10px 12px" }}>{h}</div>)}
          </div>
          {Array.from({ length: 9 }).map((_, i) => (
            <div key={i} style={{ display: "flex", borderBottom: "1px solid #1E2F4F", color: P.light }}>
              {head.map((_, j) => {
                const isErr = i === 3 && j === 4;
                const v = j === 0 ? `R${String(i + 1).padStart(2, "0")}` : isErr && t < fixAt ? "55" : String(likert(i, j));
                const hot = isErr && t >= errOn;
                return (
                  <div key={j} style={{ width: 117, padding: "9px 12px", color: j === 0 ? P.gray : hot ? (t < fixAt ? P.red : P.green) : undefined, background: hot ? (t < fixAt ? "#F8717126" : "#34D39922") : undefined, fontWeight: hot ? 800 : 500 }}>{v}</div>
                );
              })}
            </div>
          ))}
        </div>
      </Panel>
      <Abs x={1080} y={300} w={740}>
        <div style={{ display: "flex", flexDirection: "column", gap: 34 }}>
          {([
            ["Data sudah bersih", w("bersih")],
            ["Tidak ada kesalahan input", w("input")],
            ["Indikator sesuai instrumen penelitian", w("instrumen")],
          ] as [string, number][]).map(([txt, at]) => (
            <Appear key={txt} at={at - 0.3} x={30} y={0}>
              <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
                <CheckBadge at={at + 0.2} size={58} />
                <span style={{ fontSize: 40, fontWeight: 700 }}>{txt}</span>
              </div>
            </Appear>
          ))}
        </div>
      </Abs>
    </>
  );
};

/* S9 · Model form decides the tests */
export const S09: React.FC = () => {
  const w = useW();
  const t = useT();
  const pA = springAt(t, w("langsung"), 0.7, 12);
  const pB = springAt(t, w("mediasi"), 0.7, 12);
  const pC = springAt(t, w("moderasi"), 0.7, 12);
  const dr = (a: number) => lerp(t, a + 0.2, a + 0.8, 0, 1);
  return (
    <>
      <Abs x={120} y={140} w={1680}>
        <Appear at={w("tentukan")}>
          <Eyebrow>Tentukan model penelitian</Eyebrow>
          <H size={58} style={{ marginTop: 14 }}>Hubungannya seperti apa?</H>
        </Appear>
      </Abs>
      <Panel x={120} y={330} w={500} h={380} title="Langsung" at={w("langsung")}>
        <svg width={500} height={380}>
          <Arrow x1={170} y1={210} x2={320} y2={210} p={dr(w("langsung"))} color={P.cyan} width={5} />
          <Latent x={110} y={210} label="X" r={48} p={pA} />
          <Latent x={390} y={210} label="Y" r={48} p={pA} />
        </svg>
      </Panel>
      <Panel x={710} y={330} w={500} h={380} title="Mediasi" at={w("mediasi")}>
        <svg width={500} height={380}>
          <Arrow x1={140} y1={260} x2={200} y2={170} p={dr(w("mediasi"))} color={P.cyan} width={5} />
          <Arrow x1={300} y1={170} x2={360} y2={260} p={dr(w("mediasi") + 0.2)} color={P.cyan} width={5} />
          <Arrow x1={160} y1={300} x2={340} y2={300} p={dr(w("mediasi") + 0.4)} color="#6B83B0" width={4} />
          <Latent x={100} y={300} label="X" r={44} p={pB} />
          <Latent x={250} y={140} label="M" r={44} p={pB} color={P.cyan} />
          <Latent x={400} y={300} label="Y" r={44} p={pB} />
        </svg>
      </Panel>
      <Panel x={1300} y={330} w={500} h={380} title="Moderasi" at={w("moderasi")}>
        <svg width={500} height={380}>
          <Arrow x1={170} y1={280} x2={330} y2={280} p={dr(w("moderasi"))} color={P.cyan} width={5} />
          <Arrow x1={250} y1={168} x2={250} y2={270} p={dr(w("moderasi") + 0.3)} color={P.amber} width={5} />
          <Latent x={110} y={280} label="X" r={46} p={pC} />
          <Latent x={390} y={280} label="Y" r={46} p={pC} />
          <Latent x={250} y={120} label="Z" r={44} p={pC} color={P.amber} />
        </svg>
      </Panel>
      <Abs x={120} y={760} w={1680} style={{ textAlign: "center" }}>
        <Appear at={w("menentukan")} y={14}>
          <div style={{ fontSize: 40, fontWeight: 700 }}>
            Bentuk model → menentukan <Em>jenis pengujian</Em>
          </div>
        </Appear>
      </Abs>
    </>
  );
};

/* S10 · 02 PLS Algorithm */
export const S10: React.FC = () => {
  const w = useW();
  const t = useT();
  const { start } = useScene();
  const dock = w("menjalankan") - 0.5;
  const est = w("menghasilkan");
  const L = (i: number) => lerp(t, est + 0.1 * i, est + 0.1 * i + 0.5, 0, 1);
  const lx = [["0,82", "0,79", "0,86"], ["0,77", "0,84", "0,81"], ["0,88", "0,83", "0,80"]];
  return (
    <>
      <SceneHead n="02" title="PLS Algorithm" sub="Estimasi awal model" at={start + 0.1} dock={dock} />
      <Abs x={320} y={240} style={{ opacity: win(t, dock + 0.3) }}>
        <AppWindow title="SmartPLS 4 · PLS-SEM algorithm" width={1280} height={560}>
          <svg width={1280} height={508}>
            {[0, 1].map((k) => {
              const cy = k === 0 ? 140 : 380;
              return [cy - 75, cy, cy + 75].map((y, i) => (
                <g key={`${k}${i}`}>
                  <Arrow x1={385} y1={cy} x2={162} y2={y} width={3} color="#4A6390" label={L(i + 3 * k) > 0.95 ? lx[k][i] : undefined} labelColor={P.light} p={1} labelAt={0.6} />
                  <Ind x={110} y={y} label={`X${k + 1}.${i + 1}`} w={104} />
                </g>
              ));
            })}
            {[185, 260, 335].map((y, i) => (
              <g key={`y${i}`}>
                <Arrow x1={895} y1={260} x2={1068} y2={y} width={3} color="#4A6390" label={L(6 + i) > 0.95 ? lx[2][i] : undefined} labelColor={P.light} labelAt={0.6} />
                <Ind x={1120} y={y} label={`Y1.${i + 1}`} w={104} />
              </g>
            ))}
            <Arrow x1={535} y1={160} x2={745} y2={240} width={5} color={t > est + 0.6 ? P.cyan : "#6B83B0"} label={t > est + 0.9 ? "0,41" : undefined} />
            <Arrow x1={535} y1={360} x2={745} y2={285} width={5} color={t > est + 0.6 ? P.cyan : "#6B83B0"} label={t > est + 1.0 ? "0,27" : undefined} />
            <Latent x={460} y={140} label="X1" r={60} />
            <Latent x={460} y={380} label="X2" r={60} />
            <Latent x={820} y={260} label="Y" r={60} sub={t > est + 1.2 ? "R² 0,32" : undefined} />
          </svg>
        </AppWindow>
      </Abs>
      <Abs x={320} y={826} w={1280} style={{ display: "flex", justifyContent: "center", gap: 24 }}>
        <Appear at={w("kualitas")} y={12}>
          <Pill size={28}>
            <Icon name="target" size={28} color={P.cyan} /> kualitas pengukuran
          </Pill>
        </Appear>
        <Appear at={w("hubungan")} y={12}>
          <Pill size={28}>
            <Icon name="flow" size={28} color={P.cyan} /> hubungan antar variabel
          </Pill>
        </Appear>
      </Abs>
    </>
  );
};

/* S11 · Settings: path weighting, iterations default */
export const S11: React.FC = () => {
  const w = useW();
  const t = useT();
  const { start } = useScene();
  const hlA = win(t, w("path"), Infinity, 0.3);
  const hlB = win(t, w("iterasi"), Infinity, 0.3);
  const row = (label: string, value: React.ReactNode, hl: number) => (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "22px 30px", borderRadius: 14, background: `rgba(34,211,238,${0.12 * hl})`, border: `2px solid rgba(34,211,238,${hl})`, fontSize: 30 }}>
      <span style={{ color: P.light, fontWeight: 600 }}>{label}</span>
      {value}
    </div>
  );
  const box = (v: string) => <span style={{ fontFamily: mono, fontWeight: 700, color: P.white, background: "#0A1324", border: "1.5px solid #2A3E63", borderRadius: 10, padding: "8px 18px" }}>{v}</span>;
  return (
    <>
      <Abs x={120} y={130}>
        <Appear at={start}>
          <Eyebrow>Pengaturan PLS Algorithm</Eyebrow>
        </Appear>
      </Abs>
      <Abs x={120} y={210}>
        <Appear at={start + 0.1} y={30}>
          <AppWindow title="PLS-SEM algorithm · Setup" width={960} height={470}>
            <div style={{ padding: "60px 36px", display: "flex", flexDirection: "column", gap: 18 }}>
              {row("Weighting scheme", <span style={{ display: "flex", gap: 14, fontSize: 26, color: P.gray }}><span>○ Centroid</span><span>○ Factor</span><span style={{ color: P.white, fontWeight: 800 }}>● Path</span></span>, hlA)}
              {row("Maximum iterations", box("3000"), hlB)}
              {row("Stop criterion", box("10⁻⁷"), 0)}
            </div>
          </AppWindow>
        </Appear>
      </Abs>
      <Abs x={1150} y={250} w={650}>
        <Appear at={w("path") + 0.2} x={30} y={0}>
          <div style={{ fontSize: 34, fontWeight: 800 }}>
            Weighting scheme: <span style={{ color: P.cyan }}>Path</span>
          </div>
        </Appear>
        <div style={{ height: 34 }} />
        <Appear at={w("biarkan")} x={30} y={0}>
          <div style={{ fontSize: 34, fontWeight: 800 }}>Iterasi maksimum: biarkan</div>
          <div style={{ marginTop: 14 }}>
            <Pill size={26}>bawaan SmartPLS 4 · 3000</Pill>
          </div>
        </Appear>
      </Abs>
      <BookSnip src="p127" at={w("iterasi")} cite="Hair et al. (2022), Primer 3e · Bab 3: minimal 300 iterasi" width={1000} x={120} y={712} tilt={-0.6} />
    </>
  );
};
