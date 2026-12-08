import type { MetadataRoute } from "next";
import { audiences, specialties } from "@/lib/content";
import { absolute, href } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    { p: "/", priority: 1 },
    ...audiences.map((a) => ({ p: a.path, priority: 0.9 })),
    { p: "/specialties", priority: 0.9 },
    ...specialties.map((s) => ({ p: `/specialties/${s.slug}`, priority: 0.8 })),
    { p: "/about", priority: 0.8 },
    { p: "/faq", priority: 0.7 },
    { p: "/careers", priority: 0.7 },
    { p: "/contact", priority: 0.7 },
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
