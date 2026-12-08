import Link from "next/link";
import { LogoStacked } from "./Logo";
import { IconLinkedIn, IconMail, IconPhone, IconPin } from "./Icons";
import { audiences, specialties, ui } from "@/lib/content";
import { href, phoneHref, site, type Lang } from "@/lib/site";

export function Footer({ lang }: { lang: Lang }) {
  const es = lang === "es";
  const h = "mb-4 text-[11px] font-semibold uppercase tracking-[0.24em] text-teal-deep";
  return (
    <footer className="border-t border-line bg-[#f3eadf] text-ink-soft">
      <div className="container-x grid gap-10 py-16 md:grid-cols-12">
        <div className="md:col-span-4">
          <LogoStacked className="h-28 w-36" />
          <p className="mt-5 max-w-sm text-[15px] leading-relaxed">{ui.footer.blurb[lang]}</p>
          <ul className="mt-6 space-y-2 text-[14px]">
            <li className="flex items-center gap-2"><IconPin className="h-4 w-4 text-gold" /> {site.locations.join(" · ")}</li>
            {site.phone && site.phoneDisplay && <li><a href={phoneHref(site.phone)} className="flex items-center gap-2 hover:text-ink"><IconPhone className="h-4 w-4 text-gold" /> {site.phoneDisplay}</a></li>}
            {site.email && <li><a href={`mailto:${site.email}`} className="flex items-center gap-2 hover:text-ink"><IconMail className="h-4 w-4 text-gold" /> {site.email}</a></li>}
            {!site.phone && !site.email && <li className="text-[13px] italic text-muted">{ui.footer.pending[lang]}</li>}
            {site.owner.linkedin && <li><a href={site.owner.linkedin} target="_blank" rel="noopener" className="flex items-center gap-2 hover:text-ink"><IconLinkedIn className="h-4 w-4 text-[#0a66c2]" /> {ui.cta.linkedin[lang]}</a></li>}
          </ul>
        </div>
        <div className="md:col-span-3">
          <h2 className={h}>{ui.nav.specialties[lang]}</h2>
          <ul className="space-y-2.5 text-[14px]">
            {specialties.map((s) => <li key={s.slug}><Link className="hover:text-ink" href={href(lang, `/specialties/${s.slug}`)}>{s.name[lang]}</Link></li>)}
          </ul>
        </div>
        <div className="md:col-span-3">
          <h2 className={h}>{ui.nav.whoFor[lang]}</h2>
          <ul className="space-y-2.5 text-[14px]">
            {audiences.map((a) => <li key={a.key}><Link className="hover:text-ink" href={href(lang, a.path)}>{a.name[lang]}</Link></li>)}
          </ul>
        </div>
        <div className="md:col-span-2">
          <h2 className={h}>Premier</h2>
          <ul className="space-y-2.5 text-[14px]">
            <li><Link className="hover:text-ink" href={href(lang, "/about#discover")}>{ui.nav.discover[lang]}</Link></li>
            <li><Link className="hover:text-ink" href={href(lang, "/about")}>{ui.nav.about[lang]}</Link></li>
            <li><Link className="hover:text-ink" href={href(lang, "/faq")}>{ui.nav.faq[lang]}</Link></li>
            <li><Link className="hover:text-ink" href={href(lang, "/careers")}>{ui.nav.careers[lang]}</Link></li>
            <li><Link className="hover:text-ink" href={href(lang, "/contact")}>{ui.nav.contact[lang]}</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-ink/10">
        <div className="container-x flex flex-col gap-3 py-6 text-[12px] text-muted md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} {site.legalName}. {ui.footer.rights[lang]}</p>
          <p>{ui.footer.noPhi[lang]}</p>
          <div className="flex gap-4">
            <Link href={href(lang, "/privacy")} className="hover:text-ink">{ui.footer.privacy[lang]}</Link>
            <Link href="/portal" className="hover:text-ink" rel="nofollow">{es ? "Equipo" : "Team"}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
