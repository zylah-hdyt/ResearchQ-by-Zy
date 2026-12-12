import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { C, Card, Eyebrow, Icon, Pill, mono } from "./theme";
import { Appear, Broll, Chip, IllustrationTag, SectionTag, at, useIn, useOn, useT } from "./lib";

const PROD = [
  { name: "Claude", icon: "chat" as const, accent: C.cyan, role: "Thinking partner" },
  { name: "Claude Code", icon: "terminal" as const, accent: C.blue, role: "Coding agent" },
  { name: "Claude Duet", icon: "pulse" as const, accent: "#7AA7FF", role: "Proactive work agent" },
];

const Center: React.FC<{ children: React.ReactNode; gap?: number; style?: React.CSSProperties }> = ({ children, gap = 48, style }) => (
  <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", flexDirection: "column", gap, paddingBottom: 90, ...style }}>{children}</AbsoluteFill>
);

const H: React.FC<{ children: React.ReactNode; size?: number; style?: React.CSSProperties }> = ({ children, size = 72, style }) => (
  <div style={{ fontSize: size, fontWeight: 800, letterSpacing: -1.5, lineHeight: 1.1, ...style }}>{children}</div>
);

/* 1–2 · Cold open (0:00–0:19) */
export const S01Open: React.FC = () => {
  const t = useT();
  const shows = [at("cloud", 0), at("code", 0), at("duet", 0)];
  const roles = [
    { on: at("teman", 8), line: "Teman diskusi" },
    { on: at("mengerjakan", 11), line: "Coding langsung di proyek" },
    { on: at("membantu", 14), line: "Proaktif, tanpa disuruh" },
  ];
  const warn = useIn(at("tapi", 5));
  return (
    <Center gap={60}>
      <Appear at={at("namanya", 2.5)}><Eyebrow>Namanya mirip · sama-sama dari Anthropic</Eyebrow></Appear>
      <div style={{ display: "flex", gap: 40 }}>
        {PROD.map((p, i) => {
          const lit = t < roles[0].on ? 1 : t >= roles[i].on && (i === 2 || t < roles[i + 1].on) ? 1 : t > roles[2].on + 1.5 ? 1 : 0.4;
          return (
            <Appear key={p.name} at={shows[i]} scale>
              <Card accent={p.accent} width={480} style={{ opacity: lit, height: 300 }}>
                <Icon name={p.icon} color={p.accent} size={64} />
                <div style={{ fontSize: 58, fontWeight: 800, marginTop: 22, letterSpacing: -1 }}>{p.name}</div>
                <div style={{ fontSize: 30, color: C.gray, marginTop: 12, opacity: useIn(roles[i].on) }}>{roles[i].line}</div>
              </Card>
            </Appear>
          );
        })}
      </div>
      <div style={{ height: 60, opacity: warn * (t < roles[0].on ? 1 : 0), fontSize: 38, fontWeight: 600, color: C.gray }}>
        …tapi fungsinya <span style={{ color: C.cyan }}>tidak sama</span>
      </div>
    </Center>
  );
};

/* 3 · Three questions (0:19–0:26) */
export const S03Questions: React.FC = () => {
  const qs = [
    { t: at("apa", 19), q: "Apa bedanya?" },
    { t: at("mana", 21), q: "Mana yang cocok buat lo?" },
    { t: at("apakah", 23), q: "Perlu langganan semuanya?" },
  ];
  return (
    <Center gap={36}>
      {qs.map((q, i) => (
        <Appear key={i} at={q.t} x={-40} y={0}>
          <div style={{ display: "flex", alignItems: "center", gap: 28, width: 1100 }}>
            <span style={{ fontSize: 40, fontWeight: 800, color: C.blue, width: 70 }}>0{i + 1}</span>
            <H size={70}>{q.q}</H>
          </div>
        </Appear>
      ))}
    </Center>
  );
};

/* 4 · Roadmap (0:26–0:35) */
export const S04Roadmap: React.FC = () => {
  const items = [
    { t: at("fungsi", 28), l: "Fungsi" },
    { t: at("cara", 29), l: "Cara kerja" },
    { t: at("siapa", 30), l: "Cocok untuk siapa" },
  ];
  const go = useIn(at("oke", 33));
  return (
    <Center gap={70}>
      <Appear at={at("bedah", 27)}><Eyebrow>Kita bedah satu per satu</Eyebrow></Appear>
      <div style={{ display: "flex", alignItems: "center" }}>
        {items.map((it, i) => (
          <React.Fragment key={i}>
            {i > 0 && <div style={{ width: 120, height: 3, background: `linear-gradient(90deg, ${C.blue}, ${C.cyan})`, opacity: useIn(it.t, 0.4), transformOrigin: "left", transform: `scaleX(${useIn(it.t, 0.4)})` }} />}
            <Appear at={it.t} scale>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 20 }}>
                <div style={{ width: 96, height: 96, borderRadius: 48, border: `3px solid ${C.cyan}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 40, fontWeight: 800, background: `${C.cyan}${go > 0.5 ? "33" : "11"}` }}>{i + 1}</div>
                <div style={{ fontSize: 40, fontWeight: 700 }}>{it.l}</div>
              </div>
            </Appear>
          </React.Fragment>
        ))}
      </div>
    </Center>
  );
};

/* Chat illustration (Claude) */
const ChatMock: React.FC<{ start: number }> = ({ start }) => {
  const t = useT();
  const q = "Jelaskan metode di jurnal ini dengan bahasa sederhana";
  const typed = Math.max(0, Math.min(q.length, Math.floor((t - start - 0.4) * 28)));
  const ans = useIn(start + 2.6, 0.6);
  return (
    <div style={{ width: 1180, height: 600, borderRadius: 24, background: C.charcoal, border: `1.5px solid #FFFFFF14`, boxShadow: "0 40px 100px #000000AA", position: "relative", overflow: "hidden", display: "flex" }}>
      <IllustrationTag />
      <div style={{ width: 230, background: "#161B27", padding: 26, display: "flex", flexDirection: "column", gap: 16 }}>
        <div style={{ fontWeight: 800, fontSize: 28 }}>Claude</div>
        {[0.9, 0.7, 0.8, 0.6].map((w, i) => <div key={i} style={{ height: 14, width: `${w * 100}%`, borderRadius: 7, background: "#FFFFFF14" }} />)}
      </div>
      <div style={{ flex: 1, padding: "60px 56px", display: "flex", flexDirection: "column", gap: 34 }}>
        <div style={{ alignSelf: "flex-end", maxWidth: 640, padding: "20px 26px", borderRadius: 20, background: `${C.blue}33`, border: `1px solid ${C.blue}66`, fontSize: 30, minHeight: 40 }}>
          {q.slice(0, typed)}<span style={{ opacity: typed < q.length ? 1 : 0, color: C.cyan }}>▍</span>
        </div>
        <div style={{ opacity: ans, transform: `translateY(${(1 - ans) * 16}px)`, display: "flex", gap: 20 }}>
          <div style={{ width: 44, height: 44, borderRadius: 22, background: `${C.cyan}33`, border: `1.5px solid ${C.cyan}`, flexShrink: 0 }} />
          <div style={{ fontSize: 28, color: C.gray, lineHeight: 1.55 }}>
            Jurnal ini memakai survei dengan <b style={{ color: C.white }}>SEM-PLS</b>. Intinya, peneliti menguji hubungan antar variabel…
            <div style={{ marginTop: 18, display: "flex", flexDirection: "column", gap: 12 }}>
              {[0.95, 0.8, 0.88].map((w, i) => <div key={i} style={{ height: 14, width: `${w * 100}%`, borderRadius: 7, background: "#FFFFFF18" }} />)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* 5 · Claude intro (0:35–0:42) */
export const S05Claude: React.FC = () => (
  <AbsoluteFill style={{ padding: "80px 120px", flexDirection: "column", gap: 34 }}>
    <SectionTag n="01" name="Claude" at={at("kita", 35)} />
    <Appear at={at("cloud", 37)}><H size={64}>Aplikasi AI untuk <span style={{ color: C.cyan }}>ngobrol</span> soal apa saja</H></Appear>
    <Appear at={at("ini", 37.9)} y={40} style={{ alignSelf: "center" }}><ChatMock start={at("ini", 37.9)} /></Appear>
  </AbsoluteFill>
);

/* 6 · Skripsi use cases (0:42–0:51) */
export const S06Skripsi: React.FC = () => (
  <AbsoluteFill>
    <Broll src="library" originX={60} />
    <AbsoluteFill style={{ padding: "120px 130px", flexDirection: "column", gap: 26 }}>
      <Appear at={at("misalnya", 42)}><Eyebrow>Lagi ngerjain skripsi?</Eyebrow></Appear>
      <div style={{ height: 10 }} />
      <Chip at={at("memahami", 45)} icon="file">Memahami jurnal</Chip>
      <Chip at={at("menyusun", 46)} icon="task">Menyusun kerangka penelitian</Chip>
      <Chip at={at("menganalisis", 48)} icon="folder">Menganalisis dokumen</Chip>
      <Chip at={at("brainstorming", 49)} icon="chat">Brainstorming ide</Chip>
    </AbsoluteFill>
  </AbsoluteFill>
);

/* 7 · Work use cases (0:51–0:58) */
export const S07Kerja: React.FC = () => (
  <AbsoluteFill>
    <Broll src="office" originX={60} originY={40} />
    <AbsoluteFill style={{ padding: "120px 130px", flexDirection: "column", gap: 26 }}>
      <Appear at={at("pekerja", 51)}><Eyebrow>Kalau lo seorang pekerja</Eyebrow></Appear>
      <div style={{ height: 10 }} />
      <Chip at={at("menyusun", 54)} icon="file">Menyusun laporan</Chip>
      <Chip at={at("merangkum", 55)} icon="copy">Merangkum dokumen</Chip>
      <Chip at={at("pekerjaan", 56.8)} icon="task">Pekerjaan sehari-hari</Chip>
    </AbsoluteFill>
  </AbsoluteFill>
);

/* Device drawings */
const Browser: React.FC = () => (
  <div style={{ width: 380, height: 250, borderRadius: 14, border: `2px solid ${C.cyan}88`, background: C.charcoal, overflow: "hidden" }}>
    <div style={{ height: 34, background: "#161B27", display: "flex", gap: 8, alignItems: "center", padding: "0 14px" }}>
      {[0, 1, 2].map((i) => <div key={i} style={{ width: 11, height: 11, borderRadius: 6, background: "#FFFFFF33" }} />)}
      <div style={{ marginLeft: 12, flex: 1, height: 16, borderRadius: 8, background: "#FFFFFF14" }} />
    </div>
  </div>
);
const Laptop: React.FC = () => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
    <div style={{ width: 360, height: 225, borderRadius: "14px 14px 4px 4px", border: `2px solid ${C.cyan}88`, background: C.charcoal }} />
    <div style={{ width: 440, height: 18, borderRadius: "0 0 14px 14px", background: "#2A3346", border: `2px solid ${C.cyan}55` }} />
  </div>
);
const Phone: React.FC = () => (
  <div style={{ width: 130, height: 250, borderRadius: 24, border: `2px solid ${C.cyan}88`, background: C.charcoal, display: "flex", justifyContent: "center", paddingTop: 10 }}>
    <div style={{ width: 40, height: 8, borderRadius: 4, background: "#FFFFFF22" }} />
  </div>
);

/* 8 · Availability (0:58–1:10) */
export const S08Devices: React.FC = () => {
  const d = [
    { t: at("browser", 58), el: <Browser />, l: "Browser" },
    { t: at("desktop", 60), el: <Laptop />, l: "Desktop · Mac & Windows" },
    { t: at("mobile", 62.5), el: <Phone />, l: "Mobile · iOS & Android" },
  ];
  return (
    <Center gap={70}>
      <Appear at={at("tersedia", 58)}><Eyebrow>Claude tersedia di</Eyebrow></Appear>
      <div style={{ display: "flex", gap: 90, alignItems: "flex-end" }}>
        {d.map((x, i) => (
          <Appear key={i} at={x.t} y={40}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 26 }}>
              {x.el}
              <div style={{ fontSize: 32, fontWeight: 600, color: C.gray }}>{x.l}</div>
            </div>
          </Appear>
        ))}
      </div>
      <Appear at={at("gratis", 66)} scale>
        <Pill color={C.cyan}><span style={{ fontSize: 34, padding: "4px 10px", display: "inline-block" }}>Ada paket gratis untuk mulai</span></Pill>
      </Appear>
    </Center>
  );
};

/* 9 · Control loop (1:10–1:17) */
export const S09Loop: React.FC = () => {
  const steps = [
    { t: at("nanya", 73), l: "Lo nanya", c: C.cyan },
    { t: at("jawab", 73.9), l: "Claude jawab", c: C.blue },
    { t: at("menentukan", 75), l: "Lo tentukan langkah berikutnya", c: C.cyan },
  ];
  return (
    <Center gap={70}>
      <Appear at={at("kuncinya", 70)}><H size={78}>Di Claude, <span style={{ color: C.cyan }}>lo yang pegang kendali</span></H></Appear>
      <div style={{ display: "flex", alignItems: "center", gap: 26 }}>
        {steps.map((s, i) => (
          <React.Fragment key={i}>
            {i > 0 && <Appear at={s.t}><div style={{ fontSize: 44, color: C.gray2 }}>→</div></Appear>}
            <Appear at={s.t} scale>
              <div style={{ padding: "26px 36px", borderRadius: 20, border: `2px solid ${s.c}88`, background: `${s.c}14`, fontSize: 38, fontWeight: 700 }}>{s.l}</div>
            </Appear>
          </React.Fragment>
        ))}
      </div>
    </Center>
  );
};

/* 10 · Claude Code intro (1:17–1:25) */
export const S10CodeIntro: React.FC = () => {
  const strike = useIn(at("padahal", 83), 0.5);
  return (
    <AbsoluteFill>
      <Broll src="code" dim={0.8} originX={30} />
      <AbsoluteFill style={{ padding: "0 130px", justifyContent: "center", flexDirection: "column", gap: 40, paddingBottom: 90 }}>
        <SectionTag n="02" name="Claude Code" at={at("sekarang", 77)} />
        <Appear at={at("cloud", 78)}><H size={110}>Claude Code</H></Appear>
        <Appear at={at("cuma", 80.9)}>
          <div style={{ position: "relative", display: "inline-block", fontSize: 54, fontWeight: 600, color: C.gray }}>
            “Cuma AI buat nulis kode”
            <div style={{ position: "absolute", left: 0, top: "52%", height: 5, width: `${strike * 100}%`, background: C.cyan, borderRadius: 3 }} />
          </div>
        </Appear>
        <Appear at={at("jauh", 84)}><div style={{ fontSize: 54, fontWeight: 800, color: C.cyan }}>Jauh lebih dari itu.</div></Appear>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const Step: React.FC<{ icon: Parameters<typeof Icon>[0]["name"]; label: string; color: string; at: number; dim?: boolean; first?: boolean }> = ({ icon, label, color, at: s, dim, first }) => {
  const lit = useOn(s);
  return (
    <Appear at={s} x={-24} y={0}>
      {!first && <div style={{ width: 2, height: 16, background: `${color}66`, marginLeft: 40 }} />}
      <div style={{ display: "flex", alignItems: "center", gap: 18, padding: "14px 22px", borderRadius: 16, background: dim ? "#FFFFFF08" : `${color}${lit > 0.5 ? "1F" : "10"}`, border: `1.5px solid ${color}${dim ? "33" : "77"}` }}>
        <Icon name={icon} color={color} size={38} />
        <span style={{ fontSize: 30, fontWeight: 600, color: dim ? C.gray2 : C.white }}>{label}</span>
      </div>
    </Appear>
  );
};

/* 11 · Comparison (1:25–1:47) */
export const S11Compare: React.FC = () => (
  <AbsoluteFill style={{ padding: "80px 120px 0", flexDirection: "column" }}>
    <Appear at={at("kalau", 85)}><Eyebrow>Cara kerjanya beda</Eyebrow></Appear>
    <div style={{ display: "flex", gap: 60, marginTop: 34 }}>
      <div style={{ flex: 1 }}>
        <Appear at={at("kalau", 85)}><div style={{ fontSize: 44, fontWeight: 800, marginBottom: 28 }}>Claude <span style={{ color: C.gray2, fontWeight: 500 }}>untuk coding</span></div></Appear>
        <Step first icon="chat" label="Lo kasih pertanyaan" color={C.gray2} dim at={at("memberikan", 88)} />
        <Step icon="file" label="Dapat potongan kode" color={C.gray2} dim at={at("mendapatkan", 89)} />
        <Step icon="copy" label="Lo tempel sendiri ke proyek" color={C.gray2} dim at={at("lalu", 91)} />
      </div>
      <Appear at={at("nah", 93.5)}><div style={{ width: 2, height: 640, background: `linear-gradient(${C.blue}00, ${C.blue}99, ${C.blue}00)` }} /></Appear>
      <div style={{ flex: 1 }}>
        <Appear at={at("cloud", 94)}><div style={{ fontSize: 44, fontWeight: 800, marginBottom: 28 }}>Claude Code</div></Appear>
        <Step first icon="task" label="Instruksi langsung ke proyek" color={C.cyan} at={at("memberikan", 96)} />
        <Step icon="folder" label="Baca struktur folder" color={C.blue} at={at("membaca", 100)} />
        <Step icon="file" label="Pahami hubungan antar file" color={C.blue} at={at("memahami", 101)} />
        <Step icon="file" label="Edit kode" color={C.blue} at={at("mengedit", 103)} />
        <Step icon="play" label="Jalankan perintah" color={C.blue} at={at("menjalankan", 104)} />
        <Step icon="git" label="Bantu commit di Git" color={C.blue} at={at("membuat", 106)} />
      </div>
    </div>
  </AbsoluteFill>
);

/* Terminal illustration (Claude Code) */
const TerminalMock: React.FC<{ start: number; steps: { t: number; l: string }[] }> = ({ start, steps }) => {
  const t = useT();
  const cmd = "tambahkan halaman login ke aplikasi ini";
  const typed = Math.max(0, Math.min(cmd.length, Math.floor((t - start) * 30)));
  return (
    <div style={{ width: 1100, borderRadius: 20, background: "#070D1A", border: `1.5px solid ${C.blue}55`, boxShadow: `0 40px 100px #000000AA, 0 0 80px ${C.blue}22`, overflow: "hidden", position: "relative", fontFamily: mono }}>
      <IllustrationTag />
      <div style={{ height: 50, background: "#111827", display: "flex", alignItems: "center", gap: 10, padding: "0 20px" }}>
        {["#FF5F57", "#FEBC2E", "#28C840"].map((c) => <div key={c} style={{ width: 13, height: 13, borderRadius: 7, background: c, opacity: 0.8 }} />)}
        <span style={{ marginLeft: 16, fontSize: 20, color: C.gray2 }}>~/proyek-saya</span>
      </div>
      <div style={{ padding: "30px 36px", fontSize: 28, lineHeight: 1.7, minHeight: 380 }}>
        <div><span style={{ color: C.cyan }}>&gt; </span>{cmd.slice(0, typed)}<span style={{ opacity: typed < cmd.length ? 1 : 0, color: C.cyan }}>▍</span></div>
        {steps.map((s, i) => {
          const p = useIn(s.t, 0.3);
          const done = t > (steps[i + 1]?.t ?? s.t + 1.2);
          return (
            <div key={i} style={{ opacity: p, color: done ? C.gray : C.white }}>
              <span style={{ color: done ? "#3DDC97" : C.cyan }}>{done ? "✓" : "●"}</span> {s.l}
            </div>
          );
        })}
      </div>
    </div>
  );
};

/* 12 · Agentic coding (1:47–2:00) */
export const S12Agentic: React.FC = () => {
  const big = useIn(at("inilah", 116.5), 0.6);
  const s0 = at("tugas", 112);
  return (
    <Center gap={40}>
      <Appear at={at("jadi", 107.5)}><H size={60}>Bukan sekadar nulis kode. <span style={{ color: C.cyan }}>Lo kasih tugas.</span></H></Appear>
      <div style={{ opacity: 1 - big * 0.9, transform: `scale(${1 - big * 0.06})` }}>
        <Appear at={at("lo", 111)} y={30}>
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
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", paddingBottom: 90, pointerEvents: "none" }}>
        <div style={{ opacity: big, transform: `scale(${0.9 + 0.1 * big})`, fontSize: 140, fontWeight: 800, letterSpacing: -3, background: `linear-gradient(90deg, ${C.white}, ${C.cyan})`, WebkitBackgroundClip: "text", color: "transparent", textShadow: "none" }}>
          Agentic coding
        </div>
      </AbsoluteFill>
    </Center>
  );
};

/* 13 · Where to use Claude Code (2:00–2:12) */
export const S13Surfaces: React.FC = () => {
  const items = [
    { t: at("terminal", 120), l: "Terminal", i: "terminal" as const },
    { t: at("editor", 122), l: "VS Code & JetBrains", i: "file" as const },
    { t: at("desktop", 125), l: "Desktop · tab Code", i: "play" as const },
    { t: at("browser", 127), l: "Browser", i: "chat" as const },
    { t: at("dipantau", 129.5), l: "Pantau dari HP", i: "pulse" as const },
  ];
  return (
    <Center gap={60}>
      <Appear at={at("cloud", 120)}><Eyebrow>Claude Code bisa dipakai lewat</Eyebrow></Appear>
      <div style={{ display: "flex", gap: 30 }}>
        {items.map((x, i) => (
          <Appear key={i} at={x.t} y={30}>
            <div style={{ width: 300, height: 240, borderRadius: 24, background: `${C.charcoal}EE`, border: `1.5px solid ${C.blue}55`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 26 }}>
              <Icon name={x.i} size={64} color={i === 4 ? C.cyan : C.blue} />
              <div style={{ fontSize: 30, fontWeight: 700, textAlign: "center", padding: "0 16px" }}>{x.l}</div>
            </div>
          </Appear>
        ))}
      </div>
    </Center>
  );
};

/* 14 · Requirements & who (2:12–2:24) */
export const S14Req: React.FC = () => (
  <Center gap={56}>
    <Appear at={at("untuk", 132)}><Eyebrow>Untuk menggunakannya</Eyebrow></Appear>
    <div style={{ display: "flex", gap: 34, alignItems: "center" }}>
      <Appear at={at("paket", 133.8)} scale><Card accent={C.blue} width={620}><div style={{ fontSize: 26, color: C.gray2, fontWeight: 600 }}>OPSI 1</div><div style={{ fontSize: 42, fontWeight: 800, marginTop: 10 }}>Paket Claude berbayar</div><div style={{ fontSize: 28, color: C.gray, marginTop: 8 }}>yang mendukung Claude Code</div></Card></Appear>
      <Appear at={at("atau", 136)}><div style={{ fontSize: 36, color: C.gray2, fontWeight: 700 }}>atau</div></Appear>
      <Appear at={at("akun", 136.3)} scale><Card accent={C.cyan} width={620}><div style={{ fontSize: 26, color: C.gray2, fontWeight: 600 }}>OPSI 2</div><div style={{ fontSize: 42, fontWeight: 800, marginTop: 10 }}>Akun developer</div><div style={{ fontSize: 28, color: C.gray, marginTop: 8 }}>lewat Anthropic Console</div></Card></Appear>
    </div>
    <div style={{ display: "flex", gap: 22, alignItems: "center", height: 70 }}>
      <Appear at={at("paling", 139.9)}><div style={{ fontSize: 34, fontWeight: 700, color: C.gray }}>Paling cocok buat:</div></Appear>
      <Appear at={at("ngoding", 140.9)} scale><Pill color={C.cyan}>Ngoding</Pill></Appear>
      <Appear at={at("bikin", 141.6)} scale><Pill color={C.cyan}>Bikin aplikasi</Pill></Appear>
      <Appear at={at("website", 143.5)} scale><Pill color={C.cyan}>Website</Pill></Appear>
    </div>
  </Center>
);

/* 15 · Claude Duet intro: reactive vs proactive (2:24–2:38) */
export const S15Duet: React.FC = () => {
  const t = useT();
  const pulse = 0.5 + 0.5 * Math.sin(t * 4);
  return (
    <AbsoluteFill style={{ padding: "90px 120px", flexDirection: "column", gap: 34 }}>
      <SectionTag n="03" name="Claude Duet" at={at("nah", 144)} />
      <Appear at={at("cloud", 145.9)}><H size={96}>Claude Duet</H></Appear>
      <Appear at={at("konsepnya", 147)}><div style={{ fontSize: 40, color: C.gray, fontWeight: 600 }}>Konsepnya beda dari dua produk sebelumnya</div></Appear>
      <div style={{ display: "flex", gap: 50, marginTop: 30 }}>
        <Appear at={at("kalau", 149.5)} y={30}>
          <Card accent={C.gray2} width={780} style={{ height: 300 }}>
            <div style={{ fontSize: 26, color: C.gray2, fontWeight: 700, letterSpacing: 3 }}>CLAUDE & CLAUDE CODE</div>
            <div style={{ fontSize: 48, fontWeight: 800, marginTop: 16 }}>Bekerja setelah diberi instruksi</div>
            <div style={{ display: "flex", gap: 18, alignItems: "center", marginTop: 34, fontSize: 30, color: C.gray }}>
              <Icon name="user" color={C.gray2} size={44} /> Instruksi → <Icon name="task" color={C.gray2} size={44} /> Kerja
            </div>
          </Card>
        </Appear>
        <Appear at={at("cloud", 154)} y={30}>
          <Card accent={C.cyan} width={780} style={{ height: 300, boxShadow: `0 0 ${40 + 40 * pulse}px ${C.cyan}33` }}>
            <div style={{ fontSize: 26, color: C.cyan, fontWeight: 700, letterSpacing: 3 }}>CLAUDE DUET</div>
            <div style={{ fontSize: 48, fontWeight: 800, marginTop: 16 }}>Agen proaktif untuk pekerjaan</div>
            <div style={{ display: "flex", gap: 18, alignItems: "center", marginTop: 34, fontSize: 30, color: C.gray }}>
              <Icon name="pulse" color={C.cyan} size={44} /> Memantau → memulai sendiri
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
  const line = (start: number) => interpolate(t, [start, start + 0.5], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <Center gap={40}>
      <Appear at={at("caranya", 158)}><Eyebrow>Hubungkan Duet dengan tools kerja</Eyebrow></Appear>
      <div style={{ position: "relative", width: 1300, height: 520 }}>
        <svg width={1300} height={520} style={{ position: "absolute", inset: 0 }}>
          <line x1={650} y1={260} x2={650 - 420 * line(eT)} y2={260} stroke={C.cyan} strokeWidth={3} strokeDasharray="10 10" />
          <line x1={650} y1={260} x2={650 + 420 * line(cT)} y2={260} stroke={C.cyan} strokeWidth={3} strokeDasharray="10 10" />
          {t > watch && <circle cx={650} cy={260} r={110 + ring * 140} fill="none" stroke={C.cyan} strokeWidth={2} opacity={1 - ring} />}
        </svg>
        <div style={{ position: "absolute", left: 650 - 120, top: 260 - 120, width: 240, height: 240, borderRadius: 120, background: `radial-gradient(${C.blue}55, ${C.charcoal})`, border: `2px solid ${C.cyan}`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10 }}>
          <Icon name="pulse" size={70} />
          <div style={{ fontSize: 34, fontWeight: 800 }}>Duet</div>
        </div>
        {[{ x: 120, t: eT, l: "Email", i: "mail" as const }, { x: 1180, t: cT, l: "Kalender", i: "calendar" as const }].map((n) => (
          <div key={n.l} style={{ position: "absolute", left: n.x - 110, top: 260 - 110 }}>
            <Appear at={n.t} scale>
              <div style={{ width: 220, height: 220, borderRadius: 28, background: C.charcoal, border: `2px solid ${C.blue}88`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 16 }}>
                <Icon name={n.i} size={70} color={C.blue} />
                <div style={{ fontSize: 32, fontWeight: 700 }}>{n.l}</div>
              </div>
            </Appear>
          </div>
        ))}
      </div>
      <Appear at={watch}><div style={{ fontSize: 38, fontWeight: 600, color: C.gray }}>Memantau konteks · menindaklanjuti yang perlu diperhatikan</div></Appear>
    </Center>
  );
};

/* 17 · A day with Duet (2:49–3:09) */
export const S17Day: React.FC = () => {
  const cols = [
    { h: "Pagi", t: at("pagi", 170), items: [{ t: at("ringkasan", 171), l: "Ringkasan prioritas hari ini" }, { t: at("kabar", 173), l: "Kabar yang masuk" }, { t: at("persiapan", 174), l: "Persiapan meeting" }] },
    { h: "Siang", t: at("tengah", 176), items: [{ t: at("medesak", 179), l: "Mana yang mendesak" }, { t: at("menunggu", 180.5), l: "Mana yang bisa menunggu" }] },
    { h: "Draft siap cek", t: at("draft", 182), items: [{ t: at("usulan", 183), l: "Usulan jadwal di kalender" }, { t: at("slide", 185), l: "Slide presentasi" }, { t: at("prototipe", 186), l: "Prototipe website" }] },
  ];
  return (
    <AbsoluteFill style={{ padding: "90px 120px", flexDirection: "column", gap: 40 }}>
      <Appear at={at("misalnya", 169)}><Eyebrow>Contohnya, dalam satu hari</Eyebrow></Appear>
      <div style={{ display: "flex", gap: 36 }}>
        {cols.map((c, i) => (
          <Appear key={i} at={c.t} y={30} style={{ flex: 1 }}>
            <div style={{ borderRadius: 24, background: `${C.charcoal}EE`, border: `1.5px solid ${C.blue}55`, padding: 36, height: 560 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <div style={{ width: 16, height: 16, borderRadius: 8, background: i === 2 ? C.cyan : C.blue }} />
                <div style={{ fontSize: 44, fontWeight: 800 }}>{c.h}</div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 20, marginTop: 34 }}>
                {c.items.map((it, j) => (
                  <Appear key={j} at={it.t} x={-20} y={0}>
                    <div style={{ padding: "20px 22px", borderRadius: 16, background: "#FFFFFF0A", border: `1px solid #FFFFFF18`, fontSize: 30, fontWeight: 600, display: "flex", gap: 14, alignItems: "center" }}>
                      <Icon name={i === 1 ? (j === 0 ? "pulse" : "calendar") : i === 2 ? "file" : "mail"} size={34} color={C.cyan} />
                      {it.l}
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
export const S18Cloud: React.FC = () => (
  <AbsoluteFill>
    <Broll src="night" dim={0.45} originX={70} originY={55} />
    <AbsoluteFill style={{ padding: "0 130px", justifyContent: "center", flexDirection: "column", gap: 30, paddingBottom: 90 }}>
      <Appear at={at("yang", 189)}><Eyebrow>Yang bikin Duet menarik</Eyebrow></Appear>
      <Appear at={at("komputer", 192)}><H size={76}>Punya komputer & browser<br />sendiri <span style={{ color: C.cyan }}>di cloud</span></H></Appear>
      <Appear at={at("meskipun", 196.8)}><Chip at={at("meskipun", 196.8)} icon="pulse">Tetap jalan meski laptop lo mati</Chip></Appear>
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
  return (
    <AbsoluteFill style={{ padding: "90px 120px", flexDirection: "column", gap: 40 }}>
      <Appear at={at("tapi", 201)}><H size={62}>Bukan berarti tanpa kendali</H></Appear>
      <div style={{ display: "flex", gap: 50, alignItems: "flex-start" }}>
        <Appear at={at("tindakan", 205)} y={30}>
          <div style={{ width: 800, borderRadius: 24, background: C.charcoal, border: `1.5px solid ${C.cyan}66`, padding: 40, position: "relative", boxShadow: "0 40px 100px #000000AA" }}>
            <IllustrationTag />
            <div style={{ fontSize: 26, color: C.cyan, fontWeight: 700, letterSpacing: 3 }}>BUTUH KONFIRMASI</div>
            <div style={{ fontSize: 40, fontWeight: 800, marginTop: 16 }}>Kirim email ke klien?</div>
            <div style={{ fontSize: 28, color: C.gray, marginTop: 12 }}>Draft balasan soal jadwal meeting minggu depan</div>
            <Appear at={at("pembelian", 207.9)}><div style={{ fontSize: 26, color: C.gray2, marginTop: 18 }}>Juga berlaku untuk tindakan penting lain, seperti pembelian</div></Appear>
            <div style={{ display: "flex", gap: 20, marginTop: 34 }}>
              <div style={{ padding: "16px 34px", borderRadius: 14, background: pressed ? C.cyan : `${C.cyan}22`, color: pressed ? C.navy : C.white, fontSize: 30, fontWeight: 700, border: `2px solid ${C.cyan}`, transform: `scale(${pressed && t < press + 0.25 ? 0.95 : 1})` }}>{pressed ? "✓ Disetujui" : "Setujui"}</div>
              <div style={{ padding: "16px 34px", borderRadius: 14, border: `2px solid #FFFFFF33`, fontSize: 30, fontWeight: 600, color: C.gray }}>Tolak</div>
            </div>
          </div>
        </Appear>
        <div style={{ opacity: tasks, transform: `translateY(${(1 - tasks) * 30}px)`, width: 760, borderRadius: 24, background: `${C.charcoal}EE`, border: `1.5px solid ${C.blue}55`, padding: 40 }}>
          <div style={{ fontSize: 26, color: C.blue, fontWeight: 700, letterSpacing: 3 }}>TUGAS TERJADWAL</div>
          {["07.00 · Ringkasan pagi", "12.00 · Cek email penting", "16.30 · Rangkum meeting"].map((l, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 22, fontSize: 32, fontWeight: 600 }}>
              <Icon name="calendar" size={36} color={C.blue} /> {l}
            </div>
          ))}
          <div style={{ fontSize: 26, color: C.gray2, marginTop: 24 }}>Berjalan sesuai instruksi yang lo berikan</div>
        </div>
      </div>
      <Appear at={at("tetap", 216.9)}><div style={{ fontSize: 46, fontWeight: 800 }}>Lo tetap pegang kendali, <span style={{ color: C.cyan }}>Duet memastikan kerjaan jalan.</span></div></Appear>
    </AbsoluteFill>
  );
};

/* 20a · Availability (3:42–3:57) */
export const S20Avail: React.FC = () => {
  const plats = [{ l: "iOS", t: at("ios", 224) }, { l: "Android", t: at("android", 225) }, { l: "Mac", t: at("mac", 226) }, { l: "Web", t: at("web", 226.4) }];
  const plans = [{ l: "Pro", t: at("pro", 231.5) }, { l: "Max", t: at("max", 232) }, { l: "Ultra", t: at("ultra", 233) }, { l: "Team", t: at("tim", 233.5) }];
  return (
    <AbsoluteFill style={{ padding: "0 120px 90px", justifyContent: "center", flexDirection: "column", gap: 52 }}>
      <Appear at={at("cloud", 222)}><Eyebrow>Claude Duet · aplikasi terpisah</Eyebrow></Appear>
      <div style={{ display: "flex", gap: 22 }}>
        {plats.map((p) => <Appear key={p.l} at={p.t} scale><Pill color={C.cyan}><span style={{ fontSize: 34, padding: "4px 14px", display: "inline-block" }}>{p.l}</span></Pill></Appear>)}
      </div>
      <Appear at={at("per", 227)}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 26 }}>
          <span style={{ fontSize: 34, color: C.gray2, fontWeight: 700 }}>PER DESEMBER 2026</span>
          <Appear at={at("keluar", 229)}><span style={{ fontSize: 50, fontWeight: 800 }}>Sudah keluar dari masa uji coba</span></Appear>
        </div>
      </Appear>
      <div style={{ display: "flex", gap: 60, alignItems: "center" }}>
        <div>
          <Appear at={at("pelanggan", 231)}><div style={{ fontSize: 30, color: C.gray, fontWeight: 600, marginBottom: 18 }}>Bisa dipakai pelanggan</div></Appear>
          <div style={{ display: "flex", gap: 18 }}>
            {plans.map((p) => (
              <Appear key={p.l} at={p.t} scale>
                <div style={{ width: 180, padding: "26px 0", textAlign: "center", borderRadius: 18, background: C.charcoal, border: `1.5px solid ${C.blue}77`, fontSize: 40, fontWeight: 800 }}>{p.l}</div>
              </Appear>
            ))}
          </div>
        </div>
        <Appear at={at("150", 234.5)} scale>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: 120, fontWeight: 800, color: C.cyan, letterSpacing: -3 }}>150+</div>
            <div style={{ fontSize: 34, fontWeight: 600, color: C.gray }}>negara</div>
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
  const fill = interpolate(t, [qT, qT + 3], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const segs = [{ c: C.cyan, w: 0.38, l: "Claude" }, { c: C.blue, w: 0.34, l: "Claude Code" }, { c: "#7AA7FF", w: 0.18, l: "Duet" }];
  return (
    <Center gap={56}>
      <Appear at={at("tapi", 236.5)}>
        <Card accent={C.cyan} width={1300}>
          <div style={{ display: "flex", alignItems: "center", gap: 26 }}>
            <Icon name="user" size={56} />
            <div>
              <div style={{ fontSize: 44, fontWeight: 800 }}>Ketersediaan tergantung negara penagihan akun lo</div>
              <Appear at={at("cek", 241)}><div style={{ fontSize: 32, color: C.cyan, marginTop: 12, fontWeight: 600 }}>Cek dulu halaman harga Claude sebelum berlangganan</div></Appear>
            </div>
          </div>
        </Card>
      </Appear>
      <Appear at={at("satu", 243.3)}>
        <div style={{ width: 1300 }}>
          <div style={{ fontSize: 36, fontWeight: 700, marginBottom: 20 }}>Satu kuota, dipakai bersama</div>
          <div style={{ height: 44, borderRadius: 22, background: "#FFFFFF12", overflow: "hidden", display: "flex" }}>
            {segs.map((s, i) => <div key={i} style={{ width: `${s.w * 100 * Math.min(1, Math.max(0, fill * 3 - i))}%`, background: s.c }} />)}
          </div>
          <div style={{ display: "flex", gap: 36, marginTop: 18 }}>
            {segs.map((s) => <div key={s.l} style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 28, color: C.gray, fontWeight: 600 }}><div style={{ width: 16, height: 16, borderRadius: 8, background: s.c }} />{s.l}</div>)}
          </div>
        </div>
      </Appear>
    </Center>
  );
};

/* 21 · Recap (4:08–4:39) */
export const S21Recap: React.FC = () => {
  const t = useT();
  const on = [at("cloud", 251.8), at("cloud", 260.5), at("sedangkan", 267.6)];
  const notes = [
    [{ t: at("berdiskusi", 254.9), l: "Diskusi" }, { t: at("mencari", 255.8), l: "Cari ide" }, { t: at("belajar", 257), l: "Belajar" }, { t: at("menyelesaikan", 258), l: "Selesaikan persoalan" }],
    [{ t: at("instruksi", 263.8), l: "Lo kasih instruksi" }, { t: at("bekerja", 265.3), l: "Kerja langsung di proyek" }],
    [{ t: at("memantau", 271.8), l: "Memantau pekerjaan" }, { t: at("menemukan", 273.3), l: "Temukan yang perlu ditindaklanjuti" }, { t: at("inisiatif", 276.2), l: "Ambil inisiatif" }],
  ];
  return (
    <Center gap={50}>
      <Appear at={at("gampangnya", 250.5)}><H size={68}>Gampangnya begini</H></Appear>
      <div style={{ display: "flex", gap: 34 }}>
        {PROD.map((p, i) => {
          const active = t >= on[i] && (i === 2 || t < on[i + 1]);
          const seen = t >= on[i];
          return (
            <Appear key={p.name} at={on[i]} y={30}>
              <Card accent={p.accent} width={520} style={{ opacity: active ? 1 : seen ? 0.6 : 0, height: 470 }}>
                <Pill color={p.accent}>{p.name}</Pill>
                <div style={{ fontSize: 52, fontWeight: 800, marginTop: 24, lineHeight: 1.08 }}>{p.role}</div>
                <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 28 }}>
                  {notes[i].map((n, j) => (
                    <Appear key={j} at={n.t} x={-16} y={0}>
                      <div style={{ fontSize: 28, color: C.gray, display: "flex", gap: 12, alignItems: "center" }}><span style={{ color: p.accent }}>●</span>{n.l}</div>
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
  const a = interpolate(t, [arrowT, arrowT + 0.8], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const node = (x: number, y: number, p: (typeof PROD)[number], start: number) => (
    <div style={{ position: "absolute", left: x - 170, top: y - 70 }}>
      <Appear at={start} scale>
        <div style={{ width: 340, height: 140, borderRadius: 24, background: C.charcoal, border: `2px solid ${p.accent}99`, display: "flex", alignItems: "center", justifyContent: "center", gap: 18, fontSize: 38, fontWeight: 800 }}>
          <Icon name={p.icon} color={p.accent} size={50} />{p.name}
        </div>
      </Appear>
    </div>
  );
  return (
    <Center gap={34}>
      <Appear at={at("ketiganya", 279.8)}><H size={66}>Ketiganya <span style={{ color: C.cyan }}>saling melengkapi</span></H></Appear>
      <div style={{ position: "relative", width: 1300, height: 460 }}>
        <svg width={1300} height={460} style={{ position: "absolute", inset: 0 }}>
          <line x1={650} y1={90} x2={270} y2={360} stroke={`${C.gray2}66`} strokeWidth={2} />
          <line x1={650} y1={90} x2={1030} y2={360} stroke={`${C.gray2}66`} strokeWidth={2} />
          <line x1={440} y1={360} x2={440 + 420 * a} y2={360} stroke={C.cyan} strokeWidth={4} />
          {a > 0.95 && <polygon points="860,360 840,348 840,372" fill={C.cyan} />}
        </svg>
        {node(650, 90, PROD[0], at("ketiganya", 279.8))}
        {node(1030, 360, PROD[1], at("cloud", 285))}
        {node(270, 360, PROD[2], at("duet", 285.9))}
        <div style={{ position: "absolute", left: 440, top: 390, width: 420, textAlign: "center", fontSize: 26, color: C.cyan, fontWeight: 600, opacity: a }}>mengoordinasikan sesi</div>
      </div>
      <Appear at={at("paket", 282)}><div style={{ fontSize: 32, color: C.gray, fontWeight: 600 }}>Paket berbayar yang memenuhi syarat: akses Claude Code & Duet <span style={{ color: C.gray2 }}>(selama Duet tersedia di negara penagihan lo)</span></div></Appear>
    </Center>
  );
};

/* 23 · Which one fits (4:53–5:29) */
export const S23Fit: React.FC = () => {
  const t = useT();
  const p = [
    { start: at("kalau", 297), img: "student", who: "Belajar, menulis, analisis dokumen, cari ide", pick: PROD[0], extra: { t: at("bahkan", 304.8), l: "Bisa mulai dari versi gratis" } },
    { start: at("kalau", 307.9), img: "devs", who: "Developer, programmer, belajar bikin aplikasi & website", pick: PROD[1], extra: null },
    { start: at("sementara", 316.6), img: "planner", who: "Email, meeting, dokumen, tugas administratif", pick: PROD[2], extra: { t: at("proaktif", 327), l: "Bekerja lebih proaktif" } },
  ];
  const idx = t >= p[2].start ? 2 : t >= p[1].start ? 1 : t >= p[0].start ? 0 : -1;
  if (idx < 0) {
    return <Center><Appear at={at("terus", 293)}><H size={80}>Jadi, mana yang <span style={{ color: C.cyan }}>paling cocok</span> buat lo?</H></Appear></Center>;
  }
  const cur = p[idx];
  return (
    <AbsoluteFill>
      <AbsoluteFill key={cur.img}>
        <SceneWindow start={cur.start} end={idx < 2 ? p[idx + 1].start : at("jadi", 328.5)}><Broll src={cur.img} dim={0.6} /></SceneWindow>
      </AbsoluteFill>
      <AbsoluteFill style={{ padding: "0 130px", justifyContent: "center", flexDirection: "column", gap: 34, paddingBottom: 90 }}>
        <Appear at={cur.start}><Eyebrow>Kalau kebutuhan lo</Eyebrow></Appear>
        <Appear at={cur.start + 0.2}><H size={62} style={{ maxWidth: 1100 }}>{cur.who}</H></Appear>
        <Appear at={cur.start + 1.2}>
          <div style={{ display: "flex", alignItems: "center", gap: 22, marginTop: 10 }}>
            <span style={{ fontSize: 40, color: C.gray, fontWeight: 600 }}>→</span>
            <div style={{ display: "flex", alignItems: "center", gap: 18, padding: "20px 32px", borderRadius: 20, background: `${C.charcoal}EE`, border: `2px solid ${cur.pick.accent}`, fontSize: 48, fontWeight: 800 }}>
              <Icon name={cur.pick.icon} color={cur.pick.accent} size={54} />{cur.pick.name}
            </div>
          </div>
        </Appear>
        {cur.extra && <Chip at={cur.extra.t} icon="task">{cur.extra.l}</Chip>}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

import { SceneCtx } from "./lib";
const SceneWindow: React.FC<{ start: number; end: number; children: React.ReactNode }> = ({ start, end, children }) => (
  <SceneCtx.Provider value={{ start, end }}>{children}</SceneCtx.Provider>
);

/* 24 · Statement (5:29–5:35) */
export const S24Statement: React.FC = () => (
  <Center gap={30}>
    <Appear at={at("nggak", 330)}><H size={86}>Nggak harus pakai <span style={{ color: C.cyan }}>ketiganya</span> sekaligus.</H></Appear>
    <Appear at={at("pilih", 332)}><div style={{ fontSize: 46, fontWeight: 600, color: C.gray }}>Pilih berdasarkan pekerjaan yang ingin lo selesaikan.</div></Appear>
  </Center>
);

/* 25 · Outro (5:35–5:54) */
export const S25Outro: React.FC = () => {
  const t = useT();
  const cta = at("kalau", 339.5);
  const sub = at("jangan", 345.8);
  const names = [at("cloud", 336.8), at("cloud", 337.4), at("cloud", 338.5)];
  if (t < cta) {
    return (
      <Center gap={40}>
        <Appear at={at("itu", 335)}><Eyebrow>Itu dia perbedaannya</Eyebrow></Appear>
        <div style={{ display: "flex", gap: 40 }}>
          {PROD.map((p, i) => (
            <Appear key={p.name} at={names[i]} scale>
              <div style={{ display: "flex", alignItems: "center", gap: 18, padding: "26px 38px", borderRadius: 22, background: C.charcoal, border: `2px solid ${p.accent}99`, fontSize: 50, fontWeight: 800 }}>
                <Icon name={p.icon} color={p.accent} size={56} />{p.name}
              </div>
            </Appear>
          ))}
        </div>
      </Center>
    );
  }
  if (t < sub) {
    return (
      <Center gap={36}>
        <Appear at={cta}><Icon name="chat" size={110} /></Appear>
        <Appear at={cta + 0.2}><H size={72}>Udah pernah coba salah satunya?</H></Appear>
        <Appear at={at("cerita", 342)}><div style={{ fontSize: 44, fontWeight: 600, color: C.cyan }}>Cerita di kolom komentar: paling sering lo pakai buat apa?</div></Appear>
      </Center>
    );
  }
  return (
    <Center gap={44}>
      <Appear at={at("not", 347.8)} scale>
        <div style={{ fontSize: 120, fontWeight: 800, letterSpacing: -3 }}>
          Not<span style={{ color: C.cyan }}>Your</span>Lecture
        </div>
      </Appear>
      <div style={{ display: "flex", gap: 26 }}>
        <Appear at={at("like", 346.4)} scale><Pill color={C.cyan}><span style={{ fontSize: 36, padding: "6px 16px", display: "inline-block" }}>👍 Like</span></Pill></Appear>
        <Appear at={at("subscribe", 347)} scale>
          <div style={{ padding: "16px 40px", borderRadius: 999, background: C.blue, fontSize: 40, fontWeight: 800 }}>Subscribe</div>
        </Appear>
      </div>
      <Appear at={at("supaya", 348.8)}><div style={{ fontSize: 38, color: C.gray, fontWeight: 600 }}>Biar nggak ketinggalan pembahasan AI & teknologi berikutnya</div></Appear>
      <Appear at={at("sampai", 352)}><div style={{ fontSize: 34, color: C.gray2, fontWeight: 600 }}>Sampai ketemu di video selanjutnya</div></Appear>
    </Center>
  );
};
