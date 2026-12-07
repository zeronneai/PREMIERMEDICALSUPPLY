import Link from "next/link";
import { addDocument, createEvent, deleteEvent, refillDelivered, saveRefill, seedDocuments, setDocumentStatus, setEventStatus, setLeadReferrer, toggleRefill } from "@/lib/crm-actions";
import { DOC_STATUSES, EVENT_KINDS, eventKind, REFERRER_KINDS, timeLabel, type CalEvent, type RefillPlan, type Referrer } from "@/lib/crm";
import { categories } from "@/lib/content";
import { todayElPaso } from "@/lib/portal";

type Doc = { id: number; name: string; status: string; updated_by: string | null };

export function DocumentsCard({ leadId, docs }: { leadId: string; docs: Doc[] }) {
  const done = docs.filter((d) => d.status === "received" || d.status === "not_needed").length;
  return (
    <div className="card p-5">
      <div className="flex items-center justify-between">
        <p className="font-semibold">Documents</p>
        {docs.length > 0 && <span className="text-xs font-semibold text-muted">{done}/{docs.length} ready</span>}
      </div>
      {docs.length === 0 ? (
        <form action={seedDocuments.bind(null, leadId)} className="mt-3">
          <p className="text-sm text-ink-soft">Track what&apos;s needed before ordering (Rx, eligibility, prior auth…). Only the status is stored here, not the files.</p>
          <button className="btn-ghost mt-3 !py-2">Start checklist</button>
        </form>
      ) : (
        <ul className="mt-3 divide-y divide-line">
          {docs.map((d) => (
            <li key={d.id} className="flex flex-wrap items-center justify-between gap-2 py-2.5">
              <span className={`text-sm ${d.status === "not_needed" ? "text-muted line-through" : "text-ink"}`}>{d.name}</span>
              <span className="flex gap-1">
                {DOC_STATUSES.map((s) => (
                  <form key={s.key} action={setDocumentStatus.bind(null, d.id, leadId, s.key)}>
                    <button className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ring-1 ring-line ${d.status === s.key ? s.cls + " ring-transparent" : "text-muted hover:bg-cream"}`}>{s.label}</button>
                  </form>
                ))}
              </span>
            </li>
          ))}
        </ul>
      )}
      {docs.length > 0 && (
        <form action={addDocument.bind(null, leadId)} className="mt-3 flex gap-2">
          <input name="name" placeholder="Add item…" className="field !py-2 text-sm" />
          <button className="btn-ghost !py-2">Add</button>
        </form>
      )}
    </div>
  );
}

export function ScheduleCard({ leadId, events, staff }: { leadId: string; events: CalEvent[]; staff: { email: string; full_name: string | null }[] }) {
  const upcoming = events.filter((e) => e.status === "scheduled");
  const past = events.filter((e) => e.status !== "scheduled").slice(0, 5);
  return (
    <div className="card p-5">
      <div className="flex items-center justify-between">
        <p className="font-semibold">Schedule</p>
        <Link href="/portal/calendar" className="text-xs font-semibold text-teal-deep hover:underline">Calendar →</Link>
      </div>
      <ul className="mt-3 space-y-2">
        {upcoming.map((e) => <EventRow key={e.id} e={e} />)}
        {past.map((e) => <EventRow key={e.id} e={e} />)}
        {events.length === 0 && <li className="text-sm text-muted">Nothing scheduled.</li>}
      </ul>
      <EventForm leadId={leadId} staff={staff} compact />
    </div>
  );
}

export function EventRow({ e, showLead }: { e: CalEvent & { leads?: { full_name: string; reference: string } | null }; showLead?: boolean }) {
  const k = eventKind(e.kind);
  const d = new Date(e.starts_at).toLocaleDateString("en-US", { timeZone: "America/Denver", weekday: "short", month: "short", day: "numeric" });
  return (
    <li className={`flex items-start justify-between gap-3 rounded-xl border border-line p-3 ${e.status !== "scheduled" ? "opacity-60" : ""}`}>
      <div className="min-w-0">
        <p className="flex items-center gap-2 text-sm font-semibold text-ink">
          <span className={`h-2 w-2 shrink-0 rounded-full ${k.dot}`} />
          <span className={e.status === "canceled" ? "line-through" : ""}>{e.title}</span>
        </p>
        <p className="mt-0.5 text-xs text-muted">
          {k.label} · {d}{!e.all_day && ` · ${timeLabel(e.starts_at)}`}{e.location ? ` · ${e.location}` : ""}{e.assigned_to ? ` · ${e.assigned_to.split("@")[0]}` : ""}
        </p>
        {showLead && e.leads && e.lead_id && (
          <Link href={`/portal/leads/${e.lead_id}`} className="mt-0.5 block text-xs font-semibold text-teal-deep hover:underline">{e.leads.full_name} · {e.leads.reference}</Link>
        )}
      </div>
      <div className="flex shrink-0 gap-1">
        {e.status === "scheduled" ? (
          <>
            <form action={setEventStatus.bind(null, e.id, "done")}><button className="rounded-lg px-2 py-1 text-xs font-semibold text-emerald-700 hover:bg-emerald-50">Done</button></form>
            <form action={setEventStatus.bind(null, e.id, "canceled")}><button className="rounded-lg px-2 py-1 text-xs font-semibold text-muted hover:bg-cream">Cancel</button></form>
          </>
        ) : (
          <form action={deleteEvent.bind(null, e.id)}><button className="rounded-lg px-2 py-1 text-xs font-semibold text-muted hover:bg-cream">Remove</button></form>
        )}
      </div>
    </li>
  );
}

export function EventForm({ leadId, staff, compact, defaultDate }: { leadId?: string; staff: { email: string; full_name: string | null }[]; compact?: boolean; defaultDate?: string }) {
  return (
    <details className="mt-4 rounded-xl border border-dashed border-line p-3" open={!compact}>
      <summary className="cursor-pointer text-sm font-semibold text-teal-deep">+ Schedule something</summary>
      <form action={createEvent} className="mt-3 grid gap-3 sm:grid-cols-2">
        {leadId && <input type="hidden" name="lead_id" value={leadId} />}
        <input name="title" required placeholder={leadId ? "Delivery of first order" : "Health fair at …"} className="field !py-2 sm:col-span-2" />
        <select name="kind" defaultValue={leadId ? "delivery" : "event"} className="field !py-2">
          {EVENT_KINDS.map((k) => <option key={k.key} value={k.key}>{k.label}</option>)}
        </select>
        <select name="assigned_to" defaultValue="" className="field !py-2">
          <option value="">Anyone</option>
          {staff.map((s) => <option key={s.email} value={s.email}>{s.full_name || s.email}</option>)}
        </select>
        <input type="date" name="date" required defaultValue={defaultDate ?? todayElPaso()} className="field !py-2" />
        <div className="flex gap-2">
          <input type="time" name="time" defaultValue="10:00" className="field !py-2" aria-label="Start" />
          <input type="time" name="end_time" className="field !py-2" aria-label="End" />
        </div>
        <input name="location" placeholder="Location (optional)" className="field !py-2 sm:col-span-2" />
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="all_day" className="h-4 w-4 accent-teal-deep" /> All day</label>
        <button className="btn-teal !py-2">Add to calendar</button>
      </form>
    </details>
  );
}

export function RefillCard({ leadId, plans, products }: { leadId: string; plans: RefillPlan[]; products: string[] }) {
  const plan = plans[0];
  const today = todayElPaso();
  return (
    <div className="card p-5">
      <p className="font-semibold">Refills</p>
      {plan && (
        <div className={`mt-3 rounded-xl p-3 ${plan.active ? "bg-teal-wash" : "bg-cream"}`}>
          <p className="text-sm text-ink">
            {plan.active ? <>Next delivery <strong>{plan.next_date}</strong>{plan.next_date < today && <span className="ml-1 font-semibold text-heart-deep">(overdue)</span>}</> : "Paused"} · every {plan.interval_days} days
          </p>
          {plan.quantity && <p className="mt-0.5 text-xs text-ink-soft">{plan.quantity}</p>}
          <div className="mt-2 flex gap-2">
            {plan.active && <form action={refillDelivered.bind(null, plan.id)}><button className="btn-teal !px-3 !py-1.5 text-xs">Mark delivered</button></form>}
            <form action={toggleRefill.bind(null, plan.id, !plan.active)}><button className="btn-ghost !px-3 !py-1.5 text-xs">{plan.active ? "Pause" : "Resume"}</button></form>
          </div>
        </div>
      )}
      <details className="mt-3" open={!plan}>
        <summary className="cursor-pointer text-sm font-semibold text-teal-deep">{plan ? "Edit plan" : "+ Set up a refill plan"}</summary>
        <form action={saveRefill.bind(null, leadId)} className="mt-3 grid gap-3 sm:grid-cols-2">
          {plan && <input type="hidden" name="id" value={plan.id} />}
          <div><label className="label">Next delivery</label><input type="date" name="next_date" required defaultValue={plan?.next_date ?? today} className="field !py-2" /></div>
          <div><label className="label">Every (days)</label><input type="number" name="interval_days" min={1} max={365} defaultValue={plan?.interval_days ?? 30} className="field !py-2" /></div>
          <div className="sm:col-span-2"><label className="label">What &amp; how much</label><input name="quantity" defaultValue={plan?.quantity ?? ""} placeholder="2 cases briefs size L + wipes" className="field !py-2" /></div>
          <div className="sm:col-span-2 flex flex-wrap gap-2">
            {categories.map((c) => (
              <label key={c.slug} className="flex items-center gap-1.5 rounded-full border border-line px-3 py-1 text-xs">
                <input type="checkbox" name="products" value={c.slug} defaultChecked={(plan?.products ?? products).includes(c.slug)} className="accent-teal-deep" />{c.name.en}
              </label>
            ))}
          </div>
          <div><label className="label">Remind (days before)</label><input type="number" name="reminder_days_before" min={0} max={30} defaultValue={plan?.reminder_days_before ?? 3} className="field !py-2" /></div>
          <div className="flex items-end"><button className="btn-teal w-full !py-2">Save plan</button></div>
        </form>
      </details>
    </div>
  );
}

export function ReferrerCard({ leadId, current, referrers }: { leadId: string; current: string | null; referrers: Pick<Referrer, "id" | "name" | "kind">[] }) {
  const r = referrers.find((x) => x.id === current);
  return (
    <div className="card p-5">
      <div className="flex items-center justify-between">
        <p className="font-semibold">Referred by</p>
        <Link href="/portal/referrers" className="text-xs font-semibold text-teal-deep hover:underline">Directory →</Link>
      </div>
      {r && <Link href={`/portal/referrers/${r.id}`} className="mt-2 block text-sm font-semibold text-ink hover:underline">{r.name} <span className="font-normal text-muted">· {REFERRER_KINDS[r.kind]}</span></Link>}
      <form action={setLeadReferrer.bind(null, leadId)} className="mt-3 flex gap-2">
        <select name="referrer_id" defaultValue={current ?? ""} className="field !py-2 text-sm">
          <option value="">— None —</option>
          {referrers.map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}
        </select>
        <button className="btn-ghost !py-2">Save</button>
      </form>
    </div>
  );
}
