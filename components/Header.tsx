"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import { IconArrow } from "./Icons";
import { openFinder, openInquiry } from "./Triggers";
import { audiences, specialties, ui } from "@/lib/content";
import { href, site, type Lang } from "@/lib/site";

const SearchIcon = ({ className = "h-[18px] w-[18px]" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></svg>
);

export function Header({ lang }: { lang: Lang }) {
  const pathname = usePathname() || "/";
  const es = lang === "es";
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState<null | "who" | "spec">(null);
  const [scrolled, setScrolled] = useState(false);
  const [mac, setMac] = useState(true);

  useEffect(() => { setOpen(false); setMenu(null); }, [pathname]);
  useEffect(() => {
    setMac(/Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent));
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const bare = pathname.startsWith("/es") ? pathname.slice(3) || "/" : pathname;
  const other: Lang = lang === "en" ? "es" : "en";
  const isActive = (p: string) => { const t = href(lang, p); return pathname === t || pathname.startsWith(t + "/"); };
  const link = (active: boolean) => `rounded-full px-3 py-1.5 text-[13px] font-medium transition-colors ${active ? "text-ink" : "text-ink-soft hover:text-ink"}`;
  const solid = scrolled || open || menu;

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-[background,box-shadow] duration-500 ${solid ? "glass shadow-[0_1px_0_rgba(42,36,32,.08)]" : "bg-transparent"}`} onMouseLeave={() => setMenu(null)}>
      <div className="container-x flex h-16 items-center justify-between gap-4">
        <Link href={href(lang, "/")} aria-label={site.name} className="shrink-0"><Logo size="sm" /></Link>

        <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Main">
          <button className={link(audiences.some((a) => isActive(a.path)))} onMouseEnter={() => setMenu("who")} onClick={() => setMenu(menu === "who" ? null : "who")} aria-expanded={menu === "who"}>
            {ui.nav.whoFor[lang]}
          </button>
          <button className={link(isActive("/specialties"))} onMouseEnter={() => setMenu("spec")} onClick={() => setMenu(menu === "spec" ? null : "spec")} aria-expanded={menu === "spec"}>
            {ui.nav.specialties[lang]}
          </button>
          <Link href={href(lang, "/about")} className={link(isActive("/about"))} onMouseEnter={() => setMenu(null)}>{ui.nav.about[lang]}</Link>
          <Link href={href(lang, "/faq")} className={link(isActive("/faq"))} onMouseEnter={() => setMenu(null)}>{ui.nav.faq[lang]}</Link>
          <Link href={href(lang, "/careers")} className={link(isActive("/careers"))} onMouseEnter={() => setMenu(null)}>{ui.nav.careers[lang]}</Link>
        </nav>

        <div className="flex items-center gap-1.5">
          <button onClick={openFinder} className="group hidden items-center gap-2 rounded-full px-3 py-1.5 text-[13px] text-ink-soft transition hover:bg-ink/[.05] hover:text-ink md:inline-flex" aria-label={es ? "Buscar" : "Search"}>
            <SearchIcon /> <span className="hidden xl:inline">{es ? "Buscar" : "Search"}</span>
            <span className="kbd">{mac ? "⌘" : "Ctrl"}</span><span className="kbd -ml-1">K</span>
          </button>
          <button onClick={openFinder} className="inline-flex h-9 w-9 items-center justify-center rounded-full text-ink-soft hover:bg-ink/[.05] md:hidden" aria-label={es ? "Buscar" : "Search"}><SearchIcon /></button>
          <Link href={href(other, bare)} hrefLang={other} className="rounded-full px-2.5 py-1.5 text-[12px] font-bold tracking-wider text-ink-soft transition hover:bg-ink/[.05] hover:text-ink" aria-label={other === "es" ? "Ver en español" : "View in English"}>
            {other === "es" ? "ES" : "EN"}
          </Link>
          <button onClick={() => openInquiry()} className="hidden rounded-full bg-ink px-4 py-2 text-[13px] font-semibold text-cream transition hover:bg-teal-deep md:inline-flex">{ui.nav.contact[lang]}</button>
          <button className="inline-flex h-9 w-9 items-center justify-center rounded-full text-ink hover:bg-ink/[.05] lg:hidden" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-label="Menu">
            <span className="relative block h-3 w-[18px]">
              <span className={`absolute left-0 h-[1.5px] w-full rounded bg-current transition-all duration-300 ${open ? "top-1/2 rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 h-[1.5px] w-full rounded bg-current transition-all duration-300 ${open ? "top-1/2 -rotate-45" : "top-full"}`} />
            </span>
          </button>
        </div>
      </div>

      {/* Desktop mega menu */}
      <div className={`absolute inset-x-0 top-full hidden overflow-hidden transition-[max-height,opacity] duration-500 ease-[cubic-bezier(.16,1,.3,1)] lg:block ${menu ? "max-h-[420px] opacity-100" : "pointer-events-none max-h-0 opacity-0"}`}>
        <div className="glass border-b border-line/70">
          <div className="container-x py-8">
            {menu === "who" && (
              <div key="who" className="step-in grid grid-cols-3 gap-8">
                {audiences.map((a) => (
                  <Link key={a.key} href={href(lang, a.path)} className="group">
                    <p className="font-display text-[26px] leading-tight text-ink transition group-hover:text-teal-deep">{a.name[lang]}</p>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-ink-soft">{a.short[lang]}</p>
                    <span className="mt-3 inline-flex items-center gap-1 text-[12px] font-semibold text-teal-deep opacity-0 transition group-hover:opacity-100">{es ? "Ver" : "Explore"} <IconArrow className="h-3.5 w-3.5" /></span>
                  </Link>
                ))}
              </div>
            )}
            {menu === "spec" && (
              <div key="spec" className="step-in grid grid-cols-[1fr_1fr_1fr_.9fr] gap-x-8 gap-y-1">
                {specialties.map((s) => (
                  <Link key={s.slug} href={href(lang, `/specialties/${s.slug}`)} className="rounded-lg py-2 font-display text-[21px] text-ink transition hover:text-teal-deep">{s.name[lang]}</Link>
                ))}
                <Link href={href(lang, "/specialties")} className="inline-flex items-center gap-1.5 py-2 text-[13px] font-semibold text-teal-deep">{es ? "Todas las especialidades" : "All specialties"} <IconArrow className="h-3.5 w-3.5" /></Link>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile full-screen menu */}
      <div className={`fixed inset-x-0 bottom-0 top-16 overflow-y-auto bg-cream transition-[opacity,transform] duration-500 ease-[cubic-bezier(.16,1,.3,1)] lg:hidden ${open ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-3 opacity-0"}`}>
        <nav className="container-x flex flex-col pb-10 pt-4" aria-label="Mobile">
          <button onClick={() => { setOpen(false); openFinder(); }} className="mb-6 flex items-center gap-3 rounded-2xl bg-ink/[.05] px-4 py-3.5 text-left text-[15px] text-muted">
            <SearchIcon /> {es ? "Buscar especialidad, producto o pregunta" : "Search specialty, product or question"}
          </button>
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-muted">{ui.nav.whoFor[lang]}</p>
          {audiences.map((a, n) => <Link key={a.key} href={href(lang, a.path)} className={`border-b border-line py-3.5 font-display text-[28px] text-ink ${open ? "step-in" : ""}`} style={{ animationDelay: `${n * 40}ms` }}>{a.name[lang]}</Link>)}
          {[["/specialties", ui.nav.specialties[lang]], ["/about", ui.nav.about[lang]], ["/faq", ui.nav.faq[lang]], ["/careers", ui.nav.careers[lang]]].map(([p, l], n) => (
            <Link key={p} href={href(lang, p)} className={`border-b border-line py-3.5 font-display text-[28px] text-ink ${open ? "step-in" : ""}`} style={{ animationDelay: `${(n + 3) * 40}ms` }}>{l}</Link>
          ))}
          <button onClick={() => { setOpen(false); openInquiry(); }} className="btn-primary mt-8 !py-4">{ui.nav.contact[lang]}</button>
        </nav>
      </div>
    </header>
  );
}
