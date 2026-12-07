import type { MetadataRoute } from "next";
import { areas, categories, guides } from "@/lib/content";
import { absolute, href } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    { p: "/", priority: 1 },
    { p: "/products", priority: 0.9 },
    ...categories.map((c) => ({ p: `/products/${c.slug}`, priority: 0.9 })),
    { p: "/request", priority: 0.8 },
    { p: "/insurance", priority: 0.8 },
    { p: "/faq", priority: 0.7 },
    { p: "/about", priority: 0.6 },
    { p: "/contact", priority: 0.7 },
    { p: "/referrals", priority: 0.6 },
    { p: "/guides", priority: 0.6 },
    ...guides.map((g) => ({ p: `/guides/${g.slug}`, priority: 0.6 })),
    { p: "/service-areas", priority: 0.7 },
    ...areas.map((a) => ({ p: `/service-areas/${a.slug}`, priority: 0.7 })),
    { p: "/privacy", priority: 0.2 },
  ];
  const now = new Date();
  return paths.flatMap(({ p, priority }) =>
    (["en", "es"] as const).map((lang) => ({
      url: absolute(href(lang, p)),
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: lang === "en" ? priority : Math.max(0.1, priority - 0.1),
      alternates: { languages: { "en-US": absolute(href("en", p)), "es-US": absolute(href("es", p)) } },
    }))
  );
}
