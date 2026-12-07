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
            points="0,92 250,92 290,92 312,40 336,140 360,62 380,92 720,92"
            stroke="#2ab9bb"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ filter: "drop-shadow(0 0 8px rgba(42,185,187,.8))" }}
          />
        </svg>
        <svg viewBox="0 0 24 22" className="intro-heart absolute left-1/2 top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2">
          <path fill="#d92235" d="M12 21.2S3.4 15.9 1.3 10.6C-.4 5.9 2.6 1 7.3 1c2.2 0 3.7 1.1 4.7 2.7C13 2.1 14.5 1 16.7 1c4.7 0 7.7 4.9 6 9.6C20.6 15.9 12 21.2 12 21.2z" />
          <polyline points="0,10.6 9,10.6 11,5.2 12.4,15.8 14.1,8.9 15.4,10.6 24,10.6" fill="none" stroke="#040808" strokeWidth="1.15" />
        </svg>
      </div>
      <p className="intro-word mt-6 font-display text-2xl tracking-tight text-white">
        Premier <span className="text-[#2ab9bb]">Medical Supply</span>
      </p>
    </div>
  );
}

/** Runs before paint: enables JS-only styles and decides whether to show the intro. */
export const introScript = `(function(){var d=document.documentElement;d.classList.add('js');try{if(!sessionStorage.getItem('pms_intro')&&!matchMedia('(prefers-reduced-motion: reduce)').matches&&!/bot|crawl|spider|lighthouse/i.test(navigator.userAgent)){d.classList.add('intro');sessionStorage.setItem('pms_intro','1')}}catch(e){}})();`;
