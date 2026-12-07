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

const TYPES = ["supplies", "equipment", "coverage", "referral", "contact"] as const;
const PRODUCTS = ["incontinence-supplies", "mobility-aids", "bathroom-safety", "hospital-beds", "daily-living", "other"];

export function parseLead(body: Record<string, unknown>) {
  const errors: string[] = [];
  const type = oneOf(body.type, TYPES) ?? "contact";
  const full_name = str(body.full_name, 120);
  const phoneRaw = str(body.phone, 30);
  const digits = phoneRaw?.replace(/\D/g, "") ?? "";
  if (!full_name) errors.push("full_name");
  if (digits.length < 7) errors.push("phone");
  const emailRaw = str(body.email, 160);
  const email = emailRaw && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailRaw) ? emailRaw.toLowerCase() : null;
  const zipRaw = str(body.zip, 5);
  const zip = zipRaw && /^\d{5}$/.test(zipRaw) ? zipRaw : null;
  if (body.consent !== true) errors.push("consent");
  if (type === "referral" && !str(body.organization, 160)) errors.push("organization");
  if (type === "coverage" && !str(body.insurance_plan, 120)) errors.push("insurance_plan");

  const products = Array.isArray(body.products) ? body.products.filter((p): p is string => PRODUCTS.includes(p as string)).slice(0, 10) : [];

  return {
    errors,
    row: {
      type,
      full_name: full_name ?? "",
      phone: phoneRaw ?? "",
      email,
      preferred_contact: oneOf(body.preferred_contact, ["call", "text", "email", "whatsapp"] as const),
      language: oneOf(body.language, ["en", "es"] as const),
      zip,
      for_whom: oneOf(body.for_whom, ["self", "family", "client"] as const),
      products,
      payment_preference: oneOf(body.payment_preference, ["insurance", "private", "unsure"] as const),
      insurance_plan: str(body.insurance_plan, 120),
      organization: str(body.organization, 160),
      referrer_role: str(body.referrer_role, 80),
      message: text(body.message, 2000),
      consent: body.consent === true,
      source: type === "referral" ? "referral" : "website",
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
