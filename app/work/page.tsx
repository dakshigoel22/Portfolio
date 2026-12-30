import type { Metadata } from "next";
import Link from "next/link";
import { CHAPTERS } from "@/lib/chapters";
import { getProjects } from "@/lib/projects";

export const metadata: Metadata = { title: "Work" };

export default function Work() {
  const projects = getProjects();
  return (
    <main className="page">
      <h1>Work</h1>
      <p>Grouped by the question each project answers. More case studies are on the way.</p>
      {CHAPTERS.map((c) => {
        const list = projects.filter((p) => p.chapter === c.id);
        if (!list.length) return null;
        return (
          <section key={c.id} style={{ "--c": `var(--${c.id})` } as React.CSSProperties}>
            <h2>{c.name}</h2>
            <p className="mute">{c.question}</p>
            <div className="grid">
              {list.map((p) => (
                <Link key={p.slug} href={`/work/${p.slug}`} className="card reveal">
                  <h3>{p.title}</h3>
                  <p>{p.hook}</p>
                </Link>
              ))}
            </div>
          </section>
        );
      })}
    </main>
  );
}
