import { PageHead } from "@/components/portal/ui";
import { Board } from "@/components/portal/Board";
import { requireStaff, type Lead } from "@/lib/portal";

export const metadata = { title: "Pipeline" };

export default async function Pipeline({ searchParams }: { searchParams: Promise<{ all?: string }> }) {
  const { all } = await searchParams;
  const { supabase } = await requireStaff();
  let q = supabase
    .from("leads")
    .select("id, reference, created_at, updated_at, type, status, priority, full_name, products, language, assigned_to, next_follow_up, estimated_value")
    .order("created_at", { ascending: false })
    .limit(400);
  // Closed columns show only the last 30 days unless ?all=1
  if (!all) q = q.or(`status.in.(new,contacted,verifying,ordered),updated_at.gte.${new Date(Date.now() - 30 * 864e5).toISOString()}`);
  const { data } = await q;
  return (
    <>
      <PageHead title="Pipeline" sub="Drag a card to move it to the next stage. Delivered and lost show the last 30 days." />
      <Board leads={(data ?? []) as Lead[]} />
    </>
  );
}
