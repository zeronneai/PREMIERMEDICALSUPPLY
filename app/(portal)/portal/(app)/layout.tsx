import { Sidebar } from "@/components/portal/Sidebar";
import { SetupNotice } from "@/components/portal/SetupNotice";
import { LiveLeads } from "@/components/portal/LiveLeads";
import { NavProgress } from "@/components/portal/NavProgress";
import { HelpButton } from "@/components/portal/HelpButton";
import { Suspense } from "react";
import { Logo } from "@/components/Logo";
import { requireStaff } from "@/lib/portal";
import { signOut } from "@/lib/portal-actions";
import { supabaseConfigured } from "@/lib/supabase/env";

export const dynamic = "force-dynamic";

export default async function PortalLayout({ children }: { children: React.ReactNode }) {
  if (!supabaseConfigured) {
    return (
      <div className="mx-auto max-w-xl px-6 py-20">
        <Logo />
        <div className="mt-10"><SetupNotice /></div>
      </div>
    );
  }

  const { supabase, email, staff } = await requireStaff();

  if (!staff?.active) {
    return (
      <div className="mx-auto max-w-md px-6 py-24 text-center">
        <Logo />
        <h1 className="h-display mt-10 text-2xl">No access yet</h1>
        <p className="mt-3 text-ink-soft">
          You're signed in as <strong>{email}</strong>, but this account isn't on the staff list. Ask an admin to add you.
        </p>
        <form action={signOut} className="mt-6"><button className="btn-ghost">Sign out</button></form>
      </div>
    );
  }

  const { count: newCount } = await supabase.from("leads").select("id", { count: "exact", head: true }).eq("status", "new");

  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[248px_1fr]">
      <Suspense><NavProgress /></Suspense>
      <HelpButton />
      <Sidebar email={email} name={staff.full_name} isAdmin={staff.role === "admin"} newCount={newCount ?? 0} />
      <div className="min-w-0">
        <LiveLeads />
        <main className="mx-auto max-w-[1400px] px-4 py-6 sm:px-8 sm:py-8">{children}</main>
      </div>
    </div>
  );
}
