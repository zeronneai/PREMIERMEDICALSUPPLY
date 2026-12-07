import { PageHero } from "@/components/Blocks";
import { RequestForm } from "@/components/RequestForm";
import { IconCheck } from "@/components/Icons";
import { ui } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
import { site, type Lang } from "@/lib/site";

type P = { params: Promise<{ lang: Lang }> };

export async function generateMetadata({ params }: P) {
  const { lang } = await params;
  return pageMeta(
    lang,
    "/referrals",
    lang === "es" ? "Referencias para Médicos, Hospitales y Coordinadores de Casos" : "Referrals for Physicians, Hospitals & Case Managers",
    lang === "es"
      ? "Envíe referencias de equipo médico y productos para incontinencia a Premier Medical Supply en El Paso. Seguimiento y atención bilingüe al paciente."
      : "Send DME and incontinence supply referrals to Premier Medical Supply in El Paso. Status follow-up and bilingual patient support."
  );
}

export default async function Referrals({ params }: P) {
  const { lang } = await params;
  const es = lang === "es";
  return (
    <>
      <PageHero
        lang={lang}
        eyebrow={ui.nav.referrals[lang]}
        title={es ? "Un aliado confiable para sus pacientes" : "A dependable partner for your patients"}
        lead={es ? "Para consultorios, hospitales, salud en el hogar, hospicios y coordinadores de casos en El Paso y alrededores." : "For physician offices, hospitals, home health, hospice and case managers across El Paso and nearby communities."}
        crumbs={[{ name: ui.nav.referrals[lang], path: "/referrals" }]}
      />
      <section className="container-x grid gap-10 py-14 lg:grid-cols-[.8fr_1.2fr]">
        <div>
          <h2 className="h-display text-3xl">{es ? "Cómo trabajamos con usted" : "How we work with you"}</h2>
          <ul className="mt-6 space-y-4">
            {(es
              ? ["Le llamamos de inmediato para recibir los datos del paciente por un medio seguro.", "Verificamos cobertura y le avisamos qué documentación falta.", "Contactamos al paciente o a su familia en su idioma.", "Entregamos, instalamos y le confirmamos la entrega."]
              : ["We call you right away to receive patient details through a secure channel.", "We verify coverage and tell you exactly what documentation is missing.", "We contact the patient or family in their preferred language.", "We deliver, set up, and confirm delivery back to you."]
            ).map((x) => (
              <li key={x} className="flex gap-3 text-ink-soft"><IconCheck className="mt-0.5 h-5 w-5 shrink-0 text-teal" />{x}</li>
            ))}
          </ul>
          <div className="card mt-8 p-6">
            <p className="text-sm text-muted">{es ? "Línea directa" : "Direct line"}</p>
            <a href={site.phoneHref} className="font-display text-2xl text-teal-deep">{site.phoneDisplay}</a>
            <p className="mt-2 text-sm text-muted">NPI {site.npi}</p>
          </div>
        </div>
        <RequestForm lang={lang} initialType="referral" lockType />
      </section>
    </>
  );
}
