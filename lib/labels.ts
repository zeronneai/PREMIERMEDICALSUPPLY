// Request labels shared by the portal, e-mails and exports (safe for server and client).
import { specialties } from "./content";

export const REQUEST_TYPES = [
  { key: "product_inquiry", label: "Product inquiry", es: "consulta de producto", cls: "bg-[#f6eddf] text-[#5f4725] ring-[#e4d3b6]" },
  { key: "availability", label: "Facility availability", es: "disponibilidad en hospital", cls: "bg-sky-50 text-sky-800 ring-sky-200" },
  { key: "case_support", label: "Case support", es: "apoyo para caso", cls: "bg-rose-50 text-rose-800 ring-rose-200" },
  { key: "evaluation", label: "Evaluation / in-service", es: "evaluación o in-service", cls: "bg-violet-50 text-violet-800 ring-violet-200" },
  { key: "partnership", label: "Partnership", es: "alianza con fabricante", cls: "bg-emerald-50 text-emerald-800 ring-emerald-200" },
  { key: "job_application", label: "Job application", es: "solicitud de empleo", cls: "bg-amber-50 text-amber-800 ring-amber-200" },
  { key: "contact", label: "General question", es: "pregunta general", cls: "bg-stone-100 text-stone-700 ring-stone-200" },
  { key: "phone", label: "Phone call", es: "llamada", cls: "bg-stone-100 text-stone-700 ring-stone-200" },
  { key: "walk_in", label: "In person", es: "en persona", cls: "bg-stone-100 text-stone-700 ring-stone-200" },
  { key: "event", label: "Event contact", es: "contacto de evento", cls: "bg-stone-100 text-stone-700 ring-stone-200" },
] as const;
export const typeMeta = (k: string) =>
  REQUEST_TYPES.find((t) => t.key === k) ?? { key: k, label: k.replace(/_/g, " "), es: k, cls: "bg-stone-100 text-stone-700 ring-stone-200" };

export const AUDIENCE_LIST = [
  { key: "surgeon_practice", label: "Surgeons & practices", es: "Cirujanos y consultorios", short: "Surgeons", dot: "bg-[#b08d57]" },
  { key: "hospital_asc", label: "Hospitals & surgery centers", es: "Hospitales y centros quirúrgicos", short: "Hospitals & ASCs", dot: "bg-sky-500" },
  { key: "manufacturer", label: "Manufacturing partners", es: "Fabricantes", short: "Manufacturers", dot: "bg-emerald-600" },
  { key: "candidate", label: "Careers (rep candidates)", es: "Candidatos", short: "Careers", dot: "bg-amber-500" },
  { key: "other", label: "Other", es: "Otro", short: "Other", dot: "bg-stone-400" },
] as const;
export const audienceMeta = (k: string | null | undefined) => AUDIENCE_LIST.find((a) => a.key === k) ?? null;

export const specialtyName = (slug: string) => specialties.find((s) => s.slug === slug)?.name.en ?? slug;
export const specialtyNameEs = (slug: string) => specialties.find((s) => s.slug === slug)?.name.es ?? slug;
