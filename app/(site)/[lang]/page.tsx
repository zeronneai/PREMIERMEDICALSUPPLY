import Image from "next/image";
import Link from "next/link";
import { AudienceDoors, CtaBand, Eyebrow, LinkedInButton, Pillars, ProcessSteps, SectionTitle, SpecialtyGrid } from "@/components/Blocks";
import { IconArrow, IconPlay } from "@/components/Icons";
import { Mark } from "@/components/Logo";
import { about, examples, portfolio, ui } from "@/lib/content";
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
      <section className="relative overflow-hidden bg-gradient-to-b from-surface via-cream to-cream">
        <div className="ivory-glow pointer-events-none absolute inset-0" />
        <div className="paper pointer-events-none absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
        <div className="container-x relative grid items-center gap-14 pb-20 pt-36 md:pt-44 lg:grid-cols-[1.15fr_1fr] lg:pb-28">
          <div>
            <div className="rise"><Eyebrow>{es ? "Productos · Alianzas · Resultados" : "Products · Partnerships · Performance"}</Eyebrow></div>
            <h1 className="h-display rise rise-2 mt-6 text-[52px] leading-[0.98] md:text-[84px]">
              {es ? <>La estructura de un distribuidor regional. <em className="gold-text not-italic">La atención</em> de una firma boutique.</> : <>The structure of a regional distributor. <em className="gold-text not-italic">The warmth</em> of a boutique firm.</>}
            </h1>
            <p className="rise rise-3 mt-7 max-w-xl text-lg leading-relaxed text-ink-soft md:text-xl">
              {es
                ? "Premier MedSource acerca productos quirúrgicos a hospitales, centros quirúrgicos y consultorios, con acceso directo a fabricantes y un equipo que da seguimiento hasta el final."
                : "Premier MedSource brings surgical products to hospitals, surgery centers and physician practices, with direct access to manufacturers and a team that follows through."}
            </p>
            <div className="rise rise-4 mt-10 flex flex-wrap items-center gap-3">
              <Link href={href(lang, "/about#discover")} className="btn-primary !px-7 !py-4 text-[15px]">
                <IconPlay className="h-4 w-4" /> {ui.nav.discover[lang]}
              </Link>
              <LinkedInButton lang={lang} className="btn-ghost !py-4" />
            </div>
            <p className="rise rise-4 mt-8 text-[13px] tracking-wide text-muted">{site.locations.join("  ·  ")}</p>
          </div>

          {/* Founder card + Discover */}
          <div className="rise rise-3 relative mx-auto w-full max-w-md">
            <div className="absolute -inset-6 rounded-[2.5rem] border border-gold/25" aria-hidden />
            <Link href={href(lang, "/about#discover")} className="group relative block overflow-hidden rounded-[2rem] border border-gold/30 bg-sand shadow-[0_50px_90px_-50px_rgba(140,106,58,.55)]">
              <div className="relative aspect-[4/5]">
                <Image src={site.owner.portrait} alt={site.owner.name} fill priority sizes="(min-width: 1024px) 420px, 90vw" className="scale-[1.42] object-cover object-center transition duration-700 group-hover:scale-[1.46]" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent" />
                <span className="absolute left-1/2 top-1/2 inline-flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-cream/60 bg-cream/15 text-cream backdrop-blur transition group-hover:scale-110">
                  <IconPlay className="ml-0.5 h-6 w-6" />
                </span>
                <div className="absolute inset-x-0 bottom-0 p-6 text-cream">
                  <p className="text-[11px] uppercase tracking-[0.24em] text-gold-soft">{about.eyebrow[lang]}</p>
                  <p className="mt-1 font-display text-3xl">{site.owner.name}</p>
                  <p className="mt-1 text-sm text-cream/75">{es ? "Escuche por qué fundó Premier" : "Hear why she built Premier"}</p>
                </div>
              </div>
            </Link>
            <div className="absolute -right-4 -top-5 hidden items-center gap-3 rounded-2xl border border-line bg-surface px-4 py-3 shadow-lg sm:flex">
              <Mark className="h-9 w-9" />
              <p className="text-xs leading-tight text-ink-soft"><span className="block font-semibold text-ink">7 {es ? "especialidades" : "specialties"}</span>{es ? "3 tipos de cliente" : "3 kinds of partners"}</p>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- Where you fit ---------------- */}
      <section className="container-x py-24">
        <SectionTitle center eyebrow={es ? "Dónde encaja usted" : "Where you fit"} title={es ? "Una entrada para cada socio." : "A clear place to start, for every partner."} lead={es ? "Cirujanos, hospitales y fabricantes trabajan con Premier de forma distinta. Elija su punto de partida." : "Surgeons, facilities and manufacturers each work with Premier differently. Choose where you start."} />
        <div className="mt-14"><AudienceDoors lang={lang} /></div>
      </section>

      {/* ---------------- Pillars ---------------- */}
      <section className="border-y border-line bg-surface py-24">
        <div className="container-x">
          <SectionTitle eyebrow="Products | Partnerships | Performance" title={es ? "Tres palabras guían todo lo que hacemos." : "Three words guide everything we do."} />
          <div className="mt-12"><Pillars lang={lang} /></div>
        </div>
      </section>

      {/* ---------------- Specialties ---------------- */}
      <section className="container-x py-24">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionTitle eyebrow={ui.nav.specialties[lang]} title={es ? "Un portafolio selecto, por especialidad." : "A selective portfolio, by specialty."} lead={es ? "Sin catálogos interminables: las categorías que importan en cada especialidad." : "Not an endless catalog: the categories that matter in each specialty."} />
          <Link href={href(lang, "/specialties")} className="btn-ghost shrink-0">{ui.cta.explore[lang]} <IconArrow className="h-4 w-4" /></Link>
        </div>
        <div className="mt-12"><SpecialtyGrid lang={lang} /></div>
        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {Object.values(portfolio).map((c) => <span key={c.name.en} className="rounded-full border border-gold/30 bg-surface px-4 py-2 text-sm text-ink-soft">{c.name[lang]}</span>)}
        </div>
      </section>

      {/* ---------------- I want to use this ---------------- */}
      <section className="relative overflow-hidden bg-[#f3eadf] py-24">
        <div className="container-x">
          <SectionTitle eyebrow={es ? "Cómo trabajamos" : "How we work"} title={es ? "Nuestro trabajo empieza cuando un cirujano dice “quiero usar esto.”" : "Our work starts when a surgeon says “I want to use this.”"} />
          <div className="mt-14"><ProcessSteps lang={lang} /></div>
        </div>
      </section>

      {/* ---------------- Examples (anonymized) ---------------- */}
      <section className="container-x py-24">
        <SectionTitle center eyebrow={es ? "En la práctica" : "In practice"} title={es ? "Cómo se ve Premier en el día a día." : "What working with Premier looks like."} lead={es ? "Ejemplos sin nombres: por discreción, mantenemos privadas las relaciones con médicos y hospitales." : "Examples without names: we keep physician and facility relationships private."} />
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {examples.map((x) => (
            <article key={x.kicker.en} className="reveal flex flex-col rounded-[1.5rem] border border-line bg-surface p-8">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold">{x.kicker[lang]}</p>
              <h3 className="h-display mt-3 text-[28px] leading-tight">{x.title[lang]}</h3>
              <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.2em] text-muted">{es ? "Lo que necesitaban" : "What the team needed"}</p>
              <p className="mt-1 text-[15px] leading-relaxed text-ink-soft">{x.need[lang]}</p>
              <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-muted">{es ? "Lo que coordinó Premier" : "What Premier coordinated"}</p>
              <p className="mt-1 text-[15px] leading-relaxed text-ink-soft">{x.did[lang]}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ---------------- Founder ---------------- */}
      <section className="border-y border-line bg-surface">
        <div className="container-x grid items-center gap-12 py-24 md:grid-cols-[1fr_1.3fr]">
          <div className="reveal relative mx-auto aspect-square w-full max-w-sm overflow-hidden rounded-full border border-gold/40 p-3">
            <div className="relative h-full w-full overflow-hidden rounded-full">
              <Image src={site.owner.portrait} alt={site.owner.name} fill sizes="380px" className="object-cover object-top" />
            </div>
          </div>
          <div className="reveal">
            <Eyebrow>{about.eyebrow[lang]}</Eyebrow>
            <blockquote className="h-display mt-5 text-3xl italic leading-snug md:text-[42px]">“{about.quote[lang]}”</blockquote>
            <p className="mt-5 font-semibold text-ink">{site.owner.name}</p>
            <p className="mt-4 max-w-xl text-ink-soft">{about.lead[lang]}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={href(lang, "/about")} className="btn-primary">{es ? "Conozca a Savanna" : "Meet Savanna"}</Link>
              <LinkedInButton lang={lang} />
            </div>
          </div>
        </div>
      </section>

      <CtaBand lang={lang} />
    </>
  );
}
