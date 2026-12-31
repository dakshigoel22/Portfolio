import { CHAPTERS, type ChapterId } from "./chapters";
import type { Project } from "./projects";

export type Card = { title: string; hook: string; result: string; slug?: string };

// Work that is on the site but has no case study.
const UNLINKED: { chapter: ChapterId; card: Card }[] = [
  {
    chapter: "check",
    card: { title: "Security agents benchmark", hook: "Which AI security tool actually finds the bug?", result: "Semgrep, Snyk Code and CodeQL compared" },
  },
];

export function storyCards(projects: Project[]): Record<ChapterId, Card[]> {
  return Object.fromEntries(
    CHAPTERS.map(({ id }) => [
      id,
      [
        ...projects.filter((p) => p.chapter === id).map((p) => ({ title: p.title, hook: p.hook, result: p.highlight, slug: p.slug })),
        ...UNLINKED.filter((u) => u.chapter === id).map((u) => u.card),
      ],
    ]),
  ) as Record<ChapterId, Card[]>;
}
