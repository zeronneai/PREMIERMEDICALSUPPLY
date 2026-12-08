import Link from "next/link";
import { CtaBand, FaqList, PageHero } from "@/components/Blocks";
import { JsonLd } from "@/components/JsonLd";
import { faqs, ui } from "@/lib/content";
import { faqSchema, pageMeta } from "@/lib/seo";
import { href, type Lang } from "@/lib/site";

type P = { params: Promise<{ lang: Lang }> };

export async function generateMetadata({ params }: P) {
  const { lang } = await params;
  return pageMeta(lang, "/faq", lang === "es" ? "Preguntas frecuentes" : "FAQ for Surgeons, Hospitals & Buyers",
    lang === "es" ? "Disponibilidad, tamaños, pedidos, evaluaciones, in-services y cobertura de casos con Premier MedSource." : "Availability, sizes, ordering, evaluations, in-services and case coverage with Premier MedSource.");
}

export default async function Faq({ params }: P) {
  const { lang } = await params;
  const es = lang === "es";
  return (
    <>
      <JsonLd data={faqSchema(lang, faqs)} />
      <PageHero lang={lang} eyebrow={ui.nav.faq[lang]} title={es ? "Preguntas frecuentes" : "Questions buyers ask us"}
        lead={es ? "Lo que cirujanos, hospitales y compradores nos preguntan más seguido." : "What surgeons, facilities and buyers ask us most often."}
        crumbs={[{ name: ui.nav.faq[lang], path: "/faq" }]} />
      <section className="container-x max-w-4xl py-16">
        <FaqList items={faqs} lang={lang} idPrefix="faq" />
        <p className="mt-10 text-center text-ink-soft">
          {es ? "¿No encontró su respuesta?" : "Didn't find your answer?"}{" "}
          <Link href={href(lang, "/contact")} className="font-semibold text-teal-deep underline-offset-4 hover:underline">{ui.nav.contact[lang]}</Link>
        </p>
      </section>
      <CtaBand lang={lang} />
    </>
  );
}
