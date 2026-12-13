import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile } from "remotion";
import { P, Eyebrow, H, Em, Pill, Icon, Brand, Card, mono, NYL, NYLAvatar, IconName } from "./theme";
import { Tablet, Sparkles, FeatureRow, LinkButton, FileChip } from "./promo";
import { useT, useW, useScene, springAt, clamp, Appear, KT, Latent, Arrow, IconTile, DemoTag, BookSnip, Table, useCount, Broll, PageShot, Center } from "./lib";
import { Abs, Phase, SceneHead, StepHead, CheckBadge, win, lerp, Panel, Roadmap, curvePath } from "./kit";

const ALL = [-10, -10, -10, -10, -10];

/* S29 · Thresholds, exceptions, sources */
const FLOAT: [string, number, number][] = [
  ["0,708", 1260, 200], ["AVE ≥ 0,50", 1500, 320], ["HTMT < 0,85", 1240, 450], ["VIF < 3", 1600, 540],
  ["0,70 – 0,90", 1250, 660], ["f² 0,02 · 0,15 · 0,35", 1330, 780], ["Q²predict > 0", 1180, 580], ["t > 1,96", 1620, 160],
];
export const S29: React.FC = () => {
  const w = useW();
  const t = useT();
  const { start } = useScene();
  return (
    <>
      <Broll src="desk" side="left" originX={70} />
      {FLOAT.map(([s, x, y], i) => (
        <div key={s} style={{ position: "absolute", left: x, top: y + Math.sin(t * 0.6 + i) * 14, fontFamily: mono, fontSize: 32, fontWeight: 600, color: P.ink, opacity: 0.95 * win(t, start + 0.3 + i * 0.25), padding: "8px 18px", borderRadius: 12, background: i % 3 === 0 ? P.yellow : "#FFFFFFEE", boxShadow: "0 10px 24px #0F172A22" }}>{s}</div>
      ))}
      <Abs x={120} y={230} w={900}>
        <Appear at={start + 0.1}>
          <Eyebrow>Mungkin kalian mulai sadar</Eyebrow>
        </Appear>
        <div style={{ display: "flex", flexDirection: "column", gap: 14, marginTop: 30 }}>
          {([["punya patokan", w("patokan")], ["punya pengecualian", w("pengecualian")], ["punya sumber yang harus dikutip", w("sumber")]] as [string, number][]).map(([s, at]) => (
            <Appear key={s} at={at} x={-30} y={0}>
              <div style={{ fontSize: 56, fontWeight: 800, letterSpacing: -1 }}>
                <span style={{ color: P.blue }}>Setiap tahap</span> {s}
              </div>
            </Appear>
          ))}
        </div>
        <Appear at={w("bap4")} y={14}>
          <div style={{ marginTop: 40, fontSize: 40, fontWeight: 700 }}>
            Itu yang bikin <Em>BAB 4 lama</Em>
          </div>
        </Appear>
        <Appear at={w("bukan")} y={10}>
          <div style={{ marginTop: 10, fontSize: 32, fontWeight: 600, color: P.gray }}>bukan karena SmartPLS-nya yang susah</div>
        </Appear>
      </Abs>
    </>
  );
};

/* S30 · SEM-PLS Playbook showcase: tablet hero, then the bundle file by file */
const OutlineCard: React.FC = () => (
  <div style={{ width: "100%", height: "100%", padding: "34px 34px", fontFamily: "Inter, sans-serif", background: P.pure }}>
    <div style={{ display: "inline-block", padding: "6px 14px", borderRadius: 8, background: P.blue, color: P.pure, fontSize: 18, fontWeight: 800 }}>OUTLINE</div>
    <div style={{ fontSize: 34, fontWeight: 800, marginTop: 14, color: P.ink }}>BAB 4 · Hasil & Pembahasan</div>
    {["4.1", "4.2", "4.3", "4.4", "4.5"].map((n, i) => (
      <div key={n} style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 22 }}>
        <span style={{ fontFamily: mono, fontWeight: 600, fontSize: 22, color: P.blue }}>{n}</span>
        <div style={{ height: 14, borderRadius: 7, background: "#E5E9F0", width: 260 - i * 22 }} />
      </div>
    ))}
  </div>
);
const PromptCard: React.FC = () => (
  <div style={{ width: "100%", height: "100%", padding: 30, fontFamily: "Inter, sans-serif", background: "#F7F7F8", display: "flex", flexDirection: "column", gap: 18 }}>
    <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 24, fontWeight: 800, color: P.ink }}>
      <Brand name="openai" size={34} color={P.ink} /> Prompt AI
    </div>
    <div style={{ alignSelf: "flex-end", maxWidth: "82%", padding: "16px 20px", borderRadius: 18, background: P.pure, border: "1.5px solid #E1E6EE" }}>
      {[230, 270, 190].map((wd, i) => <div key={i} style={{ height: 12, width: wd, borderRadius: 6, background: "#D9DFE9", marginTop: i ? 10 : 0 }} />)}
    </div>
    <div style={{ maxWidth: "86%", padding: "16px 20px", borderRadius: 18, background: P.pure, border: "1.5px solid #E1E6EE" }}>
      {[280, 250, 290, 200].map((wd, i) => <div key={i} style={{ height: 12, width: wd, borderRadius: 6, background: "#E8ECF2", marginTop: i ? 10 : 0 }} />)}
    </div>
    <div style={{ marginTop: "auto", fontSize: 21, fontWeight: 700, color: P.gray }}>bantu menyusun narasi BAB 4</div>
  </div>
);
export const S30: React.FC = () => {
  const w = useW();
  const t = useT();
  const { start } = useScene();
  const pb = w("playbook");
  const dock = lerp(t, w("isinya"), w("isinya") + 0.7, 0, 1);
  const tabIn = springAt(t, w("menyusun") - 0.1, 0.7, 9);
  const files: [string, string, number, string, boolean?][] = [
    ["Template Interpretasi", "urutan Hair et al. (2022) · decision tree · template kalimat", w("template"), "description"],
    ["SEM-PLS Workflow", "alur kerja dari data sampai hipotesis", w("workflow"), "account_tree"],
    ["Contoh BAB 4", "di dalam SmartPLS Practical Playbook", w("contoh"), "auto_stories"],
    ["Outline BAB 4", "kerangka penulisan hasil", w("outline"), "checklist"],
    ["Prompt AI", "bantu menyusun narasi", w("prompt"), "openai", true],
  ];
  const active = files.reduce((a, f, i) => (t >= f[2] ? i : a), -1);
  const pages: [React.ReactNode, number][] = [
    [<Img src={staticFile("private/docs/ti_cover.png")} style={{ width: "100%", display: "block" }} />, w("template")],
    [<Img src={staticFile("private/docs/ti03.png")} style={{ width: "100%", display: "block" }} />, w("mengikuti")],
    [<Img src={staticFile("private/docs/ti11.png")} style={{ width: "100%", display: "block" }} />, w("outer")],
    [<Img src={staticFile("private/docs/ti32.png")} style={{ width: "100%", display: "block" }} />, w("moderasi")],
    [<Img src={staticFile("private/docs/pb09.png")} style={{ width: "100%", display: "block" }} />, w("kalimatnya") - 0.3],
    [<Img src={staticFile("private/docs/wf01.png")} style={{ width: "100%", display: "block" }} />, w("workflow")],
    [<Img src={staticFile("private/docs/pb28.png")} style={{ width: "100%", display: "block" }} />, w("contoh")],
    [<OutlineCard />, w("outline")],
    [<PromptCard />, w("prompt")],
  ];
  const treeAt = w("decision");
  const TX = 1290 - 120 * (1 - dock), TY = 190;
  return (
    <>
      {/* soft spotlight behind the tablet */}
      <div style={{ position: "absolute", left: TX - 260, top: -40, width: 1000, height: 1000, borderRadius: 500, background: "radial-gradient(circle, #FFD21F55, transparent 62%)" }} />
      <div style={{ position: "absolute", left: TX - 40, top: TY + 700, width: 560, height: 60, borderRadius: "50%", background: "radial-gradient(ellipse, #0F172A33, transparent 70%)", opacity: tabIn }} />
      {/* hero title, docks to the top-left */}
      <div style={{ position: "absolute", left: 120, top: 210 - 120 * dock, transform: `scale(${1 - 0.55 * dock})`, transformOrigin: "0 0" }}>
        <Appear at={start + 0.15} y={16}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 12, padding: "12px 24px", borderRadius: 999, background: "#11182712", fontSize: 30, fontWeight: 700 }}>
            <Icon name="menu_book" size={38} color={P.ink} /> E-Book Guidebook · ResearchQ
          </div>
        </Appear>
        <div style={{ marginTop: 26, fontSize: 124, fontWeight: 800, letterSpacing: -4, lineHeight: 1.0 }}>
          <Appear at={w("sem") - 0.1} x={-40} y={0}><div>SEM-PLS</div></Appear>
          <Appear at={w("pls") - 0.05} x={-40} y={0}><div>Practical</div></Appear>
          <Appear at={pb - 0.1} x={-40} y={0}>
            <div style={{ display: "inline-block", marginTop: 8, padding: "0 26px 10px", borderRadius: 26, background: P.yellow, transform: `scaleX(${0.6 + 0.4 * springAt(t, pb, 0.6, 12)})`, transformOrigin: "0 50%" }}>Playbook</div>
          </Appear>
        </div>
      </div>
      <Appear at={w("bukan")} y={12} style={{ position: "absolute", left: 120 + 560, top: 112 }}>
        <Pill solid color={P.ink} size={26}>bukan satu file</Pill>
      </Appear>
      {/* bundle list */}
      <div style={{ position: "absolute", left: 120, top: 330, display: "flex", flexDirection: "column", gap: 14, opacity: dock }}>
        {files.map(([name, desc, at, ic, br], i) => <FileChip key={name} name={name} desc={desc} icon={ic} brand={br} at={at} active={i === active} />)}
      </div>
      {/* pages pop out of the tablet, one after another */}
      {pages.map(([node, a], i) => {
        const nx = pages[i + 1]?.[1] ?? Infinity;
        if (t < a - 0.05 || t > nx + 0.6) return null;
        const p = springAt(t, a, 0.68, 11);
        const o = Number.isFinite(nx) ? interpolate(t, [nx, nx + 0.5], [0, 1], { ...clamp, easing: Easing.in(Easing.cubic) }) : 0;
        const x = 905 + (1 - p) * 420 - o * 60, y = 165 + (1 - p) * 140 + o * 30;
        return (
          <div key={i} style={{ position: "absolute", left: x, top: y, width: 420, height: 590, borderRadius: 14, overflow: "hidden", background: P.pure, boxShadow: "0 30px 70px #0F172A38, 0 0 0 1.5px #D5DCE8", transform: `rotate(${(1 - p) * 14 - 2.5 - o * 6}deg) scale(${0.55 + 0.45 * p})`, opacity: Math.min(1, p * 2) * (1 - o), zIndex: 5 + i }}>
            {node}
          </div>
        );
      })}
      {t >= treeAt - 0.1 && t < w("kalimatnya") + 0.2 && (
        <div style={{ position: "absolute", inset: 0, opacity: win(t, treeAt, w("kalimatnya") + 0.2, 0.3), zIndex: 30 }}>
          <PageShot src="ti11_tree" at={treeAt} width={760} x={880} y={600} tilt={-1.5} />
        </div>
      )}
      <Tablet x={TX + (1 - tabIn) * 700} y={TY} w={470} rotY={-14 - 50 * (1 - tabIn)} scale={0.8 + 0.2 * tabIn} opacity={Math.min(1, tabIn * 1.5)} sweep={(t - (pb + 0.2)) / 0.9} />
      <Sparkles x={TX + 235} y={TY + 300} at={pb + 0.05} n={16} spread={380} />
    </>
  );
};

/* S31 · Link with click, then tease of the next part */
export const S31: React.FC = () => {
  const w = useW();
  const t = useT();
  const { start } = useScene();
  const away = lerp(t, w("tapi") + 0.1, w("tapi") + 0.7, 0, 1);
  const tabP = springAt(t, start - 0.2, 0.7, 10);
  return (
    <>
      <div style={{ position: "absolute", inset: 0, transform: `translateY(${-away * 160}px)`, opacity: 1 - away }}>
        <Tablet x={170} y={170} w={430} rotY={16 - 30 * (1 - tabP)} rotX={3} scale={0.85 + 0.15 * tabP} sweep={(t - start - 0.2) / 0.8} />
        <Abs x={760} y={190} w={1100}>
          <Appear at={start - 0.1} y={16}>
            <div style={{ fontSize: 28, fontWeight: 800, letterSpacing: 4, textTransform: "uppercase" }}>ResearchQ</div>
            <div style={{ fontSize: 84, fontWeight: 800, letterSpacing: -2, lineHeight: 1.05, marginTop: 8 }}>SEM-PLS Playbook</div>
          </Appear>
        </Abs>
        <FeatureRow at={start + 0.1} x={760} y={370} gap={34} size={0.82} stagger={0.08} />
        <LinkButton x={760} y={640} at={w("linknya") + 0.05} click={w("deskripsi")} />
        <Appear at={w("deskripsi")} y={10} style={{ position: "absolute", left: 790, top: 770 }}>
          <div style={{ fontSize: 30, fontWeight: 800, display: "flex", alignItems: "center", gap: 8 }}>
            link di deskripsi <span style={{ display: "inline-block", transform: `translateY(${Math.sin(t * 8) * 5}px)` }}>↓</span>
          </div>
        </Appear>
        <Sparkles x={1080} y={690} at={w("deskripsi") + 0.05} n={12} color={P.pure} spread={260} />
      </div>
      {away > 0 && (
        <>
          <Center gap={24} style={{ paddingBottom: 300, opacity: away }}>
            <Appear at={w("bagian")}>
              <Eyebrow>Berikutnya</Eyebrow>
            </Appear>
            <Appear at={w("berikutnya")} y={30}>
              <H size={104}>Pengujian hipotesis</H>
            </Appear>
            <Appear at={w("revisi")} y={14}>
              <Pill solid color={P.ink} size={32}>bagian yang paling sering bikin revisi</Pill>
            </Appear>
          </Center>
          <div style={{ position: "absolute", left: 120, top: 830, opacity: away }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 12, padding: "12px 24px", borderRadius: 999, background: P.pure, fontSize: 26, fontWeight: 700, boxShadow: "0 10px 24px #0F172A22" }}>
              <Icon name="auto_stories" size={32} color={P.ink} /> SEM-PLS Playbook · <span style={{ fontFamily: mono, fontWeight: 600 }}>lynk.id/resq</span>
            </div>
          </div>
        </>
      )}
    </>
  );
};

/* S32 · 05 Bootstrapping: Hair's step 2 */
export const S32: React.FC = () => {
  const w = useW();
  const { start } = useScene();
  const dock = w("buku") - 0.6;
  const st = w("langkah");
  const steps: [string, string, boolean][] = [
    ["1", "Kolinearitas (VIF)", false],
    ["2", "Signifikansi & relevansi jalur", true],
    ["3", "Daya jelaskan (R², f²)", false],
    ["4", "Daya prediksi (PLSpredict)", false],
  ];
  return (
    <>
      <SceneHead n="05" title="Bootstrapping & Hipotesis" sub="Menguji hipotesis dengan bootstrapping" at={start + 0.1} dock={dock} />
      <Abs x={410} y={220} w={1100}>
        <Appear at={dock + 0.4} y={30}>
          <Card width={1100}>
            <div style={{ fontSize: 24, fontWeight: 700, color: P.cyan, letterSpacing: 3, textTransform: "uppercase" }}>Hair et al. (2022) · evaluasi inner model</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 14, marginTop: 20 }}>
              {steps.map(([n, s, hot], i) => (
                <Appear key={n} at={dock + 0.6 + i * 0.2} x={-20} y={0}>
                  <HotRow n={n} s={s} hot={hot} at={st} />
                </Appear>
              ))}
            </div>
          </Card>
        </Appear>
        <Appear at={w("terpisah")} y={12}>
          <div style={{ marginTop: 26, textAlign: "center", fontSize: 30, fontWeight: 700, color: P.gray }}>di video ini dibahas terpisah supaya lebih jelas</div>
        </Appear>
      </Abs>
    </>
  );
};
const HotRow: React.FC<{ n: string; s: string; hot: boolean; at: number }> = ({ n, s, hot, at }) => {
  const t = useT();
  const on = hot ? win(t, at) : 0;
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 20, padding: "14px 20px", borderRadius: 14, background: `rgba(34,211,238,${0.14 * on})`, border: `2px solid rgba(34,211,238,${on})` }}>
      <span style={{ fontFamily: mono, fontSize: 30, fontWeight: 800, color: on > 0.5 ? P.cyan : P.dim, width: 140, whiteSpace: "nowrap" }}>Step {n}</span>
      <span style={{ fontSize: 34, fontWeight: 700, color: hot || on ? P.white : P.gray }}>{s}</span>
      {hot && on > 0 && <span style={{ marginLeft: "auto", fontSize: 24, fontWeight: 800, color: P.cyan, opacity: on }}>← bootstrapping</span>}
    </div>
  );
};

/* S33 · Bootstrapping procedure */
const HIST = [2, 5, 11, 20, 31, 40, 44, 40, 31, 20, 11, 5, 2];
export const S33: React.FC = () => {
  const w = useW();
  const t = useT();
  const { start } = useScene();
  const rs = w("resampling");
  const hs = w("hasil");
  const pills: [string, number][] = [["Standard error", w("standard")], ["t-statistik", w("t")], ["p-value", w("p")], ["Confidence interval", w("confidence")]];
  return (
    <>
      <Abs x={120} y={130}>
        <Appear at={start}>
          <Eyebrow>Bootstrapping · prosedur resampling</Eyebrow>
        </Appear>
      </Abs>
      <Abs x={140} y={260}>
        <Appear at={start + 0.2} y={20}>
          <div style={{ width: 300, height: 380, borderRadius: 18, background: P.card, border: "2px solid #D5DCE8", padding: 18, display: "grid", gridTemplateColumns: "repeat(8, 1fr)", gap: 6 }}>
            {Array.from({ length: 80 }).map((_, i) => <div key={i} style={{ height: 30, borderRadius: 4, background: (i * 37) % 7 === 0 ? P.cyan : "#D5DCE8" }} />)}
          </div>
          <div style={{ marginTop: 14, fontSize: 26, fontWeight: 700, color: P.gray, textAlign: "center" }}>sampel asli</div>
        </Appear>
      </Abs>
      {Array.from({ length: 9 }).map((_, k) => {
        const p = springAt(t, rs + k * 0.12, 0.7, 11);
        const tx = 560 + (k % 3) * 150;
        const ty = 280 + Math.floor(k / 3) * 120;
        return (
          <div key={k} style={{ position: "absolute", left: 290 + (tx - 290) * p, top: 450 + (ty - 450) * p, width: 120, height: 96, borderRadius: 10, background: P.card2, border: `2px solid ${P.blue}`, opacity: Math.min(1, p * 2), padding: 8, display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 4 }}>
            {Array.from({ length: 12 }).map((_, i) => <div key={i} style={{ height: 18, borderRadius: 3, background: (i * 5 + k * 3) % 4 === 0 ? P.cyan : "#D5DCE8" }} />)}
          </div>
        );
      })}
      <Abs x={560} y={650} w={440} style={{ textAlign: "center" }}>
        <Appear at={rs + 0.6} y={10}>
          <div style={{ fontSize: 24, fontWeight: 700, color: P.gray }}>ribuan subsample acak</div>
        </Appear>
      </Abs>
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        <line x1={1100} x2={1800} y1={640} y2={640} stroke="#B8C2D3" strokeWidth={3} opacity={win(t, hs - 0.3)} />
        {HIST.map((v, i) => {
          const g = lerp(t, hs + i * 0.06, hs + i * 0.06 + 0.5, 0, 1);
          return <rect key={i} x={1110 + i * 52} y={640 - v * 7.5 * g} width={44} height={v * 7.5 * g} rx={6} fill={i === 6 ? P.cyan : P.blue} />;
        })}
        <text x={1450} y={690} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={24} fill={P.gray} opacity={win(t, hs + 0.4)}>distribusi koefisien</text>
      </svg>
      <div style={{ position: "absolute", left: 1100, top: 740, width: 720, display: "flex", flexWrap: "wrap", gap: 12 }}>
        {pills.map(([s, at]) => (
          <Appear key={s} at={at} y={12}>
            <Pill size={26}>{s}</Pill>
          </Appear>
        ))}
      </div>
    </>
  );
};

/* S34 · 10,000 subsamples */
export const S34: React.FC = () => {
  const w = useW();
  const n = useCount(0, 10000, w("10"), 1.4);
  return (
    <>
      <Abs x={0} y={150} w={1920} style={{ textAlign: "center" }}>
        <Appear at={w("merekomendasikan")}>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <Eyebrow>Hair et al. (2022) merekomendasikan minimal</Eyebrow>
          </div>
        </Appear>
      </Abs>
      <Abs x={0} y={200} w={1920} style={{ textAlign: "center" }}>
        <Appear at={w("10") - 0.2} y={30}>
          <div style={{ fontFamily: mono, fontSize: 200, fontWeight: 800, color: P.cyan, letterSpacing: -6, lineHeight: 1.1 }}>{Math.round(n).toLocaleString("de-DE")}</div>
          <div style={{ fontSize: 44, fontWeight: 800, marginTop: -6 }}>subsamples</div>
        </Appear>
        <Appear at={w("bawaan")} y={12}>
          <div style={{ marginTop: 18 }}>
            <Pill size={28}>
              <Icon name="check" size={28} color={P.cyan} /> juga default SmartPLS 4
            </Pill>
          </div>
        </Appear>
      </Abs>
      <BookSnip src="p185" at={w("subsamples") + 0.2} cite="Hair et al. (2022), Primer 3e · Bab 5" width={1400} x={260} y={660} tilt={0.4} />
    </>
  );
};

/* S35 · Path coefficients table: β → t → p */
export const S35: React.FC = () => {
  const w = useW();
  const t = useT();
  const { start } = useScene();
  const bAt = w("path");
  const tAt = w("t");
  const pAt = w("p");
  const col = t >= pAt ? 4 : t >= tAt ? 3 : t >= bAt ? 1 : -1;
  const colAt = col === 4 ? pAt : col === 3 ? tAt : bAt;
  const hlP = col >= 0 ? interpolate(t, [colAt, colAt + 0.35], [0, 1], clamp) : 0;
  const rows = [
    ["X1 → Y", "0,412", "0,061", "6,75", "0,000"],
    ["X2 → Y", "0,198", "0,072", "2,75", "0,006"],
    ["X3 → Y", "0,071", "0,064", "1,11", <span key="p" style={{ color: P.amber }}>0,268</span>],
  ];
  const info: [number, number, string, string, string][] = [
    [bAt, tAt, "β · Path coefficient", "arah (+ / −) dan besarnya hubungan", "X1 → Y = +0,412 (positif)"],
    [tAt, pAt, "t-statistik", "β ÷ STDEV · menilai signifikansi hubungan", "6,75 > 1,96 ✓"],
    [pAt, Infinity, "p-value", "dibandingkan dengan taraf signifikansi", "0,000 < 0,05 ✓"],
  ];
  return (
    <>
      <Abs x={120} y={130}>
        <Appear at={start}>
          <Eyebrow>Membaca hasil bootstrapping</Eyebrow>
        </Appear>
      </Abs>
      <Panel x={120} y={220} w={1090} h={360} at={w("hasil") - 0.2}>
        <DemoTag />
        <div style={{ position: "absolute", left: 10, top: 60 }}>
          <Table head={["Jalur", "β (O)", "STDEV", "t-statistik", "p-value"]} widths={[240, 190, 190, 230, 230]} rows={rows} hl={col} hlP={hlP} size={32} />
        </div>
      </Panel>
      <Abs x={1260} y={220} w={560}>
        <Phase from={w("informasi")} to={bAt}>
          <Card width={560}>
            <div style={{ fontSize: 26, fontWeight: 700, color: P.cyan, letterSpacing: 3, textTransform: "uppercase" }}>3 informasi utama</div>
            {["β · arah & besar", "t-statistik", "p-value"].map((s, i) => (
              <div key={s} style={{ fontSize: 36, fontWeight: 800, marginTop: 14 }}>
                <span style={{ fontFamily: mono, color: P.dim, marginRight: 14 }}>{i + 1}</span>
                {s}
              </div>
            ))}
          </Card>
        </Phase>
        {info.map(([a, b, h, d, ex]) => (
          <Phase key={h} from={a} to={b}>
            <Card width={560} accent={P.cyan}>
              <div style={{ fontSize: 42, fontWeight: 800, color: P.cyan }}>{h}</div>
              <div style={{ fontSize: 30, fontWeight: 600, marginTop: 10, lineHeight: 1.3 }}>{d}</div>
              <div style={{ fontFamily: mono, fontSize: 30, fontWeight: 800, marginTop: 18, color: P.green }}>{ex}</div>
            </Card>
          </Phase>
        ))}
      </Abs>
      <Abs x={120} y={620} w={1090}>
        <Appear at={w("ditetapkan") - 1.2} y={12}>
          <div style={{ fontSize: 28, fontWeight: 700, color: P.gray }}>
            <span style={{ color: P.amber, fontFamily: mono }}>X3 → Y</span> : p 0,268 &gt; 0,05 → tidak signifikan
          </div>
        </Appear>
      </Abs>
    </>
  );
};

/* S36 · Confidence interval */
export const S36: React.FC = () => {
  const w = useW();
  const t = useT();
  const { start } = useScene();
  const X = (v: number) => 420 + ((v + 0.2) / 0.8) * 1200;
  const r1 = lerp(t, w("rentang"), w("rentang") + 0.8, 0, 1);
  const r2 = lerp(t, w("rentang") + 0.5, w("rentang") + 1.3, 0, 1);
  const zero = win(t, w("0"));
  const ok = w("rentangnya") + 0.2;
  const bar = (y: number, lo: number, hi: number, pt: number, p: number, c: string) => (
    <g>
      <line x1={X(pt) - (X(pt) - X(lo)) * p} x2={X(pt) + (X(hi) - X(pt)) * p} y1={y} y2={y} stroke={c} strokeWidth={14} strokeLinecap="round" />
      <circle cx={X(pt)} cy={y} r={14 * Math.min(1, p * 3)} fill={P.white} />
      {p > 0.95 && (
        <text x={(X(lo) + X(hi)) / 2} y={y - 30} textAnchor="middle" fontFamily={mono} fontSize={28} fontWeight={700} fill={P.light}>
          [{lo.toFixed(2).replace(".", ",")} ; {hi.toFixed(2).replace(".", ",")}]
        </text>
      )}
    </g>
  );
  return (
    <>
      <StepHead k="CI" title="Confidence interval (95%)" sub="rentang estimasi koefisien" at={start} subAt={w("rentang")} />
      <DemoTag style={{ top: 130, right: 120 }} />
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        <line x1={X(-0.2)} x2={X(0.6)} y1={760} y2={760} stroke="#B8C2D3" strokeWidth={3} />
        {[-0.2, 0, 0.2, 0.4, 0.6].map((v) => (
          <text key={v} x={X(v)} y={800} textAnchor="middle" fontFamily={mono} fontSize={26} fill={P.gray}>{v.toFixed(1).replace(".", ",")}</text>
        ))}
        <line x1={X(0)} x2={X(0)} y1={320} y2={770} stroke={zero > 0 ? P.amber : "#6B7280"} strokeWidth={3 + 3 * zero} strokeDasharray="12 8" />
        <text x={X(0)} y={305} textAnchor="middle" fontFamily={mono} fontWeight={800} fontSize={26} fill={zero > 0 ? P.amber : P.dim}>0</text>
        <text x={190} y={460} fontFamily={mono} fontWeight={800} fontSize={30} fill={P.white}>X1 → Y</text>
        <text x={190} y={630} fontFamily={mono} fontWeight={800} fontSize={30} fill={P.white}>X3 → Y</text>
        {bar(450, 0.29, 0.53, 0.412, r1, P.cyan)}
        {bar(620, -0.05, 0.2, 0.071, r2, P.amber)}
      </svg>
      <Abs x={1640} y={418}>
        <CheckBadge at={ok} size={64} />
      </Abs>
      <Abs x={1640} y={588}>
        <CheckBadge at={ok + 0.25} size={64} color={P.red} icon="x" />
      </Abs>
    </>
  );
};

/* S37 · One- vs two-tailed */
const CW = 760;
const CH = 300;
const zx = (z: number) => ((z + 3.6) / 7.2) * CW;
const Tails: React.FC<{ two: boolean; shade: number; crit: string }> = ({ two, shade, crit }) => {
  const c = two ? 1.96 : 1.65;
  return (
    <svg width={CW} height={CH + 60}>
      <path d={curvePath(CW, CH, -3.6, 3.6, -3.6, 3.6, true)} fill="#2F7BFF22" />
      {shade > 0 && <path d={curvePath(CW, CH, -3.6, 3.6, c, 3.6, true)} fill={P.red} opacity={0.75 * shade} />}
      {shade > 0 && two && <path d={curvePath(CW, CH, -3.6, 3.6, -3.6, -c, true)} fill={P.red} opacity={0.75 * shade} />}
      <path d={curvePath(CW, CH)} fill="none" stroke={P.cyan} strokeWidth={4} />
      <line x1={0} x2={CW} y1={CH} y2={CH} stroke="#B8C2D3" strokeWidth={3} />
      {shade > 0 && (
        <g opacity={shade}>
          <line x1={zx(c)} x2={zx(c)} y1={60} y2={CH} stroke={P.white} strokeWidth={3} strokeDasharray="8 6" />
          <text x={zx(c)} y={CH + 44} textAnchor="middle" fontFamily={mono} fontSize={32} fontWeight={800} fill={P.white}>{crit}</text>
          {two && <line x1={zx(-c)} x2={zx(-c)} y1={60} y2={CH} stroke={P.white} strokeWidth={3} strokeDasharray="8 6" />}
          {two && <text x={zx(-c)} y={CH + 44} textAnchor="middle" fontFamily={mono} fontSize={32} fontWeight={800} fill={P.white}>−1,96</text>}
        </g>
      )}
    </svg>
  );
};
export const S37: React.FC = () => {
  const w = useW();
  const t = useT();
  const { start } = useScene();
  const oneAt = w("one");
  const twoAt = w("two");
  const arah = w("arah");
  const tiA = w("dan", arah - start) + 0.2;
  const tiB = w("pada") - 0.1;
  const twoS = lerp(t, w("96"), w("96") + 0.6, 0, 1);
  const oneS = lerp(t, w("65"), w("65") + 0.6, 0, 1);
  return (
    <>
      <Abs x={120} y={130} w={1680}>
        <Appear at={start + 0.2}>
          <Eyebrow color={P.amber}>Jangan sampai terlewat</Eyebrow>
          <H size={60} style={{ marginTop: 14 }}>
            <Em>One-tailed</Em> atau <Em>two-tailed</Em>?
          </H>
        </Appear>
      </Abs>
      <Abs x={1440} y={150}>
        <Appear at={w("5")} y={12}>
          <Pill size={32} solid>α = 5%</Pill>
        </Appear>
      </Abs>
      <Panel x={120} y={320} w={820} h={520} title="Two-tailed" at={twoAt}>
        <div style={{ position: "absolute", left: 30, top: 70, fontSize: 25, fontWeight: 600, color: P.gray, opacity: win(t, arah) }}>hipotesis tanpa arah (≠)</div>
        <div style={{ position: "absolute", left: 30, top: 130 }}>
          <Tails two shade={twoS} crit="1,96" />
        </div>
      </Panel>
      <Panel x={980} y={320} w={820} h={520} title="One-tailed" accent={P.amber} at={oneAt}>
        <div style={{ position: "absolute", left: 30, top: 70, fontSize: 25, fontWeight: 600, color: P.gray, opacity: win(t, arah) }}>hipotesis berarah (&gt; atau &lt;)</div>
        <div style={{ position: "absolute", left: 30, top: 130 }}>
          <Tails two={false} shade={oneS} crit="1,65" />
        </div>
      </Panel>
      {t >= tiA && t < tiB + 0.4 && (
        <AbsoluteFill style={{ opacity: win(t, tiA, tiB + 0.4, 0.35), background: "#FFFFFFE6", zIndex: 6 }}>
          <PageShot src="ti27_tails" at={tiA} width={980} x={470} y={250} tilt={-0.8} label="Template Interpretasi · tabel two-tailed vs one-tailed" />
        </AbsoluteFill>
      )}
    </>
  );
};

/* S38 · Don't use one cutoff for everything */
export const S38: React.FC = () => {
  const w = useW();
  return (
    <Center>
      <KT text="Jangan asal pakai satu batas signifikansi untuk semua penelitian." start={w("jangan")} size={86} per={0.09} hl={["satu", "batas"]} style={{ maxWidth: 1500 }} />
    </Center>
  );
};

/* S39 · 06 Mediation: indirect effect */
export const S39: React.FC = () => {
  const w = useW();
  const t = useT();
  const { start } = useScene();
  const dock = w("untuk") - 0.5;
  const show = dock + 0.3;
  const p = springAt(t, show, 0.7, 12);
  const ind = lerp(t, w("indirect"), w("indirect") + 0.6, 0, 1);
  return (
    <>
      <SceneHead n="06" title="Mediasi & Moderasi" sub="Jika ada di model penelitian" at={start + 0.1} dock={dock} />
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        <Arrow x1={610} y1={500} x2={830} y2={350} p={p} color={ind > 0 ? P.cyan : "#7B8496"} width={4 + 4 * ind} />
        <Arrow x1={1090} y1={350} x2={1310} y2={500} p={p} color={ind > 0 ? P.cyan : "#7B8496"} width={4 + 4 * ind} />
        <g opacity={1 - ind * 0.6}>
          <Arrow x1={620} y1={560} x2={1300} y2={560} p={p} color="#7B8496" width={4} />
          <text x={960} y={605} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={24} fill={P.gray} opacity={p}>direct</text>
        </g>
        <Latent x={520} y={540} label="X" r={76} p={p} />
        <Latent x={960} y={330} label="M" r={76} p={p} color={P.cyan} />
        <Latent x={1400} y={540} label="Y" r={76} p={p} />
      </svg>
      <Abs x={1180} y={250}>
        <Appear at={w("indirect") + 0.3} y={10}>
          <Pill size={28} solid>indirect effect = a × b</Pill>
        </Appear>
      </Abs>
      <Panel x={510} y={660} w={900} h={170} at={w("specific") - 0.2}>
        <DemoTag text="Specific indirect effects · ilustrasi" />
        <div style={{ position: "absolute", left: 10, top: 40 }}>
          <Table head={["Jalur", "β", "t", "p"]} widths={[340, 170, 170, 170]} rows={[["X → M → Y", "0,186", "4,02", "0,000"]]} size={30} />
        </div>
      </Panel>
    </>
  );
};

/* S40 · Zhao et al. typology */
export const S40: React.FC = () => {
  const w = useW();
  const t = useT();
  const { start } = useScene();
  const sw = w("jenis");
  const types: [string, string, boolean][] = [
    ["Complementary", "indirect & direct signifikan, arah sama", true],
    ["Competitive", "indirect & direct signifikan, arah berlawanan", true],
    ["Indirect-only", "hanya indirect yang signifikan", true],
    ["Direct-only", "hanya direct yang signifikan", false],
    ["No-effect", "keduanya tidak signifikan", false],
  ];
  const bk = w("baron");
  const strike = lerp(t, bk + 0.1, bk + 0.5, 0, 1);
  return (
    <>
      <Phase from={start - 1} to={sw}>
        <Abs x={0} y={180} w={1920}>
          <KT text="Apakah pengaruh X ke Y terjadi lewat variabel perantara?" start={start + 0.2} size={60} per={0.07} hl={["perantara?"]} />
        </Abs>
        <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
          <Arrow x1={610} y1={600} x2={830} y2={470} color={P.cyan} width={6} p={lerp(t, w("melalui"), w("melalui") + 0.5, 0, 1)} />
          <Arrow x1={1090} y1={470} x2={1310} y2={600} color={P.cyan} width={6} p={lerp(t, w("melalui") + 0.4, w("melalui") + 0.9, 0, 1)} />
          <Latent x={520} y={640} label="X" r={70} />
          <Latent x={960} y={440} label="M" r={70} color={P.cyan} sub={t > w("perantara") ? "perantara" : undefined} />
          <Latent x={1400} y={640} label="Y" r={70} />
        </svg>
      </Phase>
      <Phase from={sw}>
        <Abs x={120} y={140} w={1680}>
          <Appear at={sw}>
            <Eyebrow>Jenis mediasi</Eyebrow>
          </Appear>
          <Appear at={w("zao")} y={12}>
            <H size={56} style={{ marginTop: 12 }}>Zhao, Lynch & Chen (2010)</H>
          </Appear>
        </Abs>
        <Abs x={1330} y={200}>
          <Appear at={w("bukan", sw - start)} y={10}>
            <div style={{ position: "relative", fontSize: 32, fontWeight: 700, color: P.gray, opacity: 1 - strike * 0.5 }}>
              Baron & Kenny (1986)
              <div style={{ position: "absolute", left: -6, top: "52%", height: 5, width: `${strike * 104}%`, background: P.red, borderRadius: 3 }} />
            </div>
          </Appear>
        </Abs>
        <div style={{ position: "absolute", left: 120, top: 330, width: 1680, display: "flex", gap: 30 }}>
          <div style={{ width: 1002, fontSize: 26, fontWeight: 800, color: P.cyan, letterSpacing: 3, textTransform: "uppercase", opacity: win(t, sw + 0.2) }}>Mediasi</div>
          <div style={{ fontSize: 26, fontWeight: 800, color: P.gray, letterSpacing: 3, textTransform: "uppercase", opacity: win(t, sw + 0.8) }}>Non-mediasi</div>
        </div>
        <div style={{ position: "absolute", left: 120, top: 380, display: "flex", gap: 30 }}>
          {types.map(([n, d, med], i) => (
            <Appear key={n} at={sw + 0.25 + i * 0.22} y={30}>
              <div style={{ width: 312, height: 250, borderRadius: 20, padding: "26px 24px", background: P.card, border: `3px solid ${med ? P.cyan + "88" : "#D5DCE8"}` }}>
                <div style={{ fontSize: 32, fontWeight: 800, color: med ? P.white : P.light }}>{n}</div>
                <div style={{ fontSize: 24, fontWeight: 600, color: P.gray, marginTop: 14, lineHeight: 1.35 }}>{d}</div>
              </div>
            </Appear>
          ))}
        </div>
      </Phase>
    </>
  );
};

/* S41 · Moderation: two-stage approach */
const SLOPES: [string, number, number, string][] = [["Z tinggi", 0.2, 0.86, P.cyan], ["Z rata-rata", 0.3, 0.62, P.blue], ["Z rendah", 0.4, 0.42, "#7B8496"]];
export const S41: React.FC = () => {
  const w = useW();
  const t = useT();
  const { start } = useScene();
  const zAt = w("moderator");
  const two = w("two");
  const plot = w("kemudian");
  const zp = springAt(t, w("moderasi") , 0.7, 12);
  const ip = lerp(t, zAt, zAt + 0.6, 0, 1);
  return (
    <>
      <Abs x={120} y={130}>
        <Appear at={start + 0.2}>
          <Eyebrow color={P.amber}>Moderasi</Eyebrow>
        </Appear>
      </Abs>
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        <Arrow x1={290} y1={500} x2={690} y2={500} color={P.cyan} width={6} p={zp} />
        <Arrow x1={490} y1={340} x2={490} y2={488} color={P.amber} width={6} p={ip} />
        <Latent x={200} y={500} label="X" r={70} p={zp} />
        <Latent x={780} y={500} label="Y" r={70} p={zp} />
        <Latent x={490} y={280} label="Z" r={62} p={springAt(t, zAt - 0.3, 0.7, 12)} color={P.amber} />
      </svg>
      <Abs x={120} y={600} w={760} style={{ textAlign: "center" }}>
        <Appear at={w("berubah")} y={10}>
          <div style={{ fontSize: 30, fontWeight: 700 }}>hubungan X → Y <span style={{ color: P.amber }}>berubah</span> karena Z</div>
        </Appear>
        <Appear at={w("interaction")} y={10}>
          <div style={{ marginTop: 14 }}>
            <Pill color={P.amber} size={28}>interaction term X × Z</Pill>
          </div>
        </Appear>
      </Abs>
      <Abs x={960} y={150} w={860}>
        <Phase from={two - 0.3} to={plot}>
          <div style={{ position: "absolute", top: 0, left: 0 }}>
            <div style={{ fontSize: 24, fontWeight: 700, color: P.cyan, letterSpacing: 3, textTransform: "uppercase" }}>Two-stage approach · direkomendasikan</div>
            {[
              ["Tahap 1", "estimasi model efek utama → ambil skor variabel laten"],
              ["Tahap 2", "interaction term = skor X × skor Z, lalu estimasi ulang"],
            ].map(([a, b], i) => (
              <Appear key={a} at={two + i * 0.6} x={30} y={0}>
                <div style={{ width: 860, marginTop: 20, padding: "22px 28px", borderRadius: 20, background: P.card, border: "2px solid #D5DCE8", display: "flex", gap: 24, alignItems: "center" }}>
                  <span style={{ fontFamily: mono, fontSize: 30, fontWeight: 800, color: P.cyan, whiteSpace: "nowrap" }}>{a}</span>
                  <span style={{ fontSize: 30, fontWeight: 700, lineHeight: 1.3 }}>{b}</span>
                </div>
              </Appear>
            ))}
          </div>
        </Phase>
        <Phase from={plot}>
          <div style={{ position: "absolute", top: 0, left: 0, width: 860 }}>
            <div style={{ fontSize: 24, fontWeight: 700, color: P.cyan, letterSpacing: 3, textTransform: "uppercase" }}>Simple slope · ilustrasi</div>
            <svg width={860} height={340} style={{ marginTop: 14 }}>
              <line x1={60} x2={820} y1={300} y2={300} stroke="#B8C2D3" strokeWidth={3} />
              <line x1={60} x2={60} y1={20} y2={300} stroke="#B8C2D3" strokeWidth={3} />
              <text x={820} y={334} textAnchor="end" fontFamily={mono} fontSize={22} fill={P.gray}>X</text>
              <text x={30} y={40} fontFamily={mono} fontSize={22} fill={P.gray}>Y</text>
              {SLOPES.map(([n, a, b, c], i) => {
                const p = lerp(t, plot + i * 0.25, plot + i * 0.25 + 0.6, 0, 1);
                const y1 = 300 - a * 260;
                const y2 = 300 - b * 260;
                return (
                  <g key={n}>
                    <line x1={60} y1={y1} x2={60 + 600 * p} y2={y1 + (y2 - y1) * p} stroke={c} strokeWidth={6} strokeLinecap="round" />
                    {p > 0.95 && <text x={676} y={y2 + 8} fontFamily={mono} fontSize={22} fontWeight={700} fill={c}>{n}</text>}
                  </g>
                );
              })}
            </svg>
            <div style={{ display: "flex", gap: 12, marginTop: 10 }}>
              {([["koefisien jalur", w("koefisien")], ["signifikansi", w("signifikansi")], ["arah hubungan", w("arah")]] as [string, number][]).map(([s, at]) => (
                <Appear key={s} at={at} y={10}>
                  <Pill size={24}>{s}</Pill>
                </Appear>
              ))}
            </div>
          </div>
        </Phase>
      </Abs>
      <BookSnip src="p274" at={w("merekomendasikan")} cite="Hair et al. (2022), Primer 3e · Bab 7" width={1400} x={260} y={712} tilt={-0.3} />
    </>
  );
};

/* S42 · Mediation & moderation are optional */
export const S42: React.FC = () => {
  const w = useW();
  return (
    <>
      <Abs x={140} y={150} w={1640}>
        <Appear at={w("perlu")}>
          <Eyebrow>Perlu diingat</Eyebrow>
          <H size={60} style={{ marginTop: 16 }}>
            Mediasi & moderasi <Em color={P.amber}>tidak wajib</Em>
          </H>
        </Appear>
      </Abs>
      <Roadmap show={-10} lit={ALL} subs={false} branch={w("tidak") - 0.3} branchSub="hanya jika sesuai model & hipotesis" branchSubAt={w("diperlukan")} />
    </>
  );
};

/* S43 · Five mistakes */
export const S43: React.FC = () => {
  const w = useW();
  const t = useT();
  const { start } = useScene();
  const ms: [string, string, number][] = [
    ["Langsung bootstrapping tanpa mengevaluasi outer & inner model", "Bab 4–6", w("pertama")],
    ["Menghapus indikator hanya karena loading < 0,70", "Bab 4", w("kedua")],
    ["Menganggap R² tinggi = seluruh model pasti baik", "Bab 6", w("ketiga")],
    ["Menyimpulkan hipotesis dari satu angka saja", "Bab 6", w("keempat")],
    ["Menguji mediasi / moderasi padahal model tidak membutuhkan", "Bab 7", w("kelima")],
  ];
  const act = ms.reduce((a, m, i) => (t >= m[2] ? i : a), -1);
  return (
    <>
      <Abs x={120} y={128}>
        <Appear at={start + 0.1}>
          <H size={56}>
            <span style={{ color: P.red }}>5</span> kesalahan yang perlu dihindari
          </H>
        </Appear>
      </Abs>
      <div style={{ position: "absolute", left: 120, top: 228, display: "flex", flexDirection: "column", gap: 14 }}>
        {ms.map(([s, tag, at], i) => (
          <Appear key={i} at={at - 0.2} x={-40} y={0}>
            <div style={{ width: 1680, height: 112, display: "flex", alignItems: "center", gap: 28, padding: "0 30px", borderRadius: 20, background: i === act ? "#FDECEC" : P.card, border: `2.5px solid ${i === act ? P.red : "#DCE2EC"}`, opacity: i === act ? 1 : 0.62 }}>
              <div style={{ width: 62, height: 62, borderRadius: 31, background: P.red, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <Icon name="x" size={38} color={P.pure} stroke={3.4} />
              </div>
              <span style={{ fontFamily: mono, fontSize: 30, fontWeight: 800, color: P.dim }}>0{i + 1}</span>
              <span style={{ fontSize: 36, fontWeight: 700, flex: 1 }}>{s}</span>
              <span style={{ fontSize: 22, fontWeight: 700, color: P.gray, whiteSpace: "nowrap" }}>Hair et al. (2022) · {tag}</span>
            </div>
          </Appear>
        ))}
      </div>
    </>
  );
};

/* S44 · Closing: understanding the flow */
export const S44: React.FC = () => {
  const w = useW();
  const t = useT();
  const { start, end } = useScene();
  const p2 = w("karena") - 0.1;
  const p3 = w("itulah") - 0.1;
  const a0 = w("alur");
  const pills: [string, number][] = [["memahami alur analisis", a0], ["tahu tujuan tiap pengujian", w("tujuan")], ["paham kriteria evaluasi", w("kriteria")], ["mampu mengambil keputusan", w("mengambil")]];
  return (
    <>
      <Phase from={start - 1} to={p2}>
        <Abs x={140} y={150} w={1640}>
          <Appear at={w("bukan")}>
            <Eyebrow>Pada akhirnya</Eyebrow>
            <H size={60} style={{ marginTop: 16 }}>
              Bukan cuma menguasai fitur <Em>SmartPLS</Em>
            </H>
          </Appear>
        </Abs>
        <Roadmap show={start + 0.1} lit={ALL} subs={false} checks={[0, 1, 2, 3, 4].map((i) => a0 + i * 0.35)} />
        <div style={{ position: "absolute", left: 140, top: 700, width: 1640, display: "flex", justifyContent: "space-between" }}>
          {pills.map(([s, at]) => (
            <Appear key={s} at={at} y={14}>
              <Pill size={24}>
                <Icon name="check" size={24} color={P.cyan} /> {s}
              </Pill>
            </Appear>
          ))}
        </div>
      </Phase>
      <Phase from={p2} to={p3}>
        <Center gap={20}>
          <KT text="Bukan seberapa cepat menjalankan software," start={w("bukan", p2 - start)} size={70} per={0.08} style={{ color: P.gray }} />
          <KT text="tapi seberapa tepat memahami prosesnya." start={w("tetapi", p2 - start)} size={86} per={0.09} hl={["tepat"]} />
        </Center>
      </Phase>
      <Phase from={p3} to={end + 1}>
        <Center gap={16}>
          <Appear at={p3 + 0.1} y={30}>
            <div style={{ fontSize: 120, fontWeight: 900, letterSpacing: -4, textAlign: "center" }}>
              SEM-PLS <span style={{ color: P.cyan }}>GUIDE</span>
            </div>
          </Appear>
          <Appear at={w("dari", p3 - start)} y={14}>
            <div style={{ fontSize: 44, fontWeight: 700, color: P.light }}>dari nol sampai pengujian hipotesis</div>
          </Appear>
        </Center>
      </Phase>
    </>
  );
};

/* S45 · CTA Playbook */
export const S45: React.FC = () => {
  const w = useW();
  const t = useT();
  const { start } = useScene();
  const items: [string, number][] = [["Semua patokan tadi dalam satu paket", w("potokan")], ["Template kalimat interpretasi", w("template")], ["Sumber kutipan Hair et al. (2022)", w("sumber")]];
  const tabP = springAt(t, start + 0.05, 0.7, 9);
  return (
    <>
      <div style={{ position: "absolute", left: 120, top: 120, width: 820, height: 820, borderRadius: 410, background: "radial-gradient(circle, #FFFFFF88, transparent 65%)" }} />
      <Tablet x={250 - (1 - tabP) * 500} y={160} w={460} rotY={18 + 40 * (1 - tabP)} rotX={3} scale={0.8 + 0.2 * tabP} opacity={Math.min(1, tabP * 1.5)} sweep={(t - start - 0.6) / 0.9} />
      <Sparkles x={480} y={480} at={start + 0.5} n={16} color={P.pure} spread={380} />
      <Abs x={880} y={190} w={960}>
        <Appear at={start + 0.3}>
          <div style={{ fontSize: 28, fontWeight: 800, letterSpacing: 4, textTransform: "uppercase" }}>ResearchQ</div>
          <div style={{ fontSize: 88, fontWeight: 800, letterSpacing: -2, lineHeight: 1.05, marginTop: 8 }}>SEM-PLS Playbook</div>
        </Appear>
        <div style={{ display: "flex", flexDirection: "column", gap: 20, marginTop: 34 }}>
          {items.map(([s, at]) => (
            <Appear key={s} at={at} x={30} y={0}>
              <div style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 36, fontWeight: 700 }}>
                <CheckBadge at={at + 0.15} size={46} color={P.ink} />
                {s}
              </div>
            </Appear>
          ))}
        </div>
      </Abs>
      <LinkButton x={880} y={640} at={w("sempls") - 0.1} click={w("link")} />
      <Appear at={w("deskripsi")} y={10} style={{ position: "absolute", left: 910, top: 770 }}>
        <div style={{ fontSize: 30, fontWeight: 800 }}>
          link di deskripsi <span style={{ display: "inline-block", transform: `translateY(${Math.sin(t * 8) * 5}px)` }}>↓</span>
        </div>
      </Appear>
      <Sparkles x={1200} y={690} at={w("link") + 0.05} n={12} color={P.pure} spread={260} />
    </>
  );
};

/* S46 · End screen */
export const S46: React.FC = () => {
  const w = useW();
  const t = useT();
  const { start } = useScene();
  const slot = (x: number, label: string, at: number) => (
    <Appear at={at} y={30}>
      <div style={{ position: "absolute", left: x, top: 330, width: 640, height: 360, borderRadius: 20, border: `3px dashed ${P.line}`, background: "#F6F8FB", display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 16 }}>
        <Icon name="play" size={64} color={P.dim} />
        <span style={{ fontSize: 28, fontWeight: 700, color: P.dim }}>{label}</span>
      </div>
    </Appear>
  );
  const sp = springAt(t, start + 0.9, 0.6, 12);
  return (
    <>
      <Abs x={0} y={150} w={1920} style={{ textAlign: "center" }}>
        <Appear at={start + 0.1}>
          <NYL size={72} />
        </Appear>
        <Appear at={w("sampai")} y={10}>
          <div style={{ fontSize: 36, fontWeight: 700, color: P.gray, marginTop: 14 }}>Sampai jumpa di video berikutnya</div>
        </Appear>
      </Abs>
      <div style={{ position: "absolute", inset: 0 }}>
        {slot(140, "Video berikutnya", start + 0.4)}
        {slot(830, "Rekomendasi untukmu", start + 0.6)}
      </div>
      <div style={{ position: "absolute", left: 1530, top: 380, transform: `scale(${sp})`, display: "flex", flexDirection: "column", alignItems: "center", gap: 22 }}>
        <NYLAvatar size={200} />
        <div style={{ padding: "14px 34px", borderRadius: 999, background: P.yt, color: P.pure, fontSize: 30, fontWeight: 800, letterSpacing: 1 }}>SUBSCRIBE</div>
      </div>
    </>
  );
};
