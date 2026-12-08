import { notFound } from "next/navigation";
import { CtaBand, Eyebrow, FaqList, PageHero, SectionTitle, SpecialtyGrid } from "@/components/Blocks";
import { InquiryForm } from "@/components/InquiryForm";
import { faqs, portfolio, specialties, specialtyBySlug, ui } from "@/lib/content";
import { faqSchema, pageMeta } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { langs, type Lang } from "@/lib/site";

type P = { params: Promise<{ lang: Lang; slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return langs.flatMap((lang) => specialties.map((s) => ({ lang, slug: s.slug })));
}

export async function generateMetadata({ params }: P) {
  const { lang, slug } = await params;
  const s = specialtyBySlug(slug);
  if (!s) return {};
  return pageMeta(lang, `/specialties/${s.slug}`, s.name[lang], `${s.intro[lang]}`.slice(0, 155));
}

export default async function SpecialtyPage({ params }: P) {
  const { lang, slug } = await params;
  const s = specialtyBySlug(slug);
  if (!s) notFound();
  const es = lang === "es";
  const qs = faqs.slice(0, 5);
  return (
    <>
      <JsonLd data={faqSchema(lang, qs)} />
      <PageHero lang={lang} eyebrow={ui.nav.specialties[lang]} title={s.name[lang]} lead={s.intro[lang]}
        crumbs={[{ name: ui.nav.specialties[lang], path: "/specialties" }, { name: s.name[lang], path: `/specialties/${s.slug}` }]}>
        <a href="#inquiry" className="btn-primary">{es ? "Preguntar por un producto" : "Ask about a product"}</a>
        <a href="#inquiry-case" className="btn-ghost">{es ? "Apoyo para un caso" : "Support for a case"}</a>
      </PageHero>

      <section className="container-x py-20">
        <SectionTitle eyebrow={es ? "Categorías de producto" : "Product categories"} title={es ? "Lo que ofrecemos en esta especialidad" : "What we bring to this specialty"} lead={es ? "Pregunte por tamaños, configuraciones, literatura o si ya está aprobado en su hospital." : "Ask about sizes, configurations, literature, or whether it's already approved at your facility."} />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {s.categories.map((c, i) => (
            <div key={c} className="reveal rounded-[1.5rem] border border-line bg-surface p-8">
              <span className="font-display text-sm italic text-gold">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="h-display mt-2 text-[28px] leading-tight">{portfolio[c].name[lang]}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">{portfolio[c].desc[lang]}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 rounded-[1.5rem] border border-gold/30 bg-[#f6eddf] p-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-teal-deep">{es ? "Áreas de enfoque" : "Focus areas"}</p>
          <ul className="mt-4 grid gap-3 md:grid-cols-3">
            {s.focus.map((f) => <li key={f.en} className="font-display text-xl text-ink">{f[lang]}</li>)}
          </ul>
        </div>
      </section>

      <section id="inquiry" className="relative scroll-mt-24 border-y border-line bg-surface py-20">
        <span id="inquiry-case" className="absolute top-0 scroll-mt-24" aria-hidden />
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.5fr]">
          <div>
            <Eyebrow>{s.name[lang]}</Eyebrow>
            <h2 className="h-display mt-4 text-4xl leading-tight md:text-5xl">{es ? "Pregunte por un producto, disponibilidad o un caso." : "Ask about a product, availability or an upcoming case."}</h2>
            <p className="mt-4 text-ink-soft">{es ? "Su consulta llega directamente al equipo de Premier con la especialidad ya marcada." : "Your inquiry goes straight to the Premier team with the specialty already noted."}</p>
          </div>
          <InquiryForm lang={lang} specialty={s.slug} />
        </div>
      </section>

      <section className="container-x py-20">
        <SectionTitle eyebrow={ui.nav.faq[lang]} title={es ? "Lo que nos preguntan" : "What buyers ask us"} />
        <div className="mt-10"><FaqList items={qs} lang={lang} /></div>
      </section>

      <section className="border-t border-line bg-surface py-20">
        <div className="container-x">
          <SectionTitle eyebrow={es ? "Más especialidades" : "More specialties"} title={es ? "Explore otras especialidades" : "Explore other specialties"} />
          <div className="mt-10"><SpecialtyGrid lang={lang} exclude={s.slug} /></div>
        </div>
      </section>
      <CtaBand lang={lang} />
    </>
  );
}
