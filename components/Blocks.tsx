import Link from "next/link";
import { categoryIcon, IconArrow, IconPhone } from "./Icons";
import { JsonLd } from "./JsonLd";
import { breadcrumbSchema } from "@/lib/seo";
import { ui, type Category, type L } from "@/lib/content";
import { href, site, type Lang } from "@/lib/site";

export function PageHero({
  lang,
  eyebrow,
  title,
  lead,
  crumbs,
  children,
}: {
  lang: Lang;
  eyebrow?: string;
  title: string;
  lead?: string;
  crumbs: { name: string; path: string }[];
  children?: React.ReactNode;
}) {
  const all = [{ name: ui.common.home[lang], path: "/" }, ...crumbs];
  return (
    <section className="relative overflow-hidden border-b border-line">
      <JsonLd data={breadcrumbSchema(lang, all)} />
      <div className="grain pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-teal/15 blur-[120px]" />
      <svg className="pointer-events-none absolute inset-x-0 bottom-10 h-16 w-full opacity-40" viewBox="0 0 1200 60" preserveAspectRatio="none" aria-hidden>
        <polyline points="0,40 520,40 550,40 566,8 584,56 600,22 612,40 1200,40" fill="none" stroke="rgba(42,185,187,.25)" strokeWidth="1.5" />
        <polyline className="ecg-run" points="0,40 520,40 550,40 566,8 584,56 600,22 612,40 1200,40" fill="none" stroke="#2ab9bb" strokeWidth="2" />
      </svg>
      <div className="container-x relative pb-20 pt-36 text-center md:pb-28 md:pt-44">
        <nav aria-label="Breadcrumb" className="mb-7 text-sm text-muted">
          <ol className="flex flex-wrap items-center justify-center gap-1.5">
            {all.map((c, i) => (
              <li key={c.path} className="flex items-center gap-1.5">
                {i > 0 && <span aria-hidden>/</span>}
                {i === all.length - 1 ? (
                  <span aria-current="page" className="text-ink-soft">{c.name}</span>
                ) : (
                  <Link href={href(lang, c.path)} className="hover:text-ink">{c.name}</Link>
                )}
              </li>
            ))}
          </ol>
        </nav>
        {eyebrow && <p className="eyebrow rise justify-center !text-teal">{eyebrow}</p>}
        <h1 className="h-display rise rise-2 mx-auto mt-4 max-w-4xl text-4xl leading-[1.04] md:text-6xl lg:text-7xl">{title}</h1>
        {lead && <p className="rise rise-3 mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft md:text-xl">{lead}</p>}
        {children && <div className="rise rise-4 mt-9 flex justify-center">{children}</div>}
      </div>
    </section>
  );
}

export function CategoryCard({ c, lang }: { c: Category; lang: Lang }) {
  const Icon = categoryIcon[c.icon];
  return (
    <Link
      href={href(lang, `/products/${c.slug}`)}
      className="card glow-card group flex flex-col p-6 transition hover:-translate-y-1 hover:border-teal/40"
    >
      <span className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-wash text-teal-deep transition group-hover:bg-teal group-hover:text-white">
        <Icon className="h-6 w-6" />
      </span>
      <h3 className="font-display text-xl font-medium text-ink">{c.name[lang]}</h3>
      <p className="mt-2 flex-1 text-[15px] leading-relaxed text-ink-soft">{c.short[lang]}</p>
      <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-deep">
        {ui.common.learnMore[lang]} <IconArrow className="h-4 w-4 transition group-hover:translate-x-1" />
      </span>
    </Link>
  );
}

export function FaqList({ items, lang }: { items: { q: L; a: L }[]; lang: Lang }) {
  return (
    <div className="divide-y divide-line rounded-[var(--radius-xl2)] border border-line bg-surface">
      {items.map((f) => (
        <details key={f.q.en} className="group px-6 py-5 [&_summary::-webkit-details-marker]:hidden">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-[17px] font-semibold text-ink">
            {f.q[lang]}
            <span className="mt-1 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-teal-wash text-teal-deep transition group-open:rotate-45">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M12 5v14M5 12h14" /></svg>
            </span>
          </summary>
          <p className="mt-3 max-w-3xl leading-relaxed text-ink-soft">{f.a[lang]}</p>
        </details>
      ))}
    </div>
  );
}

export function CtaBand({ lang }: { lang: Lang }) {
  return (
    <section className="container-x py-16">
      <div className="reveal relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-[#0b3a3b] via-[#082424] to-[#060b0b] px-8 py-12 text-white md:px-14 md:py-16">
        <svg className="pointer-events-none absolute inset-x-0 bottom-6 h-24 w-full opacity-20" viewBox="0 0 600 60" preserveAspectRatio="none" aria-hidden>
          <polyline className="pulse-line" points="0,40 230,40 250,40 262,10 276,55 290,25 300,40 600,40" fill="none" stroke="white" strokeWidth="2" />
        </svg>
        <div className="relative flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="font-display text-3xl font-medium md:text-4xl">{ui.home.ctaBandTitle[lang]}</h2>
            <p className="mt-3 text-lg text-white/80">{ui.home.ctaBandLead[lang]}</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a href={site.phoneHref} className="btn bg-white text-[#073f42] hover:bg-white/90">
              <IconPhone className="h-5 w-5" /> {site.phoneDisplay}
            </a>
            <Link href={href(lang, "/request")} className="btn-primary">{ui.nav.request[lang]}</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export function SectionTitle({ eyebrow, title, lead, center }: { eyebrow?: string; title: string; lead?: string; center?: boolean }) {
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="h-display mt-3 text-3xl leading-tight md:text-[44px]">{title}</h2>
      {lead && <p className="mt-4 text-lg leading-relaxed text-ink-soft">{lead}</p>}
    </div>
  );
}
