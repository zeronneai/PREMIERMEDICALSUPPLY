import { redirect } from "next/navigation";
import { PageHead } from "@/components/portal/ui";
import { addStaff, toggleStaff } from "@/lib/portal-actions";
import { requireStaff } from "@/lib/portal";

export const metadata = { title: "Team" };

type Staff = { email: string; full_name: string | null; role: string; active: boolean; created_at: string };

export default async function Team() {
  const { supabase, staff, email: me } = await requireStaff();
  if (staff?.role !== "admin") redirect("/portal");
  const { data } = await supabase.from("staff").select("*").order("created_at");
  return (
    <>
      <PageHead title="Team" sub="Who can open the portal. Also invite each person in Supabase → Authentication → Users so they can sign in." />
      <div className="grid gap-5 xl:grid-cols-[1.4fr_1fr]">
        <div className="card overflow-hidden">
          <ul className="divide-y divide-line">
            {((data ?? []) as Staff[]).map((s) => (
              <li key={s.email} className="flex items-center gap-4 px-5 py-4">
                <div className="min-w-0 flex-1">
                  <p className="font-semibold">{s.full_name || s.email}</p>
                  <p className="text-xs text-muted">{s.email} · {s.role}</p>
                </div>
                <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${s.active ? "bg-emerald-50 text-emerald-800" : "bg-stone-100 text-stone-500"}`}>{s.active ? "Active" : "Disabled"}</span>
                {s.email !== me && (
                  <form action={toggleStaff.bind(null, s.email, !s.active)}>
                    <button className="text-sm font-semibold text-teal-deep hover:underline">{s.active ? "Disable" : "Enable"}</button>
                  </form>
                )}
              </li>
            ))}
          </ul>
        </div>
        <form action={addStaff} className="card space-y-4 p-5">
          <p className="font-semibold">Add a team member</p>
          <div><label className="label" htmlFor="email">E-mail</label><input id="email" name="email" type="email" required className="field" /></div>
          <div><label className="label" htmlFor="full_name">Name</label><input id="full_name" name="full_name" className="field" /></div>
          <div>
            <label className="label" htmlFor="role">Role</label>
            <select id="role" name="role" className="field"><option value="staff">Staff</option><option value="admin">Admin</option></select>
          </div>
          <button className="btn-teal">Add</button>
        </form>
      </div>
    </>
  );
}
