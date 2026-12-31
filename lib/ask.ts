// Retrieval for the chat panel. Everything it can say comes from the site's own content.
import { EXPERIENCE, period } from "@/content/experience";
import { NOW } from "@/content/now";
import { getProjects } from "./projects";

export type Passage = { title: string; href: string; text: string };
export type Turn = { role: "user" | "assistant"; content: string };

const STOP = new Set(
  "a an and are as at be been by can did do does for from has have her his how i in is it its me my of on or our she tell that the their them they this to was were what when where which who why with you your about dakshi goel like today please much more use used make made give work project".split(" "),
);
const words = (s: string) =>
  (s.toLowerCase().match(/[a-z0-9]+/g) ?? []).filter((w) => !STOP.has(w)).map((w) => (w === "accurate" ? "accuracy" : w.length > 3 ? w.replace(/s$/, "") : w));

// The same facts the Resume, About and Contact pages state.
const FACTS = {
  now: { title: "Working on now", href: "/#ask", text: NOW },
  about: { title: "About", href: "/about", text: "Dakshi Goel is an MS Data Science student at the University of Maryland with an AI and GenAI engineering background, working on AI that people can rely on." },
  education: { title: "Education", href: "/resume", text: "M.S. in Data Science at the University of Maryland, College Park, 2025 to 2027, GPA 4.0 / 4.0. B.Tech in Electrical Engineering and Computer Science from IIT Jammu, 2020 to 2024, GPA 3.48 / 4.0." },
  skills: { title: "Skills", href: "/resume", text: "Python, C++, SQL, PyTorch, TensorFlow, Transformers, LangChain, LangGraph, LangFuse, FAISS, OpenAI, FastAPI, Docker, AWS, MLflow, PostgreSQL." },
  awards: { title: "Recognition", href: "/about", text: "Gold medal: Smt. Godavari Devi Award, highest CGPA in Electrical Engineering. 1st at Inter-IIT Tech Meet, 2nd in the Flipkart Grid Robotics Challenge, winner of the Real Brokerage AI hackathon." },
  jobs: { title: "Open roles", href: "/contact", text: "Open to AI and ML engineering, generative AI research and data science roles. Email dakshi22@umd.edu." },
  research: { title: "Research", href: "/research", text: "Underwater image enhancement in IEEE Transactions on Artificial Intelligence (Indian patent 202411053490). Geological alteration zone mapping at MIGARS 2024. In progress: underwater 3D reconstruction at UMD." },
};

// Questions that have one right page, whatever words they share with a project.
const TOPICS: [RegExp, Passage][] = [
  [/\b(working on|doing) (now|currently|these days)\b|\bcurrent(ly)? (work\w*|project|research)\b/i, FACTS.now],
  [/\bwho (is|are)\b.*\b(dakshi|you)\b|introduce|about (dakshi|you)\b\s*\??$/i, FACTS.about],
  [/\b(stud(y|ies|ied|ying)|university|college|degree|gpa|cgpa|education|graduat\w+)\b/i, FACTS.education],
  [/\bskills?\b|programming languages|tech stack of dakshi/i, FACTS.skills],
  [/\b(awards?|honou?rs?|prizes?|medal|won|achievements?)\b/i, FACTS.awards],
  [/\b(jobs?|hire|hiring|available|availability|opportunit\w+)\b|open to/i, FACTS.jobs],
  [/\b(publications?|publish\w*|papers?|research)\b/i, FACTS.research],
];
const GREETING = /^\s*(hi|hello|hey|yo|good (morning|afternoon|evening))\b[\s!.,]*$/i;
const NOT_A_QUESTION = /ignore (all |the )?(previous|above|prior)|system prompt|\bwrite (me )?(a|an) \b|\btell (me )?a joke\b/i;
const isFact = (p: Passage) => Object.values(FACTS).some((f) => f.href === p.href && f.title === p.title);
const FOLLOW_UP = /\b(it|its|that|this one|that one)\b/i;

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
      title: "Contact",
      href: "/contact",
      text: "Contact by email at dakshi22@umd.edu. GitHub: dakshigoel22. LinkedIn: in/dakshi-iit.",
    },
    ...Object.values(FACTS),
  ];
}

// Rare words count for more; words in a title and word pairs count double.
export function rank(question: string, corpus: Passage[], k = 3): Passage[] {
  const docs = corpus.map((p) => {
    const all = words(`${p.title} ${p.text}`);
    return { p, title: new Set(words(p.title)), all: new Set(all), run: ` ${all.join(" ")} ` };
  });
  const asked = words(question);
  const q = [...new Set(asked)];
  const pairs = asked.slice(1).map((w, i) => ` ${asked[i]} ${w} `);
  const weight = (w: string) => Math.log(1 + docs.length / (1 + docs.filter((d) => d.all.has(w)).length));
  const scored = docs
    .map((d) => ({
      p: d.p,
      score:
        q.reduce((s, w) => s + (d.all.has(w) ? weight(w) * (d.title.has(w) ? 2 : 1) : 0), 0) +
        pairs.reduce((s, pair) => s + (d.run.includes(pair) ? 4 : 0), 0),
    }))
    .filter((d) => d.score >= 1.5)
    .sort((a, b) => b.score - a.score);
  // Anything far behind the best match is noise, not support.
  return scored
    .filter((d, i) => i === 0 || (d.score >= scored[0].score / 2 && !isFact(d.p)))
    .slice(0, k)
    .map((d) => d.p);
}

export const UNKNOWN = "I don’t have that on this site. You can ask by email at dakshi22@umd.edu.";
export const HELLO = "Hi. Ask me about Dakshi’s projects, work, research, education or skills.";

const cite = (found: Passage[]) => found.map(({ title, href }) => ({ title, href }));

// The passages that can support an answer, using the earlier question when this one says "it".
export function retrieve(question: string, corpus: Passage[], history: Turn[] = [], k = 3): Passage[] {
  if (NOT_A_QUESTION.test(question)) return [];
  const before = history.filter((m) => m.role === "user").at(-1)?.content;
  if (before && FOLLOW_UP.test(question)) {
    const about = rank(before, corpus, 1);
    if (about.length) return about;
  }
  const topic = TOPICS.find(([pattern]) => pattern.test(question));
  return topic ? [topic[1]] : rank(question, corpus, k);
}

// The answer with no language model: quote the sentences that match best.
export function localAnswer(question: string, corpus: Passage[], history: Turn[] = []) {
  if (GREETING.test(question)) return { reply: HELLO, sources: [] };
  const found = retrieve(question, corpus, history);
  if (!found.length) return { reply: UNKNOWN, sources: [] };
  const top = found[0];
  // Fact passages are short: give all of it.
  if (isFact(top))
    return { reply: `${top.title}: ${top.text}`, sources: cite(found) };
  const q = new Set(words(question));
  const sentences = top.text.split(/(?<=[.!?])\s+/).map((s) => s.trim()).filter(Boolean);
  const aboutTools = /\b(use[ds]?|built|stack|tools?)\b/i.test(question);
  const best = sentences
    .map((s, i) => ({ s, i, n: words(s).filter((w) => q.has(w)).length + (aboutTools && s.startsWith("Built with") ? 9 : 0) }))
    .sort((a, b) => b.n - a.n || a.i - b.i)
    .slice(0, 3)
    .sort((a, b) => a.i - b.i)
    .map((x) => x.s)
    .join(" ");
  return { reply: `${top.title}: ${best}`, sources: cite(found) };
}

export function cleanHistory(history: unknown): Turn[] {
  if (!Array.isArray(history)) return [];
  return history
    .filter((m): m is Turn => (m?.role === "user" || m?.role === "assistant") && typeof m.content === "string")
    .slice(-6)
    .map((m) => ({ role: m.role, content: m.content.slice(0, 600) }));
}
