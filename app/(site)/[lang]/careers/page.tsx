import { CtaBand, Eyebrow, PageHero } from "@/components/Blocks";
import { InquiryForm } from "@/components/InquiryForm";
import { careers, ui } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
import type { Lang } from "@/lib/site";

type P = { params: Promise<{ lang: Lang }> };

export async function generateMetadata({ params }: P) {
  const { lang } = await params;
  return pageMeta(lang, "/careers", lang === "es" ? "Únase a nuestro equipo · Representantes quirúrgicos" : "Join Our Team · Surgical Sales Reps",
    lang === "es" ? "Premier MedSource busca representantes de ventas quirúrgicas en El Paso y San Antonio." : "Premier MedSource is hiring surgical sales representatives in El Paso and San Antonio.");
}

export default async function Careers({ params }: P) {
  const { lang } = await params;
  const es = lang === "es";
  return (
    <>
      <PageHero lang={lang} eyebrow={ui.nav.careers[lang]} title={careers.title[lang]} lead={careers.lead[lang]} crumbs={[{ name: ui.nav.careers[lang], path: "/careers" }]}>
        <a href="#apply" className="btn-primary">{es ? "Enviar solicitud" : "Apply now"}</a>
      </PageHero>
      <section className="container-x py-20">
        <div className="grid gap-5 md:grid-cols-3">
          {careers.why.map((w) => (
            <div key={w.title.en} className="reveal rounded-[1.5rem] border border-line bg-surface p-8">
              <h3 className="h-display text-3xl leading-tight">{w.title[lang]}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">{w.body[lang]}</p>
            </div>
          ))}
        </div>
        <div className="mt-12 rounded-[1.5rem] border border-gold/30 bg-[#f6eddf] p-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-teal-deep">{es ? "Puestos" : "Roles"}</p>
          <ul className="mt-4 grid gap-3 md:grid-cols-3">{careers.roles.map((r) => <li key={r.en} className="font-display text-2xl">{r[lang]}</li>)}</ul>
        </div>
      </section>
      <section id="apply" className="scroll-mt-24 border-y border-line bg-surface py-20">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.5fr]">
          <div>
            <Eyebrow>{ui.nav.careers[lang]}</Eyebrow>
            <h2 className="h-display mt-4 text-4xl leading-tight md:text-5xl">{es ? "Crezca con Premier." : "Grow with Premier."}</h2>
            <p className="mt-4 text-ink-soft">{es ? "Cuéntenos sobre su experiencia y las especialidades que conoce. Revisamos cada solicitud." : "Tell us about your experience and the specialties you know. We review every application."}</p>
          </div>
          <InquiryForm lang={lang} variant="career" roles={careers.roles.map((r) => r[lang])} />
        </div>
      </section>
      <CtaBand lang={lang} />
    </>
  );
}
