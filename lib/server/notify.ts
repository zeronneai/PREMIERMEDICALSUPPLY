import { site } from "@/lib/site";

/**
 * Optional e-mail alert via Resend. Deliberately contains NO patient details —
 * only the reference and request type — so PHI never travels by e-mail.
 */
export async function notifyNewLead(lead: { reference: string; type: string; language: string | null; zip: string | null }) {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.LEAD_NOTIFY_TO;
  const from = process.env.LEAD_NOTIFY_FROM;
  if (!key || !to || !from) return;
  const url = `${site.url}/portal/leads?q=${encodeURIComponent(lead.reference)}`;
  try {
    await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: to.split(",").map((s) => s.trim()).filter(Boolean),
        subject: `New ${lead.type} request ${lead.reference}`,
        text: `A new ${lead.type} request (${lead.reference}) just arrived${lead.language === "es" ? " — prefers Spanish" : ""}${lead.zip ? `, ZIP ${lead.zip}` : ""}.\n\nOpen it in the portal: ${url}`,
      }),
      signal: AbortSignal.timeout(5000),
    });
  } catch {
    // Alerts are best-effort; the lead is already saved.
  }
}
