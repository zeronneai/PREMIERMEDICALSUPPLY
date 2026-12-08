"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { careers, specialties } from "@/lib/content";
import { getAttribution, track } from "@/lib/attribution";
import type { Lang } from "@/lib/site";
import { IconArrow, IconCheck, IconFactory, IconHospital, IconPeople, IconScalpel, IconShield } from "./Icons";
import type { InquiryPreset } from "./Triggers";

type Variant = "inquiry" | "partner" | "career";
type Who = "surgeon_practice" | "hospital_asc" | "manufacturer" | "candidate" | "other";
type Need = NonNullable<InquiryPreset["need"]>;
type Step = "who" | "need" | "focus" | "details";

const C = {
  en: {
    eyebrow: { inquiry: "Connect With Us", partner: "Manufacturing partners", career: "Join Our Team" },
    titles: { who: "First, who are you?", need: "What can we help with?", focusPartner: "Tell us about your portfolio.", focusCareer: "What are you looking for?", details: "How can we reach you?" },
    subs: { who: "So your message reaches the right person.", need: "Pick one. You can add details next.", focusPartner: "Which specialties do your products serve?", focusCareer: "Choose a role and the specialties you know.", details: "We reply by e-mail, usually within one business day." },
    who: {
      surgeon_practice: ["Surgeon or practice", "Office, physician or clinic team"],
      hospital_asc: ["Hospital or surgery center", "Supply chain, OR or value analysis"],
      manufacturer: ["Manufacturer", "Bring a product line to Texas"],
      candidate: ["Looking for a job", "Surgical sales and case coverage"],
      other: ["Something else", "A general question"],
    } as Record<Who, [string, string]>,
    needs: {
      product_inquiry: ["Ask about a product", "Sizes, literature, approvals"],
      availability: ["Availability at my facility", "Is it on contract or approved?"],
      case_support: ["Support for an upcoming case", "Coverage and availability"],
      evaluation: ["Evaluation or in-service", "Demos and staff training"],
      contact: ["General question", "Anything else"],
    } as Record<Need, [string, string]>,
    specialty: "Specialty (optional)",
    specialtiesMulti: "Specialties",
    product: "Product or category (optional)",
    productPh: "Name, manufacturer or category",
    caseDate: "Case date",
    company: "Company",
    role: "Role",
    years: "Experience",
    yearsOpts: ["New to the field", "1–3 years", "3–7 years", "7+ years"],
    name: "Full name",
    title: "Title / role",
    titlePh: "Surgeon, OR director, materials manager…",
    email: "Work e-mail",
    phone: "Phone (optional)",
    facility: "Facility or practice",
    city: "City",
    linkedin: "LinkedIn profile (optional)",
    message: "Anything else? (optional)",
    portfolioPh: "Product lines, regulatory status, current distribution in Texas…",
    noPhi: "Please don't include patient names or other patient information.",
    consent: "I agree to be contacted by Premier MedSource about this request.",
    privacy: "Only the Premier team sees this. Never sold.",
    next: "Continue",
    back: "Back",
    submit: { inquiry: "Send inquiry", partner: "Start the conversation", career: "Send application" },
    sending: "Sending…",
    done: { inquiry: "Thank you. Your inquiry is in.", partner: "Thank you. We'll be in touch.", career: "Thank you for your interest." },
    doneBody: { inquiry: "The right person on our team will follow up soon.", partner: "We'll review your portfolio and reach out to set up a conversation.", career: "We review every application and will reach out if there's a fit." },
    ref: "Reference",
    again: "Send another",
    close: "Close",
    error: "Something went wrong. Please try again in a moment.",
    required: "Please fill in the required fields.",
    step: "Step",
    of: "of",
  },
  es: {
    eyebrow: { inquiry: "Contáctenos", partner: "Fabricantes", career: "Únase al equipo" },
    titles: { who: "Primero, ¿quién es usted?", need: "¿En qué le ayudamos?", focusPartner: "Cuéntenos sobre su portafolio.", focusCareer: "¿Qué está buscando?", details: "¿Cómo le contactamos?" },
    subs: { who: "Así su mensaje llega a la persona indicada.", need: "Elija una opción. Después agrega detalles.", focusPartner: "¿Qué especialidades atienden sus productos?", focusCareer: "Elija un puesto y las especialidades que conoce.", details: "Respondemos por correo, normalmente en un día hábil." },
    who: {
      surgeon_practice: ["Cirujano o consultorio", "Médico, consultorio o clínica"],
      hospital_asc: ["Hospital o centro quirúrgico", "Compras, quirófano o comité"],
      manufacturer: ["Fabricante", "Traiga su línea de productos a Texas"],
      candidate: ["Busco trabajo", "Ventas quirúrgicas y cobertura de casos"],
      other: ["Otro", "Una pregunta general"],
    } as Record<Who, [string, string]>,
    needs: {
      product_inquiry: ["Preguntar por un producto", "Tamaños, literatura, aprobaciones"],
      availability: ["Disponibilidad en mi hospital", "¿Está en contrato o aprobado?"],
      case_support: ["Apoyo para un caso próximo", "Cobertura y disponibilidad"],
      evaluation: ["Evaluación o in-service", "Demostraciones y capacitación"],
      contact: ["Pregunta general", "Cualquier otra cosa"],
    } as Record<Need, [string, string]>,
    specialty: "Especialidad (opcional)",
    specialtiesMulti: "Especialidades",
    product: "Producto o categoría (opcional)",
    productPh: "Nombre, fabricante o categoría",
    caseDate: "Fecha del caso",
    company: "Empresa",
    role: "Puesto",
    years: "Experiencia",
    yearsOpts: ["Nuevo en el área", "1–3 años", "3–7 años", "Más de 7 años"],
    name: "Nombre completo",
    title: "Puesto",
    titlePh: "Cirujano, director de quirófano, compras…",
    email: "Correo de trabajo",
    phone: "Teléfono (opcional)",
    facility: "Hospital o consultorio",
    city: "Ciudad",
    linkedin: "Perfil de LinkedIn (opcional)",
    message: "¿Algo más? (opcional)",
    portfolioPh: "Líneas de producto, estatus regulatorio, distribución actual en Texas…",
    noPhi: "Por favor no incluya nombres ni otra información de pacientes.",
    consent: "Acepto que Premier MedSource me contacte sobre esta solicitud.",
    privacy: "Solo el equipo de Premier lo ve. Nunca se vende.",
    next: "Continuar",
    back: "Atrás",
    submit: { inquiry: "Enviar consulta", partner: "Iniciar conversación", career: "Enviar solicitud" },
    sending: "Enviando…",
    done: { inquiry: "Gracias. Recibimos su consulta.", partner: "Gracias. Estaremos en contacto.", career: "Gracias por su interés." },
    doneBody: { inquiry: "La persona indicada de nuestro equipo le dará seguimiento pronto.", partner: "Revisaremos su portafolio y le buscaremos para agendar una conversación.", career: "Revisamos cada solicitud y le contactaremos si hay coincidencia." },
    ref: "Referencia",
    again: "Enviar otra",
    close: "Cerrar",
    error: "Algo salió mal. Intente de nuevo en un momento.",
    required: "Complete los campos obligatorios.",
    step: "Paso",
    of: "de",
  },
};

const whoIcon: Record<Who, (p: { className?: string }) => React.ReactNode> = {
  surgeon_practice: IconScalpel, hospital_asc: IconHospital, manufacturer: IconFactory, candidate: IconPeople,
  other: ({ className }) => <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><circle cx="12" cy="12" r="9" /><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.6M12 17h.01" /></svg>,
};

export function InquiryFlow({
  lang, preset = {}, onClose, inline = false,
}: { lang: Lang; preset?: InquiryPreset; onClose?: () => void; inline?: boolean }) {
  const c = C[lang];
  const startVariant: Variant = preset.variant ?? "inquiry";
  const showWho = startVariant === "inquiry" && !preset.lockAudience;
  const [variant, setVariant] = useState<Variant>(startVariant);
  const [who, setWho] = useState<Who>(preset.audience ?? "surgeon_practice");
  const [need, setNeed] = useState<Need>(preset.need ?? "product_inquiry");
  const [picked, setPicked] = useState<string[]>(preset.specialty ? [preset.specialty] : []);
  const [f, setF] = useState<Record<string, string>>({ job_title: variant === "career" ? careers.roles[0][lang] : "" });
  const [consent, setConsent] = useState(false);
  const [i, setI] = useState(0);
  const [dir, setDir] = useState<1 | -1>(1);
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [missing, setMissing] = useState(false);
  const [reference, setReference] = useState("");

  const steps = useMemo<Step[]>(() => [...(showWho ? (["who"] as Step[]) : []), variant === "inquiry" ? "need" : "focus", "details"], [showWho, variant]);
  const step = steps[Math.min(i, steps.length - 1)];
  const formRef = useRef<HTMLFormElement>(null);
  useEffect(() => {
    const el = formRef.current;
    if (!el) return;
    if (!inline) el.scrollTo({ top: 0, behavior: "smooth" });
    else if (el.getBoundingClientRect().top < 0) el.scrollIntoView({ behavior: "smooth", block: "start" });
    if (i > 0) el.querySelector<HTMLElement>("[data-autofocus]")?.focus({ preventScroll: true });
  }, [i, inline]);
  const go = (d: 1 | -1) => { setDir(d); setMissing(false); setI((x) => Math.max(0, Math.min(steps.length - 1, x + d))); };
  const bind = (name: string) => ({ name, id: `q-${name}`, value: f[name] ?? "", onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setF((p) => ({ ...p, [name]: e.target.value })) });
  const toggle = (slug: string) => setPicked((p) => (variant === "inquiry" ? (p[0] === slug ? [] : [slug]) : p.includes(slug) ? p.filter((x) => x !== slug) : [...p, slug]));

  function chooseWho(k: Who) {
    setWho(k);
    const v: Variant = k === "manufacturer" ? "partner" : k === "candidate" ? "career" : "inquiry";
    setVariant(v);
    if (v === "career" && !f.job_title) setF((p) => ({ ...p, job_title: careers.roles[0][lang] }));
    if (v !== "inquiry" && picked.length > 1) setPicked(picked.slice(0, 1));
    setTimeout(() => { setDir(1); setI(1); }, 180);
  }

  const type = variant === "career" ? "job_application" : variant === "partner" ? "partnership" : need;
  const audience = variant === "career" ? "candidate" : variant === "partner" ? "manufacturer" : who;

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (step !== "details") { go(1); return; }
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email ?? "");
    if (!f.full_name?.trim() || !emailOk || !consent || (variant === "partner" && !f.organization?.trim())) { setMissing(true); return; }
    setState("sending");
    const payload = {
      ...f, specialties: picked, type, audience, language: lang, consent: true,
      page_path: window.location.pathname, ...getAttribution(),
      company_website: (e.currentTarget as HTMLFormElement).querySelector<HTMLInputElement>('input[name="company_website"]')?.value ?? "",
    };
    try {
      const res = await fetch("/api/leads", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(payload) });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.ok) throw new Error(json.error || "failed");
      setReference(json.reference || "");
      setState("done");
      track("event", "lead_submit", { lead_type: type });
    } catch {
      setState("error");
    }
  }

  function reset() {
    setState("idle"); setI(0); setF({}); setConsent(false); setReference("");
  }

  const tile = (on: boolean) =>
    `group relative flex w-full items-center gap-4 rounded-2xl border p-4 text-left transition duration-300 ${on ? "border-gold bg-teal-wash/70 shadow-[0_10px_30px_-18px_rgba(140,106,58,.6)]" : "border-line bg-surface hover:-translate-y-0.5 hover:border-gold/50 hover:shadow-[0_14px_30px_-22px_rgba(42,36,32,.4)]"}`;
  const chip = (on: boolean) =>
    `rounded-full border px-3.5 py-2 text-[13px] font-medium transition duration-200 ${on ? "border-ink bg-ink text-cream" : "border-line bg-surface text-ink-soft hover:border-gold/60 hover:text-ink"}`;

  const shell = inline ? "card overflow-hidden" : "max-h-[92svh] overflow-y-auto rounded-t-[28px] bg-surface shadow-[0_40px_120px_-30px_rgba(42,36,32,.45)] ring-1 ring-black/5 sm:max-h-[86vh] sm:rounded-[28px]";

  if (state === "done") {
    return (
      <div className={`${shell} max-w-full`} role="status">
        <div className="relative px-7 pb-10 pt-12 text-center sm:px-12">
          <div className="ivory-glow pointer-events-none absolute inset-0" />
          <svg viewBox="0 0 64 64" className="relative mx-auto h-16 w-16" aria-hidden>
            <circle cx="32" cy="32" r="29" fill="none" stroke="#d9c29a" strokeWidth="2" className="draw-circle" />
            <path d="M20 33l8 8 16-17" fill="none" stroke="#8c6a3a" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="draw-check" />
          </svg>
          <h3 className="h-display relative mt-6 text-[34px] leading-tight step-in">{c.done[variant]}</h3>
          <p className="relative mx-auto mt-3 max-w-sm text-ink-soft step-in">{c.doneBody[variant]}</p>
          {reference && <p className="relative mt-6 text-sm text-muted">{c.ref}: <strong className="font-mono text-base text-ink">{reference}</strong></p>}
          <div className="relative mt-9 flex justify-center gap-3">
            <button className="btn-ghost" onClick={reset}>{c.again}</button>
            {onClose && <button className="btn-primary" onClick={onClose} data-autofocus>{c.close}</button>}
          </div>
        </div>
      </div>
    );
  }

  const title = step === "who" ? c.titles.who : step === "need" ? c.titles.need : step === "focus" ? (variant === "partner" ? c.titles.focusPartner : c.titles.focusCareer) : c.titles.details;
  const sub = step === "who" ? c.subs.who : step === "need" ? c.subs.need : step === "focus" ? (variant === "partner" ? c.subs.focusPartner : c.subs.focusCareer) : c.subs.details;

  return (
    <form ref={formRef} onSubmit={submit} className={`${shell} scroll-mt-24`} noValidate>
      {/* Header: eyebrow, progress, close */}
      <div className="sticky top-0 z-10 bg-surface px-6 pb-1 pt-5 sm:px-9 sm:pt-7">
        <div className="flex items-center justify-between gap-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-teal-deep">{c.eyebrow[variant]}</p>
          <div className="flex items-center gap-3">
            <span className="text-[12px] tabular-nums text-muted">{c.step} {i + 1} {c.of} {steps.length}</span>
            {onClose && (
              <button type="button" onClick={onClose} aria-label={c.close} className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-ink/[.05] text-ink-soft transition duration-300 hover:rotate-90 hover:bg-ink/10 hover:text-ink">
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
              </button>
            )}
          </div>
        </div>
        <div className="mt-4 flex gap-1.5" aria-hidden>
          {steps.map((s, n) => (
            <span key={s} className="h-[3px] flex-1 overflow-hidden rounded-full bg-line">
              <span className="block h-full rounded-full bg-gradient-to-r from-gold to-teal-deep transition-[width] duration-700 ease-[cubic-bezier(.16,1,.3,1)]" style={{ width: n <= i ? "100%" : "0%" }} />
            </span>
          ))}
        </div>
      </div>

      <div className="px-6 pb-6 pt-6 sm:px-9 sm:pb-8">
        <div key={step} className={dir === 1 ? "step-in" : "step-in-back"}>
          <h2 className="h-display text-[30px] leading-[1.08] sm:text-[36px]">{title}</h2>
          <p className="mt-1.5 text-[15px] text-ink-soft">{sub}</p>

          {step === "who" && (
            <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
              {(Object.keys(c.who) as Who[]).map((k, n) => {
                const Icon = whoIcon[k];
                const on = who === k && i > 0;
                return (
                  <button type="button" key={k} onClick={() => chooseWho(k)} className={`${tile(on)} ${k === "other" ? "sm:col-span-2" : ""}`} style={{ animationDelay: `${n * 40}ms` }} data-autofocus={n === 0 ? true : undefined}>
                    <span className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition ${on ? "border-gold bg-surface text-teal-deep" : "border-gold/30 bg-teal-wash/60 text-teal-deep group-hover:border-gold"}`}><Icon className="h-5 w-5" /></span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[15px] font-semibold text-ink">{c.who[k][0]}</span>
                      <span className="block text-[13px] text-muted">{c.who[k][1]}</span>
                    </span>
                    <IconArrow className="h-4 w-4 shrink-0 text-gold opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100" />
                  </button>
                );
              })}
            </div>
          )}

          {step === "need" && (
            <>
              <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
                {(Object.keys(c.needs) as Need[]).map((k) => (
                  <button type="button" key={k} onClick={() => setNeed(k)} aria-pressed={need === k} className={`${tile(need === k)} ${k === "contact" ? "sm:col-span-2" : ""}`}>
                    <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition ${need === k ? "border-teal-deep bg-teal-deep text-white" : "border-ink/20"}`}>{need === k && <IconCheck className="h-3 w-3" />}</span>
                    <span>
                      <span className="block text-[15px] font-semibold text-ink">{c.needs[k][0]}</span>
                      <span className="block text-[13px] text-muted">{c.needs[k][1]}</span>
                    </span>
                  </button>
                ))}
              </div>
              <p className="label mt-7">{c.specialty}</p>
              <div className="flex flex-wrap gap-2">
                {specialties.map((s) => <button type="button" key={s.slug} onClick={() => toggle(s.slug)} aria-pressed={picked.includes(s.slug)} className={chip(picked.includes(s.slug))}>{s.name[lang]}</button>)}
              </div>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className={need === "case_support" ? "" : "sm:col-span-2"}>
                  <label className="label" htmlFor="q-product_interest">{c.product}</label>
                  <input className="field" maxLength={300} placeholder={c.productPh} {...bind("product_interest")} />
                </div>
                {need === "case_support" && (
                  <div className="step-in">
                    <label className="label" htmlFor="q-case_date">{c.caseDate}</label>
                    <input className="field" type="date" {...bind("case_date")} />
                  </div>
                )}
              </div>
            </>
          )}

          {step === "focus" && (
            <>
              {variant === "career" && (
                <>
                  <p className="label mt-6">{c.role}</p>
                  <div className="grid gap-2.5">
                    {careers.roles.map((r) => (
                      <button type="button" key={r.en} onClick={() => setF((p) => ({ ...p, job_title: r[lang] }))} className={tile(f.job_title === r[lang])}>
                        <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${f.job_title === r[lang] ? "border-teal-deep bg-teal-deep text-white" : "border-ink/20"}`}>{f.job_title === r[lang] && <IconCheck className="h-3 w-3" />}</span>
                        <span className="text-[15px] font-semibold text-ink">{r[lang]}</span>
                      </button>
                    ))}
                  </div>
                  <p className="label mt-6">{c.years}</p>
                  <div className="flex flex-wrap gap-2">
                    {c.yearsOpts.map((y) => <button type="button" key={y} onClick={() => setF((p) => ({ ...p, experience: y }))} className={chip(f.experience === y)}>{y}</button>)}
                  </div>
                </>
              )}
              {variant === "partner" && (
                <div className="mt-6">
                  <label className="label" htmlFor="q-organization">{c.company} *</label>
                  <input className="field" maxLength={160} autoComplete="organization" {...bind("organization")} data-autofocus />
                </div>
              )}
              <p className="label mt-6">{c.specialtiesMulti}</p>
              <div className="flex flex-wrap gap-2">
                {specialties.map((s) => <button type="button" key={s.slug} onClick={() => toggle(s.slug)} aria-pressed={picked.includes(s.slug)} className={chip(picked.includes(s.slug))}>{picked.includes(s.slug) ? "✓ " : ""}{s.name[lang]}</button>)}
              </div>
              {variant === "partner" && (
                <div className="mt-6">
                  <label className="label" htmlFor="q-message">{c.portfolioPh.split(",")[0]}</label>
                  <textarea className="field min-h-24" rows={3} maxLength={2000} placeholder={c.portfolioPh} {...bind("message")} />
                </div>
              )}
            </>
          )}

          {step === "details" && (
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                <label>Website<input name="company_website" tabIndex={-1} autoComplete="off" /></label>
              </div>
              <div>
                <label className="label" htmlFor="q-full_name">{c.name} *</label>
                <input className="field" required autoComplete="name" maxLength={120} {...bind("full_name")} data-autofocus aria-invalid={missing && !f.full_name?.trim()} />
              </div>
              {variant === "career" ? (
                <div>
                  <label className="label" htmlFor="q-city">{c.city}</label>
                  <input className="field" maxLength={80} autoComplete="address-level2" {...bind("city")} />
                </div>
              ) : (
                <div>
                  <label className="label" htmlFor="q-job_title">{c.title}</label>
                  <input className="field" maxLength={120} placeholder={c.titlePh} autoComplete="organization-title" {...bind("job_title")} />
                </div>
              )}
              <div>
                <label className="label" htmlFor="q-email">{c.email} *</label>
                <input className="field" type="email" required autoComplete="email" maxLength={160} {...bind("email")} aria-invalid={missing && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email ?? "")} />
              </div>
              <div>
                <label className="label" htmlFor="q-phone">{c.phone}</label>
                <input className="field" type="tel" inputMode="tel" autoComplete="tel" maxLength={30} {...bind("phone")} />
              </div>
              {variant === "inquiry" && (
                <div className="sm:col-span-2">
                  <label className="label" htmlFor="q-organization">{c.facility}</label>
                  <input className="field" maxLength={160} autoComplete="organization" {...bind("organization")} />
                </div>
              )}
              {variant === "career" && (
                <div className="sm:col-span-2">
                  <label className="label" htmlFor="q-linkedin_url">{c.linkedin}</label>
                  <input className="field" type="url" maxLength={200} placeholder="https://www.linkedin.com/in/…" {...bind("linkedin_url")} />
                </div>
              )}
              {variant !== "partner" && (
                <div className="sm:col-span-2">
                  <label className="label" htmlFor="q-message">{c.message}</label>
                  <textarea className="field min-h-24" rows={3} maxLength={2000} {...bind("message")} />
                  {variant === "inquiry" && <p className="mt-1.5 text-xs text-muted">{c.noPhi}</p>}
                </div>
              )}
              <label className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-4 text-sm text-ink-soft transition sm:col-span-2 ${missing && !consent ? "border-heart/50 bg-heart-wash" : "border-line bg-cream/60"}`}>
                <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-0.5 h-5 w-5 shrink-0 accent-[#8c6a3a]" />
                <span>{c.consent}</span>
              </label>
            </div>
          )}
        </div>

        {missing && <p className="mt-4 rounded-xl bg-heart-wash px-4 py-3 text-sm text-heart-deep step-in" role="alert">{c.required}</p>}
        {state === "error" && <p className="mt-4 rounded-xl bg-heart-wash px-4 py-3 text-sm text-heart-deep" role="alert">{c.error}</p>}

        {/* Footer */}
        {step !== "who" && (
          <div className="mt-7 flex items-center justify-between gap-3 border-t border-line pt-5">
            {i > 0 ? (
              <button type="button" onClick={() => go(-1)} className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-semibold text-ink-soft transition hover:bg-ink/5 hover:text-ink">
                <IconArrow className="h-4 w-4 rotate-180" /> {c.back}
              </button>
            ) : (
              <p className="flex items-center gap-2 text-xs text-muted"><IconShield className="h-4 w-4 text-gold" /> {c.privacy}</p>
            )}
            <button className="btn-primary min-w-40" disabled={state === "sending"}>
              {state === "sending" && <span className="h-4 w-4 animate-spin rounded-full border-2 border-cream/40 border-t-cream" />}
              {state === "sending" ? c.sending : step === "details" ? c.submit[variant] : <>{c.next} <IconArrow className="h-4 w-4" /></>}
            </button>
          </div>
        )}
        {step === "who" && <p className="mt-6 flex items-center gap-2 text-xs text-muted"><IconShield className="h-4 w-4 text-gold" /> {c.privacy}</p>}
      </div>
    </form>
  );
}
