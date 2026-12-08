"use client";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useState } from "react";
import { Mark } from "@/components/Logo";
import { signOut } from "@/lib/portal-actions";

type Item = { href: string; label: string; icon?: string; dot?: string; badge?: number };

const I = {
  dash: "M4 13h6V4H4zM14 20h6v-9h-6zM4 20h6v-3H4zM14 7h6V4h-6z",
  inbox: "M4 6h16v12H4zM4 13h5l1.5 2h3L15 13h5",
  spec: "M12 3l2.6 5.3 5.9.9-4.2 4.1 1 5.8L12 16.4 6.7 19.1l1-5.8L3.5 9.2l5.9-.9z",
  pipe: "M4 5h4v14H4zM10 5h4v9h-4zM16 5h4v5h-4z",
  cal: "M4 6h16v14H4zM4 10h16M8 3v4M16 3v4",
  acct: "M4 20V6l8-3 8 3v14M9 20v-5h6v5M9 9h.01M15 9h.01",
  tpl: "M4 5h16v11H8l-4 4zM8 9h8M8 12h5",
  chart: "M4 19V5M4 19h16M8 15l3-4 3 2 5-6",
  plus: "M12 5v14M5 12h14",
  team: "M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 20a6 6 0 0 1 12 0M17 11a3 3 0 0 0 0-6M21 20a6 6 0 0 0-4-5.6",
};

export function Sidebar({ email, name, isAdmin, newCount, areaCounts }: { email: string; name: string | null; isAdmin: boolean; newCount: number; areaCounts: Record<string, number> }) {
  const path = usePathname();
  const sp = useSearchParams();
  const [open, setOpen] = useState(false);
  const audience = sp.get("audience");

  const main: Item[] = [
    { href: "/portal", label: "Dashboard", icon: I.dash },
    { href: "/portal/leads", label: "All requests", icon: I.inbox, badge: newCount },
  ];
  const areas: Item[] = [
    { href: "/portal/leads?audience=surgeon_practice", label: "Surgeons & practices", dot: "bg-[#b08d57]", badge: areaCounts.surgeon_practice },
    { href: "/portal/leads?audience=hospital_asc", label: "Hospitals & ASCs", dot: "bg-sky-500", badge: areaCounts.hospital_asc },
    { href: "/portal/leads?audience=manufacturer", label: "Manufacturers", dot: "bg-emerald-600", badge: areaCounts.manufacturer },
    { href: "/portal/leads?audience=candidate", label: "Careers", dot: "bg-amber-500", badge: areaCounts.candidate },
    { href: "/portal/specialties", label: "By specialty", icon: I.spec },
  ];
  const work: Item[] = [
    { href: "/portal/pipeline", label: "Pipeline", icon: I.pipe },
    { href: "/portal/calendar", label: "Calendar", icon: I.cal },
    { href: "/portal/referrers", label: "Accounts", icon: I.acct },
    { href: "/portal/templates", label: "Templates", icon: I.tpl },
    { href: "/portal/analytics", label: "Analytics", icon: I.chart },
    { href: "/portal/leads/new", label: "Log a request", icon: I.plus },
    ...(isAdmin ? [{ href: "/portal/team", label: "Team", icon: I.team }] : []),
  ];

  const isActive = (h: string) => {
    if (h.includes("?audience=")) return path === "/portal/leads" && audience === h.split("=")[1];
    if (h === "/portal") return path === h;
    if (h === "/portal/leads") return (path === h && !audience) || /^\/portal\/leads\/(?!new)/.test(path);
    return path.startsWith(h);
  };

  const row = (n: Item) => (
    <Link key={n.href} href={n.href} onClick={() => setOpen(false)}
      className={`flex items-center gap-3 rounded-xl px-3 py-2 text-[14.5px] font-medium transition ${isActive(n.href) ? "bg-teal-wash text-teal-ink" : "text-ink-soft hover:bg-cream"}`}>
      {n.icon ? (
        <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={n.icon} /></svg>
      ) : (
        <span className="flex h-[18px] w-[18px] items-center justify-center"><span className={`h-2.5 w-2.5 rounded-full ${n.dot}`} /></span>
      )}
      <span className="flex-1">{n.label}</span>
      {!!n.badge && n.badge > 0 && <span className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${n.href === "/portal/leads" ? "bg-heart text-white" : "bg-cream text-ink-soft ring-1 ring-line"}`}>{n.badge}</span>}
    </Link>
  );
  const head = (t: string) => <p className="mb-1 mt-5 px-3 text-[10px] font-bold uppercase tracking-[0.2em] text-muted">{t}</p>;

  return (
    <>
      <div className="sticky top-0 z-30 flex items-center justify-between border-b border-line bg-white px-4 py-3 lg:hidden">
        <Link href="/portal" className="flex items-center gap-2 font-display text-lg font-semibold text-teal-deep"><Mark className="h-7 w-7" /> Premier Portal</Link>
        <button onClick={() => setOpen(!open)} className="rounded-lg border border-line px-3 py-1.5 text-sm font-semibold">{open ? "Close" : "Menu"}</button>
      </div>
      <aside className={`${open ? "block" : "hidden"} border-r border-line bg-white lg:sticky lg:top-0 lg:block lg:h-screen`}>
        <div className="flex h-full flex-col overflow-y-auto p-4">
          <Link href="/portal" className="hidden items-center gap-2.5 px-2 py-3 lg:flex">
            <Mark className="h-9 w-9" />
            <span className="leading-tight">
              <span className="block font-display text-[19px] font-semibold tracking-wide text-teal-ink">PREMIER</span>
              <span className="block text-[10px] font-semibold uppercase tracking-[0.3em] text-muted">Team portal</span>
            </span>
          </Link>
          <nav className="mt-3">
            <div className="space-y-0.5">{main.map(row)}</div>
            {head("Requests by area")}
            <div className="space-y-0.5">{areas.map(row)}</div>
            {head("Work")}
            <div className="space-y-0.5">{work.map(row)}</div>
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
