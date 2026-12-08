"use client";
import { useEffect, useState } from "react";
import { specialties } from "@/lib/content";
import { getAttribution, track } from "@/lib/attribution";
import type { Lang } from "@/lib/site";
import { IconCheck, IconShield } from "./Icons";

export type Variant = "inquiry" | "partner" | "career";
export type AudienceKey = "surgeon_practice" | "hospital_asc" | "manufacturer" | "other";
type Need = "product_inquiry" | "availability" | "case_support" | "evaluation" | "contact";

const S = {
  en: {
    iam: "I am with",
    audiences: { surgeon_practice: "A surgeon's office or practice", hospital_asc: "A hospital or surgery center", manufacturer: "A manufacturer", other: "Something else" },
    need: "How can we help?",
    needs: { product_inquiry: "Ask about a product", availability: "Availability at my facility", case_support: "Support for an upcoming case", evaluation: "Evaluation or in-service", contact: "General question" },
    specialty: "Specialty",
    specialtiesMulti: "Specialties",
    any: "Not specific",
    product: "Product or category",
    productHint: "Name, manufacturer or category. Sizes if you know them.",
    facility: "Facility or practice",
    company: "Company",
    caseDate: "Case date",
    name: "Your name",
    title: "Title / role",
    titlePh: "Surgeon, OR director, materials manager…",
    email: "Work e-mail",
    phone: "Phone (optional)",
    city: "City",
    years: "Years in surgical or medical sales",
    yearsOpts: ["New to the field", "1–3 years", "3–7 years", "7+ years"],
    role: "Role you're interested in",
    linkedin: "LinkedIn profile (optional)",
    portfolio: "Your portfolio",
    portfolioPh: "Product lines, regulatory status, current distribution in Texas…",
    message: "Anything else?",
    noPhi: "Please don't include patient names, dates of birth or other patient information.",
    consent: "I agree to be contacted by Premier MedSource about this request.",
    privacy: "Your information goes only to the Premier team and is never sold.",
    submit: { inquiry: "Send inquiry", partner: "Start the conversation", career: "Send application" },
    sending: "Sending…",
    done: { inquiry: "Thank you. Your inquiry is in.", partner: "Thank you. We'll be in touch.", career: "Thank you for your interest." },
    doneBody: { inquiry: "The right person on our team will follow up soon.", partner: "We'll review your portfolio and reach out to set up a conversation.", career: "We review every application and will reach out if there's a fit." },
    ref: "Reference",
    again: "Send another",
    error: "Something went wrong. Please try again in a moment.",
  },
  es: {
    iam: "Represento a",
    audiences: { surgeon_practice: "Un cirujano o consultorio", hospital_asc: "Un hospital o centro quirúrgico", manufacturer: "Un fabricante", other: "Otro" },
    need: "¿En qué le ayudamos?",
    needs: { product_inquiry: "Preguntar por un producto", availability: "Disponibilidad en mi hospital", case_support: "Apoyo para un caso próximo", evaluation: "Evaluación o in-service", contact: "Pregunta general" },
    specialty: "Especialidad",
    specialtiesMulti: "Especialidades",
    any: "No específica",
    product: "Producto o categoría",
    productHint: "Nombre, fabricante o categoría. Tamaños si los conoce.",
    facility: "Hospital o consultorio",
    company: "Empresa",
    caseDate: "Fecha del caso",
    name: "Su nombre",
    title: "Puesto",
    titlePh: "Cirujano, director de quirófano, compras…",
    email: "Correo de trabajo",
    phone: "Teléfono (opcional)",
    city: "Ciudad",
    years: "Años en ventas quirúrgicas o médicas",
    yearsOpts: ["Nuevo en el área", "1–3 años", "3–7 años", "Más de 7 años"],
    role: "Puesto de interés",
    linkedin: "Perfil de LinkedIn (opcional)",
    portfolio: "Su portafolio",
    portfolioPh: "Líneas de producto, estatus regulatorio, distribución actual en Texas…",
    message: "¿Algo más?",
    noPhi: "Por favor no incluya nombres, fechas de nacimiento ni otra información de pacientes.",
    consent: "Acepto que Premier MedSource me contacte sobre esta solicitud.",
    privacy: "Su información llega solo al equipo de Premier y nunca se vende.",
    submit: { inquiry: "Enviar consulta", partner: "Iniciar conversación", career: "Enviar solicitud" },
    sending: "Enviando…",
    done: { inquiry: "Gracias. Recibimos su consulta.", partner: "Gracias. Estaremos en contacto.", career: "Gracias por su interés." },
    doneBody: { inquiry: "La persona indicada de nuestro equipo le dará seguimiento pronto.", partner: "Revisaremos su portafolio y le buscaremos para agendar una conversación.", career: "Revisamos cada solicitud y le contactaremos si hay coincidencia." },
    ref: "Referencia",
    again: "Enviar otra",
    error: "Algo salió mal. Intente de nuevo en un momento.",
  },
};

export function InquiryForm({
  lang,
  variant = "inquiry",
  audience: presetAudience,
  lockAudience = false,
  specialty: presetSpecialty,
  need: presetNeed = "product_inquiry",
  roles = [],
}: {
  lang: Lang;
  variant?: Variant;
  audience?: AudienceKey;
  lockAudience?: boolean;
  specialty?: string;
  need?: Need;
  roles?: string[];
}) {
  const s = S[lang];
  const [audience, setAudience] = useState<AudienceKey>(presetAudience ?? "surgeon_practice");
  const [need, setNeed] = useState<Need>(presetNeed);
  const [picked, setPicked] = useState<string[]>(presetSpecialty ? [presetSpecialty] : []);
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [reference, setReference] = useState("");

  // "#inquiry-case" links open the form with "Support for an upcoming case" selected.
  useEffect(() => {
    const sync = () => { if (window.location.hash === "#inquiry-case") setNeed("case_support"); };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  const isInquiry = variant === "inquiry";
  const multi = variant !== "inquiry";
  const toggle = (slug: string) => setPicked((p) => (p.includes(slug) ? p.filter((x) => x !== slug) : [...p, slug]));
  const type = variant === "career" ? "job_application" : variant === "partner" ? "partnership" : need;
  const aud = variant === "career" ? "candidate" : variant === "partner" ? "manufacturer" : audience;

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const data: Record<string, unknown> = Object.fromEntries(form.entries());
    if (isInquiry) {
      const one = form.get("specialty");
      data.specialties = typeof one === "string" && one ? [one] : [];
    } else data.specialties = picked;
    data.type = type;
    data.audience = aud;
    data.language = lang;
    data.consent = form.get("consent") === "on";
    data.page_path = window.location.pathname;
    Object.assign(data, getAttribution());
    setState("sending");
    try {
      const res = await fetch("/api/leads", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(data) });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.ok) throw new Error(json.error || "failed");
      setReference(json.reference || "");
      setState("done");
      track("event", "lead_submit", { lead_type: type });
    } catch {
      setState("error");
    }
  }

  if (state === "done") {
    return (
      <div className="card p-8 text-center md:p-12" role="status">
        <span className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-teal-wash text-teal-deep">
          <IconCheck className="h-7 w-7" />
        </span>
        <h3 className="h-display mt-5 text-3xl">{s.done[variant]}</h3>
        <p className="mx-auto mt-3 max-w-md text-ink-soft">{s.doneBody[variant]}</p>
        {reference && <p className="mt-6 text-sm text-muted">{s.ref}: <strong className="font-mono text-base text-ink">{reference}</strong></p>}
        <button className="btn-ghost mt-8" onClick={() => setState("idle")}>{s.again}</button>
      </div>
    );
  }

  const chip = (on: boolean) =>
    `rounded-full border px-4 py-2 text-sm font-medium transition ${on ? "border-teal-deep bg-teal-deep text-white" : "border-line bg-cream text-ink-soft hover:border-teal-deep/50"}`;

  return (
    <form onSubmit={onSubmit} className="card relative p-6 md:p-9">
      {/* Honeypot */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>Website<input name="company_website" tabIndex={-1} autoComplete="off" /></label>
      </div>

      {isInquiry && !lockAudience && (
        <fieldset className="mb-6">
          <legend className="label">{s.iam}</legend>
          <div className="flex flex-wrap gap-2">
            {(Object.keys(s.audiences) as AudienceKey[]).filter((k) => k !== "manufacturer").map((k) => (
              <button type="button" key={k} aria-pressed={audience === k} onClick={() => setAudience(k)} className={chip(audience === k)}>{s.audiences[k]}</button>
            ))}
          </div>
        </fieldset>
      )}

      {isInquiry && (
        <fieldset className="mb-7">
          <legend className="label">{s.need}</legend>
          <div className="grid gap-2 sm:grid-cols-2">
            {(Object.keys(s.needs) as Need[]).map((k) => (
              <button type="button" key={k} aria-pressed={need === k} onClick={() => setNeed(k)}
                className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm font-medium transition ${need === k ? "border-teal-deep bg-teal-wash text-teal-ink" : "border-line bg-surface text-ink-soft hover:border-teal-deep/40"}`}>
                <span className={`h-3.5 w-3.5 shrink-0 rounded-full border ${need === k ? "border-[5px] border-teal-deep" : "border-ink/25"}`} />
                {s.needs[k]}
              </button>
            ))}
          </div>
        </fieldset>
      )}

      <div className="grid gap-5 md:grid-cols-2">
        {isInquiry && (
          <>
            <div>
              <label className="label" htmlFor="specialty">{s.specialty}</label>
              <select className="field" id="specialty" name="specialty" defaultValue={presetSpecialty ?? ""}>
                <option value="">{s.any}</option>
                {specialties.map((x) => <option key={x.slug} value={x.slug}>{x.name[lang]}</option>)}
              </select>
            </div>
            <div>
              <label className="label" htmlFor="product_interest">{s.product}</label>
              <input className="field" id="product_interest" name="product_interest" maxLength={300} />
              <p className="mt-1 text-xs text-muted">{s.productHint}</p>
            </div>
            <div className={need === "case_support" ? "" : "md:col-span-2"}>
              <label className="label" htmlFor="organization">{s.facility}</label>
              <input className="field" id="organization" name="organization" maxLength={160} autoComplete="organization" />
            </div>
            {need === "case_support" && (
              <div>
                <label className="label" htmlFor="case_date">{s.caseDate}</label>
                <input className="field" id="case_date" name="case_date" type="date" />
              </div>
            )}
          </>
        )}

        {!isInquiry && (
          <fieldset className="md:col-span-2">
            <legend className="label">{s.specialtiesMulti}</legend>
            <div className="flex flex-wrap gap-2">
              {specialties.map((x) => (
                <button type="button" key={x.slug} aria-pressed={picked.includes(x.slug)} onClick={() => toggle(x.slug)} className={chip(picked.includes(x.slug))}>
                  {picked.includes(x.slug) ? "✓ " : ""}{x.name[lang]}
                </button>
              ))}
            </div>
          </fieldset>
        )}

        <div>
          <label className="label" htmlFor="full_name">{s.name} *</label>
          <input className="field" id="full_name" name="full_name" required autoComplete="name" maxLength={120} />
        </div>
        {variant === "career" ? (
          <div>
            <label className="label" htmlFor="job_title">{s.role}</label>
            <select className="field" id="job_title" name="job_title" defaultValue={roles[0] ?? ""}>
              {roles.map((r) => <option key={r}>{r}</option>)}
            </select>
          </div>
        ) : (
          <div>
            <label className="label" htmlFor="job_title">{s.title}</label>
            <input className="field" id="job_title" name="job_title" maxLength={120} placeholder={s.titlePh} autoComplete="organization-title" />
          </div>
        )}
        {variant === "partner" && (
          <div className="md:col-span-2">
            <label className="label" htmlFor="organization">{s.company} *</label>
            <input className="field" id="organization" name="organization" required maxLength={160} autoComplete="organization" />
          </div>
        )}
        <div>
          <label className="label" htmlFor="email">{s.email} *</label>
          <input className="field" id="email" name="email" type="email" required autoComplete="email" maxLength={160} />
        </div>
        <div>
          <label className="label" htmlFor="phone">{s.phone}</label>
          <input className="field" id="phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" pattern="[0-9+()\-\s.]{7,}" maxLength={30} />
        </div>
        {variant === "career" && (
          <>
            <div>
              <label className="label" htmlFor="city">{s.city}</label>
              <input className="field" id="city" name="city" maxLength={80} autoComplete="address-level2" />
            </div>
            <div>
              <label className="label" htmlFor="experience">{s.years}</label>
              <select className="field" id="experience" name="experience" defaultValue="">
                <option value="" disabled>—</option>
                {s.yearsOpts.map((y) => <option key={y}>{y}</option>)}
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="label" htmlFor="linkedin_url">{s.linkedin}</label>
              <input className="field" id="linkedin_url" name="linkedin_url" type="url" maxLength={200} placeholder="https://www.linkedin.com/in/…" />
            </div>
          </>
        )}
        <div className="md:col-span-2">
          <label className="label" htmlFor="message">{variant === "partner" ? s.portfolio : s.message}</label>
          <textarea className="field min-h-28" id="message" name="message" maxLength={2000} rows={4} placeholder={variant === "partner" ? s.portfolioPh : undefined} />
          {variant !== "career" && <p className="mt-1.5 text-xs text-muted">{s.noPhi}</p>}
        </div>
        <label className="flex items-start gap-3 text-sm text-ink-soft md:col-span-2">
          <input type="checkbox" name="consent" required className="mt-0.5 h-5 w-5 shrink-0 accent-[#8c6a3a]" />
          <span>{s.consent}</span>
        </label>
      </div>

      <div className="mt-7 flex flex-col-reverse items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="flex max-w-sm items-start gap-2 text-xs text-muted"><IconShield className="h-4 w-4 shrink-0 text-teal" /> {s.privacy}</p>
        <button className="btn-primary w-full sm:w-auto" disabled={state === "sending"}>
          {state === "sending" && <span className="h-4 w-4 animate-spin rounded-full border-2 border-cream/40 border-t-cream" />}
          {state === "sending" ? s.sending : s.submit[variant]}
        </button>
      </div>
      {state === "error" && <p className="mt-4 rounded-xl bg-heart-wash px-4 py-3 text-sm text-heart-deep" role="alert">{s.error}</p>}
    </form>
  );
}
