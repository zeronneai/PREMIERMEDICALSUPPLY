"use client";
import { useMemo, useState, useTransition } from "react";
import { fillTemplate, type Template } from "@/lib/crm";
import { logMessage } from "@/lib/crm-actions";

type Props = {
  templates: Template[];
  lead: { id: string; name: string; reference: string; phoneIntl: string; email: string | null; language: string | null };
  nextDate?: string;
};

export function TemplatePicker({ templates, lead, nextDate }: Props) {
  const [lang, setLang] = useState(lead.language === "es" ? "es" : "en");
  const list = useMemo(() => templates.filter((t) => t.active && t.language === lang), [templates, lang]);
  const [tid, setTid] = useState<number | null>(null);
  const current = list.find((t) => t.id === tid) ?? list[0];
  const [text, setText] = useState<string | null>(null);
  const [, start] = useTransition();
  const body = text ?? (current ? fillTemplate(current.body, { name: lead.name, reference: lead.reference, date: nextDate }) : "");

  const send = (channel: "whatsapp" | "text" | "email") => {
    const enc = encodeURIComponent(body);
    const url =
      channel === "whatsapp" ? `https://wa.me/${lead.phoneIntl}?text=${enc}` :
      channel === "text" ? `sms:+${lead.phoneIntl}?&body=${enc}` :
      `mailto:${lead.email}?subject=${encodeURIComponent(`Premier MedSource · ${lead.reference}`)}&body=${enc}`;
    window.open(url, channel === "whatsapp" ? "_blank" : "_self");
    if (current) start(() => logMessage(lead.id, channel, current.name));
  };

  if (!templates.length) return <p className="text-sm text-muted">No templates yet. Add them in Templates.</p>;
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        <select value={lang} onChange={(e) => { setLang(e.target.value); setTid(null); setText(null); }} className="field !w-auto !py-2">
          <option value="es">Español</option>
          <option value="en">English</option>
        </select>
        <select value={current?.id ?? ""} onChange={(e) => { setTid(Number(e.target.value)); setText(null); }} className="field !w-auto flex-1 !py-2">
          {list.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
        </select>
      </div>
      <textarea value={body} onChange={(e) => setText(e.target.value)} rows={4} className="field text-sm" />
      <div className="flex flex-wrap gap-2">
        {lead.email && <button type="button" onClick={() => send("email")} className="btn-teal !py-2">Send by e-mail</button>}
        {lead.phoneIntl && <button type="button" onClick={() => send("whatsapp")} className={lead.email ? "btn-ghost !py-2" : "btn-teal !py-2"}>WhatsApp</button>}
        {lead.phoneIntl && <button type="button" onClick={() => send("text")} className="btn-ghost !py-2">Text</button>}
      </div>
      <p className="text-xs text-muted">Opens your own mail / WhatsApp / Messages app and logs it on the timeline. No patient information.</p>
    </div>
  );
}
