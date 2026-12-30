import { expect, test } from "vitest";
import { EXPERIENCE } from "@/content/experience";

test("newest role first", () => {
  const starts = EXPERIENCE.map((e) => e.start);
  expect(starts).toEqual([...starts].sort().reverse());
  expect(EXPERIENCE[0].role).toBe("Teaching Assistant");
});

test("Real Brokerage figure is retrieval accuracy", () => {
  const points = EXPERIENCE.find((e) => e.company === "The Real Brokerage")!.points.join(" ");
  expect(points).toContain("increasing retrieval accuracy by 11%");
  expect(points).not.toContain("latency");
});
