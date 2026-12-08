"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireStaff, STATUSES } from "./portal";
import { AUDIENCE_LIST, REQUEST_TYPES } from "./labels";
import { specialties } from "./content";

const statusKeys = STATUSES.map((s) => s.key) as string[];
const clean = (v: FormDataEntryValue | null, max = 500) => {
  const s = typeof v === "string" ? v.trim() : "";
  return s ? s.slice(0, max) : null;
};

async function staffOrThrow() {
  const ctx = await requireStaff();
  if (!ctx.staff?.active) throw new Error("Not authorized");
  return ctx;
}

export async function setStatus(id: string, status: string) {
  if (!statusKeys.includes(status)) return;
  const { supabase } = await staffOrThrow();
  await supabase.from("leads").update({ status }).eq("id", id);
  revalidatePath("/portal", "layout");
}

export async function updateLead(id: string, form: FormData) {
  const { supabase } = await staffOrThrow();
  const status = clean(form.get("status"), 20);
  const priority = clean(form.get("priority"), 10);
  const value = clean(form.get("estimated_value"), 12);
  const patch: Record<string, unknown> = {
    assigned_to: clean(form.get("assigned_to"), 160)?.toLowerCase() ?? null,
    next_follow_up: clean(form.get("next_follow_up"), 10),
    estimated_value: value && !Number.isNaN(Number(value)) ? Number(value) : null,
    recurring: form.get("recurring") === "on",
    lost_reason: clean(form.get("lost_reason"), 300),
    tags: (clean(form.get("tags"), 300) ?? "")
      .split(",")
      .map((t) => t.trim().toLowerCase())
      .filter(Boolean)
      .slice(0, 12),
  };
  if (status && statusKeys.includes(status)) patch.status = status;
  if (priority && ["low", "normal", "high"].includes(priority)) patch.priority = priority;
  await supabase.from("leads").update(patch).eq("id", id);
  revalidatePath(`/portal/leads/${id}`);
  revalidatePath("/portal", "layout");
}

export async function addActivity(id: string, form: FormData) {
  const { supabase, email } = await staffOrThrow();
  const body = clean(form.get("body"), 4000);
  const kind = clean(form.get("kind"), 10) ?? "note";
  if (!body) return;
  await supabase.from("lead_activities").insert({
    lead_id: id,
    body,
    kind: ["note", "call", "text", "email"].includes(kind) ? kind : "note",
    author_email: email,
  });
  revalidatePath(`/portal/leads/${id}`);
}

export async function createLead(form: FormData) {
  const { supabase, email } = await staffOrThrow();
  const full_name = clean(form.get("full_name"), 120);
  if (!full_name) throw new Error("Name is required");
  const phone = clean(form.get("phone"), 30);
  const slugs = specialties.map((s) => s.slug);
  const picked = form.getAll("specialties").filter((p): p is string => typeof p === "string" && slugs.includes(p));
  const audience = clean(form.get("audience"), 20);
  const type = clean(form.get("type"), 20);
  const caseDate = clean(form.get("case_date"), 10);
  const { data, error } = await supabase
    .from("leads")
    .insert({
      type: type && REQUEST_TYPES.some((t) => t.key === type) ? type : "contact",
      audience: audience && AUDIENCE_LIST.some((a) => a.key === audience) ? audience : null,
      specialties: picked,
      source: clean(form.get("source"), 20) ?? "phone",
      full_name,
      phone: phone && phone.replace(/\D/g, "").length >= 7 ? phone : null,
      email: clean(form.get("email"), 160)?.toLowerCase() ?? null,
      job_title: clean(form.get("job_title"), 120),
      organization: clean(form.get("organization"), 160),
      product_interest: clean(form.get("product_interest"), 300),
      case_date: caseDate && /^\d{4}-\d{2}-\d{2}$/.test(caseDate) ? caseDate : null,
      language: clean(form.get("language"), 2),
      message: clean(form.get("message"), 2000),
      priority: type === "case_support" ? "high" : "normal",
      assigned_to: email,
      consent: true,
    })
    .select("id")
    .single();
  if (error || !data) throw new Error(error?.message || "Could not create request");
  revalidatePath("/portal", "layout");
  redirect(`/portal/leads/${data.id}`);
}

export async function addStaff(form: FormData) {
  const { supabase, staff } = await staffOrThrow();
  if (staff?.role !== "admin") throw new Error("Admins only");
  const email = clean(form.get("email"), 160)?.toLowerCase();
  if (!email) return;
  await supabase.from("staff").upsert({
    email,
    full_name: clean(form.get("full_name"), 120),
    role: form.get("role") === "admin" ? "admin" : "staff",
    active: true,
  });
  revalidatePath("/portal/team");
}

export async function toggleStaff(email: string, active: boolean) {
  const { supabase, staff, email: me } = await staffOrThrow();
  if (staff?.role !== "admin" || email === me) return;
  await supabase.from("staff").update({ active }).eq("email", email);
  revalidatePath("/portal/team");
}

export async function signOut() {
  const { supabase } = await requireStaff();
  await supabase.auth.signOut();
  redirect("/portal/login");
}
