import Link from "next/link";
import { notFound } from "next/navigation";
import { StatusBadge, TypeBadge } from "@/components/portal/ui";
import { updateReferrer } from "@/lib/crm-actions";
import { REFERRER_KINDS, type Referrer } from "@/lib/crm";
import { requireStaff, timeAgo } from "@/lib/portal";

export const metadata = { title: "Referrer" };

export default async function ReferrerPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();
  const { supabase } = await requireStaff();
  const [{ data }, { data: leads }] = await Promise.all([
    supabase.from("referrers").select("*").eq("id", id).maybeSingle(),
    supabase.from("leads").select("id, reference, full_name, status, type, created_at").eq("referrer_id", id).order("created_at", { ascending: false }).limit(200),
  ]);
  if (!data) notFound();
  const r = data as Referrer;
  const list = leads ?? [];
  const won = list.filter((l) => l.status === "delivered").length;

  return (
    <>
      <Link href="/portal/referrers" className="text-sm font-semibold text-ink-soft hover:text-ink">← Referrers</Link>
      <h1 className="h-display mt-3 text-3xl">{r.name}</h1>
      <p className="mt-1 text-ink-soft">{REFERRER_KINDS[r.kind]} · {list.length} referrals · {won} delivered{list.length ? ` (${Math.round((won / list.length) * 100)}%)` : ""}</p>
      <div className="mt-6 grid gap-5 xl:grid-cols-[1.4fr_1fr]">
        <div className="card divide-y divide-line">
          {list.map((l) => (
            <Link key={l.id} href={`/portal/leads/${l.id}`} className="flex items-center justify-between gap-3 p-4 hover:bg-cream">
              <div className="min-w-0">
                <p className="truncate font-semibold">{l.full_name} <span className="font-mono text-xs font-normal text-muted">{l.reference}</span></p>
                <p className="mt-1 flex items-center gap-2"><TypeBadge type={l.type} /><span className="text-xs text-muted">{timeAgo(l.created_at)}</span></p>
              </div>
              <StatusBadge status={l.status} />
            </Link>
          ))}
          {list.length === 0 && <p className="p-6 text-sm text-muted">No requests linked yet. Link them from each request page (“Referred by”).</p>}
        </div>
        <form action={updateReferrer.bind(null, r.id)} className="card h-fit space-y-3 p-5">
          <p className="font-semibold">Details</p>
          <input name="name" required defaultValue={r.name} className="field !py-2" />
          <select name="kind" defaultValue={r.kind} className="field !py-2">
            {Object.entries(REFERRER_KINDS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
          </select>
          <input name="contact_name" defaultValue={r.contact_name ?? ""} placeholder="Contact person" className="field !py-2" />
          <div className="grid grid-cols-2 gap-3">
            <input name="phone" defaultValue={r.phone ?? ""} placeholder="Phone" className="field !py-2" />
            <input name="fax" defaultValue={r.fax ?? ""} placeholder="Fax" className="field !py-2" />
          </div>
          <input name="email" type="email" defaultValue={r.email ?? ""} placeholder="E-mail" className="field !py-2" />
          <input name="address" defaultValue={r.address ?? ""} placeholder="Address" className="field !py-2" />
          <textarea name="notes" rows={3} defaultValue={r.notes ?? ""} placeholder="Notes" className="field !py-2" />
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="active" defaultChecked={r.active} className="h-4 w-4 accent-teal-deep" /> Active</label>
          <div className="flex gap-2">
            <button className="btn-teal flex-1 !py-2">Save</button>
            {r.phone && <a href={`tel:${r.phone}`} className="btn-ghost !py-2">Call</a>}
          </div>
        </form>
      </div>
    </>
  );
}
