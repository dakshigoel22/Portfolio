import { getProjects } from "@/lib/projects";

export const CHANGES: { aspect: string; before: string; after: string }[] = [
  { aspect: "Headline", before: "AI Engineer / ML Researcher", after: "I teach AI when to act, and when not to." },
  { aspect: "Home page", before: "A split hero with a photo", after: "A particle story in five chapters, one question each" },
  { aspect: "Organisation", before: "Research and recent works", after: "Five chapters: See, Know, Act, Check, Answer to rules" },
  { aspect: "Projects", before: "A grid of 10 cards", after: `${getProjects().length} case studies, each with cover art and its own creature` },
  { aspect: "Technology", before: "Create React App", after: "Next.js" },
];
