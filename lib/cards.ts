import { CHAPTERS, type ChapterId } from "./chapters";
import type { Project } from "./projects";

export type Card = { title: string; hook: string; result: string; slug: string };
export type Shelf = { cards: Card[]; total: number };

// The home page shows the featured projects of each chapter and says how many there are in all.
export function storyCards(projects: Project[]): Record<ChapterId, Shelf> {
  return Object.fromEntries(
    CHAPTERS.map(({ id }) => {
      const all = projects.filter((p) => p.chapter === id);
      const cards = all.filter((p) => p.featured).map((p) => ({ title: p.title, hook: p.hook, result: p.highlight, slug: p.slug }));
      return [id, { cards, total: all.length }];
    }),
  ) as Record<ChapterId, Shelf>;
}
