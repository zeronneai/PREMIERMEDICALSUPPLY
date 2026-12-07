import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";
import { addDays } from "@/lib/crm";
import { todayElPaso } from "@/lib/portal";

/**
 * De-identified text snapshot of the CRM for the assistant.
 * NO names, phones, e-mails, messages or insurance plans — only references and business fields.
 */
export async function buildSnapshot(supabase: SupabaseClient) {
  const today = todayElPaso();
  const since = addDays(today, -90);
  const [{ data: leads }, { data: events }, { data: refills }, { data: traffic }, { data: sources }, { data: pages }, { data: clicks }, { data: refs }] = await Promise.all([
    supabase.from("leads").select("reference, created_at, type, status, priority, assigned_to, next_follow_up, estimated_value, recurring, products, payment_preference, language, zip, source, utm_source, utm_campaign, referrer_id, lost_reason, tags").gte("created_at", `${since}T00:00:00Z`).order("created_at", { ascending: false }).limit(600),
    supabase.from("events").select("kind, status, starts_at, assigned_to, leads(reference)").gte("starts_at", `${addDays(today, -30)}T00:00:00Z`).lte("starts_at", `${addDays(today, 60)}T00:00:00Z`).order("starts_at").limit(300),
    supabase.from("refill_plans").select("next_date, interval_days, active, leads(reference)").limit(500),
    supabase.rpc("portal_traffic_daily", { p_days: 30 }),
    supabase.rpc("portal_breakdown", { p_dimension: "referrer_host", p_days: 30, p_limit: 10 }),
    supabase.rpc("portal_breakdown", { p_dimension: "path", p_days: 30, p_limit: 10 }),
    supabase.rpc("portal_event_counts", { p_days: 30 }),
    supabase.from("referrers").select("id, name, kind"),
  ]);
  const refName = new Map((refs ?? []).map((r) => [r.id, `${r.name} (${r.kind})`]));
  const csv = (rows: Record<string, unknown>[] | null) => {
    if (!rows?.length) return "(none)";
    const cols = Object.keys(rows[0]);
    return [cols.join(","), ...rows.map((r) => cols.map((c) => {
      const v = r[c];
      const s = Array.isArray(v) ? v.join("|") : v && typeof v === "object" ? JSON.stringify(v) : String(v ?? "");
      return s.includes(",") ? `"${s.replace(/"/g, "'")}"` : s;
    }).join(","))].join("\n");
  };
  const leadRows = (leads ?? []).map((l) => ({ ...l, created_at: String(l.created_at).slice(0, 10), referrer_id: undefined, referrer: l.referrer_id ? refName.get(l.referrer_id) ?? "" : "" }));
  leadRows.forEach((r) => delete (r as Record<string, unknown>).referrer_id);

  return `Today (El Paso): ${today}

## Leads, last 90 days (${leadRows.length})
${csv(leadRows)}

## Calendar, last 30 days to next 60 days
${csv((events ?? []) as unknown as Record<string, unknown>[])}

## Refill plans
${csv((refills ?? []) as unknown as Record<string, unknown>[])}

## Website traffic per day, last 30 days
${csv(traffic as Record<string, unknown>[] | null)}

## Top traffic sources, 30 days
${csv(sources as Record<string, unknown>[] | null)}

## Top pages, 30 days
${csv(pages as Record<string, unknown>[] | null)}

## Click events (call/text/email/directions/lead_submit), 30 days
${csv(clicks as Record<string, unknown>[] | null)}`;
}
