import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import Work from "@/app/work/page";
import { Cover } from "@/components/critters/Cover";
import { CREATURES } from "@/components/critters/creatures";
import { storyCards } from "@/lib/cards";
import { getProjects } from "@/lib/projects";

const SLUGS = [
  "age-gender-detection", "alteration-zone-mapping", "audio-quality-assessment", "bagwati-travel-planner", "buildingbobs",
  "claude-style-agent", "fincomplaint-ai", "flipkart-fashion-assistant", "llm-fingerprinting", "medbill-advocate",
  "mock-interview-agent", "progresspulse", "rl-tutorials", "security-agents-benchmark", "stockrisk-graphrag", "underwater-3d-reconstruction", "underwater-image-enhancement",
  "voice-real-estate-search", "zero-bluff-rag",
];

test("every project has a case study", () => {
  expect(getProjects().map((p) => p.slug).sort()).toEqual(SLUGS);
});

test("every project has its own creature and a labelled cover", () => {
  for (const p of getProjects()) {
    expect(CREATURES[p.slug], p.slug).toBeDefined();
    const svg = renderToStaticMarkup(<Cover slug={p.slug} chapter={p.chapter} />);
    expect(svg).toContain("<svg");
    expect(svg).toContain(`aria-label="${CREATURES[p.slug].alt}"`);
  }
});

test("the Work page links to every case study", () => {
  const out = renderToStaticMarkup(<Work />);
  for (const slug of SLUGS) expect(out).toContain(`href="/work/${slug}"`);
});

test("home shows featured projects in every chapter, with the chapter totals", () => {
  const projects = getProjects();
  const shelves = storyCards(projects);
  expect(Object.keys(shelves)).toEqual(["see", "know", "act", "check", "rules"]);
  for (const s of Object.values(shelves)) expect(s.cards.length).toBeGreaterThan(0);
  expect(Object.values(shelves).flatMap((s) => s.cards.map((c) => c.slug)).sort()).toEqual(projects.filter((p) => p.featured).map((p) => p.slug).sort());
  expect(Object.values(shelves).reduce((n, s) => n + s.total, 0)).toBe(projects.length);
});

test("every project says who did the work, or that it is still to be confirmed", () => {
  for (const p of getProjects()) expect(Boolean(p.role) || p.rolePending, p.slug).toBe(true);
});
