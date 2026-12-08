"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import { audiences, specialties, ui } from "@/lib/content";
import { href, site, type Lang } from "@/lib/site";

export function Header({ lang }: { lang: Lang }) {
  const pathname = usePathname() || "/";
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState<null | "who" | "spec">(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => { setOpen(false); setMenu(null); }, [pathname]);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  const bare = pathname.startsWith("/es") ? pathname.slice(3) || "/" : pathname;
  const other: Lang = lang === "en" ? "es" : "en";
  const isActive = (p: string) => { const t = href(lang, p); return pathname === t || pathname.startsWith(t + "/"); };
  const link = (active: boolean) => `rounded-full px-3.5 py-2 text-[14px] font-medium transition ${active ? "text-teal-deep" : "text-ink-soft hover:text-ink"}`;

  return (
    <header className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${scrolled || open ? "border-b border-line bg-cream/90 backdrop-blur-xl" : "bg-transparent"}`} onMouseLeave={() => setMenu(null)}>
      <div className="container-x flex h-[80px] items-center justify-between gap-4">
        <Link href={href(lang, "/")} aria-label={site.name} className="shrink-0"><Logo /></Link>

        <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Main">
          <button className={link(audiences.some((a) => isActive(a.path)))} onMouseEnter={() => setMenu("who")} onClick={() => setMenu(menu === "who" ? null : "who")} aria-expanded={menu === "who"}>
            {ui.nav.whoFor[lang]} <span className="text-gold">▾</span>
          </button>
          <button className={link(isActive("/specialties"))} onMouseEnter={() => setMenu("spec")} onClick={() => setMenu(menu === "spec" ? null : "spec")} aria-expanded={menu === "spec"}>
            {ui.nav.specialties[lang]} <span className="text-gold">▾</span>
          </button>
          <Link href={href(lang, "/about")} className={link(isActive("/about"))} onMouseEnter={() => setMenu(null)}>{ui.nav.about[lang]}</Link>
          <Link href={href(lang, "/faq")} className={link(isActive("/faq"))} onMouseEnter={() => setMenu(null)}>{ui.nav.faq[lang]}</Link>
          <Link href={href(lang, "/careers")} className={link(isActive("/careers"))} onMouseEnter={() => setMenu(null)}>{ui.nav.careers[lang]}</Link>
        </nav>

        <div className="flex items-center gap-2">
          <Link href={href(other, bare)} hrefLang={other} className="rounded-full border border-ink/15 px-3 py-1.5 text-xs font-bold tracking-wider text-ink-soft hover:border-teal-deep hover:text-teal-deep" aria-label={other === "es" ? "Ver en español" : "View in English"}>
            {other === "es" ? "ES" : "EN"}
          </Link>
          <Link href={href(lang, "/contact")} className="btn-primary hidden !py-2.5 md:inline-flex">{ui.nav.contact[lang]}</Link>
          <button className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 text-ink lg:hidden" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-label="Menu">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">{open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 8h16M4 16h16" />}</svg>
          </button>
        </div>
      </div>

      {menu && (
        <div className="absolute inset-x-0 top-full hidden border-b border-line bg-cream/95 backdrop-blur-xl lg:block">
          <div className="container-x py-7">
            {menu === "who" ? (
              <div className="grid grid-cols-3 gap-4">
                {audiences.map((a) => (
                  <Link key={a.key} href={href(lang, a.path)} className="group rounded-2xl border border-line bg-surface p-5 hover:border-gold/60">
                    <p className="font-display text-2xl text-ink group-hover:text-teal-deep">{a.name[lang]}</p>
                    <p className="mt-1 text-sm text-ink-soft">{a.short[lang]}</p>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-4 gap-2">
                {specialties.map((s) => (
                  <Link key={s.slug} href={href(lang, `/specialties/${s.slug}`)} className="rounded-xl px-4 py-3 font-display text-lg text-ink hover:bg-surface hover:text-teal-deep">{s.name[lang]}</Link>
                ))}
                <Link href={href(lang, "/specialties")} className="rounded-xl px-4 py-3 text-sm font-semibold text-teal-deep hover:bg-surface">{lang === "es" ? "Todas las especialidades →" : "All specialties →"}</Link>
              </div>
            )}
          </div>
        </div>
      )}

      {open && (
        <div className="max-h-[calc(100vh-80px)] overflow-y-auto lg:hidden">
          <nav className="container-x flex flex-col pb-8" aria-label="Mobile">
            <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-muted">{ui.nav.whoFor[lang]}</p>
            {audiences.map((a) => <Link key={a.key} href={href(lang, a.path)} className="border-b border-line py-3.5 font-display text-2xl text-ink">{a.name[lang]}</Link>)}
            <Link href={href(lang, "/specialties")} className="border-b border-line py-3.5 font-display text-2xl text-ink">{ui.nav.specialties[lang]}</Link>
            <Link href={href(lang, "/about")} className="border-b border-line py-3.5 font-display text-2xl text-ink">{ui.nav.about[lang]}</Link>
            <Link href={href(lang, "/faq")} className="border-b border-line py-3.5 font-display text-2xl text-ink">{ui.nav.faq[lang]}</Link>
            <Link href={href(lang, "/careers")} className="border-b border-line py-3.5 font-display text-2xl text-ink">{ui.nav.careers[lang]}</Link>
            <div className="mt-6 grid grid-cols-2 gap-3">
              <Link href={href(lang, "/about#discover")} className="btn-ghost">{ui.nav.discover[lang]}</Link>
              <Link href={href(lang, "/contact")} className="btn-primary">{ui.nav.contact[lang]}</Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
