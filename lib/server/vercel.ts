import "server-only";

/**
 * Vercel Web Analytics (public query API):
 *   GET https://api.vercel.com/v1/query/web-analytics/visits/count
 *   GET https://api.vercel.com/v1/query/web-analytics/visits/aggregate
 * Needs VERCEL_API_TOKEN + VERCEL_PROJECT_ID (and VERCEL_TEAM_ID when the project is in a team).
 * Production traffic only. Every call is best-effort: on any error we return null and the
 * portal falls back to its own page_events numbers.
 */
const BASE = "https://api.vercel.com/v1/query/web-analytics/visits";

export const vercelConfigured = () => Boolean(process.env.VERCEL_API_TOKEN && process.env.VERCEL_PROJECT_ID);

export const vercelDashboardUrl = () => {
  const team = process.env.VERCEL_TEAM_SLUG;
  const project = process.env.VERCEL_PROJECT_NAME;
  return team && project ? `https://vercel.com/${team}/${project}` : "https://vercel.com/dashboard";
};

type Totals = { visitors: number; pageviews: number };
export type VRow = { label: string; total: number; visitors: number };
export type VDay = { day: string; visitors: number; pageviews: number };

async function call(path: "count" | "aggregate", params: Record<string, string | string[]>) {
  const token = process.env.VERCEL_API_TOKEN;
  const projectId = process.env.VERCEL_PROJECT_ID;
  if (!token || !projectId) return null;
  const qs = new URLSearchParams({ projectId });
  if (process.env.VERCEL_TEAM_ID) qs.set("teamId", process.env.VERCEL_TEAM_ID);
  for (const [k, v] of Object.entries(params)) (Array.isArray(v) ? v : [v]).forEach((x) => qs.append(k, x));
  try {
    const res = await fetch(`${BASE}/${path}?${qs}`, {
      headers: { Authorization: `Bearer ${token}` },
      next: { revalidate: 600 },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) {
      console.error("[vercel analytics]", path, res.status);
      return null;
    }
    return (await res.json()) as { data: unknown };
  } catch (e) {
    console.error("[vercel analytics]", (e as Error).message);
    return null;
  }
}

const range = (days: number) => {
  const until = new Date();
  const since = new Date(until.getTime() - days * 864e5);
  return { since: since.toISOString(), until: until.toISOString() };
};
const num = (v: unknown) => (typeof v === "number" ? v : Number(v) || 0);

export async function vercelTotals(since: string, until: string): Promise<Totals | null> {
  const r = await call("count", { since, until });
  if (!r) return null;
  const d = r.data as Record<string, unknown>;
  return { visitors: num(d.visitors), pageviews: num(d.pageviews) };
}

export async function vercelDaily(days: number): Promise<VDay[] | null> {
  const r = await call("aggregate", { ...range(days), by: "day", limit: "100" });
  if (!r || !Array.isArray(r.data)) return null;
  return (r.data as Record<string, unknown>[])
    .map((x) => ({ day: String(x.timestamp ?? "").slice(0, 10), visitors: num(x.visitors), pageviews: num(x.pageviews) }))
    .filter((x) => x.day)
    .sort((a, b) => a.day.localeCompare(b.day));
}

const EMPTY: Record<string, string> = { referrerHostname: "Direct", requestPath: "/", country: "Unknown", deviceType: "Unknown", osName: "Unknown", browserName: "Unknown" };

export async function vercelBreakdown(dimension: "requestPath" | "referrerHostname" | "country" | "deviceType" | "browserName", days: number, limit = 8): Promise<VRow[] | null> {
  const r = await call("aggregate", { ...range(days), by: dimension, limit: String(limit) });
  if (!r || !Array.isArray(r.data)) return null;
  return (r.data as Record<string, unknown>[])
    .map((x) => ({ label: String(x[dimension] || EMPTY[dimension] || "—"), total: num(x.pageviews), visitors: num(x.visitors) }))
    .sort((a, b) => (a.label === "Others" ? 1 : b.label === "Others" ? -1 : b.total - a.total));
}

/** Everything the portal and the daily e-mail need, in parallel. */
export async function vercelSummary(days: number) {
  if (!vercelConfigured()) return null;
  const { since, until } = range(days);
  const prev = { since: new Date(Date.parse(since) - days * 864e5).toISOString(), until: since };
  const [totals, before, daily, pages, refs, countries, devices] = await Promise.all([
    vercelTotals(since, until),
    vercelTotals(prev.since, prev.until),
    vercelDaily(days),
    vercelBreakdown("requestPath", days, 10),
    vercelBreakdown("referrerHostname", days),
    vercelBreakdown("country", days, 6),
    vercelBreakdown("deviceType", days, 3),
  ]);
  if (!totals) return null;
  return { totals, before, daily: daily ?? [], pages: pages ?? [], refs: refs ?? [], countries: countries ?? [], devices: devices ?? [] };
}
