"use client";
/**
 * First-party, cookie-less attribution. Stores a random per-tab session id and
 * the first-touch UTM/referrer in sessionStorage. Nothing personal is stored.
 */
export type Attribution = {
  session_id: string;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  referrer?: string;
  landing_page?: string;
};

const KEY = "pms_attr";

export function getAttribution(): Attribution {
  if (typeof window === "undefined") return { session_id: "" };
  try {
    const saved = sessionStorage.getItem(KEY);
    if (saved) return JSON.parse(saved);
  } catch {}
  const params = new URLSearchParams(window.location.search);
  let ref = "";
  try {
    const r = document.referrer ? new URL(document.referrer) : null;
    if (r && r.host !== window.location.host) ref = r.host;
  } catch {}
  const attr: Attribution = {
    session_id: crypto.randomUUID(),
    utm_source: params.get("utm_source") || undefined,
    utm_medium: params.get("utm_medium") || undefined,
    utm_campaign: params.get("utm_campaign") || undefined,
    referrer: ref || undefined,
    landing_page: window.location.pathname,
  };
  try {
    sessionStorage.setItem(KEY, JSON.stringify(attr));
  } catch {}
  return attr;
}

export function track(kind: "pageview" | "event", name?: string, extra: Record<string, string> = {}) {
  if (typeof window === "undefined") return;
  if (navigator.doNotTrack === "1" || (window as unknown as { globalPrivacyControl?: boolean }).globalPrivacyControl) return;
  const a = getAttribution();
  const body = JSON.stringify({
    kind,
    name,
    path: window.location.pathname,
    lang: document.documentElement.lang,
    session_id: a.session_id,
    referrer: a.referrer,
    utm_source: a.utm_source,
    utm_medium: a.utm_medium,
    utm_campaign: a.utm_campaign,
    ...extra,
  });
  try {
    if (navigator.sendBeacon) navigator.sendBeacon("/api/track", new Blob([body], { type: "application/json" }));
    else fetch("/api/track", { method: "POST", body, keepalive: true, headers: { "content-type": "application/json" } });
  } catch {}
}
