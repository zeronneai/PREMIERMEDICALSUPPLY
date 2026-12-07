import { PageHero } from "@/components/Blocks";
import { RequestForm, type RequestType } from "@/components/RequestForm";
import { IconClock, IconPhone, IconShield } from "@/components/Icons";
import { ui } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
import { site, type Lang } from "@/lib/site";

type P = { params: Promise<{ lang: Lang }> };

export async function generateMetadata({ params }: P) {
  const { lang } = await params;
  return pageMeta(
    lang,
    "/request",
    lang === "es" ? "Solicitar Productos o Equipo Médico" : "Request Supplies or Medical Equipment",
    lang === "es"
      ? "Envíe su pedido de productos para incontinencia o equipo médico en dos minutos. Le contactamos el mismo día hábil."
      : "Request incontinence supplies or medical equipment in two minutes. We'll contact you the same business day."
  );
}

export default async function Request({ params }: P) {
  const { lang } = await params;
  const es = lang === "es";
  return (
    <>
      <PageHero
        lang={lang}
        eyebrow={ui.nav.request[lang]}
        title={es ? "Cuéntenos qué necesita" : "Tell us what you need"}
        lead={es ? "Toma dos minutos. Una persona de nuestro equipo en El Paso le contactará para confirmar todo." : "It takes two minutes. A real person on our El Paso team will contact you to confirm everything."}
        crumbs={[{ name: ui.nav.request[lang], path: "/request" }]}
      />
      <section className="container-x grid gap-10 py-14 lg:grid-cols-[1.4fr_.6fr]">
        <RequestForm lang={lang} initialType={"supplies" as RequestType} />
        <aside className="space-y-4">
          {[
            { I: IconPhone, h: es ? "¿Prefiere llamar?" : "Rather call?", p: <a href={site.phoneHref} className="font-semibold text-teal-deep">{site.phoneDisplay}</a> },
            { I: IconClock, h: ui.common.hours[lang], p: site.hoursLabel[lang] },
            { I: IconShield, h: es ? "Su privacidad" : "Your privacy", p: es ? "Solo pedimos lo necesario para contactarle." : "We only ask for what we need to reach you." },
          ].map(({ I, h, p }) => (
            <div key={h} className="card flex gap-4 p-5">
              <I className="h-6 w-6 shrink-0 text-teal" />
              <div><p className="font-semibold">{h}</p><div className="text-[15px] text-ink-soft">{p}</div></div>
            </div>
          ))}
        </aside>
      </section>
    </>
  );
}
