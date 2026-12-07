import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand, PageHero } from "@/components/Blocks";
import { JsonLd } from "@/components/JsonLd";
import { guides, ui } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
import { absolute, href, langs, site, type Lang } from "@/lib/site";

type P = { params: Promise<{ lang: Lang; slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return langs.flatMap((lang) => guides.map((g) => ({ lang, slug: g.slug })));
}

export async function generateMetadata({ params }: P) {
  const { lang, slug } = await params;
  const g = guides.find((x) => x.slug === slug);
  if (!g) return {};
  return pageMeta(lang, `/guides/${slug}`, g.title[lang], g.description[lang]);
}

export default async function GuidePage({ params }: P) {
  const { lang, slug } = await params;
  const g = guides.find((x) => x.slug === slug);
  if (!g) notFound();
  const others = guides.filter((x) => x.slug !== slug);
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: g.title[lang],
          description: g.description[lang],
          inLanguage: lang === "es" ? "es-US" : "en-US",
          mainEntityOfPage: absolute(href(lang, `/guides/${slug}`)),
          author: { "@type": "Organization", name: site.name },
          publisher: { "@id": `${site.url}/#business` },
          datePublished: "2026-12-07",
        }}
      />
      <PageHero
        lang={lang}
        eyebrow={`${ui.nav.guides[lang]} · ${g.minutes} ${ui.common.minRead[lang]}`}
        title={g.title[lang]}
        lead={g.description[lang]}
        crumbs={[
          { name: ui.nav.guides[lang], path: "/guides" },
          { name: g.title[lang], path: `/guides/${slug}` },
        ]}
      />
      <div className="container-x grid gap-12 py-14 lg:grid-cols-[1fr_300px]">
        <article className="prose-pms max-w-2xl">
          {g.sections.map((s) => (
            <section key={s.h.en}>
              <h2>{s.h[lang]}</h2>
              {s.p.map((p) => <p key={p.en}>{p[lang]}</p>)}
            </section>
          ))}
          <p className="mt-10 rounded-xl bg-sand px-5 py-4 text-sm! text-muted!">{ui.common.notAdvice[lang]}</p>
        </article>
        <aside className="space-y-4">
          <div className="sticky top-32 space-y-4">
            <div className="rounded-[var(--radius-xl2)] bg-teal-deep p-6 text-white">
              <p className="font-display text-xl">{lang === "es" ? "¿Tiene preguntas?" : "Have questions?"}</p>
              <p className="mt-2 text-sm text-white/75">{lang === "es" ? "Hable con nuestro equipo en español o inglés." : "Talk with our team in English or Spanish."}</p>
              <a href={site.phoneHref} className="btn mt-4 w-full bg-white text-[#073f42]">{site.phoneDisplay}</a>
            </div>
            {others.map((o) => (
              <Link key={o.slug} href={href(lang, `/guides/${o.slug}`)} className="card block p-5 hover:border-teal/40">
                <p className="text-xs font-bold uppercase tracking-wider text-muted">{ui.common.readGuide[lang]}</p>
                <p className="mt-1 font-semibold leading-snug">{o.title[lang]}</p>
              </Link>
            ))}
          </div>
        </aside>
      </div>
      <CtaBand lang={lang} />
    </>
  );
}
