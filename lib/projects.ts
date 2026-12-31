import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { z } from "zod";
import { CHAPTERS, type ChapterId } from "./chapters";

const schema = z.strictObject({
  title: z.string().min(1),
  chapter: z.enum(CHAPTERS.map((c) => c.id) as [ChapterId, ...ChapterId[]]),
  hook: z.string().min(1),
  highlight: z.string().min(1),
  order: z.number().default(99),
  problem: z.string().min(1),
  results: z.array(z.strictObject({ value: z.string(), label: z.string() })),
  stack: z.array(z.string()),
  links: z.strictObject({ repo: z.url().optional(), paper: z.url().optional(), demo: z.url().optional(), deck: z.url().optional() }),
  role: z.string().optional(),
  rolePending: z.boolean().default(false),
  featured: z.boolean(),
});

export type Project = z.infer<typeof schema> & { slug: string; body: string };

const DIR = "content/projects";

export function getProjects(dir: string = DIR): Project[] {
  const order = CHAPTERS.map((c) => c.id);
  return readdirSync(path.resolve(/* turbopackIgnore: true */ dir))
    .filter((f) => f.endsWith(".mdx"))
    .map((file) => {
      const { data, content } = matter(readFileSync(path.resolve(/* turbopackIgnore: true */ dir, file), "utf8"));
      const parsed = schema.safeParse(data);
      if (!parsed.success) throw new Error(`${file}: ${z.prettifyError(parsed.error)}`);
      return { ...parsed.data, slug: file.slice(0, -4), body: content.trim() };
    })
    .sort((a, b) => order.indexOf(a.chapter) - order.indexOf(b.chapter) || a.order - b.order || a.title.localeCompare(b.title));
}

export function getProject(slug: string, dir: string = DIR): Project | undefined {
  return getProjects(dir).find((p) => p.slug === slug);
}
