import { specialties } from "@/lib/content";

const str = (v: unknown, max: number) => {
  if (typeof v !== "string") return null;
  const s = v.trim().replace(/\s+/g, " ");
  return s ? s.slice(0, max) : null;
};
const text = (v: unknown, max: number) => {
  if (typeof v !== "string") return null;
  const s = v.trim();
  return s ? s.slice(0, max) : null;
};
const oneOf = <T extends string>(v: unknown, list: readonly T[]): T | null =>
  typeof v === "string" && (list as readonly string[]).includes(v) ? (v as T) : null;

export const PUBLIC_TYPES = ["product_inquiry", "availability", "case_support", "evaluation", "partnership", "job_application", "contact"] as const;
export const AUDIENCES = ["surgeon_practice", "hospital_asc", "manufacturer", "candidate", "other"] as const;
const SLUGS = specialties.map((s) => s.slug);

export function parseLead(body: Record<string, unknown>) {
  const errors: string[] = [];
  const type = oneOf(body.type, PUBLIC_TYPES) ?? "contact";
  let audience = oneOf(body.audience, AUDIENCES);
  if (type === "job_application") audience = "candidate";
  if (type === "partnership") audience = audience ?? "manufacturer";

  const full_name = str(body.full_name, 120);
  if (!full_name) errors.push("full_name");
  const emailRaw = str(body.email, 160);
  const email = emailRaw && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailRaw) ? emailRaw.toLowerCase() : null;
  if (!email) errors.push("email");
  const phoneRaw = str(body.phone, 30);
  const phone = phoneRaw && phoneRaw.replace(/\D/g, "").length >= 7 ? phoneRaw : null;
  if (body.consent !== true) errors.push("consent");
  const organization = str(body.organization, 160);
  if (type === "partnership" && !organization) errors.push("organization");

  const caseRaw = str(body.case_date, 10);
  const case_date = caseRaw && /^\d{4}-\d{2}-\d{2}$/.test(caseRaw) ? caseRaw : null;
  const liRaw = str(body.linkedin_url, 200);
  const linkedin_url = liRaw && /^https?:\/\/[^\s]+$/i.test(liRaw) ? liRaw : null;
  const list = Array.isArray(body.specialties) ? body.specialties : [];

  return {
    errors,
    row: {
      type,
      audience,
      specialties: list.filter((p): p is string => SLUGS.includes(p as string)).slice(0, 7),
      full_name: full_name ?? "",
      email,
      phone,
      job_title: str(body.job_title, 120),
      organization,
      product_interest: str(body.product_interest, 300),
      case_date,
      city: str(body.city, 80),
      experience: str(body.experience, 40),
      linkedin_url,
      language: oneOf(body.language, ["en", "es"] as const),
      preferred_contact: phone ? null : "email",
      message: text(body.message, 2000),
      consent: body.consent === true,
      priority: type === "case_support" ? "high" : "normal",
      source: "website",
      page_path: str(body.page_path, 300),
      landing_page: str(body.landing_page, 300),
      referrer: str(body.referrer, 200),
      utm_source: str(body.utm_source, 100),
      utm_medium: str(body.utm_medium, 100),
      utm_campaign: str(body.utm_campaign, 100),
      session_id: str(body.session_id, 64),
    },
  };
}
