import { useId } from "react";

const ECG_IN = "0,10.6 9,10.6 11,5.2 12.4,15.8 14.1,8.9 15.4,10.6 24,10.6";
const HEART = "M12 21.2S3.4 15.9 1.3 10.6C-.4 5.9 2.6 1 7.3 1c2.2 0 3.7 1.1 4.7 2.7C13 2.1 14.5 1 16.7 1c4.7 0 7.7 4.9 6 9.6C20.6 15.9 12 21.2 12 21.2z";

/**
 * Heart with its ECG cut out, so the heartbeat line behind it shows through.
 * `mode` picks the CSS timing that matches the line passing through (see globals.css).
 */
export function PulseHeart({ className, mode }: { className?: string; mode: "intro" | "hero" }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 24 22" className={`pulse-heart pulse-${mode} ${className ?? ""}`} aria-hidden="true">
      <defs>
        <mask id={`ph${id}`}>
          <rect width="24" height="22" fill="white" />
          <polyline points={ECG_IN} fill="none" stroke="black" strokeWidth="1.2" />
        </mask>
      </defs>
      <path className="pulse-body" mask={`url(#ph${id})`} fill="#d92235" d={HEART} />
      <polyline className="pulse-ecg" points={ECG_IN} fill="none" stroke="#bff7f3" strokeWidth="1.2" strokeLinejoin="round" />
    </svg>
  );
}
