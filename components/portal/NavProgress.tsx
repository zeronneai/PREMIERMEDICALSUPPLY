"use client";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";

/**
 * Feedback for every click in the portal:
 * - a thin progress bar at the top while a page is loading;
 * - submit buttons show a spinner (data-pending) until the page updates after a save.
 */
export function NavProgress() {
  const path = usePathname();
  const search = useSearchParams();
  const [state, setState] = useState<"idle" | "loading" | "done">("idle");
  const timers = useRef<number[]>([]);
  const pendingBtn = useRef<HTMLElement | null>(null);

  const clear = () => { timers.current.forEach(clearTimeout); timers.current = []; };
  const finish = () => {
    clear();
    pendingBtn.current?.removeAttribute("data-pending");
    pendingBtn.current = null;
    setState((s) => (s === "loading" ? "done" : s));
    timers.current.push(window.setTimeout(() => setState("idle"), 450));
  };
  const start = () => {
    clear();
    setState("loading");
    timers.current.push(window.setTimeout(finish, 15000)); // never spin forever
  };

  // Route finished changing
  useEffect(() => { finish(); }, [path, search]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as HTMLElement).closest("a");
      if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || !url.pathname.startsWith("/portal") || url.pathname.endsWith("/export")) return;
      if (url.pathname === location.pathname && url.search === location.search) return;
      start();
    };
    const onSubmit = (e: SubmitEvent) => {
      const form = e.target as HTMLFormElement;
      if (form.method === "get") { start(); return; }
      const btn = (e.submitter as HTMLElement | null) ?? form.querySelector<HTMLElement>("button:not([type=button])");
      if (btn) { btn.setAttribute("data-pending", ""); pendingBtn.current = btn; }
      start();
      // A server action re-renders the page: finish shortly after the DOM changes.
      const main = document.querySelector("main") ?? document.body;
      const obs = new MutationObserver(() => { obs.disconnect(); timers.current.push(window.setTimeout(finish, 150)); });
      window.setTimeout(() => obs.observe(main, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ["value", "class"] }), 50);
      timers.current.push(window.setTimeout(() => obs.disconnect(), 15000));
    };
    document.addEventListener("click", onClick, true);
    document.addEventListener("submit", onSubmit, true);
    return () => { document.removeEventListener("click", onClick, true); document.removeEventListener("submit", onSubmit, true); };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[3px]">
      <div
        className={`h-full bg-gradient-to-r from-teal via-teal-deep to-heart shadow-[0_0_10px_rgba(42,185,187,.7)] ${
          state === "loading" ? "nav-progress-run" : state === "done" ? "nav-progress-done" : "opacity-0"
        }`}
      />
    </div>
  );
}
