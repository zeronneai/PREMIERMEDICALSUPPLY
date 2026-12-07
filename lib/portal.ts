import "server-only";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { categories } from "@/lib/content";

export const STATUSES = [
  { key: "new", label: "New", hint: "Needs first contact", cls: "bg-heart-wash text-heart-deep ring-heart/20", dot: "bg-heart" },
  { key: "contacted", label: "Contacted", hint: "Talked to the customer", cls: "bg-amber-50 text-amber-800 ring-amber-200", dot: "bg-amber-500" },
  { key: "verifying", label: "Verifying", hint: "Coverage / Rx / documents", cls: "bg-violet-50 text-violet-800 ring-violet-200", dot: "bg-violet-500" },
  { key: "ordered", label: "Ordered", hint: "Order placed / scheduled", cls: "bg-teal-wash text-teal-ink ring-teal/20", dot: "bg-teal" },
  { key: "delivered", label: "Delivered", hint: "Won", cls: "bg-emerald-50 text-emerald-800 ring-emerald-200", dot: "bg-emerald-600" },
  { key: "lost", label: "Lost", hint: "Closed without order", cls: "bg-stone-100 text-stone-600 ring-stone-200", dot: "bg-stone-400" },
] as const;
export type Status = (typeof STATUSES)[number]["key"];
export const statusMeta = (k: string) => STATUSES.find((s) => s.key === k) ?? STATUSES[0];

export const TYPES: Record<string, string> = {
  supplies: "Supplies order",
  equipment: "Equipment",
  coverage: "Coverage check",
  referral: "Provider referral",
  contact: "Question",
  phone: "Phone call",
  walk_in: "Walk-in",
};

export const productName = (slug: string) => categories.find((c) => c.slug === slug)?.name.en ?? (slug === "other" ? "Other" : slug);

export type Lead = {
  id: string;
  reference: string;
  created_at: string;
  updated_at: string;
  type: string;
  status: Status;
  priority: "low" | "normal" | "high";
  assigned_to: string | null;
  next_follow_up: string | null;
  estimated_value: number | null;
  recurring: boolean;
  tags: string[];
  lost_reason: string | null;
  full_name: string;
  phone: string;
  email: string | null;
  preferred_contact: string | null;
  language: string | null;
  zip: string | null;
  for_whom: string | null;
  products: string[];
  payment_preference: string | null;
  insurance_plan: string | null;
  organization: string | null;
  referrer_role: string | null;
  message: string | null;
  source: string;
  page_path: string | null;
  landing_page: string | null;
  referrer: string | null;
  utm_source: string | null;
  utm_medium: string | null;
  utm_campaign: string | null;
};

/** Ensures the visitor is signed in AND on the staff allow-list. */
export async function requireStaff() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();
  if (!data.user) redirect("/portal/login");
  const email = (data.user.email || "").toLowerCase();
  const { data: staff } = await supabase.from("staff").select("email, full_name, role, active").eq("email", email).maybeSingle();
  return { supabase, user: data.user, email, staff: staff as { email: string; full_name: string | null; role: "admin" | "staff"; active: boolean } | null };
}

export function timeAgo(iso: string) {
  const s = Math.round((Date.now() - new Date(iso).getTime()) / 1000);
  if (s < 60) return "just now";
  const m = Math.round(s / 60);
  if (m < 60) return `${m}m ago`;
  const h = Math.round(m / 60);
  if (h < 24) return `${h}h ago`;
  const d = Math.round(h / 24);
  if (d < 30) return `${d}d ago`;
  return new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

export const fmtDate = (iso: string) =>
  new Date(iso).toLocaleString("en-US", { timeZone: "America/Denver", month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });

export const todayElPaso = () => new Date().toLocaleDateString("en-CA", { timeZone: "America/Denver" });
