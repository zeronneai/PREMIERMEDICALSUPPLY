import Link from "next/link";
import { notFound } from "next/navigation";
import { StatusBadge, TypeBadge } from "@/components/portal/ui";
import { addActivity, updateLead } from "@/lib/portal-actions";
import { DocumentsCard, RefillCard, ReferrerCard, ScheduleCard } from "@/components/portal/LeadCrm";
import { TemplatePicker } from "@/components/portal/TemplatePicker";
import type { CalEvent, RefillPlan, Template } from "@/lib/crm";
import { fmtDate, productName, requireStaff, statusMeta, STATUSES, timeAgo, type Lead } from "@/lib/portal";

export const metadata = { title: "Request" };

type Activity = { id: number; created_at: string; author_email: string | null; kind: string; body: string | null; from_status: string | null; to_status: string | null };

const LABELS: Record<string, Record<string, string>> = {
  preferred_contact: { call: "Call", text: "Text", email: "E-mail", whatsapp: "WhatsApp" },
  for_whom: { self: "Themselves", family: "A family member", client: "Someone they care for" },
  payment_preference: { insurance: "Insurance", private: "Private pay", unsure: "Not sure" },
};

export default async function LeadPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();
  const { supabase } = await requireStaff();
  const [{ data: lead }, { data: acts }, { data: staffList }, { data: events }, { data: plans }, { data: docs }, { data: refs }, { data: tpls }] = await Promise.all([
    supabase.from("leads").select("*").eq("id", id).maybeSingle(),
    supabase.from("lead_activities").select("*").eq("lead_id", id).order("created_at", { ascending: false }),
    supabase.from("staff").select("email, full_name").eq("active", true).order("email"),
    supabase.from("events").select("*").eq("lead_id", id).order("starts_at"),
    supabase.from("refill_plans").select("*").eq("lead_id", id).order("created_at", { ascending: false }),
    supabase.from("lead_documents").select("id, name, status, updated_by").eq("lead_id", id).order("id"),
    supabase.from("referrers").select("id, name, kind").eq("active", true).order("name"),
    supabase.from("message_templates").select("*").eq("active", true).order("sort"),
  ]);
  if (!lead) notFound();
  const l = lead as Lead;
  const digits = l.phone.replace(/\D/g, "");
  const intl = digits.length === 10 ? `1${digits}` : digits;
  const update = updateLead.bind(null, l.id);
  const addAct = addActivity.bind(null, l.id);

  const details: [string, React.ReactNode][] = [
    ["Request type", <TypeBadge key="t" type={l.type} />],
    ["Products", l.products.length ? l.products.map(productName).join(", ") : "—"],
    ["For", l.for_whom ? LABELS.for_whom[l.for_whom] : "—"],
    ["Payment", l.payment_preference ? LABELS.payment_preference[l.payment_preference] : "—"],
    ["Insurance plan", l.insurance_plan ?? "—"],
    ["Organization", l.organization ? `${l.organization}${l.referrer_role ? ` · ${l.referrer_role}` : ""}` : "—"],
    ["Language", l.language === "es" ? "Spanish" : l.language === "en" ? "English" : "—"],
    ["ZIP", l.zip ?? "—"],
    ["Prefers", l.preferred_contact ? LABELS.preferred_contact[l.preferred_contact] : "—"],
  ];
  const attribution: [string, string | null][] = [
    ["Source", l.source],
    ["Form page", l.page_path],
    ["Landing page", l.landing_page],
    ["Referrer", l.referrer],
    ["UTM", [l.utm_source, l.utm_medium, l.utm_campaign].filter(Boolean).join(" / ") || null],
  ];

  return (
    <>
      <Link href="/portal/leads" className="text-sm font-semibold text-ink-soft hover:text-ink">← Inbox</Link>
      <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-mono text-sm text-muted">{l.reference} · received {fmtDate(l.created_at)}</p>
          <h1 className="h-display mt-1 text-3xl">{l.full_name}</h1>
        </div>
        <StatusBadge status={l.status} />
      </div>

      <div className="mt-6 grid gap-5 xl:grid-cols-[1.3fr_1fr]">
        <div className="space-y-5">
          <div className="card p-5">
            <div className="flex flex-wrap gap-2">
              <a href={`tel:+${intl}`} className="btn-teal !py-2">Call {l.phone}</a>
              <a href={`sms:+${intl}`} className="btn-ghost !py-2">Text</a>
              <a href={`https://wa.me/${intl}`} target="_blank" rel="noopener" className="btn-ghost !py-2">WhatsApp</a>
              {l.email && <a href={`mailto:${l.email}?subject=${encodeURIComponent(`Premier Medical Supply — ${l.reference}`)}`} className="btn-ghost !py-2">E-mail</a>}
            </div>
            <dl className="mt-5 grid gap-x-6 gap-y-3 sm:grid-cols-2">
              {details.map(([k, v]) => (
                <div key={k}>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-muted">{k}</dt>
                  <dd className="mt-0.5 text-sm text-ink">{v}</dd>
                </div>
              ))}
              {l.email && (
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-muted">E-mail</dt>
                  <dd className="mt-0.5 text-sm text-ink">{l.email}</dd>
                </div>
              )}
            </dl>
            {l.message && (
              <div className="mt-5 rounded-xl bg-cream p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted">Message</p>
                <p className="mt-1 whitespace-pre-wrap text-sm text-ink">{l.message}</p>
              </div>
            )}
          </div>

          <div className="card p-5">
            <p className="font-semibold">Quick message</p>
            <div className="mt-3">
              <TemplatePicker
                templates={(tpls ?? []) as Template[]}
                lead={{ id: l.id, name: l.full_name, reference: l.reference, phoneIntl: intl, email: l.email, language: l.language }}
                nextDate={((plans ?? []) as RefillPlan[])[0]?.next_date}
              />
            </div>
          </div>

          <div className="card p-5">
            <p className="font-semibold">Activity</p>
            <form action={addAct} className="mt-4 space-y-3">
              <textarea name="body" required rows={3} placeholder="Add a note… (avoid diagnoses — keep clinical details in your HIPAA-compliant system)" className="field" />
              <div className="flex flex-wrap items-center gap-2">
                <select name="kind" className="field !w-auto !py-2" defaultValue="note">
                  <option value="note">Note</option>
                  <option value="call">Call</option>
                  <option value="text">Text</option>
                  <option value="email">E-mail</option>
                </select>
                <button className="btn-teal !py-2">Save</button>
              </div>
            </form>
            <ol className="mt-6 space-y-4 border-l-2 border-line pl-5">
              {((acts ?? []) as Activity[]).map((a) => (
                <li key={a.id} className="relative">
                  <span className={`absolute -left-[27px] top-1 h-3 w-3 rounded-full ring-4 ring-white ${a.kind === "status" ? statusMeta(a.to_status ?? "").dot : a.kind === "created" ? "bg-heart" : "bg-teal"}`} />
                  <p className="text-sm text-ink">
                    {a.kind === "status" ? (
                      <>Status changed <strong>{statusMeta(a.from_status ?? "").label}</strong> → <strong>{statusMeta(a.to_status ?? "").label}</strong></>
                    ) : a.kind === "assignment" ? (
                      <>Assigned to <strong>{a.body}</strong></>
                    ) : a.kind === "created" ? (
                      <>{a.body}</>
                    ) : (
                      <><span className="mr-1 rounded bg-cream px-1.5 py-0.5 text-[11px] font-bold uppercase text-ink-soft">{a.kind}</span><span className="whitespace-pre-wrap">{a.body}</span></>
                    )}
                  </p>
                  <p className="mt-0.5 text-xs text-muted">{a.author_email?.split("@")[0] ?? "system"} · {timeAgo(a.created_at)}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="space-y-5">
          <form action={update} className="card space-y-4 p-5">
            <p className="font-semibold">Manage</p>
            <div>
              <label className="label">Status</label>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {STATUSES.map((s) => (
                  <label key={s.key} className="cursor-pointer">
                    <input type="radio" name="status" value={s.key} defaultChecked={l.status === s.key} className="peer sr-only" />
                    <span className="flex items-center gap-2 rounded-xl border border-line px-3 py-2 text-sm peer-checked:border-teal peer-checked:bg-teal-wash peer-checked:font-semibold">
                      <span className={`h-2 w-2 rounded-full ${s.dot}`} />{s.label}
                    </span>
                  </label>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="label" htmlFor="priority">Priority</label>
                <select id="priority" name="priority" defaultValue={l.priority} className="field !py-2.5">
                  <option value="low">Low</option><option value="normal">Normal</option><option value="high">High</option>
                </select>
              </div>
              <div>
                <label className="label" htmlFor="assigned_to">Owner</label>
                <select id="assigned_to" name="assigned_to" defaultValue={l.assigned_to ?? ""} className="field !py-2.5">
                  <option value="">Unassigned</option>
                  {(staffList ?? []).map((s: { email: string; full_name: string | null }) => <option key={s.email} value={s.email}>{s.full_name || s.email}</option>)}
                </select>
              </div>
              <div>
                <label className="label" htmlFor="next_follow_up">Follow-up date</label>
                <input id="next_follow_up" type="date" name="next_follow_up" defaultValue={l.next_follow_up ?? ""} className="field !py-2.5" />
              </div>
              <div>
                <label className="label" htmlFor="estimated_value">Est. value ($)</label>
                <input id="estimated_value" type="number" step="0.01" min="0" name="estimated_value" defaultValue={l.estimated_value ?? ""} className="field !py-2.5" />
              </div>
            </div>
            <div>
              <label className="label" htmlFor="tags">Tags</label>
              <input id="tags" name="tags" defaultValue={l.tags.join(", ")} placeholder="presto, size-l, hospice" className="field !py-2.5" />
            </div>
            <div>
              <label className="label" htmlFor="lost_reason">Lost reason (if lost)</label>
              <input id="lost_reason" name="lost_reason" defaultValue={l.lost_reason ?? ""} className="field !py-2.5" />
            </div>
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" name="recurring" defaultChecked={l.recurring} className="h-4 w-4 accent-teal-deep" /> Monthly recurring customer
            </label>
            <button className="btn-primary w-full">Save changes</button>
          </form>

          <ScheduleCard leadId={l.id} events={(events ?? []) as CalEvent[]} staff={staffList ?? []} />
          <DocumentsCard leadId={l.id} docs={docs ?? []} />
          <RefillCard leadId={l.id} plans={(plans ?? []) as RefillPlan[]} products={l.products} />
          <ReferrerCard leadId={l.id} current={(lead as { referrer_id?: string | null }).referrer_id ?? null} referrers={refs ?? []} />

          <div className="card p-5">
            <p className="font-semibold">Where they came from</p>
            <dl className="mt-3 space-y-2 text-sm">
              {attribution.map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4">
                  <dt className="text-muted">{k}</dt>
                  <dd className="truncate text-right text-ink">{v || "—"}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </>
  );
}
