"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { audiences, careers, pillars, portfolio, process, specialties } from "@/lib/content";
import { href, type Lang } from "@/lib/site";
import { IconArrow, IconBox, IconChart, IconCheck, IconFactory, IconHandshake, IconHospital, IconPeople, IconScalpel } from "./Icons";
import { openInquiry, type InquiryPreset } from "./Triggers";
import { Tilt } from "./Tilt";

/* ------------------------------------------------------------------ */
/* "I am a…" path picker                                                */
/* ------------------------------------------------------------------ */
type PathKey = "surgeon_practice" | "hospital_asc" | "manufacturer" | "candidate";

export function PathPicker({ lang }: { lang: Lang }) {
  const es = lang === "es";
  const [k, setK] = useState<PathKey>("surgeon_practice");
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const [pill, setPill] = useState({ left: 0, width: 0 });

  const paths: Record<PathKey, { tab: string; title: string; body: string; bullets: string[]; primary: [string, InquiryPreset]; secondary: [string, string]; Icon: typeof IconScalpel }> = {
    surgeon_practice: {
      tab: es ? "Cirujano" : "Surgeon", Icon: IconScalpel,
      title: audiences[0].hero[lang], body: audiences[0].intro[lang],
      bullets: audiences[0].needs.map((n) => n.title[lang]),
      primary: [es ? "Preguntar por un producto" : "Ask about a product", { audience: "surgeon_practice", lockAudience: true }],
      secondary: [es ? "Ver cirujanos y consultorios" : "For surgeons & practices", audiences[0].path],
    },
    hospital_asc: {
      tab: es ? "Hospital / ASC" : "Hospital / ASC", Icon: IconHospital,
      title: audiences[1].hero[lang], body: audiences[1].intro[lang],
      bullets: audiences[1].needs.map((n) => n.title[lang]),
      primary: [es ? "Consultar disponibilidad" : "Check availability", { audience: "hospital_asc", lockAudience: true, need: "availability" }],
      secondary: [es ? "Ver hospitales y centros" : "For hospitals & ASCs", audiences[1].path],
    },
    manufacturer: {
      tab: es ? "Fabricante" : "Manufacturer", Icon: IconFactory,
      title: audiences[2].hero[lang], body: audiences[2].intro[lang],
      bullets: audiences[2].needs.map((n) => n.title[lang]),
      primary: [es ? "Iniciar una conversación" : "Start a conversation", { variant: "partner" }],
      secondary: [es ? "Ver alianzas con fabricantes" : "For manufacturing partners", audiences[2].path],
    },
    candidate: {
      tab: es ? "Busco trabajo" : "Careers", Icon: IconPeople,
      title: careers.title[lang], body: careers.lead[lang],
      bullets: careers.why.map((w) => w.title[lang]),
      primary: [es ? "Enviar solicitud" : "Apply now", { variant: "career" }],
      secondary: [es ? "Ver puestos" : "See open roles", "/careers"],
    },
  };
  const keys = Object.keys(paths) as PathKey[];
  const p = paths[k];

  useEffect(() => {
    const place = () => {
      const b = tabs.current[keys.indexOf(k)];
      if (b) setPill({ left: b.offsetLeft, width: b.offsetWidth });
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [k]);

  const onKey = (e: React.KeyboardEvent) => {
    const n = keys.indexOf(k);
    if (e.key === "ArrowRight") { const nk = keys[(n + 1) % keys.length]; setK(nk); tabs.current[keys.indexOf(nk)]?.focus(); }
    if (e.key === "ArrowLeft") { const nk = keys[(n + keys.length - 1) % keys.length]; setK(nk); tabs.current[keys.indexOf(nk)]?.focus(); }
  };

  return (
    <div>
      <div className="flex justify-center">
        <div role="tablist" aria-label={es ? "Soy…" : "I am…"} onKeyDown={onKey} className="no-scrollbar relative flex max-w-full overflow-x-auto rounded-full bg-ink/[.05] p-1.5 ring-1 ring-ink/5">
          <span aria-hidden className="absolute inset-y-1.5 rounded-full bg-surface shadow-[0_6px_20px_-8px_rgba(42,36,32,.35)] transition-all duration-500 ease-[cubic-bezier(.16,1,.3,1)]" style={{ left: pill.left, width: pill.width }} />
          {keys.map((key, n) => (
            <button
              key={key}
              ref={(b) => { tabs.current[n] = b; }}
              role="tab"
              aria-selected={k === key}
              tabIndex={k === key ? 0 : -1}
              onClick={() => setK(key)}
              className={`relative z-10 whitespace-nowrap rounded-full px-4 py-2.5 text-[14px] font-semibold transition-colors sm:px-6 ${k === key ? "text-ink" : "text-ink-soft hover:text-ink"}`}
            >
              {paths[key].tab}
            </button>
          ))}
        </div>
      </div>

      <div role="tabpanel" className="mt-10">
        <div key={k} className="step-in grid overflow-hidden rounded-[2rem] border border-line bg-surface shadow-[0_40px_80px_-50px_rgba(42,36,32,.35)] lg:grid-cols-[1.25fr_1fr]">
          <div className="p-8 md:p-12">
            <h3 className="h-display text-[27px] leading-[1.05] md:text-[36px]">{p.title}</h3>
            <p className="mt-5 max-w-xl text-[16px] leading-relaxed text-ink-soft">{p.body}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <button className="btn-primary" onClick={() => openInquiry(p.primary[1])}>{p.primary[0]} <IconArrow className="h-4 w-4" /></button>
              <Link href={href(lang, p.secondary[1])} className="btn-ghost">{p.secondary[0]}</Link>
            </div>
          </div>
          <div className="relative overflow-hidden bg-gradient-to-br from-[#f6eddf] via-[#f3e7d6] to-[#ead9c2] p-8 md:p-12">
            <p.Icon className="pointer-events-none absolute -bottom-10 -right-10 h-64 w-64 text-gold/15" />
            <p className="relative text-[11px] font-semibold uppercase tracking-[0.24em] text-teal-deep">{es ? "Lo que más se pide" : "Most asked for"}</p>
            <ul className="relative mt-5 space-y-3">
              {p.bullets.map((b, n) => (
                <li key={b} className="step-in flex items-center gap-3 rounded-2xl bg-surface/70 px-4 py-3.5 text-[15px] font-medium text-ink backdrop-blur" style={{ animationDelay: `${80 + n * 60}ms` }}>
                  <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-teal-deep text-white"><IconCheck className="h-3.5 w-3.5" /></span>
                  {b}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Products | Partnerships | Performance: sticky scroll story           */
/* ------------------------------------------------------------------ */
const pillarIcons = [IconBox, IconHandshake, IconChart];

export function StickyPillars({ lang }: { lang: Lang }) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLDivElement | null)[]>([]);
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i)); }),
      { rootMargin: "-45% 0px -45% 0px" }
    );
    refs.current.forEach((r) => r && io.observe(r));
    return () => io.disconnect();
  }, []);
  return (
    <div className="grid gap-10 lg:grid-cols-2 lg:gap-20">
      <div className="hidden lg:block">
        <div className="sticky top-[22vh]">
          <div className="relative h-[52vh] min-h-[380px] overflow-hidden rounded-[2rem] bg-ink">
            <div className="absolute inset-0 bg-[radial-gradient(70%_60%_at_50%_40%,rgba(217,194,154,.28),transparent)]" />
            {pillars.map((p, n) => {
              const Icon = pillarIcons[n];
              return (
                <div key={p.key} className={`absolute inset-0 flex flex-col items-center justify-center transition-all duration-700 ease-[cubic-bezier(.16,1,.3,1)] ${active === n ? "scale-100 opacity-100" : n < active ? "-translate-y-8 scale-95 opacity-0" : "translate-y-8 scale-95 opacity-0"}`}>
                  <Icon className="h-16 w-16 text-gold-soft" />
                  <p className="mt-6 font-display text-5xl text-cream">{p.name[lang]}</p>
                </div>
              );
            })}
            <div className="absolute inset-x-0 bottom-7 flex justify-center gap-2">
              {pillars.map((p, n) => <span key={p.key} className={`h-1.5 rounded-full transition-all duration-500 ${active === n ? "w-8 bg-gold-soft" : "w-1.5 bg-cream/30"}`} />)}
            </div>
          </div>
        </div>
      </div>
      <div>
        {pillars.map((p, n) => {
          const Icon = pillarIcons[n];
          return (
            <div key={p.key} ref={(r) => { refs.current[n] = r; }} data-i={n} className="flex min-h-[46vh] flex-col justify-center py-10 lg:min-h-[62vh]">
              <span className={`font-display text-lg transition-colors duration-500 ${active === n ? "text-gold" : "text-muted"}`}>0{n + 1}</span>
              <div className="mt-3 flex items-center gap-4 lg:hidden"><Icon className="h-8 w-8 text-gold" /></div>
              <h3 className={`h-display mt-2 text-4xl transition-opacity duration-500 md:text-5xl ${active === n ? "opacity-100" : "lg:opacity-30"}`}>{p.name[lang]}</h3>
              <p className={`mt-5 max-w-md text-lg leading-relaxed transition-colors duration-500 ${active === n ? "text-ink-soft" : "text-ink-soft lg:text-muted/70"}`}>{p.body[lang]}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Specialty carousel                                                   */
/* ------------------------------------------------------------------ */
const tints = ["from-[#f6eddf] to-[#efe0cb]", "from-[#f4ebe4] to-[#e9d8cb]", "from-[#f7f0e4] to-[#ecdcc4]", "from-[#f3ece3] to-[#e4d3c0]", "from-[#f8efe2] to-[#eddcc6]", "from-[#f2e8dc] to-[#e2cfb8]", "from-[#f6eee6] to-[#ead8c8]"];

export function SpecialtyCarousel({ lang }: { lang: Lang }) {
  const es = lang === "es";
  const track = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [edges, setEdges] = useState({ start: true, end: false });
  const onScroll = () => {
    const t = track.current;
    if (!t) return;
    const max = t.scrollWidth - t.clientWidth;
    setProgress(max > 0 ? t.scrollLeft / max : 0);
    setEdges({ start: t.scrollLeft < 8, end: t.scrollLeft > max - 8 });
  };
  useEffect(onScroll, []);
  const by = (d: number) => {
    const t = track.current;
    if (!t) return;
    const card = t.querySelector<HTMLElement>("[data-card]");
    t.scrollBy({ left: d * ((card?.offsetWidth ?? 320) + 20), behavior: "smooth" });
  };
  const arrow = "inline-flex h-11 w-11 items-center justify-center rounded-full bg-ink/[.06] text-ink transition hover:bg-ink hover:text-cream disabled:opacity-30 disabled:hover:bg-ink/[.06] disabled:hover:text-ink";
  return (
    <div>
      <div ref={track} onScroll={onScroll} className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-5 px-5 pb-4 sm:-mx-8 sm:scroll-px-8 sm:px-8 xl:mx-[calc((72rem-100vw)/2-2rem)] xl:scroll-px-[calc((100vw-72rem)/2+2rem)] xl:px-[calc((100vw-72rem)/2+2rem)]">
        {specialties.map((s, n) => (
          <Tilt key={s.slug} className="w-[82vw] max-w-[340px] shrink-0 snap-start rounded-[1.75rem] py-3" max={10}><Link data-card href={href(lang, `/specialties/${s.slug}`)} className={`group relative flex h-[440px] flex-col overflow-hidden rounded-[1.75rem] bg-gradient-to-b ${tints[n % tints.length]} p-7 ring-1 ring-line transition duration-500 hover:shadow-[0_40px_60px_-30px_rgba(95,71,37,.55)]`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/medsource-mark.png" alt="" aria-hidden className="pointer-events-none absolute -bottom-16 -right-16 h-60 w-60 opacity-[.13] transition duration-700 group-hover:rotate-[30deg] group-hover:opacity-25" />
            <span className="font-display text-base text-gold">{String(n + 1).padStart(2, "0")}</span>
            <h3 className="h-display mt-3 text-[25px] leading-[1.05]">{s.name[lang]}</h3>
            <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">{s.short[lang]}</p>
            <ul className="mt-auto flex flex-col gap-1.5">
              {s.categories.map((c) => <li key={c} className="flex items-center gap-2 text-[13px] text-ink-soft"><span className="h-1 w-1 rounded-full bg-gold" />{portfolio[c].name[lang]}</li>)}
            </ul>
            <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-teal-deep">
              {es ? "Explorar" : "Explore"}
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-surface/80 transition group-hover:bg-ink group-hover:text-cream"><IconArrow className="h-4 w-4" /></span>
            </span>
          </Link></Tilt>
        ))}
        <button data-card type="button" onClick={() => openInquiry({ need: "product_inquiry" })} className="group relative my-3 flex h-[440px] w-[82vw] max-w-[340px] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-[1.75rem] bg-ink p-7 text-left text-cream transition duration-500 hover:-translate-y-1">
          <div className="absolute inset-0 bg-[radial-gradient(80%_60%_at_80%_100%,rgba(217,194,154,.3),transparent)]" />
          <span className="relative font-display text-base text-gold-soft">{es ? "¿Otra especialidad?" : "Something else?"}</span>
          <div className="relative">
            <p className="font-display text-[25px] leading-[1.05]">{es ? "¿Busca algo que no ve aquí?" : "Looking for something you don't see here?"}</p>
            <p className="mt-3 text-[14px] text-cream/70">{es ? "Nuestro acceso directo a fabricantes va más allá de esta vitrina." : "Our direct manufacturer access goes beyond this showcase."}</p>
            <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-gold-soft">{es ? "Pregúntenos" : "Ask us"} <IconArrow className="h-4 w-4 transition group-hover:translate-x-1" /></span>
          </div>
        </button>
      </div>
      <div className="mt-6 flex items-center gap-5">
        <div className="h-[3px] flex-1 overflow-hidden rounded-full bg-line">
          <div className="h-full rounded-full bg-gradient-to-r from-gold to-teal-deep transition-[width] duration-300" style={{ width: `${18 + progress * 82}%` }} />
        </div>
        <div className="flex gap-2">
          <button className={arrow} onClick={() => by(-1)} disabled={edges.start} aria-label={es ? "Anterior" : "Previous"}><IconArrow className="h-4 w-4 rotate-180" /></button>
          <button className={arrow} onClick={() => by(1)} disabled={edges.end} aria-label={es ? "Siguiente" : "Next"}><IconArrow className="h-4 w-4" /></button>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Process with a scroll-driven progress line                           */
/* ------------------------------------------------------------------ */
export function ProcessLine({ lang }: { lang: Lang }) {
  const list = useRef<HTMLOListElement>(null);
  const [p, setP] = useState(0);
  useEffect(() => {
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const el = list.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        const v = (window.innerHeight * 0.62 - r.top) / r.height;
        setP(Math.max(0, Math.min(1, v)));
      });
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); cancelAnimationFrame(raf); };
  }, []);
  const n = process.length;
  return (
    <ol ref={list} className="relative">
      <span aria-hidden className="absolute bottom-6 left-[21px] top-6 w-px bg-line" />
      <span aria-hidden className="absolute left-[21px] top-6 w-px bg-gradient-to-b from-gold to-teal-deep transition-[height] duration-200" style={{ height: `calc(${p} * (100% - 3rem))` }} />
      {process.map((s, i) => {
        const on = p >= (i + 0.35) / n || (i === 0 && p > 0.02);
        return (
          <li key={i} className="relative flex gap-6 pb-10 last:pb-0">
            <span className={`relative z-10 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border font-display text-lg transition-all duration-500 ${on ? "border-teal-deep bg-teal-deep text-white shadow-[0_0_0_6px_rgba(176,141,87,.15)]" : "border-line bg-surface text-muted"}`}>{i + 1}</span>
            <div className={`pt-1.5 transition-all duration-500 ${on ? "translate-x-0 opacity-100" : "translate-x-1 opacity-50"}`}>
              <h3 className="font-display text-[20px] font-bold leading-tight text-ink">{s.title[lang]}</h3>
              <p className="mt-1.5 max-w-md text-[15px] leading-relaxed text-ink-soft">{s.body[lang]}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
