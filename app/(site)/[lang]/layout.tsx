import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { display, sans } from "@/lib/fonts";
import "../../globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Analytics } from "@/components/Analytics";
import { Analytics as VercelAnalytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { JsonLd } from "@/components/JsonLd";
import { RevealObserver } from "@/components/Reveal";
import { Overlays } from "@/components/Overlays";
import { OpenDiscover, OpenInquiry } from "@/components/Triggers";
import { organizationSchema } from "@/lib/seo";
import { ui } from "@/lib/content";
import { langs, site, type Lang } from "@/lib/site";

export const dynamicParams = false;
export function generateStaticParams() {
  return langs.map((lang) => ({ lang }));
}

export const viewport: Viewport = { themeColor: "#13110f", colorScheme: "light" };

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = (await params) as { lang: Lang };
  return {
    metadataBase: new URL(site.url),
    title: { default: `${site.name} | ${site.tagline[lang]}`, template: `%s | ${site.name}` },
    description: site.tagline[lang],
    applicationName: site.name,
    openGraph: { images: [{ url: "/brand/medsource-logo.png", width: 900, height: 696, alt: site.name }] },
    verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION } : undefined,
  };
}

const jsFlag = `(function(){var d=document.documentElement;d.classList.add('js');try{if(sessionStorage.getItem('pm_intro')||matchMedia('(prefers-reduced-motion: reduce)').matches){d.classList.add('intro-seen')}else{sessionStorage.setItem('pm_intro','1');d.setAttribute('data-intro','1');setTimeout(function(){d.removeAttribute('data-intro')},4000)}}catch(e){d.classList.add('intro-seen')}})()`;

export default async function SiteLayout({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  const { lang: raw } = await params;
  if (!langs.includes(raw as Lang)) notFound();
  const lang = raw as Lang;
  return (
    <html lang={lang} className={`${display.variable} ${sans.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: jsFlag }} />
      </head>
      <body>
        {/* Intro: the gold mark and wordmark, then the curtain lifts (first visit per session) */}
        <div className="intro" aria-hidden>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/medsource-mark.png" alt="" className="intro-mark" />
          <span className="intro-line" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/medsource-wordmark.png" alt="" className="intro-word object-contain" />
        </div>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-surface focus:px-4 focus:py-2">
          {lang === "es" ? "Saltar al contenido" : "Skip to content"}
        </a>
        <JsonLd data={organizationSchema(lang)} />
        <Header lang={lang} />
        <main id="main" className="pb-20 md:pb-0">{children}</main>
        <Footer lang={lang} />
        {/* Mobile action bar */}
        <div className="on-dark fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-white/10 bg-[#13110f]/90 p-2.5 backdrop-blur-xl pb-[max(.625rem,env(safe-area-inset-bottom))] md:hidden">
          <OpenDiscover className="btn-ghost !py-3">{ui.nav.discover[lang]}</OpenDiscover>
          <OpenInquiry className="btn-primary !py-3">{ui.nav.contact[lang]}</OpenInquiry>
        </div>
        <Overlays lang={lang} />
        <Analytics />
        <RevealObserver />
        <VercelAnalytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
