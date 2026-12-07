"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { HeartMark } from "@/components/Logo";
import { signOut } from "@/lib/portal-actions";

const NAV = [
  { href: "/portal", label: "Dashboard", icon: "M4 13h6V4H4zM14 20h6v-9h-6zM4 20h6v-3H4zM14 7h6V4h-6z" },
  { href: "/portal/leads", label: "Inbox", icon: "M4 6h16v12H4zM4 13h5l1.5 2h3L15 13h5", badge: true },
  { href: "/portal/pipeline", label: "Pipeline", icon: "M4 5h4v14H4zM10 5h4v9h-4zM16 5h4v5h-4z" },
  { href: "/portal/analytics", label: "Analytics", icon: "M4 19V5M4 19h16M8 15l3-4 3 2 5-6" },
  { href: "/portal/leads/new", label: "Log a call", icon: "M12 5v14M5 12h14" },
];

export function Sidebar({ email, name, isAdmin, newCount }: { email: string; name: string | null; isAdmin: boolean; newCount: number }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const items = isAdmin ? [...NAV, { href: "/portal/team", label: "Team", icon: "M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 20a6 6 0 0 1 12 0M17 11a3 3 0 0 0 0-6M21 20a6 6 0 0 0-4-5.6" }] : NAV;
  const isActive = (h: string) => (h === "/portal" ? path === h : h === "/portal/leads" ? path === h || (/^\/portal\/leads\/(?!new)/.test(path)) : path.startsWith(h));

  return (
    <>
      <div className="sticky top-0 z-30 flex items-center justify-between border-b border-line bg-white px-4 py-3 lg:hidden">
        <Link href="/portal" className="flex items-center gap-2 font-display font-semibold text-teal-deep"><HeartMark className="h-7 w-7" /> PMS Portal</Link>
        <button onClick={() => setOpen(!open)} className="rounded-lg border border-line px-3 py-1.5 text-sm font-semibold">{open ? "Close" : "Menu"}</button>
      </div>
      <aside className={`${open ? "block" : "hidden"} border-r border-line bg-white lg:sticky lg:top-0 lg:block lg:h-screen`}>
        <div className="flex h-full flex-col p-4">
          <Link href="/portal" className="hidden items-center gap-2.5 px-2 py-3 lg:flex">
            <HeartMark className="h-8 w-8" />
            <span className="leading-tight">
              <span className="block font-display text-[15px] font-semibold text-teal-deep">Premier Medical</span>
              <span className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-muted">Team portal</span>
            </span>
          </Link>
          <nav className="mt-4 space-y-1">
            {items.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-[15px] font-medium transition ${isActive(n.href) ? "bg-teal-wash text-teal-ink" : "text-ink-soft hover:bg-cream"}`}
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={n.icon} /></svg>
                <span className="flex-1">{n.label}</span>
                {"badge" in n && n.badge && newCount > 0 && (
                  <span className="rounded-full bg-heart px-2 py-0.5 text-xs font-bold text-white">{newCount}</span>
                )}
              </Link>
            ))}
          </nav>
          <div className="mt-auto space-y-3 border-t border-line pt-4">
            <Link href="/" target="_blank" className="block px-3 text-sm text-ink-soft hover:text-ink">View website ↗</Link>
            <div className="rounded-xl bg-cream px-3 py-3">
              <p className="truncate text-sm font-semibold">{name || email}</p>
              <p className="truncate text-xs text-muted">{email}</p>
              <form action={signOut}><button className="mt-2 text-xs font-semibold text-heart hover:underline">Sign out</button></form>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
