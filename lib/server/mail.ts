import { site } from "@/lib/site";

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
  return `<!doctype html><html><body style="margin:0;background:#f4f7f7;font-family:Arial,Helvetica,sans-serif;color:#10201f">
<table width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:28px 12px">
<table width="560" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border-radius:16px;overflow:hidden">
<tr><td style="background:#060b0b;padding:22px 28px;color:#ffffff;font-size:18px;font-weight:bold"><span style="color:#d92235">&#10084;</span> ${esc(site.name)}</td></tr>
<tr><td style="padding:28px"><h1 style="margin:0 0 14px;font-size:22px;color:#073f42">${esc(title)}</h1>${body}</td></tr>
<tr><td style="padding:18px 28px;background:#f4f7f7;font-size:12px;color:#5d6e6c">${esc(site.address.street)}, ${esc(site.address.city)}, ${esc(site.address.region)} ${esc(site.address.postalCode)} · ${esc(site.phoneDisplay)}</td></tr>
</table></td></tr></table></body></html>`;
}
const p = (s: string) => `<p style="margin:0 0 12px;font-size:15px;line-height:1.55">${s}</p>`;
const btn = (href: string, label: string) =>
  `<p style="margin:20px 0 4px"><a href="${href}" style="display:inline-block;background:#11878a;color:#ffffff;text-decoration:none;padding:12px 20px;border-radius:999px;font-weight:bold">${esc(label)}</a></p>`;

const TYPE_LABEL: Record<string, { en: string; es: string }> = {
  supplies: { en: "supplies request", es: "solicitud de insumos" },
  equipment: { en: "equipment request", es: "solicitud de equipo" },
  coverage: { en: "coverage check", es: "revisión de cobertura" },
  referral: { en: "referral", es: "referido" },
  contact: { en: "message", es: "mensaje" },
};

export type LeadMailInfo = { reference: string; type: string; language: string | null; zip: string | null; full_name: string; email: string | null; phone: string; organization?: string | null };

export function leadEmails(lead: LeadMailInfo): Mail[] {
  const out: Mail[] = [];
  const es = lead.language === "es";
  const first = esc(lead.full_name.split(" ")[0] || lead.full_name);
  const label = TYPE_LABEL[lead.type] ?? TYPE_LABEL.contact;

  if (lead.email) {
    const title = es ? `Recibimos tu ${label.es}` : `We received your ${label.en}`;
    const body = es
      ? p(`Hola ${first}, gracias por escribir a ${esc(site.name)}.`) +
        p(`Tu número de folio es <b>${esc(lead.reference)}</b>. Una persona de nuestro equipo te va a contactar en horario de oficina (lunes a viernes, 9 a 5).`) +
        p(`Si es urgente, llámanos al <a href="tel:${site.phone}" style="color:#11878a">${esc(site.phoneDisplay)}</a>.`) +
        p(`<span style="font-size:13px;color:#5d6e6c">Por tu privacidad, no respondas este correo con información médica. Lo vemos por teléfono.</span>`)
      : p(`Hi ${first}, thank you for contacting ${esc(site.name)}.`) +
        p(`Your reference number is <b>${esc(lead.reference)}</b>. A member of our team will reach out during business hours (Mon–Fri, 9–5).`) +
        p(`If it's urgent, call us at <a href="tel:${site.phone}" style="color:#11878a">${esc(site.phoneDisplay)}</a>.`) +
        p(`<span style="font-size:13px;color:#5d6e6c">For your privacy, please don't reply with medical details. We'll cover those by phone.</span>`);
    const text = es
      ? `Hola ${lead.full_name}, recibimos tu ${label.es}. Folio: ${lead.reference}. Te contactamos pronto. Urgente: ${site.phoneDisplay}.`
      : `Hi ${lead.full_name}, we received your ${label.en}. Reference: ${lead.reference}. We'll contact you soon. Urgent: ${site.phoneDisplay}.`;
    out.push({ to: lead.email, subject: `${title} · ${lead.reference}`, html: layout(title, body), text, replyTo: teamInbox().split(",")[0] || undefined });
  }

  const team = teamInbox();
  if (team) {
    const url = `${site.url}/portal/leads?q=${encodeURIComponent(lead.reference)}`;
    const title = `Nuevo lead ${lead.reference}`;
    const body =
      p(`<b>${esc(lead.full_name)}</b> envió una ${label.es} desde el sitio.`) +
      p(`Folio: <b>${esc(lead.reference)}</b><br>Idioma: ${es ? "Español" : "Inglés"}${lead.zip ? `<br>ZIP: ${esc(lead.zip)}` : ""}${lead.organization ? `<br>Organización: ${esc(lead.organization)}` : ""}`) +
      p(`<span style="font-size:13px;color:#5d6e6c">Los detalles (teléfono, productos, seguro) están solo en el portal.</span>`) +
      btn(url, "Abrir en el portal");
    out.push({ to: team, subject: `${title} · ${label.es}`, html: layout(title, body), text: `${title}: ${lead.full_name}, ${label.es}. ${url}` });
  }
  return out;
}
