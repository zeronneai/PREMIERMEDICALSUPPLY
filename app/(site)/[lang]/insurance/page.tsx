import Link from "next/link";
import { FaqList, PageHero } from "@/components/Blocks";
import { RequestForm } from "@/components/RequestForm";
import { IconCheck } from "@/components/Icons";
import { faqs, ui } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
import { href, type Lang } from "@/lib/site";

type P = { params: Promise<{ lang: Lang }> };

export async function generateMetadata({ params }: P) {
  const { lang } = await params;
  return pageMeta(
    lang,
    "/insurance",
    lang === "es" ? "Seguro Médico y Pago para Equipo Médico en El Paso" : "Insurance & Payment for Medical Supplies in El Paso",
    lang === "es"
      ? "Revisamos si su plan cubre productos para incontinencia o equipo médico y le damos opciones de pago particular. Solicite una revisión gratuita."
      : "We check whether your plan covers incontinence supplies or medical equipment and give you private-pay options. Request a free coverage check."
  );
}

export default async function Insurance({ params }: P) {
  const { lang } = await params;
  const es = lang === "es";
  const steps = es
    ? [
        ["Envíe su plan", "Nombre del seguro y lo que necesita. Sin números de miembro por el sitio."],
        ["Revisamos la cobertura", "Confirmamos qué se puede cubrir y qué documentos se requieren."],
        ["Coordinamos con su médico", "Pedimos la receta y notas necesarias al consultorio."],
        ["Le damos opciones claras", "Cobertura del seguro y precio de pago particular, antes de pedir."],
      ]
    : [
        ["Send us your plan", "Your plan name and what you need. No member IDs through the website."],
        ["We check coverage", "We confirm what may be covered and which documents are required."],
        ["We coordinate with your doctor", "We request the order and notes from the doctor's office."],
        ["You get clear options", "Insurance coverage and private-pay pricing, before anything is ordered."],
      ];
  return (
    <>
      <PageHero
        lang={lang}
        eyebrow={ui.nav.insurance[lang]}
        title={es ? "Revisamos su cobertura por usted" : "We'll check your coverage for you"}
        lead={es ? "Las reglas de cada seguro son distintas. Díganos qué plan tiene y qué necesita, y le explicamos sus opciones sin compromiso." : "Every plan has its own rules. Tell us which plan you have and what you need, and we'll explain your options — no obligation."}
        crumbs={[{ name: ui.nav.insurance[lang], path: "/insurance" }]}
      />
      <section className="container-x py-16">
        <ol className="grid gap-5 md:grid-cols-4">
          {steps.map(([h, p], i) => (
            <li key={h} className="card p-6">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-teal text-sm font-bold text-white">{i + 1}</span>
              <h2 className="mt-4 font-display text-xl">{h}</h2>
              <p className="mt-2 text-[15px] text-ink-soft">{p}</p>
            </li>
          ))}
        </ol>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="rounded-[var(--radius-xl2)] bg-teal-wash p-7">
            <h2 className="font-display text-2xl text-teal-ink">{es ? "Planes que puede mencionar" : "Plans you can ask about"}</h2>
            <ul className="mt-4 space-y-2 text-ink-soft">
              {(es
                ? ["Medicare y Medicare Advantage", "Texas Medicaid y planes STAR / STAR+PLUS", "Seguros privados y de empleador", "VA y otros programas"]
                : ["Medicare & Medicare Advantage", "Texas Medicaid & STAR / STAR+PLUS plans", "Private & employer insurance", "VA and other programs"]
              ).map((x) => <li key={x} className="flex gap-2"><IconCheck className="h-5 w-5 shrink-0 text-teal" />{x}</li>)}
            </ul>
            <p className="mt-4 text-xs text-teal-ink/70">{es ? "Mencionar un plan no garantiza cobertura; confirmamos cada caso." : "Listing a plan here doesn't guarantee coverage; we confirm each case."}</p>
          </div>
          <div className="rounded-[var(--radius-xl2)] bg-heart-wash p-7">
            <h2 className="font-display text-2xl text-heart-deep">{es ? "¿Prefiere pago particular?" : "Prefer private pay?"}</h2>
            <p className="mt-3 text-ink-soft">{es ? "Todos nuestros productos están disponibles sin seguro. Es la opción más rápida: sin receta para la mayoría de los artículos y entrega en días." : "All of our products are available without insurance. It's the fastest route: no prescription for most items and delivery within days."}</p>
            <Link href={href(lang, "/request")} className="btn-primary mt-6">{es ? "Pedir cotización" : "Get a quote"}</Link>
          </div>
        </div>
      </section>
      <section id="check" className="bg-sand/60">
        <div className="container-x grid gap-10 py-16 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <h2 className="h-display text-3xl md:text-4xl">{ui.home.ctaSecondary[lang]}</h2>
            <p className="mt-4 text-ink-soft">{es ? "Le contactamos con lo que encontremos. No envíe expedientes médicos por este formulario." : "We'll get back to you with what we find. Please don't send medical records through this form."}</p>
            <Link href={href(lang, "/guides/insurance-and-home-medical-equipment")} className="mt-6 inline-block font-semibold text-teal-deep hover:underline">{es ? "Leer: cómo funciona el seguro →" : "Read: how insurance works →"}</Link>
          </div>
          <RequestForm lang={lang} initialType="coverage" lockType />
        </div>
      </section>
      <section className="container-x py-16">
        <h2 className="h-display mb-6 text-3xl">{ui.common.related[lang]}</h2>
        <FaqList lang={lang} items={faqs.filter((f) => f.group === "insurance")} />
      </section>
    </>
  );
}
