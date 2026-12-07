import React, { createContext, useContext } from "react";
import { AbsoluteFill, Audio, Easing, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { RATIO } from "./ratios";

// ---------- brand ----------
const C = {
  night: "#050909", surface: "#0d1716", line: "#1b2928", ink: "#eef4f3", soft: "#b4c3c1", muted: "#7f918f",
  teal: "#2ab9bb", tealInk: "#a3ebe7", heart: "#d92235",
};
const SERIF = "Fraunces, Georgia, serif";
const SANS = "Figtree, Helvetica, Arial, sans-serif";
const EASE = Easing.bezier(0.22, 1, 0.36, 1);
const IN_OUT = Easing.bezier(0.65, 0, 0.35, 1);

const VCtx = createContext(false);
const useV = () => useContext(VCtx);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ramp = (f: number, a: number, b: number, from = 0, to = 1, e = EASE) => interpolate(f, [a, b], [from, to], { ...clamp, easing: e });
const img = (n: string) => staticFile(`s/${n}.jpg`);

// ---------- fonts ----------
const fontCss = [
  ["Fraunces", "fraunces-latin-400-normal", 400, "normal"], ["Fraunces", "fraunces-latin-500-normal", 500, "normal"], ["Fraunces", "fraunces-latin-600-normal", 600, "normal"],
  ["Fraunces", "fraunces-latin-400-italic", 400, "italic"], ["Fraunces", "fraunces-latin-500-italic", 500, "italic"],
  ["Figtree", "figtree-latin-400-normal", 400, "normal"], ["Figtree", "figtree-latin-500-normal", 500, "normal"], ["Figtree", "figtree-latin-600-normal", 600, "normal"], ["Figtree", "figtree-latin-700-normal", 700, "normal"],
].map(([fam, file, w, s]) => `@font-face{font-family:${fam};src:url(${staticFile(`fonts/${file}.woff2`)}) format('woff2');font-weight:${w};font-style:${s};font-display:block}`).join("");

// ---------- background ----------
const Background: React.FC = () => {
  const f = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const a = Math.sin(f / 90) * 80, b = Math.cos(f / 110) * 90;
  return (
    <AbsoluteFill style={{ background: C.night, overflow: "hidden" }}>
      <div style={{ position: "absolute", width: width * 0.9, height: width * 0.9, left: width * 0.55 + a, top: -width * 0.35 + b, borderRadius: "50%", background: "radial-gradient(circle, rgba(42,185,187,.20), transparent 62%)" }} />
      <div style={{ position: "absolute", width: width * 0.8, height: width * 0.8, left: -width * 0.35 - b, top: height * 0.45 + a, borderRadius: "50%", background: "radial-gradient(circle, rgba(217,34,53,.16), transparent 62%)" }} />
      <AbsoluteFill style={{ backgroundImage: "radial-gradient(rgba(255,255,255,.05) 1px, transparent 1px)", backgroundSize: "34px 34px", maskImage: "radial-gradient(ellipse at center, black 30%, transparent 80%)" }} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,.6))" }} />
    </AbsoluteFill>
  );
};

// ---------- scene wrapper with cinematic in/out ----------
const Scene: React.FC<{ dur: number; children: React.ReactNode }> = ({ dur, children }) => {
  const f = useCurrentFrame();
  const o = Math.min(ramp(f, 0, 16), ramp(f, dur - 16, dur, 1, 0, IN_OUT));
  const blur = ramp(f, 0, 16, 14, 0) + ramp(f, dur - 16, dur, 0, 14, IN_OUT);
  const s = ramp(f, 0, 22, 1.05, 1) * ramp(f, dur - 16, dur, 1, 0.97, IN_OUT);
  return <AbsoluteFill style={{ opacity: o, filter: `blur(${blur}px)`, transform: `scale(${s})` }}>{children}</AbsoluteFill>;
};

// ---------- text ----------
const Words: React.FC<{ text: string; delay?: number; style?: React.CSSProperties; italicTeal?: boolean }> = ({ text, delay = 0, style, italicTeal }) => {
  const f = useCurrentFrame();
  return (
    <span style={style}>
      {text.split(" ").map((w, i) => {
        const t = ramp(f, delay + i * 3, delay + i * 3 + 18);
        return (
          <span key={i} style={{ display: "inline-block", opacity: t, transform: `translateY(${(1 - t) * 28}px)`, filter: `blur(${(1 - t) * 8}px)`, marginRight: "0.24em", ...(italicTeal ? { fontStyle: "italic", background: `linear-gradient(90deg, ${C.tealInk}, ${C.teal})`, WebkitBackgroundClip: "text", color: "transparent", paddingRight: 4 } : {}) }}>
            {w}
          </span>
        );
      })}
    </span>
  );
};

const Caption: React.FC<{ eyebrow: string; title: string; accent?: string; sub?: string; align?: "left" | "center"; delay?: number; size?: number }> = ({ eyebrow, title, accent, sub, align = "left", delay = 4, size }) => {
  const f = useCurrentFrame();
  const v = useV();
  const fs = size ?? (v ? 84 : 76);
  const subT = ramp(f, delay + 18, delay + 38);
  const eb = ramp(f, delay - 4, delay + 14);
  return (
    <div style={{ textAlign: v ? "center" : align, fontFamily: SANS }}>
      <div style={{ display: "inline-flex", alignItems: "center", gap: 14, opacity: eb, transform: `translateY(${(1 - eb) * 12}px)`, color: C.teal, fontWeight: 700, letterSpacing: "0.28em", fontSize: v ? 26 : 22, textTransform: "uppercase" }}>
        <span style={{ width: 36 * eb, height: 2, background: C.teal, boxShadow: `0 0 12px ${C.teal}` }} />
        {eyebrow}
      </div>
      <div style={{ fontFamily: SERIF, fontWeight: 500, fontSize: fs, lineHeight: 1.04, letterSpacing: "-0.02em", color: C.ink, marginTop: 22 }}>
        <Words text={title} delay={delay} />
        {accent && <><br /><Words text={accent} delay={delay + 8} italicTeal /></>}
      </div>
      {sub && <p style={{ marginTop: 26, fontSize: v ? 34 : 28, lineHeight: 1.45, color: C.soft, opacity: subT, transform: `translateY(${(1 - subT) * 14}px)`, maxWidth: v ? 920 : 640, marginLeft: v || align === "center" ? "auto" : 0, marginRight: v || align === "center" ? "auto" : 0 }}>{sub}</p>}
    </div>
  );
};

// ---------- devices ----------
const Browser: React.FC<{ src: string; width: number; url?: string; scroll?: number; style?: React.CSSProperties; zoom?: number; origin?: string; children?: React.ReactNode }> = ({ src, width, url = "premiermedicalsupply.com", scroll = 0, style, zoom = 1, origin = "50% 0%", children }) => {
  const bar = width * 0.034;
  const vh = width * 0.625;
  return (
    <div style={{ width, borderRadius: width * 0.014, overflow: "hidden", background: "#0b1312", border: "1px solid rgba(163,235,231,.14)", boxShadow: `0 ${width * 0.04}px ${width * 0.09}px rgba(0,0,0,.65), 0 0 ${width * 0.05}px rgba(42,185,187,.12)`, ...style }}>
      <div style={{ height: bar, display: "flex", alignItems: "center", padding: `0 ${bar * 0.5}px`, gap: bar * 0.22, background: "#101b1a", borderBottom: "1px solid rgba(255,255,255,.06)" }}>
        {["#ff5f57", "#febc2e", "#28c840"].map((c) => <span key={c} style={{ width: bar * 0.26, height: bar * 0.26, borderRadius: "50%", background: c, opacity: 0.85 }} />)}
        <div style={{ margin: "0 auto", padding: `${bar * 0.1}px ${bar * 0.9}px`, borderRadius: 999, background: "rgba(255,255,255,.06)", color: C.muted, fontFamily: SANS, fontSize: bar * 0.38, display: "flex", alignItems: "center", gap: bar * 0.18 }}>
          <svg width={bar * 0.3} height={bar * 0.3} viewBox="0 0 24 24" fill="none" stroke={C.muted} strokeWidth="2.4"><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></svg>
          {url}
        </div>
        <span style={{ width: bar * 1.2 }} />
      </div>
      <div style={{ position: "relative", height: vh, overflow: "hidden" }}>
        <div style={{ transform: `scale(${zoom})`, transformOrigin: origin, width: "100%", height: "100%" }}>
          <Img src={src} style={{ width: "100%", display: "block", transform: `translateY(${-scroll}px)` }} />
        </div>
        {children}
      </div>
    </div>
  );
};

const Phone: React.FC<{ src: string; width: number; scroll?: number; style?: React.CSSProperties }> = ({ src, width, scroll = 0, style }) => (
  <div style={{ width, height: width * 2.164, borderRadius: width * 0.14, padding: width * 0.03, background: "linear-gradient(145deg,#2a3534,#0c1211)", boxShadow: `0 ${width * 0.08}px ${width * 0.2}px rgba(0,0,0,.7), inset 0 0 0 1.5px rgba(255,255,255,.12)`, ...style }}>
    <div style={{ position: "relative", width: "100%", height: "100%", borderRadius: width * 0.115, overflow: "hidden", background: "#000" }}>
      <Img src={src} style={{ width: "100%", display: "block", transform: `translateY(${-scroll}px)` }} />
      <div style={{ position: "absolute", top: width * 0.03, left: "50%", transform: "translateX(-50%)", width: width * 0.3, height: width * 0.085, borderRadius: 99, background: "#000" }} />
    </div>
  </div>
);

const Pill: React.FC<{ children: React.ReactNode; at: number; style?: React.CSSProperties; big?: boolean }> = ({ children, at, style, big }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: f - at, fps, config: { damping: 14, stiffness: 160 } });
  return (
    <div style={{ position: "absolute", display: "inline-flex", alignItems: "center", gap: 12, padding: big ? "16px 26px" : "12px 22px", borderRadius: 999, background: "rgba(8,18,18,.88)", border: "1px solid rgba(42,185,187,.45)", color: C.ink, fontFamily: SANS, fontWeight: 600, fontSize: big ? 28 : 24, whiteSpace: "nowrap", boxShadow: "0 18px 50px rgba(0,0,0,.55), 0 0 24px rgba(42,185,187,.22)", opacity: Math.min(1, s * 1.4), transform: `scale(${0.6 + 0.4 * s})`, transformOrigin: "left center", backdropFilter: "blur(8px)", ...style }}>
      <span style={{ width: 10, height: 10, borderRadius: 99, background: C.teal, boxShadow: `0 0 12px ${C.teal}` }} />
      {children}
    </div>
  );
};

// 3D settle used for hero devices
const useTilt = (delay = 0) => {
  const f = useCurrentFrame();
  const t = ramp(f, delay, delay + 40);
  return { transform: `perspective(2400px) rotateY(${-16 + 12 * t}deg) rotateX(${9 - 6 * t}deg) translateY(${(1 - t) * 90}px)`, opacity: ramp(f, delay, delay + 14) };
};

// Split layout: caption + visual (horizontal) or stacked (vertical)
const Split: React.FC<{ caption: React.ReactNode; visual: React.ReactNode; flip?: boolean; capW?: number }> = ({ caption, visual, flip, capW = 540 }) => {
  const v = useV();
  if (v) {
    return (
      <AbsoluteFill style={{ flexDirection: "column", alignItems: "center", padding: "170px 60px 0" }}>
        <div style={{ width: "100%" }}>{caption}</div>
        <div style={{ flex: 1, width: "100%", display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>{visual}</div>
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill style={{ flexDirection: flip ? "row-reverse" : "row", alignItems: "center", padding: "0 90px", gap: 50 }}>
      <div style={{ width: capW, flexShrink: 0 }}>{caption}</div>
      <div style={{ flex: 1, height: "100%", display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>{visual}</div>
    </AbsoluteFill>
  );
};

// ---------- heart + heartbeat ----------
const ECG = "0,78.5 150,78.5 172,30 196,128 218,52 234,78.5 720,78.5";
const HeartBeat: React.FC<{ start?: number; w: number }> = ({ start = 0, w }) => {
  const f = useCurrentFrame() - start;
  const draw = ramp(f, 0, 42, 0, 1, IN_OUT);
  const heartIn = spring({ frame: f - 20, fps: 30, config: { damping: 11, stiffness: 120 } });
  const beat = (at: number) => Math.exp(-Math.pow((f - at) / 3.2, 2)) * 0.16 + Math.exp(-Math.pow((f - at - 9) / 3, 2)) * 0.09;
  const pulse = 1 + beat(34) + beat(64) + beat(94) + beat(124) + beat(154);
  const h = w * (160 / 720);
  return (
    <div style={{ position: "relative", width: w, height: h }}>
      <svg viewBox="0 0 720 160" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} fill="none">
        <polyline points={ECG} stroke="rgba(42,185,187,.18)" strokeWidth={3} />
        <polyline points={ECG} pathLength={1000} strokeDasharray="1000" strokeDashoffset={1000 * (1 - draw)} stroke={C.teal} strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" style={{ filter: "drop-shadow(0 0 10px rgba(42,185,187,.9))" }} />
      </svg>
      <div style={{ position: "absolute", left: "50%", top: "50%", width: h * 0.95, height: h * 0.95, transform: `translate(-50%,-50%) scale(${heartIn * pulse})`, filter: `drop-shadow(0 0 ${30 * pulse}px rgba(217,34,53,.65))` }}>
        <Img src={staticFile("heart.png")} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
      </div>
    </div>
  );
};

// =====================================================================
// Scenes
// =====================================================================
const Intro: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const v = useV();
  const t = ramp(f, 62, 92);
  return (
    <Scene dur={dur}>
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", flexDirection: "column" }}>
        <HeartBeat w={v ? 980 : 1100} />
        <div style={{ marginTop: 30, textAlign: "center", fontFamily: SERIF, fontSize: v ? 92 : 104, color: C.ink, letterSpacing: "-0.02em", opacity: t, transform: `translateY(${(1 - t) * 30}px)`, filter: `blur(${(1 - t) * 10}px)`, lineHeight: 1.05 }}>
          Premier {v && <br />}<span style={{ color: C.teal }}>Medical Supply</span>
        </div>
        <div style={{ marginTop: 26, fontFamily: SANS, color: C.soft, fontSize: v ? 30 : 28, letterSpacing: "0.32em", textTransform: "uppercase", opacity: ramp(f, 84, 104) }}>
          Sitio web · Portal del equipo
        </div>
      </AbsoluteFill>
    </Scene>
  );
};

const SiteHero: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const v = useV();
  const tilt = useTilt(6);
  return (
    <Scene dur={dur}>
      <Split
        caption={<Caption eyebrow="01 · Sitio web" title="Cuidado en casa," accent="con corazón." sub="Diseño oscuro y elegante. Al abrir, el corazón late mientras la línea azul lo cruza." />}
        visual={<div style={tilt}><Browser src={img("site-home")} width={v ? 960 : 1080} zoom={1 + f * 0.0007} origin="50% 30%" /></div>}
      />
    </Scene>
  );
};

const HomeScroll: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const v = useV();
  const W = v ? 960 : 1100;
  const max = W * (RATIO["site-home-full"] - 0.625);
  const sc = ramp(f, 10, dur - 10, 0, max * 0.86, IN_OUT);
  const items = ["Productos destacados", "Cómo funciona en 3 pasos", "Sección de la dueña", "Para doctores y hospitales", "Preguntas frecuentes", "Zonas de servicio"];
  const list = (
    <div style={{ marginTop: 34, display: "grid", gap: 14, gridTemplateColumns: v ? "1fr 1fr" : "1fr" }}>
      {items.map((it, i) => {
        const t = ramp(f, 22 + i * 16, 36 + i * 16);
        return (
          <div key={it} style={{ display: "flex", alignItems: "center", gap: 14, fontFamily: SANS, fontSize: v ? 30 : 27, color: C.ink, opacity: 0.25 + 0.75 * t, transform: `translateX(${(1 - t) * -16}px)` }}>
            <span style={{ width: 30, height: 30, borderRadius: 99, border: `2px solid ${t > 0.5 ? C.teal : C.line}`, display: "grid", placeItems: "center", color: C.teal, fontSize: 18, background: t > 0.5 ? "rgba(42,185,187,.12)" : "transparent" }}>{t > 0.5 ? "✓" : ""}</span>
            {it}
          </div>
        );
      })}
    </div>
  );
  return (
    <Scene dur={dur}>
      <Split
        flip
        capW={520}
        caption={<div><Caption eyebrow="Una página que vende" title="Todo lo que la" accent="familia busca." size={v ? 80 : 68} />{list}</div>}
        visual={<Browser src={img("site-home-full")} width={W} scroll={sc} />}
      />
    </Scene>
  );
};

const Bilingual: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const v = useV();
  const { fps } = useVideoConfig();
  const ph = spring({ frame: f - 18, fps, config: { damping: 15 } });
  const sw = ramp(f, 60, 74);
  const toggle = (
    <div style={{ display: "inline-flex", marginTop: 30, padding: 6, borderRadius: 999, background: "rgba(255,255,255,.06)", border: "1px solid rgba(255,255,255,.1)", position: "relative", fontFamily: SANS, fontWeight: 700, fontSize: 26 }}>
      <div style={{ position: "absolute", top: 6, bottom: 6, width: 110, left: 6 + 110 * sw, borderRadius: 999, background: C.teal, boxShadow: `0 0 24px ${C.teal}` }} />
      {["EN  /", "ES  /es"].map((l, i) => <div key={l} style={{ position: "relative", width: 110, textAlign: "center", padding: "10px 0", color: (i === 1) === sw > 0.5 ? "#031414" : C.soft }}>{l}</div>)}
    </div>
  );
  return (
    <Scene dur={dur}>
      <Split
        caption={<div style={{ textAlign: v ? "center" : "left" }}><Caption eyebrow="Bilingüe de verdad" title="English &" accent="español." sub="Cada página existe en los dos idiomas. Inglés en la raíz y español en /es, con el mismo diseño." />{toggle}</div>}
        visual={
          <div style={{ position: "relative", width: v ? 960 : 1060, height: v ? 1000 : 820 }}>
            <div style={{ position: "absolute", left: 0, top: v ? 60 : 90, ...useTilt(0) }}><Browser src={img("site-home")} width={v ? 820 : 880} /></div>
            <div style={{ position: "absolute", right: v ? 10 : 0, top: v ? 300 : 40, transform: `translateY(${(1 - ph) * 300}px) rotate(${(1 - ph) * 8}deg)`, opacity: Math.min(1, ph * 2) }}>
              <Phone src={img("m-home-es")} width={v ? 330 : 340} />
            </div>
          </div>
        }
      />
    </Scene>
  );
};

const Seo: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const v = useV();
  const { fps } = useVideoConfig();
  const cards: [string, string][] = [["site-products", "Productos"], ["site-insurance", "Seguros"], ["site-guides", "Guías"], ["site-faq", "Preguntas frecuentes"], ["site-area-horizon", "Zonas: Horizon City y más"], ["site-about", "Conozca a la dueña"]];
  const cw = v ? 440 : 390;
  return (
    <Scene dur={dur}>
      <AbsoluteFill style={{ alignItems: "center", paddingTop: v ? 170 : 64 }}>
        <Caption align="center" eyebrow="SEO local" title="Hecho para aparecer" accent="en Google." size={v ? 80 : 58} sub={v ? "Páginas por producto, seguro, guías, FAQ y cada zona de servicio, con datos estructurados." : undefined} />
        <div style={{ marginTop: v ? 70 : 40, display: "grid", gridTemplateColumns: `repeat(${v ? 2 : 3}, ${cw}px)`, gap: v ? 40 : 30 }}>
          {cards.map(([src, label], i) => {
            const s = spring({ frame: f - 14 - i * 6, fps, config: { damping: 16, stiffness: 110 } });
            const drift = Math.sin((f + i * 20) / 30) * 4;
            return (
              <div key={src} style={{ opacity: Math.min(1, s * 1.5), transform: `translateY(${(1 - s) * 120 + drift}px) scale(${0.85 + 0.15 * s})` }}>
                <Browser src={img(src)} width={cw} />
                <div style={{ marginTop: 14, fontFamily: SANS, fontWeight: 600, fontSize: v ? 28 : 24, color: C.ink, textAlign: "center" }}>{label}</div>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </Scene>
  );
};

const Forms: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const v = useV();
  const W = v ? 820 : 900;
  const sc = ramp(f, 10, dur, 0, W * 0.35, IN_OUT);
  const psc = ramp(f, 20, dur, 0, 900, IN_OUT);
  const chips = ["Pedido de productos", "Equipo médico", "Revisar mi seguro", "Referidos de doctores"];
  return (
    <Scene dur={dur}>
      <Split
        caption={
          <div>
            <Caption eyebrow="Formularios" title="Una solicitud" accent="en 2 minutos." sub="Cada envío entra al portal al instante y avisa al equipo por correo." size={v ? 80 : 70} />
            <div style={{ marginTop: 30, display: "flex", flexWrap: "wrap", gap: 12, justifyContent: v ? "center" : "flex-start" }}>
              {chips.map((c, i) => { const t = ramp(f, 30 + i * 7, 46 + i * 7); return <span key={c} style={{ opacity: t, transform: `scale(${0.8 + 0.2 * t})`, padding: "10px 20px", borderRadius: 999, border: `1px solid ${i === 0 ? C.heart : "rgba(255,255,255,.14)"}`, background: i === 0 ? "rgba(217,34,53,.18)" : "rgba(255,255,255,.04)", fontFamily: SANS, fontSize: v ? 26 : 22, fontWeight: 600, color: C.ink }}>{c}</span>; })}
            </div>
          </div>
        }
        visual={
          <div style={{ position: "relative", width: v ? 960 : 1060, height: v ? 900 : 800 }}>
            <div style={{ position: "absolute", left: 0, top: v ? 40 : 110, ...useTilt(0) }}><Browser src={img("site-request-full")} width={W} scroll={sc} url="premiermedicalsupply.com/request" /></div>
            <div style={{ position: "absolute", right: 0, top: v ? 240 : 30, transform: `translateY(${ramp(f, 10, 40, 260, 0)}px)` }}><Phone src={img("m-request-es-full")} width={v ? 320 : 330} scroll={psc} /></div>
          </div>
        }
      />
    </Scene>
  );
};

const PortalIntro: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const v = useV();
  const W = v ? 960 : 1060;
  const H = W * 0.625;
  const swap = ramp(f, 62, 70);
  const cx = interpolate(f, [20, 55], [0.72, 0.25], { ...clamp, easing: IN_OUT }), cy = interpolate(f, [20, 55], [0.95, 0.693], { ...clamp, easing: IN_OUT });
  const click = ramp(f, 56, 62) - ramp(f, 62, 72);
  const ring = ramp(f, 58, 80);
  return (
    <Scene dur={dur}>
      <Split
        caption={<Caption eyebrow="02 · Portal del equipo" title="Todo el negocio," accent="en un solo lugar." sub="Acceso privado solo para el personal autorizado, con contraseña o enlace por correo." />}
        visual={
          <div style={useTilt(4)}>
            <Browser src={img("portal-login-filled")} width={W} url="premiermedicalsupply.com/portal">
              <Img src={img("portal-login-loading")} style={{ position: "absolute", inset: 0, width: "100%", opacity: swap }} />
              <div style={{ position: "absolute", left: cx * W - 30, top: cy * H - 30, width: 60, height: 60, borderRadius: 99, border: `3px solid ${C.teal}`, opacity: (1 - ring) * (ring > 0 ? 1 : 0), transform: `scale(${0.4 + ring * 1.4})` }} />
              <svg style={{ position: "absolute", left: cx * W, top: cy * H, transform: `scale(${1 - click * 0.2})`, transformOrigin: "0 0", filter: "drop-shadow(0 4px 8px rgba(0,0,0,.5))" }} width="34" height="40" viewBox="0 0 24 28"><path d="M2 2l18 11-8 1.6 4.6 9-3.4 1.8-4.6-9L2 22z" fill="#fff" stroke="#000" strokeWidth="1.4" strokeLinejoin="round" /></svg>
            </Browser>
          </div>
        }
      />
    </Scene>
  );
};

const Dashboard: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const v = useV();
  const W = v ? 980 : 1080;
  return (
    <Scene dur={dur}>
      <Split
        capW={540}
        caption={<Caption eyebrow="Dashboard" title="El día," accent="de un vistazo." sub="Nuevos por contactar, seguimientos vencidos, solicitudes y visitas de 30 días, y el embudo completo." size={v ? 84 : 70} />}
        visual={
          <div style={{ position: "relative", ...useTilt(0) }}>
            <Browser src={img("portal-dashboard")} width={W} zoom={ramp(f, 20, dur, 1, 1.22, IN_OUT)} origin="62% 10%" url="premiermedicalsupply.com/portal" />
            <Pill at={40} style={{ left: v ? 20 : -30, top: W * 0.2 }}>8 por contactar hoy</Pill>
            <Pill at={56} style={{ right: 20, top: W * 0.42 }}>Visitas → solicitudes</Pill>
          </div>
        }
      />
    </Scene>
  );
};

const LeadDetail: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const v = useV();
  const W = v ? 980 : 1080;
  const max = W * (RATIO["portal-lead-full"] - 0.625);
  const sc = ramp(f, 30, dur - 20, 0, max * 0.62, IN_OUT);
  return (
    <Scene dur={dur}>
      <Split
        flip
        capW={540}
        caption={<Caption eyebrow="Ficha del cliente" title="Cada solicitud," accent="bajo control." sub="Llamar, texto o WhatsApp en un toque, plantillas, notas, estado, responsable, documentos y resurtidos." size={v ? 80 : 68} />}
        visual={
          <div style={{ position: "relative" }}>
            <Browser src={img("portal-lead-full")} width={W} scroll={sc} url="premiermedicalsupply.com/portal/leads" />
            <Pill at={22} style={{ left: v ? 24 : -30, top: W * 0.1 }}>Llamar · Texto · WhatsApp</Pill>
            <Pill at={50} style={{ left: v ? 24 : -30, top: W * 0.3 }}>Plantillas de mensaje</Pill>
            <Pill at={78} style={{ right: 24, top: W * 0.16 }}>Estado y responsable</Pill>
            <Pill at={104} style={{ right: 24, top: W * 0.4 }}>Checklist de documentos</Pill>
            <Pill at={126} style={{ left: v ? 24 : -30, top: W * 0.5 }}>Historial automático</Pill>
          </div>
        }
      />
    </Scene>
  );
};

const Pipeline: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const v = useV();
  const W = v ? 980 : 1080;
  const H = W * 0.625;
  // card "María Delgado" in column New, dragged to Contacted
  const crop = { x: 0.202, y: 0.168, w: 0.115, h: 0.096 };
  const t = ramp(f, 34, 78, 0, 1, IN_OUT);
  const lift = ramp(f, 26, 36) - ramp(f, 78, 90);
  const dx = t * 0.417 * W, dy = t * 0.165 * H;
  return (
    <Scene dur={dur}>
      <Split
        caption={<Caption eyebrow="Pipeline" title="Arrastra," accent="suelta, listo." sub="Mueve cada solicitud de Nuevo a Entregado. Cada cambio queda en el historial del cliente." size={v ? 84 : 72} />}
        visual={
          <div style={useTilt(0)}>
            <Browser src={img("portal-pipeline")} width={W} url="premiermedicalsupply.com/portal/pipeline">
              <div style={{ position: "absolute", left: crop.x * W, top: crop.y * H, width: crop.w * W, height: crop.h * H, background: "#f3efe8", borderRadius: 8, opacity: ramp(f, 30, 34) * 0.9 }} />
              <div style={{ position: "absolute", left: crop.x * W + dx, top: crop.y * H + dy, width: crop.w * W, height: crop.h * H, overflow: "hidden", borderRadius: 8, transform: `rotate(${lift * 3}deg) scale(${1 + lift * 0.08})`, boxShadow: `0 ${lift * 26}px ${lift * 50}px rgba(0,0,0,${0.35 * lift}), 0 0 0 ${lift * 2}px ${C.teal}` }}>
                <Img src={img("portal-pipeline")} style={{ width: W, position: "absolute", left: -crop.x * W, top: -crop.y * H }} />
              </div>
            </Browser>
          </div>
        }
      />
    </Scene>
  );
};

const CalendarRefills: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const v = useV();
  const { fps } = useVideoConfig();
  const s = spring({ frame: f - 30, fps, config: { damping: 15 } });
  return (
    <Scene dur={dur}>
      <Split
        flip
        caption={<Caption eyebrow="Agenda" title="Calendario y" accent="resurtidos." sub="Entregas, recolecciones y citas. Pedidos mensuales con recordatorio automático antes de cada fecha." size={v ? 84 : 72} />}
        visual={
          <div style={{ position: "relative", width: v ? 980 : 1100, height: v ? 900 : 820 }}>
            <div style={{ position: "absolute", left: 0, top: v ? 0 : 40, ...useTilt(0) }}><Browser src={img("portal-calendar")} width={v ? 900 : 960} url="premiermedicalsupply.com/portal/calendar" /></div>
            <div style={{ position: "absolute", right: 0, bottom: v ? 40 : 30, opacity: Math.min(1, s * 1.5), transform: `translateY(${(1 - s) * 160}px)` }}><Browser src={img("portal-refills")} width={v ? 620 : 640} url="…/portal/refills" /></div>
          </div>
        }
      />
    </Scene>
  );
};

const Analytics: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const v = useV();
  const W = v ? 980 : 1080;
  return (
    <Scene dur={dur}>
      <Split
        caption={<Caption eyebrow="Analíticas propias" title="Saber qué" accent="sí funciona." sub="Visitas, páginas, de dónde llegan, toques al teléfono y conversión. Sin cookies y sin terceros." size={v ? 84 : 72} />}
        visual={
          <div style={{ position: "relative", ...useTilt(0) }}>
            <Browser src={img("portal-analytics-full")} width={W} scroll={ramp(f, 40, dur, 0, W * 0.3, IN_OUT)} url="premiermedicalsupply.com/portal/analytics" />
            <Pill at={30} style={{ left: v ? 20 : -30, top: W * 0.12 }}>1,578 visitas · 30 días</Pill>
            <Pill at={48} style={{ right: 20, top: W * 0.36 }}>164 toques a “Llamar”</Pill>
          </div>
        }
      />
    </Scene>
  );
};

const ICONS: Record<string, string> = {
  bell: "M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 21h4",
  csv: "M6 3h9l4 4v14H6zM14 3v5h5M9 13h6M9 17h6",
  phone: "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z",
  building: "M4 20V6l8-3 8 3v14M9 20v-5h6v5M9 9h.01M15 9h.01",
  chat: "M4 5h16v11H8l-4 4zM8 9h8M8 12h5",
  team: "M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 20a6 6 0 0 1 12 0M17 11a3 3 0 0 0 0-6M21 20a6 6 0 0 0-4-5.6",
  help: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.7M12 17h.01",
  mail: "M3 6h18v12H3zM3 7l9 6 9-6",
};
const More: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const v = useV();
  const { fps } = useVideoConfig();
  const tiles: [string, string, string][] = [
    ["bell", "Alertas en vivo", "Llega una solicitud y aparece al instante"],
    ["csv", "Exportar a CSV", "Toda la bandeja, a Excel en un clic"],
    ["phone", "Registrar llamadas", "Pedidos por teléfono o en tienda"],
    ["building", "Directorio de referidores", "Doctores, clínicas y hospitales"],
    ["chat", "Plantillas", "WhatsApp, texto y correo, EN y ES"],
    ["team", "Equipo y permisos", "Quién entra y con qué rol"],
    ["help", "Botón “?” de ayuda", "Guía en español en cada pantalla"],
    ["mail", "Resumen diario", "Un correo cada mañana con lo del día"],
  ];
  return (
    <Scene dur={dur}>
      <AbsoluteFill style={{ opacity: 0.18, filter: "blur(18px)" }}><Img src={img("portal-help")} style={{ width: "100%", height: "100%", objectFit: "cover" }} /></AbsoluteFill>
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", flexDirection: "column" }}>
        <Caption align="center" eyebrow="Y además" title="Pensado para el" accent="día a día." size={v ? 84 : 68} />
        <div style={{ marginTop: v ? 70 : 56, display: "grid", gridTemplateColumns: `repeat(${v ? 2 : 4}, ${v ? 450 : 370}px)`, gap: 22 }}>
          {tiles.map(([ic, t, d], i) => {
            const s = spring({ frame: f - 16 - i * 4, fps, config: { damping: 15, stiffness: 130 } });
            return (
              <div key={t} style={{ opacity: Math.min(1, s * 1.5), transform: `translateY(${(1 - s) * 60}px)`, padding: v ? "30px 28px" : "28px 26px", borderRadius: 24, background: "linear-gradient(160deg, rgba(20,38,37,.92), rgba(9,17,17,.92))", border: "1px solid rgba(163,235,231,.12)", boxShadow: "0 20px 50px rgba(0,0,0,.4)" }}>
                <div style={{ width: 54, height: 54, borderRadius: 16, display: "grid", placeItems: "center", background: i === 6 ? "rgba(217,34,53,.18)" : "rgba(42,185,187,.14)" }}>
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke={i === 6 ? "#ff6b78" : C.teal} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={ICONS[ic]} /></svg>
                </div>
                <div style={{ marginTop: 18, fontFamily: SANS, fontWeight: 700, fontSize: v ? 30 : 26, color: C.ink }}>{t}</div>
                <div style={{ marginTop: 6, fontFamily: SANS, fontSize: v ? 24 : 20, color: C.soft, lineHeight: 1.35 }}>{d}</div>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </Scene>
  );
};

const Outro: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const v = useV();
  const t = ramp(f, 40, 66);
  const t2 = ramp(f, 56, 80);
  return (
    <Scene dur={dur + 20}>
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", flexDirection: "column" }}>
        <HeartBeat w={v ? 900 : 900} />
        <div style={{ marginTop: 20, fontFamily: SERIF, fontSize: v ? 88 : 92, color: C.ink, letterSpacing: "-0.02em", opacity: t, transform: `translateY(${(1 - t) * 24}px)`, textAlign: "center", lineHeight: 1.05 }}>
          Premier {v && <br />}<span style={{ color: C.teal }}>Medical Supply</span>
        </div>
        <div style={{ marginTop: 22, fontFamily: SERIF, fontStyle: "italic", fontSize: v ? 44 : 40, color: C.tealInk, opacity: t2 }}>Sitio web bilingüe + Portal CRM</div>
        <div style={{ marginTop: 34, display: "flex", gap: 16, opacity: t2, fontFamily: SANS, fontWeight: 600, fontSize: v ? 28 : 26, flexDirection: v ? "column" : "row", alignItems: "center" }}>
          <span style={{ padding: "14px 30px", borderRadius: 999, background: C.heart, color: "#fff", boxShadow: "0 12px 40px rgba(217,34,53,.45)" }}>(915) 594-3333</span>
          <span style={{ padding: "14px 30px", borderRadius: 999, border: "1px solid rgba(255,255,255,.18)", color: C.ink }}>El Paso, TX</span>
        </div>
      </AbsoluteFill>
    </Scene>
  );
};

// =====================================================================
const SCENES: [React.FC<{ dur: number }>, number][] = [
  [Intro, 140], [SiteHero, 135], [HomeScroll, 155], [Bilingual, 150], [Seo, 150], [Forms, 140],
  [PortalIntro, 130], [Dashboard, 135], [LeadDetail, 160], [Pipeline, 130], [CalendarRefills, 135], [Analytics, 130], [More, 140], [Outro, 140],
];
const OVERLAP = 14;
export const STARTS = SCENES.reduce<number[]>((acc, [, d], i) => [...acc, i === 0 ? 0 : acc[i - 1] + SCENES[i - 1][1] - OVERLAP], []);
export const TOTAL = STARTS[STARTS.length - 1] + SCENES[SCENES.length - 1][1] + 20;

export const Promo: React.FC<{ vertical: boolean }> = ({ vertical }) => {
  const f = useCurrentFrame();
  const prog = f / TOTAL;
  return (
    <VCtx.Provider value={vertical}>
      <style>{fontCss}</style>
      <Background />
      {SCENES.map(([S, d], i) => (
        <Sequence key={i} from={STARTS[i]} durationInFrames={i === SCENES.length - 1 ? d + 20 : d}>
          <S dur={d} />
        </Sequence>
      ))}
      {/* thin progress line, like the site's heartbeat bar */}
      <div style={{ position: "absolute", left: 0, bottom: 0, height: 4, width: `${prog * 100}%`, background: `linear-gradient(90deg, transparent, ${C.teal})`, boxShadow: `0 0 14px ${C.teal}`, opacity: 0.7 }} />
      <Audio src={staticFile("music.wav")} volume={(fr) => interpolate(fr, [0, 15, TOTAL - 45, TOTAL], [0, 1, 1, 0], clamp)} />
    </VCtx.Provider>
  );
};
