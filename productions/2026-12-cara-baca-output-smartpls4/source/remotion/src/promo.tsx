import React from "react";
import { Easing, Img, interpolate, staticFile } from "remotion";
import { P, Icon, Brand, Cursor, fontFamily, mono } from "./theme";
import { useT, springAt, clamp } from "./lib";

/** Tablet mockup showing the Playbook cover, with 3D pose, glare and a light sweep. */
export const Tablet: React.FC<{ x: number; y: number; w?: number; rotY?: number; rotX?: number; scale?: number; sweep?: number; opacity?: number; float?: boolean }> = ({ x, y, w = 470, rotY = -14, rotX = 4, scale = 1, sweep = -1, opacity = 1, float = true }) => {
  const t = useT();
  const h = w * 1.36;
  const fy = float ? Math.sin(t * 1.4) * 8 : 0;
  return (
    <div style={{ position: "absolute", left: x, top: y + fy, width: w, height: h, transform: `perspective(1800px) rotateY(${rotY}deg) rotateX(${rotX}deg) scale(${scale})`, opacity, transformStyle: "preserve-3d" }}>
      <div style={{ position: "absolute", inset: -4, borderRadius: w * 0.075, background: "linear-gradient(135deg, #E6E8EC, #9EA3AB 45%, #F4F5F7 70%, #8D929A)", boxShadow: "0 60px 90px #0F172A40, 0 18px 30px #0F172A2A" }} />
      <div style={{ position: "absolute", inset: 0, borderRadius: w * 0.07, background: "#15181D", padding: w * 0.045 }}>
        <div style={{ position: "relative", width: "100%", height: "100%", borderRadius: w * 0.03, overflow: "hidden", background: "#0B1B44" }}>
          <Img src={staticFile("private/docs/cover.png")} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(125deg, #FFFFFF30 0%, #FFFFFF00 38%)" }} />
          {sweep > -0.5 && sweep < 1.5 && <div style={{ position: "absolute", top: -100, bottom: -100, width: w * 0.35, left: `${sweep * 140 - 30}%`, background: "linear-gradient(100deg, transparent, #FFFFFFAA, transparent)", transform: "skewX(-18deg)" }} />}
        </div>
      </div>
      <div style={{ position: "absolute", left: "50%", top: w * 0.018, width: 7, height: 7, borderRadius: 4, background: "#2B3038", transform: "translateX(-50%)" }} />
    </div>
  );
};

/** Small burst of sparkles around a point. */
export const Sparkles: React.FC<{ x: number; y: number; at: number; n?: number; color?: string; spread?: number }> = ({ x, y, at, n = 14, color = P.yellow, spread = 360 }) => {
  const t = useT();
  const k = t - at;
  if (k < 0 || k > 1.4) return null;
  return (
    <>
      {Array.from({ length: n }).map((_, i) => {
        const a = (i / n) * Math.PI * 2 + i * 0.37;
        const d = spread * (0.5 + 0.5 * ((i * 7) % 5) / 4) * Easing.out(Easing.cubic)(Math.min(1, k / 0.9));
        const s = (i % 3 === 0 ? 22 : 14) * (1 - k / 1.4);
        return (
          <svg key={i} width={s * 2} height={s * 2} viewBox="-10 -10 20 20" style={{ position: "absolute", left: x + Math.cos(a) * d - s, top: y + Math.sin(a) * d - s, opacity: 1 - k / 1.4, transform: `rotate(${k * 180}deg)` }}>
            <path d="M0 -10 L2.5 -2.5 L10 0 L2.5 2.5 L0 10 L-2.5 2.5 L-10 0 L-2.5 -2.5 Z" fill={i % 4 === 0 ? P.blue : color} />
          </svg>
        );
      })}
    </>
  );
};

export const FEATURES: [string, string, string][] = [
  ["layers", "Lengkap &", "Praktis"],
  ["description", "90+ Template", "Kalimat"],
  ["smart_toy", "Prompt AI", "Siap Pakai"],
  ["menu_book", "Berbasis", "Hair et al. (2022)"],
];
/** Feature row in the style of the owner's Playbook promo image. */
export const FeatureRow: React.FC<{ at: number; x: number; y: number; gap?: number; size?: number; stagger?: number }> = ({ at, x, y, gap = 44, size = 1, stagger = 0.12 }) => {
  const t = useT();
  return (
    <div style={{ position: "absolute", left: x, top: y, display: "flex", alignItems: "stretch", gap }}>
      {FEATURES.map(([ic, a, b], i) => {
        const p = springAt(t, at + i * stagger, 0.55, 14);
        return (
          <React.Fragment key={a}>
            {i > 0 && <div style={{ width: 2, background: "#11182722", opacity: Math.min(1, p * 2) }} />}
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 * size, transform: `translateY(${(1 - p) * 40}px) scale(${0.7 + 0.3 * p})`, opacity: Math.min(1, p * 1.6), minWidth: 200 * size }}>
              <Icon name={ic} size={66 * size} color={P.ink} />
              <div style={{ fontSize: 28 * size, fontWeight: 800, lineHeight: 1.12, textAlign: "center", color: P.ink }}>
                {a}
                <br />
                {b}
              </div>
            </div>
          </React.Fragment>
        );
      })}
    </div>
  );
};

/** lynk.id/resq button with pulse ring and an optional cursor click. */
export const LinkButton: React.FC<{ x: number; y: number; at: number; click?: number; size?: number; dark?: boolean }> = ({ x, y, at, click, size = 1, dark = true }) => {
  const t = useT();
  const p = springAt(t, at, 0.55, 13);
  if (p <= 0) return null;
  const pressed = click !== undefined && t >= click && t < click + 0.15;
  const ring = click !== undefined && t > click ? (t - click) % 1.2 : -1;
  const cx = click !== undefined ? interpolate(t, [at + 0.2, click - 0.05], [x + 560 * size, x + 300 * size], { ...clamp, easing: Easing.bezier(0.3, 0, 0.2, 1) }) : 0;
  const cy = click !== undefined ? interpolate(t, [at + 0.2, click - 0.05], [y + 190 * size, y + 50 * size], { ...clamp, easing: Easing.bezier(0.3, 0, 0.2, 1) }) : 0;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `scale(${(0.7 + 0.3 * p) * (pressed ? 0.95 : 1)})`, transformOrigin: "0 50%", opacity: Math.min(1, p * 1.5) }}>
      {ring >= 0 && <div style={{ position: "absolute", inset: -ring * 40, borderRadius: 999, border: `${4 * (1 - ring / 1.2)}px solid ${dark ? P.ink : P.yellow}`, opacity: 1 - ring / 1.2 }} />}
      <div style={{ display: "inline-flex", alignItems: "center", gap: 18 * size, padding: `${20 * size}px ${38 * size}px`, borderRadius: 999, background: dark ? P.ink : P.yellow, color: dark ? P.pure : P.ink, boxShadow: "0 18px 40px #0F172A40", fontFamily }}>
        <Icon name="shopping_bag" size={44 * size} color={dark ? P.yellow : P.ink} />
        <span style={{ fontFamily: mono, fontSize: 46 * size, fontWeight: 600, letterSpacing: -1 }}>lynk.id/resq</span>
        <Icon name="open_in_new" size={34 * size} color={dark ? "#FFFFFFAA" : P.ink} />
      </div>
      {click !== undefined && t > at + 0.2 && t < click + 1.0 && (
        <div style={{ position: "absolute", left: cx - x, top: cy - y, transform: `scale(${pressed ? 0.85 : 1})`, opacity: interpolate(t, [click + 0.6, click + 1.0], [1, 0], clamp) }}>
          <Cursor size={58} />
        </div>
      )}
    </div>
  );
};

/** File chip for the Playbook bundle list. */
export const FileChip: React.FC<{ name: string; desc: string; icon: string; brand?: boolean; active: boolean; at: number; width?: number }> = ({ name, desc, icon, brand, active, at, width = 760 }) => {
  const t = useT();
  const p = springAt(t, at, 0.62, 13);
  if (p <= 0) return <div style={{ height: 96 }} />;
  return (
    <div style={{ width, height: 96, display: "flex", alignItems: "center", gap: 20, padding: "0 22px", borderRadius: 18, background: P.pure, border: `2.5px solid ${active ? P.ink : "#E1E6EE"}`, boxShadow: active ? "6px 6px 0 #FFD21F" : "0 8px 20px #0F172A12", transform: `translateX(${(1 - p) * -80}px)`, opacity: Math.min(1, p * 1.5) }}>
      <div style={{ width: 62, height: 62, borderRadius: 16, background: active ? P.yellow : "#F1F4F8", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
        {brand ? <Brand name={icon} size={36} color={P.ink} /> : <Icon name={icon} size={38} color={P.ink} />}
      </div>
      <div style={{ minWidth: 0 }}>
        <div style={{ fontSize: 30, fontWeight: 800, color: P.ink }}>{name}</div>
        <div style={{ fontSize: 21, fontWeight: 600, color: P.gray, marginTop: 2, whiteSpace: "nowrap" }}>{desc}</div>
      </div>
    </div>
  );
};
