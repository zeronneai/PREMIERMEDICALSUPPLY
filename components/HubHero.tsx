"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { audiences, specialties, ui } from "@/lib/content";
import { href, type Lang } from "@/lib/site";
import { IconArrow, IconFactory, IconHospital, IconPeople, IconPlay, IconScalpel } from "./Icons";
import { openDiscover, openInquiry } from "./Triggers";

const IconGrid = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden><circle cx="6" cy="6" r="2.2" /><circle cx="18" cy="6" r="2.2" /><circle cx="6" cy="18" r="2.2" /><circle cx="18" cy="18" r="2.2" /><path d="M12 3v18M3 12h18" opacity=".5" /></svg>
);

type Node = { key: string; angle: number; label: string; title: string; body: string; cta: string; Icon: (p: { className?: string }) => React.ReactNode; to?: string; action?: () => void };

/**
 * The Premier mark at the center, with branches to every area of the site.
 * Branches draw in on load, light beams travel along them, nodes react to the mouse / finger.
 */
export function HubHero({ lang }: { lang: Lang }) {
  const es = lang === "es";
  const box = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<string | null>(null);
  const lastPointer = useRef<string>("mouse");
  const [compact, setCompact] = useState(false);

  const nodes: Node[] = [
    { key: "surgeons", angle: -128, Icon: IconScalpel, label: es ? "Cirujanos" : "Surgeons", title: audiences[0].name[lang], body: audiences[0].short[lang], cta: es ? "Ver cómo trabajamos" : "See how we work", to: audiences[0].path },
    { key: "hospitals", angle: -52, Icon: IconHospital, label: es ? "Hospitales y ASCs" : "Hospitals & ASCs", title: audiences[1].name[lang], body: audiences[1].short[lang], cta: es ? "Ver cómo trabajamos" : "See how we work", to: audiences[1].path },
    { key: "partners", angle: 8, Icon: IconFactory, label: es ? "Fabricantes" : "Manufacturers", title: audiences[2].name[lang], body: audiences[2].short[lang], cta: es ? "Ser aliado" : "Partner with us", to: audiences[2].path },
    { key: "careers", angle: 66, Icon: IconPeople, label: es ? "Únase al equipo" : "Join our team", title: ui.nav.careers[lang], body: es ? "Buscamos representantes quirúrgicos en El Paso y San Antonio." : "We're hiring surgical reps in El Paso and San Antonio.", cta: es ? "Ver puestos" : "See roles", to: "/careers" },
    { key: "discover", angle: 124, Icon: IconPlay, label: "Discover Premier", title: es ? "Descubra Premier" : "Discover Premier", body: es ? "Savanna Gutierrez cuenta por qué fundó Premier." : "Savanna Gutierrez on why she built Premier.", cta: es ? "Ver el video" : "Watch the video", action: openDiscover },
    { key: "specialties", angle: 180, Icon: IconGrid, label: es ? "7 especialidades" : "7 specialties", title: ui.nav.specialties[lang], body: specialties.map((s) => s.name[lang].split(" + ")[0]).join(" · "), cta: es ? "Explorar especialidades" : "Explore specialties", to: "/specialties" },
  ];

  useEffect(() => {
    const on = () => setCompact((box.current?.clientWidth ?? 600) < 520);
    on();
    window.addEventListener("resize", on);
    return () => window.removeEventListener("resize", on);
  }, []);

  // Parallax: the whole hub tilts toward the pointer (mouse or finger).
  useEffect(() => {
    const host = box.current, st = stage.current;
    if (!host || !st || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const set = (x: number, y: number) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        st.style.transform = `rotateX(${(-y * 9).toFixed(2)}deg) rotateY(${(x * 11).toFixed(2)}deg)`;
        st.style.setProperty("--px", `${x * 14}px`);
        st.style.setProperty("--py", `${y * 14}px`);
      });
    };
    const move = (e: PointerEvent) => {
      const r = host.getBoundingClientRect();
      const x = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width - 0.5) * 2));
      const y = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height - 0.5) * 2));
      set(x, y);
    };
    const reset = () => set(0, 0);
    const sec = host.closest("section") ?? host;
    sec.addEventListener("pointermove", move as EventListener, { passive: true });
    sec.addEventListener("pointerleave", reset);
    host.addEventListener("pointerup", (e) => { if ((e as PointerEvent).pointerType !== "mouse") setTimeout(reset, 600); });
    return () => { sec.removeEventListener("pointermove", move as EventListener); sec.removeEventListener("pointerleave", reset); cancelAnimationFrame(raf); };
  }, []);

  const rx = compact ? 37 : 39, ry = compact ? 36 : 38;
  const pos = (a: number) => ({ x: 50 + rx * Math.cos((a * Math.PI) / 180), y: 50 + ry * Math.sin((a * Math.PI) / 180) });
  const cur = nodes.find((n) => n.key === active);

  const go = (n: Node) => {
    if (n.action) n.action();
  };

  return (
    <div className="relative">
      <div ref={box} className="relative mx-auto aspect-square w-full max-w-[580px] select-none [perspective:1100px]" onPointerDown={(e) => { lastPointer.current = e.pointerType; }}>
        <div ref={stage} className="absolute inset-0 transition-transform duration-500 ease-out [transform-style:preserve-3d]">
          {/* Orbits */}
          <div aria-hidden className="pointer-events-none absolute inset-[11%] rounded-full border border-white/[.06]" />
          <div aria-hidden className="pointer-events-none absolute inset-[24%] rounded-full border border-dashed border-gold/15" />

          {/* Branches + beams */}
          <svg viewBox="0 0 100 100" className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" aria-hidden>
            <defs>
              <filter id="beamGlow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation=".6" /></filter>
            </defs>
            {nodes.map((n, i) => {
              const p = pos(n.angle);
              // Branches start at the coin's edge, so no light crosses the medallion.
              const ang = Math.atan2(p.y - 50, p.x - 50);
              const sx = 50 + 15 * Math.cos(ang), sy = 50 + 15 * Math.sin(ang);
              const mx = (sx + p.x) / 2 + (p.y - sy) * 0.18, my = (sy + p.y) / 2 - (p.x - sx) * 0.18;
              const d = `M${sx.toFixed(2)} ${sy.toFixed(2)} Q ${mx.toFixed(2)} ${my.toFixed(2)} ${p.x.toFixed(2)} ${p.y.toFixed(2)}`;
              const on = active === n.key;
              return (
                <g key={n.key}>
                  <path d={d} pathLength={100} fill="none" stroke={on ? "#e2c48a" : "rgba(226,196,138,.28)"} strokeWidth={on ? 0.5 : 0.3} className="hub-branch transition-[stroke] duration-300" style={{ ["--d" as string]: `${0.35 + i * 0.08}s` }} />
                  <path d={d} pathLength={100} fill="none" stroke="#f1dcae" strokeWidth={on ? 1.1 : 0.7} strokeLinecap="round" filter="url(#beamGlow)" className="hub-beam" style={{ ["--b" as string]: `${1.6 + i * 0.45}s`, opacity: on ? 1 : 0.75 }} />
                </g>
              );
            })}
          </svg>

          {/* Center: the Premier mark */}
          <button
            type="button"
            onClick={() => openInquiry()}
            className="hub-pop group absolute left-1/2 top-1/2 z-10 h-[27%] w-[27%] rounded-full outline-none"
            style={{ ["--d" as string]: "0.05s", transform: "translate(-50%,-50%)" }}
            aria-label={ui.nav.contact[lang]}
          >
            <span aria-hidden className="hub-ring pointer-events-none absolute inset-0 rounded-full border border-gold/50" />
            <span aria-hidden className="hub-ring pointer-events-none absolute inset-0 rounded-full border border-gold/30 [animation-delay:1.8s]" />
            <span aria-hidden className="pointer-events-none absolute -inset-[18%] rounded-full bg-[radial-gradient(closest-side,rgba(226,196,138,.35),transparent)] blur-md transition group-hover:scale-110" />
            <span className="absolute inset-0 rounded-full shadow-[0_20px_60px_-10px_rgba(226,196,138,.55)] transition duration-500 [transform:translate3d(var(--px,0),var(--py,0),40px)] group-hover:scale-[1.06]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/medsource-mark.png" alt="" className="h-full w-full" draggable={false} />
            </span>
          </button>

          {/* Nodes */}
          {nodes.map((n, i) => {
            const p = pos(n.angle);
            const on = active === n.key;
            const inner = (
              <>
                <span className={`flex h-12 w-12 items-center justify-center rounded-2xl border backdrop-blur-md transition duration-300 sm:h-14 sm:w-14 ${on ? "border-gold bg-gold text-[#1b1610] shadow-[0_0_40px_-4px_rgba(226,196,138,.8)]" : "border-white/12 bg-white/[.06] text-gold-bright group-hover:border-gold/60"}`}>
                  <n.Icon className="h-5 w-5 sm:h-6 sm:w-6" />
                </span>
                <span className={`mt-2 block max-w-[104px] text-center text-[11.5px] font-semibold leading-tight tracking-wide transition sm:text-[12.5px] ${on ? "text-cream" : "text-cream/70"}`}>{n.label}</span>
              </>
            );
            const common = {
              className: "group flex flex-col items-center outline-none",
              onMouseEnter: () => setActive(n.key),
              onFocus: () => setActive(n.key),
              onClick: (e: React.MouseEvent) => {
                // On touch, the first tap opens the preview; the second one follows the branch.
                if (lastPointer.current !== "mouse" && active !== n.key) { e.preventDefault(); setActive(n.key); return; }
                go(n);
              },
            };
            return (
              <div key={n.key} className="hub-pop absolute z-20 [transform-style:preserve-3d]" style={{ left: `${p.x}%`, top: `${p.y}%`, ["--d" as string]: `${0.9 + i * 0.09}s`, transform: "translate(-50%,-50%)" }}>
                <div className="hub-float [transform:translate3d(calc(var(--px,0px)*1.6),calc(var(--py,0px)*1.6),70px)]" style={{ ["--f" as string]: `${i * 0.7}s` }}>
                  {n.to ? <Link href={href(lang, n.to)} {...common}>{inner}</Link> : <button type="button" {...common}>{inner}</button>}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Caption: what's behind the active branch */}
      <div className="hero-anim relative mx-auto -mt-2 min-h-[118px] max-w-md text-center" style={{ ["--d" as string]: "1.4s" }} aria-live="polite">
        {cur ? (
          <div key={cur.key} className="step-in">
            <p className="font-display text-[19px] font-bold text-cream">{cur.title}</p>
            <p className="mx-auto mt-1 max-w-sm text-[14px] leading-relaxed text-cream/60">{cur.body}</p>
            {cur.to ? (
              <Link href={href(lang, cur.to)} className="mt-3 inline-flex items-center gap-1.5 text-[13px] font-semibold text-gold-bright hover:underline">{cur.cta} <IconArrow className="h-4 w-4" /></Link>
            ) : (
              <button onClick={() => go(cur)} className="mt-3 inline-flex items-center gap-1.5 text-[13px] font-semibold text-gold-bright hover:underline">{cur.cta} <IconArrow className="h-4 w-4" /></button>
            )}
          </div>
        ) : (
          <p className="pt-6 text-[12px] font-semibold uppercase tracking-[0.28em] text-cream/40">{es ? "Toque una rama · todo en un solo lugar" : "Touch a branch · everything in one place"}</p>
        )}
      </div>
    </div>
  );
}
