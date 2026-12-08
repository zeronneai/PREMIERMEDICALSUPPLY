import { NextResponse, type NextRequest } from "next/server";
import { after } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { parseLead } from "@/lib/server/validate";
import { leadEmails, sendMail } from "@/lib/server/mail";

export const runtime = "nodejs";

// Very small in-memory throttle per instance (best effort; add Vercel WAF / Turnstile for more).
const hits = new Map<string, { n: number; t: number }>();
function throttled(key: string) {
  const now = Date.now();
  const h = hits.get(key);
  if (!h || now - h.t > 10 * 60_000) {
    hits.set(key, { n: 1, t: now });
    return false;
  }
  h.n += 1;
  return h.n > 8;
}

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  // Honeypot: pretend success so bots don't retry.
  if (typeof body.company_website === "string" && body.company_website.trim()) {
    return NextResponse.json({ ok: true, reference: "" });
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (throttled(ip)) return NextResponse.json({ ok: false, error: "rate_limited" }, { status: 429 });

  const { errors, row } = parseLead(body);
  if (errors.length) return NextResponse.json({ ok: false, error: "invalid", fields: errors }, { status: 422 });

  const supabase = createAdminClient();
  if (!supabase) {
    console.error("[leads] Supabase is not configured (NEXT_PUBLIC_SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY)");
    return NextResponse.json({ ok: false, error: "not_configured" }, { status: 503 });
  }

  const { data, error } = await supabase.from("leads").insert(row).select("id, reference").single();
  if (error || !data) {
    console.error("[leads] insert failed", error?.message);
    return NextResponse.json({ ok: false, error: "db_error" }, { status: 500 });
  }

  after(() => sendMail(leadEmails({ reference: data.reference, type: row.type, audience: row.audience, specialties: row.specialties, language: row.language, full_name: row.full_name, email: row.email, organization: row.organization, case_date: row.case_date })));
  return NextResponse.json({ ok: true, reference: data.reference });
}
