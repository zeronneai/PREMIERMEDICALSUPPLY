import { PageHero } from "@/components/Blocks";
import { ui } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
import { site, type Lang } from "@/lib/site";

type P = { params: Promise<{ lang: Lang }> };

export async function generateMetadata({ params }: P) {
  const { lang } = await params;
  return pageMeta(lang, "/privacy", lang === "es" ? "Aviso de privacidad" : "Privacy Policy", lang === "es" ? "Cómo usamos la información que nos envía." : "How we use the information you send us.");
}

export default async function Privacy({ params }: P) {
  const { lang } = await params;
  const es = lang === "es";
  // PLACEHOLDER — have counsel review. Covered entities also need a HIPAA Notice of Privacy Practices.
  const body = es
    ? [
        ["Qué información recopilamos", "Cuando envía un formulario recopilamos su nombre, teléfono, correo (opcional), código postal, idioma y los productos que le interesan, además de lo que usted escriba. No pida ni envíe diagnósticos, expedientes médicos ni números de seguro por el sitio."],
        ["Para qué la usamos", "Solo para responder su solicitud, darle seguimiento y coordinar su pedido. No vendemos ni rentamos su información."],
        ["Estadísticas del sitio", "Medimos visitas de forma anónima (página vista, fuente de la visita, tipo de dispositivo y ciudad aproximada) sin cookies de publicidad y sin guardar su dirección IP. Respetamos la señal “Do Not Track” / Global Privacy Control."],
        ["Mensajes y llamadas", "Al enviar un formulario acepta que le contactemos sobre su solicitud por teléfono, mensaje de texto o correo. Puede pedirnos que dejemos de contactarle en cualquier momento."],
        ["Su información de salud", "La información de salud protegida que nos comparta como cliente se maneja conforme a la ley HIPAA y a nuestro Aviso de Prácticas de Privacidad, disponible a solicitud."],
        ["Contacto", `Para preguntas sobre privacidad llame al ${site.phoneDisplay}.`],
      ]
    : [
        ["What we collect", "When you submit a form we collect your name, phone, email (optional), ZIP code, language and the products you're interested in, plus anything you type. Please don't send diagnoses, medical records or insurance ID numbers through the website."],
        ["How we use it", "Only to answer your request, follow up and coordinate your order. We never sell or rent your information."],
        ["Website statistics", "We measure visits anonymously (page viewed, traffic source, device type and approximate city) without advertising cookies and without storing your IP address. We honor Do Not Track / Global Privacy Control signals."],
        ["Calls & texts", "By submitting a form you agree that we may contact you about your request by phone, text message or email. You can ask us to stop at any time."],
        ["Your health information", "Protected health information you share with us as a customer is handled under HIPAA and our Notice of Privacy Practices, available on request."],
        ["Contact", `For privacy questions call ${site.phoneDisplay}.`],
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
