import Image from "next/image";
import { CtaBand, PageHero } from "@/components/Blocks";
import { JsonLd } from "@/components/JsonLd";
import { HeartMark } from "@/components/Logo";
import { ui } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
import { site, type Lang } from "@/lib/site";

type P = { params: Promise<{ lang: Lang }> };

export async function generateMetadata({ params }: P) {
  const { lang } = await params;
  return pageMeta(
    lang,
    "/about",
    lang === "es" ? "Nosotros · Empresa local de El Paso desde 2011" : "About Us · Locally owned in El Paso since 2011",
    lang === "es"
      ? `Conozca Premier Medical Supply y a su dueña, ${site.owner.name}. Equipo médico para el hogar y productos para incontinencia en El Paso.`
      : `Meet Premier Medical Supply and its owner, ${site.owner.name}. Home medical equipment and incontinence supplies in El Paso.`
  );
}

export default async function About({ params }: P) {
  const { lang } = await params;
  const es = lang === "es";
  const values = es
    ? [
        ["Trato humano", "Contestamos el teléfono, conocemos a nuestros clientes por su nombre y les damos seguimiento."],
        ["Calidad premium", "Productos que cuidan la piel y la dignidad de quien los usa."],
        ["Orgullo fronterizo", "Somos de El Paso y atendemos a la región en su idioma."],
      ]
    : [
        ["A human touch", "We answer the phone, know our customers by name and follow up."],
        ["Premium quality", "Products that protect the skin — and the dignity — of the people who use them."],
        ["Borderland pride", "We're from El Paso and serve our region in its own languages."],
      ];
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Person",
          name: site.owner.name,
          jobTitle: "Owner",
          worksFor: { "@id": `${site.url}/#business` },
          alumniOf: { "@type": "CollegeOrUniversity", name: "University of North Carolina" },
          homeLocation: { "@type": "Place", name: "El Paso, Texas" },
          image: `${site.url}/team/savanna-gutierrez.jpg`,
        }}
      />
      <PageHero
        lang={lang}
        eyebrow={ui.nav.about[lang]}
        title={es ? "Una empresa de El Paso que cuida a El Paso" : "An El Paso company caring for El Paso"}
        lead={es ? `Desde ${site.foundingYear} ayudamos a familias de la región a cuidar a sus seres queridos en casa, con productos premium y atención personal.` : `Since ${site.foundingYear} we've helped families across the Borderland care for loved ones at home, with premium products and personal service.`}
        crumbs={[{ name: ui.nav.about[lang], path: "/about" }]}
      />

      <section className="container-x py-16 md:py-24">
        <div className="grid items-start gap-12 lg:grid-cols-[.8fr_1.2fr]">
          <div className="relative">
            <div className="overflow-hidden rounded-[2rem] bg-sand">
              <Image src="/team/savanna-gutierrez.jpg" alt={site.owner.name} width={236} height={236} className="aspect-square w-full object-cover" />
            </div>
            <div className="absolute -bottom-5 left-6 right-6 rounded-2xl bg-surface p-5 shadow-xl">
              <p className="font-display text-xl">{site.owner.name}</p>
              <p className="text-sm text-ink-soft">{es ? "Dueña y fundadora" : "Owner & Founder"} · Premier Medical Supply</p>
            </div>
          </div>
          <div className="pt-6 lg:pt-0">
            <p className="eyebrow">{es ? "Conozca a la dueña" : "Meet the owner"}</p>
            <h2 className="h-display mt-3 text-3xl md:text-5xl">{es ? "Liderazgo con experiencia en la industria médica" : "Leadership rooted in the medical industry"}</h2>
            {/* DRAFT BIO — built from the owner's public profile. Have Savanna review/edit before launch. */}
            <div className="prose-pms mt-6">
              {es ? (
                <>
                  <p>{site.owner.name} es una empresaria de El Paso con trayectoria en la industria de dispositivos médicos. Además de dirigir Premier Medical Supply, es CEO de Premier MedSource, una empresa enfocada en tecnologías de biológicos y columna, donde trabaja de cerca con cirujanos, hospitales y fabricantes.</p>
                  <p>Egresada de la Universidad de Carolina del Norte, Savanna aplica esa experiencia a algo muy cercano: que las familias de su ciudad reciban equipo médico y productos de calidad, con un servicio rápido, claro y humano.</p>
                  <p>“Cuidar a alguien en casa ya es suficientemente difícil. Nuestro trabajo es que conseguir lo que necesitan sea fácil.” <span className="text-sm text-muted">(cita de ejemplo, por confirmar)</span></p>
                </>
              ) : (
                <>
                  <p>{site.owner.name} is an El Paso entrepreneur with a career in the medical device industry. In addition to leading Premier Medical Supply, she is CEO of Premier MedSource, a company focused on biologics and spine technologies, where she works closely with surgeons, hospitals and manufacturers.</p>
                  <p>A graduate of the University of North Carolina, Savanna brings that experience to something close to home: making sure families in her city get quality medical equipment and supplies with fast, clear and human service.</p>
                  <p>“Caring for someone at home is hard enough. Our job is to make getting what you need easy.” <span className="text-sm text-muted">(sample quote, to be confirmed)</span></p>
                </>
              )}
            </div>
            <a href={site.owner.linkedin} target="_blank" rel="noopener" className="btn-ghost mt-4">LinkedIn</a>
          </div>
        </div>
      </section>

      <section className="bg-teal-deep text-white">
        <div className="container-x grid gap-6 py-16 md:grid-cols-3">
          {values.map(([h, p]) => (
            <div key={h} className="rounded-[var(--radius-xl2)] bg-surface/5 p-7 ring-1 ring-white/10">
              <HeartMark className="h-8 w-8" />
              <h3 className="mt-4 font-display text-2xl">{h}</h3>
              <p className="mt-2 text-white/75">{p}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-x grid gap-6 py-16 text-center sm:grid-cols-3">
        {[
          [String(site.foundingYear), es ? "Año de inicio" : "Founded"],
          ["2", es ? "Idiomas: español e inglés" : "Languages: English & Spanish"],
          ["915", es ? "Orgullosamente de El Paso" : "Proudly El Paso"],
        ].map(([n, l]) => (
          <div key={l} className="card p-8">
            <p className="font-display text-5xl font-semibold text-teal-deep">{n}</p>
            <p className="mt-2 text-ink-soft">{l}</p>
          </div>
        ))}
      </section>
      <CtaBand lang={lang} />
    </>
  );
}
