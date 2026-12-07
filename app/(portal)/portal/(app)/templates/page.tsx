import { PageHead } from "@/components/portal/ui";
import { deleteTemplate, saveTemplate } from "@/lib/crm-actions";
import type { Template } from "@/lib/crm";
import { requireStaff } from "@/lib/portal";

export const metadata = { title: "Templates" };

function TemplateForm({ t }: { t?: Template }) {
  return (
    <form action={saveTemplate} className="space-y-3">
      {t && <input type="hidden" name="id" value={t.id} />}
      <div className="grid gap-3 sm:grid-cols-[1fr_auto_auto]">
        <input name="name" required defaultValue={t?.name} placeholder="Template name" className="field !py-2" />
        <select name="language" defaultValue={t?.language ?? "es"} className="field !w-auto !py-2">
          <option value="es">Español</option><option value="en">English</option>
        </select>
        <input name="sort" type="number" defaultValue={t?.sort ?? 50} className="field !w-20 !py-2" aria-label="Order" />
      </div>
      <textarea name="body" required rows={3} defaultValue={t?.body} placeholder="Hola {{name}}, …" className="field text-sm" />
      <div className="flex gap-2">
        <button className="btn-teal !py-2">{t ? "Save" : "Add template"}</button>
        {t && <button formAction={deleteTemplate.bind(null, t.id)} className="btn-ghost !py-2 text-heart-deep">Delete</button>}
      </div>
    </form>
  );
}

export default async function TemplatesPage() {
  const { supabase } = await requireStaff();
  const { data } = await supabase.from("message_templates").select("*").order("language").order("sort");
  const rows = (data ?? []) as Template[];
  return (
    <>
      <PageHead title="Message templates" sub="Ready-made WhatsApp / text / e-mail messages. Use {{name}}, {{reference}} and {{date}}; they fill in automatically on each request." />
      <div className="grid gap-5 xl:grid-cols-2">
        {rows.map((t) => (
          <div key={t.id} className="card p-5">
            <p className="mb-3 text-xs font-bold uppercase tracking-wider text-muted">{t.language === "es" ? "Español" : "English"}</p>
            <TemplateForm t={t} />
          </div>
        ))}
        <div className="card border-dashed p-5">
          <p className="mb-3 font-semibold">New template</p>
          <TemplateForm />
        </div>
      </div>
    </>
  );
}
