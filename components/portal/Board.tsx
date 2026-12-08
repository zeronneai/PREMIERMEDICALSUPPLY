"use client";
import Link from "next/link";
import { useOptimistic, useTransition, useState } from "react";
import { setStatus } from "@/lib/portal-actions";
import type { Lead } from "@/lib/portal";
import { audienceMeta, specialtyName, typeMeta } from "@/lib/labels";

const COLS = [
  { key: "new", label: "New", dot: "bg-heart" },
  { key: "contacted", label: "Contacted", dot: "bg-amber-500" },
  { key: "verifying", label: "In review", dot: "bg-violet-500" },
  { key: "ordered", label: "Approved", dot: "bg-teal" },
  { key: "delivered", label: "Won", dot: "bg-emerald-600" },
  { key: "lost", label: "Closed", dot: "bg-stone-400" },
] as const;


export function Board({ leads }: { leads: Lead[] }) {
  const [, start] = useTransition();
  const [items, move] = useOptimistic(leads, (state, { id, status }: { id: string; status: string }) =>
    state.map((l) => (l.id === id ? { ...l, status: status as Lead["status"] } : l))
  );
  const [over, setOver] = useState<string | null>(null);

  const drop = (status: string, id: string) => {
    const lead = items.find((l) => l.id === id);
    if (!lead || lead.status === status) return;
    start(async () => {
      move({ id, status });
      await setStatus(id, status);
    });
  };

  return (
    <div className="-mx-4 overflow-x-auto px-4 pb-4 sm:-mx-8 sm:px-8">
      <div className="grid min-w-[1180px] grid-cols-6 gap-3">
        {COLS.map((c) => {
          const col = items.filter((l) => l.status === c.key);
          const value = col.reduce((a, l) => a + (Number(l.estimated_value) || 0), 0);
          return (
            <section
              key={c.key}
              onDragOver={(e) => { e.preventDefault(); setOver(c.key); }}
              onDragLeave={() => setOver(null)}
              onDrop={(e) => { e.preventDefault(); setOver(null); drop(c.key, e.dataTransfer.getData("text/plain")); }}
              className={`flex min-h-[60vh] flex-col rounded-2xl p-2.5 transition ${over === c.key ? "bg-teal-wash ring-2 ring-teal/40" : "bg-[#efe7db]"}`}
            >
              <header className="flex items-center justify-between px-1.5 pb-2.5 pt-1">
                <span className="flex items-center gap-2 text-sm font-semibold"><span className={`h-2 w-2 rounded-full ${c.dot}`} />{c.label}</span>
                <span className="text-xs text-muted">{col.length}{value ? ` · $${value.toLocaleString()}` : ""}</span>
              </header>
              <div className="flex flex-1 flex-col gap-2">
                {col.map((l) => (
                  <article
                    key={l.id}
                    draggable
                    onDragStart={(e) => e.dataTransfer.setData("text/plain", l.id)}
                    className="cursor-grab rounded-xl border border-line bg-white p-3 shadow-sm active:cursor-grabbing"
                  >
                    <Link href={`/portal/leads/${l.id}`} className="block font-semibold leading-snug hover:text-teal-deep">
                      {l.priority === "high" && <span className="mr-1 text-heart">●</span>}{l.full_name}
                    </Link>
                    <p className="mt-1 text-xs text-muted">{l.reference} · {typeMeta(l.type).label}{l.language === "es" ? " · ES" : ""}</p>
                    {(l.organization || l.audience) && (
                      <p className="mt-1 flex items-center gap-1.5 truncate text-[11px] text-ink-soft">
                        {audienceMeta(l.audience) && <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${audienceMeta(l.audience)!.dot}`} />}
                        {l.organization || audienceMeta(l.audience)?.short}{l.specialties?.[0] ? ` · ${specialtyName(l.specialties[0])}` : ""}
                      </p>
                    )}
                    {(l.assigned_to || l.next_follow_up) && (
                      <p className="mt-2 flex justify-between text-[11px] text-ink-soft">
                        <span>{l.assigned_to?.split("@")[0]}</span>
                        <span>{l.next_follow_up ? `↻ ${l.next_follow_up.slice(5)}` : ""}</span>
                      </p>
                    )}
                    {/* Keyboard / touch fallback for moving cards */}
                    <select
                      aria-label="Move to"
                      value={l.status}
                      onChange={(e) => drop(e.target.value, l.id)}
                      className="mt-2 w-full rounded-lg border border-line bg-cream px-2 py-1 text-xs"
                    >
                      {COLS.map((o) => <option key={o.key} value={o.key}>{o.label}</option>)}
                    </select>
                  </article>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
