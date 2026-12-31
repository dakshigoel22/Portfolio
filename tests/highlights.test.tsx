import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { Highlights } from "@/components/Highlights";

test("home lists the awards and the current work", () => {
  const out = renderToStaticMarkup(<Highlights />);
  for (const fact of ["Gold medal", "Inter-IIT", "Flipkart Grid Robotics Challenge", "Real Brokerage", "What I’m working on now", "VGGT"]) expect(out).toContain(fact);
});
