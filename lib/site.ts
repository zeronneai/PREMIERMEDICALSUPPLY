/**
 * Business facts used across the site, SEO and schema.org.
 * PENDING items are waiting on Lucy Mendoza (client approver) before launch.
 */
export const site = {
  name: "Premier MedSource",
  legalName: "Premier MedSource LLC",
  tagline: {
    en: "Regional surgical distribution: products, partnerships and performance",
    es: "Distribución quirúrgica regional: productos, alianzas y resultados",
  },
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://www.premier-medsource.com").replace(/\/$/, ""),
  locations: ["El Paso, TX", "San Antonio, TX"],
  // PENDING: the client will send the approved public phone, e-mail and address.
  // While these are null the site shows "Connect With Us" (the form) instead.
  phone: null as string | null, // e.g. "+1-915-000-0000"
  phoneDisplay: null as string | null,
  email: null as string | null, // e.g. "info@premier-medsource.com"
  address: null as null | { street: string; city: string; region: string; postalCode: string },
  owner: {
    name: "Savanna Gutierrez",
    title: { en: "Founder & CEO", es: "Fundadora y CEO" },
    // PENDING: paste Savanna's real LinkedIn profile URL.
    linkedin: "https://www.linkedin.com/search/results/all/?keywords=Savanna%20Gutierrez%20Premier%20MedSource",
    portrait: "/team/savanna-gutierrez.jpg",
  },
  // PENDING: company LinkedIn page.
  linkedinCompany: "https://www.linkedin.com/search/results/companies/?keywords=Premier%20MedSource",
  // PENDING: the "Discover Premier" video (MP4 URL or YouTube/Vimeo embed URL). Empty = placeholder.
  discoverVideo: process.env.NEXT_PUBLIC_DISCOVER_VIDEO_URL || "",
} as const;

export type Lang = "en" | "es";
export const langs: Lang[] = ["en", "es"];

/** Build a localized path. English lives at the root, Spanish under /es. */
export function href(lang: Lang, path = "/") {
  const clean = path === "/" ? "" : path;
  return lang === "en" ? clean || "/" : `/es${clean}`;
}

export function absolute(path: string) {
  return `${site.url}${path === "/" ? "" : path}`;
}

export const phoneHref = (p: string) => `tel:+${p.replace(/\D/g, "")}`;
