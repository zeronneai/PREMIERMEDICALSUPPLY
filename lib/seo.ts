import type { Metadata } from "next";
import { absolute, href, site, type Lang } from "./site";
import { areas, categories, type L } from "./content";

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

const businessId = `${site.url}/#business`;

export function localBusinessSchema(lang: Lang) {
  return {
    "@context": "https://schema.org",
    "@type": ["MedicalBusiness", "Store"],
    "@id": businessId,
    name: site.name,
    legalName: site.legalName,
    description: site.tagline[lang],
    url: absolute(href(lang, "/")),
    logo: `${site.url}/brand/premier-logo-black.png`,
    image: `${site.url}/brand/premier-logo-black.png`,
    telephone: site.phone,
    email: site.email,
    foundingDate: String(site.foundingYear),
    priceRange: "$$",
    knowsLanguage: ["en", "es"],
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.city,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
    openingHoursSpecification: site.hours.map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.days,
      opens: h.opens,
      closes: h.closes,
    })),
    areaServed: areas.map((a) => ({ "@type": "City", name: `${a.name}, ${a.state}` })),
    founder: { "@type": "Person", name: site.owner.name, jobTitle: "Owner" },
    identifier: { "@type": "PropertyValue", propertyID: "NPI", value: site.npi },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: lang === "es" ? "Productos" : "Products",
      itemListElement: categories.map((c) => ({
        "@type": "OfferCatalog",
        name: c.name[lang],
        url: absolute(href(lang, `/products/${c.slug}`)),
      })),
    },
    sameAs: [site.social.facebook].filter((u) => !u.endsWith(".com/")),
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
