import Image from "next/image";
import Link from "next/link";
import { CtaBand, Eyebrow, LinkedInButton, SectionTitle } from "@/components/Blocks";
import { HubHero } from "@/components/HubHero";
import { IconArrow, IconPlay } from "@/components/Icons";
import { PathPicker, ProcessLine, SpecialtyCarousel, StickyPillars } from "@/components/Interactive";
import { OpenDiscover, OpenFinder, OpenInquiry } from "@/components/Triggers";
import { Tilt } from "@/components/Tilt";
import { about, examples, ui } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
import { href, site, type Lang } from "@/lib/site";

type P = { params: Promise<{ lang: Lang }> };

export async function generateMetadata({ params }: P) {
  const { lang } = await params;
  return pageMeta(
    lang,
    "/",
    lang === "es" ? "Premier MedSource | Distribución quirúrgica regional en Texas" : "Premier MedSource | Regional Surgical Distributor in Texas",
    lang === "es"
      ? "Distribuidor quirúrgico para hospitales, centros quirúrgicos y consultorios en El Paso y San Antonio. Portafolio por especialidad, alianzas con fabricantes y seguimiento en cada caso."
      : "Surgical distributor for hospitals, surgery centers and physician practices in El Paso and San Antonio. A portfolio by specialty, direct manufacturer partnerships and follow-through on every case."
  );
}

export default async function Home({ params }: P) {
  const { lang } = await params;
  const es = lang === "es";

  return (
    <>
      {/* ---------------- Hero ---------------- */}
      <section className="dark-hero grain relative overflow-hidden text-cream">
        <div className="container-x relative grid items-center gap-6 pb-16 pt-24 md:pt-28 lg:min-h-[100svh] lg:grid-cols-[1fr_1.05fr] lg:gap-10 lg:pb-12">
          <div className="relative z-10 text-center lg:text-left">
            <p className="hero-anim text-[11.5px] font-semibold uppercase tracking-[0.32em] text-gold-bright/80" style={{ ["--d" as string]: "0s" }}>
              <span className="hidden sm:inline">{es ? "Distribución quirúrgica · " : "Surgical distribution · "}</span>El Paso · San Antonio
            </p>
            <h1 className="hero-anim mt-6 font-display text-[44px] font-extrabold leading-[1.02] tracking-[-0.04em] text-cream sm:text-[60px] xl:text-[72px]" style={{ ["--d" as string]: ".08s" }}>
              {es ? <>Productos.<br />Alianzas.<br /><span className="gold-shine">Resultados.</span></> : <>Products.<br />Partnerships.<br /><span className="gold-shine">Performance.</span></>}
            </h1>
            <p className="hero-anim mx-auto mt-6 max-w-md text-[17px] leading-relaxed text-cream/65 lg:mx-0 md:text-[18px]" style={{ ["--d" as string]: ".18s" }}>
              {es
                ? "El distribuidor quirúrgico regional que cirujanos, hospitales y fabricantes buscan: estructura sólida, atención de firma boutique."
                : "The regional surgical distributor surgeons, hospitals and manufacturers rely on: real structure, boutique-firm attention."}
            </p>
            <div className="hero-anim mt-9 flex flex-wrap items-center justify-center gap-3 lg:justify-start" style={{ ["--d" as string]: ".28s" }}>
              <OpenInquiry className="btn-gold !px-7 !py-4 text-[15px]">{ui.nav.contact[lang]} <IconArrow className="h-4 w-4" /></OpenInquiry>
              <OpenDiscover className="btn-glass !px-7 !py-4 text-[15px]"><IconPlay className="h-4 w-4 text-gold-bright" /> {ui.nav.discover[lang]}</OpenDiscover>
            </div>
          </div>
          <div className="relative">
            <HubHero lang={lang} />
          </div>
        </div>
        <div aria-hidden className="h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
      </section>

      {/* Find what you need */}
      <section className="container-x relative pt-14">
        <OpenFinder className="group mx-auto flex w-full max-w-xl items-center gap-3 rounded-full bg-surface px-5 py-4 text-left text-[15px] text-muted shadow-[0_20px_50px_-25px_rgba(42,36,32,.35)] ring-1 ring-line transition hover:ring-gold/60">
          <svg viewBox="0 0 24 24" className="h-5 w-5 text-gold" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></svg>
          <span className="flex-1">{es ? "¿Qué busca? Especialidad, producto, pregunta…" : "What are you looking for? Specialty, product, question…"}</span>
          <span className="kbd hidden sm:inline-flex">/</span>
        </OpenFinder>
      </section>

      {/* ---------------- Where you fit ---------------- */}
      <section className="container-x pb-24 pt-16 md:pb-32">
        <SectionTitle center eyebrow={es ? "Empiece aquí" : "Start here"} title={es ? "¿Quién es usted?" : "Who are you?"} lead={es ? "Elija su perfil y vea, en un vistazo, cómo trabaja Premier con usted." : "Choose your profile and see, at a glance, how Premier works with you."} />
        <div className="mt-12"><PathPicker lang={lang} /></div>
      </section>

      {/* ---------------- Statement ---------------- */}
      <section className="container-x pb-24 text-center md:pb-32">
        <p className="reveal mx-auto max-w-4xl font-display text-[27px] leading-[1.12] tracking-[-0.01em] text-ink md:text-[44px]">
          {es ? <>Nuestro trabajo empieza cuando un cirujano dice <span className="gold-text">“quiero usar esto.”</span> No ahí termina.</> : <>Our work starts when a surgeon says <span className="gold-text">“I want to use this.”</span> That's not where it ends.</>}
        </p>
      </section>

      {/* ---------------- Pillars (sticky scroll) ---------------- */}
      <section className="bg-surface py-24 md:py-32">
        <div className="container-x">
          <SectionTitle eyebrow="Products | Partnerships | Performance" title={es ? "Tres palabras guían todo lo que hacemos." : "Three words guide everything we do."} />
          <div className="mt-8"><StickyPillars lang={lang} /></div>
        </div>
      </section>

      {/* ---------------- Specialties carousel ---------------- */}
      <section className="overflow-hidden py-24 md:py-32">
        <div className="container-x">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionTitle eyebrow={ui.nav.specialties[lang]} title={es ? "Un portafolio selecto, por especialidad." : "A selective portfolio, by specialty."} lead={es ? "Sin catálogos interminables: las categorías que importan en cada especialidad." : "Not an endless catalog: the categories that matter in each specialty."} />
            <Link href={href(lang, "/specialties")} className="btn-ghost shrink-0">{ui.cta.explore[lang]} <IconArrow className="h-4 w-4" /></Link>
          </div>
          <div className="mt-12"><SpecialtyCarousel lang={lang} /></div>
        </div>
      </section>

      {/* ---------------- Process ---------------- */}
      <section className="bg-[#f3eadf] py-24 md:py-32">
        <div className="container-x grid gap-14 lg:grid-cols-[1fr_1.1fr]">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <Eyebrow>{es ? "Cómo trabajamos" : "How we work"}</Eyebrow>
            <h2 className="h-display mt-4 text-[31px] leading-[1.04] md:text-[44px]">{es ? "Del “quiero usar esto” al día del caso." : "From “I want to use this” to case day."}</h2>
            <p className="mt-5 max-w-md text-lg text-ink-soft">{es ? "Seis pasos, un mismo equipo. Sin precios en línea: el precio lo fija el fabricante y se negocia con cada hospital." : "Six steps, one team. No online pricing: pricing is set by the manufacturer and negotiated with each facility."}</p>
            <OpenInquiry preset={{ need: "case_support" }} className="btn-primary mt-8">{es ? "Apoyo para un caso" : "Get support for a case"} <IconArrow className="h-4 w-4" /></OpenInquiry>
          </div>
          <ProcessLine lang={lang} />
        </div>
      </section>

      {/* ---------------- Examples (anonymized) ---------------- */}
      <section className="container-x py-24 md:py-32">
        <SectionTitle center eyebrow={es ? "En la práctica" : "In practice"} title={es ? "Cómo se ve Premier en el día a día." : "What working with Premier looks like."} lead={es ? "Ejemplos sin nombres: por discreción, mantenemos privadas las relaciones con médicos y hospitales." : "Examples without names: we keep physician and facility relationships private."} />
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {examples.map((x, n) => (
            <Tilt key={x.kicker.en} className="reveal rounded-[1.75rem]" max={6}><article className="flex flex-col rounded-[1.75rem] border border-line bg-surface p-8 transition duration-500 hover:shadow-[0_30px_60px_-35px_rgba(140,106,58,.5)]" style={{ transitionDelay: `${n * 70}ms` }}>
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold">{x.kicker[lang]}</p>
              <h3 className="h-display mt-3 text-[22px] leading-tight">{x.title[lang]}</h3>
              <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.2em] text-muted">{es ? "Lo que necesitaban" : "What the team needed"}</p>
              <p className="mt-1 text-[15px] leading-relaxed text-ink-soft">{x.need[lang]}</p>
              <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-muted">{es ? "Lo que coordinó Premier" : "What Premier coordinated"}</p>
              <p className="mt-1 text-[15px] leading-relaxed text-ink-soft">{x.did[lang]}</p>
            </article></Tilt>
          ))}
        </div>
      </section>

      {/* ---------------- Founder ---------------- */}
      <section className="container-x pb-24 md:pb-32">
        <div className="grid items-center gap-12 overflow-hidden rounded-[2rem] border border-line bg-surface p-8 md:grid-cols-[.9fr_1.3fr] md:p-14">
          <div className="reveal relative mx-auto aspect-square w-full max-w-[320px]">
            <div className="absolute -inset-3 rounded-full border border-gold/30" aria-hidden />
            <div className="relative h-full w-full overflow-hidden rounded-full bg-sand">
              <Image src={site.owner.portrait} alt={site.owner.name} fill sizes="320px" className="scale-[1.04] object-cover" />
            </div>
            <OpenDiscover className="absolute bottom-2 right-2 inline-flex h-14 w-14 items-center justify-center rounded-full bg-ink text-cream shadow-lg transition hover:scale-110 hover:bg-teal-deep" aria-label={ui.nav.discover[lang]}>
              <IconPlay className="ml-0.5 h-5 w-5" />
            </OpenDiscover>
          </div>
          <div className="reveal">
            <Eyebrow>{about.eyebrow[lang]}</Eyebrow>
            <blockquote className="h-display mt-5 text-[23px] leading-snug md:text-[31px]">“{about.quote[lang]}”</blockquote>
            <p className="mt-5 font-semibold text-ink">{site.owner.name}</p>
            <p className="text-sm text-muted">{about.headline[lang]}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={href(lang, "/about")} className="btn-primary">{es ? "Conozca a Savanna" : "Meet Savanna"} <IconArrow className="h-4 w-4" /></Link>
              <LinkedInButton lang={lang} />
            </div>
          </div>
        </div>
      </section>

      <CtaBand lang={lang} />
    </>
  );
}
