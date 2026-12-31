import { buildCorpus, cleanHistory, localAnswer, retrieve, UNKNOWN } from "@/lib/ask";

// A small per-instance cap so one visitor cannot run up the model bill.
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 60_000);
  recent.push(now);
  if (hits.size > 5000) hits.clear();
  hits.set(ip, recent);
  return recent.length > 12;
}

const corpus = buildCorpus();

export async function POST(req: Request) {
  if (limited(req.headers.get("x-forwarded-for")?.split(",")[0] ?? "local"))
    return Response.json({ error: "Too many questions at once. Try again in a minute." }, { status: 429 });

  const data = await req.json().catch(() => null);
  const message = typeof data?.message === "string" ? data.message.trim().slice(0, 300) : "";
  if (!message) return Response.json({ error: "Type a question first." }, { status: 400 });

  const history = cleanHistory(data.history);
  const local = localAnswer(message, corpus, history);
  const key = process.env.GROQ_API_KEY;
  if (!key) return Response.json(local);

  const found = retrieve(message, corpus, history, 4);
  if (!found.length) return Response.json(local);

  try {
    const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      signal: AbortSignal.timeout(15_000),
      body: JSON.stringify({
        model: "llama-3.3-70b-versatile",
        max_tokens: 300,
        temperature: 0.2,
        messages: [
          {
            role: "system",
            content: `You answer questions about Dakshi Goel on a portfolio site. Use only the passages below. Be brief and plain. If they do not answer the question, reply exactly: ${UNKNOWN}\n\n${found.map((p) => `[${p.title}] ${p.text}`).join("\n\n")}`,
          },
          ...history,
          { role: "user", content: message },
        ],
      }),
    });
    const reply = res.ok ? (await res.json()).choices?.[0]?.message?.content : null;
    if (!reply) return Response.json(local);
    return Response.json({ reply, sources: reply.includes(UNKNOWN) ? [] : found.map(({ title, href }) => ({ title, href })) });
  } catch {
    return Response.json(local);
  }
}
