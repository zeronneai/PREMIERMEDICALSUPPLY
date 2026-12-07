import Link from "next/link";
import { CtaBand, PageHero } from "@/components/Blocks";
import { IconPin } from "@/components/Icons";
import { areas, ui } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
import { href, type Lang } from "@/lib/site";

type P = { params: Promise<{ lang: Lang }> };

export async function generateMetadata({ params }: P) {
  const { lang } = await params;
  return pageMeta(
    lang,
    "/service-areas",
    lang === "es" ? "Zonas de Servicio: El Paso, Horizon City, Socorro y más" : "Service Areas: El Paso, Horizon City, Socorro & more",
    lang === "es" ? "Entregamos equipo médico y productos para incontinencia en El Paso y comunidades cercanas." : "We deliver medical equipment and incontinence supplies across El Paso and nearby communities."
  );
}

export default async function Areas({ params }: P) {
  const { lang } = await params;
  return (
    <>
      <PageHero
        lang={lang}
        eyebrow={ui.nav.areas[lang]}
        title={lang === "es" ? "Llegamos hasta su puerta" : "We come to your door"}
        lead={lang === "es" ? "Desde nuestra oficina en el Este de El Paso atendemos toda la región." : "From our East El Paso office we serve the whole region."}
        crumbs={[{ name: ui.nav.areas[lang], path: "/service-areas" }]}
      />
      <section className="container-x grid gap-5 py-16 sm:grid-cols-2 lg:grid-cols-3">
        {areas.map((a) => (
          <Link key={a.slug} href={href(lang, `/service-areas/${a.slug}`)} className="card group p-7 transition hover:-translate-y-1 hover:border-teal/40">
            <IconPin className="h-7 w-7 text-heart" />
            <h2 className="mt-4 font-display text-2xl">{a.name}, {a.state}</h2>
            <p className="mt-2 line-clamp-3 text-[15px] text-ink-soft">{a.blurb[lang]}</p>
          </Link>
        ))}
      </section>
      <CtaBand lang={lang} />
    </>
  );
}
