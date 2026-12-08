import { CtaBand, InquiryCta, PageHero } from "@/components/Blocks";
import { OpenInquiry } from "@/components/Triggers";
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
        <OpenInquiry preset={{ variant: "career" }} className="btn-primary !px-7 !py-4">{es ? "Enviar solicitud" : "Apply now"}</OpenInquiry>
      </PageHero>
      <section className="container-x py-20">
        <div className="grid gap-5 md:grid-cols-3">
          {careers.why.map((w) => (
            <div key={w.title.en} className="reveal glow-card rounded-[1.75rem] border border-line bg-surface p-8 transition duration-500 hover:-translate-y-1">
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
      <InquiryCta
        lang={lang}
        eyebrow={ui.nav.careers[lang]}
        title={es ? "Crezca con Premier." : "Grow with Premier."}
        body={es ? "Cuéntenos sobre su experiencia y las especialidades que conoce. Revisamos cada solicitud." : "Tell us about your experience and the specialties you know. We review every application."}
        actions={[{ label: es ? "Enviar solicitud" : "Apply now", preset: { variant: "career" } }]}
      />
      <CtaBand lang={lang} />
    </>
  );
}
