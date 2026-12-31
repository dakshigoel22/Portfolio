// A short deck for projects with no slides of their own, built only from the project file.
import type { Project } from "./projects";

export type Slide = { kind: "title" | "problem" | "how" | "decisions" | "results" | "stack"; heading: string; text?: string; items?: string[] };

export function buildSlides(p: Project): Slide[] {
  const steps = p.body.match(/<Flow steps="([^"]+)"/)?.[1].split("|") ?? [];
  const decisions = (p.body.split(/^## Key decisions$/m)[1] ?? "")
    .split("\n")
    .filter((l) => l.startsWith("- "))
    .map((l) => l.slice(2).replace(/\*\*/g, ""));
  const slides: (Slide | false)[] = [
    { kind: "title", heading: p.hook, text: p.title },
    { kind: "problem", heading: "The problem", text: p.problem },
    steps.length > 0 && { kind: "how", heading: "How it works", items: steps },
    decisions.length > 0 && { kind: "decisions", heading: "Key decisions", items: decisions },
    p.results.length > 0 && { kind: "results", heading: "Results", items: p.results.map((r) => `${r.value} ${r.label}`) },
    { kind: "stack", heading: "Built with", items: p.stack },
  ];
  return slides.filter((s): s is Slide => Boolean(s));
}
