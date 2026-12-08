import { CtaBand, PageHero, SectionTitle, SpecialtyGrid } from "@/components/Blocks";
import { portfolio, ui } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
import type { Lang } from "@/lib/site";

type P = { params: Promise<{ lang: Lang }> };

export async function generateMetadata({ params }: P) {
  const { lang } = await params;
  return pageMeta(lang, "/specialties", lang === "es" ? "Especialidades quirúrgicas" : "Surgical Specialties",
    lang === "es" ? "Portafolio quirúrgico por especialidad: ginecología, urología, colorrectal y bariátrica, mano, pie, columna y plástica." : "Surgical portfolio by specialty: OB/GYN, urology, colorectal and bariatric, hand, foot, spine and plastic surgery.");
}

export default async function Specialties({ params }: P) {
  const { lang } = await params;
  const es = lang === "es";
  return (
    <>
      <PageHero lang={lang} eyebrow={ui.nav.specialties[lang]} title={es ? "Explore el portafolio por especialidad." : "Explore the portfolio by specialty."}
        lead={es ? "Una vitrina selecta, no un catálogo completo. Cada especialidad presenta sus categorías y una forma directa de preguntar por un producto, disponibilidad o apoyo para un caso." : "A selective showcase, not a full catalog. Each specialty introduces its product categories and a direct way to ask about a product, facility availability or support for a case."}
        crumbs={[{ name: ui.nav.specialties[lang], path: "/specialties" }]} />
      <section className="container-x py-20"><SpecialtyGrid lang={lang} /></section>
      <section className="border-t border-line bg-surface py-20">
        <div className="container-x">
          <SectionTitle eyebrow={es ? "Portafolio" : "Portfolio"} title={es ? "Categorías en todas nuestras especialidades" : "Categories across our specialties"} />
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-5">
            {Object.values(portfolio).map((c) => (
              <div key={c.name.en} className="reveal rounded-2xl border border-line bg-cream p-6">
                <h3 className="h-display text-2xl leading-tight">{c.name[lang]}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{c.desc[lang]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CtaBand lang={lang} />
    </>
  );
}
