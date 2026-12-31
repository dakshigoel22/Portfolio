import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { CaseStudy } from "@/components/CaseStudy";
import type { Project } from "@/lib/projects";

const base: Project = {
  slug: "x", title: "X", chapter: "know", hook: "A hook", problem: "A problem", results: [], stack: [],
  links: {}, featured: false, highlight: "h", order: 1, rolePending: false, body: "",
};
const html = (p: Partial<Project>) => renderToStaticMarkup(<CaseStudy project={{ ...base, ...p }} />);

test("shows the chapter question", () => {
  expect(html({})).toContain("Are its answers grounded in real evidence?");
});

test("no role, links or results: no empty headings, and results are said to be missing", () => {
  const out = html({});
  expect(out).not.toContain("My role");
  expect(out).toContain("No measured results");
  expect(out).not.toContain(">Deck<");
  expect(out).not.toContain(">Demo<");
  expect(out).toContain('href="/work/x/slides"');
});

test("a pending role shows a placeholder", () => {
  expect(html({ rolePending: true })).toContain("To be confirmed");
});

test("sections follow the spec order, with the chart inside Results", () => {
  const out = renderToStaticMarkup(
    <CaseStudy project={{ ...base, results: [{ value: "1", label: "l" }], role: "r", stack: ["s"], body: "b" }} chart={<p>CHART</p>}>
      <p>BODY</p>
    </CaseStudy>,
  );
  const at = ["Problem", "What I built", "BODY", "Results", "CHART", "My role", "Stack and links"].map((s) => out.indexOf(s));
  expect(at.every((n, i) => n > -1 && (i === 0 || n > at[i - 1]))).toBe(true);
});

test("unconfirmed team work is not claimed as mine alone", () => {
  expect(html({ rolePending: true, body: "b" })).toContain("What was built");
  expect(html({ role: "r", body: "b" })).toContain("What I built");
});
