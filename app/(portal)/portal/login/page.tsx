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
          <h1 className="mt-10 font-display text-[34px] font-extrabold tracking-[-0.035em] text-ink">Team portal</h1>
          <p className="mt-2 text-ink-soft">Leads, requests and site analytics for the Premier team.</p>
          <div className="mt-8">{supabaseConfigured ? <Suspense><LoginForm /></Suspense> : <SetupNotice compact />}</div>
        </div>
      </div>
      <div className="dark-hero grain relative hidden overflow-hidden lg:block">
        <div aria-hidden className="absolute left-1/2 top-[42%] h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[.06]" />
        <div aria-hidden className="absolute left-1/2 top-[42%] h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-gold/20" />
        <div className="absolute left-1/2 top-[42%] h-40 w-40 -translate-x-1/2 -translate-y-1/2">
          <span aria-hidden className="hub-ring pointer-events-none absolute inset-0 rounded-full border border-gold/50" />
          <span aria-hidden className="hub-ring pointer-events-none absolute inset-0 rounded-full border border-gold/30 [animation-delay:1.8s]" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/medsource-mark.png" alt="" className="hero-float relative h-full w-full drop-shadow-[0_20px_60px_rgba(226,196,138,.5)]" style={{ animationName: "hubFloat" }} />
        </div>
        <div className="absolute bottom-14 left-14 right-14">
          <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-gold-bright/80">Premier MedSource · Team portal</p>
          <p className="mt-4 max-w-lg font-display text-[34px] font-extrabold leading-[1.08] tracking-[-0.035em] text-cream">Every request, by area, in <span className="gold-shine">one place.</span></p>
        </div>
      </div>
    </div>
  );
}
