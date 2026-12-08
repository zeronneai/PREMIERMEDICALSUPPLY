import Image from "next/image";

/** Gold circle-and-cross mark from the Premier MedSource logo. */
export function Mark({ className = "h-9 w-9", shine = false }: { className?: string; shine?: boolean }) {
  return (
    <span className={`relative inline-block shrink-0 ${shine ? "mark-shine" : ""} ${className}`}>
      <Image src="/brand/medsource-mark.png" alt="" fill sizes="64px" className="object-contain" priority />
    </span>
  );
}

/** Horizontal lockup: mark + "PREMIER / MEDSOURCE" wordmark. */
export function Logo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const mark = size === "lg" ? "h-14 w-14" : size === "sm" ? "h-8 w-8" : "h-10 w-10";
  const word = size === "lg" ? "h-12 w-[160px]" : size === "sm" ? "h-7 w-[92px]" : "h-9 w-[118px]";
  return (
    <span className="inline-flex items-center gap-3">
      <Mark className={mark} shine />
      <span className={`relative ${word}`}>
        <Image src="/brand/medsource-wordmark.png" alt="Premier MedSource" fill sizes="180px" className="object-contain object-left" priority />
      </span>
    </span>
  );
}

/** Stacked lockup, as delivered by the client. */
export function LogoStacked({ className = "h-40 w-40" }: { className?: string }) {
  return (
    <span className={`relative inline-block ${className}`}>
      <Image src="/brand/medsource-logo.png" alt="Premier MedSource" fill sizes="320px" className="object-contain" />
    </span>
  );
}
