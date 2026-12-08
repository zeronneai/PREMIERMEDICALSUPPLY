import { NextResponse, type NextRequest } from "next/server";
import { AUDIENCE_LIST, requireStaff, STATUSES, TYPES } from "@/lib/portal";

const COLS = ["reference", "created_at", "audience", "type", "specialties", "status", "priority", "full_name", "job_title", "organization", "email", "phone", "product_interest", "case_date", "city", "experience", "linkedin_url", "language", "assigned_to", "next_follow_up", "estimated_value", "source", "utm_source", "utm_medium", "utm_campaign", "referrer", "landing_page"];

const esc = (v: unknown) => {
  if (v == null) return "";
  let s = Array.isArray(v) ? v.join("; ") : String(v);
  if (/^[=+\-@]/.test(s)) s = `'${s}`; // spreadsheet formula injection guard
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

export async function GET(req: NextRequest) {
  const { supabase, staff } = await requireStaff();
  if (!staff?.active) return new NextResponse("Forbidden", { status: 403 });
  const sp = req.nextUrl.searchParams;
  let q = supabase.from("leads").select(COLS.join(",")).order("created_at", { ascending: false }).limit(5000);
  const status = sp.get("status");
  const type = sp.get("type");
  if (status && STATUSES.some((s) => s.key === status)) q = q.eq("status", status);
  if (type && TYPES[type]) q = q.eq("type", type);
  const audience = sp.get("audience");
  const specialty = sp.get("specialty");
  if (audience && AUDIENCE_LIST.some((a) => a.key === audience)) q = q.eq("audience", audience);
  if (specialty && /^[a-z-]{2,40}$/.test(specialty)) q = q.contains("specialties", [specialty]);
  const { data, error } = await q;
  if (error) return new NextResponse(error.message, { status: 500 });
  const csv = [COLS.join(","), ...((data ?? []) as unknown as Record<string, unknown>[]).map((r) => COLS.map((c) => esc(r[c])).join(","))].join("\n");
  return new NextResponse(csv, {
    headers: {
      "content-type": "text/csv; charset=utf-8",
      "content-disposition": `attachment; filename="premier-requests-${new Date().toISOString().slice(0, 10)}.csv"`,
      "cache-control": "no-store",
    },
  });
}
