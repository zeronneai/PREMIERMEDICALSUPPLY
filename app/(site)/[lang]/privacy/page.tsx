import { PageHero } from "@/components/Blocks";
import { ui } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
import type { Lang } from "@/lib/site";

type P = { params: Promise<{ lang: Lang }> };

export async function generateMetadata({ params }: P) {
  const { lang } = await params;
  return pageMeta(lang, "/privacy", lang === "es" ? "Aviso de privacidad" : "Privacy Policy", lang === "es" ? "Cómo usamos la información que nos envía." : "How we use the information you send us.");
}

export default async function Privacy({ params }: P) {
  const { lang } = await params;
  const es = lang === "es";
  // PLACEHOLDER — have counsel review. Covered entities also need a HIPAA Notice of Privacy Practices.
  // PLACEHOLDER: have counsel review before launch.
  const body = es
    ? [
        ["Qué información recopilamos", "Cuando envía un formulario recopilamos su nombre, correo, teléfono (opcional), organización, puesto, especialidad y lo que usted escriba. Este sitio no está diseñado para recibir información de pacientes: por favor no la envíe."],
        ["Para qué la usamos", "Solo para responder su consulta, darle seguimiento o evaluar su solicitud de empleo o alianza. No vendemos ni rentamos su información."],
        ["Estadísticas del sitio", "Medimos visitas de forma anónima (página vista, fuente de la visita, tipo de dispositivo y ciudad aproximada) sin cookies de publicidad y sin guardar su dirección IP. Respetamos Do Not Track / Global Privacy Control."],
        ["Comunicación", "Al enviar un formulario acepta que Premier MedSource le contacte sobre su solicitud. Puede pedirnos que dejemos de contactarle en cualquier momento."],
        ["Contacto", "Para preguntas sobre privacidad use el formulario de contacto."],
      ]
    : [
        ["What we collect", "When you submit a form we collect your name, e-mail, phone (optional), organization, title, specialty and anything you type. This website is not designed to receive patient information: please don't send it."],
        ["How we use it", "Only to answer your inquiry, follow up, or review your job or partnership application. We never sell or rent your information."],
        ["Website statistics", "We measure visits anonymously (page viewed, traffic source, device type and approximate city) without advertising cookies and without storing your IP address. We honor Do Not Track / Global Privacy Control signals."],
        ["Communication", "By submitting a form you agree that Premier MedSource may contact you about your request. You can ask us to stop at any time."],
        ["Contact", "For privacy questions, use the contact form."],
      ];
  return (
    <>
      <PageHero lang={lang} title={ui.footer.privacy[lang]} crumbs={[{ name: ui.footer.privacy[lang], path: "/privacy" }]} />
      <article className="container-x prose-pms max-w-3xl py-14">
        {body.map(([h, p]) => (
          <section key={h}><h2>{h}</h2><p>{p}</p></section>
        ))}
      </article>
    </>
  );
}
