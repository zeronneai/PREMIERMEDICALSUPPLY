// Shared CRM constants and helpers (safe for server and client).
export const TZ = "America/Denver"; // El Paso

export const EVENT_KINDS = [
  { key: "case_coverage", label: "Case coverage", cls: "bg-rose-50 text-rose-800", dot: "bg-rose-500" },
  { key: "inservice", label: "In-service", cls: "bg-violet-50 text-violet-800", dot: "bg-violet-500" },
  { key: "demo", label: "Demo / evaluation", cls: "bg-teal-wash text-teal-ink", dot: "bg-teal" },
  { key: "meeting", label: "Meeting", cls: "bg-sky-50 text-sky-800", dot: "bg-sky-500" },
  { key: "follow_up", label: "Follow-up", cls: "bg-amber-50 text-amber-800", dot: "bg-amber-500" },
  { key: "interview", label: "Interview", cls: "bg-emerald-50 text-emerald-800", dot: "bg-emerald-600" },
  { key: "event", label: "Education event", cls: "bg-heart-wash text-heart-deep", dot: "bg-heart" },
  { key: "other", label: "Other", cls: "bg-stone-100 text-stone-700", dot: "bg-stone-400" },
] as const;
export const eventKind = (k: string) => EVENT_KINDS.find((e) => e.key === k) ?? EVENT_KINDS[EVENT_KINDS.length - 1];

export const DOC_STATUSES = [
  { key: "needed", label: "Needed", cls: "bg-heart-wash text-heart-deep" },
  { key: "requested", label: "Requested", cls: "bg-amber-50 text-amber-800" },
  { key: "received", label: "Received", cls: "bg-emerald-50 text-emerald-800" },
  { key: "not_needed", label: "N/A", cls: "bg-stone-100 text-stone-600" },
] as const;

export const REFERRER_KINDS: Record<string, string> = {
  hospital: "Hospital",
  asc: "Surgery center (ASC)",
  practice: "Physician practice",
  manufacturer: "Manufacturer",
  gpo: "GPO / IDN",
  physician: "Physician",
  clinic: "Clinic",
  other: "Other",
};
export type CalEvent = {
  id: string; title: string; kind: string; starts_at: string; ends_at: string | null; all_day: boolean;
  status: string; lead_id: string | null; assigned_to: string | null; location: string | null; notes: string | null;
};
export type RefillPlan = {
  id: string; lead_id: string; products: string[]; quantity: string | null; interval_days: number; next_date: string;
  reminder_days_before: number; last_reminded_at: string | null; active: boolean; notes: string | null;
};
export type Referrer = {
  id: string; created_at: string; name: string; kind: string; contact_name: string | null; phone: string | null;
  fax: string | null; email: string | null; address: string | null; notes: string | null; active: boolean;
};
export type Template = { id: number; name: string; language: string; channel: string; body: string; sort: number; active: boolean };

/** "YYYY-MM-DDTHH:mm" in El Paso time → ISO UTC. */
export function elPasoToIso(local: string): string | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})(?:T(\d{2}):(\d{2}))?$/.exec(local);
  if (!m) return null;
  const [y, mo, d, h = "9", mi = "0"] = m.slice(1);
  const guess = Date.UTC(+y, +mo - 1, +d, +h, +mi);
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-US", { timeZone: TZ, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" })
      .formatToParts(new Date(guess)).map((p) => [p.type, p.value]),
  );
  const asLocal = Date.UTC(+parts.year, +parts.month - 1, +parts.day, +parts.hour, +parts.minute);
  return new Date(guess + (guess - asLocal)).toISOString();
}

/** ISO → "YYYY-MM-DD" in El Paso. */
export const dayKey = (iso: string) => new Date(iso).toLocaleDateString("en-CA", { timeZone: TZ });
export const timeLabel = (iso: string) => new Date(iso).toLocaleTimeString("en-US", { timeZone: TZ, hour: "numeric", minute: "2-digit" });

export function addDays(day: string, n: number) {
  const d = new Date(`${day}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

export function fillTemplate(body: string, v: { name?: string; reference?: string; date?: string }) {
  return body
    .replaceAll("{{name}}", (v.name ?? "").split(" ")[0] || "")
    .replaceAll("{{reference}}", v.reference ?? "")
    .replaceAll("{{date}}", v.date ?? "");
}
