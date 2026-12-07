import { CategoryCard, CtaBand, PageHero } from "@/components/Blocks";
import { categories, ui } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
import type { Lang } from "@/lib/site";

type P = { params: Promise<{ lang: Lang }> };

export async function generateMetadata({ params }: P) {
  const { lang } = await params;
  return pageMeta(
    lang,
    "/products",
    lang === "es" ? "Productos: Incontinencia, Sillas de Ruedas, Camas de Hospital en El Paso" : "Products: Incontinence, Wheelchairs, Hospital Beds in El Paso",
    lang === "es"
      ? "Catálogo de productos para incontinencia, movilidad, seguridad en el baño, camas de hospital y ayudas para la vida diaria con entrega en El Paso."
      : "Incontinence supplies, mobility aids, bathroom safety, home hospital beds and daily living aids, delivered across El Paso."
  );
}

export default async function Products({ params }: P) {
  const { lang } = await params;
  const es = lang === "es";
  return (
    <>
      <PageHero
        lang={lang}
        eyebrow={ui.nav.products[lang]}
        title={es ? "Equipo y suministros para cuidar en casa" : "Equipment & supplies for care at home"}
        lead={es ? "Elija una categoría para ver lo que manejamos. Si no encuentra algo, pregúntenos: lo conseguimos." : "Pick a category to see what we carry. If you don't see something, ask — we'll source it."}
        crumbs={[{ name: ui.nav.products[lang], path: "/products" }]}
      />
      <section className="container-x grid gap-5 py-16 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((c) => <CategoryCard key={c.slug} c={c} lang={lang} />)}
      </section>
      <CtaBand lang={lang} />
    </>
  );
}
