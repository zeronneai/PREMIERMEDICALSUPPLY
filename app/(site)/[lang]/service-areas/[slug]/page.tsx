import { notFound } from "next/navigation";
import { CategoryCard, CtaBand, FaqList, PageHero } from "@/components/Blocks";
import { JsonLd } from "@/components/JsonLd";
import { RequestForm } from "@/components/RequestForm";
import { areas, categories, faqs, ui } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
import { absolute, href, langs, site, type Lang } from "@/lib/site";

type P = { params: Promise<{ lang: Lang; slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return langs.flatMap((lang) => areas.map((a) => ({ lang, slug: a.slug })));
}

export async function generateMetadata({ params }: P) {
  const { lang, slug } = await params;
  const a = areas.find((x) => x.slug === slug);
  if (!a) return {};
  return pageMeta(
    lang,
    `/service-areas/${slug}`,
    lang === "es" ? `Equipo Médico y Productos para Incontinencia en ${a.name}, ${a.state}` : `Medical Supplies & Incontinence Products in ${a.name}, ${a.state}`,
    a.blurb[lang]
  );
}

export default async function AreaPage({ params }: P) {
  const { lang, slug } = await params;
  const a = areas.find((x) => x.slug === slug);
  if (!a) notFound();
  const es = lang === "es";
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: es ? `Entrega de equipo médico en ${a.name}` : `Home medical equipment delivery in ${a.name}`,
          provider: { "@id": `${site.url}/#business` },
          areaServed: { "@type": "City", name: `${a.name}, ${a.state}` },
          url: absolute(href(lang, `/service-areas/${slug}`)),
        }}
      />
      <PageHero
        lang={lang}
        eyebrow={ui.nav.areas[lang]}
        title={es ? `Equipo médico y suministros en ${a.name}, ${a.state}` : `Medical equipment & supplies in ${a.name}, ${a.state}`}
        lead={a.blurb[lang]}
        crumbs={[
          { name: ui.nav.areas[lang], path: "/service-areas" },
          { name: a.name, path: `/service-areas/${slug}` },
        ]}
      >
        <div className="flex flex-wrap gap-3">
          <a href="#request" className="btn-primary">{ui.nav.request[lang]}</a>
          <a href={site.phoneHref} className="btn-ghost">{site.phoneDisplay}</a>
        </div>
      </PageHero>
      <section className="container-x py-16">
        <h2 className="h-display text-3xl">{es ? `Lo que entregamos en ${a.name}` : `What we deliver in ${a.name}`}</h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((c) => <CategoryCard key={c.slug} c={c} lang={lang} />)}
        </div>
        <div className="mt-10">
          <p className="text-sm font-semibold text-ink-soft">{ui.common.zips[lang]}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {a.zips.map((z) => <span key={z} className="rounded-full bg-surface px-3 py-1 text-sm text-ink-soft ring-1 ring-line">{z}</span>)}
          </div>
        </div>
      </section>
      <section className="container-x pb-16">
        <FaqList lang={lang} items={faqs.filter((f) => f.group === "delivery")} />
      </section>
      <section id="request" className="scroll-mt-28 bg-sand/60">
        <div className="container-x grid gap-10 py-16 lg:grid-cols-[.8fr_1.2fr]">
          <h2 className="h-display text-3xl md:text-4xl">{es ? `Pedido para ${a.name}` : `Order for ${a.name}`}</h2>
          <RequestForm lang={lang} />
        </div>
      </section>
      <CtaBand lang={lang} />
    </>
  );
}
