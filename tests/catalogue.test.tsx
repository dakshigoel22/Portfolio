import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import Work from "@/app/work/page";
import { Cover } from "@/components/critters/Cover";
import { CREATURES } from "@/components/critters/creatures";
import { storyCards } from "@/lib/cards";
import { getProjects } from "@/lib/projects";

const SLUGS = [
  "age-gender-detection", "alteration-zone-mapping", "audio-quality-assessment", "bagwati-travel-planner",
  "claude-style-agent", "fincomplaint-ai", "flipkart-fashion-assistant", "llm-fingerprinting", "medbill-advocate",
  "mock-interview-agent", "stockrisk-graphrag", "underwater-3d-reconstruction", "underwater-image-enhancement",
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

test("home cards cover every chapter and link every case study", () => {
  const cards = storyCards(getProjects());
  expect(Object.keys(cards)).toEqual(["see", "know", "act", "check", "rules"]);
  const linked = Object.values(cards).flat().flatMap((c) => (c.slug ? [c.slug] : []));
  expect(linked.sort()).toEqual(SLUGS);
});
