import { PageHead } from "@/components/portal/ui";
import { Board } from "@/components/portal/Board";
import Link from "next/link";
import { AUDIENCE_LIST, requireStaff, type Lead } from "@/lib/portal";

export const metadata = { title: "Pipeline" };

export default async function Pipeline({ searchParams }: { searchParams: Promise<{ all?: string; audience?: string }> }) {
  const { all, audience } = await searchParams;
  const { supabase } = await requireStaff();
  let q = supabase
    .from("leads")
    .select("id, reference, created_at, updated_at, type, status, priority, full_name, organization, audience, specialties, language, assigned_to, next_follow_up, estimated_value")
    .order("created_at", { ascending: false })
    .limit(400);
  // Closed columns show only the last 30 days unless ?all=1
  if (!all) q = q.or(`status.in.(new,contacted,verifying,ordered),updated_at.gte.${new Date(Date.now() - 30 * 864e5).toISOString()}`);
  if (audience && AUDIENCE_LIST.some((a) => a.key === audience)) q = q.eq("audience", audience);
  const { data } = await q;
  const tab = (k?: string) => `rounded-full px-3 py-1 text-sm font-medium ring-1 ${audience === k ? "bg-ink text-white ring-ink" : "ring-line hover:bg-white"}`;
  return (
    <>
      <PageHead title="Pipeline" sub="Drag a card to move it to the next stage. Won and closed show the last 30 days." />
      <div className="mb-4 flex flex-wrap gap-2">
        <Link href="/portal/pipeline" className={tab(undefined)}>All areas</Link>
        {AUDIENCE_LIST.filter((a) => a.key !== "other").map((a) => (
          <Link key={a.key} href={`/portal/pipeline?audience=${a.key}`} className={tab(a.key)}><span className={`mr-1.5 inline-block h-2 w-2 rounded-full ${a.dot}`} />{a.label}</Link>
        ))}
      </div>
      <Board leads={(data ?? []) as Lead[]} />
    </>
  );
}
