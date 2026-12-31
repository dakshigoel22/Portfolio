"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { FiArrowUpRight, FiBookOpen, FiEye, FiSearch, FiTool } from "react-icons/fi";
import { FaBalanceScale } from "react-icons/fa";
import { STORY } from "@/content/story";
import type { Shelf } from "@/lib/cards";
import { CHAPTERS, type ChapterId } from "@/lib/chapters";
import { Habitat } from "./critters/Habitat";
import { startStory } from "./story-engine";

const ICONS = { see: FiEye, know: FiBookOpen, act: FiTool, check: FiSearch, rules: FaBalanceScale };
const COLORS = { see: "#5fd4e8", know: "#8be39b", act: "#ffc857", check: "#ff9a7e", rules: "#cbaaff" };

type Props = { hero: React.ReactNode; ask: React.ReactNode; cards: Record<ChapterId, Shelf> };

export function Story({ hero, ask, cards }: Props) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const root = useRef<HTMLElement>(null);
  const rail = useRef<HTMLElement>(null);
  useEffect(
    () => startStory(canvas.current!, [...root.current!.querySelectorAll<HTMLElement>("section[data-s]")],
      [...rail.current!.children], COLORS, STORY.map((s) => cards[s.id].cards.length)),
    [cards],
  );
  return (
    <>
      <canvas ref={canvas} className="story-canvas" aria-hidden />
      <nav ref={rail} className="rail" aria-label="Chapters">
        {CHAPTERS.map((c) => (
          <a key={c.id} href={`#${c.id}`} aria-label={c.name} style={{ "--c": COLORS[c.id] } as React.CSSProperties}>
            <span>{c.id === "rules" ? "Rules" : c.name}</span>
          </a>
        ))}
      </nav>
      <main ref={root} className="story">
        <section data-s="0"><div className="col">{hero}</div></section>
        {STORY.map((s, i) => {
          const chapter = CHAPTERS[i], Icon = ICONS[s.id];
          return (
            <section key={s.id} id={s.id} data-s={i + 1} style={{ "--c": COLORS[s.id] } as React.CSSProperties}>
              <div className="col">
                <span className="ic" aria-hidden><Icon /></span>
                <h2>{chapter.name}</h2>
                <p className="ask">{chapter.question}</p>
                <blockquote className="creed">{s.creed[0]}<cite>{s.creed[1]}</cite></blockquote>
                {cards[s.id].cards.map((p) => (
                  <article key={p.title} className="card reveal">
                    <h3>{p.title}</h3>
                    <p>{p.hook}</p>
                    <strong>{p.result}</strong>
                    <Link href={`/work/${p.slug}`} className="open">Case study <FiArrowUpRight aria-hidden /></Link>
                  </article>
                ))}
                {cards[s.id].total > cards[s.id].cards.length && (
                  <p><Link href={`/work#${s.id}`} className="chip">All {cards[s.id].total} in {chapter.name} <FiArrowUpRight aria-hidden /></Link></p>
                )}
                <Habitat slugs={cards[s.id].cards.map((p) => p.slug)} />
              </div>
            </section>
          );
        })}
        <section data-s="0" id="ask"><div className="col">{ask}</div></section>
      </main>
    </>
  );
}
