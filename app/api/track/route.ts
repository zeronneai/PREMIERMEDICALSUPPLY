import { NextResponse, type NextRequest } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";

export const runtime = "nodejs";

const BOT = /bot|crawl|spider|slurp|preview|headless|lighthouse|pingdom|uptime/i;
const s = (v: unknown, max = 200) => (typeof v === "string" && v.trim() ? v.trim().slice(0, max) : null);

function device(ua: string) {
  if (/ipad|tablet|kindle|silk/i.test(ua)) return "tablet";
  if (/mobi|iphone|android/i.test(ua)) return "mobile";
  return "desktop";
}

export async function POST(req: NextRequest) {
  const ua = req.headers.get("user-agent") || "";
  if (!ua || BOT.test(ua)) return new NextResponse(null, { status: 204 });

  let body: Record<string, unknown> = {};
  try {
    body = JSON.parse(await req.text());
  } catch {
    return new NextResponse(null, { status: 204 });
  }
  const kind = body.kind === "event" ? "event" : "pageview";
  const path = s(body.path, 300);
  if (!path || path.startsWith("/portal")) return new NextResponse(null, { status: 204 });

  const supabase = createAdminClient();
  if (!supabase) return new NextResponse(null, { status: 204 });

  const decode = (v: string | null) => {
    if (!v) return null;
    try { return decodeURIComponent(v).slice(0, 80); } catch { return v.slice(0, 80); }
  };

  // Geo comes from Vercel's edge headers. The IP itself is never stored.
  await supabase.from("page_events").insert({
    kind,
    name: kind === "event" ? s(body.name, 60) : null,
    path,
    lang: body.lang === "es" ? "es" : "en",
    session_id: s(body.session_id, 64),
    referrer_host: s(body.referrer, 120),
    utm_source: s(body.utm_source, 100),
    utm_medium: s(body.utm_medium, 100),
    utm_campaign: s(body.utm_campaign, 100),
    device: device(ua),
    country: req.headers.get("x-vercel-ip-country"),
    region: req.headers.get("x-vercel-ip-country-region"),
    city: decode(req.headers.get("x-vercel-ip-city")),
  });
  return new NextResponse(null, { status: 204 });
}
