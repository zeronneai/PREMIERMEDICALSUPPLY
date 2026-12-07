import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { addDays, eventKind, timeLabel } from "@/lib/crm";
import { todayElPaso } from "@/lib/portal";
import { layout, mailConfigured, sendMail, teamInbox } from "@/lib/server/mail";
import { site } from "@/lib/site";
import { vercelBreakdown, vercelConfigured, vercelTotals } from "@/lib/server/vercel";

/**
 * Daily job (vercel.json → 14:00 UTC ≈ 7–8 AM El Paso).
 * One e-mail to the team: new leads, uncontacted, follow-ups, today's calendar and refills coming up.
 * References only, no health details.
 */
export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || req.headers.get("authorization") !== `Bearer ${secret}`) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const db = createAdminClient();
  const to = teamInbox();
  if (!db || !to || !mailConfigured()) return NextResponse.json({ ok: false, error: "not_configured" }, { status: 503 });

  const today = todayElPaso();
  const yesterday = addDays(today, -1);
  const [{ data: newLeads }, { data: waiting }, { data: follow }, { data: events }, { data: refills }] = await Promise.all([
    db.from("leads").select("id, reference, type").gte("created_at", `${yesterday}T06:00:00Z`).lt("created_at", `${today}T06:00:00Z`),
    db.from("leads").select("id, reference, created_at").eq("status", "new").order("created_at").limit(50),
    db.from("leads").select("id, reference").lte("next_follow_up", today).not("status", "in", "(delivered,lost)").limit(50),
    db.from("events").select("id, title, kind, starts_at, all_day, assigned_to, leads(reference)").eq("status", "scheduled").gte("starts_at", `${today}T06:00:00Z`).lt("starts_at", `${addDays(today, 1)}T06:00:00Z`).order("starts_at"),
    db.from("refill_plans").select("id, next_date, reminder_days_before, last_reminded_at, leads(id, reference)").eq("active", true).lte("next_date", addDays(today, 30)).order("next_date"),
  ]);

  // Website traffic: Vercel Analytics when connected, otherwise the portal's own page_events.
  const dayStart = `${yesterday}T06:00:00Z`, dayEnd = `${today}T06:00:00Z`, weekStart = `${addDays(today, -7)}T06:00:00Z`;
  let traffic = "";
  if (vercelConfigured()) {
    const [yd, wk, top] = await Promise.all([vercelTotals(dayStart, dayEnd), vercelTotals(weekStart, dayEnd), vercelBreakdown("requestPath", 7, 5)]);
    if (yd) {
      traffic =
        `<p style="margin:0;font-size:14px;line-height:1.7">Ayer: <b>${yd.visitors}</b> visitantes, ${yd.pageviews} páginas vistas.` +
        (wk ? `<br>Últimos 7 días: <b>${wk.visitors}</b> visitantes, ${wk.pageviews} páginas vistas.` : "") +
        `</p>` +
        (top?.length ? `<p style="margin:8px 0 0;font-size:13px;color:#5d6e6c">Páginas más vistas (7 días): ${top.slice(0, 5).map((t) => `${t.label.replace(/[<>]/g, "")} (${t.total})`).join(", ")}</p>` : "");
    }
  }
  if (!traffic) {
    const [{ count: views }, { data: sess }, { data: calls }] = await Promise.all([
      db.from("page_events").select("id", { count: "exact", head: true }).eq("kind", "pageview").gte("created_at", dayStart).lt("created_at", dayEnd),
      db.from("page_events").select("session_id").eq("kind", "pageview").gte("created_at", dayStart).lt("created_at", dayEnd).limit(5000),
      db.from("page_events").select("id").eq("kind", "event").eq("name", "call_click").gte("created_at", dayStart).lt("created_at", dayEnd).limit(1000),
    ]);
    const visits = new Set((sess ?? []).map((x) => x.session_id).filter(Boolean)).size;
    traffic = `<p style="margin:0;font-size:14px;line-height:1.7">Ayer: <b>${visits}</b> visitas, ${views ?? 0} páginas vistas, ${calls?.length ?? 0} toques en “Llamar”.</p>`;
  }

  type RefillRow = { id: string; next_date: string; reminder_days_before: number; last_reminded_at: string | null; leads: { id: string; reference: string } | null };
  const due = ((refills ?? []) as unknown as RefillRow[]).filter((r) => addDays(r.next_date, -r.reminder_days_before) <= today);
  const fresh = due.filter((r) => !r.last_reminded_at);

  const portal = (path: string) => `${site.url}${path}`;
  const link = (id: string, ref: string) => `<a href="${portal(`/portal/leads/${id}`)}" style="color:#11878a">${ref}</a>`;
  const section = (title: string, items: string[]) =>
    `<h2 style="margin:22px 0 8px;font-size:15px;color:#073f42">${title} (${items.length})</h2>` +
    (items.length ? `<ul style="margin:0;padding-left:18px;font-size:14px;line-height:1.7">${items.map((i) => `<li>${i}</li>`).join("")}</ul>` : `<p style="margin:0;font-size:14px;color:#5d6e6c">Nada por hoy.</p>`);

  type Ev = { id: string; title: string; kind: string; starts_at: string; all_day: boolean; assigned_to: string | null; leads: { reference: string } | null };
  const body =
    `<h2 style="margin:4px 0 8px;font-size:15px;color:#073f42">Visitas al sitio</h2>${traffic}` +
    section("Leads nuevos de ayer", (newLeads ?? []).map((l) => link(l.id, l.reference))) +
    section("Sin contactar todavía", (waiting ?? []).map((l) => `${link(l.id, l.reference)} · desde ${String(l.created_at).slice(0, 10)}`)) +
    section("Seguimientos para hoy o atrasados", (follow ?? []).map((l) => link(l.id, l.reference))) +
    section("Agenda de hoy", ((events ?? []) as unknown as Ev[]).map((e) => `${e.all_day ? "Todo el día" : timeLabel(e.starts_at)} · ${eventKind(e.kind).label}${e.leads ? ` · ${e.leads.reference}` : ` · ${e.title.replace(/[<>]/g, "")}`}${e.assigned_to ? ` · ${e.assigned_to.split("@")[0]}` : ""}`)) +
    section("Resurtidos próximos", due.map((r) => `${r.leads ? link(r.leads.id, r.leads.reference) : "—"} · ${r.next_date}${r.next_date < today ? " <b style=\"color:#b81c2b\">(atrasado)</b>" : ""}`)) +
    `<p style="margin:24px 0 0"><a href="${portal("/portal")}" style="display:inline-block;background:#11878a;color:#fff;text-decoration:none;padding:12px 20px;border-radius:999px;font-weight:bold">Abrir el portal</a></p>`;

  const total = (newLeads?.length ?? 0) + (waiting?.length ?? 0) + (follow?.length ?? 0) + (events?.length ?? 0) + due.length;
  const sent = await sendMail([{ to, subject: `Resumen del día ${today} · ${newLeads?.length ?? 0} nuevos, ${due.length} resurtidos`, html: layout(`Buenos días, este es el resumen de hoy`, body), text: `Resumen ${today}: ${portal("/portal")}` }]);
  if (sent && fresh.length) await db.from("refill_plans").update({ last_reminded_at: new Date().toISOString() }).in("id", fresh.map((r) => r.id));
  return NextResponse.json({ ok: true, sent, total });
}
