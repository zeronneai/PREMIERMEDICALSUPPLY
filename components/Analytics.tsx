"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { track } from "@/lib/attribution";

/** Sends a page view on every route change and logs call / text clicks. */
export function Analytics() {
  const pathname = usePathname();
  useEffect(() => {
    track("pageview");
  }, [pathname]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement)?.closest?.("a");
      if (!a) return;
      const h = a.getAttribute("href") || "";
      if (h.startsWith("tel:")) track("event", "call_click");
      else if (h.startsWith("sms:")) track("event", "text_click");
      else if (h.startsWith("mailto:")) track("event", "email_click");
      else if (h.includes("linkedin.com")) track("event", "linkedin_click");
      else if (h.includes("#discover")) track("event", "discover_click");
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}
