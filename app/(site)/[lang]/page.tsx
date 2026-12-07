import Image from "next/image";
import Link from "next/link";
import { CategoryCard, CtaBand, FaqList, SectionTitle } from "@/components/Blocks";
import { HeartMark } from "@/components/Logo";
import { IconArrow, IconChat, IconCheck, IconPhone, IconShield, IconStethoscope, IconTruck } from "@/components/Icons";
import { areas, categories, faqs, ui } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
import { href, site, type Lang } from "@/lib/site";

type P = { params: Promise<{ lang: Lang }> };

export async function generateMetadata({ params }: P) {
  const { lang } = await params;
  return pageMeta(
    lang,
    "/",
    lang === "es"
      ? "Equipo Médico para el Hogar y Productos para Incontinencia en El Paso, TX"
      : "Home Medical Equipment & Incontinence Supplies in El Paso, TX",
    lang === "es"
      ? "Premier Medical Supply: productos premium para incontinencia, sillas de ruedas, camas de hospital y seguridad en el baño con entrega a domicilio en El Paso. Atención en español. (915) 594-3333."
      : "Premier Medical Supply: premium incontinence products, wheelchairs, hospital beds and bathroom safety equipment delivered to your home in El Paso. Se habla español. (915) 594-3333."
  );
}

export default async function Home({ params }: P) {
  const { lang } = await params;
  const h = ui.home;
  const es = lang === "es";

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute -left-40 top-20 h-[420px] w-[420px] rounded-full bg-teal/10 blur-3xl" />
        <div className="pointer-events-none absolute -right-20 -top-10 h-[360px] w-[360px] rounded-full bg-heart/10 blur-3xl" />
        <div className="container-x relative grid items-center gap-14 pb-16 pt-10 md:pt-16 lg:grid-cols-[1.1fr_.9fr] lg:pb-24">
          <div>
            <p className="eyebrow rise">
              <span className="h-1.5 w-1.5 rounded-full bg-heart" /> {h.eyebrow[lang]}
            </p>
            <h1 className="h-display rise rise-2 mt-5 text-[44px] leading-[1.02] sm:text-6xl lg:text-[76px]">
              {h.h1a[lang]}
              <br />
              <span className="italic text-teal-deep">{h.h1b[lang]}</span>
            </h1>
            <p className="rise rise-3 mt-6 max-w-xl text-lg leading-relaxed text-ink-soft md:text-xl">{h.lead[lang]}</p>
            <div className="rise rise-4 mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href={href(lang, "/request")} className="btn-primary !px-7 !py-4 text-base">
                {h.ctaPrimary[lang]} <IconArrow />
              </Link>
              <Link href={href(lang, "/insurance")} className="btn-ghost !px-7 !py-4 text-base">
                {h.ctaSecondary[lang]}
              </Link>
            </div>
            <ul className="rise rise-4 mt-10 flex flex-wrap gap-x-7 gap-y-3 text-[15px] text-ink-soft">
              {[h.trust1, h.trust2, h.trust3].map((x) => (
                <li key={x.en} className="flex items-center gap-2">
                  <IconCheck className="h-5 w-5 text-teal" /> {x[lang]}
                </li>
              ))}
            </ul>
          </div>

          {/* Visual composition — illustrative UI, no stock photos required */}
          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="relative aspect-[4/4.4] rounded-[2.5rem] bg-teal-deep p-8 shadow-[0_40px_80px_-40px_rgba(7,63,66,.7)]">
              <svg className="absolute inset-x-0 top-1/2 h-28 w-full -translate-y-1/2 opacity-30" viewBox="0 0 400 80" preserveAspectRatio="none" aria-hidden>
                <polyline className="pulse-line" points="0,50 150,50 170,50 184,12 200,72 216,30 228,50 400,50" fill="none" stroke="white" strokeWidth="2.5" />
              </svg>
              <div className="relative flex h-full flex-col justify-between">
                <div className="flex items-center gap-3 text-white">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white"><HeartMark className="h-7 w-7" /></span>
                  <div>
                    <p className="font-display text-lg leading-tight">Premier Medical Supply</p>
                    <p className="text-xs uppercase tracking-[0.2em] text-white/60">El Paso · TX</p>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="rounded-2xl bg-white p-4 shadow-lg">
                    <div className="flex items-center justify-between">
                      <p className="text-xs font-bold uppercase tracking-wider text-teal-deep">{es ? "Próxima entrega" : "Next delivery"}</p>
                      <span className="rounded-full bg-teal-wash px-2.5 py-0.5 text-xs font-semibold text-teal-ink">{es ? "Mensual" : "Monthly"}</span>
                    </div>
                    <p className="mt-2 font-semibold text-ink">{es ? "Ropa interior protectora · L" : "Protective underwear · L"}</p>
                    <p className="text-sm text-muted">{es ? "4 paquetes · empaque discreto" : "4 packs · plain packaging"}</p>
                  </div>
                  <div className="ml-8 rounded-2xl bg-white/95 p-4 shadow-lg">
                    <p className="flex items-center gap-2 text-sm font-semibold text-ink"><IconChat className="h-5 w-5 text-heart" /> {es ? "¿Me ayudan con la talla?" : "Can you help with sizing?"}</p>
                    <p className="mt-1 text-sm text-ink-soft">{es ? "¡Claro! Le llamamos hoy." : "Of course — we'll call you today."}</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute -right-3 -top-6 rounded-2xl border border-line bg-cream px-5 py-4 shadow-xl sm:-right-6">
              <p className="font-display text-3xl font-semibold text-teal-deep">{new Date().getFullYear() - site.foundingYear}+</p>
              <p className="text-sm text-ink-soft">{es ? "años en El Paso" : "years in El Paso"}</p>
            </div>
          </div>
        </div>
      </section>

      {/* VALUE STRIP */}
      <section className="border-y border-line bg-white">
        <div className="container-x grid gap-8 py-10 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { I: IconTruck, t: es ? "Entrega a domicilio" : "Home delivery", d: es ? "Equipo entregado e instalado." : "Equipment delivered and set up." },
            { I: IconChat, t: es ? "Hablamos español" : "Se habla español", d: es ? "Atención bilingüe de principio a fin." : "Bilingual help from start to finish." },
            { I: IconShield, t: es ? "Ayuda con su seguro" : "Insurance help", d: es ? "Revisamos su plan antes de pedir." : "We check your plan before ordering." },
            { I: IconStethoscope, t: es ? "Trabajamos con su médico" : "We work with your doctor", d: es ? "Coordinamos recetas y documentos." : "We coordinate orders and paperwork." },
          ].map(({ I, t, d }) => (
            <div key={t} className="flex gap-4">
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-wash text-teal-deep"><I className="h-6 w-6" /></span>
              <div>
                <p className="font-semibold text-ink">{t}</p>
                <p className="text-[15px] text-ink-soft">{d}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="container-x py-20 md:py-28">
        <SectionTitle eyebrow={ui.nav.products[lang]} title={h.catsTitle[lang]} lead={h.catsLead[lang]} />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((c) => <CategoryCard key={c.slug} c={c} lang={lang} />)}
          <Link href={href(lang, "/request")} className="flex flex-col justify-between rounded-[var(--radius-xl2)] bg-heart p-6 text-white transition hover:-translate-y-1 hover:bg-heart-deep">
            <p className="font-display text-2xl leading-snug">{es ? "¿No ve lo que necesita? Pregúntenos." : "Don't see what you need? Just ask."}</p>
            <span className="mt-6 inline-flex items-center gap-2 font-semibold">{ui.nav.request[lang]} <IconArrow /></span>
          </Link>
        </div>
      </section>

      {/* INCONTINENCE FEATURE */}
      <section className="bg-sand/70">
        <div className="container-x grid items-center gap-14 py-20 md:py-28 lg:grid-cols-2">
          <div className="order-2 lg:order-1">
            <div className="grid grid-cols-2 gap-4">
              {[
                { k: es ? "Pañales" : "Briefs", v: es ? "Con cintas" : "Tab-style" },
                { k: es ? "Ropa interior" : "Underwear", v: es ? "Tipo calzón" : "Pull-on" },
                { k: es ? "Toallas" : "Pads", v: es ? "Protección ligera" : "Light protection" },
                { k: es ? "Protectores" : "Underpads", v: es ? "Cama y silla" : "Bed & chair" },
              ].map((x, i) => (
                <div key={x.k} className={`rounded-3xl p-6 ${i === 1 ? "bg-teal-deep text-white" : i === 2 ? "bg-heart-wash" : "bg-white"} ${i % 2 ? "translate-y-6" : ""}`}>
                  <p className={`text-xs font-bold uppercase tracking-wider ${i === 1 ? "text-white/60" : "text-muted"}`}>{x.v}</p>
                  <p className="mt-8 font-display text-2xl">{x.k}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <SectionTitle eyebrow={es ? "Nuestra especialidad" : "Our specialty"} title={h.incTitle[lang]} lead={h.incLead[lang]} />
            <ul className="mt-8 space-y-3">
              {h.incBullets.map((b) => (
                <li key={b.en} className="flex items-start gap-3 text-[17px] text-ink-soft">
                  <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-teal text-white"><IconCheck className="h-4 w-4" /></span>
                  {b[lang]}
                </li>
              ))}
            </ul>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href={href(lang, "/products/incontinence-supplies")} className="btn-teal">{ui.common.learnMore[lang]} <IconArrow /></Link>
              <Link href={href(lang, "/guides/choosing-adult-incontinence-products")} className="btn-ghost">{es ? "Guía para elegir" : "How to choose"}</Link>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="container-x py-20 md:py-28">
        <SectionTitle eyebrow={es ? "Sencillo" : "Simple"} title={h.howTitle[lang]} center />
        <ol className="mt-14 grid gap-6 md:grid-cols-3">
          {h.steps.map((s, i) => (
            <li key={s.h.en} className="card relative p-8">
              <span className="font-display text-6xl font-semibold text-teal/20">0{i + 1}</span>
              <h3 className="mt-2 font-display text-2xl">{s.h[lang]}</h3>
              <p className="mt-2 text-ink-soft">{s.p[lang]}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* PROVIDERS */}
      <section className="container-x">
        <div className="grid gap-10 rounded-[2rem] border border-line bg-white p-8 md:grid-cols-[1.2fr_1fr] md:p-14">
          <div>
            <p className="eyebrow">{ui.nav.referrals[lang]}</p>
            <h2 className="h-display mt-3 text-3xl md:text-4xl">{h.providersTitle[lang]}</h2>
            <p className="mt-4 text-lg text-ink-soft">{h.providersLead[lang]}</p>
            <Link href={href(lang, "/referrals")} className="btn-teal mt-8">{h.providersCta[lang]} <IconArrow /></Link>
          </div>
          <ul className="grid content-center gap-3">
            {(es
              ? ["Referencias en línea en menos de un minuto", "Seguimiento del estado de cada pedido", "Comunicación con el paciente en español o inglés", "Coordinación de órdenes y documentos"]
              : ["Online referrals in under a minute", "Status follow-up on every order", "Patient communication in English or Spanish", "Order and paperwork coordination"]
            ).map((x) => (
              <li key={x} className="flex items-center gap-3 rounded-2xl bg-cream px-5 py-4 font-medium text-ink">
                <IconCheck className="h-5 w-5 text-teal" /> {x}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* OWNER */}
      <section className="container-x py-20 md:py-28">
        <div className="grid items-center gap-12 md:grid-cols-[auto_1fr]">
          <div className="relative mx-auto">
            <div className="absolute -inset-3 rounded-full border-2 border-dashed border-teal/30" />
            <Image src="/team/savanna-gutierrez.jpg" alt={site.owner.name} width={236} height={236} className="relative h-52 w-52 rounded-full object-cover md:h-60 md:w-60" />
            <span className="absolute -bottom-1 right-2 inline-flex h-14 w-14 items-center justify-center rounded-full bg-white shadow-lg"><HeartMark className="h-8 w-8" /></span>
          </div>
          <div>
            <p className="eyebrow">{es ? "Conozca a la dueña" : "Meet the owner"}</p>
            <h2 className="h-display mt-3 text-3xl md:text-[44px]">{h.ownerTitle[lang]}</h2>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-soft">
              {es
                ? `${site.owner.name} es una empresaria de El Paso con experiencia en la industria de dispositivos médicos, egresada de la Universidad de Carolina del Norte. Dirige Premier Medical Supply con una idea sencilla: que cada familia de la región reciba el equipo correcto, a tiempo y con un trato humano.`
                : `${site.owner.name} is an El Paso entrepreneur with a background in the medical device industry and a graduate of the University of North Carolina. She leads Premier Medical Supply with a simple idea: every family in our region should get the right equipment, on time, with a human touch.`}
            </p>
            <Link href={href(lang, "/about")} className="mt-7 inline-flex items-center gap-2 font-semibold text-teal-deep hover:underline">
              {es ? "Nuestra historia" : "Our story"} <IconArrow />
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ PREVIEW */}
      <section className="bg-sand/60">
        <div className="container-x grid gap-12 py-20 md:py-28 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <SectionTitle eyebrow={ui.nav.faq[lang]} title={h.faqTitle[lang]} />
            <Link href={href(lang, "/faq")} className="btn-ghost mt-8">{h.faqAll[lang]} <IconArrow /></Link>
          </div>
          <FaqList lang={lang} items={[faqs[0], faqs[3], faqs[4], faqs[6], faqs[1]]} />
        </div>
      </section>

      {/* AREAS */}
      <section className="container-x py-20">
        <SectionTitle eyebrow={ui.nav.areas[lang]} title={h.areasTitle[lang]} />
        <div className="mt-8 flex flex-wrap gap-3">
          {areas.map((a) => (
            <Link key={a.slug} href={href(lang, `/service-areas/${a.slug}`)} className="rounded-full border border-line bg-white px-5 py-2.5 font-medium text-ink-soft transition hover:border-teal hover:text-teal-deep">
              {a.name}, {a.state}
            </Link>
          ))}
          <a href={site.phoneHref} className="inline-flex items-center gap-2 rounded-full bg-teal-wash px-5 py-2.5 font-semibold text-teal-ink">
            <IconPhone className="h-4 w-4" /> {es ? "¿Otra zona? Llámenos" : "Somewhere else? Call us"}
          </a>
        </div>
      </section>

      <CtaBand lang={lang} />
    </>
  );
}
