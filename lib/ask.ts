// Retrieval for the chat panel. Everything it can say comes from the site's own content.
import { EXPERIENCE, period } from "@/content/experience";
import { getProjects } from "./projects";

export type Passage = { title: string; href: string; text: string };
export type Turn = { role: "user" | "assistant"; content: string };

const STOP = new Set(
  "a an and are as at be been by can did do does for from has have her his how i in is it its me my of on or our she tell that the their them they this to was were what when where which who why with you your about dakshi goel".split(" "),
);
const words = (s: string) =>
  (s.toLowerCase().match(/[a-z0-9]+/g) ?? []).filter((w) => !STOP.has(w)).map((w) => (w.length > 3 ? w.replace(/s$/, "") : w));

export function buildCorpus(): Passage[] {
  return [
    ...getProjects().map((p) => ({
      title: p.title,
      href: `/work/${p.slug}`,
      text: [
        `${p.hook}. ${p.problem}`,
        p.results.map((r) => `${r.value} ${r.label}.`).join(" "),
        p.role ?? "",
        `Built with ${p.stack.join(", ")}.`,
        p.body.replace(/<[^>]*>|\*\*|^#+ /gm, " "),
      ].join(" "),
    })),
    ...EXPERIENCE.map((r) => ({
      title: `${r.role}, ${r.company}`,
      href: "/experience",
      text: `${r.role} at ${r.company}, ${period(r)}, ${r.location}. ${r.points.join(" ")} Tools: ${r.stack.join(", ")}.`,
    })),
    {
      title: "Education and contact",
      href: "/about",
      text: "Education: MS in Data Science at the University of Maryland, College Park, and B.Tech in Electrical Engineering and Computer Science from IIT Jammu. Contact by email at dakshi22@umd.edu. GitHub: dakshigoel22.",
    },
  ];
}

// Rare words count for more; words in a title count double.
export function rank(question: string, corpus: Passage[], k = 3): Passage[] {
  const docs = corpus.map((p) => ({ p, title: new Set(words(p.title)), all: new Set(words(`${p.title} ${p.text}`)) }));
  const q = [...new Set(words(question))];
  const weight = (w: string) => Math.log(1 + docs.length / (1 + docs.filter((d) => d.all.has(w)).length));
  const scored = docs
    .map((d) => ({ p: d.p, score: q.reduce((s, w) => s + (d.all.has(w) ? weight(w) * (d.title.has(w) ? 2 : 1) : 0), 0) }))
    .filter((d) => d.score >= 1.5)
    .sort((a, b) => b.score - a.score);
  // Anything far behind the best match is noise, not support.
  return scored
    .filter((d) => d.score >= scored[0].score / 2)
    .slice(0, k)
    .map((d) => d.p);
}

export const UNKNOWN = "I don’t have that on this site. You can ask by email at dakshi22@umd.edu.";

// The answer with no language model: quote the sentences that match best.
export function localAnswer(question: string, corpus: Passage[]) {
  const found = rank(question, corpus);
  if (!found.length) return { reply: UNKNOWN, sources: [] };
  const q = new Set(words(question));
  const sentences = found[0].text.split(/(?<=[.!?])\s+/).map((s) => s.trim()).filter(Boolean);
  const best = sentences
    .map((s, i) => ({ s, i, n: words(s).filter((w) => q.has(w)).length }))
    .sort((a, b) => b.n - a.n || a.i - b.i)
    .slice(0, 3)
    .sort((a, b) => a.i - b.i)
    .map((x) => x.s)
    .join(" ");
  return { reply: `${found[0].title}: ${best}`, sources: found.map(({ title, href }) => ({ title, href })) };
}

export function cleanHistory(history: unknown): Turn[] {
  if (!Array.isArray(history)) return [];
  return history
    .filter((m): m is Turn => (m?.role === "user" || m?.role === "assistant") && typeof m.content === "string")
    .slice(-6)
    .map((m) => ({ role: m.role, content: m.content.slice(0, 600) }));
}
