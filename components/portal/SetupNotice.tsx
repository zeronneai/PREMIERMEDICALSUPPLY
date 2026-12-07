export function SetupNotice({ compact = false }: { compact?: boolean }) {
  return (
    <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-900">
      <p className="font-semibold">Supabase is not connected yet.</p>
      <ol className="mt-2 list-decimal space-y-1 pl-5">
        <li>Create a Supabase project and run <code>supabase/migrations/0001_init.sql</code>.</li>
        <li>Add the keys from <code>.env.example</code> to Vercel (or <code>.env.local</code>).</li>
        {!compact && <li>Invite your team in Supabase Auth and add them with <code>supabase/add_staff.sql</code>.</li>}
        <li>Redeploy.</li>
      </ol>
    </div>
  );
}
