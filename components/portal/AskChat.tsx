"use client";
import { useRef, useState } from "react";

type Msg = { role: "user" | "assistant"; content: string };
const SUGGESTIONS = [
  "¿Qué leads nuevos no se han contactado y cuáles urgen más?",
  "¿De dónde vienen la mayoría de las solicitudes este mes?",
  "¿Qué entregas y resurtidos hay esta semana?",
  "Which referrers sent the most customers in the last 90 days?",
];
const ERRORS: Record<string, string> = {
  not_configured: "The assistant isn't set up yet: add ANTHROPIC_API_KEY in Vercel and redeploy.",
  bad_key: "The Anthropic API key was rejected. Check ANTHROPIC_API_KEY.",
  rate_limited: "Too many questions at once. Try again in a minute.",
};

export function AskChat() {
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [q, setQ] = useState("");
  const [busy, setBusy] = useState(false);
  const end = useRef<HTMLDivElement>(null);

  async function ask(question: string) {
    if (!question.trim() || busy) return;
    const history = msgs;
    setMsgs([...history, { role: "user", content: question }]);
    setQ("");
    setBusy(true);
    try {
      const res = await fetch("/api/portal/ask", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ question, history }) });
      const data = (await res.json()) as { answer?: string; error?: string };
      setMsgs((m) => [...m, { role: "assistant", content: data.answer ?? ERRORS[data.error ?? ""] ?? "Something went wrong. Try again." }]);
    } catch {
      setMsgs((m) => [...m, { role: "assistant", content: "Network error. Try again." }]);
    } finally {
      setBusy(false);
      setTimeout(() => end.current?.scrollIntoView({ behavior: "smooth" }), 50);
    }
  }

  return (
    <div className="card flex min-h-[60vh] flex-col p-5">
      <div className="flex-1 space-y-4">
        {msgs.length === 0 && (
          <div className="grid gap-2 sm:grid-cols-2">
            {SUGGESTIONS.map((s) => (
              <button key={s} onClick={() => ask(s)} className="rounded-xl border border-line p-3 text-left text-sm text-ink-soft transition hover:border-teal/40 hover:bg-teal-wash">{s}</button>
            ))}
          </div>
        )}
        {msgs.map((m, i) => (
          <div key={i} className={m.role === "user" ? "flex justify-end" : ""}>
            <div className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-3 text-sm leading-relaxed ${m.role === "user" ? "bg-teal-deep text-white" : "bg-cream text-ink"}`}>{m.content}</div>
          </div>
        ))}
        {busy && <div className="w-fit rounded-2xl bg-cream px-4 py-3 text-sm text-muted">Reading the portal…</div>}
        <div ref={end} />
      </div>
      <form onSubmit={(e) => { e.preventDefault(); ask(q); }} className="mt-5 flex gap-2">
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Ask about leads, calendar, refills, traffic…" className="field" />
        <button disabled={busy} className="btn-teal shrink-0 !py-2 disabled:opacity-50">Ask</button>
      </form>
    </div>
  );
}
