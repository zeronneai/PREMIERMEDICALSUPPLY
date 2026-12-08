import Image from "next/image";
import Link from "next/link";
import { CtaBand, Eyebrow, LinkedInButton, SectionTitle } from "@/components/Blocks";
import { Hero3D } from "@/components/Hero3D";
import { IconArrow, IconPlay } from "@/components/Icons";
import { PathPicker, ProcessLine, SpecialtyCarousel, StickyPillars } from "@/components/Interactive";
import { OpenDiscover, OpenFinder, OpenInquiry } from "@/components/Triggers";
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
      <section className="relative overflow-hidden">
        <div className="hero-sheen pointer-events-none absolute inset-0" />
        <div className="container-x relative pt-24 text-center md:pt-28">
          <p className="fade-up inline-flex items-center gap-2 rounded-full bg-surface/70 px-4 py-1.5 text-[12.5px] font-medium text-ink-soft ring-1 ring-line backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-gold" /> <span className="hidden sm:inline">{es ? "Distribución quirúrgica regional ·" : "Regional surgical distribution ·"}</span> {site.locations.map((l) => l.replace(", TX", "")).join(" & ")}
          </p>
          <h1 className="h-display fade-up mx-auto mt-7 max-w-5xl text-[52px] leading-[.95] tracking-[-0.03em] [animation-delay:.08s] sm:text-[72px] md:text-[96px]">
            {es ? <>Productos. Alianzas.<br /><span className="gold-text">Resultados.</span></> : <>Products. Partnerships.<br /><span className="gold-text">Performance.</span></>}
          </h1>
          <p className="fade-up mx-auto mt-7 max-w-2xl text-[18px] leading-relaxed text-ink-soft [animation-delay:.18s] md:text-[21px]">
            {es
              ? "La estructura de un distribuidor regional con la atención de una firma boutique, para cirujanos, hospitales y fabricantes."
              : "The structure of a regional distributor with the warmth of a boutique firm, for surgeons, hospitals and manufacturers."}
          </p>
          <div className="fade-up mt-9 flex flex-wrap items-center justify-center gap-3 [animation-delay:.26s]">
            <OpenDiscover className="btn-primary !px-7 !py-4 text-[15px]"><IconPlay className="h-4 w-4" /> {ui.nav.discover[lang]}</OpenDiscover>
            <OpenInquiry className="btn-ghost !px-7 !py-4 text-[15px]">{ui.nav.contact[lang]} <IconArrow className="h-4 w-4" /></OpenInquiry>
          </div>
        </div>

        <div className="fade-up relative -mt-4 md:-mt-10 [animation-delay:.35s]">
          <Hero3D className="mx-auto h-[340px] w-full max-w-[720px] sm:h-[440px] md:h-[520px]" hint={es ? "Arrastre para girar" : "Drag to rotate"} />
        </div>

        {/* Find what you need */}
        <div className="container-x relative pb-20 pt-6">
          <OpenFinder className="group mx-auto flex w-full max-w-xl items-center gap-3 rounded-full bg-surface px-5 py-4 text-left text-[15px] text-muted shadow-[0_20px_50px_-25px_rgba(42,36,32,.35)] ring-1 ring-line transition hover:ring-gold/50">
            <svg viewBox="0 0 24 24" className="h-5 w-5 text-gold" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></svg>
            <span className="flex-1">{es ? "¿Qué está buscando? Especialidad, producto, pregunta…" : "What are you looking for? Specialty, product, question…"}</span>
            <span className="kbd hidden sm:inline-flex">/</span>
          </OpenFinder>
          <div className="mt-4 flex flex-wrap justify-center gap-2 text-[13px]">
            <OpenInquiry preset={{ need: "case_support" }} className="rounded-full border border-line bg-surface/70 px-3.5 py-1.5 text-ink-soft transition hover:border-gold/60 hover:text-ink">{es ? "Apoyo para un caso" : "Case support"}</OpenInquiry>
            <Link href={href(lang, "/specialties/spine-neural")} className="rounded-full border border-line bg-surface/70 px-3.5 py-1.5 text-ink-soft transition hover:border-gold/60 hover:text-ink">{es ? "Columna" : "Spine"}</Link>
            <OpenInquiry preset={{ variant: "partner" }} className="rounded-full border border-line bg-surface/70 px-3.5 py-1.5 text-ink-soft transition hover:border-gold/60 hover:text-ink">{es ? "Soy fabricante" : "I'm a manufacturer"}</OpenInquiry>
            <OpenInquiry preset={{ variant: "career" }} className="rounded-full border border-line bg-surface/70 px-3.5 py-1.5 text-ink-soft transition hover:border-gold/60 hover:text-ink">{es ? "Busco trabajo" : "I'm looking for a job"}</OpenInquiry>
          </div>
        </div>
      </section>

      {/* ---------------- Where you fit ---------------- */}
      <section className="container-x py-24 md:py-32">
        <SectionTitle center eyebrow={es ? "Empiece aquí" : "Start here"} title={es ? "¿Quién es usted?" : "Who are you?"} lead={es ? "Elija su perfil y vea, en un vistazo, cómo trabaja Premier con usted." : "Choose your profile and see, at a glance, how Premier works with you."} />
        <div className="mt-12"><PathPicker lang={lang} /></div>
      </section>

      {/* ---------------- Statement ---------------- */}
      <section className="container-x pb-24 text-center md:pb-32">
        <p className="reveal mx-auto max-w-4xl font-display text-[34px] leading-[1.12] tracking-[-0.01em] text-ink md:text-[56px]">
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
            <h2 className="h-display mt-4 text-[40px] leading-[1.04] md:text-[56px]">{es ? "Del “quiero usar esto” al día del caso." : "From “I want to use this” to case day."}</h2>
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
            <article key={x.kicker.en} className="reveal glow-card flex flex-col rounded-[1.75rem] border border-line bg-surface p-8 transition duration-500 hover:-translate-y-1" style={{ transitionDelay: `${n * 70}ms` }}>
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold">{x.kicker[lang]}</p>
              <h3 className="h-display mt-3 text-[28px] leading-tight">{x.title[lang]}</h3>
              <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.2em] text-muted">{es ? "Lo que necesitaban" : "What the team needed"}</p>
              <p className="mt-1 text-[15px] leading-relaxed text-ink-soft">{x.need[lang]}</p>
              <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-muted">{es ? "Lo que coordinó Premier" : "What Premier coordinated"}</p>
              <p className="mt-1 text-[15px] leading-relaxed text-ink-soft">{x.did[lang]}</p>
            </article>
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
            <blockquote className="h-display mt-5 text-[30px] italic leading-snug md:text-[40px]">“{about.quote[lang]}”</blockquote>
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
