import { PageHead } from "@/components/portal/ui";
import { createLead } from "@/lib/portal-actions";
import { categories } from "@/lib/content";
import { requireStaff } from "@/lib/portal";

export const metadata = { title: "Log a call" };

export default async function NewLead() {
  await requireStaff();
  return (
    <>
      <PageHead title="Log a call or walk-in" sub="Requests that arrive by phone, text or in person go here, so everything lives in one inbox." />
      <form action={createLead} className="card grid max-w-3xl gap-4 p-6 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="type">Type</label>
          <select id="type" name="type" className="field" defaultValue="phone">
            <option value="phone">Phone call</option>
            <option value="walk_in">Walk-in</option>
            <option value="supplies">Supplies order</option>
            <option value="equipment">Equipment</option>
            <option value="coverage">Coverage check</option>
            <option value="referral">Provider referral</option>
          </select>
        </div>
        <div>
          <label className="label" htmlFor="source">Source</label>
          <select id="source" name="source" className="field" defaultValue="phone">
            <option value="phone">Phone</option>
            <option value="walk_in">Walk-in</option>
            <option value="referral">Referral</option>
            <option value="facebook">Facebook</option>
            <option value="other">Other</option>
          </select>
        </div>
        <div className="sm:col-span-2">
          <label className="label" htmlFor="full_name">Name *</label>
          <input id="full_name" name="full_name" required className="field" />
        </div>
        <div>
          <label className="label" htmlFor="phone">Phone *</label>
          <input id="phone" name="phone" required className="field" type="tel" />
        </div>
        <div>
          <label className="label" htmlFor="email">E-mail</label>
          <input id="email" name="email" type="email" className="field" />
        </div>
        <div>
          <label className="label" htmlFor="language">Language</label>
          <select id="language" name="language" className="field" defaultValue="es">
            <option value="es">Spanish</option><option value="en">English</option>
          </select>
        </div>
        <div>
          <label className="label" htmlFor="zip">ZIP</label>
          <input id="zip" name="zip" className="field" pattern="[0-9]{5}" maxLength={5} />
        </div>
        <fieldset className="sm:col-span-2">
          <legend className="label">Products</legend>
          <div className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <label key={c.slug} className="cursor-pointer">
                <input type="checkbox" name="products" value={c.slug} className="peer sr-only" />
                <span className="inline-block rounded-full border border-line px-3 py-1.5 text-sm peer-checked:border-teal peer-checked:bg-teal-wash peer-checked:font-semibold">{c.name.en}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <div>
          <label className="label" htmlFor="insurance_plan">Insurance plan</label>
          <input id="insurance_plan" name="insurance_plan" className="field" />
        </div>
        <div>
          <label className="label" htmlFor="organization">Organization (referrals)</label>
          <input id="organization" name="organization" className="field" />
        </div>
        <div className="sm:col-span-2">
          <label className="label" htmlFor="message">Notes</label>
          <textarea id="message" name="message" rows={4} className="field" />
        </div>
        <div className="sm:col-span-2"><button className="btn-primary">Create request</button></div>
      </form>
    </>
  );
}
