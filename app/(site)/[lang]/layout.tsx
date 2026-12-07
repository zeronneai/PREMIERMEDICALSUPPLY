import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { fraunces, figtree } from "@/lib/fonts";
import "../../globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Analytics } from "@/components/Analytics";
import { Analytics as VercelAnalytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { JsonLd } from "@/components/JsonLd";
import { IconPhone } from "@/components/Icons";
import { Intro, introScript } from "@/components/Intro";
import { RevealObserver } from "@/components/Reveal";
import { localBusinessSchema } from "@/lib/seo";
import { ui } from "@/lib/content";
import { href, langs, site, type Lang } from "@/lib/site";


export const dynamicParams = false;
export function generateStaticParams() {
  return langs.map((lang) => ({ lang }));
}

export const viewport: Viewport = { themeColor: "#060b0b", colorScheme: "dark" };

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = (await params) as { lang: Lang };
  return {
    metadataBase: new URL(site.url),
    title: { default: `${site.name} | ${site.tagline[lang]}`, template: `%s | ${site.name}` },
    description: site.tagline[lang],
    applicationName: site.name,
    verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
      ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
      : undefined,
    formatDetection: { telephone: true },
  };
}

export default async function SiteLayout({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  const { lang: raw } = await params;
  if (!langs.includes(raw as Lang)) notFound();
  const lang = raw as Lang;
  return (
    <html lang={lang} className={`site-dark ${fraunces.variable} ${figtree.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
      </head>
      <body>
        <Intro />
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-surface focus:px-4 focus:py-2">
          {lang === "es" ? "Saltar al contenido" : "Skip to content"}
        </a>
        <JsonLd data={localBusinessSchema(lang)} />
        <Header lang={lang} />
        <main id="main" className="pb-20 md:pb-0">{children}</main>
        <Footer lang={lang} />
        {/* Mobile action bar: the two actions that matter most */}
        <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-line bg-cream/95 p-2.5 backdrop-blur md:hidden">
          <a href={site.phoneHref} className="btn-teal !py-3"><IconPhone className="h-5 w-5" />{ui.nav.call[lang]}</a>
          <Link href={href(lang, "/request")} className="btn-primary !py-3">{ui.nav.request[lang]}</Link>
        </div>
        <Analytics />
        <RevealObserver />
        <VercelAnalytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
