import React from "react";
import { AbsoluteFill } from "remotion";
import { Bg, C, Card, Eyebrow, Icon, Pill, mono } from "./theme";

const products = [
  { name: "Claude", role: "Thinking partner", icon: "chat" as const, accent: C.cyan, line: "Teman diskusi" },
  { name: "Claude Code", role: "Coding agent", icon: "terminal" as const, accent: C.blue, line: "Kerja langsung di proyek" },
  { name: "Claude Duet", role: "Proactive work agent", icon: "pulse" as const, accent: "#7AA7FF", line: "Proaktif, tanpa selalu disuruh" },
];

const Subtitle: React.FC<{ text: string }> = ({ text }) => (
  <div style={{ position: "absolute", bottom: 64, width: "100%", textAlign: "center" }}>
    <span style={{ fontSize: 40, fontWeight: 600, padding: "10px 22px", borderRadius: 10, background: "#060C1ACC", color: C.white }}>{text}</span>
  </div>
);

// Style frame A — cold open (00:00)
export const FrameOpen: React.FC = () => (
  <Bg>
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", gap: 56, flexDirection: "column" }}>
      <Eyebrow>Namanya mirip · fungsinya beda</Eyebrow>
      <div style={{ display: "flex", gap: 40 }}>
        {products.map((p) => (
          <Card key={p.name} accent={p.accent} width={480}>
            <Icon name={p.icon} color={p.accent} size={64} />
            <div style={{ fontSize: 60, fontWeight: 800, marginTop: 24, letterSpacing: -1 }}>{p.name}</div>
            <div style={{ fontSize: 28, color: C.gray, marginTop: 10 }}>{p.line}</div>
          </Card>
        ))}
      </div>
    </AbsoluteFill>
    <Subtitle text="Claude, Claude Code, dan Claude Duet." />
  </Bg>
);

const Step: React.FC<{ icon: Parameters<typeof Icon>[0]["name"]; label: string; color: string; dim?: boolean }> = ({ icon, label, color, dim }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 18, padding: "16px 22px", borderRadius: 16, background: dim ? "#FFFFFF08" : `${color}14`, border: `1.5px solid ${color}${dim ? "33" : "66"}` }}>
    <Icon name={icon} color={color} size={40} />
    <span style={{ fontSize: 30, fontWeight: 600, color: dim ? C.gray2 : C.white }}>{label}</span>
  </div>
);

const Arrow: React.FC<{ color: string }> = ({ color }) => (
  <div style={{ width: 2, height: 22, background: `${color}88`, marginLeft: 42 }} />
);

// Style frame B — comparison (01:25–01:47)
export const FrameCompare: React.FC = () => (
  <Bg>
    <AbsoluteFill style={{ padding: "90px 120px", flexDirection: "column" }}>
      <Eyebrow>Cara kerjanya beda</Eyebrow>
      <div style={{ display: "flex", gap: 60, marginTop: 40, flex: 1 }}>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 44, fontWeight: 800 }}>Claude <span style={{ color: C.gray2, fontWeight: 500 }}>untuk coding</span></div>
          <div style={{ marginTop: 34, display: "flex", flexDirection: "column" }}>
            <Step icon="chat" label="Lo kasih pertanyaan" color={C.gray2} dim />
            <Arrow color={C.gray2} />
            <Step icon="file" label="Dapat potongan kode" color={C.gray2} dim />
            <Arrow color={C.gray2} />
            <Step icon="copy" label="Lo tempel sendiri ke proyek" color={C.gray2} dim />
          </div>
        </div>
        <div style={{ width: 2, background: `linear-gradient(${C.blue}00, ${C.blue}88, ${C.blue}00)` }} />
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 44, fontWeight: 800 }}>Claude Code</div>
          <div style={{ marginTop: 34, display: "flex", flexDirection: "column" }}>
            <Step icon="task" label="Lo kasih tugas" color={C.cyan} />
            <Arrow color={C.cyan} />
            <Step icon="folder" label="Baca struktur folder" color={C.blue} />
            <Arrow color={C.blue} />
            <Step icon="file" label="Edit kode" color={C.blue} />
            <Arrow color={C.blue} />
            <Step icon="play" label="Jalankan perintah" color={C.blue} />
            <Arrow color={C.blue} />
            <Step icon="git" label="Bantu commit di Git" color={C.blue} />
          </div>
        </div>
      </div>
    </AbsoluteFill>
    <Subtitle text="Nah, Claude Code bekerja dengan cara berbeda." />
  </Bg>
);

// Style frame C — recap (04:12–04:39), with an illustrative terminal chip
export const FrameRecap: React.FC = () => (
  <Bg>
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 50 }}>
      <div style={{ fontSize: 64, fontWeight: 800, letterSpacing: -1 }}>Gampangnya begini</div>
      <div style={{ display: "flex", gap: 36 }}>
        {products.map((p, i) => (
          <Card key={p.name} accent={p.accent} width={500} style={{ opacity: i === 1 ? 1 : 0.55 }}>
            <Pill color={p.accent}>{p.name}</Pill>
            <div style={{ fontSize: 50, fontWeight: 800, marginTop: 26, lineHeight: 1.1 }}>{p.role}</div>
            {i === 1 && (
              <div style={{ marginTop: 28, fontFamily: mono, fontSize: 22, color: C.cyan, background: "#060C1A", borderRadius: 12, padding: "14px 18px", border: `1px solid ${C.blue}44` }}>
                &gt; tambahkan halaman login<br />
                <span style={{ color: C.gray2 }}>✓ membaca 14 file · ✓ edit 3 file</span>
              </div>
            )}
          </Card>
        ))}
      </div>
    </AbsoluteFill>
    <Subtitle text="Claude Code adalah coding agent." />
  </Bg>
);
