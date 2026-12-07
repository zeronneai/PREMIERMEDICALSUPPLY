"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireStaff } from "./portal";
import { addDays, elPasoToIso, EVENT_KINDS, REFERRER_KINDS } from "./crm";

const clean = (v: FormDataEntryValue | null, max = 500) => {
  const s = typeof v === "string" ? v.trim() : "";
  return s ? s.slice(0, max) : null;
};
const isUuid = (s: string | null): s is string => !!s && /^[0-9a-f-]{36}$/i.test(s);

async function staffOrThrow() {
  const ctx = await requireStaff();
  if (!ctx.staff?.active) throw new Error("Not authorized");
  return ctx;
}
const refresh = (leadId?: string | null) => {
  if (leadId) revalidatePath(`/portal/leads/${leadId}`);
  revalidatePath("/portal", "layout");
};

// ---------------- Calendar ----------------
export async function createEvent(form: FormData) {
  const { supabase, email } = await staffOrThrow();
  const title = clean(form.get("title"), 160);
  const kind = clean(form.get("kind"), 20) ?? "follow_up";
  const allDay = form.get("all_day") === "on";
  const date = clean(form.get("date"), 10);
  const time = clean(form.get("time"), 5);
  const starts = date ? elPasoToIso(allDay || !time ? `${date}T09:00` : `${date}T${time}`) : null;
  const leadId = clean(form.get("lead_id"), 36);
  if (!title || !starts) return;
  const ends = clean(form.get("end_time"), 5);
  await supabase.from("events").insert({
    title,
    kind: EVENT_KINDS.some((k) => k.key === kind) ? kind : "other",
    starts_at: starts,
    ends_at: !allDay && date && ends ? elPasoToIso(`${date}T${ends}`) : null,
    all_day: allDay,
    lead_id: isUuid(leadId) ? leadId : null,
    assigned_to: clean(form.get("assigned_to"), 160)?.toLowerCase() ?? null,
    location: clean(form.get("location"), 200),
    notes: clean(form.get("notes"), 2000),
    created_by: email,
  });
  if (isUuid(leadId)) {
    await supabase.from("lead_activities").insert({ lead_id: leadId, kind: "event", body: `Scheduled: ${title} (${date}${!allDay && time ? ` ${time}` : ""})`, author_email: email });
  }
  refresh(leadId);
}

export async function setEventStatus(id: string, status: "scheduled" | "done" | "canceled") {
  const { supabase } = await staffOrThrow();
  const { data } = await supabase.from("events").update({ status }).eq("id", id).select("lead_id").maybeSingle();
  refresh(data?.lead_id);
}

export async function deleteEvent(id: string) {
  const { supabase } = await staffOrThrow();
  const { data } = await supabase.from("events").delete().eq("id", id).select("lead_id").maybeSingle();
  refresh(data?.lead_id);
}

// ---------------- Refills ----------------
export async function saveRefill(leadId: string, form: FormData) {
  const { supabase, email } = await staffOrThrow();
  const next = clean(form.get("next_date"), 10);
  if (!next || !/^\d{4}-\d{2}-\d{2}$/.test(next)) return;
  const interval = Math.min(365, Math.max(1, Number(clean(form.get("interval_days"), 3) ?? 30) || 30));
  const reminder = Math.min(30, Math.max(0, Number(clean(form.get("reminder_days_before"), 2) ?? 3) || 0));
  const row = {
    lead_id: leadId,
    next_date: next,
    interval_days: interval,
    reminder_days_before: reminder,
    quantity: clean(form.get("quantity"), 200),
    notes: clean(form.get("notes"), 1000),
    products: form.getAll("products").filter((p): p is string => typeof p === "string").slice(0, 10),
    active: true,
  };
  const id = clean(form.get("id"), 36);
  if (isUuid(id)) await supabase.from("refill_plans").update(row).eq("id", id);
  else {
    await supabase.from("refill_plans").insert(row);
    await supabase.from("leads").update({ recurring: true }).eq("id", leadId);
    await supabase.from("lead_activities").insert({ lead_id: leadId, kind: "refill", body: `Refill plan every ${interval} days, next ${next}`, author_email: email });
  }
  refresh(leadId);
}

/** Marks the current refill as delivered and moves next_date forward one interval. */
export async function refillDelivered(id: string) {
  const { supabase, email } = await staffOrThrow();
  const { data: plan } = await supabase.from("refill_plans").select("lead_id, next_date, interval_days").eq("id", id).maybeSingle();
  if (!plan) return;
  const next = addDays(plan.next_date, plan.interval_days);
  await supabase.from("refill_plans").update({ next_date: next, last_reminded_at: null }).eq("id", id);
  await supabase.from("lead_activities").insert({ lead_id: plan.lead_id, kind: "refill", body: `Refill delivered (${plan.next_date}). Next: ${next}`, author_email: email });
  refresh(plan.lead_id);
}

export async function toggleRefill(id: string, active: boolean) {
  const { supabase } = await staffOrThrow();
  const { data } = await supabase.from("refill_plans").update({ active }).eq("id", id).select("lead_id").maybeSingle();
  refresh(data?.lead_id);
}

// ---------------- Documents ----------------
export async function seedDocuments(leadId: string) {
  const { supabase } = await staffOrThrow();
  await supabase.rpc("seed_lead_documents", { p_lead: leadId });
  refresh(leadId);
}

export async function setDocumentStatus(docId: number, leadId: string, status: string) {
  if (!["needed", "requested", "received", "not_needed"].includes(status)) return;
  const { supabase, email } = await staffOrThrow();
  const { data } = await supabase.from("lead_documents").update({ status, updated_at: new Date().toISOString(), updated_by: email }).eq("id", docId).select("name").maybeSingle();
  if (data) await supabase.from("lead_activities").insert({ lead_id: leadId, kind: "document", body: `${data.name}: ${status.replace("_", " ")}`, author_email: email });
  refresh(leadId);
}

export async function addDocument(leadId: string, form: FormData) {
  const { supabase } = await staffOrThrow();
  const name = clean(form.get("name"), 120);
  if (!name) return;
  await supabase.from("lead_documents").upsert({ lead_id: leadId, name }, { onConflict: "lead_id,name", ignoreDuplicates: true });
  refresh(leadId);
}

// ---------------- Referrers ----------------
function referrerRow(form: FormData) {
  const kind = clean(form.get("kind"), 20) ?? "clinic";
  return {
    name: clean(form.get("name"), 160),
    kind: kind in REFERRER_KINDS ? kind : "other",
    contact_name: clean(form.get("contact_name"), 120),
    phone: clean(form.get("phone"), 30),
    fax: clean(form.get("fax"), 30),
    email: clean(form.get("email"), 160)?.toLowerCase() ?? null,
    address: clean(form.get("address"), 240),
    notes: clean(form.get("notes"), 2000),
  };
}

export async function createReferrer(form: FormData) {
  const { supabase } = await staffOrThrow();
  const row = referrerRow(form);
  if (!row.name) return;
  const { data } = await supabase.from("referrers").insert(row).select("id").single();
  revalidatePath("/portal/referrers");
  if (data) redirect(`/portal/referrers/${data.id}`);
}

export async function updateReferrer(id: string, form: FormData) {
  const { supabase } = await staffOrThrow();
  const row = referrerRow(form);
  if (!row.name) return;
  await supabase.from("referrers").update({ ...row, active: form.get("active") === "on" }).eq("id", id);
  revalidatePath("/portal/referrers", "layout");
}

export async function setLeadReferrer(leadId: string, form: FormData) {
  const { supabase } = await staffOrThrow();
  const rid = clean(form.get("referrer_id"), 36);
  await supabase.from("leads").update({ referrer_id: isUuid(rid) ? rid : null }).eq("id", leadId);
  refresh(leadId);
}

// ---------------- Templates ----------------
export async function saveTemplate(form: FormData) {
  const { supabase } = await staffOrThrow();
  const name = clean(form.get("name"), 80);
  const body = clean(form.get("body"), 2000);
  if (!name || !body) return;
  const lang = clean(form.get("language"), 2) === "en" ? "en" : "es";
  const row = { name, body, language: lang, sort: Number(clean(form.get("sort"), 4) ?? 0) || 0, active: form.get("active") !== "off" };
  const id = Number(clean(form.get("id"), 10));
  if (id) await supabase.from("message_templates").update(row).eq("id", id);
  else await supabase.from("message_templates").insert(row);
  revalidatePath("/portal/templates");
}

export async function deleteTemplate(id: number) {
  const { supabase } = await staffOrThrow();
  await supabase.from("message_templates").delete().eq("id", id);
  revalidatePath("/portal/templates");
}

/** Timeline entry after a template is sent from the lead page. */
export async function logMessage(leadId: string, channel: "whatsapp" | "text" | "email", templateName: string) {
  const { supabase, email } = await staffOrThrow();
  await supabase.from("lead_activities").insert({ lead_id: leadId, kind: channel, body: `Sent template "${templateName.slice(0, 80)}"`, author_email: email });
  refresh(leadId);
}
