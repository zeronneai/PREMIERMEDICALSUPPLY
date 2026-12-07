import { PulseHeart } from "./PulseHeart";

/**
 * Full-screen intro: the heart beats while the heartbeat line draws through it.
 * Pure CSS (see globals.css). Shown once per session via the inline head script.
 */
export function Intro() {
  return (
    <div className="intro-overlay" aria-hidden="true">
      <div className="relative h-40 w-[min(92vw,720px)]">
        <svg viewBox="0 0 720 160" className="absolute inset-0 h-full w-full" fill="none">
          <polyline
            className="intro-line"
            pathLength={1000}
            points="0,78.5 150,78.5 172,30 196,128 218,52 234,78.5 720,78.5"
            stroke="#2ab9bb"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ filter: "drop-shadow(0 0 8px rgba(42,185,187,.8))" }}
          />
        </svg>
        <PulseHeart mode="intro" className="absolute left-1/2 top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2" />
      </div>
      <p className="intro-word mt-6 font-display text-2xl tracking-tight text-white">
        Premier <span className="text-[#2ab9bb]">Medical Supply</span>
      </p>
    </div>
  );
}

/** Runs before paint: enables JS-only styles and decides whether to show the intro. */
export const introScript = `(function(){var d=document.documentElement;d.classList.add('js');try{if(!sessionStorage.getItem('pms_intro')&&!matchMedia('(prefers-reduced-motion: reduce)').matches&&!/bot|crawl|spider|lighthouse/i.test(navigator.userAgent)){d.classList.add('intro');sessionStorage.setItem('pms_intro','1')}}catch(e){}})();`;
