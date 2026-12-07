import Link from "next/link";
import { PageHead, StatusBadge, TypeBadge } from "@/components/portal/ui";
import { productName, requireStaff, STATUSES, timeAgo, todayElPaso, TYPES, type Lead } from "@/lib/portal";

export const metadata = { title: "Inbox" };
const PAGE = 50;

type SP = Promise<{ q?: string; status?: string; type?: string; due?: string; page?: string }>;

export default async function Leads({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  const { supabase } = await requireStaff();
  const page = Math.max(1, Number(sp.page) || 1);
  const q = (sp.q || "").replace(/[,()%*\\]/g, " ").trim().slice(0, 80);

  let query = supabase
    .from("leads")
    .select("id, reference, created_at, type, status, priority, full_name, phone, language, zip, products, assigned_to, next_follow_up, organization", { count: "exact" })
    .order("created_at", { ascending: false })
    .range((page - 1) * PAGE, page * PAGE - 1);
  if (sp.status && STATUSES.some((s) => s.key === sp.status)) query = query.eq("status", sp.status);
  if (sp.type && TYPES[sp.type]) query = query.eq("type", sp.type);
  if (sp.due) query = query.lte("next_follow_up", todayElPaso()).not("status", "in", "(delivered,lost)");
  if (q) query = query.or(`full_name.ilike.%${q}%,phone.ilike.%${q}%,email.ilike.%${q}%,reference.ilike.%${q}%,organization.ilike.%${q}%`);

  const { data, count } = await query;
  const rows = (data ?? []) as Lead[];
  const qs = (patch: Record<string, string | undefined>) => {
    const p = new URLSearchParams();
    const merged = { q: sp.q, status: sp.status, type: sp.type, due: sp.due, ...patch };
    Object.entries(merged).forEach(([k, v]) => v && p.set(k, v));
    const s = p.toString();
    return `/portal/leads${s ? `?${s}` : ""}`;
  };
  const exportHref = `/portal/leads/export?${new URLSearchParams(Object.entries({ status: sp.status, type: sp.type }).filter(([, v]) => v) as [string, string][]).toString()}`;

  return (
    <>
      <PageHead
        title="Inbox"
        sub={`${count ?? 0} request${count === 1 ? "" : "s"}${sp.status ? ` · ${sp.status}` : ""}`}
        actions={<><a href={exportHref} className="btn-ghost !py-2">Export CSV</a><Link href="/portal/leads/new" className="btn-teal !py-2">+ Log a call</Link></>}
      />

      <div className="card mb-4 p-3">
        <form className="flex flex-col gap-3 md:flex-row md:items-center" action="/portal/leads">
          <input name="q" defaultValue={sp.q} placeholder="Search name, phone, e-mail, reference…" className="field md:max-w-sm !py-2.5" />
          <select name="type" defaultValue={sp.type ?? ""} className="field md:w-48 !py-2.5">
            <option value="">All types</option>
            {Object.entries(TYPES).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
          </select>
          {sp.status && <input type="hidden" name="status" value={sp.status} />}
          <button className="btn-teal !py-2.5">Filter</button>
          {(sp.q || sp.type || sp.status || sp.due) && <Link href="/portal/leads" className="text-sm font-semibold text-ink-soft hover:underline">Clear</Link>}
        </form>
        <div className="mt-3 flex flex-wrap gap-2">
          <Link href={qs({ status: undefined, page: undefined })} className={`rounded-full px-3 py-1 text-sm font-medium ring-1 ${!sp.status ? "bg-ink text-white ring-ink" : "ring-line hover:bg-cream"}`}>All</Link>
          {STATUSES.map((s) => (
            <Link key={s.key} href={qs({ status: s.key, page: undefined })} className={`rounded-full px-3 py-1 text-sm font-medium ring-1 ${sp.status === s.key ? "bg-ink text-white ring-ink" : "ring-line hover:bg-cream"}`}>{s.label}</Link>
          ))}
          <Link href={qs({ due: sp.due ? undefined : "1", page: undefined })} className={`rounded-full px-3 py-1 text-sm font-medium ring-1 ${sp.due ? "bg-heart text-white ring-heart" : "ring-line hover:bg-cream"}`}>Follow-up due</Link>
        </div>
      </div>

      <div className="card overflow-x-auto">
        <table className="w-full min-w-[860px] text-left text-sm">
          <thead className="border-b border-line bg-cream/60 text-xs uppercase tracking-wider text-muted">
            <tr>
              <th className="px-4 py-3 font-semibold">Customer</th>
              <th className="px-4 py-3 font-semibold">Request</th>
              <th className="px-4 py-3 font-semibold">Status</th>
              <th className="px-4 py-3 font-semibold">Owner</th>
              <th className="px-4 py-3 font-semibold">Follow-up</th>
              <th className="px-4 py-3 text-right font-semibold">Received</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {rows.length === 0 && (
              <tr><td colSpan={6} className="px-4 py-14 text-center text-muted">No requests match these filters.</td></tr>
            )}
            {rows.map((l) => {
              const overdue = l.next_follow_up && l.next_follow_up <= todayElPaso() && !["delivered", "lost"].includes(l.status);
              return (
                <tr key={l.id} className="group hover:bg-cream/70">
                  <td className="px-4 py-3">
                    <Link href={`/portal/leads/${l.id}`} className="font-semibold text-ink group-hover:text-teal-deep">
                      {l.priority === "high" && <span className="mr-1 text-heart" title="High priority">●</span>}
                      {l.full_name}
                    </Link>
                    <p className="text-xs text-muted">
                      <span className="font-mono">{l.reference}</span> · {l.phone}{l.language === "es" ? " · ES" : ""}{l.zip ? ` · ${l.zip}` : ""}
                    </p>
                  </td>
                  <td className="px-4 py-3">
                    <TypeBadge type={l.type} />
                    <p className="mt-1 max-w-[260px] truncate text-xs text-muted">{l.organization ? `${l.organization} · ` : ""}{l.products.map(productName).join(", ") || "—"}</p>
                  </td>
                  <td className="px-4 py-3"><StatusBadge status={l.status} /></td>
                  <td className="px-4 py-3 text-xs text-ink-soft">{l.assigned_to?.split("@")[0] ?? <span className="text-muted">—</span>}</td>
                  <td className={`px-4 py-3 text-xs ${overdue ? "font-semibold text-heart-deep" : "text-ink-soft"}`}>{l.next_follow_up ?? "—"}</td>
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
    </>
  );
}
