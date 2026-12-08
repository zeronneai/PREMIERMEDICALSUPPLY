"use client";
import { useEffect, useRef, useState } from "react";

/**
 * Calm modal shell: blurred ivory backdrop, panel that scales and rises in,
 * Esc / backdrop to close, body scroll locked, focus moved inside.
 */
export function Sheet({
  open, onClose, label, children, className = "", position = "center",
}: { open: boolean; onClose: () => void; label: string; children: React.ReactNode; className?: string; position?: "center" | "top" }) {
  const [mounted, setMounted] = useState(open);
  const [shown, setShown] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  useEffect(() => {
    if (open) {
      setMounted(true);
      const id = requestAnimationFrame(() => requestAnimationFrame(() => setShown(true)));
      return () => cancelAnimationFrame(id);
    }
    setShown(false);
    const t = setTimeout(() => setMounted(false), 380);
    return () => clearTimeout(t);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    const prevFocus = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeRef.current();
      if (e.key === "Tab" && panel.current) {
        const f = panel.current.querySelectorAll<HTMLElement>('a[href],button:not([disabled]),input,select,textarea,[tabindex]:not([tabindex="-1"])');
        if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener("keydown", onKey);
    const t = setTimeout(() => {
      const auto = panel.current?.querySelector<HTMLElement>("[data-autofocus]");
      (auto ?? panel.current)?.focus({ preventScroll: true });
    }, 60);
    return () => {
      clearTimeout(t);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
      prevFocus?.focus?.({ preventScroll: true });
    };
  }, [open]);

  if (!mounted) return null;
  return (
    <div className={`fixed inset-0 z-[80] flex justify-center ${position === "top" ? "items-start px-4 pt-[12vh]" : "items-end sm:items-center sm:p-6"}`} role="dialog" aria-modal="true" aria-label={label}>
      <div
        className={`absolute inset-0 bg-[#2a2420]/20 backdrop-blur-[14px] transition-opacity duration-500 ${shown ? "opacity-100" : "opacity-0"}`}
        onClick={onClose}
        aria-hidden
      />
      <div
        ref={panel}
        tabIndex={-1}
        className={`sheet-panel relative w-full outline-none transition-[opacity,transform] duration-500 ease-[cubic-bezier(.16,1,.3,1)] ${shown ? "translate-y-0 scale-100 opacity-100" : "translate-y-8 scale-[.97] opacity-0"} ${className}`}
      >
        {children}
      </div>
    </div>
  );
}

export function CloseButton({ onClick, label }: { onClick: () => void; label: string }) {
  return (
    <button type="button" onClick={onClick} aria-label={label} className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-ink/[.05] text-ink-soft transition hover:rotate-90 hover:bg-ink/10 hover:text-ink">
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
    </button>
  );
}
