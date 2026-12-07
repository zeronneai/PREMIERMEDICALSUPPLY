"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import { IconPhone } from "./Icons";
import { ui } from "@/lib/content";
import { href, site, type Lang } from "@/lib/site";

export function Header({ lang }: { lang: Lang }) {
  const pathname = usePathname() || "/";
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  const bare = pathname.startsWith("/es") ? pathname.slice(3) || "/" : pathname;
  const other: Lang = lang === "en" ? "es" : "en";

  const links = [
    { k: "products", p: "/products" },
    { k: "insurance", p: "/insurance" },
    { k: "guides", p: "/guides" },
    { k: "about", p: "/about" },
    { k: "faq", p: "/faq" },
    { k: "contact", p: "/contact" },
  ] as const;

  return (
    <header className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${scrolled || open ? "border-b border-white/5 bg-[#060b0b]/80 backdrop-blur-xl" : "bg-transparent"}`}>
      <div className="container-x flex h-[76px] items-center justify-between gap-4">
        <Link href={href(lang, "/")} aria-label={site.name} className="shrink-0">
          <Logo />
        </Link>
        <nav className="hidden items-center gap-0.5 rounded-full border border-white/10 bg-white/[.03] p-1 backdrop-blur lg:flex" aria-label="Main">
          {links.map((l) => {
            const target = href(lang, l.p);
            const active = pathname === target || pathname.startsWith(target + "/");
            return (
              <Link
                key={l.k}
                href={target}
                className={`rounded-full px-4 py-2 text-[14px] font-medium transition ${active ? "bg-white/10 text-white" : "text-white/65 hover:text-white"}`}
              >
                {ui.nav[l.k][lang]}
              </Link>
            );
          })}
        </nav>
        <div className="flex items-center gap-2">
          <Link
            href={href(other, bare)}
            hrefLang={other}
            className="rounded-full border border-white/15 px-3 py-1.5 text-xs font-bold tracking-wider text-white/70 hover:border-white/40 hover:text-white"
            aria-label={other === "es" ? "Ver en español" : "View in English"}
          >
            {other === "es" ? "ES" : "EN"}
          </Link>
          <a href={site.phoneHref} className="hidden h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/80 hover:text-white xl:inline-flex" aria-label={`${ui.nav.call[lang]} ${site.phoneDisplay}`} title={site.phoneDisplay}>
            <IconPhone className="h-[18px] w-[18px]" />
          </a>
          <Link href={href(lang, "/request")} className="btn-primary hidden !py-2.5 md:inline-flex">
            {ui.nav.request[lang]}
          </Link>
          <button
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label="Menu"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 8h16M4 16h16" />}
            </svg>
          </button>
        </div>
      </div>
      {open && (
        <div className="lg:hidden">
          <nav className="container-x flex flex-col pb-6" aria-label="Mobile">
            {[...links, { k: "areas" as const, p: "/service-areas" }, { k: "referrals" as const, p: "/referrals" }].map((l) => (
              <Link key={l.k} href={href(lang, l.p)} className="border-b border-white/10 py-4 font-display text-2xl text-white">
                {ui.nav[l.k][lang]}
              </Link>
            ))}
            <div className="mt-5 grid grid-cols-2 gap-3">
              <a href={site.phoneHref} className="btn-ghost"><IconPhone className="h-5 w-5" /> {ui.nav.call[lang]}</a>
              <Link href={href(lang, "/request")} className="btn-primary">{ui.nav.request[lang]}</Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
