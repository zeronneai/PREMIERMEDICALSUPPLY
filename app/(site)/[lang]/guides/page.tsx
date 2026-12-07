import Link from "next/link";
import { CtaBand, PageHero } from "@/components/Blocks";
import { IconArrow } from "@/components/Icons";
import { guides, ui } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
import { href, type Lang } from "@/lib/site";

type P = { params: Promise<{ lang: Lang }> };

export async function generateMetadata({ params }: P) {
  const { lang } = await params;
  return pageMeta(
    lang,
    "/guides",
    lang === "es" ? "Guías para Cuidadores: Incontinencia, Seguridad en Casa y Seguro" : "Caregiver Guides: Incontinence, Home Safety & Insurance",
    lang === "es" ? "Guías prácticas para familias y cuidadores en El Paso." : "Practical guides for families and caregivers in El Paso."
  );
}

export default async function Guides({ params }: P) {
  const { lang } = await params;
  return (
    <>
      <PageHero
        lang={lang}
        eyebrow={ui.nav.guides[lang]}
        title={lang === "es" ? "Guías para cuidar en casa" : "Guides for caring at home"}
        lead={lang === "es" ? "Información clara y práctica para familias y cuidadores." : "Clear, practical information for families and caregivers."}
        crumbs={[{ name: ui.nav.guides[lang], path: "/guides" }]}
      />
      <section className="container-x grid gap-6 py-16 md:grid-cols-3">
        {guides.map((g) => (
          <Link key={g.slug} href={href(lang, `/guides/${g.slug}`)} className="card group flex flex-col p-7 transition hover:-translate-y-1 hover:border-teal/40">
            <p className="text-xs font-bold uppercase tracking-wider text-muted">{g.minutes} {ui.common.minRead[lang]}</p>
            <h2 className="mt-3 flex-1 font-display text-2xl leading-snug">{g.title[lang]}</h2>
            <p className="mt-3 text-[15px] text-ink-soft">{g.description[lang]}</p>
            <span className="mt-6 inline-flex items-center gap-1.5 font-semibold text-teal-deep">{ui.common.readGuide[lang]} <IconArrow className="h-4 w-4 transition group-hover:translate-x-1" /></span>
          </Link>
        ))}
      </section>
      <CtaBand lang={lang} />
    </>
  );
}
