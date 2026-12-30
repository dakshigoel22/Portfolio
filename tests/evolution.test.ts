import { expect, test } from "vitest";
import { CHANGES } from "@/content/evolution";

test("compares the five aspects", () => {
  expect(CHANGES.map((c) => c.aspect)).toEqual(["Headline", "Home page", "Organisation", "Projects", "Technology"]);
});
