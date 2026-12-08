import Link from "next/link";
import { AudienceBadge, PageHead, SpecialtyTags, StatusBadge, TypeBadge } from "@/components/portal/ui";
import { AUDIENCE_LIST, audienceMeta, requireStaff, STATUSES, timeAgo, todayElPaso, typeMeta, type Lead } from "@/lib/portal";
import { REQUEST_TYPES } from "@/lib/labels";
import { specialties } from "@/lib/content";

export const metadata = { title: "Requests" };
const PAGE = 50;

type SP = Promise<{ q?: string; status?: string; type?: string; audience?: string; specialty?: string; due?: string; page?: string }>;

// Request-type tabs shown for each area (the "view" of that area).
const TABS_FOR: Record<string, string[]> = {
  all: ["product_inquiry", "availability", "case_support", "evaluation", "partnership", "job_application", "contact"],
  surgeon_practice: ["product_inquiry", "availability", "case_support", "evaluation", "contact"],
  hospital_asc: ["product_inquiry", "availability", "case_support", "evaluation", "contact"],
  manufacturer: ["partnership", "contact"],
  candidate: ["job_application"],
  other: ["product_inquiry", "contact"],
};

const AREA_SUB: Record<string, string> = {
  surgeon_practice: "Surgeons, physician offices and clinics: product questions, availability and upcoming cases.",
  hospital_asc: "Supply chain, materials management, value analysis and OR teams.",
  manufacturer: "Manufacturers who want Premier to carry or introduce their portfolio.",
  candidate: "People who applied through Join Our Team.",
  other: "Requests that didn't pick an area.",
};

export default async function Leads({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  const { supabase } = await requireStaff();
  const page = Math.max(1, Number(sp.page) || 1);
  const q = (sp.q || "").replace(/[,()%*\\]/g, " ").trim().slice(0, 80);
  const area = AUDIENCE_LIST.find((a) => a.key === sp.audience);
  const spec = specialties.find((s) => s.slug === sp.specialty);
  const validType = REQUEST_TYPES.some((t) => t.key === sp.type) ? sp.type : undefined;

  let query = supabase
    .from("leads")
    .select("id, reference, created_at, type, status, priority, full_name, phone, email, language, audience, specialties, job_title, organization, product_interest, case_date, city, assigned_to, next_follow_up", { count: "exact" })
    .order("created_at", { ascending: false })
    .range((page - 1) * PAGE, page * PAGE - 1);
  // Counts per type for the tabs, inside the current area / specialty.
  let countQ = supabase.from("leads").select("type, status").limit(5000);
  if (area) { query = query.eq("audience", area.key); countQ = countQ.eq("audience", area.key); }
  if (spec) { query = query.contains("specialties", [spec.slug]); countQ = countQ.contains("specialties", [spec.slug]); }
  if (sp.status && STATUSES.some((s) => s.key === sp.status)) query = query.eq("status", sp.status);
  if (validType) query = query.eq("type", validType);
  if (sp.due) query = query.lte("next_follow_up", todayElPaso()).not("status", "in", "(delivered,lost)");
  if (q) query = query.or(`full_name.ilike.%${q}%,phone.ilike.%${q}%,email.ilike.%${q}%,reference.ilike.%${q}%,organization.ilike.%${q}%,product_interest.ilike.%${q}%`);

  const [{ data, count }, { data: countRows }] = await Promise.all([query, countQ]);
  const rows = (data ?? []) as Lead[];
  const typeCount: Record<string, { all: number; open: number }> = {};
  for (const r of (countRows ?? []) as { type: string; status: string }[]) {
    const c = (typeCount[r.type] ??= { all: 0, open: 0 });
    c.all++;
    if (r.status === "new") c.open++;
  }
  const totalInArea = (countRows ?? []).length;

  const qs = (patch: Record<string, string | undefined>) => {
    const p = new URLSearchParams();
    const merged = { q: sp.q, status: sp.status, type: validType, audience: area?.key, specialty: spec?.slug, due: sp.due, ...patch };
    Object.entries(merged).forEach(([k, v]) => v && p.set(k, v));
    const s = p.toString();
    return `/portal/leads${s ? `?${s}` : ""}`;
  };
  const exportHref = `/portal/leads/export?${new URLSearchParams(Object.entries({ status: sp.status, type: validType, audience: area?.key, specialty: spec?.slug }).filter(([, v]) => v) as [string, string][]).toString()}`;
  const tabs = TABS_FOR[area?.key ?? "all"];
  const pill = (on: boolean, tone = "bg-ink text-white ring-ink") => `rounded-full px-3 py-1 text-sm font-medium ring-1 transition ${on ? tone : "ring-line hover:bg-cream"}`;

  const title = area ? area.label : spec ? spec.name.en : "All requests";
  const sub = area ? AREA_SUB[area.key] : spec ? `Everything tagged ${spec.name.en}, from every area.` : "Every request from the website and the team, organized by area, specialty and type.";

  return (
    <>
      <PageHead
        title={title}
        sub={sub}
        actions={<><a href={exportHref} className="btn-ghost !py-2">Export CSV</a><Link href="/portal/leads/new" className="btn-teal !py-2">+ Log a request</Link></>}
      />

      {/* Area switcher */}
      <div className="mb-4 flex gap-1 overflow-x-auto rounded-2xl border border-line bg-white p-1">
        <Link href={qs({ audience: undefined, type: undefined, page: undefined })} className={`whitespace-nowrap rounded-xl px-4 py-2 text-sm font-semibold transition ${!area ? "bg-ink text-white" : "text-ink-soft hover:bg-cream"}`}>All areas</Link>
        {AUDIENCE_LIST.filter((a) => a.key !== "other").map((a) => (
          <Link key={a.key} href={qs({ audience: a.key, type: undefined, page: undefined })} className={`flex items-center gap-2 whitespace-nowrap rounded-xl px-4 py-2 text-sm font-semibold transition ${area?.key === a.key ? "bg-ink text-white" : "text-ink-soft hover:bg-cream"}`}>
            <span className={`h-2 w-2 rounded-full ${a.dot}`} />{a.label}
          </Link>
        ))}
      </div>

      {/* Type tabs for this area */}
      <div className="mb-4 flex flex-wrap items-center gap-x-1 gap-y-2 border-b border-line">
        <Link href={qs({ type: undefined, page: undefined })} className={`-mb-px border-b-2 px-3 py-2.5 text-sm font-semibold ${!validType ? "border-teal-deep text-teal-ink" : "border-transparent text-ink-soft hover:text-ink"}`}>
          All types <span className="ml-1 text-xs text-muted">{totalInArea}</span>
        </Link>
        {tabs.map((t) => {
          const c = typeCount[t];
          return (
            <Link key={t} href={qs({ type: t, page: undefined })} className={`-mb-px border-b-2 px-3 py-2.5 text-sm font-semibold ${validType === t ? "border-teal-deep text-teal-ink" : "border-transparent text-ink-soft hover:text-ink"}`}>
              {typeMeta(t).label}
              <span className="ml-1 text-xs text-muted">{c?.all ?? 0}</span>
              {!!c?.open && <span className="ml-1 rounded-full bg-heart px-1.5 text-[10px] font-bold text-white">{c.open} new</span>}
            </Link>
          );
        })}
      </div>

      <div className="card mb-4 p-3">
        <form className="flex flex-col gap-3 md:flex-row md:items-center" action="/portal/leads">
          <input name="q" defaultValue={sp.q} placeholder="Search name, e-mail, facility, product, reference…" className="field md:max-w-sm !py-2.5" />
          {area?.key !== "candidate" && (
            <select name="specialty" defaultValue={spec?.slug ?? ""} className="field md:w-64 !py-2.5" aria-label="Specialty">
              <option value="">All specialties</option>
              {specialties.map((s) => <option key={s.slug} value={s.slug}>{s.name.en}</option>)}
            </select>
          )}
          {area && <input type="hidden" name="audience" value={area.key} />}
          {validType && <input type="hidden" name="type" value={validType} />}
          {sp.status && <input type="hidden" name="status" value={sp.status} />}
          <button className="btn-teal !py-2.5">Filter</button>
          {(sp.q || validType || sp.status || sp.due || area || spec) && <Link href="/portal/leads" className="text-sm font-semibold text-ink-soft hover:underline">Clear all</Link>}
        </form>
        <div className="mt-3 flex flex-wrap gap-2">
          <Link href={qs({ status: undefined, page: undefined })} className={pill(!sp.status)}>Any status</Link>
          {STATUSES.map((s) => <Link key={s.key} href={qs({ status: s.key, page: undefined })} className={pill(sp.status === s.key)}>{s.label}</Link>)}
          <Link href={qs({ due: sp.due ? undefined : "1", page: undefined })} className={pill(!!sp.due, "bg-heart text-white ring-heart")}>Follow-up due</Link>
        </div>
      </div>

      <div className="card overflow-x-auto">
        <table className="w-full min-w-[980px] text-left text-sm">
          <thead className="border-b border-line bg-cream/60 text-xs uppercase tracking-wider text-muted">
            <tr>
              <th className="px-4 py-3 font-semibold">Contact</th>
              <th className="px-4 py-3 font-semibold">Area · specialty</th>
              <th className="px-4 py-3 font-semibold">Request</th>
              <th className="px-4 py-3 font-semibold">Status</th>
              <th className="px-4 py-3 font-semibold">Owner</th>
              <th className="px-4 py-3 text-right font-semibold">Received</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {rows.length === 0 && (
              <tr><td colSpan={6} className="px-4 py-14 text-center text-muted">No requests here yet. New ones appear the moment someone sends a form.</td></tr>
            )}
            {rows.map((l) => {
              const overdue = l.next_follow_up && l.next_follow_up <= todayElPaso() && !["delivered", "lost"].includes(l.status);
              const detail = l.type === "job_application"
                ? [l.job_title, l.city, l.experience].filter(Boolean).join(" · ")
                : [l.product_interest, l.case_date ? `case ${l.case_date}` : null].filter(Boolean).join(" · ");
              return (
                <tr key={l.id} className="group hover:bg-cream/70">
                  <td className="px-4 py-3">
                    <Link href={`/portal/leads/${l.id}`} className="font-semibold text-ink group-hover:text-teal-deep">
                      {l.priority === "high" && <span className="mr-1 text-heart" title="High priority">●</span>}
                      {l.full_name}
                    </Link>
                    <p className="max-w-[260px] truncate text-xs text-muted">
                      {[l.job_title && l.type !== "job_application" ? l.job_title : null, l.organization].filter(Boolean).join(" · ") || l.email || l.phone}
                    </p>
                    <p className="text-[11px] text-muted"><span className="font-mono">{l.reference}</span>{l.language === "es" ? " · ES" : ""}</p>
                  </td>
                  <td className="px-4 py-3">
                    <AudienceBadge audience={l.audience} short />
                    <div className="mt-1"><SpecialtyTags list={l.specialties} /></div>
                  </td>
                  <td className="px-4 py-3">
                    <TypeBadge type={l.type} />
                    {detail && <p className="mt-1 max-w-[240px] truncate text-xs text-muted">{detail}</p>}
                  </td>
                  <td className="px-4 py-3"><StatusBadge status={l.status} /></td>
                  <td className="px-4 py-3 text-xs text-ink-soft">
                    {l.assigned_to?.split("@")[0] ?? <span className="text-muted">—</span>}
                    {l.next_follow_up && <p className={overdue ? "font-semibold text-heart-deep" : "text-muted"}>↻ {l.next_follow_up}</p>}
                  </td>
                  <td className="px-4 py-3 text-right text-xs text-muted">{timeAgo(l.created_at)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {(count ?? 0) > PAGE && (
        <div className="mt-4 flex items-center justify-between text-sm">
          <span className="text-muted">Page {page} of {Math.ceil((count ?? 0) / PAGE)}</span>
          <div className="flex gap-2">
            {page > 1 && <Link className="btn-ghost !py-1.5" href={qs({ page: String(page - 1) })}>← Prev</Link>}
            {page * PAGE < (count ?? 0) && <Link className="btn-ghost !py-1.5" href={qs({ page: String(page + 1) })}>Next →</Link>}
          </div>
        </div>
      )}
      {area && <p className="mt-4 text-xs text-muted">Showing the {audienceMeta(area.key)?.label.toLowerCase()} view. Switch areas above or use “By specialty” in the menu.</p>}
    </>
  );
}
