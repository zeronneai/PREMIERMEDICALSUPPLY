import { vercelTotals } from "@/lib/server/vercel";
import Link from "next/link";
import { DailyBars, Kpi, PageHead, StatusBadge, TypeBadge } from "@/components/portal/ui";
import { requireStaff, STATUSES, timeAgo, todayElPaso, type Lead } from "@/lib/portal";

export const metadata = { title: "Dashboard" };

type Daily = { day: string; pageviews: number; sessions: number; leads: number };

export default async function Dashboard() {
  const { supabase, staff } = await requireStaff();
  const now = Date.now();
  const d30 = new Date(now - 30 * 864e5).toISOString();
  const d60 = new Date(now - 60 * 864e5).toISOString();
  const today = todayElPaso();

  const [recent, statusRows, cur, prev, followUps, daily, vTotals] = await Promise.all([
    supabase.from("leads").select("id, reference, created_at, type, status, full_name, products, language").order("created_at", { ascending: false }).limit(8),
    supabase.from("leads").select("status"),
    supabase.from("leads").select("id", { count: "exact", head: true }).gte("created_at", d30),
    supabase.from("leads").select("id", { count: "exact", head: true }).gte("created_at", d60).lt("created_at", d30),
    supabase.from("leads").select("id", { count: "exact", head: true }).lte("next_follow_up", today).not("status", "in", "(delivered,lost)"),
    supabase.rpc("portal_traffic_daily", { p_days: 30 }),
    vercelTotals(d30, new Date().toISOString()),
  ]);

  const counts: Record<string, number> = {};
  (statusRows.data ?? []).forEach((r: { status: string }) => (counts[r.status] = (counts[r.status] ?? 0) + 1));
  const open = (counts.new ?? 0) + (counts.contacted ?? 0) + (counts.verifying ?? 0) + (counts.ordered ?? 0);
  const won = counts.delivered ?? 0;
  const closed = won + (counts.lost ?? 0);

  const days = (daily.data ?? []) as Daily[];
  const sessions30 = days.reduce((a, d) => a + Number(d.sessions), 0);
  const leads30 = cur.count ?? 0;
  const delta = prev.count ? ((leads30 - prev.count) / prev.count) * 100 : null;
  const conv = sessions30 ? (leads30 / sessions30) * 100 : 0;

  const hour = Number(new Date().toLocaleString("en-US", { timeZone: "America/Denver", hour: "numeric", hour12: false }));
  const greet = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";

  return (
    <>
      <PageHead
        title={`${greet}${staff?.full_name ? `, ${staff.full_name.split(" ")[0]}` : ""}`}
        sub="Here's what's happening with requests and the website."
        actions={<><Link href="/portal/leads/new" className="btn-ghost !py-2">Log a call</Link><Link href="/portal/leads?status=new" className="btn-primary !py-2">Open new requests</Link></>}
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <Kpi label="Needs first contact" value={counts.new ?? 0} hint="status: New" href="/portal/leads?status=new" />
        <Kpi label="Follow-ups due" value={followUps.count ?? 0} hint="today or overdue" href="/portal/leads?due=1" />
        <Kpi label="Requests · 30 days" value={leads30} delta={delta} hint="vs. previous 30 days" />
        <Kpi label="Website visitors · 30 days" value={(vTotals?.visitors ?? sessions30).toLocaleString()} hint={vTotals ? `${vTotals.pageviews.toLocaleString()} page views · Vercel` : "unique sessions"} href="/portal/analytics" />
        <Kpi label="Visit → request" value={`${conv.toFixed(1)}%`} hint={`win rate ${closed ? Math.round((won / closed) * 100) : 0}% of closed`} />
      </div>

      <div className="mt-6 grid gap-4 xl:grid-cols-2">
        <DailyBars label="Requests per day" unit="requests" data={days.map((d) => ({ day: d.day, value: Number(d.leads) }))} />
        <DailyBars label="Website visits per day" unit="visits" data={days.map((d) => ({ day: d.day, value: Number(d.sessions) }))} />
      </div>

      <div className="mt-6 grid gap-4 xl:grid-cols-[1.6fr_1fr]">
        <div className="card overflow-hidden">
          <div className="flex items-center justify-between border-b border-line px-5 py-4">
            <p className="font-semibold">Latest requests</p>
            <Link href="/portal/leads" className="text-sm font-semibold text-teal-deep hover:underline">View all →</Link>
          </div>
          {(recent.data ?? []).length === 0 ? (
            <p className="px-5 py-10 text-center text-sm text-muted">No requests yet. They'll appear here the moment someone submits a form.</p>
          ) : (
            <ul className="divide-y divide-line">
              {(recent.data as Pick<Lead, "id" | "reference" | "created_at" | "type" | "status" | "full_name" | "language">[]).map((l) => (
                <li key={l.id}>
                  <Link href={`/portal/leads/${l.id}`} className="flex items-center gap-4 px-5 py-3.5 hover:bg-cream">
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-semibold">{l.full_name} {l.language === "es" && <span className="ml-1 rounded bg-sand px-1.5 text-[11px] font-bold text-ink-soft">ES</span>}</p>
                      <p className="mt-0.5 flex items-center gap-2 text-xs text-muted"><span className="font-mono">{l.reference}</span> <TypeBadge type={l.type} /></p>
                    </div>
                    <StatusBadge status={l.status} />
                    <span className="hidden w-20 text-right text-xs text-muted sm:block">{timeAgo(l.created_at)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="card p-5">
          <div className="flex items-center justify-between">
            <p className="font-semibold">Pipeline</p>
            <Link href="/portal/pipeline" className="text-sm font-semibold text-teal-deep hover:underline">Board →</Link>
          </div>
          <p className="mt-1 text-sm text-muted">{open} open · {won} delivered</p>
          <ul className="mt-5 space-y-3">
            {STATUSES.map((s) => {
              const n = counts[s.key] ?? 0;
              const total = Object.values(counts).reduce((a, b) => a + b, 0) || 1;
              return (
                <li key={s.key}>
                  <Link href={`/portal/leads?status=${s.key}`} className="block">
                    <div className="flex items-center justify-between text-sm">
                      <span className="flex items-center gap-2"><span className={`h-2 w-2 rounded-full ${s.dot}`} />{s.label}</span>
                      <span className="font-semibold tabular-nums">{n}</span>
                    </div>
                    <div className="mt-1.5 h-1.5 rounded-full bg-cream">
                      <div className={`h-full rounded-full ${s.dot}`} style={{ width: `${(n / total) * 100}%` }} />
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </>
  );
}
