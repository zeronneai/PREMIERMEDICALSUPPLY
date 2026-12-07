import Link from "next/link";
import { PageHead } from "@/components/portal/ui";
import { refillDelivered, toggleRefill } from "@/lib/crm-actions";
import { addDays, type RefillPlan } from "@/lib/crm";
import { productName, requireStaff, todayElPaso } from "@/lib/portal";

export const metadata = { title: "Refills" };
type Row = RefillPlan & { leads: { full_name: string; reference: string; phone: string; language: string | null } | null };

export default async function RefillsPage({ searchParams }: { searchParams: Promise<{ show?: string }> }) {
  const sp = await searchParams;
  const paused = sp.show === "paused";
  const { supabase } = await requireStaff();
  const { data } = await supabase.from("refill_plans").select("*, leads(full_name, reference, phone, language)").eq("active", !paused).order("next_date").limit(300);
  const rows = (data ?? []) as Row[];
  const today = todayElPaso();
  const week = addDays(today, 7);
  const groups: [string, Row[]][] = paused
    ? [["Paused", rows]]
    : [
        ["Overdue", rows.filter((r) => r.next_date < today)],
        ["This week", rows.filter((r) => r.next_date >= today && r.next_date <= week)],
        ["Later", rows.filter((r) => r.next_date > week)],
      ];

  return (
    <>
      <PageHead
        title="Refills"
        sub="Recurring customers (monthly supplies). Set a plan from any request page. The daily e-mail reminds the team before each date."
        actions={<Link href={paused ? "/portal/refills" : "/portal/refills?show=paused"} className="btn-ghost !py-2">{paused ? "Show active" : "Show paused"}</Link>}
      />
      {rows.length === 0 && <div className="card p-8 text-center text-ink-soft">No {paused ? "paused" : "active"} refill plans yet. Open a request and use “Set up a refill plan”.</div>}
      <div className="space-y-6">
        {groups.filter(([, list]) => list.length).map(([label, list]) => (
          <section key={label}>
            <h2 className={`mb-2 text-sm font-bold uppercase tracking-wider ${label === "Overdue" ? "text-heart-deep" : "text-muted"}`}>{label} · {list.length}</h2>
            <div className="card divide-y divide-line">
              {list.map((r) => (
                <div key={r.id} className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="min-w-0">
                    <Link href={`/portal/leads/${r.lead_id}`} className="font-semibold text-ink hover:underline">{r.leads?.full_name}</Link>
                    <span className="ml-2 font-mono text-xs text-muted">{r.leads?.reference}</span>
                    <p className="mt-0.5 text-sm text-ink-soft">
                      <strong className={r.next_date < today ? "text-heart-deep" : "text-ink"}>{r.next_date}</strong> · every {r.interval_days} days
                      {r.quantity ? ` · ${r.quantity}` : r.products.length ? ` · ${r.products.map(productName).join(", ")}` : ""}
                    </p>
                  </div>
                  <div className="flex shrink-0 gap-2">
                    {r.leads && <a href={`tel:${r.leads.phone}`} className="btn-ghost !px-3 !py-1.5 text-xs">Call</a>}
                    {!paused && <form action={refillDelivered.bind(null, r.id)}><button className="btn-teal !px-3 !py-1.5 text-xs">Delivered</button></form>}
                    <form action={toggleRefill.bind(null, r.id, paused)}><button className="btn-ghost !px-3 !py-1.5 text-xs">{paused ? "Resume" : "Pause"}</button></form>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
