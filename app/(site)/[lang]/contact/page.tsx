import { AudienceDoors, LinkedInButton, PageHero } from "@/components/Blocks";
import { InquiryFlow } from "@/components/InquiryFlow";
import { IconMail, IconPhone, IconPin } from "@/components/Icons";
import { ui } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
import { phoneHref, site, type Lang } from "@/lib/site";

type P = { params: Promise<{ lang: Lang }> };

export async function generateMetadata({ params }: P) {
  const { lang } = await params;
  return pageMeta(lang, "/contact", lang === "es" ? "Contáctenos" : "Connect With Us",
    lang === "es" ? "Contacte a Premier MedSource: consultas de producto, disponibilidad, apoyo para casos y alianzas. El Paso y San Antonio, TX." : "Reach Premier MedSource: product inquiries, availability, case support and partnerships. El Paso and San Antonio, TX.");
}

export default async function Contact({ params }: P) {
  const { lang } = await params;
  const es = lang === "es";
  return (
    <>
      <PageHero lang={lang} eyebrow={ui.nav.contact[lang]} title={es ? "Hablemos." : "Let's connect."}
        lead={es ? "Díganos quién es y qué necesita. Su mensaje llega a la persona indicada del equipo de Premier." : "Tell us who you are and what you need. Your message reaches the right person on the Premier team."}
        crumbs={[{ name: ui.nav.contact[lang], path: "/contact" }]} />
      <section className="container-x grid gap-12 py-16 lg:grid-cols-[1fr_1.6fr]">
        <aside className="space-y-6">
          <div className="card p-7">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-teal-deep">Premier MedSource</p>
            <ul className="mt-4 space-y-3 text-[15px] text-ink-soft">
              <li className="flex items-center gap-3"><IconPin className="h-5 w-5 text-gold" /> {site.locations.join(" · ")}</li>
              {site.phone && site.phoneDisplay && <li><a className="flex items-center gap-3 hover:text-ink" href={phoneHref(site.phone)}><IconPhone className="h-5 w-5 text-gold" /> {site.phoneDisplay}</a></li>}
              {site.email && <li><a className="flex items-center gap-3 hover:text-ink" href={`mailto:${site.email}`}><IconMail className="h-5 w-5 text-gold" /> {site.email}</a></li>}
            </ul>
            {!site.phone && !site.email && <p className="mt-4 text-sm italic text-muted">{ui.footer.pending[lang]}</p>}
            <p className="mt-5 text-sm text-ink-soft">{es ? "¿Ya es cliente? Contacte directamente a su representante de Premier para pedidos y cobertura de casos." : "Already a customer? Contact your Premier rep directly for orders and case support."}</p>
          </div>
          {site.owner.linkedin && (
            <div className="card p-7">
              <p className="font-display text-2xl">{es ? "Siga el trabajo de Savanna" : "Follow Savanna's work"}</p>
              <p className="mt-2 text-sm text-ink-soft">{es ? "Novedades, productos y lo que viene para Premier." : "News, products and what's next for Premier."}</p>
              <div className="mt-4"><LinkedInButton lang={lang} /></div>
            </div>
          )}
        </aside>
        <InquiryFlow lang={lang} inline preset={{ need: "contact" }} />
      </section>
      <section className="container-x pb-20">
        <p className="mb-8 text-center font-display text-3xl">{es ? "¿Prefiere empezar por su perfil?" : "Prefer to start with your profile?"}</p>
        <AudienceDoors lang={lang} />
      </section>
    </>
  );
}
