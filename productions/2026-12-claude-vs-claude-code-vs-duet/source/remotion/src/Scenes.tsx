import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { P, Card, Eyebrow, Icon, IconName, Pill, mono, serif, H, Em, Spark, SparkTile, CodeIcon, CodePixel, DuetMark, ClaudeLogo, YouTubeLogo, NYL, NYLAvatar, Cursor, useS, Surf } from "./theme";
import { Appear, Broll, Chip, Collage, IllustrationTag, SectionTag, at, useIn, useOn, useT, springAt, clamp, ease, SceneCtx } from "./lib";

type Prod = { name: string; accent: string; role: string; mark: (size: number) => React.ReactNode };
const PROD: Prod[] = [
  { name: "Claude", accent: P.orange, role: "Thinking partner", mark: (s) => <SparkTile size={s} /> },
  { name: "Claude Code", accent: P.ink, role: "Coding agent", mark: (s) => <CodeIcon size={s} /> },
  { name: "Claude Duet", accent: P.sky, role: "Proactive work agent", mark: (s) => <DuetMark size={s} /> },
];
const acc = (p: Prod, s: Surf) => (p.accent === P.ink && s.kind === "black" ? P.ivory : p.accent);

const Center: React.FC<{ children: React.ReactNode; gap?: number; style?: React.CSSProperties }> = ({ children, gap = 48, style }) => (
  <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", flexDirection: "column", gap, paddingBottom: 110, ...style }}>{children}</AbsoluteFill>
);

/** Underline progress helper for <Em>. */
const useEm = (start: number) => useIn(start + 0.25, 0.5);

/* 1–2 · Cold open (0:00–0:19) */
export const S01Open: React.FC = () => {
  const t = useT();
  const s = useS();
  const shows = [at("cloud", 0), at("code", 0), at("duet", 0)];
  const roles = [
    { on: at("teman", 8), line: "Teman diskusi" },
    { on: at("mengerjakan", 11), line: "Coding langsung di proyek" },
    { on: at("membantu", 14), line: "Proaktif, tanpa disuruh" },
  ];
  const warn = useIn(at("tapi", 5));
  const em = useEm(at("tapi", 5));
  return (
    <>
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", opacity: 0.09 }}>
        <Spark size={1100} rotate={t * 6} grow={springAt(t, 0, 0.7, 4)} />
      </AbsoluteFill>
      <Center gap={50}>
        <Appear at={0} y={-20}><ClaudeLogo height={64} /></Appear>
        <Appear at={at("namanya", 2.5)}><Eyebrow>Namanya mirip · sama-sama dari Anthropic</Eyebrow></Appear>
        <div style={{ display: "flex", gap: 40 }}>
          {PROD.map((p, i) => {
            const active = t >= roles[i].on && (i === 2 || t < roles[i + 1].on);
            const lit = t < roles[0].on ? 1 : active ? 1 : t > roles[2].on + 1.5 ? 1 : 0.45;
            const liftIn = useIn(roles[i].on, 0.4);
            const lift = active ? liftIn : 0;
            return (
              <Appear key={p.name} at={shows[i]} scale y={60} rot={i === 0 ? -6 : i === 2 ? 6 : 0}>
                <Card accent={acc(p, s)} width={490} style={{ opacity: lit, height: 340, transform: `translateY(${-lift * 18}px)` }}>
                  {p.mark(96)}
                  <div style={{ fontFamily: serif, fontSize: 56, fontWeight: 600, marginTop: 24, letterSpacing: -0.5 }}>{p.name}</div>
                  <div style={{ fontSize: 30, color: P.stone, marginTop: 10, fontWeight: 600, opacity: useIn(roles[i].on) }}>{roles[i].line}</div>
                </Card>
              </Appear>
            );
          })}
        </div>
        <div style={{ height: 70, opacity: warn * (t < roles[0].on ? 1 : 0), fontFamily: serif, fontSize: 46, fontWeight: 600 }}>
          …tapi fungsinya <Em p={em}>tidak sama</Em>
        </div>
      </Center>
    </>
  );
};

/* 3 · Three questions (0:19–0:26) */
export const S03Questions: React.FC = () => {
  const t = useT();
  const qs = [
    { t: at("apa", 19), q: "Apa bedanya?" },
    { t: at("mana", 21), q: "Mana yang cocok buat lo?" },
    { t: at("apakah", 23), q: "Perlu langganan semuanya?" },
  ];
  const cur = qs.filter((q) => t >= q.t).length - 1;
  return (
    <>
      <div style={{ position: "absolute", right: 90, top: 60, fontFamily: serif, fontSize: 820, fontWeight: 600, color: P.ivory, opacity: 0.35, lineHeight: 1, transform: `rotate(${8 + 4 * Math.sin(t * 1.4)}deg) translateY(${10 * Math.sin(t * 2)}px)` }}>?</div>
      <AbsoluteFill style={{ justifyContent: "center", padding: "0 150px 110px", flexDirection: "column", gap: 34 }}>
        {qs.map((q, i) => (
          <Appear key={i} at={q.t} x={-120} y={0}>
            <div style={{ display: "flex", alignItems: "center", gap: 34, opacity: i === cur ? 1 : 0.55 }}>
              <div style={{ width: 92, height: 92, borderRadius: 46, background: i === cur ? P.ink : "transparent", border: `3px solid ${P.ink}`, color: i === cur ? P.orange : P.ink, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 40, fontWeight: 800 }}>0{i + 1}</div>
              <H size={84}>{q.q}</H>
            </div>
          </Appear>
        ))}
      </AbsoluteFill>
    </>
  );
};

/* 4 · Roadmap (0:26–0:35) */
export const S04Roadmap: React.FC = () => {
  const t = useT();
  const items = [
    { t: at("fungsi", 28), l: "Fungsi", i: "bolt" as IconName },
    { t: at("cara", 29), l: "Cara kerja", i: "code" as IconName },
    { t: at("siapa", 30), l: "Cocok untuk siapa", i: "user" as IconName },
  ];
  const dot = interpolate(t, [items[0].t, items[2].t + 0.4], [0, 1], { ...clamp, easing: ease });
  return (
    <Center gap={80} style={{ paddingBottom: 260 }}>
      <Appear at={at("bedah", 27)}><H size={76}>Kita <Em p={useEm(at("bedah", 27))}>bedah</Em> satu per satu</H></Appear>
      <div style={{ position: "relative", display: "flex", gap: 170 }}>
        <svg width={1000} height={20} style={{ position: "absolute", left: 120, top: 70, overflow: "visible" }}>
          <line x1={0} y1={10} x2={860} y2={10} stroke={P.sand} strokeWidth={6} strokeLinecap="round" />
          <line x1={0} y1={10} x2={860 * dot} y2={10} stroke={P.orange} strokeWidth={6} strokeLinecap="round" />
          <circle cx={860 * dot} cy={10} r={12} fill={P.orange} opacity={dot > 0 && dot < 1 ? 1 : 0} />
        </svg>
        {items.map((it, i) => {
          const on = t >= it.t;
          return (
            <Appear key={i} at={it.t} scale y={50}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 22, width: 260 }}>
                <div style={{ width: 160, height: 160, borderRadius: 40, background: on ? P.ink : P.white, border: `2px solid ${P.sand}`, boxShadow: "0 20px 40px #3B2A1A22", display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
                  <Icon name={it.i} size={74} color={P.orange} />
                  <div style={{ position: "absolute", top: -14, right: -14, width: 50, height: 50, borderRadius: 25, background: P.orange, color: P.white, fontWeight: 800, fontSize: 26, display: "flex", alignItems: "center", justifyContent: "center" }}>{i + 1}</div>
                </div>
                <div style={{ fontSize: 38, fontWeight: 750, textAlign: "center" }}>{it.l}</div>
              </div>
            </Appear>
          );
        })}
      </div>
    </Center>
  );
};

/* Chat illustration (Claude-style UI, own drawing) */
const ChatMock: React.FC<{ start: number }> = ({ start }) => {
  const t = useT();
  const q = "Jelaskan metode di jurnal ini dengan bahasa sederhana";
  const typed = Math.max(0, Math.min(q.length, Math.floor((t - start - 0.4) * 28)));
  const ansT = start + 2.6;
  const ans = useIn(ansT, 0.6);
  const thinking = t > start + 2.1 && t < ansT;
  return (
    <div style={{ width: 1240, height: 610, borderRadius: 26, background: P.ivory, border: `1.5px solid ${P.sand}`, boxShadow: "0 40px 90px #3B2A1A2E", position: "relative", overflow: "hidden", display: "flex" }}>
      <IllustrationTag />
      <div style={{ width: 260, background: "#F0EEE6", padding: 26, display: "flex", flexDirection: "column", gap: 18, borderRight: `1px solid ${P.sand}` }}>
        <ClaudeLogo height={36} />
        <div style={{ marginTop: 14, padding: "12px 16px", borderRadius: 12, background: P.white, border: `1px solid ${P.sand}`, fontSize: 20, fontWeight: 700, color: P.orangeDeep }}>+ Chat baru</div>
        {[0.9, 0.7, 0.8, 0.6, 0.75].map((w, i) => <div key={i} style={{ height: 12, width: `${w * 100}%`, borderRadius: 6, background: "#1414131A" }} />)}
      </div>
      <div style={{ flex: 1, padding: "56px 56px 0", display: "flex", flexDirection: "column", gap: 30, position: "relative" }}>
        <div style={{ alignSelf: "flex-end", maxWidth: 640, padding: "18px 24px", borderRadius: 18, background: "#F0EEE6", fontSize: 29, minHeight: 40, color: P.ink }}>
          {q.slice(0, typed)}<span style={{ opacity: typed < q.length ? 1 : 0, color: P.orange }}>▍</span>
        </div>
        <div style={{ display: "flex", gap: 20 }}>
          <div style={{ opacity: t > start + 2.1 ? 1 : 0 }}><Spark size={46} rotate={thinking ? t * 200 : 0} /></div>
          <div style={{ opacity: ans, transform: `translateY(${(1 - ans) * 16}px)`, fontFamily: serif, fontSize: 30, color: P.ink, lineHeight: 1.5 }}>
            Jurnal ini memakai survei dengan <b style={{ color: P.orangeDeep }}>SEM-PLS</b>. Intinya, peneliti menguji hubungan antar variabel…
            <div style={{ marginTop: 18, display: "flex", flexDirection: "column", gap: 12 }}>
              {[0.95, 0.8, 0.88].map((w, i) => <div key={i} style={{ height: 13, width: `${w * 100 * useIn(ansT + 0.3 + i * 0.25, 0.5)}%`, borderRadius: 7, background: "#1414131C" }} />)}
            </div>
          </div>
        </div>
        <div style={{ position: "absolute", left: 56, right: 56, bottom: 34, height: 70, borderRadius: 18, background: P.white, border: `1.5px solid ${P.sand}`, display: "flex", alignItems: "center", padding: "0 14px 0 24px", fontSize: 24, color: "#9A978E" }}>
          <span style={{ flex: 1 }}>Balas Claude…</span>
          <div style={{ width: 46, height: 46, borderRadius: 12, background: P.orange, color: P.white, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, fontWeight: 800 }}>↑</div>
        </div>
      </div>
    </div>
  );
};

/* 5 · Claude intro (0:35–0:42) */
export const S05Claude: React.FC = () => (
  <AbsoluteFill style={{ padding: "70px 120px", flexDirection: "column", gap: 28 }}>
    <SectionTag n="01" name="Claude" at={at("kita", 35)} />
    <Appear at={at("cloud", 37)}><H size={66}>Aplikasi AI untuk <Em p={useEm(at("cloud", 37))}>ngobrol</Em> soal apa saja</H></Appear>
    <Appear at={at("ini", 37.9)} y={80} style={{ alignSelf: "center", marginTop: 6 }}><ChatMock start={at("ini", 37.9)} /></Appear>
  </AbsoluteFill>
);

/* 6 · Skripsi use cases (0:42–0:51) */
export const S06Skripsi: React.FC = () => (
  <AbsoluteFill>
    <Collage src="student" start={at("misalnya", 42)} x={1010} y={170} w={780} tilt={-3} paper={P.orange} tag="Mahasiswa · skripsi" sticker={<div style={{ width: 150, height: 150, borderRadius: 75, background: P.ivory, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 12px 26px #0000003A" }}><Icon name="book" size={86} color={P.orange} /></div>} />
    <AbsoluteFill style={{ padding: "130px 120px", flexDirection: "column", gap: 24 }}>
      <Appear at={at("misalnya", 42)}><Eyebrow>Contoh pemakaian</Eyebrow></Appear>
      <Appear at={at("misalnya", 42) + 0.15}><H size={70}>Lagi ngerjain <Em p={useEm(at("misalnya", 42))}>skripsi?</Em></H></Appear>
      <div style={{ height: 6 }} />
      <Chip at={at("memahami", 45)} icon="file">Memahami jurnal</Chip>
      <Chip at={at("menyusun", 46)} icon="task">Menyusun kerangka penelitian</Chip>
      <Chip at={at("menganalisis", 48)} icon="chart">Menganalisis dokumen</Chip>
      <Chip at={at("brainstorming", 49)} icon="chat">Brainstorming ide</Chip>
    </AbsoluteFill>
  </AbsoluteFill>
);

/* 7 · Work use cases (0:51–0:58) */
export const S07Kerja: React.FC = () => (
  <AbsoluteFill>
    <Collage src="office" start={at("pekerja", 51)} x={1000} y={170} w={790} tilt={3} paper={P.sky} tag="Pekerja kantoran" sticker={<div style={{ width: 150, height: 150, borderRadius: 75, background: P.orange, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 12px 26px #0000003A" }}><Icon name="mail" size={80} color={P.white} /></div>} />
    <AbsoluteFill style={{ padding: "130px 120px", flexDirection: "column", gap: 24 }}>
      <Appear at={at("pekerja", 51)}><Eyebrow>Di tempat kerja</Eyebrow></Appear>
      <Appear at={at("pekerja", 51) + 0.15}><H size={70}>Kalau lo seorang <Em p={useEm(at("pekerja", 51))}>pekerja</Em></H></Appear>
      <div style={{ height: 6 }} />
      <Chip at={at("menyusun", 54)} icon="file">Menyusun laporan</Chip>
      <Chip at={at("merangkum", 55)} icon="copy">Merangkum dokumen</Chip>
      <Chip at={at("pekerjaan", 56.8)} icon="task">Pekerjaan sehari-hari</Chip>
    </AbsoluteFill>
  </AbsoluteFill>
);

/* Device drawings with a tiny Claude UI inside */
const MiniUI: React.FC<{ start: number; compact?: boolean }> = ({ start, compact }) => {
  const t = useT();
  const k = (d: number) => interpolate(t, [start + d, start + d + 0.4], [0, 1], clamp);
  return (
    <div style={{ padding: compact ? 12 : 18, display: "flex", flexDirection: "column", gap: compact ? 8 : 12, height: "100%" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}><Spark size={compact ? 20 : 26} rotate={t * 30} /><div style={{ height: 9, width: 70, borderRadius: 5, background: "#14141326" }} /></div>
      <div style={{ alignSelf: "flex-end", height: compact ? 16 : 22, width: `${55 * k(0.3)}%`, borderRadius: 10, background: "#F0E2D8" }} />
      {[0.9, 0.75, 0.85].map((w, i) => <div key={i} style={{ height: compact ? 8 : 10, width: `${w * 100 * k(0.6 + i * 0.2)}%`, borderRadius: 5, background: "#14141320" }} />)}
    </div>
  );
};
const Browser: React.FC<{ start: number }> = ({ start }) => (
  <div style={{ width: 420, height: 270, borderRadius: 16, border: `3px solid ${P.ink}`, background: P.ivory, overflow: "hidden", boxShadow: "0 24px 50px #3B2A1A26" }}>
    <div style={{ height: 36, background: "#EFE8DC", display: "flex", gap: 8, alignItems: "center", padding: "0 14px", borderBottom: `2px solid ${P.ink}` }}>
      {[P.orange, P.kraft, P.sky].map((c) => <div key={c} style={{ width: 12, height: 12, borderRadius: 6, background: c }} />)}
      <div style={{ marginLeft: 12, flex: 1, height: 18, borderRadius: 9, background: P.white, fontSize: 12, color: P.stone, paddingLeft: 10, lineHeight: "18px", fontFamily: mono }}>claude.ai</div>
    </div>
    <MiniUI start={start} />
  </div>
);
const Laptop: React.FC<{ start: number }> = ({ start }) => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
    <div style={{ width: 380, height: 240, borderRadius: "16px 16px 4px 4px", border: `3px solid ${P.ink}`, background: P.ivory, overflow: "hidden", boxShadow: "0 24px 50px #3B2A1A26" }}><MiniUI start={start} /></div>
    <div style={{ width: 470, height: 20, borderRadius: "0 0 16px 16px", background: P.ink }} />
  </div>
);
const Phone: React.FC<{ start: number }> = ({ start }) => (
  <div style={{ width: 150, height: 290, borderRadius: 28, border: `3px solid ${P.ink}`, background: P.ivory, overflow: "hidden", boxShadow: "0 24px 50px #3B2A1A26", paddingTop: 18, position: "relative" }}>
    <div style={{ position: "absolute", top: 8, left: 50, width: 44, height: 8, borderRadius: 4, background: P.ink }} />
    <MiniUI start={start} compact />
  </div>
);

/* 8 · Availability (0:58–1:10) */
export const S08Devices: React.FC = () => {
  const d = [
    { t: at("browser", 58), el: (s: number) => <Browser start={s} />, l: "Browser" },
    { t: at("desktop", 60), el: (s: number) => <Laptop start={s} />, l: "Desktop · Mac & Windows" },
    { t: at("mobile", 62.5), el: (s: number) => <Phone start={s} />, l: "Mobile · iOS & Android" },
  ];
  return (
    <Center gap={64}>
      <Appear at={at("tersedia", 58)}><H size={66}><Em p={useEm(at("tersedia", 58))}>Claude</Em> tersedia di mana saja</H></Appear>
      <div style={{ display: "flex", gap: 90, alignItems: "flex-end" }}>
        {d.map((x, i) => (
          <Appear key={i} at={x.t} y={90} rot={i === 1 ? 0 : i === 0 ? -5 : 5}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 26 }}>
              {x.el(x.t)}
              <div style={{ fontSize: 32, fontWeight: 700 }}>{x.l}</div>
            </div>
          </Appear>
        ))}
      </div>
      <Appear at={at("gratis", 66)} scale>
        <Pill solid color={P.orange} size={36}><Spark size={34} color={P.white} /> Ada paket gratis untuk mulai</Pill>
      </Appear>
    </Center>
  );
};

/* 9 · Control loop (1:10–1:17) */
export const S09Loop: React.FC = () => {
  const t = useT();
  const steps = [
    { t: at("nanya", 73), l: "Lo nanya", i: "user" as IconName, a: -90 },
    { t: at("jawab", 73.9), l: "Claude jawab", i: "chat" as IconName, a: 30 },
    { t: at("menentukan", 75), l: "Lo tentukan langkah berikutnya", i: "task" as IconName, a: 150 },
  ];
  const R = 210, cx = 960, cy = 610;
  const ring = useIn(steps[0].t, 1.2);
  const orb = (t - steps[0].t) * 120 - 90;
  return (
    <>
      <AbsoluteFill style={{ alignItems: "center", paddingTop: 90 }}>
        <Appear at={at("kuncinya", 70)}><H size={76}>Di Claude, <Em p={useEm(at("kuncinya", 70))}>lo yang pegang kendali</Em></H></Appear>
      </AbsoluteFill>
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        <circle cx={cx} cy={cy} r={R} fill="none" stroke="#FAF9F522" strokeWidth={4} />
        <circle cx={cx} cy={cy} r={R} fill="none" stroke={P.orange} strokeWidth={4} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - ring} transform={`rotate(-90 ${cx} ${cy})`} />
        {t > steps[0].t && <circle cx={cx + R * Math.cos((orb * Math.PI) / 180)} cy={cy + R * Math.sin((orb * Math.PI) / 180)} r={14} fill={P.orange} />}
      </svg>
      <div style={{ position: "absolute", left: cx - 70, top: cy - 70 }}><Appear at={steps[0].t} scale><SparkTile size={140} /></Appear></div>
      {steps.map((s, i) => {
        const x = cx + (R + 40) * Math.cos((s.a * Math.PI) / 180);
        const y = cy + (R + 40) * Math.sin((s.a * Math.PI) / 180);
        const on = useOn(s.t, steps[i + 1]?.t ?? Infinity);
        return (
          <div key={i} style={{ position: "absolute", left: x, top: y, transform: `translate(${i === 0 ? "-50%" : i === 1 ? "0%" : "-100%"}, -50%)` }}>
            <Appear at={s.t} scale>
              <div style={{ display: "flex", alignItems: "center", gap: 16, padding: "20px 30px", borderRadius: 20, background: on > 0.5 ? P.orange : "#21201E", border: `2px solid ${on > 0.5 ? P.orange : "#3A3935"}`, fontSize: 34, fontWeight: 750, color: P.ivory, whiteSpace: "nowrap", boxShadow: "0 20px 50px #00000080" }}>
                <Icon name={s.i} size={40} color={on > 0.5 ? P.ink : P.orange} />{s.l}
              </div>
            </Appear>
          </div>
        );
      })}
    </>
  );
};

/* 10 · Claude Code intro (1:17–1:25) */
export const S10CodeIntro: React.FC = () => {
  const t = useT();
  const strike = useIn(at("padahal", 83), 0.5);
  const logoT = at("cloud", 78);
  const sp = springAt(t, logoT, 0.45, 12);
  return (
    <AbsoluteFill>
      <Broll src="code" originX={30} />
      <AbsoluteFill style={{ padding: "0 120px", justifyContent: "center", flexDirection: "column", gap: 36, paddingBottom: 110 }}>
        <SectionTag n="02" name="Claude Code" at={at("sekarang", 77)} />
        <div style={{ opacity: Math.min(1, Math.max(0, (t - logoT) * 4)), transform: `scale(${0.6 + 0.4 * sp}) translateY(${(1 - sp) * 40}px)`, transformOrigin: "left center" }}>
          <CodePixel width={720} />
        </div>
        <Appear at={at("cuma", 80.9)}>
          <div style={{ position: "relative", display: "inline-block", fontFamily: serif, fontSize: 56, fontWeight: 600, color: "#ABA89E", fontStyle: "italic" }}>
            “Cuma AI buat nulis kode”
            <div style={{ position: "absolute", left: -10, top: "54%", height: 7, width: `${strike * 104}%`, background: P.orange, borderRadius: 4, transform: "rotate(-1.5deg)" }} />
          </div>
        </Appear>
        <Appear at={at("jauh", 84)} x={-40} y={0}><div style={{ fontFamily: serif, fontSize: 62, fontWeight: 600, color: P.ivory }}>Jauh lebih dari itu.</div></Appear>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const Step: React.FC<{ icon: IconName; label: string; color: string; at: number; dim?: boolean; first?: boolean }> = ({ icon, label, color, at: s, dim, first }) => {
  const lit = useOn(s);
  return (
    <Appear at={s} x={-40} y={0}>
      {!first && <div style={{ width: 3, height: 14, background: dim ? "#14141322" : `${color}88`, marginLeft: 42 }} />}
      <div style={{ display: "flex", alignItems: "center", gap: 18, padding: "13px 22px", borderRadius: 16, background: dim ? "#14141308" : lit > 0.5 ? P.white : "#FFFFFFAA", border: `1.5px solid ${dim ? "#14141318" : P.sand}`, boxShadow: dim ? "none" : "0 10px 24px #3B2A1A18" }}>
        <div style={{ width: 46, height: 46, borderRadius: 12, background: dim ? "#14141310" : `${color}22`, display: "flex", alignItems: "center", justifyContent: "center" }}><Icon name={icon} color={dim ? "#8D8A80" : color} size={30} /></div>
        <span style={{ fontSize: 30, fontWeight: 650, color: dim ? "#8D8A80" : P.ink }}>{label}</span>
        {!dim && <span style={{ marginLeft: "auto", color: P.green, fontSize: 28, fontWeight: 800, opacity: lit }}>✓</span>}
      </div>
    </Appear>
  );
};

/* 11 · Comparison (1:25–1:47) */
export const S11Compare: React.FC = () => (
  <AbsoluteFill style={{ padding: "70px 120px 0", flexDirection: "column" }}>
    <Appear at={at("kalau", 85)}><H size={60}>Cara kerjanya <Em p={useEm(at("kalau", 85))}>beda</Em></H></Appear>
    <div style={{ display: "flex", gap: 60, marginTop: 34 }}>
      <div style={{ flex: 1 }}>
        <Appear at={at("kalau", 85)}><div style={{ display: "flex", alignItems: "center", gap: 18, marginBottom: 26 }}><SparkTile size={64} /><div style={{ fontSize: 40, fontWeight: 800 }}>Claude <span style={{ color: P.stone, fontWeight: 500 }}>untuk coding</span></div></div></Appear>
        <Step first icon="chat" label="Lo kasih pertanyaan" color={P.stone} dim at={at("memberikan", 88)} />
        <Step icon="file" label="Dapat potongan kode" color={P.stone} dim at={at("mendapatkan", 89)} />
        <Step icon="copy" label="Lo tempel sendiri ke proyek" color={P.stone} dim at={at("lalu", 91)} />
        <Appear at={at("lalu", 91) + 0.6}><div style={{ marginTop: 26, fontFamily: serif, fontStyle: "italic", fontSize: 30, color: P.stone }}>Lo yang jadi “tangan”-nya.</div></Appear>
      </div>
      <Appear at={at("nah", 93.5)}><div style={{ width: 3, height: 660, background: `linear-gradient(${P.orange}00, ${P.orange}, ${P.orange}00)` }} /></Appear>
      <div style={{ flex: 1 }}>
        <Appear at={at("cloud", 94)}><div style={{ display: "flex", alignItems: "center", gap: 18, marginBottom: 26 }}><CodeIcon size={64} /><div style={{ fontSize: 40, fontWeight: 800 }}>Claude Code</div></div></Appear>
        <Step first icon="task" label="Instruksi langsung ke proyek" color={P.orange} at={at("memberikan", 96)} />
        <Step icon="folder" label="Baca struktur folder" color={P.orange} at={at("membaca", 100)} />
        <Step icon="file" label="Pahami hubungan antar file" color={P.orange} at={at("memahami", 101)} />
        <Step icon="code" label="Edit kode" color={P.orange} at={at("mengedit", 103)} />
        <Step icon="terminal" label="Jalankan perintah" color={P.orange} at={at("menjalankan", 104)} />
        <Step icon="git" label="Bantu commit di Git" color={P.orange} at={at("membuat", 106)} />
      </div>
    </div>
  </AbsoluteFill>
);

/* Terminal illustration (Claude Code-style CLI, own drawing) */
const TerminalMock: React.FC<{ start: number; steps: { t: number; l: string }[] }> = ({ start, steps }) => {
  const t = useT();
  const cmd = "tambahkan halaman login ke aplikasi ini";
  const typed = Math.max(0, Math.min(cmd.length, Math.floor((t - start) * 30)));
  return (
    <div style={{ width: 1180, borderRadius: 20, background: "#1A1918", border: "1.5px solid #3A3935", boxShadow: "0 40px 100px #000000AA", overflow: "hidden", position: "relative", fontFamily: mono, color: P.ivory }}>
      <IllustrationTag dark />
      <div style={{ height: 48, background: "#262624", display: "flex", alignItems: "center", gap: 10, padding: "0 20px" }}>
        {["#FF5F57", "#FEBC2E", "#28C840"].map((c) => <div key={c} style={{ width: 13, height: 13, borderRadius: 7, background: c, opacity: 0.85 }} />)}
        <span style={{ marginLeft: 16, fontSize: 19, color: "#8D8A80" }}>~/proyek-saya — claude</span>
      </div>
      <div style={{ padding: "26px 34px", fontSize: 26, lineHeight: 1.65, minHeight: 400 }}>
        <div style={{ border: `2px solid ${P.orange}`, borderRadius: 10, padding: "10px 20px", display: "inline-block", marginBottom: 18 }}>
          <span style={{ color: P.orange }}>✻</span> Welcome to <b>Claude Code</b>
          <div style={{ fontSize: 19, color: "#8D8A80" }}>cwd: ~/proyek-saya</div>
        </div>
        <div><span style={{ color: P.orange }}>&gt; </span>{cmd.slice(0, typed)}<span style={{ opacity: typed < cmd.length || Math.floor(t * 2) % 2 ? 1 : 0, color: P.orange }}>▍</span></div>
        {steps.map((s, i) => {
          const p = useIn(s.t, 0.3);
          const done = t > (steps[i + 1]?.t ?? s.t + 1.2);
          return (
            <div key={i} style={{ opacity: p, color: done ? "#ABA89E" : P.ivory, transform: `translateX(${(1 - p) * -20}px)` }}>
              <span style={{ color: done ? "#5FB98A" : P.orange }}>{done ? "✓" : "⏺"}</span> {s.l}
            </div>
          );
        })}
      </div>
    </div>
  );
};

/* 12 · Agentic coding (1:47–2:00) */
export const S12Agentic: React.FC = () => {
  const t = useT();
  const bigT = at("inilah", 116.5);
  const big = useIn(bigT, 0.6);
  const s0 = at("tugas", 112);
  const sp = springAt(t, bigT, 0.5, 11);
  return (
    <Center gap={36}>
      <Appear at={at("jadi", 107.5)}><H size={60}>Bukan sekadar nulis kode. <Em p={useEm(at("jadi", 107.5))}>Lo kasih tugas.</Em></H></Appear>
      <div style={{ opacity: 1 - big * 0.88, transform: `scale(${1 - big * 0.08})` }}>
        <Appear at={at("lo", 111)} y={60}>
          <TerminalMock
            start={at("lo", 111) + 0.2}
            steps={[
              { t: s0 + 0.6, l: "Membaca struktur proyek" },
              { t: s0 + 1.6, l: "Membuat komponen LoginPage" },
              { t: s0 + 2.6, l: "Mengedit routes dan menjalankan tes" },
              { t: s0 + 3.6, l: "Menyiapkan commit" },
            ]}
          />
        </Appear>
      </div>
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", paddingBottom: 110, pointerEvents: "none" }}>
        <div style={{ opacity: big, transform: `scale(${0.7 + 0.3 * sp})`, display: "flex", alignItems: "center", gap: 40 }}>
          <Spark size={150} rotate={t * 40} />
          <div style={{ fontFamily: serif, fontSize: 150, fontWeight: 600, letterSpacing: -2, color: P.ivory }}>
            Agentic <span style={{ color: P.orange, fontStyle: "italic" }}>coding</span>
          </div>
        </div>
      </AbsoluteFill>
    </Center>
  );
};

/* Mini surface illustrations */
const MiniTerm: React.FC = () => (
  <div style={{ width: 210, height: 130, borderRadius: 12, background: "#1A1918", padding: 14, fontFamily: mono, fontSize: 15, color: P.ivory, lineHeight: 1.6 }}>
    <span style={{ color: P.orange }}>✻</span> claude<br /><span style={{ color: P.orange }}>&gt;</span> fix bug login<br /><span style={{ color: "#5FB98A" }}>✓</span> 3 file diubah
  </div>
);
const MiniEditor: React.FC = () => (
  <div style={{ width: 210, height: 130, borderRadius: 12, background: P.white, border: `2px solid ${P.ink}`, display: "flex", overflow: "hidden" }}>
    <div style={{ width: 120, padding: 10, display: "flex", flexDirection: "column", gap: 7 }}>{[0.8, 0.6, 0.9, 0.5, 0.7].map((w, i) => <div key={i} style={{ height: 7, width: `${w * 100}%`, borderRadius: 4, background: i === 2 ? P.orange : "#14141326" }} />)}</div>
    <div style={{ flex: 1, background: "#F3EEE4", borderLeft: `2px solid ${P.ink}`, padding: 8, display: "flex", flexDirection: "column", gap: 6 }}><Spark size={18} />{[0.9, 0.7, 0.8].map((w, i) => <div key={i} style={{ height: 6, width: `${w * 100}%`, borderRadius: 3, background: "#14141326" }} />)}</div>
  </div>
);
const MiniDesktop: React.FC = () => (
  <div style={{ width: 210, height: 130, borderRadius: 12, background: P.ivory, border: `2px solid ${P.ink}`, overflow: "hidden" }}>
    <div style={{ display: "flex", gap: 6, padding: 8, borderBottom: `2px solid ${P.ink}` }}>
      <div style={{ fontSize: 14, fontWeight: 700, padding: "2px 10px", borderRadius: 8, color: P.stone }}>Chat</div>
      <div style={{ fontSize: 14, fontWeight: 800, padding: "2px 10px", borderRadius: 8, background: P.orange, color: P.white }}>Code</div>
    </div>
    <div style={{ padding: 10, display: "flex", flexDirection: "column", gap: 7 }}>{[0.9, 0.6, 0.75].map((w, i) => <div key={i} style={{ height: 7, width: `${w * 100}%`, borderRadius: 4, background: "#14141326" }} />)}</div>
  </div>
);
const MiniBrowser: React.FC = () => (
  <div style={{ width: 210, height: 130, borderRadius: 12, background: P.white, border: `2px solid ${P.ink}`, overflow: "hidden" }}>
    <div style={{ height: 24, background: "#EFE8DC", borderBottom: `2px solid ${P.ink}`, display: "flex", alignItems: "center", gap: 5, padding: "0 8px" }}>{[P.orange, P.kraft, P.sky].map((c) => <div key={c} style={{ width: 8, height: 8, borderRadius: 4, background: c }} />)}<div style={{ flex: 1, height: 10, borderRadius: 5, background: P.white, marginLeft: 6 }} /></div>
    <div style={{ padding: 10, display: "flex", gap: 8 }}><CodeIcon size={40} style={{ filter: "none" }} /><div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 7 }}>{[0.9, 0.6, 0.8].map((w, i) => <div key={i} style={{ height: 7, width: `${w * 100}%`, borderRadius: 4, background: "#14141326" }} />)}</div></div>
  </div>
);
const MiniPhone: React.FC = () => {
  const t = useT();
  return (
    <div style={{ width: 80, height: 140, borderRadius: 16, background: P.ivory, border: `2px solid ${P.ink}`, padding: 10, display: "flex", flexDirection: "column", gap: 8, alignItems: "center" }}>
      <div style={{ width: 26, height: 5, borderRadius: 3, background: P.ink }} />
      <Spark size={30} rotate={t * 90} />
      <div style={{ width: "100%", height: 8, borderRadius: 4, background: "#14141318", overflow: "hidden" }}><div style={{ height: "100%", width: `${(t * 25) % 100}%`, background: P.orange }} /></div>
      <div style={{ fontSize: 11, fontWeight: 700, color: P.stone }}>berjalan…</div>
    </div>
  );
};

/* 13 · Where to use Claude Code (2:00–2:12) */
export const S13Surfaces: React.FC = () => {
  const items = [
    { t: at("terminal", 120), l: "Terminal", el: <MiniTerm /> },
    { t: at("editor", 122), l: "VS Code & JetBrains", el: <MiniEditor /> },
    { t: at("desktop", 125), l: "Desktop · tab Code", el: <MiniDesktop /> },
    { t: at("browser", 127), l: "Browser", el: <MiniBrowser /> },
    { t: at("dipantau", 129.5), l: "Pantau dari HP", el: <MiniPhone /> },
  ];
  return (
    <Center gap={56}>
      <Appear at={at("cloud", 120)}><div style={{ display: "flex", alignItems: "center", gap: 24 }}><CodeIcon size={84} /><H size={62}>Claude Code bisa dipakai lewat…</H></div></Appear>
      <div style={{ display: "flex", gap: 28 }}>
        {items.map((x, i) => (
          <Appear key={i} at={x.t} y={70} rot={i % 2 ? 4 : -4}>
            <div style={{ width: 300, height: 300, borderRadius: 26, background: P.ivory, border: `1.5px solid ${P.sand}`, boxShadow: "0 24px 50px #3B2A1A1F", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 26, position: "relative" }}>
              <div style={{ position: "absolute", top: 14, left: 16, fontSize: 18, fontWeight: 800, color: P.orange }}>0{i + 1}</div>
              {x.el}
              <div style={{ fontSize: 28, fontWeight: 750, textAlign: "center", padding: "0 14px" }}>{x.l}</div>
            </div>
          </Appear>
        ))}
      </div>
    </Center>
  );
};

/* 14 · Requirements & who (2:12–2:24) */
export const S14Req: React.FC = () => (
  <Center gap={50}>
    <Appear at={at("untuk", 132)}><H size={62}>Untuk menggunakannya, lo butuh…</H></Appear>
    <div style={{ display: "flex", gap: 34, alignItems: "center" }}>
      <Appear at={at("paket", 133.8)} scale rot={-3}>
        <Card accent={P.orange} width={640}>
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}><SparkTile size={70} /><div style={{ fontSize: 24, color: P.stone, fontWeight: 800, letterSpacing: 3 }}>OPSI 1</div></div>
          <div style={{ fontFamily: serif, fontSize: 46, fontWeight: 600, marginTop: 18 }}>Paket Claude berbayar</div>
          <div style={{ fontSize: 28, color: P.stone, marginTop: 8 }}>yang mendukung Claude Code</div>
        </Card>
      </Appear>
      <Appear at={at("atau", 136)} scale><div style={{ width: 90, height: 90, borderRadius: 45, background: P.ink, color: P.ivory, fontSize: 28, fontWeight: 800, display: "flex", alignItems: "center", justifyContent: "center" }}>atau</div></Appear>
      <Appear at={at("akun", 136.3)} scale rot={3}>
        <Card accent={P.ink} width={640}>
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}><div style={{ width: 70, height: 70, borderRadius: 18, background: P.ink, display: "flex", alignItems: "center", justifyContent: "center" }}><Icon name="terminal" size={42} color={P.orange} /></div><div style={{ fontSize: 24, color: P.stone, fontWeight: 800, letterSpacing: 3 }}>OPSI 2</div></div>
          <div style={{ fontFamily: serif, fontSize: 46, fontWeight: 600, marginTop: 18 }}>Akun developer</div>
          <div style={{ fontSize: 28, color: P.stone, marginTop: 8 }}>lewat Anthropic Console</div>
        </Card>
      </Appear>
    </div>
    <div style={{ display: "flex", gap: 22, alignItems: "center", height: 70 }}>
      <Appear at={at("paling", 139.9)}><div style={{ fontSize: 34, fontWeight: 750 }}>Paling cocok buat:</div></Appear>
      <Appear at={at("ngoding", 140.9)} scale><Pill solid color={P.ink} size={30}><Icon name="code" size={30} color={P.orange} /> Ngoding</Pill></Appear>
      <Appear at={at("bikin", 141.6)} scale><Pill solid color={P.ink} size={30}><Icon name="phone" size={30} color={P.orange} /> Bikin aplikasi</Pill></Appear>
      <Appear at={at("website", 143.5)} scale><Pill solid color={P.ink} size={30}><Icon name="globe" size={30} color={P.orange} /> Website</Pill></Appear>
    </div>
  </Center>
);

/* 15 · Claude Duet intro: reactive vs proactive (2:24–2:38) */
export const S15Duet: React.FC = () => {
  const t = useT();
  const pulse = (t * 0.8) % 1;
  const markT = at("cloud", 145.9);
  const sp = springAt(t, markT, 0.5, 10);
  return (
    <AbsoluteFill style={{ padding: "80px 120px", flexDirection: "column", gap: 26 }}>
      <SectionTag n="03" name="Claude Duet" at={at("nah", 144)} />
      <div style={{ display: "flex", alignItems: "center", gap: 36 }}>
        <div style={{ transform: `scale(${sp}) rotate(${(1 - sp) * -120}deg)` }}><DuetMark size={130} /></div>
        <Appear at={markT} x={-40} y={0}><H size={112}>Claude Duet</H></Appear>
      </div>
      <Appear at={at("konsepnya", 147)}><div style={{ fontFamily: serif, fontStyle: "italic", fontSize: 40, color: "#3A1D10", fontWeight: 500 }}>Konsepnya beda dari dua produk sebelumnya</div></Appear>
      <div style={{ display: "flex", gap: 50, marginTop: 24 }}>
        <Appear at={at("kalau", 149.5)} y={60} rot={-2}>
          <Card width={790} style={{ height: 320 }}>
            <div style={{ fontSize: 24, color: P.stone, fontWeight: 800, letterSpacing: 3 }}>CLAUDE & CLAUDE CODE</div>
            <div style={{ fontFamily: serif, fontSize: 48, fontWeight: 600, marginTop: 14 }}>Bekerja setelah diberi instruksi</div>
            <div style={{ display: "flex", gap: 16, alignItems: "center", marginTop: 34, fontSize: 30, fontWeight: 650, color: P.stone }}>
              <Pill color={P.stone} size={26}><Icon name="user" color={P.stone} size={30} /> Instruksi</Pill> → <Pill color={P.stone} size={26}><Icon name="task" color={P.stone} size={30} /> Kerja</Pill>
            </div>
          </Card>
        </Appear>
        <Appear at={at("cloud", 154)} y={60} rot={2}>
          <Card width={790} dark style={{ height: 320 }}>
            <div style={{ fontSize: 24, color: P.orange, fontWeight: 800, letterSpacing: 3 }}>CLAUDE DUET</div>
            <div style={{ fontFamily: serif, fontSize: 48, fontWeight: 600, marginTop: 14 }}>Agen proaktif untuk pekerjaan</div>
            <div style={{ display: "flex", gap: 22, alignItems: "center", marginTop: 30, fontSize: 30, fontWeight: 650, color: "#D8D4C8" }}>
              <div style={{ position: "relative", width: 64, height: 64 }}>
                <div style={{ position: "absolute", inset: 0, borderRadius: 32, border: `3px solid ${P.orange}`, transform: `scale(${0.5 + pulse})`, opacity: 1 - pulse }} />
                <div style={{ position: "absolute", left: 22, top: 22, width: 20, height: 20, borderRadius: 10, background: P.orange }} />
              </div>
              Memantau → memulai sendiri
            </div>
          </Card>
        </Appear>
      </div>
    </AbsoluteFill>
  );
};

/* 16 · Connect tools (2:38–2:49) */
export const S16Connect: React.FC = () => {
  const t = useT();
  const eT = at("email", 162), cT = at("kalender", 162.5), watch = at("memantau", 165);
  const ring = ((t - watch) % 1.6) / 1.6;
  const line = (start: number) => interpolate(t, [start, start + 0.5], [0, 1], clamp);
  // data packets travel from each tool into Duet
  const packets = (dir: 1 | -1, start: number) =>
    t > start + 0.5
      ? [0, 0.33, 0.66].map((o, i) => {
          const k = (t * 0.9 + o) % 1;
          return <circle key={i} cx={650 - dir * 420 * (1 - k)} cy={260} r={9} fill={P.orange} opacity={Math.sin(k * Math.PI)} />;
        })
      : null;
  return (
    <Center gap={36}>
      <Appear at={at("caranya", 158)}><H size={62}>Hubungkan Duet dengan <Em p={useEm(at("caranya", 158))}>tools kerja</Em></H></Appear>
      <div style={{ position: "relative", width: 1300, height: 520 }}>
        <svg width={1300} height={520} style={{ position: "absolute", inset: 0 }}>
          <line x1={650} y1={260} x2={650 - 420 * line(eT)} y2={260} stroke={P.ink} strokeWidth={4} strokeDasharray="12 12" strokeDashoffset={-t * 40} />
          <line x1={650} y1={260} x2={650 + 420 * line(cT)} y2={260} stroke={P.ink} strokeWidth={4} strokeDasharray="12 12" strokeDashoffset={-t * 40} />
          {packets(1, eT)}
          {packets(-1, cT)}
          {t > watch && [0, 0.5].map((o) => { const r = (ring + o) % 1; return <circle key={o} cx={650} cy={260} r={130 + r * 200} fill="none" stroke={P.orange} strokeWidth={3} opacity={1 - r} />; })}
        </svg>
        <div style={{ position: "absolute", left: 650 - 130, top: 260 - 130, width: 260, height: 260, borderRadius: 130, background: P.ink, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10, boxShadow: "0 30px 60px #3B2A1A44" }}>
          <DuetMark size={110} />
          <div style={{ fontSize: 34, fontWeight: 800, color: P.ivory }}>Duet</div>
        </div>
        {[{ x: 120, t: eT, l: "Email", i: "mail" as IconName, n: 3, d: 0.3 }, { x: 1180, t: cT, l: "Kalender", i: "calendar" as IconName, n: 2, d: 0.8 }].map((n) => (
          <div key={n.l} style={{ position: "absolute", left: n.x - 115, top: 260 - 115 }}>
            <Appear at={n.t} scale>
              <div style={{ width: 230, height: 230, borderRadius: 30, background: P.white, border: `2px solid ${P.sand}`, boxShadow: "0 24px 50px #3B2A1A26", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 16, position: "relative" }}>
                <Icon name={n.i} size={80} color={P.orange} />
                <div style={{ fontSize: 32, fontWeight: 750 }}>{n.l}</div>
                {t > watch && <div style={{ position: "absolute", top: -12, right: -12, width: 44, height: 44, borderRadius: 22, background: P.orange, color: P.white, fontWeight: 800, fontSize: 22, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${springAt(t, watch + n.d)})` }}>{n.n}</div>}
              </div>
            </Appear>
          </div>
        ))}
      </div>
      <Appear at={watch}><div style={{ fontSize: 36, fontWeight: 650, color: P.stone }}>Memantau konteks · menindaklanjuti yang perlu diperhatikan</div></Appear>
    </Center>
  );
};

/* 17 · A day with Duet (2:49–3:09) */
export const S17Day: React.FC = () => {
  const t = useT();
  const cols = [
    { h: "Pagi", i: "sun" as IconName, clock: "07.00", t: at("pagi", 170), items: [{ t: at("ringkasan", 171), l: "Ringkasan prioritas hari ini", i: "task" as IconName }, { t: at("kabar", 173), l: "Kabar yang masuk", i: "mail" as IconName }, { t: at("persiapan", 174), l: "Persiapan meeting", i: "calendar" as IconName }] },
    { h: "Siang", i: "bolt" as IconName, clock: "12.30", t: at("tengah", 176), items: [{ t: at("medesak", 179), l: "Mana yang mendesak", i: "bolt" as IconName }, { t: at("menunggu", 180.5), l: "Mana yang bisa menunggu", i: "calendar" as IconName }] },
    { h: "Draft siap cek", i: "file" as IconName, clock: "16.00", t: at("draft", 182), items: [{ t: at("usulan", 183), l: "Usulan jadwal di kalender", i: "calendar" as IconName }, { t: at("slide", 185), l: "Slide presentasi", i: "chart" as IconName }, { t: at("prototipe", 186), l: "Prototipe website", i: "globe" as IconName }] },
  ];
  const cur = cols.filter((c) => t >= c.t).length - 1;
  return (
    <AbsoluteFill style={{ padding: "70px 110px", flexDirection: "column", gap: 30 }}>
      <Appear at={at("misalnya", 169)}><H size={60}>Contohnya, <Em p={useEm(at("misalnya", 169))}>dalam satu hari</Em></H></Appear>
      <div style={{ display: "flex", gap: 34 }}>
        {cols.map((c, i) => (
          <Appear key={i} at={c.t} y={80} style={{ flex: 1 }}>
            <div style={{ borderRadius: 28, background: i === cur ? P.ink : P.ivory, color: i === cur ? P.ivory : P.ink, border: `1.5px solid ${i === cur ? P.ink : P.sand}`, boxShadow: "0 24px 50px #3B2A1A22", padding: 34, height: 600 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <div style={{ width: 64, height: 64, borderRadius: 18, background: `${P.orange}26`, display: "flex", alignItems: "center", justifyContent: "center" }}><Icon name={c.i} size={40} color={P.orange} /></div>
                <div style={{ fontFamily: serif, fontSize: 42, fontWeight: 600, flex: 1 }}>{c.h}</div>
                <div style={{ fontFamily: mono, fontSize: 24, color: P.orange, fontWeight: 600 }}>{c.clock}</div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 18, marginTop: 30 }}>
                {c.items.map((it, j) => (
                  <Appear key={j} at={it.t} x={-40} y={0}>
                    <div style={{ padding: "18px 20px", borderRadius: 16, background: i === cur ? "#2A2927" : P.white, border: `1px solid ${i === cur ? "#3A3935" : P.sand}`, fontSize: 29, fontWeight: 650, display: "flex", gap: 14, alignItems: "center" }}>
                      <Icon name={it.i} size={34} color={P.orange} />
                      <span style={{ flex: 1 }}>{it.l}</span>
                      <span style={{ color: "#5FB98A", fontWeight: 800, transform: `scale(${springAt(t, it.t + 0.6)})` }}>✓</span>
                    </div>
                  </Appear>
                ))}
              </div>
            </div>
          </Appear>
        ))}
      </div>
    </AbsoluteFill>
  );
};

/* 18 · Its own cloud computer (3:09–3:21) */
const CloudPC: React.FC<{ start: number }> = ({ start }) => {
  const t = useT();
  const sp = springAt(t, start, 0.6, 9);
  const bob = 10 * Math.sin(t * 1.5);
  return (
    <div style={{ position: "absolute", left: 1120, top: 110, width: 700, height: 500, transform: `scale(${sp}) translateY(${bob}px)`, transformOrigin: "50% 60%" }}>
      <svg width={700} height={420} viewBox="0 0 700 420" style={{ position: "absolute", top: 0 }}>
        <path d="M150 360 a110 110 0 0 1 20 -218 a150 150 0 0 1 280 -40 a120 120 0 0 1 150 120 a100 100 0 0 1 -30 138 z" fill="#262624" stroke="#3A3935" strokeWidth={3} />
      </svg>
      <div style={{ position: "absolute", left: 175, top: 120, width: 360, height: 220, borderRadius: 14, background: P.ivory, overflow: "hidden", boxShadow: "0 20px 40px #00000080" }}>
        <div style={{ height: 30, background: "#EFE8DC", display: "flex", alignItems: "center", gap: 6, padding: "0 10px" }}>{[P.orange, P.kraft, P.sky].map((c) => <div key={c} style={{ width: 10, height: 10, borderRadius: 5, background: c }} />)}</div>
        <div style={{ padding: 16, display: "flex", gap: 14 }}>
          <DuetMark size={60} />
          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 9 }}>{[0.9, 0.7, 0.85, 0.6].map((w, i) => <div key={i} style={{ height: 10, width: `${w * 100 * (0.3 + 0.7 * ((t * 0.5 + i * 0.2) % 1))}%`, borderRadius: 5, background: i === 0 ? P.orange : "#14141326" }} />)}</div>
        </div>
      </div>
      <div style={{ position: "absolute", left: 60, top: 410, display: "flex", alignItems: "center", gap: 16, color: "#ABA89E", fontSize: 26, fontWeight: 650, whiteSpace: "nowrap" }}>
        <Icon name="laptop" size={48} color="#6B6862" /> Laptop: <span style={{ color: P.orange }}>mati</span> · Duet: <span style={{ color: "#5FB98A" }}>tetap jalan</span>
      </div>
    </div>
  );
};
export const S18Cloud: React.FC = () => (
  <AbsoluteFill>
    <CloudPC start={at("komputer", 192)} />
    <AbsoluteFill style={{ padding: "0 120px", justifyContent: "center", flexDirection: "column", gap: 30, paddingBottom: 110 }}>
      <Appear at={at("yang", 189)}><Eyebrow>Yang bikin Duet menarik</Eyebrow></Appear>
      <Appear at={at("komputer", 192)}><H size={76} style={{ maxWidth: 980 }}>Punya komputer & browser sendiri <Em p={useEm(at("komputer", 192))}>di cloud</Em></H></Appear>
      <Chip at={at("meskipun", 196.8)} icon="cloud">Tetap jalan meski laptop lo mati</Chip>
      <Chip at={at("tidak", 199.4)} icon="user">…atau lo lagi tidak di depan komputer</Chip>
    </AbsoluteFill>
  </AbsoluteFill>
);

/* 19 · You stay in control (3:21–3:42) */
export const S19Control: React.FC = () => {
  const t = useT();
  const press = at("konfirmasi", 209.5) + 0.4;
  const pressed = t > press;
  const tasks = useIn(at("sementara", 211), 0.5);
  const cx = interpolate(t, [press - 1.2, press - 0.05], [560, 110], { ...clamp, easing: ease });
  const cy = interpolate(t, [press - 1.2, press - 0.05], [180, 34], { ...clamp, easing: ease });
  const b = interpolate(t, [press, press + 0.5], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ padding: "70px 110px", flexDirection: "column", gap: 34 }}>
      <Appear at={at("tapi", 201)}><H size={64}>Bukan berarti <Em p={useEm(at("tapi", 201))}>tanpa kendali</Em></H></Appear>
      <div style={{ display: "flex", gap: 46, alignItems: "flex-start" }}>
        <Appear at={at("tindakan", 205)} y={60} rot={-2}>
          <div style={{ width: 820, borderRadius: 28, background: P.white, border: `1.5px solid ${P.sand}`, padding: 40, position: "relative", boxShadow: "0 40px 90px #3B2A1A2E" }}>
            <IllustrationTag />
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}><DuetMark size={54} /><div style={{ fontSize: 24, color: P.orangeDeep, fontWeight: 800, letterSpacing: 3 }}>BUTUH KONFIRMASI</div></div>
            <div style={{ fontFamily: serif, fontSize: 44, fontWeight: 600, marginTop: 18 }}>Kirim email ke klien?</div>
            <div style={{ fontSize: 28, color: P.stone, marginTop: 10 }}>Draft balasan soal jadwal meeting minggu depan</div>
            <Appear at={at("pembelian", 207.9)}><div style={{ fontSize: 25, color: P.stone, marginTop: 16, display: "flex", gap: 10, alignItems: "center" }}><Icon name="lock" size={28} color={P.orange} /> Juga berlaku untuk tindakan penting lain, seperti pembelian</div></Appear>
            <div style={{ display: "flex", gap: 20, marginTop: 30, position: "relative" }}>
              <div style={{ position: "relative" }}>
                {b > 0 && b < 1 && <div style={{ position: "absolute", left: "50%", top: "50%", width: 260 * b, height: 260 * b, marginLeft: -130 * b, marginTop: -130 * b, borderRadius: "50%", border: `4px solid ${P.green}`, opacity: 1 - b }} />}
                <div style={{ padding: "16px 34px", borderRadius: 14, background: pressed ? P.green : P.orange, color: P.white, fontSize: 30, fontWeight: 800, transform: `scale(${pressed && t < press + 0.18 ? 0.93 : 1})` }}>{pressed ? "✓ Disetujui" : "Setujui"}</div>
              </div>
              <div style={{ padding: "16px 34px", borderRadius: 14, border: `2px solid ${P.sand}`, fontSize: 30, fontWeight: 650, color: P.stone }}>Tolak</div>
              <div style={{ position: "absolute", left: cx, top: cy, opacity: interpolate(t, [press - 1.3, press - 1.1, press + 0.8, press + 1.1], [0, 1, 1, 0], clamp), transform: `scale(${pressed && t < press + 0.15 ? 0.85 : 1})` }}><Cursor /></div>
            </div>
          </div>
        </Appear>
        <div style={{ opacity: tasks, transform: `translateY(${(1 - tasks) * 50}px) rotate(${(1 - tasks) * 3}deg)`, width: 760, borderRadius: 28, background: P.ink, color: P.ivory, padding: 40, boxShadow: "0 40px 90px #3B2A1A33" }}>
          <div style={{ fontSize: 24, color: P.orange, fontWeight: 800, letterSpacing: 3 }}>TUGAS TERJADWAL</div>
          {["07.00 · Ringkasan pagi", "12.00 · Cek email penting", "16.30 · Rangkum meeting"].map((l, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 22, fontSize: 32, fontWeight: 650, opacity: useIn(at("sementara", 211) + 0.3 + i * 0.3) }}>
              <Icon name="calendar" size={36} color={P.orange} /> {l}
            </div>
          ))}
          <div style={{ fontSize: 25, color: "#ABA89E", marginTop: 24 }}>Berjalan sesuai instruksi yang lo berikan</div>
        </div>
      </div>
      <Appear at={at("tetap", 216.9)}><div style={{ fontFamily: serif, fontSize: 46, fontWeight: 600 }}>Lo tetap pegang kendali, <span style={{ color: P.orangeDeep, fontStyle: "italic" }}>Duet memastikan kerjaan jalan.</span></div></Appear>
    </AbsoluteFill>
  );
};

/* 20a · Availability (3:42–3:57) */
export const S20Avail: React.FC = () => {
  const t = useT();
  const plats = [{ l: "iOS", i: "phone" as IconName, t: at("ios", 224) }, { l: "Android", i: "phone" as IconName, t: at("android", 225) }, { l: "Mac", i: "laptop" as IconName, t: at("mac", 226) }, { l: "Web", i: "globe" as IconName, t: at("web", 226.4) }];
  const plans = [{ l: "Pro", t: at("pro", 231.5) }, { l: "Max", t: at("max", 232) }, { l: "Ultra", t: at("ultra", 233) }, { l: "Team", t: at("tim", 233.5) }];
  const nT = at("150", 234.5);
  const n = Math.round(interpolate(t, [nT, nT + 1.2], [0, 150], { ...clamp, easing: ease }));
  const stampT = at("keluar", 229);
  const stamp = springAt(t, stampT, 0.45, 14);
  return (
    <AbsoluteFill style={{ padding: "0 110px 110px", justifyContent: "center", flexDirection: "column", gap: 44 }}>
      <Appear at={at("cloud", 222)}><div style={{ display: "flex", alignItems: "center", gap: 22 }}><DuetMark size={80} /><H size={64}>Claude Duet · aplikasi terpisah</H></div></Appear>
      <div style={{ display: "flex", gap: 22 }}>
        {plats.map((p) => <Appear key={p.l} at={p.t} scale y={40}><Pill solid color={P.ink} size={34}><Icon name={p.i} size={34} color={P.orange} />{p.l}</Pill></Appear>)}
      </div>
      <Appear at={at("per", 227)}>
        <div style={{ display: "flex", alignItems: "center", gap: 30 }}>
          <span style={{ fontSize: 30, color: P.stone, fontWeight: 800, letterSpacing: 2 }}>PER DESEMBER 2026</span>
          <div style={{ opacity: t >= stampT ? Math.min(1, stamp * 2) : 0, transform: `scale(${2 - Math.min(stamp, 1.15)}) rotate(-3deg)`, border: `5px solid ${P.orangeDeep}`, color: P.orangeDeep, borderRadius: 14, padding: "8px 24px", fontSize: 44, fontWeight: 800, letterSpacing: 1 }}>Sudah keluar dari masa uji coba</div>
        </div>
      </Appear>
      <div style={{ display: "flex", gap: 70, alignItems: "center" }}>
        <div>
          <Appear at={at("pelanggan", 231)}><div style={{ fontSize: 30, color: P.stone, fontWeight: 700, marginBottom: 18 }}>Bisa dipakai pelanggan</div></Appear>
          <div style={{ display: "flex", gap: 18 }}>
            {plans.map((p, i) => (
              <Appear key={p.l} at={p.t} scale y={50}>
                <div style={{ width: 180, padding: "24px 0", textAlign: "center", borderRadius: 20, background: i === 0 ? P.white : P.ivory, border: `2px solid ${P.sand}`, boxShadow: "0 16px 34px #3B2A1A1F", fontFamily: serif, fontSize: 44, fontWeight: 600 }}>{p.l}</div>
              </Appear>
            ))}
          </div>
        </div>
        <Appear at={nT} scale>
          <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
            <div style={{ transform: `rotate(${t * 30}deg)` }}><Icon name="globe" size={110} color={P.orange} stroke={1.8} /></div>
            <div>
              <div style={{ fontFamily: serif, fontSize: 120, fontWeight: 600, color: P.orangeDeep, letterSpacing: -2, lineHeight: 1 }}>{n}+</div>
              <div style={{ fontSize: 34, fontWeight: 700, color: P.stone }}>negara</div>
            </div>
          </div>
        </Appear>
      </div>
    </AbsoluteFill>
  );
};

/* 20b · Billing country & shared quota (3:57–4:08) */
export const S20Quota: React.FC = () => {
  const t = useT();
  const qT = at("penggunaan", 244);
  const fill = interpolate(t, [qT, qT + 3], [0, 1], clamp);
  const segs = [{ c: P.orange, w: 0.38, p: PROD[0] }, { c: P.ink, w: 0.34, p: PROD[1] }, { c: P.sky, w: 0.18, p: PROD[2] }];
  return (
    <Center gap={56}>
      <Appear at={at("tapi", 236.5)} y={50}>
        <Card accent={P.orange} width={1340}>
          <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
            <div style={{ width: 96, height: 96, borderRadius: 26, background: `${P.orange}22`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><Icon name="globe" size={60} color={P.orange} /></div>
            <div>
              <div style={{ fontFamily: serif, fontSize: 46, fontWeight: 600 }}>Ketersediaan tergantung negara penagihan akun lo</div>
              <Appear at={at("cek", 241)}><div style={{ fontSize: 30, color: P.orangeDeep, marginTop: 10, fontWeight: 700 }}>→ Cek dulu halaman harga Claude sebelum berlangganan</div></Appear>
            </div>
          </div>
        </Card>
      </Appear>
      <Appear at={at("satu", 243.3)}>
        <div style={{ width: 1340 }}>
          <div style={{ fontFamily: serif, fontSize: 44, fontWeight: 600, marginBottom: 20 }}>Satu kuota, <Em p={useEm(at("satu", 243.3))}>dipakai bersama</Em></div>
          <div style={{ height: 56, borderRadius: 28, background: "#1414130F", overflow: "hidden", display: "flex", border: `2px solid ${P.sand}` }}>
            {segs.map((s, i) => <div key={i} style={{ width: `${s.w * 100 * Math.min(1, Math.max(0, fill * 3 - i))}%`, background: s.c }} />)}
          </div>
          <div style={{ display: "flex", gap: 40, marginTop: 22 }}>
            {segs.map((s) => <div key={s.p.name} style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 30, fontWeight: 700 }}>{s.p.mark(48)}{s.p.name}</div>)}
          </div>
        </div>
      </Appear>
    </Center>
  );
};

/* 21 · Recap (4:08–4:39) */
export const S21Recap: React.FC = () => {
  const t = useT();
  const s = useS();
  const on = [at("cloud", 251.8), at("cloud", 260.5), at("sedangkan", 267.6)];
  const notes = [
    [{ t: at("berdiskusi", 254.9), l: "Diskusi" }, { t: at("mencari", 255.8), l: "Cari ide" }, { t: at("belajar", 257), l: "Belajar" }, { t: at("menyelesaikan", 258), l: "Selesaikan persoalan" }],
    [{ t: at("instruksi", 263.8), l: "Lo kasih instruksi" }, { t: at("bekerja", 265.3), l: "Kerja langsung di proyek" }],
    [{ t: at("memantau", 271.8), l: "Memantau pekerjaan" }, { t: at("menemukan", 273.3), l: "Temukan yang perlu ditindaklanjuti" }, { t: at("inisiatif", 276.2), l: "Ambil inisiatif" }],
  ];
  return (
    <Center gap={46}>
      <Appear at={at("gampangnya", 250.5)}><H size={70}>Gampangnya <Em p={useEm(at("gampangnya", 250.5))}>begini</Em></H></Appear>
      <div style={{ display: "flex", gap: 34 }}>
        {PROD.map((p, i) => {
          const active = t >= on[i] && (i === 2 || t < on[i + 1]);
          const seen = t >= on[i];
          const liftIn = useIn(on[i], 0.4);
          const lift = active ? liftIn : 0;
          return (
            <Appear key={p.name} at={on[i]} y={80} rot={i === 0 ? -4 : i === 2 ? 4 : 0}>
              <Card accent={acc(p, s)} width={530} dark={active && i === 1} style={{ opacity: active ? 1 : seen ? 0.55 : 0, height: 500, transform: `translateY(${-lift * 20}px) scale(${1 + lift * 0.02})` }}>
                <div style={{ display: "flex", alignItems: "center", gap: 18 }}>{p.mark(72)}<div style={{ fontSize: 30, fontWeight: 800 }}>{p.name}</div></div>
                <div style={{ fontFamily: serif, fontSize: 54, fontWeight: 600, marginTop: 24, lineHeight: 1.05 }}>{p.role}</div>
                <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 26 }}>
                  {notes[i].map((n, j) => (
                    <Appear key={j} at={n.t} x={-30} y={0}>
                      <div style={{ fontSize: 28, fontWeight: 600, display: "flex", gap: 12, alignItems: "center", opacity: 0.85 }}><Icon name="check" size={28} color={P.orange} stroke={3} />{n.l}</div>
                    </Appear>
                  ))}
                </div>
              </Card>
            </Appear>
          );
        })}
      </div>
    </Center>
  );
};

/* 22 · They complement each other (4:39–4:53) */
export const S22Together: React.FC = () => {
  const t = useT();
  const arrowT = at("duet", 289.6);
  const a = interpolate(t, [arrowT, arrowT + 0.8], [0, 1], { ...clamp, easing: ease });
  const node = (x: number, y: number, p: Prod, start: number) => (
    <div style={{ position: "absolute", left: x - 190, top: y - 75 }}>
      <Appear at={start} scale>
        <div style={{ width: 380, height: 150, borderRadius: 28, background: "#21201E", border: `2px solid ${p.accent === P.ink ? "#5A5853" : p.accent}`, display: "flex", alignItems: "center", justifyContent: "center", gap: 20, fontSize: 38, fontWeight: 800, color: P.ivory, boxShadow: "0 24px 60px #00000099" }}>
          {p.mark(78)}{p.name}
        </div>
      </Appear>
    </div>
  );
  return (
    <Center gap={30}>
      <Appear at={at("ketiganya", 279.8)}><H size={68}>Ketiganya <Em p={useEm(at("ketiganya", 279.8))}>saling melengkapi</Em></H></Appear>
      <div style={{ position: "relative", width: 1300, height: 470 }}>
        <svg width={1300} height={470} style={{ position: "absolute", inset: 0 }}>
          <line x1={650} y1={90} x2={270} y2={370} stroke="#FAF9F533" strokeWidth={3} strokeDasharray="10 10" strokeDashoffset={-t * 30} />
          <line x1={650} y1={90} x2={1030} y2={370} stroke="#FAF9F533" strokeWidth={3} strokeDasharray="10 10" strokeDashoffset={-t * 30} />
          <line x1={460} y1={370} x2={460 + 380 * a} y2={370} stroke={P.orange} strokeWidth={6} strokeLinecap="round" />
          {a > 0.95 && <polygon points="852,370 828,356 828,384" fill={P.orange} />}
        </svg>
        {node(650, 90, PROD[0], at("ketiganya", 279.8))}
        {node(1030, 370, PROD[1], at("cloud", 285))}
        {node(270, 370, PROD[2], at("duet", 285.9))}
        <div style={{ position: "absolute", left: 450, top: 400, width: 400, textAlign: "center", fontFamily: serif, fontStyle: "italic", fontSize: 30, color: P.orange, opacity: a }}>mengoordinasikan sesi</div>
      </div>
      <Appear at={at("paket", 282)}><div style={{ fontSize: 30, color: "#D8D4C8", fontWeight: 600, textAlign: "center", maxWidth: 1500 }}>Paket berbayar yang memenuhi syarat: akses Claude Code & Duet <span style={{ color: "#8D8A80" }}>(selama Duet tersedia di negara penagihan lo)</span></div></Appear>
    </Center>
  );
};

/* 23 · Which one fits (4:53–5:29) */
const SceneWindow: React.FC<{ start: number; end: number; children: React.ReactNode }> = ({ start, end, children }) => (
  <SceneCtx.Provider value={{ start, end }}>{children}</SceneCtx.Provider>
);
export const S23Fit: React.FC = () => {
  const t = useT();
  const p = [
    { start: at("kalau", 297), img: "student", paper: P.orange, who: "Belajar, menulis, analisis dokumen, cari ide", pick: PROD[0], extra: { t: at("bahkan", 304.8), l: "Bisa mulai dari versi gratis" } },
    { start: at("kalau", 307.9), img: "devs", paper: P.kraft, who: "Developer, programmer, belajar bikin aplikasi & website", pick: PROD[1], extra: null },
    { start: at("sementara", 316.6), img: "planner", paper: P.sky, who: "Email, meeting, dokumen, tugas administratif", pick: PROD[2], extra: { t: at("proaktif", 327), l: "Bekerja lebih proaktif" } },
  ];
  const idx = t >= p[2].start ? 2 : t >= p[1].start ? 1 : t >= p[0].start ? 0 : -1;
  const emFit = useEm(at("terus", 293));
  if (idx < 0) {
    return <Center><Appear at={at("terus", 293)}><H size={90} style={{ textAlign: "center" }}>Jadi, mana yang <Em p={emFit}>paling cocok</Em><br />buat lo?</H></Appear></Center>;
  }
  const cur = p[idx];
  const end = idx < 2 ? p[idx + 1].start : at("jadi", 328.5);
  return (
    <AbsoluteFill key={cur.img}>
      <SceneWindow start={cur.start} end={end}>
        <Collage src={cur.img} start={cur.start} x={1030} y={190} w={760} tilt={idx === 1 ? 3 : -3} paper={cur.paper} sticker={cur.pick.mark(150)} />
      </SceneWindow>
      <AbsoluteFill style={{ padding: "0 120px", justifyContent: "center", flexDirection: "column", gap: 30, paddingBottom: 110 }}>
        <Appear at={cur.start}><Eyebrow>Kalau kebutuhan lo</Eyebrow></Appear>
        <Appear at={cur.start + 0.15}><H size={62} style={{ maxWidth: 860 }}>{cur.who}</H></Appear>
        <Appear at={cur.start + 1.1} x={-60} y={0}>
          <div style={{ display: "flex", alignItems: "center", gap: 22, marginTop: 6 }}>
            <span style={{ fontSize: 44, color: P.orange, fontWeight: 800 }}>→</span>
            <div style={{ display: "flex", alignItems: "center", gap: 18, padding: "16px 30px 16px 16px", borderRadius: 22, background: P.ink, color: P.ivory, fontSize: 46, fontWeight: 800, boxShadow: "0 20px 44px #3B2A1A33" }}>
              {cur.pick.mark(70)}{cur.pick.name}
            </div>
          </div>
        </Appear>
        {cur.extra && <Chip at={cur.extra.t} icon="task">{cur.extra.l}</Chip>}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* 24 · Statement (5:29–5:35) */
export const S24Statement: React.FC = () => {
  const t = useT();
  return (
    <>
      <div style={{ position: "absolute", right: -160, top: -120, opacity: 0.2 }}><Spark size={760} color={P.ink} rotate={t * 10} /></div>
      <Center gap={30}>
        <Appear at={at("nggak", 330)}><H size={92} style={{ textAlign: "center" }}>Nggak harus pakai <Em p={useEm(at("nggak", 330))}>ketiganya</Em> sekaligus.</H></Appear>
        <Appear at={at("pilih", 332)}><div style={{ fontSize: 44, fontWeight: 700, color: "#3A1D10" }}>Pilih berdasarkan pekerjaan yang ingin lo selesaikan.</div></Appear>
      </Center>
    </>
  );
};

/* 25 · Outro (5:35–5:54) */
export const OUTRO_CLICKS = () => {
  const likeT = at("like", 346.4), subT = at("subscribe", 347);
  return [likeT + 0.1, subT + 0.1, subT + 1.0];
};
export const S25Outro: React.FC = () => {
  const t = useT();
  const cta = at("kalau", 339.5);
  const sub = at("jangan", 345.8);
  const names = [at("cloud", 336.8), at("cloud", 337.4), at("cloud", 338.5)];
  const emOutro = useEm(at("itu", 335));
  if (t < cta) {
    return (
      <Center gap={50}>
        <Appear at={at("itu", 335)}><H size={70}>Itu dia <Em p={emOutro}>perbedaannya</Em></H></Appear>
        <div style={{ display: "flex", gap: 36 }}>
          {PROD.map((p, i) => (
            <Appear key={p.name} at={names[i]} scale y={60}>
              <div style={{ display: "flex", alignItems: "center", gap: 20, padding: "22px 36px 22px 22px", borderRadius: 26, background: P.white, border: `2px solid ${P.sand}`, boxShadow: "0 24px 50px #3B2A1A22", fontSize: 46, fontWeight: 800 }}>
                {p.mark(80)}{p.name}
              </div>
            </Appear>
          ))}
        </div>
      </Center>
    );
  }
  if (t < sub) {
    const dots = Math.floor(t * 3) % 4;
    return (
      <Center gap={36}>
        <Appear at={cta} scale>
          <div style={{ position: "relative", width: 640, height: 200 }}>
            <div style={{ position: "absolute", left: 0, top: 0, padding: "22px 30px", borderRadius: "28px 28px 28px 6px", background: P.white, border: `2px solid ${P.sand}`, boxShadow: "0 24px 50px #3B2A1A22", display: "flex", gap: 16, alignItems: "center" }}>
              <NYLAvatar size={64} /><div style={{ fontSize: 28, fontWeight: 650, width: 380 }}>Paling sering gue pakai buat{".".repeat(dots)}</div>
            </div>
            <div style={{ position: "absolute", right: 0, bottom: 0, padding: "16px 26px", borderRadius: "24px 24px 6px 24px", background: P.orange, color: P.white, fontSize: 28, fontWeight: 800, transform: `scale(${springAt(t, cta + 0.8)})` }}>Tulis komentar</div>
          </div>
        </Appear>
        <Appear at={cta + 0.2}><H size={74}>Udah pernah coba salah satunya?</H></Appear>
        <Appear at={at("cerita", 342)}><div style={{ fontSize: 40, fontWeight: 700, color: P.orangeDeep }}>Cerita di kolom komentar: paling sering lo pakai buat apa?</div></Appear>
      </Center>
    );
  }
  // end screen: like → subscribe → bell, clicked by a cursor
  const [likeC, subC, bellC] = OUTRO_CLICKS();
  const liked = t >= likeC, subbed = t >= subC, belled = t >= bellC;
  const keys = [likeC - 0.7, likeC, subC, bellC, bellC + 1.1];
  const cx = interpolate(t, keys, [1500, 610, 905, 1245, 1600], { ...clamp, easing: ease });
  const cy = interpolate(t, keys, [900, 640, 640, 640, 950], { ...clamp, easing: ease });
  const press = (tc: number) => (t >= tc && t < tc + 0.16 ? 0.9 : 1);
  const ring = belled ? Math.sin((t - bellC) * 30) * 22 * Math.exp(-(t - bellC) * 2.5) : 0;
  const burst = (tc: number, c: string) => {
    const k = interpolate(t, [tc, tc + 0.5], [0, 1], clamp);
    return k > 0 && k < 1 ? <div style={{ position: "absolute", left: "50%", top: "50%", width: 320 * k, height: 320 * k, marginLeft: -160 * k, marginTop: -160 * k, borderRadius: "50%", border: `5px solid ${c}`, opacity: 1 - k }} /> : null;
  };
  return (
    <>
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", opacity: 0.08 }}><Spark size={1200} rotate={t * 8} /></AbsoluteFill>
      <Center gap={40}>
        <Appear at={sub} y={-30}><YouTubeLogo height={70} /></Appear>
        <Appear at={sub + 0.2} scale>
          <div style={{ display: "flex", alignItems: "center", gap: 30 }}>
            <NYLAvatar size={130} />
            <NYL size={110} />
          </div>
        </Appear>
        <div style={{ display: "flex", gap: 26, alignItems: "center", height: 120 }}>
          <Appear at={likeC - 0.5} scale>
            <div style={{ position: "relative", transform: `scale(${press(likeC)})` }}>
              {burst(likeC, P.orange)}
              <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "20px 36px", borderRadius: 999, background: liked ? P.ink : P.white, color: liked ? P.ivory : P.ink, border: `2px solid ${liked ? P.ink : P.sand}`, fontSize: 36, fontWeight: 800, boxShadow: "0 16px 34px #3B2A1A22" }}>
                <Icon name="thumb" size={40} color={liked ? P.orange : P.ink} stroke={2.6} /> {liked ? "Liked" : "Like"}
              </div>
            </div>
          </Appear>
          <Appear at={subC - 0.5} scale>
            <div style={{ position: "relative", transform: `scale(${press(subC)})` }}>
              {burst(subC, P.yt)}
              <div style={{ padding: "22px 48px", borderRadius: 999, background: subbed ? "#E9E6DF" : P.yt, color: subbed ? P.stone : P.white, fontSize: 38, fontWeight: 800, letterSpacing: 1, minWidth: 330, textAlign: "center", boxShadow: "0 16px 34px #FF003333" }}>{subbed ? "✓ SUBSCRIBED" : "SUBSCRIBE"}</div>
            </div>
          </Appear>
          <Appear at={subC - 0.3} scale>
            <div style={{ width: 96, height: 96, borderRadius: 48, background: belled ? P.ink : P.white, border: `2px solid ${P.sand}`, display: "flex", alignItems: "center", justifyContent: "center", transform: `rotate(${ring}deg) scale(${press(bellC)})`, transformOrigin: "50% 15%", boxShadow: "0 16px 34px #3B2A1A22" }}>
              <Icon name="bell" size={54} color={belled ? P.orange : P.ink} stroke={2.6} />
            </div>
          </Appear>
        </div>
        <Appear at={at("supaya", 348.8)}><div style={{ fontSize: 36, fontWeight: 650, color: P.stone }}>Biar nggak ketinggalan pembahasan AI & teknologi berikutnya</div></Appear>
        <Appear at={at("sampai", 352)}><div style={{ fontFamily: serif, fontStyle: "italic", fontSize: 40, color: P.orangeDeep }}>Sampai ketemu di video selanjutnya</div></Appear>
      </Center>
      <div style={{ position: "absolute", left: cx, top: cy, opacity: interpolate(t, [keys[0], keys[0] + 0.2, keys[4] - 0.3, keys[4]], [0, 1, 1, 0], clamp), transform: `scale(${press(likeC) * press(subC) * press(bellC)})` }}><Cursor size={64} /></div>
    </>
  );
};
