import Link from "next/link";
import { statusMeta } from "@/lib/portal";
import { audienceMeta, specialtyName, typeMeta } from "@/lib/labels";

export function StatusBadge({ status }: { status: string }) {
  const m = statusMeta(status);
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ${m.cls}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${m.dot}`} />
      {m.label}
    </span>
  );
}

export function TypeBadge({ type }: { type: string }) {
  const m = typeMeta(type);
  return <span className={`inline-block whitespace-nowrap rounded-md px-2 py-0.5 text-xs font-medium ring-1 ${m.cls}`}>{m.label}</span>;
}

export function AudienceBadge({ audience, short }: { audience: string | null; short?: boolean }) {
  const m = audienceMeta(audience);
  if (!m) return <span className="text-xs text-muted">—</span>;
  return (
    <span className="inline-flex items-center gap-1.5 whitespace-nowrap text-xs font-semibold text-ink-soft">
      <span className={`h-2 w-2 rounded-full ${m.dot}`} />{short ? m.short : m.label}
    </span>
  );
}

export function SpecialtyTags({ list, max = 2 }: { list: string[] | null | undefined; max?: number }) {
  const l = list ?? [];
  if (!l.length) return null;
  return (
    <span className="inline-flex flex-wrap gap-1">
      {l.slice(0, max).map((s) => <span key={s} className="rounded bg-[#f6eddf] px-1.5 py-0.5 text-[11px] font-medium text-[#5f4725]">{specialtyName(s)}</span>)}
      {l.length > max && <span className="text-[11px] text-muted">+{l.length - max}</span>}
    </span>
  );
}

export function PageHead({ title, sub, actions }: { title: string; sub?: string; actions?: React.ReactNode }) {
  return (
    <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="text-[10.5px] font-bold uppercase tracking-[0.28em] text-teal-deep">Premier MedSource</p>
        <h1 className="mt-1.5 font-display text-[30px] font-extrabold leading-tight tracking-[-0.035em] text-ink md:text-[34px]">{title}</h1>
        {sub && <p className="mt-1 text-ink-soft">{sub}</p>}
      </div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </div>
  );
}

/** Stat tile: one headline number with an optional comparison. */
export function Kpi({ label, value, delta, hint, href, dark }: { label: string; value: string | number; delta?: number | null; hint?: string; href?: string; dark?: boolean }) {
  const body = (
    <div className={`kpi group relative h-full overflow-hidden rounded-[var(--radius-xl2)] p-5 transition duration-300 hover:-translate-y-0.5 ${dark ? "bg-[#13110f] text-cream shadow-[0_20px_40px_-24px_rgba(19,17,15,.8)] ring-1 ring-gold/25" : "border border-line bg-surface hover:border-gold/50 hover:shadow-[0_20px_40px_-28px_rgba(140,106,58,.55)]"}`}>
      <span aria-hidden className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-[#e2c48a] to-[#b48c4f] transition duration-500 group-hover:scale-x-100" />
      {dark && <span aria-hidden className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[radial-gradient(closest-side,rgba(226,196,138,.35),transparent)]" />}
      <p className={`relative text-sm font-medium ${dark ? "text-cream/70" : "text-ink-soft"}`}>{label}</p>
      <p className={`relative mt-2 font-display text-[30px] sm:text-[38px] font-extrabold leading-none tracking-[-0.04em] tabular-nums ${dark ? "text-gold-bright" : "text-ink"}`}>{value}</p>
      <p className={`relative mt-3 flex items-center gap-2 text-xs ${dark ? "text-cream/50" : "text-muted"}`}>
        {typeof delta === "number" && Number.isFinite(delta) && (
          <span className={`font-semibold ${delta >= 0 ? "text-emerald-700" : "text-heart-deep"}`}>
            {delta >= 0 ? "▲" : "▼"} {Math.abs(Math.round(delta))}%
          </span>
        )}
        {hint}
      </p>
    </div>
  );
  return href ? <Link href={href}>{body}</Link> : body;
}

/**
 * Single-series daily column chart. One series → no legend; the card title names it.
 * Hover (or focus) a column for its exact value.
 */
export function DailyBars({ data, label, unit }: { data: { day: string; value: number }[]; label: string; unit: string }) {
  const max = Math.max(1, ...data.map((d) => d.value));
  const total = data.reduce((a, d) => a + d.value, 0);
  const fmt = (d: string) => new Date(d + "T12:00:00").toLocaleDateString("en-US", { month: "short", day: "numeric" });
  const ticks = [0, Math.ceil(max / 2), max];
  return (
    <figure className="card p-5">
      <figcaption className="flex items-baseline justify-between">
        <span className="font-semibold">{label}</span>
        <span className="text-sm text-muted">{total.toLocaleString()} {unit}</span>
      </figcaption>
      <div className="mt-5 grid grid-cols-[28px_1fr] gap-2">
        <div className="relative h-44 text-right text-[11px] text-muted">
          {ticks.map((t) => (
            <span key={t} className="absolute right-0 -translate-y-1/2" style={{ bottom: `${(t / max) * 100}%`, transform: "translateY(50%)" }}>{t}</span>
          ))}
        </div>
        <div className="relative h-44">
          {ticks.map((t) => (
            <div key={t} className="absolute inset-x-0 border-t border-dashed border-line" style={{ bottom: `${(t / max) * 100}%` }} />
          ))}
          <div className="relative flex h-full items-end gap-[2px]">
            {data.map((d) => (
              <div key={d.day} tabIndex={0} className="group relative flex h-full flex-1 items-end outline-none" aria-label={`${fmt(d.day)}: ${d.value} ${unit}`}>
                <div className="w-full rounded-t-[4px] bg-teal transition group-hover:bg-teal-deep group-focus:bg-teal-deep" style={{ height: `${(d.value / max) * 100}%`, minHeight: d.value ? 3 : 0 }} />
                <div className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 hidden -translate-x-1/2 whitespace-nowrap rounded-lg bg-ink px-2.5 py-1.5 text-xs text-white shadow-lg group-hover:block group-focus:block">
                  <span className="text-white/60">{fmt(d.day)}</span> · <strong>{d.value}</strong> {unit}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="ml-[36px] mt-2 flex justify-between text-[11px] text-muted">
        <span>{data[0] && fmt(data[0].day)}</span>
        <span>{data.at(-1) && fmt(data.at(-1)!.day)}</span>
      </div>
    </figure>
  );
}

/** Ranked horizontal bars with the value written next to each bar. */
export function RankList({ title, rows, empty = "No data yet" }: { title: string; rows: { label: string; total: number }[]; empty?: string }) {
  const max = Math.max(1, ...rows.map((r) => r.total));
  return (
    <div className="card p-5">
      <p className="font-semibold">{title}</p>
      {rows.length === 0 ? (
        <p className="mt-4 text-sm text-muted">{empty}</p>
      ) : (
        <ul className="mt-4 space-y-2.5">
          {rows.map((r) => (
            <li key={r.label} className="grid grid-cols-[1fr_auto] items-center gap-3 text-sm" title={`${r.label}: ${r.total}`}>
              <div className="relative overflow-hidden rounded-md">
                <div className="absolute inset-y-0 left-0 rounded-md bg-teal-wash" style={{ width: `${(r.total / max) * 100}%` }} />
                <span className="relative block truncate px-2 py-1 text-ink">{r.label}</span>
              </div>
              <span className="tabular-nums font-semibold text-ink-soft">{r.total.toLocaleString()}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
