import { expect, test } from "vitest";
import { getProject, getProjects } from "@/lib/projects";
import { buildSlides } from "@/lib/slides";

test("slides tell the story in order, from the project file", () => {
  const slides = buildSlides(getProject("stockrisk-graphrag")!);
  expect(slides.map((s) => s.kind)).toEqual(["title", "problem", "how", "decisions", "results", "stack"]);
  expect(slides[2].items).toContain("Walk the graph");
  expect(slides[3].items![0]).toMatch(/^Only known names\./);
  expect(slides[3].items!.join()).not.toContain("**");
});

test("a project without figures gets no results slide, and no empty slides", () => {
  for (const p of getProjects()) {
    const slides = buildSlides(p);
    expect(slides.some((s) => s.kind === "results"), p.slug).toBe(p.results.length > 0);
    for (const s of slides) if (s.items) expect(s.items.length, `${p.slug} ${s.kind}`).toBeGreaterThan(0);
  }
});
