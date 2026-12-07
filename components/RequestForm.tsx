"use client";
import { useState } from "react";
import { categories } from "@/lib/content";
import { getAttribution, track } from "@/lib/attribution";
import { site, type Lang } from "@/lib/site";
import { IconCheck, IconShield } from "./Icons";

export type RequestType = "supplies" | "equipment" | "coverage" | "referral" | "contact";

const S = {
  en: {
    types: {
      supplies: "Order supplies",
      equipment: "Equipment",
      coverage: "Check coverage",
      referral: "Provider referral",
      contact: "Question",
    },
    name: "Full name",
    org: "Organization / practice",
    role: "Your role",
    roles: ["Physician", "Nurse / NP / PA", "Case manager / social worker", "Hospital discharge planner", "Home health / hospice", "Other"],
    phone: "Phone",
    email: "Email (optional)",
    contactPref: "Best way to reach you",
    prefs: { call: "Call", text: "Text", email: "Email", whatsapp: "WhatsApp" },
    lang: "Preferred language",
    zip: "ZIP code",
    forWhom: "Who is this for?",
    whom: { self: "Me", family: "A family member", client: "Someone I care for" },
    products: "What do you need?",
    other: "Other",
    payment: "How would you like to pay?",
    pay: { insurance: "Use my insurance", private: "Private pay", unsure: "Not sure yet" },
    plan: "Insurance plan name",
    planHint: "Example: “Medicare”, “Superior HealthPlan STAR+PLUS”, “BCBS PPO”. No member ID needed.",
    message: "Anything else we should know?",
    messageHint: "Sizes, quantities, delivery timing… Please don't include diagnoses or medical records.",
    referralHint:
      "Please don't enter patient names, dates of birth or diagnoses here. We'll call you right away to receive patient details through a secure channel.",
    consent: "I agree to be contacted by phone, text or email about this request.",
    privacy: "We only ask for what we need to reach you. Your information is kept private and never sold.",
    submit: "Send request",
    sending: "Sending…",
    doneTitle: "Request received!",
    doneBody: "A member of our team will contact you soon, usually the same business day.",
    ref: "Your reference number",
    again: "Send another request",
    error: "Something went wrong. Please call us at",
    required: "Required",
  },
  es: {
    types: {
      supplies: "Pedir productos",
      equipment: "Equipo médico",
      coverage: "Revisar cobertura",
      referral: "Referencia médica",
      contact: "Pregunta",
    },
    name: "Nombre completo",
    org: "Organización / consultorio",
    role: "Su puesto",
    roles: ["Médico", "Enfermera / NP / PA", "Coordinador de casos / trabajador social", "Planificador de altas", "Salud en el hogar / hospicio", "Otro"],
    phone: "Teléfono",
    email: "Correo (opcional)",
    contactPref: "¿Cómo prefiere que le contactemos?",
    prefs: { call: "Llamada", text: "Mensaje", email: "Correo", whatsapp: "WhatsApp" },
    lang: "Idioma preferido",
    zip: "Código postal",
    forWhom: "¿Para quién es?",
    whom: { self: "Para mí", family: "Un familiar", client: "Alguien que cuido" },
    products: "¿Qué necesita?",
    other: "Otro",
    payment: "¿Cómo le gustaría pagar?",
    pay: { insurance: "Con mi seguro", private: "Pago particular", unsure: "Todavía no sé" },
    plan: "Nombre de su seguro o plan",
    planHint: "Ejemplo: “Medicare”, “Superior HealthPlan STAR+PLUS”, “BCBS PPO”. No necesitamos su número de miembro.",
    message: "¿Algo más que debamos saber?",
    messageHint: "Tallas, cantidades, horario de entrega… Por favor no incluya diagnósticos ni expedientes médicos.",
    referralHint:
      "Por favor no escriba nombres, fechas de nacimiento ni diagnósticos de pacientes aquí. Le llamaremos de inmediato para recibir los datos del paciente por un medio seguro.",
    consent: "Acepto que me contacten por teléfono, mensaje o correo sobre esta solicitud.",
    privacy: "Solo pedimos lo necesario para contactarle. Su información es privada y nunca se vende.",
    submit: "Enviar solicitud",
    sending: "Enviando…",
    doneTitle: "¡Solicitud recibida!",
    doneBody: "Alguien de nuestro equipo le contactará pronto, normalmente el mismo día hábil.",
    ref: "Su número de referencia",
    again: "Enviar otra solicitud",
    error: "Algo salió mal. Por favor llámenos al",
    required: "Obligatorio",
  },
};

export function RequestForm({
  lang,
  initialType = "supplies",
  lockType = false,
  preselect = [],
}: {
  lang: Lang;
  initialType?: RequestType;
  lockType?: boolean;
  preselect?: string[];
}) {
  const s = S[lang];
  const [type, setType] = useState<RequestType>(initialType);
  const [products, setProducts] = useState<string[]>(preselect);
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [reference, setReference] = useState("");

  const toggle = (slug: string) => setProducts((p) => (p.includes(slug) ? p.filter((x) => x !== slug) : [...p, slug]));

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const data: Record<string, unknown> = Object.fromEntries(form.entries());
    data.type = type;
    data.products = products;
    data.consent = form.get("consent") === "on";
    data.page_path = window.location.pathname;
    Object.assign(data, getAttribution());
    setState("sending");
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(data),
      });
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
        <h3 className="h-display mt-5 text-3xl">{s.doneTitle}</h3>
        <p className="mx-auto mt-3 max-w-md text-ink-soft">{s.doneBody}</p>
        {reference && (
          <p className="mt-6 text-sm text-muted">
            {s.ref}: <strong className="font-mono text-base text-ink">{reference}</strong>
          </p>
        )}
        <button className="btn-ghost mt-8" onClick={() => { setState("idle"); setProducts([]); }}>{s.again}</button>
      </div>
    );
  }

  const showProducts = type !== "contact";
  const isReferral = type === "referral";

  return (
    <form onSubmit={onSubmit} className="card p-6 md:p-8" noValidate={false}>
      {!lockType && (
        <div className="mb-7 flex flex-wrap gap-2" role="radiogroup" aria-label="Request type">
          {(Object.keys(s.types) as RequestType[]).map((k) => (
            <button
              type="button"
              key={k}
              role="radio"
              aria-checked={type === k}
              onClick={() => setType(k)}
              className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${type === k ? "border-teal-deep bg-teal-deep text-white" : "border-line bg-cream text-ink-soft hover:border-ink/30"}`}
            >
              {s.types[k]}
            </button>
          ))}
        </div>
      )}

      {/* Honeypot — hidden from people, bots fill it in */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>Website<input name="company_website" tabIndex={-1} autoComplete="off" /></label>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <div className="md:col-span-2">
          <label className="label" htmlFor="full_name">{s.name} *</label>
          <input className="field" id="full_name" name="full_name" required autoComplete="name" maxLength={120} />
        </div>
        {isReferral && (
          <>
            <div>
              <label className="label" htmlFor="organization">{s.org} *</label>
              <input className="field" id="organization" name="organization" required maxLength={160} autoComplete="organization" />
            </div>
            <div>
              <label className="label" htmlFor="referrer_role">{s.role}</label>
              <select className="field" id="referrer_role" name="referrer_role" defaultValue="">
                <option value="" disabled>—</option>
                {s.roles.map((r) => <option key={r}>{r}</option>)}
              </select>
            </div>
          </>
        )}
        <div>
          <label className="label" htmlFor="phone">{s.phone} *</label>
          <input className="field" id="phone" name="phone" type="tel" required autoComplete="tel" inputMode="tel" pattern="[0-9+()\-\s.]{7,}" maxLength={30} />
        </div>
        <div>
          <label className="label" htmlFor="email">{s.email}</label>
          <input className="field" id="email" name="email" type="email" autoComplete="email" maxLength={160} />
        </div>
        <div>
          <label className="label" htmlFor="preferred_contact">{s.contactPref}</label>
          <select className="field" id="preferred_contact" name="preferred_contact" defaultValue="call">
            {Object.entries(s.prefs).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
          </select>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="label" htmlFor="language">{s.lang}</label>
            <select className="field" id="language" name="language" defaultValue={lang}>
              <option value="es">Español</option>
              <option value="en">English</option>
            </select>
          </div>
          <div>
            <label className="label" htmlFor="zip">{s.zip}</label>
            <input className="field" id="zip" name="zip" inputMode="numeric" pattern="[0-9]{5}" maxLength={5} autoComplete="postal-code" />
          </div>
        </div>

        {(type === "supplies" || type === "equipment") && (
          <fieldset className="md:col-span-2">
            <legend className="label">{s.forWhom}</legend>
            <div className="flex flex-wrap gap-2">
              {Object.entries(s.whom).map(([k, v]) => (
                <label key={k} className="cursor-pointer">
                  <input type="radio" name="for_whom" value={k} className="peer sr-only" defaultChecked={k === "family"} />
                  <span className="inline-block rounded-full border border-line bg-cream px-4 py-2 text-sm font-medium text-ink-soft peer-checked:border-teal peer-checked:bg-teal-wash peer-checked:text-teal-ink peer-focus-visible:ring-4 peer-focus-visible:ring-teal/20">{v}</span>
                </label>
              ))}
            </div>
          </fieldset>
        )}

        {showProducts && (
          <fieldset className="md:col-span-2">
            <legend className="label">{s.products}</legend>
            <div className="flex flex-wrap gap-2">
              {[...categories.map((c) => ({ slug: c.slug, name: c.name[lang] })), { slug: "other", name: s.other }].map((c) => {
                const on = products.includes(c.slug);
                return (
                  <button
                    type="button"
                    key={c.slug}
                    aria-pressed={on}
                    onClick={() => toggle(c.slug)}
                    className={`rounded-full border px-4 py-2 text-sm font-medium transition ${on ? "border-teal bg-teal-wash text-teal-ink" : "border-line bg-cream text-ink-soft hover:border-ink/30"}`}
                  >
                    {on ? "✓ " : ""}{c.name}
                  </button>
                );
              })}
            </div>
          </fieldset>
        )}

        {(type === "supplies" || type === "equipment") && (
          <div className="md:col-span-2">
            <label className="label" htmlFor="payment_preference">{s.payment}</label>
            <select className="field" id="payment_preference" name="payment_preference" defaultValue="unsure">
              {Object.entries(s.pay).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
            </select>
          </div>
        )}

        {type === "coverage" && (
          <div className="md:col-span-2">
            <label className="label" htmlFor="insurance_plan">{s.plan} *</label>
            <input className="field" id="insurance_plan" name="insurance_plan" required maxLength={120} />
            <p className="mt-1.5 text-xs text-muted">{s.planHint}</p>
          </div>
        )}

        <div className="md:col-span-2">
          <label className="label" htmlFor="message">{s.message}</label>
          <textarea className="field min-h-28" id="message" name="message" maxLength={2000} rows={4} />
          <p className="mt-1.5 text-xs text-muted">{isReferral ? s.referralHint : s.messageHint}</p>
        </div>

        <label className="flex items-start gap-3 text-sm text-ink-soft md:col-span-2">
          <input type="checkbox" name="consent" required className="mt-0.5 h-5 w-5 shrink-0 accent-teal-deep" />
          <span>{s.consent}</span>
        </label>
      </div>

      <div className="mt-7 flex flex-col-reverse items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="flex max-w-sm items-start gap-2 text-xs text-muted">
          <IconShield className="h-4 w-4 shrink-0 text-teal" /> {s.privacy}
        </p>
        <button className="btn-primary w-full sm:w-auto" disabled={state === "sending"}>
          {state === "sending" ? s.sending : s.submit}
        </button>
      </div>
      {state === "error" && (
        <p className="mt-4 rounded-xl bg-heart-wash px-4 py-3 text-sm text-heart-deep" role="alert">
          {s.error} <a className="font-semibold underline" href={site.phoneHref}>{site.phoneDisplay}</a>.
        </p>
      )}
    </form>
  );
}
