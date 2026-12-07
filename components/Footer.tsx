import Link from "next/link";
import { Logo } from "./Logo";
import { areas, categories, ui } from "@/lib/content";
import { href, site, type Lang } from "@/lib/site";

export function Footer({ lang }: { lang: Lang }) {
  const es = lang === "es";
  return (
    <footer className="border-t border-line bg-night text-white/80">
      <div className="container-x grid gap-10 py-16 md:grid-cols-12">
        <div className="md:col-span-4">
          <Logo tone="light" />
          <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-white/70">{ui.footer.blurb[lang]}</p>
          <div className="mt-6 space-y-1.5 text-[15px]">
            <a href={site.phoneHref} className="block font-semibold text-white hover:underline">{site.phoneDisplay}</a>
            <a href={site.mapsUrl} target="_blank" rel="noopener" className="block hover:text-white">
              {site.address.street}, {site.address.city}, {site.address.region} {site.address.postalCode}
            </a>
            <p>{site.hoursLabel[lang]}</p>
          </div>
        </div>
        <div className="md:col-span-3">
          <h2 className="mb-4 text-xs font-bold uppercase tracking-[0.16em] text-white">{ui.nav.products[lang]}</h2>
          <ul className="space-y-2.5 text-[15px]">
            {categories.map((c) => (
              <li key={c.slug}><Link className="hover:text-white" href={href(lang, `/products/${c.slug}`)}>{c.name[lang]}</Link></li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-2">
          <h2 className="mb-4 text-xs font-bold uppercase tracking-[0.16em] text-white">{es ? "Ayuda" : "Help"}</h2>
          <ul className="space-y-2.5 text-[15px]">
            <li><Link className="hover:text-white" href={href(lang, "/request")}>{ui.nav.request[lang]}</Link></li>
            <li><Link className="hover:text-white" href={href(lang, "/insurance")}>{ui.nav.insurance[lang]}</Link></li>
            <li><Link className="hover:text-white" href={href(lang, "/faq")}>{ui.nav.faq[lang]}</Link></li>
            <li><Link className="hover:text-white" href={href(lang, "/guides")}>{ui.nav.guides[lang]}</Link></li>
            <li><Link className="hover:text-white" href={href(lang, "/referrals")}>{ui.nav.referrals[lang]}</Link></li>
            <li><Link className="hover:text-white" href={href(lang, "/about")}>{ui.nav.about[lang]}</Link></li>
          </ul>
        </div>
        <div className="md:col-span-3">
          <h2 className="mb-4 text-xs font-bold uppercase tracking-[0.16em] text-white">{ui.nav.areas[lang]}</h2>
          <ul className="grid grid-cols-2 gap-2.5 text-[15px]">
            {areas.map((a) => (
              <li key={a.slug}><Link className="hover:text-white" href={href(lang, `/service-areas/${a.slug}`)}>{a.name}</Link></li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-3 py-6 text-[13px] text-white/55 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} {site.legalName}. {ui.footer.rights[lang]} · NPI {site.npi}</p>
          <p className="max-w-xl">{ui.footer.disclaimer[lang]}</p>
          <div className="flex gap-4">
            <Link href={href(lang, "/privacy")} className="hover:text-white">{ui.footer.privacy[lang]}</Link>
            <Link href="/portal" className="hover:text-white" rel="nofollow">Staff</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
