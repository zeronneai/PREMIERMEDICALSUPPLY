import { PageHead } from "@/components/portal/ui";
import { createLead } from "@/lib/portal-actions";
import { specialties } from "@/lib/content";
import { AUDIENCE_LIST, REQUEST_TYPES } from "@/lib/labels";
import { requireStaff } from "@/lib/portal";

export const metadata = { title: "Log a request" };

export default async function NewLead() {
  await requireStaff();
  return (
    <>
      <PageHead title="Log a request" sub="Calls, texts, e-mails to your rep, in-service or event contacts: log them here so everything lives in one place, organized by area." />
      <form action={createLead} className="card grid max-w-3xl gap-4 p-6 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="audience">Area *</label>
          <select id="audience" name="audience" className="field" defaultValue="surgeon_practice" required>
            {AUDIENCE_LIST.map((a) => <option key={a.key} value={a.key}>{a.label}</option>)}
          </select>
        </div>
        <div>
          <label className="label" htmlFor="type">Request type *</label>
          <select id="type" name="type" className="field" defaultValue="product_inquiry">
            {REQUEST_TYPES.map((t) => <option key={t.key} value={t.key}>{t.label}</option>)}
          </select>
        </div>
        <div>
          <label className="label" htmlFor="source">Came in by</label>
          <select id="source" name="source" className="field" defaultValue="phone">
            <option value="phone">Phone / text to rep</option>
            <option value="email">E-mail</option>
            <option value="referral">Referral</option>
            <option value="manufacturer">Manufacturer introduction</option>
            <option value="inservice">In-service</option>
            <option value="event">Education event</option>
            <option value="linkedin">LinkedIn</option>
            <option value="other">Other</option>
          </select>
        </div>
        <div>
          <label className="label" htmlFor="language">Language</label>
          <select id="language" name="language" className="field" defaultValue="en">
            <option value="en">English</option><option value="es">Spanish</option>
          </select>
        </div>
        <div>
          <label className="label" htmlFor="full_name">Contact name *</label>
          <input id="full_name" name="full_name" required className="field" />
        </div>
        <div>
          <label className="label" htmlFor="job_title">Title / role</label>
          <input id="job_title" name="job_title" className="field" placeholder="Surgeon, materials manager…" />
        </div>
        <div>
          <label className="label" htmlFor="email">E-mail</label>
          <input id="email" name="email" type="email" className="field" />
        </div>
        <div>
          <label className="label" htmlFor="phone">Phone</label>
          <input id="phone" name="phone" className="field" type="tel" />
        </div>
        <div>
          <label className="label" htmlFor="organization">Facility / practice / company</label>
          <input id="organization" name="organization" className="field" />
        </div>
        <div>
          <label className="label" htmlFor="case_date">Case date</label>
          <input id="case_date" name="case_date" type="date" className="field" />
        </div>
        <div className="sm:col-span-2">
          <label className="label" htmlFor="product_interest">Product or category</label>
          <input id="product_interest" name="product_interest" className="field" />
        </div>
        <fieldset className="sm:col-span-2">
          <legend className="label">Specialties</legend>
          <div className="flex flex-wrap gap-2">
            {specialties.map((s) => (
              <label key={s.slug} className="cursor-pointer">
                <input type="checkbox" name="specialties" value={s.slug} className="peer sr-only" />
                <span className="inline-block rounded-full border border-line px-3 py-1.5 text-sm peer-checked:border-teal peer-checked:bg-teal-wash peer-checked:font-semibold">{s.name.en}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <div className="sm:col-span-2">
          <label className="label" htmlFor="message">Notes</label>
          <textarea id="message" name="message" rows={4} className="field" placeholder="No patient information." />
        </div>
        <div className="sm:col-span-2"><button className="btn-primary">Create request</button></div>
      </form>
    </>
  );
}
