import Link from "next/link";
import { PageHead } from "@/components/portal/ui";
import { AUDIENCE_LIST, requireStaff, typeMeta } from "@/lib/portal";
import { portfolio, specialties } from "@/lib/content";

export const metadata = { title: "By specialty" };

type Row = { specialties: string[]; status: string; type: string; audience: string | null };

export default async function SpecialtiesBoard() {
  const { supabase } = await requireStaff();
  const { data } = await supabase.from("leads").select("specialties, status, type, audience").limit(10000);
  const rows = (data ?? []) as Row[];
  const untagged = rows.filter((r) => !r.specialties?.length && r.type !== "job_application").length;

  return (
    <>
      <PageHead title="Requests by specialty" sub="Each card counts the requests tagged with that specialty. Click a card, an area or a type to open that list." />
      <div className="grid gap-4 md:grid-cols-2 2xl:grid-cols-3">
        {specialties.map((s) => {
          const mine = rows.filter((r) => r.specialties?.includes(s.slug));
          const open = mine.filter((r) => ["new", "contacted", "verifying", "ordered"].includes(r.status)).length;
          const fresh = mine.filter((r) => r.status === "new").length;
          const byType = new Map<string, number>();
          const byArea = new Map<string, number>();
          mine.forEach((r) => { byType.set(r.type, (byType.get(r.type) ?? 0) + 1); if (r.audience) byArea.set(r.audience, (byArea.get(r.audience) ?? 0) + 1); });
          return (
            <div key={s.slug} className="card flex flex-col p-5">
              <div className="flex items-start justify-between gap-3">
                <Link href={`/portal/leads?specialty=${s.slug}`} className="font-display text-2xl font-semibold leading-tight text-ink hover:text-teal-deep">{s.name.en}</Link>
                {fresh > 0 && <span className="shrink-0 rounded-full bg-heart px-2 py-0.5 text-xs font-bold text-white">{fresh} new</span>}
              </div>
              <p className="mt-1 text-xs text-muted">{s.categories.map((c) => portfolio[c].name.en).join(" · ")}</p>
              <div className="mt-4 flex items-baseline gap-4">
                <p><span className="font-display text-4xl font-semibold">{mine.length}</span> <span className="text-sm text-muted">total</span></p>
                <p><span className="font-display text-2xl font-semibold text-teal-deep">{open}</span> <span className="text-sm text-muted">open</span></p>
              </div>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {AUDIENCE_LIST.filter((a) => byArea.get(a.key)).map((a) => (
                  <Link key={a.key} href={`/portal/leads?specialty=${s.slug}&audience=${a.key}`} className="inline-flex items-center gap-1.5 rounded-full bg-cream px-2.5 py-1 text-xs font-medium text-ink-soft ring-1 ring-line hover:bg-white">
                    <span className={`h-1.5 w-1.5 rounded-full ${a.dot}`} />{a.short} {byArea.get(a.key)}
                  </Link>
                ))}
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {[...byType.entries()].sort((a, b) => b[1] - a[1]).map(([t, n]) => (
                  <Link key={t} href={`/portal/leads?specialty=${s.slug}&type=${t}`} className={`rounded-md px-2 py-0.5 text-[11px] font-medium ring-1 ${typeMeta(t).cls}`}>{typeMeta(t).label} {n}</Link>
                ))}
                {mine.length === 0 && <span className="text-xs text-muted">No requests yet.</span>}
              </div>
            </div>
          );
        })}
      </div>
      {untagged > 0 && <p className="mt-5 text-sm text-muted">{untagged} request{untagged === 1 ? "" : "s"} without a specialty. <Link href="/portal/leads" className="font-semibold text-teal-deep hover:underline">See all requests →</Link></p>}
    </>
  );
}
