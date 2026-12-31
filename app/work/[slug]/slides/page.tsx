import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Cover } from "@/components/critters/Cover";
import { Deck } from "@/components/Deck";
import { getProject, getProjects } from "@/lib/projects";
import { buildSlides } from "@/lib/slides";

export const dynamicParams = false;

export function generateStaticParams() {
  return getProjects().filter((p) => !p.links.deck && !p.links.demo).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getProject((await params).slug);
  return p ? { title: `${p.title}: slides` } : {};
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  return (
    <main className="page" style={{ "--c": `var(--${project.chapter})` } as React.CSSProperties}>
      <Deck slides={buildSlides(project)} back={`/work/${slug}`} cover={<Cover slug={slug} chapter={project.chapter} />} />
    </main>
  );
}
