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
    // PENDING: Savanna's real LinkedIn profile (https://www.linkedin.com/in/...). While empty, no LinkedIn button is shown.
    linkedin: process.env.NEXT_PUBLIC_SAVANNA_LINKEDIN || "",
    portrait: "/team/savanna-gutierrez.jpg",
  },
  // PENDING: company LinkedIn page.
  linkedinCompany: process.env.NEXT_PUBLIC_COMPANY_LINKEDIN || "",
  // Savanna's other venture, linked from her LinkedIn profile.
  ventures: [{ name: "Alliance Spine", url: "https://alliance-spine.com" }],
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
