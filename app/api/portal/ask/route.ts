import Anthropic from "@anthropic-ai/sdk";
import { NextResponse } from "next/server";
import { requireStaff } from "@/lib/portal";
import { supabaseConfigured } from "@/lib/supabase/env";
import { buildSnapshot } from "@/lib/server/snapshot";

export const maxDuration = 120;

const SYSTEM = `You are the assistant inside the team portal of Premier Medical Supply, a home medical equipment and incontinence supplies company in El Paso, Texas.
You answer questions from the owner and staff about their leads, pipeline, calendar, refills and website analytics, using ONLY the data snapshot provided.
The snapshot is de-identified: customers appear by reference (PMS-1234). Never guess names or personal details.
Be concise and practical: lead with the answer, then a short list of next actions when useful. Use numbers from the data and say when the data is too thin to conclude.
Do not give medical advice. Reply in the language of the question (Spanish or English).`;

export async function POST(req: Request) {
  if (!supabaseConfigured) return NextResponse.json({ error: "not_configured" }, { status: 503 });
  const { supabase, staff } = await requireStaff();
  if (!staff?.active) return NextResponse.json({ error: "forbidden" }, { status: 403 });
  if (!process.env.ANTHROPIC_API_KEY) return NextResponse.json({ error: "not_configured" }, { status: 503 });

  const body = (await req.json().catch(() => ({}))) as { question?: unknown; history?: unknown };
  const question = typeof body.question === "string" ? body.question.trim().slice(0, 2000) : "";
  if (!question) return NextResponse.json({ error: "empty" }, { status: 400 });
  const history = Array.isArray(body.history)
    ? (body.history as { role: string; content: string }[])
        .filter((m) => (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
        .slice(-8)
        .map((m) => ({ role: m.role as "user" | "assistant", content: m.content.slice(0, 6000) }))
    : [];

  const snapshot = await buildSnapshot(supabase);
  const client = new Anthropic();
  try {
    const msg = await client.beta.messages
      .stream({
        model: process.env.ANTHROPIC_MODEL || "claude-opus-5-5",
        max_tokens: 16000,
        betas: ["server-side-fallback-2026-07-01"],
        fallbacks: "default",
        output_config: { effort: "medium" },
        system: [
          { type: "text", text: SYSTEM },
          { type: "text", text: `<snapshot>\n${snapshot}\n</snapshot>`, cache_control: { type: "ephemeral" } },
        ],
        messages: [...history, { role: "user", content: question }],
      })
      .finalMessage();
    if (msg.stop_reason === "refusal") return NextResponse.json({ answer: "I can't help with that one. Try asking about leads, the calendar, refills or traffic." });
    const answer = msg.content.flatMap((b) => (b.type === "text" ? [b.text] : [])).join("\n").trim();
    return NextResponse.json({ answer: answer || "(no answer)" });
  } catch (e) {
    if (e instanceof Anthropic.AuthenticationError) return NextResponse.json({ error: "bad_key" }, { status: 503 });
    if (e instanceof Anthropic.RateLimitError) return NextResponse.json({ error: "rate_limited" }, { status: 429 });
    console.error("[ask]", (e as Error).message);
    return NextResponse.json({ error: "failed" }, { status: 502 });
  }
}
