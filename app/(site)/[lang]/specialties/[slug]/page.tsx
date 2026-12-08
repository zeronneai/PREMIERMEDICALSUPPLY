import { notFound } from "next/navigation";
import { CtaBand, FaqList, InquiryCta, PageHero, SectionTitle, SpecialtyGrid } from "@/components/Blocks";
import { OpenInquiry } from "@/components/Triggers";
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
        <OpenInquiry preset={{ specialty: s.slug, need: "product_inquiry" }} className="btn-primary !px-7 !py-4">{es ? "Preguntar por un producto" : "Ask about a product"}</OpenInquiry>
        <OpenInquiry preset={{ specialty: s.slug, need: "case_support" }} className="btn-ghost !px-7 !py-4">{es ? "Apoyo para un caso" : "Support for a case"}</OpenInquiry>
      </PageHero>

      <section className="container-x py-20">
        <SectionTitle eyebrow={es ? "Categorías de producto" : "Product categories"} title={es ? "Lo que ofrecemos en esta especialidad" : "What we bring to this specialty"} lead={es ? "Pregunte por tamaños, configuraciones, literatura o si ya está aprobado en su hospital." : "Ask about sizes, configurations, literature, or whether it's already approved at your facility."} />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {s.categories.map((c, i) => (
            <div key={c} className="reveal glow-card rounded-[1.75rem] border border-line bg-surface p-8 transition duration-500 hover:-translate-y-1">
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

      <InquiryCta
        lang={lang}
        eyebrow={s.name[lang]}
        title={es ? "Pregunte por un producto, disponibilidad o un caso." : "Ask about a product, availability or an upcoming case."}
        body={es ? "Su consulta llega directamente al equipo de Premier con la especialidad ya marcada." : "Your inquiry goes straight to the Premier team with the specialty already noted."}
        actions={[
          { label: es ? "Preguntar por un producto" : "Ask about a product", preset: { specialty: s.slug, need: "product_inquiry" } },
          { label: es ? "Apoyo para un caso próximo" : "Support for an upcoming case", preset: { specialty: s.slug, need: "case_support" }, ghost: true },
        ]}
      />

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
