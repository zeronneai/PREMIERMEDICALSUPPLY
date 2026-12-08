import Link from "next/link";
import { AudienceDoors, CtaBand, Eyebrow, PageHero, SectionTitle, SpecialtyGrid } from "./Blocks";
import { InquiryForm } from "./InquiryForm";
import { IconCheck } from "./Icons";
import { audienceByKey, careers, type AudienceKey } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
import { href, type Lang } from "@/lib/site";

export function audienceMeta(lang: Lang, key: AudienceKey) {
  const a = audienceByKey(key)!;
  return pageMeta(lang, a.path, a.name[lang], a.intro[lang].slice(0, 155));
}

export function AudiencePage({ lang, k }: { lang: Lang; k: AudienceKey }) {
  const a = audienceByKey(k)!;
  const es = lang === "es";
  const isPartner = k === "manufacturer";
  return (
    <>
      <PageHero lang={lang} eyebrow={a.name[lang]} title={a.hero[lang]} lead={a.intro[lang]} crumbs={[{ name: a.name[lang], path: a.path }]}>
        <a href="#inquiry" className="btn-primary">{isPartner ? (es ? "Iniciar conversación" : "Start a conversation") : (es ? "Enviar consulta" : "Send an inquiry")}</a>
        <Link href={href(lang, "/about#discover")} className="btn-ghost">{es ? "Descubra Premier" : "Discover Premier"}</Link>
      </PageHero>

      <section className="container-x py-20">
        <SectionTitle eyebrow={es ? "En qué le ayudamos" : "How we help"} title={isPartner ? (es ? "Lo que Premier aporta a su portafolio." : "What Premier brings to your portfolio.") : (es ? "Lo que más nos piden." : "What we're asked for most.")} />
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {a.needs.map((n) => (
            <div key={n.title.en} className="reveal flex gap-5 rounded-[1.25rem] border border-line bg-surface p-7">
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

      <section id="inquiry" className="scroll-mt-24 border-t border-line bg-surface py-20">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.5fr]">
          <div>
            <Eyebrow>{a.name[lang]}</Eyebrow>
            <h2 className="h-display mt-4 text-4xl leading-tight md:text-5xl">{a.formTitle[lang]}</h2>
            <p className="mt-4 text-ink-soft">
              {isPartner
                ? es ? "Cuéntenos sobre su portafolio y las especialidades que le interesan. Le contactaremos para agendar una conversación." : "Tell us about your portfolio and the specialties you're focused on. We'll reach out to set up a conversation."
                : es ? "Los clientes actuales pueden seguir contactando directamente a su representante. Para todo lo demás, este formulario llega a la persona indicada." : "Existing customers can keep contacting their Premier rep directly. For everything else, this form reaches the right person."}
            </p>
            {!isPartner && <p className="mt-4 text-sm text-muted">{es ? "Sin precios en línea: el precio lo fija el fabricante y se negocia con cada hospital." : "No online pricing: pricing is set by the manufacturer and negotiated with each facility."}</p>}
          </div>
          {isPartner
            ? <InquiryForm lang={lang} variant="partner" />
            : <InquiryForm lang={lang} audience={k} lockAudience roles={careers.roles.map((r) => r[lang])} />}
        </div>
      </section>

      <section className="container-x py-20">
        <SectionTitle center eyebrow={es ? "También trabajamos con" : "We also work with"} title={es ? "Otros socios de Premier" : "Other Premier partners"} />
        <div className="mt-12"><AudienceDoors lang={lang} exclude={k} /></div>
      </section>
      <CtaBand lang={lang} />
    </>
  );
}
