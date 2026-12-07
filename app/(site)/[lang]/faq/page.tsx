import { CtaBand, FaqList, PageHero } from "@/components/Blocks";
import { JsonLd } from "@/components/JsonLd";
import { categories, faqGroups, faqs, ui } from "@/lib/content";
import { faqSchema, pageMeta } from "@/lib/seo";
import type { Lang } from "@/lib/site";

type P = { params: Promise<{ lang: Lang }> };

export async function generateMetadata({ params }: P) {
  const { lang } = await params;
  return pageMeta(
    lang,
    "/faq",
    lang === "es" ? "Preguntas Frecuentes sobre Equipo Médico e Incontinencia" : "FAQ: Home Medical Equipment & Incontinence Supplies",
    lang === "es"
      ? "Respuestas sobre pedidos, seguro, recetas, entregas a domicilio y productos para incontinencia en El Paso."
      : "Answers about ordering, insurance, prescriptions, home delivery and incontinence products in El Paso."
  );
}

export default async function Faq({ params }: P) {
  const { lang } = await params;
  const all = [...faqs, ...categories.flatMap((c) => c.faqs)];
  const groups = Object.keys(faqGroups) as (keyof typeof faqGroups)[];
  return (
    <>
      <JsonLd data={faqSchema(lang, all)} />
      <PageHero
        lang={lang}
        eyebrow={ui.nav.faq[lang]}
        title={lang === "es" ? "Preguntas frecuentes" : "Frequently asked questions"}
        lead={lang === "es" ? "Lo que las familias nos preguntan más seguido. ¿No encuentra su respuesta? Llámenos." : "What families ask us most. Can't find your answer? Give us a call."}
        crumbs={[{ name: ui.nav.faq[lang], path: "/faq" }]}
      />
      <div className="container-x grid gap-12 py-16 lg:grid-cols-[220px_1fr]">
        <nav className="hidden lg:block" aria-label="FAQ sections">
          <ul className="sticky top-32 space-y-2 text-[15px]">
            {groups.map((g) => (
              <li key={g}><a href={`#${g}`} className="text-ink-soft hover:text-teal-deep">{faqGroups[g][lang]}</a></li>
            ))}
            <li><a href="#products-detail" className="text-ink-soft hover:text-teal-deep">{ui.nav.products[lang]} +</a></li>
          </ul>
        </nav>
        <div className="space-y-14">
          {groups.map((g) => (
            <section key={g} id={g} className="scroll-mt-32">
              <h2 className="h-display mb-5 text-2xl md:text-3xl">{faqGroups[g][lang]}</h2>
              <FaqList lang={lang} items={faqs.filter((f) => f.group === g)} />
            </section>
          ))}
          <section id="products-detail" className="scroll-mt-32">
            <h2 className="h-display mb-5 text-2xl md:text-3xl">{lang === "es" ? "Sobre productos específicos" : "About specific products"}</h2>
            <FaqList lang={lang} items={categories.flatMap((c) => c.faqs)} />
          </section>
        </div>
      </div>
      <CtaBand lang={lang} />
    </>
  );
}
