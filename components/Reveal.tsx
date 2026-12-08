"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

/** Adds .in to every .reveal element as it scrolls into view, and feeds the card glow. */
export function RevealObserver() {
  const pathname = usePathname();
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>(".reveal:not(.in)"));
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    els.forEach((el) => io.observe(el));
    const move = (ev: PointerEvent) => {
      const card = (ev.target as HTMLElement)?.closest?.<HTMLElement>(".glow-card");
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${ev.clientX - r.left}px`);
      card.style.setProperty("--my", `${ev.clientY - r.top}px`);
    };
    document.addEventListener("pointermove", move, { passive: true });
    // Open an FAQ answer when its #id is in the URL.
    const openHash = () => {
      const el = window.location.hash ? document.getElementById(decodeURIComponent(window.location.hash.slice(1))) : null;
      if (el instanceof HTMLDetailsElement) { el.open = true; setTimeout(() => el.scrollIntoView({ block: "center", behavior: "smooth" }), 80); }
    };
    openHash();
    window.addEventListener("hashchange", openHash);
    return () => { io.disconnect(); document.removeEventListener("pointermove", move); window.removeEventListener("hashchange", openHash); };
  }, [pathname]);
  return null;
}
