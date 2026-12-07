/**
 * Business facts used across the site, SEO and schema.org.
 * Items marked PLACEHOLDER must be confirmed with the client before launch.
 */
export const site = {
  name: "Premier Medical Supply",
  legalName: "Premier Medical Supply, LLC",
  tagline: {
    en: "Home medical equipment & premium incontinence supplies in El Paso",
    es: "Equipo médico para el hogar y productos premium para incontinencia en El Paso",
  },
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://www.premiermedicalsupplyep.com").replace(/\/$/, ""), // PLACEHOLDER domain
  phone: "+1-915-594-3333",
  phoneDisplay: "(915) 594-3333",
  phoneHref: "tel:+19155943333",
  smsHref: "sms:+19155943333",
  email: "info@premiermedicalsupplyep.com", // PLACEHOLDER
  // Public NPPES record (NPI 1467730366), DME & Medical Supplies supplier, enumerated 2011.
  npi: "1467730366",
  foundingYear: 2011,
  address: {
    street: "1545 Goodyear Dr, Ste D",
    city: "El Paso",
    region: "TX",
    postalCode: "79936",
    country: "US",
  },
  geo: { lat: 31.7739, lng: -106.3412 }, // approximate, PLACEHOLDER — confirm with Google Business Profile
  // PLACEHOLDER hours — confirm with client
  hours: [
    { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "09:00", closes: "17:00" },
  ],
  hoursLabel: { en: "Mon–Fri · 9:00 AM – 5:00 PM", es: "Lun–Vie · 9:00 AM – 5:00 PM" },
  social: {
    facebook: "https://www.facebook.com/", // PLACEHOLDER — paste the real page URL
  },
  owner: {
    name: "Savanna Gutierrez",
    linkedin: "https://www.linkedin.com/", // PLACEHOLDER — paste the real profile URL
  },
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=1545+Goodyear+Dr+Ste+D+El+Paso+TX+79936",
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
