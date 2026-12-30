import { expect, test } from "vitest";
import { CHAPTERS } from "@/lib/chapters";

test("five chapters in story order", () => {
  expect(CHAPTERS.map((c) => c.id)).toEqual(["see", "know", "act", "check", "rules"]);
  expect(CHAPTERS[4].name).toBe("Answer to rules");
});
