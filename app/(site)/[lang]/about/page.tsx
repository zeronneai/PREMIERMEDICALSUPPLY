import Image from "next/image";
import Link from "next/link";
import { AudienceDoors, CtaBand, DiscoverVideo, Eyebrow, LinkedInButton, Pillars, SectionTitle } from "@/components/Blocks";
import { JsonLd } from "@/components/JsonLd";
import { about, ui } from "@/lib/content";
import { breadcrumbSchema, pageMeta } from "@/lib/seo";
import { absolute, href, site, type Lang } from "@/lib/site";

type P = { params: Promise<{ lang: Lang }> };

export async function generateMetadata({ params }: P) {
  const { lang } = await params;
  return pageMeta(lang, "/about", lang === "es" ? "Nosotros · Savanna Gutierrez, fundadora" : "About · Savanna Gutierrez, Founder & CEO", about.lead[lang].slice(0, 155));
}

export default async function About({ params }: P) {
  const { lang } = await params;
  const es = lang === "es";
  return (
    <>
      <JsonLd data={breadcrumbSchema(lang, [{ name: es ? "Inicio" : "Home", path: "/" }, { name: ui.nav.about[lang], path: "/about" }])} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Person", name: site.owner.name, jobTitle: site.owner.title.en, alumniOf: { "@type": "CollegeOrUniversity", name: "University of North Carolina" }, homeLocation: { "@type": "Place", name: "El Paso, Texas" }, knowsAbout: ["Biologics", "Spine technologies", "Surgical distribution"], worksFor: { "@type": "Organization", name: site.name, url: site.url }, image: absolute(site.owner.portrait) }} />

      {/* Portrait-led hero */}
      <section className="dark-hero grain relative overflow-hidden text-cream">
        <div className="container-x relative grid items-end gap-12 pb-20 pt-32 md:pt-40 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <div className="hero-anim relative mx-auto w-full max-w-md">
            <div className="absolute -inset-5 rounded-full border border-gold/40 shadow-[0_0_80px_-10px_rgba(226,196,138,.35)]" aria-hidden />
            <div className="relative aspect-square overflow-hidden rounded-full bg-sand">
              <Image src={site.owner.portrait} alt={site.owner.name} fill priority sizes="(min-width: 1024px) 440px, 90vw" className="scale-[1.04] object-cover" />
            </div>
          </div>
          <div className="pb-6">
            <p className="hero-anim text-[12px] font-semibold uppercase tracking-[0.3em] text-gold-bright/85">{about.eyebrow[lang]}</p>
            <h1 className="hero-anim mt-5 font-display text-[44px] font-extrabold leading-[1] tracking-[-0.04em] text-cream md:text-[64px]" style={{ ["--d" as string]: ".08s" }}>{about.title[lang]}</h1>
            <p className="hero-anim mt-3 text-[15px] font-medium tracking-wide text-gold-bright" style={{ ["--d" as string]: ".12s" }}>{about.headline[lang]}</p>
            <p className="hero-anim mt-6 max-w-xl text-lg leading-relaxed text-cream/65" style={{ ["--d" as string]: ".18s" }}>{about.lead[lang]}</p>
            <div className="hero-anim on-dark mt-9 flex flex-wrap gap-3" style={{ ["--d" as string]: ".26s" }}>
              <a href="#discover" className="btn-primary">{ui.nav.discover[lang]}</a>
              <LinkedInButton lang={lang} />
            </div>
          </div>
        </div>
      </section>

      <section className="container-x py-16">
        <DiscoverVideo lang={lang} />
      </section>

      <section className="container-x grid gap-12 py-16 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <Eyebrow>{es ? "Su historia" : "Her story"}</Eyebrow>
          <h2 className="h-display mt-4 text-3xl leading-tight md:text-4xl">{es ? "De la manufactura al quirófano." : "From manufacturing to the OR."}</h2>
          <ul className="mt-8 space-y-3 text-[15px]">
            {[es ? "Formación en manufactura" : "Background in manufacturing", es ? "Conocimiento de instrumental quirúrgico" : "Knowledge of surgical hardware", es ? "Experiencia como master distributor" : "Experience as a master distributor"].map((x) => (
              <li key={x} className="flex items-center gap-3"><span className="h-px w-6 bg-gold" />{x}</li>
            ))}
          </ul>
          <dl className="mt-8 divide-y divide-line rounded-2xl border border-line bg-surface">
            {about.facts.map((f) => (
              <div key={f.k.en} className="flex justify-between gap-4 px-5 py-3 text-sm">
                <dt className="text-muted">{f.k[lang]}</dt>
                <dd className="text-right font-medium text-ink">
                  {f.url ? <a href={f.url} target="_blank" rel="noopener" className="inline-flex items-center gap-1 text-teal-deep underline decoration-gold/40 underline-offset-4 hover:decoration-teal-deep">{f.label ?? f.v[lang]} <span aria-hidden>↗</span></a> : f.v[lang]}
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="prose-pms">
          {about.story.map((p) => <p key={p.en}>{p[lang]}</p>)}
          <blockquote className="mt-8 border-l-2 border-gold pl-6 font-display text-2xl leading-snug text-ink">“{about.quote[lang]}”</blockquote>
          <p className="mt-8 text-xs italic text-muted">{about.pending[lang]}</p>
        </div>
      </section>

      <section className="border-y border-line bg-surface py-20">
        <div className="container-x">
          <SectionTitle eyebrow={es ? "La firma" : "The firm"} title={es ? "Lo que Savanna construyó." : "What Savanna built."} lead={es ? "Un equipo con formación médica y experiencia en estrategia, marketing y distribución." : "A team with medical backgrounds and experience in business strategy, marketing and distribution."} />
          <div className="mt-12"><Pillars lang={lang} /></div>
        </div>
      </section>

      <section className="container-x py-20">
        <SectionTitle center eyebrow={ui.nav.whoFor[lang]} title={es ? "Vea dónde encaja usted." : "See where you fit."} />
        <div className="mt-12"><AudienceDoors lang={lang} /></div>
        <p className="mt-10 text-center"><Link href={href(lang, "/careers")} className="font-semibold text-teal-deep hover:underline">{es ? "¿Quiere crecer con Premier? Únase al equipo →" : "Want to grow with Premier? Join our team →"}</Link></p>
      </section>
      <CtaBand lang={lang} />
    </>
  );
}
