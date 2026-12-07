import Image from "next/image";
import Link from "next/link";
import { CtaBand, FaqList } from "@/components/Blocks";
import { HeartMark } from "@/components/Logo";
import { categoryIcon, IconArrow, IconChat, IconCheck, IconPhone, IconShield, IconStethoscope, IconTruck } from "@/components/Icons";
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

const ECG = "0,60 640,60 668,60 690,8 716,112 738,34 752,60 1600,60";

export default async function Home({ params }: P) {
  const { lang } = await params;
  const h = ui.home;
  const es = lang === "es";
  const years = new Date().getFullYear() - site.foundingYear;
  const [feature, ...rest] = categories;
  const FeatureIcon = categoryIcon[feature.icon];

  return (
    <>
      {/* ============================ HERO ============================ */}
      <section className="relative flex min-h-[100svh] flex-col overflow-hidden">
        <div className="grain pointer-events-none absolute inset-0" />
        <div className="pointer-events-none absolute left-1/2 top-[38%] h-[560px] w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-heart/20 blur-[140px]" />
        <div className="pointer-events-none absolute left-[10%] top-[60%] h-[420px] w-[620px] rounded-full bg-teal/15 blur-[140px]" />

        <div className="container-x relative flex flex-1 flex-col items-center justify-center pb-16 pt-32 text-center">
          <div className="rise relative mb-8 flex h-16 w-16 items-center justify-center">
            {/* Heartbeat line running edge to edge, through the heart */}
            <svg className="pointer-events-none absolute left-1/2 top-1/2 h-[120px] w-[100vw] -translate-x-1/2 -translate-y-1/2" viewBox="0 0 1600 120" preserveAspectRatio="none" aria-hidden>
              <polyline points={ECG} fill="none" stroke="rgba(42,185,187,.16)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
              <polyline className="ecg-run" points={ECG} fill="none" stroke="#2ab9bb" strokeWidth="2.5" vectorEffect="non-scaling-stroke" style={{ filter: "drop-shadow(0 0 6px rgba(42,185,187,.9))" }} />
            </svg>
            <span className="absolute inset-0 rounded-full bg-[#060b0b]" />
            <span className="absolute -inset-2 rounded-full bg-heart/25 blur-xl" />
            <HeartMark className="beat-soft relative h-12 w-12" />
          </div>
          <p className="eyebrow rise rise-2 !text-teal">{h.eyebrow[lang]}</p>
          <h1 className="h-display rise rise-2 mt-6 max-w-5xl text-[46px] leading-[.98] sm:text-7xl lg:text-[104px]">
            {h.h1a[lang]}
            <br />
            <span className="text-gradient italic">{h.h1b[lang]}</span>
          </h1>
          <p className="rise rise-3 mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-ink-soft md:text-xl">{h.lead[lang]}</p>
          <div className="rise rise-4 mt-10 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
            <Link href={href(lang, "/request")} className="btn-primary !px-8 !py-4 text-base">
              {h.ctaPrimary[lang]} <IconArrow />
            </Link>
            <a href={site.phoneHref} className="btn-ghost !px-8 !py-4 text-base">
              <IconPhone className="h-5 w-5" /> {site.phoneDisplay}
            </a>
          </div>
          <ul className="rise rise-4 mt-12 flex flex-wrap justify-center gap-x-8 gap-y-3 text-[15px] text-ink-soft">
            {[h.trust1, h.trust2, h.trust3].map((x) => (
              <li key={x.en} className="flex items-center gap-2"><IconCheck className="h-5 w-5 text-teal" /> {x[lang]}</li>
            ))}
          </ul>
        </div>

        {/* Ticker */}
        <div className="relative overflow-hidden border-y border-white/5 bg-white/[.02] py-4">
          <div className="ticker flex w-max gap-12 whitespace-nowrap font-display text-lg text-white/50">
            {[0, 1].map((k) => (
              <div key={k} className="flex gap-12" aria-hidden={k === 1}>
                {[...categories.map((c) => c.name[lang]), es ? "Entrega a domicilio" : "Home delivery", "Se habla español", "El Paso · TX"].map((t) => (
                  <span key={t} className="flex items-center gap-12">{t}<span className="text-heart">✦</span></span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================= STATEMENT ========================= */}
      <section className="container-x py-24 text-center md:py-36">
        <p className="reveal mx-auto max-w-4xl font-display text-3xl leading-[1.25] text-ink-soft md:text-5xl">
          {es ? (
            <>Desde {site.foundingYear}, las familias de El Paso confían en nosotros para lo que <span className="text-ink">más importa en casa</span>: que su ser querido esté <span className="italic text-teal">cómodo, seguro y con dignidad.</span></>
          ) : (
            <>Since {site.foundingYear}, El Paso families have trusted us with what <span className="text-ink">matters most at home</span>: keeping the people they love <span className="italic text-teal">comfortable, safe and dignified.</span></>
          )}
        </p>
        <div className="reveal mx-auto mt-16 grid max-w-4xl grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-4">
          {[
            [`${years}+`, es ? "años en El Paso" : "years in El Paso"],
            ["2", es ? "idiomas" : "languages"],
            ["5", es ? "categorías de producto" : "product categories"],
            ["1", es ? "llamada para resolverlo" : "call to sort it out"],
          ].map(([n, l]) => (
            <div key={l} className="bg-cream p-7">
              <p className="font-display text-5xl font-semibold text-ink">{n}</p>
              <p className="mt-2 text-sm text-muted">{l}</p>
            </div>
          ))}
        </div>
      </section>

      {/* =========================== BENTO =========================== */}
      <section className="container-x pb-24 md:pb-32">
        <div className="reveal mx-auto max-w-2xl text-center">
          <p className="eyebrow justify-center !text-teal">{ui.nav.products[lang]}</p>
          <h2 className="h-display mt-4 text-4xl leading-tight md:text-6xl">{h.catsTitle[lang]}</h2>
        </div>
        <div className="mt-14 grid gap-4 md:grid-cols-3 md:grid-rows-2">
          <Link
            href={href(lang, `/products/${feature.slug}`)}
            className="reveal glow-card group relative flex min-h-[380px] flex-col justify-between overflow-hidden rounded-[2rem] border border-heart/30 bg-gradient-to-br from-[#3a0f15] via-[#1a0b0e] to-cream p-8 md:row-span-2"
          >
            <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-heart/30 blur-3xl" />
            <div className="relative">
              <span className="inline-flex items-center gap-2 rounded-full bg-heart/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#ff8a95]">
                <FeatureIcon className="h-4 w-4" /> {es ? "Nuestra especialidad" : "Our specialty"}
              </span>
              <h3 className="mt-6 font-display text-4xl leading-tight text-white md:text-5xl">{feature.name[lang]}</h3>
              <p className="mt-4 max-w-sm text-white/70">{h.incLead[lang]}</p>
            </div>
            <ul className="relative mt-8 space-y-2.5">
              {h.incBullets.map((b) => (
                <li key={b.en} className="flex items-start gap-3 text-[15px] text-white/80"><IconCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#ff8a95]" />{b[lang]}</li>
              ))}
            </ul>
            <span className="relative mt-8 inline-flex items-center gap-2 font-semibold text-white">{ui.common.learnMore[lang]} <IconArrow className="h-4 w-4 transition group-hover:translate-x-1" /></span>
          </Link>
          {rest.map((c, i) => {
            const Icon = categoryIcon[c.icon];
            return (
              <Link
                key={c.slug}
                href={href(lang, `/products/${c.slug}`)}
                className="reveal glow-card group flex flex-col justify-between rounded-[2rem] border border-line bg-surface p-7 transition hover:border-teal/40"
                style={{ transitionDelay: `${(i + 1) * 60}ms` }}
              >
                <div className="flex items-start justify-between">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-wash text-teal"><Icon className="h-6 w-6" /></span>
                  <IconArrow className="h-5 w-5 -rotate-45 text-muted transition group-hover:rotate-0 group-hover:text-teal" />
                </div>
                <div className="mt-10">
                  <h3 className="font-display text-2xl text-ink">{c.name[lang]}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{c.short[lang]}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* ========================= HOW IT WORKS ========================= */}
      <section className="relative overflow-hidden border-y border-line bg-sand py-24 md:py-32">
        <div className="container-x">
          <div className="reveal mx-auto max-w-2xl text-center">
            <p className="eyebrow justify-center !text-teal">{es ? "Sencillo" : "Simple"}</p>
            <h2 className="h-display mt-4 text-4xl md:text-6xl">{h.howTitle[lang]}</h2>
          </div>
          <div className="relative mt-16">
            <svg className="pointer-events-none absolute inset-x-0 top-0 hidden h-16 w-full md:block" viewBox="0 0 1200 60" preserveAspectRatio="none" aria-hidden>
              <polyline points="0,30 1200,30" fill="none" stroke="rgba(42,185,187,.3)" strokeWidth="1.5" strokeDasharray="4 6" />
            </svg>
            <ol className="relative grid gap-10 md:grid-cols-3">
              {h.steps.map((s, i) => (
                <li key={s.h.en} className="reveal text-center" style={{ transitionDelay: `${i * 120}ms` }}>
                  <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-teal/40 bg-cream font-display text-2xl text-teal shadow-[0_0_40px_-8px_rgba(42,185,187,.6)]">{i + 1}</span>
                  <h3 className="mt-6 font-display text-2xl">{s.h[lang]}</h3>
                  <p className="mx-auto mt-2 max-w-xs text-ink-soft">{s.p[lang]}</p>
                </li>
              ))}
            </ol>
          </div>
          <div className="reveal mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { I: IconTruck, t: es ? "Entrega e instalación" : "Delivery & setup" },
              { I: IconChat, t: es ? "Atención bilingüe" : "Bilingual help" },
              { I: IconShield, t: es ? "Revisamos su seguro" : "We check your plan" },
              { I: IconStethoscope, t: es ? "Coordinamos con su médico" : "We work with your doctor" },
            ].map(({ I, t }) => (
              <div key={t} className="flex items-center gap-3 rounded-2xl border border-line bg-cream/60 px-5 py-4">
                <I className="h-6 w-6 text-teal" /><span className="font-medium">{t}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================ OWNER ============================ */}
      <section className="container-x py-24 text-center md:py-32">
        <div className="reveal relative mx-auto h-44 w-44">
          <div className="absolute -inset-4 rounded-full bg-teal/20 blur-2xl" />
          <div className="absolute -inset-2 rounded-full border border-teal/30" />
          <Image src="/team/savanna-gutierrez.jpg" alt={site.owner.name} width={236} height={236} className="relative h-44 w-44 rounded-full object-cover" />
          <span className="absolute -bottom-1 right-0 inline-flex h-12 w-12 items-center justify-center rounded-full border border-line bg-cream"><HeartMark className="h-7 w-7" /></span>
        </div>
        <p className="eyebrow reveal mt-10 justify-center !text-teal">{es ? "Conozca a la dueña" : "Meet the owner"}</p>
        {/* Sample quote — confirm wording with Savanna */}
        <blockquote className="reveal mx-auto mt-5 max-w-3xl font-display text-3xl leading-snug md:text-[44px]">
          {es ? "“Cuidar a alguien en casa ya es suficientemente difícil. Nuestro trabajo es que conseguir lo que necesita sea fácil.”" : "“Caring for someone at home is hard enough. Our job is to make getting what you need easy.”"}
        </blockquote>
        <p className="reveal mt-6 text-ink-soft"><strong className="text-ink">{site.owner.name}</strong> · {es ? "Dueña, Premier Medical Supply" : "Owner, Premier Medical Supply"}</p>
        <Link href={href(lang, "/about")} className="reveal mt-6 inline-flex items-center gap-2 font-semibold text-teal hover:underline">{es ? "Nuestra historia" : "Our story"} <IconArrow /></Link>
      </section>

      {/* ========================== PROVIDERS ========================== */}
      <section className="container-x">
        <div className="reveal grid gap-10 overflow-hidden rounded-[2rem] border border-line bg-surface p-8 md:grid-cols-[1.2fr_1fr] md:p-14">
          <div>
            <p className="eyebrow !text-teal">{ui.nav.referrals[lang]}</p>
            <h2 className="h-display mt-3 text-3xl md:text-5xl">{h.providersTitle[lang]}</h2>
            <p className="mt-4 text-lg text-ink-soft">{h.providersLead[lang]}</p>
            <Link href={href(lang, "/referrals")} className="btn-ghost mt-8">{h.providersCta[lang]} <IconArrow /></Link>
          </div>
          <ul className="grid content-center gap-3">
            {(es
              ? ["Referencias en línea en menos de un minuto", "Seguimiento del estado de cada pedido", "Comunicación con el paciente en español o inglés", "Coordinación de órdenes y documentos"]
              : ["Online referrals in under a minute", "Status follow-up on every order", "Patient communication in English or Spanish", "Order and paperwork coordination"]
            ).map((x) => (
              <li key={x} className="flex items-center gap-3 rounded-2xl border border-line bg-cream px-5 py-4 font-medium"><IconCheck className="h-5 w-5 text-teal" /> {x}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* ============================= FAQ ============================= */}
      <section className="container-x py-24 md:py-32">
        <div className="reveal mx-auto max-w-2xl text-center">
          <p className="eyebrow justify-center !text-teal">{ui.nav.faq[lang]}</p>
          <h2 className="h-display mt-4 text-4xl md:text-6xl">{h.faqTitle[lang]}</h2>
        </div>
        <div className="reveal mx-auto mt-12 max-w-3xl">
          <FaqList lang={lang} items={[faqs[0], faqs[3], faqs[4], faqs[6], faqs[1]]} />
          <div className="mt-8 text-center"><Link href={href(lang, "/faq")} className="btn-ghost">{h.faqAll[lang]} <IconArrow /></Link></div>
        </div>
      </section>

      {/* ============================ AREAS ============================ */}
      <section className="container-x pb-8 text-center">
        <h2 className="h-display reveal text-3xl md:text-4xl">{h.areasTitle[lang]}</h2>
        <div className="reveal mt-8 flex flex-wrap justify-center gap-3">
          {areas.map((a) => (
            <Link key={a.slug} href={href(lang, `/service-areas/${a.slug}`)} className="rounded-full border border-line bg-surface px-5 py-2.5 font-medium text-ink-soft transition hover:border-teal hover:text-ink">
              {a.name}, {a.state}
            </Link>
          ))}
        </div>
      </section>

      <CtaBand lang={lang} />
    </>
  );
}
