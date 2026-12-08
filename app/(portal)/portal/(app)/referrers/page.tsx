import Link from "next/link";
import { PageHead } from "@/components/portal/ui";
import { createReferrer } from "@/lib/crm-actions";
import { REFERRER_KINDS, type Referrer } from "@/lib/crm";
import { requireStaff } from "@/lib/portal";

export const metadata = { title: "Accounts" };

export default async function ReferrersPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const sp = await searchParams;
  const q = (sp.q ?? "").trim().slice(0, 80);
  const { supabase } = await requireStaff();
  let query = supabase.from("referrers").select("*").order("name").limit(500);
  if (q) query = query.ilike("name", `%${q.replace(/[%_,()]/g, " ")}%`);
  const [{ data }, { data: counts }] = await Promise.all([query, supabase.from("leads").select("referrer_id, status").not("referrer_id", "is", null).limit(5000)]);
  const stats = new Map<string, { total: number; won: number }>();
  for (const c of counts ?? []) {
    const s = stats.get(c.referrer_id as string) ?? { total: 0, won: 0 };
    s.total++; if (c.status === "delivered") s.won++;
    stats.set(c.referrer_id as string, s);
  }
  const rows = (data ?? []) as Referrer[];

  return (
    <>
      <PageHead title="Accounts" sub="Hospitals, surgery centers, practices and manufacturers. Link requests to an account to see its history." />
      <div className="grid gap-5 xl:grid-cols-[1.5fr_1fr]">
        <div>
          <form className="mb-3"><input name="q" defaultValue={q} placeholder="Search by name…" className="field" /></form>
          <div className="card divide-y divide-line">
            {rows.map((r) => {
              const s = stats.get(r.id);
              return (
                <Link key={r.id} href={`/portal/referrers/${r.id}`} className={`flex items-center justify-between gap-3 p-4 hover:bg-cream ${r.active ? "" : "opacity-60"}`}>
                  <div className="min-w-0">
                    <p className="truncate font-semibold text-ink">{r.name}</p>
                    <p className="truncate text-xs text-muted">{REFERRER_KINDS[r.kind]}{r.contact_name ? ` · ${r.contact_name}` : ""}{r.phone ? ` · ${r.phone}` : ""}</p>
                  </div>
                  <div className="shrink-0 text-right">
                    <p className="font-display text-xl font-semibold">{s?.total ?? 0}</p>
                    <p className="text-[11px] text-muted">{s?.won ?? 0} won</p>
                  </div>
                </Link>
              );
            })}
            {rows.length === 0 && <p className="p-6 text-sm text-muted">No accounts yet. Add the first one →</p>}
          </div>
        </div>
        <form action={createReferrer} className="card h-fit space-y-3 p-5">
          <p className="font-semibold">Add an account</p>
          <input name="name" required placeholder="Hospital, ASC, practice or manufacturer" className="field !py-2" />
          <select name="kind" defaultValue="hospital" className="field !py-2">
            {Object.entries(REFERRER_KINDS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
          </select>
          <input name="contact_name" placeholder="Contact person (buyer, OR director, rep…)" className="field !py-2" />
          <div className="grid grid-cols-2 gap-3">
            <input name="phone" placeholder="Phone" className="field !py-2" />
            <input name="fax" placeholder="Fax" className="field !py-2" />
          </div>
          <input name="email" type="email" placeholder="E-mail" className="field !py-2" />
          <input name="address" placeholder="Address" className="field !py-2" />
          <textarea name="notes" rows={2} placeholder="Notes (best time to call, who signs orders…)" className="field !py-2" />
          <button className="btn-teal w-full !py-2">Save</button>
        </form>
      </div>
    </>
  );
}
