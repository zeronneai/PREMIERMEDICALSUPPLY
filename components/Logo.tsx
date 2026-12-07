import { useId } from "react";

/** Heart + pulse mark recreated from the Premier Medical Supply logo. */
export function HeartMark({ className = "h-8 w-8" }: { className?: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 24 22" className={className} aria-hidden="true">
      <defs>
        <mask id={`m${id}`}>
          <rect width="24" height="22" fill="white" />
          <polyline
            points="0,10.6 9,10.6 11,5.2 12.4,15.8 14.1,8.9 15.4,10.6 24,10.6"
            fill="none"
            stroke="black"
            strokeWidth="1.15"
            strokeLinejoin="miter"
          />
        </mask>
      </defs>
      <path
        mask={`url(#m${id})`}
        fill="#b81c2b"
        d="M12 21.2S3.4 15.9 1.3 10.6C-.4 5.9 2.6 1 7.3 1c2.2 0 3.7 1.1 4.7 2.7C13 2.1 14.5 1 16.7 1c4.7 0 7.7 4.9 6 9.6C20.6 15.9 12 21.2 12 21.2z"
      />
    </svg>
  );
}

export function Logo({ tone = "dark", sub = true }: { tone?: "dark" | "light"; sub?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <HeartMark className="h-9 w-9 shrink-0" />
      <span className="leading-none">
        <span className={`block font-display text-[19px] font-semibold tracking-tight ${tone === "dark" ? "text-teal-deep" : "text-white"}`}>
          Premier Medical Supply
        </span>
        {sub && (
          <span className={`mt-1 block text-[10px] font-semibold uppercase tracking-[0.28em] ${tone === "dark" ? "text-ink-soft" : "text-white/70"}`}>
            Home Medical Equipment
          </span>
        )}
      </span>
    </span>
  );
}
