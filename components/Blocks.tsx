import Image from "next/image";
import Link from "next/link";
import { audienceIcon, IconArrow, IconLinkedIn, IconPlay, pillarIcon } from "./Icons";
import { JsonLd } from "./JsonLd";
import { OpenDiscover, OpenInquiry, type InquiryPreset } from "./Triggers";
import { Tilt } from "./Tilt";
import { Mark } from "./Logo";
import { breadcrumbSchema } from "@/lib/seo";
import { audiences, pillars, portfolio, process, specialties, ui, type L, type Specialty } from "@/lib/content";
import { href, site, type Lang } from "@/lib/site";

const HOME: L = { en: "Home", es: "Inicio" };

export function Eyebrow({ children, center }: { children: React.ReactNode; center?: boolean }) {
  return (
    <p className={`eyebrow ${center ? "justify-center" : ""}`}>
      <span className="rule-gold" aria-hidden /> {children} {center && <span className="rule-gold rotate-180" aria-hidden />}
    </p>
  );
}

export function PageHero({
  lang, eyebrow, title, lead, crumbs, children,
}: { lang: Lang; eyebrow?: string; title: string; lead?: string; crumbs: { name: string; path: string }[]; children?: React.ReactNode }) {
  const all = [{ name: HOME[lang], path: "/" }, ...crumbs];
  return (
    <section className="dark-hero grain relative overflow-hidden text-cream">
      <JsonLd data={breadcrumbSchema(lang, all)} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/brand/medsource-mark.png" alt="" aria-hidden className="pointer-events-none absolute -right-24 top-1/2 h-[420px] w-[420px] -translate-y-1/2 opacity-[.07] blur-[1px]" />
      <div className="container-x relative pb-20 pt-32 text-center md:pb-24 md:pt-40">
        <nav aria-label="Breadcrumb" className="hero-anim mb-8 text-[12.5px] text-cream/50">
          <ol className="inline-flex flex-wrap items-center justify-center gap-1.5">
            {all.map((c, i) => (
              <li key={c.path} className="flex items-center gap-1.5">
                {i > 0 && <span aria-hidden className="text-gold">/</span>}
                {i === all.length - 1 ? <span aria-current="page" className="text-cream/80">{c.name}</span> : <Link href={href(lang, c.path)} className="hover:text-cream">{c.name}</Link>}
              </li>
            ))}
          </ol>
        </nav>
        {eyebrow && <p className="hero-anim text-[12px] font-semibold uppercase tracking-[0.3em] text-gold-bright/85" style={{ ["--d" as string]: ".05s" }}>{eyebrow}</p>}
        <h1 className="hero-anim mx-auto mt-5 max-w-4xl font-display text-[38px] font-extrabold leading-[1.04] tracking-[-0.04em] text-cream md:text-[60px]" style={{ ["--d" as string]: ".12s" }}>{title}</h1>
        {lead && <p className="hero-anim mx-auto mt-6 max-w-2xl text-[17px] leading-relaxed text-cream/65 md:text-[19px]" style={{ ["--d" as string]: ".2s" }}>{lead}</p>}
        {children && <div className="hero-anim on-dark mt-10 flex flex-wrap justify-center gap-3" style={{ ["--d" as string]: ".28s" }}>{children}</div>}
      </div>
      <div aria-hidden className="h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
    </section>
  );
}

export function SectionTitle({ eyebrow, title, lead, center }: { eyebrow?: string; title: string; lead?: string; center?: boolean }) {
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow && <Eyebrow center={center}>{eyebrow}</Eyebrow>}
      <h2 className="h-display mt-4 text-3xl leading-[1.05] md:text-[41px]">{title}</h2>
      {lead && <p className="mt-5 text-lg leading-relaxed text-ink-soft">{lead}</p>}
    </div>
  );
}

/** Three doors: surgeons & practices, hospitals & ASCs, manufacturers. */
export function AudienceDoors({ lang, exclude }: { lang: Lang; exclude?: string }) {
  return (
    <div className={`grid gap-5 ${exclude ? "mx-auto max-w-4xl md:grid-cols-2" : "md:grid-cols-3"}`}>
      {audiences.filter((a) => a.key !== exclude).map((a, i) => {
        const Icon = audienceIcon[a.key];
        return (
          <Tilt key={a.key} className="reveal rounded-[1.75rem]"><Link href={href(lang, a.path)} className="group relative flex flex-col overflow-hidden rounded-[1.75rem] border border-line bg-surface p-8 transition duration-300 hover:border-gold/60 hover:shadow-[0_30px_60px_-30px_rgba(140,106,58,.45)]" style={{ transitionDelay: `${i * 60}ms` }}>
            <span className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-gold-soft via-gold to-gold-soft transition duration-500 group-hover:scale-x-100" />
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-gold/40 bg-teal-wash text-teal-deep">
              <Icon className="h-6 w-6" />
            </span>
            <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.24em] text-muted">{ui.cta.start[lang]}</p>
            <h3 className="h-display mt-1 text-[23px] leading-tight">{a.name[lang]}</h3>
            <p className="mt-3 flex-1 text-[15px] leading-relaxed text-ink-soft">{a.short[lang]}</p>
            <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-teal-deep">
              {lang === "es" ? "Ver cómo trabajamos" : "See where you fit"} <IconArrow className="h-4 w-4 transition group-hover:translate-x-1" />
            </span>
          </Link></Tilt>
        );
      })}
    </div>
  );
}

export function SpecialtyCard({ s, lang, index }: { s: Specialty; lang: Lang; index: number }) {
  return (
    <Tilt className="reveal rounded-[1.25rem]" max={7}><Link href={href(lang, `/specialties/${s.slug}`)} className="group flex flex-col rounded-[1.25rem] border border-line bg-surface p-6 transition hover:border-gold/60 hover:shadow-[0_30px_60px_-35px_rgba(140,106,58,.5)]">
      <span className="font-display text-sm text-gold">{String(index + 1).padStart(2, "0")}</span>
      <h3 className="h-display mt-2 text-xl leading-tight">{s.name[lang]}</h3>
      <p className="mt-2 flex-1 text-[14px] leading-relaxed text-ink-soft">{s.short[lang]}</p>
      <ul className="mt-4 flex flex-wrap gap-1.5">
        {s.categories.map((c) => <li key={c} className="rounded-full bg-cream px-2.5 py-1 text-[11px] font-medium text-ink-soft ring-1 ring-line">{portfolio[c].name[lang]}</li>)}
      </ul>
      <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-deep">
        {lang === "es" ? "Ver especialidad" : "Explore"} <IconArrow className="h-4 w-4 transition group-hover:translate-x-1" />
      </span>
    </Link></Tilt>
  );
}

export function SpecialtyGrid({ lang, exclude }: { lang: Lang; exclude?: string }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {specialties.filter((s) => s.slug !== exclude).map((s, i) => <SpecialtyCard key={s.slug} s={s} lang={lang} index={specialties.indexOf(s) ?? i} />)}
      {!exclude && (
        <OpenInquiry preset={{ need: "product_inquiry" }} className="reveal group relative flex flex-col justify-between overflow-hidden rounded-[1.25rem] bg-ink p-6 text-left text-cream sm:col-span-2 lg:col-span-2">
          <div className="pointer-events-none absolute -bottom-10 -right-10 opacity-20"><Mark className="h-56 w-56" /></div>
          <div className="relative">
            <span className="font-display text-sm text-gold-soft">{lang === "es" ? "¿Otra especialidad?" : "Something else?"}</span>
            <h3 className="mt-2 font-display text-2xl leading-tight">{lang === "es" ? "¿Busca un producto o una especialidad que no ve aquí?" : "Looking for a product or specialty you don't see here?"}</h3>
            <p className="mt-2 max-w-md text-[14px] text-cream/70">{lang === "es" ? "Nuestro acceso directo a fabricantes va más allá de esta vitrina. Pregúntenos." : "Our direct manufacturer access goes beyond this showcase. Ask us."}</p>
          </div>
          <span className="relative mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-soft">{lang === "es" ? "Pregúntenos" : "Ask us"} <IconArrow className="h-4 w-4 transition group-hover:translate-x-1" /></span>
        </OpenInquiry>
      )}
    </div>
  );
}

export function Pillars({ lang }: { lang: Lang }) {
  return (
    <div className="grid gap-px overflow-hidden rounded-[1.5rem] border border-line bg-line md:grid-cols-3">
      {pillars.map((p) => {
        const Icon = pillarIcon[p.key];
        return (
          <div key={p.key} className="reveal bg-surface p-8 md:p-10">
            <Icon className="h-8 w-8 text-gold" />
            <h3 className="h-display mt-5 text-3xl">{p.name[lang]}</h3>
            <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">{p.body[lang]}</p>
          </div>
        );
      })}
    </div>
  );
}

export function ProcessSteps({ lang }: { lang: Lang }) {
  return (
    <ol className="relative grid gap-6 md:grid-cols-3 lg:grid-cols-6">
      <span aria-hidden className="absolute left-0 right-0 top-[22px] hidden h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent lg:block" />
      {process.map((p, i) => (
        <li key={i} className="reveal relative" style={{ transitionDelay: `${i * 50}ms` }}>
          <span className="relative z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-gold/50 bg-cream font-display text-lg text-teal-deep">{i + 1}</span>
          <h3 className="mt-4 font-display text-xl font-semibold text-ink">{p.title[lang]}</h3>
          <p className="mt-1.5 text-[14px] leading-relaxed text-ink-soft">{p.body[lang]}</p>
        </li>
      ))}
    </ol>
  );
}

export function FaqList({ items, lang, idPrefix }: { items: { q: L; a: L }[]; lang: Lang; idPrefix?: string }) {
  return (
    <div className="divide-y divide-line rounded-[var(--radius-xl2)] border border-line bg-surface">
      {items.map((f, n) => (
        <details key={f.q.en} id={idPrefix ? `${idPrefix}-${n + 1}` : undefined} className="group scroll-mt-28 px-6 py-5 [&_summary::-webkit-details-marker]:hidden">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 font-display text-[16px] font-semibold text-ink">
            {f.q[lang]}
            <span className="mt-1 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-gold/50 text-teal-deep transition group-open:rotate-45">
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 5v14M5 12h14" /></svg>
            </span>
          </summary>
          <p className="mt-3 max-w-3xl leading-relaxed text-ink-soft">{f.a[lang]}</p>
        </details>
      ))}
    </div>
  );
}

/** The "Discover Premier" video. Placeholder until the client sends the final cut. */
export function DiscoverVideo({ lang }: { lang: Lang }) {
  const url = site.discoverVideo;
  const embed = /youtube\.com|youtu\.be|vimeo\.com/.test(url);
  return (
    <div id="discover" className="relative scroll-mt-28 overflow-hidden rounded-[1.75rem] border border-gold/30 bg-ink shadow-[0_40px_80px_-40px_rgba(42,36,32,.6)]">
      <div className="relative aspect-video">
        {url && embed ? (
          <iframe src={url} title="Discover Premier" className="absolute inset-0 h-full w-full" allow="autoplay; fullscreen; picture-in-picture" allowFullScreen />
        ) : url ? (
          <video src={url} controls playsInline poster={site.owner.portrait} className="absolute inset-0 h-full w-full object-cover" />
        ) : (
          <>
            <Image src={site.owner.portrait} alt="" fill sizes="(min-width: 1024px) 900px, 100vw" className="object-cover object-top opacity-40 blur-[2px] scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-ink/20" />
            <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
              <span className="relative inline-flex h-20 w-20 items-center justify-center rounded-full border border-gold-soft/60 bg-cream/10 text-gold-soft backdrop-blur">
                <span className="absolute inset-0 animate-ping rounded-full border border-gold-soft/30" />
                <IconPlay className="ml-1 h-8 w-8" />
              </span>
              <p className="mt-6 font-display text-2xl text-cream md:text-3xl">{lang === "es" ? "Descubra Premier" : "Discover Premier"}</p>
              <p className="mt-2 max-w-md text-sm text-cream/70">
                {lang === "es" ? "Savanna Gutierrez cuenta su historia, por qué fundó Premier y cómo piensa en productos, alianzas y crecimiento." : "Savanna Gutierrez on her background, why she built Premier, and how she thinks about products, partnerships and growth."}
              </p>
              <p className="mt-4 rounded-full border border-cream/20 px-3 py-1 text-[11px] uppercase tracking-[0.2em] text-cream/60">{lang === "es" ? "Video próximamente" : "Video coming soon"}</p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export function LinkedInButton({ lang, className = "btn-ghost" }: { lang: Lang; className?: string }) {
  if (!site.owner.linkedin) return null; // shown only once the real profile URL is set
  return (
    <a href={site.owner.linkedin} target="_blank" rel="noopener" className={className}>
      <IconLinkedIn className="h-4 w-4 text-[#0a66c2]" /> {ui.cta.linkedin[lang]}
    </a>
  );
}

/** A calm card that opens the inquiry popup (replaces long inline forms). */
export function InquiryCta({
  lang, eyebrow, title, body, note, actions,
}: { lang: Lang; eyebrow: string; title: string; body: string; note?: string; actions: { label: string; preset: InquiryPreset; ghost?: boolean }[] }) {
  return (
    <section id="inquiry" className="container-x scroll-mt-24 py-20">
      <div className="reveal relative overflow-hidden rounded-[2rem] border border-line bg-surface p-8 shadow-[0_40px_80px_-60px_rgba(42,36,32,.5)] md:p-14">
        <div className="hero-sheen pointer-events-none absolute inset-0 opacity-70" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/medsource-mark.png" alt="" aria-hidden className="pointer-events-none absolute -right-14 -top-14 h-56 w-56 opacity-[.09]" />
        <div className="relative grid gap-10 md:grid-cols-[1.3fr_1fr] md:items-end">
          <div>
            <Eyebrow>{eyebrow}</Eyebrow>
            <h2 className="h-display mt-4 text-[30px] leading-[1.04] md:text-[42px]">{title}</h2>
            <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-ink-soft">{body}</p>
            {note && <p className="mt-4 text-sm text-muted">{note}</p>}
          </div>
          <div className="flex flex-col gap-3">
            {actions.map((a) => (
              <OpenInquiry key={a.label} preset={a.preset} className={a.ghost ? "btn-ghost !py-4" : "btn-primary !py-4"}>
                {a.label} {!a.ghost && <IconArrow className="h-4 w-4" />}
              </OpenInquiry>
            ))}
            <p className="text-center text-xs text-muted">{lang === "es" ? "Toma menos de un minuto." : "Takes less than a minute."}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Closing band: Connect With Us + Join Our Team. */
export function CtaBand({ lang }: { lang: Lang }) {
  const es = lang === "es";
  return (
    <section className="px-3 pb-3 sm:px-5 sm:pb-5">
      <div className="relative overflow-hidden rounded-[2rem] bg-ink px-6 py-20 text-center text-cream md:rounded-[2.5rem] md:py-28">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_70%_at_50%_110%,rgba(217,194,154,.35),transparent)]" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/medsource-mark.png" alt="" aria-hidden className="reveal mx-auto h-16 w-16 drop-shadow-[0_10px_30px_rgba(217,194,154,.4)]" />
        <h2 className="reveal relative mx-auto mt-8 max-w-3xl font-display text-[34px] font-bold leading-[1.02] tracking-[-0.02em] md:text-[56px]">{es ? "Vea lo que Premier hará después." : "See what Premier does next."}</h2>
        <p className="reveal relative mx-auto mt-5 max-w-xl text-[17px] text-cream/70">{es ? "Escuche a Savanna o escríbanos: su mensaje llega a la persona indicada." : "Hear from Savanna, or write to us: your message reaches the right person."}</p>
        <div className="reveal relative mt-10 flex flex-wrap justify-center gap-3">
          <OpenInquiry className="btn !bg-cream !px-7 !py-4 text-ink hover:!bg-gold-soft">{ui.nav.contact[lang]}</OpenInquiry>
          <OpenDiscover className="btn border border-cream/25 !px-7 !py-4 text-cream hover:border-cream/60"><IconPlay className="h-4 w-4" /> {ui.nav.discover[lang]}</OpenDiscover>
          <OpenInquiry preset={{ variant: "career" }} className="btn border border-cream/25 !px-7 !py-4 text-cream hover:border-cream/60">{ui.nav.careers[lang]}</OpenInquiry>
          <LinkedInButton lang={lang} className="btn border border-cream/25 !px-7 !py-4 text-cream hover:border-cream/60" />
        </div>
      </div>
    </section>
  );
}
