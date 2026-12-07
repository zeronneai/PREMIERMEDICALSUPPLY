import { PageHero } from "@/components/Blocks";
import { RequestForm } from "@/components/RequestForm";
import { IconClock, IconPhone, IconPin } from "@/components/Icons";
import { ui } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
import { site, type Lang } from "@/lib/site";

type P = { params: Promise<{ lang: Lang }> };

export async function generateMetadata({ params }: P) {
  const { lang } = await params;
  return pageMeta(
    lang,
    "/contact",
    lang === "es" ? "Contacto · 1545 Goodyear Dr, El Paso, TX" : "Contact Us · 1545 Goodyear Dr, El Paso, TX",
    lang === "es"
      ? "Llámenos al (915) 594-3333 o visítenos en 1545 Goodyear Dr, Ste D, El Paso, TX 79936. Atención en español e inglés."
      : "Call (915) 594-3333 or visit us at 1545 Goodyear Dr, Ste D, El Paso, TX 79936. Service in English and Spanish."
  );
}

export default async function Contact({ params }: P) {
  const { lang } = await params;
  const es = lang === "es";
  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(`${site.address.street}, ${site.address.city}, ${site.address.region} ${site.address.postalCode}`)}&z=15&output=embed`;
  return (
    <>
      <PageHero
        lang={lang}
        eyebrow={ui.nav.contact[lang]}
        title={es ? "Hablemos" : "Let's talk"}
        lead={es ? "Llame, escriba o envíe un mensaje. Respondemos en español o en inglés." : "Call, text or send a message. We answer in English or Spanish."}
        crumbs={[{ name: ui.nav.contact[lang], path: "/contact" }]}
      />
      <section className="container-x grid gap-10 py-14 lg:grid-cols-2">
        <div className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <a href={site.phoneHref} className="card flex gap-4 p-6 hover:border-teal/40">
              <IconPhone className="h-6 w-6 text-teal" />
              <div><p className="text-sm text-muted">{ui.common.phone[lang]}</p><p className="font-display text-xl">{site.phoneDisplay}</p></div>
            </a>
            <div className="card flex gap-4 p-6">
              <IconClock className="h-6 w-6 text-teal" />
              <div><p className="text-sm text-muted">{ui.common.hours[lang]}</p><p className="font-semibold">{site.hoursLabel[lang]}</p></div>
            </div>
          </div>
          <a href={site.mapsUrl} target="_blank" rel="noopener" className="card flex gap-4 p-6 hover:border-teal/40">
            <IconPin className="h-6 w-6 text-teal" />
            <div>
              <p className="text-sm text-muted">{ui.common.address[lang]}</p>
              <p className="font-semibold">{site.address.street}<br />{site.address.city}, {site.address.region} {site.address.postalCode}</p>
              <p className="mt-1 text-sm font-semibold text-teal-deep">{ui.common.directions[lang]} →</p>
            </div>
          </a>
          <iframe title="Map" src={mapSrc} loading="lazy" className="h-72 w-full rounded-[var(--radius-xl2)] border border-line" referrerPolicy="no-referrer-when-downgrade" />
        </div>
        <RequestForm lang={lang} initialType="contact" />
      </section>
    </>
  );
}
