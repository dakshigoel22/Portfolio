import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { CaseStudy } from "@/components/CaseStudy";
import { Flow } from "@/components/mdx/Flow";
import { Decide, Pipeline, RewardGates, RunChart } from "@/components/mdx/ZeroBluff";
import { getProject, getProjects } from "@/lib/projects";

export const dynamicParams = false;

// Interactive pieces that belong to one project only.
const EXTRAS: Record<string, { chart?: React.ReactNode; example?: React.ReactNode }> = {
  "zero-bluff-rag": { chart: <RunChart />, example: <Decide /> },
};

export function generateStaticParams() {
  return getProjects().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getProject((await params).slug);
  return p ? { title: p.title, description: p.hook } : {};
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  return (
    <CaseStudy project={project} {...EXTRAS[slug]}>
      <MDXRemote source={project.body} components={{ Flow, Pipeline, RewardGates }} />
    </CaseStudy>
  );
}
