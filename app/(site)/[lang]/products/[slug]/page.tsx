import Link from "next/link";
import { notFound } from "next/navigation";
import { CategoryCard, CtaBand, FaqList, PageHero } from "@/components/Blocks";
import { RequestForm } from "@/components/RequestForm";
import { JsonLd } from "@/components/JsonLd";
import { categoryIcon, IconCheck } from "@/components/Icons";
import { categories, ui } from "@/lib/content";
import { faqSchema, pageMeta } from "@/lib/seo";
import { absolute, href, langs, site, type Lang } from "@/lib/site";

type P = { params: Promise<{ lang: Lang; slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return langs.flatMap((lang) => categories.map((c) => ({ lang, slug: c.slug })));
}

export async function generateMetadata({ params }: P) {
  const { lang, slug } = await params;
  const c = categories.find((x) => x.slug === slug);
  if (!c) return {};
  const title = lang === "es" ? `${c.name.es} en El Paso, TX` : `${c.name.en} in El Paso, TX`;
  const meta = pageMeta(lang, `/products/${slug}`, title, `${c.short[lang]} ${lang === "es" ? "Entrega a domicilio en El Paso." : "Home delivery in El Paso."}`);
  return { ...meta, keywords: c.keywords[lang] };
}

export default async function CategoryPage({ params }: P) {
  const { lang, slug } = await params;
  const c = categories.find((x) => x.slug === slug);
  if (!c) notFound();
  const Icon = categoryIcon[c.icon];
  const es = lang === "es";
  const others = categories.filter((x) => x.slug !== slug).slice(0, 3);
  const formType = slug === "incontinence-supplies" || slug === "daily-living" ? "supplies" : "equipment";

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: c.name[lang],
          url: absolute(href(lang, `/products/${slug}`)),
          itemListElement: c.items.map((it, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: it.name[lang],
          })),
        }}
      />
      {c.faqs.length > 0 && <JsonLd data={faqSchema(lang, c.faqs)} />}
      <PageHero
        lang={lang}
        eyebrow={ui.nav.products[lang]}
        title={c.name[lang]}
        lead={c.intro[lang]}
        crumbs={[
          { name: ui.nav.products[lang], path: "/products" },
          { name: c.name[lang], path: `/products/${slug}` },
        ]}
      >
        <div className="flex flex-wrap gap-3">
          <a href="#request" className="btn-primary">{ui.nav.request[lang]}</a>
          <a href={site.phoneHref} className="btn-ghost">{ui.nav.call[lang]} {site.phoneDisplay}</a>
        </div>
      </PageHero>

      <section className="container-x grid gap-12 py-16 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <h2 className="h-display text-3xl">{ui.common.whatWeCarry[lang]}</h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {c.items.map((it) => (
              <li key={it.name.en} className="card p-5">
                <p className="flex items-start gap-2 font-semibold text-ink"><IconCheck className="mt-0.5 h-5 w-5 shrink-0 text-teal" /> {it.name[lang]}</p>
                <p className="mt-1.5 pl-7 text-[15px] text-ink-soft">{it.note[lang]}</p>
              </li>
            ))}
          </ul>
        </div>
        <aside className="space-y-5">
          <div className="rounded-[var(--radius-xl2)] bg-teal-deep p-7 text-white">
            <Icon className="h-9 w-9 text-white/80" />
            <h2 className="mt-4 font-display text-2xl">{ui.common.whoFor[lang]}</h2>
            <p className="mt-2 leading-relaxed text-white/80">{c.forWho[lang]}</p>
          </div>
          <div className="card p-7">
            <h2 className="font-display text-xl">{es ? "¿Le ayuda su seguro?" : "Will insurance help?"}</h2>
            <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">
              {es ? "Depende de su plan. Revisamos su cobertura y le damos también el precio con pago particular." : "It depends on your plan. We check your coverage and give you private-pay pricing too."}
            </p>
            <Link href={href(lang, "/insurance")} className="mt-4 inline-block font-semibold text-teal-deep hover:underline">{ui.home.ctaSecondary[lang]} →</Link>
          </div>
        </aside>
      </section>

      {c.faqs.length > 0 && (
        <section className="container-x pb-6">
          <h2 className="h-display mb-6 text-3xl">{ui.common.related[lang]}</h2>
          <FaqList items={c.faqs} lang={lang} />
        </section>
      )}

      <section id="request" className="scroll-mt-28 bg-sand/60">
        <div className="container-x grid gap-10 py-16 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <p className="eyebrow">{ui.nav.request[lang]}</p>
            <h2 className="h-display mt-3 text-3xl md:text-4xl">{es ? `Pida ${c.name.es.toLowerCase()}` : `Request ${c.name.en.toLowerCase()}`}</h2>
            <p className="mt-4 text-ink-soft">{es ? "Le respondemos normalmente el mismo día hábil." : "We usually reply the same business day."}</p>
          </div>
          <RequestForm lang={lang} initialType={formType} preselect={[c.slug]} />
        </div>
      </section>

      <section className="container-x py-16">
        <h2 className="h-display mb-8 text-3xl">{es ? "También le puede interesar" : "You may also need"}</h2>
        <div className="grid gap-5 md:grid-cols-3">{others.map((o) => <CategoryCard key={o.slug} c={o} lang={lang} />)}</div>
      </section>
      <CtaBand lang={lang} />
    </>
  );
}
