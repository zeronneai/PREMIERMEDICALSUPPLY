import { Suspense } from "react";
import { Logo } from "@/components/Logo";
import { LoginForm } from "@/components/portal/LoginForm";
import { supabaseConfigured } from "@/lib/supabase/env";
import { SetupNotice } from "@/components/portal/SetupNotice";

export const metadata = { title: "Sign in" };

export default function Login() {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="flex flex-col justify-center px-6 py-12 sm:px-12">
        <div className="mx-auto w-full max-w-sm">
          <Logo />
          <h1 className="h-display mt-10 text-3xl">Team portal</h1>
          <p className="mt-2 text-ink-soft">Leads, requests and site analytics for the Premier team.</p>
          <div className="mt-8">{supabaseConfigured ? <Suspense><LoginForm /></Suspense> : <SetupNotice compact />}</div>
        </div>
      </div>
      <div className="relative hidden overflow-hidden bg-teal-deep lg:block">
        <svg className="absolute inset-x-0 top-1/2 h-40 w-full -translate-y-1/2 opacity-25" viewBox="0 0 400 80" preserveAspectRatio="none" aria-hidden>
          <polyline className="pulse-line" points="0,50 150,50 170,50 184,12 200,72 216,30 228,50 400,50" fill="none" stroke="white" strokeWidth="2" />
        </svg>
        <div className="absolute bottom-12 left-12 right-12 text-white">
          <p className="font-display text-3xl leading-snug">Every request, every follow-up, in one place — wherever the team is working from.</p>
        </div>
      </div>
    </div>
  );
}
