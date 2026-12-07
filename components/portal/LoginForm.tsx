"use client";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Spinner } from "./Spinner";

export function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const [mode, setMode] = useState<"password" | "magic">("password");
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(
    params.get("error") ? { ok: false, text: "That sign-in link is invalid or expired. Try again." } : null
  );
  const [busy, setBusy] = useState<false | "signing" | "opening" | "sending">(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const email = String(f.get("email") || "").trim();
    const supabase = createClient();
    setMsg(null);
    if (mode === "password") {
      setBusy("signing");
      const { error } = await supabase.auth.signInWithPassword({ email, password: String(f.get("password") || "") });
      if (error) {
        setBusy(false);
        return setMsg({ ok: false, text: error.message === "Invalid login credentials" ? "Wrong e-mail or password." : error.message });
      }
      // Keep the button busy until the portal has loaded (this page unmounts then).
      setBusy("opening");
      router.replace("/portal");
      router.refresh();
    } else {
      setBusy("sending");
      const { error } = await supabase.auth.signInWithOtp({
        email,
        options: { shouldCreateUser: false, emailRedirectTo: `${window.location.origin}/portal/auth/callback` },
      });
      setBusy(false);
      setMsg(error ? { ok: false, text: error.message } : { ok: true, text: "Check your e-mail for a sign-in link." });
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div>
        <label className="label" htmlFor="email">Work e-mail</label>
        <input className="field" id="email" name="email" type="email" required autoComplete="email" />
      </div>
      {mode === "password" && (
        <div>
          <label className="label" htmlFor="password">Password</label>
          <input className="field" id="password" name="password" type="password" required autoComplete="current-password" />
        </div>
      )}
      <button className="btn-teal w-full disabled:cursor-wait disabled:opacity-80" disabled={!!busy}>
        {busy && <Spinner />}
        {busy === "signing" ? "Checking…" : busy === "opening" ? "Opening your portal…" : busy === "sending" ? "Sending…" : mode === "password" ? "Sign in" : "Send magic link"}
      </button>
      {busy === "opening" && <p className="text-center text-xs text-muted">Signed in ✓ Loading your leads and calendar…</p>}
      <button type="button" className="w-full text-sm font-semibold text-teal-deep hover:underline" onClick={() => setMode(mode === "password" ? "magic" : "password")}>
        {mode === "password" ? "E-mail me a sign-in link instead" : "Use a password instead"}
      </button>
      {msg && <p className={`rounded-xl px-4 py-3 text-sm ${msg.ok ? "bg-teal-wash text-teal-ink" : "bg-heart-wash text-heart-deep"}`}>{msg.text}</p>}
    </form>
  );
}
