import { AudienceDoors, CtaBand, Eyebrow, InquiryCta, PageHero, SectionTitle, SpecialtyGrid } from "./Blocks";
import { OpenDiscover, OpenInquiry } from "./Triggers";
import { IconCheck } from "./Icons";
import { audienceByKey, type AudienceKey } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
import type { Lang } from "@/lib/site";

export function audienceMeta(lang: Lang, key: AudienceKey) {
  const a = audienceByKey(key)!;
  return pageMeta(lang, a.path, a.name[lang], a.intro[lang].slice(0, 155));
}

export function AudiencePage({ lang, k }: { lang: Lang; k: AudienceKey }) {
  const a = audienceByKey(k)!;
  const es = lang === "es";
  const isPartner = k === "manufacturer";
  const preset = isPartner ? ({ variant: "partner" } as const) : ({ audience: k as "surgeon_practice" | "hospital_asc", lockAudience: true } as const);
  return (
    <>
      <PageHero lang={lang} eyebrow={a.name[lang]} title={a.hero[lang]} lead={a.intro[lang]} crumbs={[{ name: a.name[lang], path: a.path }]}>
        <OpenInquiry preset={preset} className="btn-primary !px-7 !py-4">{isPartner ? (es ? "Iniciar conversación" : "Start a conversation") : (es ? "Enviar consulta" : "Send an inquiry")}</OpenInquiry>
        <OpenDiscover className="btn-ghost !px-7 !py-4">{es ? "Descubra Premier" : "Discover Premier"}</OpenDiscover>
      </PageHero>

      <section className="container-x py-20">
        <SectionTitle eyebrow={es ? "En qué le ayudamos" : "How we help"} title={isPartner ? (es ? "Lo que Premier aporta a su portafolio." : "What Premier brings to your portfolio.") : (es ? "Lo que más nos piden." : "What we're asked for most.")} />
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {a.needs.map((n) => (
            <div key={n.title.en} className="reveal glow-card flex gap-5 rounded-[1.5rem] border border-line bg-surface p-7 transition duration-500 hover:-translate-y-0.5">
              <span className="mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-teal-wash text-teal-deep"><IconCheck className="h-4 w-4" /></span>
              <div>
                <h3 className="h-display text-2xl">{n.title[lang]}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{n.body[lang]}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-line bg-[#f3eadf] py-20">
        <div className="container-x grid gap-12 md:grid-cols-[1fr_1.2fr]">
          <div>
            <Eyebrow>{es ? "El proceso" : "The process"}</Eyebrow>
            <h2 className="h-display mt-4 text-4xl leading-tight md:text-5xl">{es ? "Paso a paso, con usted." : "Step by step, alongside you."}</h2>
          </div>
          <ol className="space-y-4">
            {a.steps.map((s, i) => (
              <li key={i} className="reveal flex items-start gap-5 rounded-2xl bg-surface/70 p-5">
                <span className="font-display text-3xl italic text-gold">{i + 1}</span>
                <p className="pt-1.5 text-[16px] text-ink">{s[lang]}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="container-x py-20">
        <SectionTitle eyebrow={es ? "Especialidades" : "Specialties"} title={isPartner ? (es ? "Las especialidades que cubrimos." : "The specialties we cover.") : (es ? "Encuentre su especialidad." : "Find your specialty.")} />
        <div className="mt-12"><SpecialtyGrid lang={lang} /></div>
      </section>

      <InquiryCta
        lang={lang}
        eyebrow={a.name[lang]}
        title={a.formTitle[lang]}
        body={isPartner
          ? es ? "Cuéntenos sobre su portafolio y las especialidades que le interesan. Le contactaremos para agendar una conversación." : "Tell us about your portfolio and the specialties you're focused on. We'll reach out to set up a conversation."
          : es ? "Los clientes actuales pueden seguir contactando directamente a su representante. Para todo lo demás, esto llega a la persona indicada." : "Existing customers can keep contacting their Premier rep directly. For everything else, this reaches the right person."}
        note={isPartner ? undefined : es ? "Sin precios en línea: el precio lo fija el fabricante y se negocia con cada hospital." : "No online pricing: pricing is set by the manufacturer and negotiated with each facility."}
        actions={isPartner
          ? [{ label: es ? "Iniciar conversación" : "Start a conversation", preset }]
          : [
              { label: es ? "Preguntar por un producto" : "Ask about a product", preset: { ...preset, need: "product_inquiry" } },
              { label: k === "hospital_asc" ? (es ? "Consultar disponibilidad" : "Check availability") : (es ? "Apoyo para un caso próximo" : "Support for an upcoming case"), preset: { ...preset, need: k === "hospital_asc" ? "availability" : "case_support" }, ghost: true },
            ]}
      />

      <section className="container-x py-20">
        <SectionTitle center eyebrow={es ? "También trabajamos con" : "We also work with"} title={es ? "Otros socios de Premier" : "Other Premier partners"} />
        <div className="mt-12"><AudienceDoors lang={lang} exclude={k} /></div>
      </section>
      <CtaBand lang={lang} />
    </>
  );
}
