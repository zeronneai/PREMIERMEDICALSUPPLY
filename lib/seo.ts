import type { Metadata } from "next";
import { absolute, href, site, type Lang } from "./site";
import { specialties, type L } from "./content";

export function pageMeta(lang: Lang, path: string, title: string, description: string, opts: { noindex?: boolean } = {}): Metadata {
  const url = absolute(href(lang, path));
  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        "en-US": absolute(href("en", path)),
        "es-US": absolute(href("es", path)),
        "x-default": absolute(href("en", path)),
      },
    },
    openGraph: {
      type: "website",
      url,
      title,
      description,
      siteName: site.name,
      locale: lang === "es" ? "es_US" : "en_US",
      alternateLocale: lang === "es" ? ["en_US"] : ["es_US"],
    },
    twitter: { card: "summary_large_image", title, description },
    robots: opts.noindex ? { index: false, follow: true } : undefined,
  };
}

const orgId = `${site.url}/#organization`;

export function organizationSchema(lang: Lang) {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": orgId,
    name: site.name,
    legalName: site.legalName,
    description: site.tagline[lang],
    url: absolute(href(lang, "/")),
    logo: `${site.url}/brand/medsource-logo.png`,
    ...(site.phone ? { telephone: site.phone } : {}),
    ...(site.email ? { email: site.email } : {}),
    areaServed: [{ "@type": "State", name: "Texas" }],
    location: site.locations.map((l) => ({ "@type": "Place", name: l })),
    knowsAbout: specialties.map((s) => s.name.en),
    founder: { "@type": "Person", name: site.owner.name, jobTitle: site.owner.title.en },
    knowsLanguage: ["en", "es"],
  };
}

export function breadcrumbSchema(lang: Lang, items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: absolute(href(lang, it.path)),
    })),
  };
}

export function faqSchema(lang: Lang, list: { q: L; a: L }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: list.map((f) => ({
      "@type": "Question",
      name: f.q[lang],
      acceptedAnswer: { "@type": "Answer", text: f.a[lang] },
    })),
  };
}
