import type { Metadata } from "next";
import Link from "next/link";
import { Cover } from "@/components/critters/Cover";
import { Habitat } from "@/components/critters/Habitat";
import { CHAPTERS } from "@/lib/chapters";
import { getProjects } from "@/lib/projects";

export const metadata: Metadata = { title: "Work" };

export default function Work() {
  const projects = getProjects();
  return (
    <main className="page">
      <h1>Work</h1>
      <p>{projects.length} projects, grouped by the question each one answers. Every project has its own creature.</p>
      <p className="chips">
        {CHAPTERS.map((c) => (
          <a key={c.id} className="chip" href={`#${c.id}`} style={{ "--c": `var(--${c.id})` } as React.CSSProperties}>{c.name}</a>
        ))}
      </p>
      {CHAPTERS.map((c) => {
        const list = projects.filter((p) => p.chapter === c.id);
        if (!list.length) return null;
        return (
          <section key={c.id} id={c.id} style={{ "--c": `var(--${c.id})` } as React.CSSProperties}>
            <h2>{c.name}</h2>
            <p className="mute">{c.question}</p>
            <Habitat slugs={list.map((p) => p.slug)} />
            <div className="grid cards">
              {list.map((p) => (
                <Link key={p.slug} href={`/work/${p.slug}`} className="card reveal">
                  <Cover slug={p.slug} chapter={p.chapter} />
                  <h3>{p.title}</h3>
                  <p>{p.hook}</p>
                  <strong>{p.highlight}</strong>
                </Link>
              ))}
            </div>
          </section>
        );
      })}
    </main>
  );
}
