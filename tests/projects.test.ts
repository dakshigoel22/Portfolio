import { expect, test } from "vitest";
import { getProject, getProjects } from "@/lib/projects";

test("reads the sample case study", () => {
  expect(getProject("zero-bluff-rag")?.chapter).toBe("know");
});

test("unknown slug is undefined", () => {
  expect(getProject("nope")).toBeUndefined();
});

test("bad frontmatter fails and names the file", () => {
  expect(() => getProjects("tests/fixtures/bad")).toThrow(/broken\.mdx/);
});
