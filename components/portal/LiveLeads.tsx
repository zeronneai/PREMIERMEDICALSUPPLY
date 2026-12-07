"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

/** Listens for new leads (Supabase Realtime) and refreshes the current view. */
export function LiveLeads() {
  const router = useRouter();
  const [toast, setToast] = useState<{ id: string; reference: string; type: string } | null>(null);

  useEffect(() => {
    const supabase = createClient();
    const channel = supabase
      .channel("leads-live")
      .on("postgres_changes", { event: "INSERT", schema: "public", table: "leads" }, (payload) => {
        const row = payload.new as { id: string; reference: string; type: string };
        setToast(row);
        router.refresh();
      })
      .subscribe();
    return () => {
      supabase.removeChannel(channel);
    };
  }, [router]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 8000);
    return () => clearTimeout(t);
  }, [toast]);

  if (!toast) return null;
  return (
    <div className="fixed right-4 top-4 z-50 w-80 rounded-2xl border border-line bg-white p-4 shadow-2xl" role="status">
      <p className="text-xs font-bold uppercase tracking-wider text-heart">New request</p>
      <p className="mt-1 font-semibold">{toast.reference} · {toast.type}</p>
      <div className="mt-3 flex gap-2">
        <Link href={`/portal/leads/${toast.id}`} className="btn-teal !px-4 !py-2 text-sm" onClick={() => setToast(null)}>Open</Link>
        <button className="btn-ghost !px-4 !py-2 text-sm" onClick={() => setToast(null)}>Dismiss</button>
      </div>
    </div>
  );
}
