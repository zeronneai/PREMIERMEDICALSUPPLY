import Link from "next/link";
import { DailyBars, Kpi, PageHead, RankList } from "@/components/portal/ui";
import { requireStaff } from "@/lib/portal";
import { vercelConfigured, vercelDashboardUrl, vercelSummary } from "@/lib/server/vercel";

export const metadata = { title: "Analytics" };

const RANGES = [7, 30, 90] as const;
const EVENT_LABELS: Record<string, string> = {
  call_click: "Tapped “Call”",
  text_click: "Tapped “Text”",
  email_click: "Tapped e-mail",
  directions_click: "Opened directions",
  lead_submit: "Submitted a form",
};

type Daily = { day: string; pageviews: number; sessions: number; leads: number };
type Row = { label: string; total: number };

export default async function Analytics({ searchParams }: { searchParams: Promise<{ days?: string }> }) {
  const { days: raw } = await searchParams;
  const days = RANGES.includes(Number(raw) as 7) ? Number(raw) : 30;
  const { supabase } = await requireStaff();
  const br = (dim: string, limit = 8) => supabase.rpc("portal_breakdown", { p_dimension: dim, p_days: days, p_limit: limit });

  const [vercel, daily, pages, refs, utm, devices, cities, langs, events, leadSources] = await Promise.all([
    vercelSummary(days),
    supabase.rpc("portal_traffic_daily", { p_days: days }),
    br("path", 10),
    br("referrer_host"),
    br("utm_source"),
    br("device", 3),
    br("city"),
    br("lang", 2),
    supabase.rpc("portal_event_counts", { p_days: days }),
    supabase.from("leads").select("source, type").gte("created_at", new Date(Date.now() - days * 864e5).toISOString()),
  ]);

  const d = (daily.data ?? []) as Daily[];
  const pv = d.reduce((a, x) => a + Number(x.pageviews), 0);
  const sessions = d.reduce((a, x) => a + Number(x.sessions), 0);
  const leads = d.reduce((a, x) => a + Number(x.leads), 0);
  const ev = ((events.data ?? []) as { name: string; total: number }[]).map((e) => ({ label: EVENT_LABELS[e.name] ?? e.name, total: Number(e.total) }));
  const calls = ev.find((e) => e.label === EVENT_LABELS.call_click)?.total ?? 0;

  const byType: Record<string, number> = {};
  (leadSources.data ?? []).forEach((l: { type: string }) => (byType[l.type] = (byType[l.type] ?? 0) + 1));
  const rows = (r: { data: unknown }) => ((r.data ?? []) as Row[]).map((x) => ({ label: x.label, total: Number(x.total) }));
  const langRows = rows(langs).map((r) => ({ ...r, label: r.label === "es" ? "Spanish pages" : r.label === "en" ? "English pages" : r.label }));

  return (
    <>
      <PageHead
        title="Website analytics"
        sub="First-party and anonymous: no cookies, no IP addresses stored."
        actions={
          <div className="flex rounded-full bg-white p-1 ring-1 ring-line">
            {RANGES.map((r) => (
              <Link key={r} href={`/portal/analytics?days=${r}`} className={`rounded-full px-4 py-1.5 text-sm font-semibold ${days === r ? "bg-ink text-white" : "text-ink-soft"}`}>{r}d</Link>
            ))}
          </div>
        }
      />
      <section className="mb-8 rounded-2xl border border-line bg-white p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-semibold">Vercel Analytics</p>
            <p className="text-sm text-ink-soft">Official numbers from Vercel (production only). Page speed (Speed Insights) is in the Vercel dashboard.</p>
          </div>
          <a href={vercelDashboardUrl()} target="_blank" rel="noopener" className="btn-ghost !py-2">Open in Vercel ↗</a>
        </div>
        {vercel ? (
          <>
            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              <Kpi label="Visitors" value={vercel.totals.visitors.toLocaleString()} delta={vercel.before?.visitors ? ((vercel.totals.visitors - vercel.before.visitors) / vercel.before.visitors) * 100 : null} hint={`vs previous ${days} days`} />
              <Kpi label="Page views" value={vercel.totals.pageviews.toLocaleString()} delta={vercel.before?.pageviews ? ((vercel.totals.pageviews - vercel.before.pageviews) / vercel.before.pageviews) * 100 : null} hint={`vs previous ${days} days`} />
              <Kpi label="Pages per visitor" value={vercel.totals.visitors ? (vercel.totals.pageviews / vercel.totals.visitors).toFixed(1) : "0"} />
            </div>
            {vercel.daily.length > 0 && <div className="mt-4"><DailyBars label="Visitors per day (Vercel)" unit="visitors" data={vercel.daily.map((x) => ({ day: x.day, value: x.visitors }))} /></div>}
            <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              <RankList title="Top pages" rows={vercel.pages} />
              <RankList title="Referrers" rows={vercel.refs} />
              <RankList title="Countries" rows={vercel.countries} />
              <RankList title="Devices" rows={vercel.devices} />
            </div>
          </>
        ) : (
          <p className="mt-4 rounded-xl bg-cream p-4 text-sm text-ink-soft">
            {vercelConfigured()
              ? "Vercel didn't return data yet. It shows up a few minutes after Web Analytics is enabled and the site gets visits."
              : "Not connected yet: add VERCEL_API_TOKEN and VERCEL_PROJECT_ID in Vercel to see these numbers here. The portal's own analytics below already work."}
          </p>
        )}
      </section>

      <p className="mb-3 text-sm font-bold uppercase tracking-wider text-muted">Portal analytics (calls, forms, conversions)</p>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <Kpi label="Visits" value={sessions.toLocaleString()} hint="unique sessions" />
        <Kpi label="Page views" value={pv.toLocaleString()} hint={sessions ? `${(pv / sessions).toFixed(1)} pages / visit` : undefined} />
        <Kpi label="Form requests" value={leads} hint="all sources" />
        <Kpi label="Call taps" value={calls} hint="tapped the phone number" />
        <Kpi label="Conversion" value={`${sessions ? (((leads + calls) / sessions) * 100).toFixed(1) : "0.0"}%`} hint="(requests + calls) / visits" />
      </div>
      <div className="mt-6 grid gap-4 xl:grid-cols-2">
        <DailyBars label="Visits per day" unit="visits" data={d.map((x) => ({ day: x.day, value: Number(x.sessions) }))} />
        <DailyBars label="Requests per day" unit="requests" data={d.map((x) => ({ day: x.day, value: Number(x.leads) }))} />
      </div>
      <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        <RankList title="Top pages" rows={rows(pages)} />
        <RankList title="Referring sites" rows={rows(refs)} />
        <RankList title="Campaigns (utm_source)" rows={rows(utm)} empty="Tag ads and social links with ?utm_source=… to see them here." />
        <RankList title="Actions taken" rows={ev} />
        <RankList title="Requests by type" rows={Object.entries(byType).map(([label, total]) => ({ label, total })).sort((a, b) => b.total - a.total)} />
        <RankList title="Cities" rows={rows(cities)} empty="City data appears once the site is deployed on Vercel." />
        <RankList title="Devices" rows={rows(devices)} />
        <RankList title="Language" rows={langRows} />
      </div>
    </>
  );
}
