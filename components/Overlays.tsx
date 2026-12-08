"use client";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { audiences, faqs, portfolio, specialties, ui } from "@/lib/content";
import { href, site, type Lang } from "@/lib/site";
import { track } from "@/lib/attribution";
import { InquiryFlow } from "./InquiryFlow";
import { CloseButton, Sheet } from "./Sheet";
import { openDiscover, openInquiry, type InquiryPreset } from "./Triggers";
import { IconArrow, IconPlay } from "./Icons";

/** Global overlays: inquiry popup, quick finder (⌘K) and Discover Premier video. */
export function Overlays({ lang }: { lang: Lang }) {
  const [inquiry, setInquiry] = useState<{ open: boolean; preset: InquiryPreset; key: number }>({ open: false, preset: {}, key: 0 });
  const [finder, setFinder] = useState(false);
  const [discover, setDiscover] = useState(false);

  useEffect(() => {
    const onInq = (e: Event) => {
      setFinder(false);
      setInquiry((s) => ({ open: true, preset: (e as CustomEvent).detail ?? {}, key: s.key + 1 }));
      track("event", "inquiry_open");
    };
    const onFind = () => setFinder(true);
    const onDisc = () => { setFinder(false); setDiscover(true); track("event", "discover_click"); };
    const onKey = (e: KeyboardEvent) => {
      const typing = /^(INPUT|TEXTAREA|SELECT)$/.test((e.target as HTMLElement)?.tagName) || (e.target as HTMLElement)?.isContentEditable;
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setFinder((v) => !v); }
      else if (e.key === "/" && !typing) { e.preventDefault(); setFinder(true); }
    };
    // Links to #connect / #discover anywhere open the overlays instead of jumping.
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement)?.closest?.("a");
      const h = a?.getAttribute("href") || "";
      if (h === "#connect") { e.preventDefault(); openInquiry(); }
      else if (h === "#discover-video") { e.preventDefault(); openDiscover(); }
    };
    window.addEventListener("pm:inquiry", onInq);
    window.addEventListener("pm:finder", onFind);
    window.addEventListener("pm:discover", onDisc);
    window.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("pm:inquiry", onInq);
      window.removeEventListener("pm:finder", onFind);
      window.removeEventListener("pm:discover", onDisc);
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, []);

  const closeInquiry = useCallback(() => setInquiry((s) => ({ ...s, open: false })), []);
  const closeFinder = useCallback(() => setFinder(false), []);
  const closeDiscover = useCallback(() => setDiscover(false), []);

  return (
    <>
      <Sheet open={inquiry.open} onClose={closeInquiry} label={ui.nav.contact[lang]} className="max-w-[640px]">
        <InquiryFlow key={inquiry.key} lang={lang} preset={inquiry.preset} onClose={closeInquiry} />
      </Sheet>
      <Sheet open={finder} onClose={closeFinder} label={lang === "es" ? "Buscar" : "Search"} position="top" className="max-w-[620px]">
        <Finder lang={lang} onClose={closeFinder} />
      </Sheet>
      <Sheet open={discover} onClose={closeDiscover} label="Discover Premier" className="max-w-[1000px] px-3 sm:px-0">
        <DiscoverPlayer lang={lang} onClose={closeDiscover} />
      </Sheet>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Quick finder                                                         */
/* ------------------------------------------------------------------ */
type Item = { group: string; title: string; hint?: string; keys: string; go: () => void };
const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

function Finder({ lang, onClose }: { lang: Lang; onClose: () => void }) {
  const router = useRouter();
  const es = lang === "es";
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const list = useRef<HTMLUListElement>(null);

  const items = useMemo<Item[]>(() => {
    const nav = (p: string) => () => { onClose(); router.push(href(lang, p)); };
    const act = (preset: InquiryPreset) => () => openInquiry(preset);
    const G = { act: es ? "Acciones rápidas" : "Quick actions", who: es ? "A quién servimos" : "Who we serve", spec: es ? "Especialidades" : "Specialties", page: es ? "Páginas" : "Pages", faq: es ? "Preguntas frecuentes" : "FAQ" };
    return [
      { group: G.act, title: es ? "Preguntar por un producto" : "Ask about a product", hint: es ? "Formulario rápido" : "Quick form", keys: "inquiry consulta producto product sizes tamanos", go: act({ need: "product_inquiry" }) },
      { group: G.act, title: es ? "Apoyo para un caso próximo" : "Support for an upcoming case", hint: es ? "Cobertura y disponibilidad" : "Coverage & availability", keys: "case caso cirugia surgery date fecha coverage", go: act({ need: "case_support" }) },
      { group: G.act, title: es ? "Evaluación o in-service" : "Evaluation or in-service", keys: "demo evaluation evaluacion in-service training", go: act({ need: "evaluation" }) },
      { group: G.act, title: es ? "Ser fabricante aliado" : "Become a manufacturing partner", keys: "manufacturer fabricante partner alianza portfolio", go: act({ variant: "partner" }) },
      { group: G.act, title: es ? "Enviar mi solicitud de empleo" : "Apply to join the team", keys: "job trabajo empleo career rep sales ventas", go: act({ variant: "career" }) },
      { group: G.act, title: es ? "Ver el video Discover Premier" : "Watch Discover Premier", hint: "Savanna Gutierrez", keys: "video discover savanna", go: () => openDiscover() },
      ...audiences.map((a) => ({ group: G.who, title: a.name[lang], hint: a.short[lang], keys: `${a.intro[lang]} ${a.needs.map((n) => n.title[lang]).join(" ")}`, go: nav(a.path) })),
      ...specialties.map((s) => ({ group: G.spec, title: s.name[lang], hint: s.categories.map((c) => portfolio[c].name[lang]).join(" · "), keys: `${s.short[lang]} ${s.focus.map((x) => x[lang]).join(" ")} ${s.slug}`, go: nav(`/specialties/${s.slug}`) })),
      { group: G.page, title: es ? "Nosotros · Savanna Gutierrez" : "About · Savanna Gutierrez", keys: "about nosotros founder fundadora ceo savanna alliance spine", go: nav("/about") },
      { group: G.page, title: ui.nav.careers[lang], keys: "careers empleo jobs", go: nav("/careers") },
      { group: G.page, title: ui.nav.contact[lang], keys: "contact contacto connect", go: nav("/contact") },
      { group: G.page, title: ui.nav.faq[lang], keys: "faq preguntas questions", go: nav("/faq") },
      { group: G.page, title: es ? "Todas las especialidades" : "All specialties", keys: "specialties especialidades portfolio portafolio", go: nav("/specialties") },
      ...faqs.map((f, n) => ({ group: G.faq, title: f.q[lang], keys: f.a[lang], go: nav(`/faq#faq-${n + 1}`) })),
    ];
  }, [lang, es, onClose, router]);

  const results = useMemo(() => {
    const tokens = norm(q).split(/\s+/).filter(Boolean);
    if (!tokens.length) return items.filter((x) => x.group !== (es ? "Preguntas frecuentes" : "FAQ")).slice(0, 13);
    return items
      .map((x) => {
        const t = norm(x.title), h = norm(`${x.title} ${x.hint ?? ""} ${x.keys}`);
        if (!tokens.every((k) => h.includes(k))) return null;
        const score = tokens.reduce((s, k) => s + (t.startsWith(k) ? 4 : t.includes(k) ? 2 : 0), 0);
        return { x, score };
      })
      .filter((r): r is { x: Item; score: number } => !!r)
      .sort((a, b) => b.score - a.score)
      .slice(0, 12)
      .map((r) => r.x);
  }, [q, items, es]);

  useEffect(() => setActive(0), [q]);
  useEffect(() => {
    list.current?.querySelector<HTMLElement>(`[data-i="${active}"]`)?.scrollIntoView({ block: "nearest" });
  }, [active]);

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") { e.preventDefault(); setActive((a) => Math.min(results.length - 1, a + 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => Math.max(0, a - 1)); }
    else if (e.key === "Enter") { e.preventDefault(); results[active]?.go(); }
  };

  let lastGroup = "";
  return (
    <div className="overflow-hidden rounded-[22px] bg-surface/95 shadow-[0_40px_120px_-30px_rgba(42,36,32,.5)] ring-1 ring-black/5 backdrop-blur-2xl">
      <div className="flex items-center gap-3 border-b border-line px-5">
        <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0 text-gold" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></svg>
        <input
          data-autofocus
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onKeyDown={onKey}
          placeholder={es ? "Busque una especialidad, producto o pregunta…" : "Search a specialty, product or question…"}
          className="h-16 w-full bg-transparent text-[17px] text-ink placeholder:text-muted/80 focus:outline-none"
          aria-label={es ? "Buscar" : "Search"}
          role="combobox"
          aria-expanded
          aria-controls="finder-list"
          aria-activedescendant={`finder-${active}`}
        />
        <kbd className="hidden rounded-md border border-line px-1.5 py-0.5 text-[11px] text-muted sm:block">esc</kbd>
      </div>
      <ul id="finder-list" ref={list} role="listbox" className="max-h-[55vh] overflow-y-auto p-2">
        {results.length === 0 && (
          <li className="px-4 py-10 text-center text-sm text-muted">
            {es ? "Sin resultados. " : "No results. "}
            <button className="font-semibold text-teal-deep hover:underline" onClick={() => openInquiry({ need: "contact" })}>{es ? "Pregúntenos directamente →" : "Ask us directly →"}</button>
          </li>
        )}
        {results.map((r, n) => {
          const head = r.group !== lastGroup ? (lastGroup = r.group) : null;
          return (
            <li key={`${r.group}-${r.title}`}>
              {head && <p className="px-3 pb-1.5 pt-3 text-[10.5px] font-semibold uppercase tracking-[0.22em] text-muted">{head}</p>}
              <button
                id={`finder-${n}`}
                data-i={n}
                role="option"
                aria-selected={n === active}
                onMouseMove={() => setActive(n)}
                onClick={r.go}
                className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition ${n === active ? "bg-teal-wash" : ""}`}
              >
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[15px] font-medium text-ink">{r.title}</span>
                  {r.hint && <span className="block truncate text-[12.5px] text-muted">{r.hint}</span>}
                </span>
                <IconArrow className={`h-4 w-4 shrink-0 text-teal-deep transition ${n === active ? "translate-x-0 opacity-100" : "-translate-x-1 opacity-0"}`} />
              </button>
            </li>
          );
        })}
      </ul>
      <div className="flex items-center justify-between border-t border-line px-5 py-2.5 text-[11.5px] text-muted">
        <span>↑↓ {es ? "navegar" : "navigate"} · ↵ {es ? "abrir" : "open"}</span>
        <span>{site.name}</span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Discover Premier video                                               */
/* ------------------------------------------------------------------ */
function DiscoverPlayer({ lang, onClose }: { lang: Lang; onClose: () => void }) {
  const es = lang === "es";
  const url = site.discoverVideo;
  const embed = /youtube\.com|youtu\.be|vimeo\.com/.test(url);
  return (
    <div className="relative overflow-hidden rounded-[24px] bg-ink shadow-[0_50px_140px_-30px_rgba(0,0,0,.6)] ring-1 ring-gold/30">
      <div className="absolute right-3 top-3 z-10 [&_button]:bg-cream/15 [&_button]:text-cream [&_button:hover]:bg-cream/25">
        <CloseButton onClick={onClose} label={es ? "Cerrar" : "Close"} />
      </div>
      <div className="relative aspect-video">
        {url && embed ? (
          <iframe src={url} title="Discover Premier" className="absolute inset-0 h-full w-full" allow="autoplay; fullscreen; picture-in-picture" allowFullScreen />
        ) : url ? (
          <video src={url} controls autoPlay playsInline className="absolute inset-0 h-full w-full object-cover" />
        ) : (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={site.owner.portrait} alt="" className="absolute inset-0 h-full w-full scale-110 object-cover opacity-30 blur-md" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/30" />
            <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
              <span className="relative inline-flex h-20 w-20 items-center justify-center rounded-full border border-gold-soft/60 bg-cream/10 text-gold-soft">
                <span className="absolute inset-0 animate-ping rounded-full border border-gold-soft/30 [animation-duration:2.4s]" />
                <IconPlay className="ml-1 h-8 w-8" />
              </span>
              <p className="mt-6 font-display text-3xl text-cream md:text-4xl">{es ? "Descubra Premier" : "Discover Premier"}</p>
              <p className="mt-3 max-w-md text-sm text-cream/70">{es ? "Savanna Gutierrez cuenta por qué fundó Premier y cómo piensa en productos, alianzas y resultados." : "Savanna Gutierrez on why she built Premier and how she thinks about products, partnerships and performance."}</p>
              <p className="mt-5 rounded-full border border-cream/20 px-3 py-1 text-[11px] uppercase tracking-[0.2em] text-cream/60">{es ? "Video próximamente" : "Video coming soon"}</p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
