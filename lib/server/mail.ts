import { site } from "@/lib/site";
import { audienceMeta, specialtyNameEs, typeMeta } from "@/lib/labels";

/**
 * E-mail goes out through a Google Apps Script web app (MailApp) — no paid provider.
 * The script only relays messages that arrive with the shared secret.
 * Messages carry no health details: name, reference, request type and a portal link.
 */
export type Mail = { to: string; subject: string; html: string; text: string; replyTo?: string };

export const mailConfigured = () => Boolean(process.env.APPS_SCRIPT_URL && process.env.APPS_SCRIPT_SECRET);
export const teamInbox = () => (process.env.LEAD_NOTIFY_TO ?? "").split(",").map((s) => s.trim()).filter(Boolean).join(",");

export async function sendMail(messages: Mail[]): Promise<boolean> {
  const url = process.env.APPS_SCRIPT_URL;
  const secret = process.env.APPS_SCRIPT_SECRET;
  const list = messages.filter((m) => m.to);
  if (!url || !secret || list.length === 0) return false;
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ secret, fromName: site.name, messages: list }),
      redirect: "follow",
      signal: AbortSignal.timeout(15000),
    });
    const out = (await res.json().catch(() => null)) as { ok?: boolean } | null;
    if (!out?.ok) console.error("[mail] apps script refused", res.status);
    return Boolean(out?.ok);
  } catch (e) {
    console.error("[mail] apps script failed", (e as Error).message);
    return false;
  }
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export function layout(title: string, body: string) {
  return `<!doctype html><html><body style="margin:0;background:#f7f2ea;font-family:Arial,Helvetica,sans-serif;color:#2a2420">
<table width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:28px 12px">
<table width="560" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #e9dfd2">
<tr><td style="background:#faf6ef;padding:22px 28px;border-bottom:1px solid #e9dfd2;font-family:Georgia,serif;font-size:18px;letter-spacing:3px;color:#8c6a3a"><span style="font-size:20px">&#10010;</span>&nbsp; PREMIER <span style="font-size:12px;letter-spacing:4px">MEDSOURCE</span></td></tr>
<tr><td style="padding:28px"><h1 style="margin:0 0 14px;font-family:Georgia,serif;font-weight:normal;font-size:24px;color:#2a2420">${esc(title)}</h1>${body}</td></tr>
<tr><td style="padding:18px 28px;background:#faf6ef;font-size:12px;color:#8b7e72">${esc(site.legalName)} · ${esc(site.locations.join(" · "))}</td></tr>
</table></td></tr></table></body></html>`;
}
const p = (s: string) => `<p style="margin:0 0 12px;font-size:15px;line-height:1.55">${s}</p>`;
const btn = (href: string, label: string) =>
  `<p style="margin:20px 0 4px"><a href="${href}" style="display:inline-block;background:#2a2420;color:#faf6ef;text-decoration:none;padding:12px 22px;border-radius:999px;font-weight:bold">${esc(label)}</a></p>`;

export type LeadMailInfo = {
  reference: string; type: string; audience: string | null; specialties: string[]; language: string | null;
  full_name: string; email: string | null; organization?: string | null; case_date?: string | null;
};

export function leadEmails(lead: LeadMailInfo): Mail[] {
  const out: Mail[] = [];
  const es = lead.language === "es";
  const first = esc(lead.full_name.split(" ")[0] || lead.full_name);
  const tm = typeMeta(lead.type);
  const career = lead.type === "job_application";
  const partner = lead.type === "partnership";

  if (lead.email) {
    const title = es
      ? career ? "Gracias por su interés en Premier" : partner ? "Gracias por contactar a Premier" : "Recibimos su consulta"
      : career ? "Thank you for your interest in Premier" : partner ? "Thank you for reaching out" : "We received your inquiry";
    const next = es
      ? career ? "Revisamos cada solicitud y le contactaremos si hay coincidencia con lo que buscamos." : "La persona indicada de nuestro equipo le dará seguimiento pronto."
      : career ? "We review every application and will reach out if there's a fit." : "The right person on our team will follow up soon.";
    const body =
      p(es ? `Hola ${first}, gracias por escribir a ${esc(site.name)}.` : `Hi ${first}, thank you for contacting ${esc(site.name)}.`) +
      p(`${es ? "Su referencia es" : "Your reference is"} <b>${esc(lead.reference)}</b>. ${next}`) +
      (career ? "" : p(`<span style="font-size:13px;color:#8b7e72">${es ? "Por favor no responda con información de pacientes." : "Please don't reply with patient information."}</span>`));
    out.push({ to: lead.email, subject: `${title} · ${lead.reference}`, html: layout(title, body), text: `${title}. ${es ? "Referencia" : "Reference"}: ${lead.reference}. ${next}`, replyTo: teamInbox().split(",")[0] || undefined });
  }

  const team = teamInbox();
  if (team) {
    const url = `${site.url}/portal/leads?q=${encodeURIComponent(lead.reference)}`;
    const area = audienceMeta(lead.audience);
    const title = `Nueva solicitud ${lead.reference}`;
    const rows = [
      ["Área", area?.es ?? "—"],
      ["Tipo", tm.es],
      ["Especialidad", lead.specialties.map(specialtyNameEs).join(", ") || "—"],
      ...(lead.organization ? [["Organización", lead.organization]] : []),
      ...(lead.case_date ? [["Fecha del caso", lead.case_date]] : []),
      ["Idioma", es ? "Español" : "Inglés"],
    ];
    const body =
      p(`<b>${esc(lead.full_name)}</b> envió una ${esc(tm.es)} desde el sitio.`) +
      `<table cellpadding="0" cellspacing="0" style="font-size:14px;line-height:1.8;margin:0 0 8px">${rows.map(([k, v]) => `<tr><td style="color:#8b7e72;padding-right:16px">${k}</td><td><b>${esc(v)}</b></td></tr>`).join("")}</table>` +
      btn(url, "Abrir en el portal");
    out.push({ to: team, subject: `${title} · ${area?.es ?? ""} · ${tm.es}`, html: layout(title, body), text: `${title}: ${lead.full_name}, ${tm.es}. ${url}` });
  }
  return out;
}
