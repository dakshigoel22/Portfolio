"use client";
import Link from "next/link";
import { useState } from "react";
import { CHAPTERS, type ChapterId } from "@/lib/chapters";
import type { Project } from "@/lib/projects";
import { Cover } from "./critters/Cover";
import { Habitat } from "./critters/Habitat";

export function WorkList({ projects }: { projects: Project[] }) {
  const [only, setOnly] = useState<ChapterId | "all">("all");
  const options = [{ id: "all" as const, name: "All" }, ...CHAPTERS];
  return (
    <>
      <div className="filters" role="group" aria-label="Filter by chapter">
        {options.map((o) => (
          <button type="button" key={o.id} aria-pressed={only === o.id} onClick={() => setOnly(o.id)}
            style={{ "--c": o.id === "all" ? "var(--fg)" : `var(--${o.id})` } as React.CSSProperties}>
            {o.name}
          </button>
        ))}
      </div>
      {CHAPTERS.map((c) => {
        const list = projects.filter((p) => p.chapter === c.id);
        if (!list.length) return null;
        return (
          <section key={c.id} id={c.id} hidden={only !== "all" && only !== c.id} style={{ "--c": `var(--${c.id})` } as React.CSSProperties}>
            <h2>{c.name}</h2>
            <p className="mute">{c.question}</p>
            <Habitat slugs={list.map((p) => p.slug)} />
            <div className="grid cards">
              {list.map((p) => (
                // Not .reveal: a card hidden by a filter would never be seen scrolling in.
                <Link key={p.slug} href={`/work/${p.slug}`} className="card">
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
    </>
  );
}
