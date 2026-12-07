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
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  // Path without the /es prefix, used to build the other-language link.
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
    <header className={`sticky top-0 z-40 transition-all ${scrolled ? "bg-cream/90 shadow-[0_1px_0_rgba(15,29,31,.08)] backdrop-blur-md" : "bg-cream"}`}>
      <div className="hidden bg-teal-ink text-[13px] text-white/85 md:block">
        <div className="container-x flex h-9 items-center justify-between">
          <span>{lang === "es" ? "Atención en español e inglés · Entrega a domicilio en El Paso" : "Se habla español · Home delivery across El Paso"}</span>
          <span className="flex items-center gap-5">
            <span>{site.hoursLabel[lang]}</span>
            <Link href={href(lang, "/referrals")} className="hover:text-white">{ui.nav.referrals[lang]}</Link>
          </span>
        </div>
      </div>
      <div className="container-x flex h-[72px] items-center justify-between gap-4">
        <Link href={href(lang, "/")} aria-label={site.name} className="shrink-0">
          <Logo />
        </Link>
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {links.map((l) => {
            const target = href(lang, l.p);
            const active = pathname === target || pathname.startsWith(target + "/");
            return (
              <Link
                key={l.k}
                href={target}
                className={`rounded-full px-3.5 py-2 text-[15px] font-medium transition ${active ? "bg-teal-wash text-teal-ink" : "text-ink-soft hover:text-ink"}`}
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
            className="rounded-full border border-ink/15 px-3 py-1.5 text-xs font-bold tracking-wider text-ink-soft hover:border-ink/40"
            aria-label={other === "es" ? "Ver en español" : "View in English"}
          >
            {other === "es" ? "ES" : "EN"}
          </Link>
          <a href={site.phoneHref} className="hidden items-center gap-2 whitespace-nowrap text-[15px] font-semibold text-teal-deep xl:flex">
            <IconPhone className="h-5 w-5" /> {site.phoneDisplay}
          </a>
          <Link href={href(lang, "/request")} className="btn-primary hidden whitespace-nowrap !py-2.5 md:inline-flex">
            {ui.nav.request[lang]}
          </Link>
          <button
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label="Menu"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>
      {open && (
        <div className="border-t border-line bg-cream lg:hidden">
          <nav className="container-x flex flex-col py-3" aria-label="Mobile">
            {[...links, { k: "areas" as const, p: "/service-areas" }, { k: "referrals" as const, p: "/referrals" }].map((l) => (
              <Link key={l.k} href={href(lang, l.p)} className="border-b border-line/70 py-3.5 text-lg font-medium">
                {ui.nav[l.k][lang]}
              </Link>
            ))}
            <div className="mt-4 grid grid-cols-2 gap-3 pb-2">
              <a href={site.phoneHref} className="btn-ghost"><IconPhone className="h-5 w-5" /> {ui.nav.call[lang]}</a>
              <Link href={href(lang, "/request")} className="btn-primary">{ui.nav.request[lang]}</Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
