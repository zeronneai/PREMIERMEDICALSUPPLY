import Link from "next/link";
import { EventForm, EventRow } from "@/components/portal/LeadCrm";
import { PageHead } from "@/components/portal/ui";
import { addDays, dayKey, eventKind, timeLabel, type CalEvent } from "@/lib/crm";
import { requireStaff, todayElPaso } from "@/lib/portal";

export const metadata = { title: "Calendar" };

type Item = { key: string; day: string; label: string; dot: string; href?: string; muted?: boolean; time?: string };
type Ev = CalEvent & { leads: { full_name: string; reference: string } | null };

export default async function CalendarPage({ searchParams }: { searchParams: Promise<{ m?: string }> }) {
  const sp = await searchParams;
  const today = todayElPaso();
  const month = /^\d{4}-\d{2}$/.test(sp.m ?? "") ? sp.m! : today.slice(0, 7);
  const first = `${month}-01`;
  const [y, mo] = month.split("-").map(Number);
  const daysIn = new Date(Date.UTC(y, mo, 0)).getUTCDate();
  const last = `${month}-${String(daysIn).padStart(2, "0")}`;
  const lead = new Date(`${first}T12:00:00Z`).getUTCDay(); // 0 = Sunday
  const gridStart = addDays(first, -lead);
  const cells = Math.ceil((lead + daysIn) / 7) * 7;
  const prev = new Date(Date.UTC(y, mo - 2, 1)).toISOString().slice(0, 7);
  const next = new Date(Date.UTC(y, mo, 1)).toISOString().slice(0, 7);
  const gridEnd = addDays(gridStart, cells);

  const { supabase } = await requireStaff();
  const [{ data: events }, { data: follow }, { data: cases }, { data: staff }, { data: upcoming }] = await Promise.all([
    supabase.from("events").select("*, leads(full_name, reference)").gte("starts_at", `${addDays(gridStart, -1)}T00:00:00Z`).lt("starts_at", `${addDays(gridEnd, 1)}T12:00:00Z`).order("starts_at"),
    supabase.from("leads").select("id, full_name, reference, next_follow_up").gte("next_follow_up", gridStart).lt("next_follow_up", gridEnd).not("status", "in", "(delivered,lost)"),
    supabase.from("leads").select("id, full_name, organization, case_date").gte("case_date", gridStart).lt("case_date", gridEnd).not("status", "in", "(lost)"),
    supabase.from("staff").select("email, full_name").eq("active", true).order("email"),
    supabase.from("events").select("*, leads(full_name, reference)").eq("status", "scheduled").gte("starts_at", `${today}T00:00:00Z`).lt("starts_at", `${addDays(today, 15)}T00:00:00Z`).order("starts_at").limit(30),
  ]);

  const items: Item[] = [
    ...((events ?? []) as Ev[]).map((e) => ({
      key: `e${e.id}`, day: dayKey(e.starts_at), label: e.title, dot: eventKind(e.kind).dot,
      href: e.lead_id ? `/portal/leads/${e.lead_id}` : undefined, muted: e.status !== "scheduled", time: e.all_day ? undefined : timeLabel(e.starts_at),
    })),
    ...(follow ?? []).map((l) => ({ key: `f${l.id}`, day: l.next_follow_up as string, label: `Follow up: ${l.full_name}`, dot: "bg-amber-500", href: `/portal/leads/${l.id}` })),
    ...((cases ?? []) as { id: string; full_name: string; organization: string | null; case_date: string }[]).map((c) => ({
      key: `c${c.id}`, day: c.case_date, label: `Case: ${c.organization || c.full_name}`, dot: "bg-rose-500", href: `/portal/leads/${c.id}`,
    })),
  ];
  const byDay = new Map<string, Item[]>();
  for (const it of items) byDay.set(it.day, [...(byDay.get(it.day) ?? []), it]);
  const title = new Date(`${first}T12:00:00Z`).toLocaleDateString("en-US", { month: "long", year: "numeric", timeZone: "UTC" });

  return (
    <>
      <PageHead
        title="Calendar"
        sub="Case dates, in-services, demos, follow-ups, interviews and education events in one place."
        actions={
          <>
            <Link href={`/portal/calendar?m=${prev}`} className="btn-ghost !py-2">←</Link>
            <Link href="/portal/calendar" className="btn-ghost !py-2">Today</Link>
            <Link href={`/portal/calendar?m=${next}`} className="btn-ghost !py-2">→</Link>
          </>
        }
      />
      <div className="card overflow-hidden">
        <div className="flex items-center justify-between border-b border-line px-5 py-3">
          <p className="font-display text-xl font-semibold">{title}</p>
          <p className="hidden gap-4 text-xs text-muted sm:flex">
            <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-rose-500" />Case</span>
            <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-violet-500" />In-service</span>
            <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-teal" />Demo</span>
            <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-amber-500" />Follow-up</span>
            <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-heart" />Event</span>
          </p>
        </div>
        <div className="grid grid-cols-7 border-b border-line bg-cream text-center text-[11px] font-semibold uppercase tracking-wider text-muted">
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => <div key={d} className="py-2">{d}</div>)}
        </div>
        <div className="grid grid-cols-7">
          {Array.from({ length: cells }, (_, i) => {
            const day = addDays(gridStart, i);
            const inMonth = day >= first && day <= last;
            const list = byDay.get(day) ?? [];
            return (
              <div key={day} className={`min-h-24 border-b border-r border-line p-1.5 sm:min-h-28 ${inMonth ? "" : "bg-cream/60"}`}>
                <p className={`mb-1 inline-flex h-6 w-6 items-center justify-center rounded-full text-xs font-semibold ${day === today ? "bg-heart text-white" : inMonth ? "text-ink" : "text-muted"}`}>{Number(day.slice(8))}</p>
                <ul className="space-y-0.5">
                  {list.slice(0, 4).map((it) => {
                    const inner = (
                      <span className={`flex items-center gap-1 truncate rounded px-1 py-0.5 text-[11px] leading-tight hover:bg-cream ${it.muted ? "text-muted line-through" : "text-ink"}`}>
                        <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${it.dot}`} />
                        <span className="truncate">{it.time ? `${it.time} ` : ""}{it.label}</span>
                      </span>
                    );
                    return <li key={it.key}>{it.href ? <Link href={it.href}>{inner}</Link> : inner}</li>;
                  })}
                  {list.length > 4 && <li className="px-1 text-[11px] font-semibold text-muted">+{list.length - 4} more</li>}
                </ul>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-6 grid gap-5 xl:grid-cols-[1.2fr_1fr]">
        <div className="card p-5">
          <p className="font-semibold">Next 2 weeks</p>
          <ul className="mt-3 space-y-2">
            {((upcoming ?? []) as Ev[]).map((e) => <EventRow key={e.id} e={e} showLead />)}
            {!upcoming?.length && <li className="text-sm text-muted">Nothing scheduled. Add deliveries from a request, or events here.</li>}
          </ul>
        </div>
        <div className="card p-5">
          <p className="font-semibold">Add to calendar</p>
          <p className="mt-1 text-sm text-ink-soft">For health fairs, visits to clinics, team meetings. Deliveries for a customer are easier to add from their request page.</p>
          <EventForm staff={staff ?? []} />
        </div>
      </div>
    </>
  );
}
