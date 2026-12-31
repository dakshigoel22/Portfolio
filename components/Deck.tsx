"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { FiArrowLeft, FiArrowRight, FiX } from "react-icons/fi";
import type { Slide } from "@/lib/slides";

export function Deck({ slides, back, cover }: { slides: Slide[]; back: string; cover: React.ReactNode }) {
  const [n, setN] = useState(0);
  const go = (d: number) => setN((i) => Math.min(slides.length - 1, Math.max(0, i + d)));
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    addEventListener("keydown", key);
    return () => removeEventListener("keydown", key);
  });
  const s = slides[n];
  return (
    <div className="deck">
      <section className="slide" aria-live="polite" aria-label={`Slide ${n + 1} of ${slides.length}`}>
        {s.kind === "title" && cover}
        {s.kind === "title" ? <h1>{s.heading}</h1> : <h2>{s.heading}</h2>}
        {s.text && <p>{s.text}</p>}
        {s.items && (s.kind === "how"
          ? <ol>{s.items.map((i) => <li key={i}>{i}</li>)}</ol>
          : <ul>{s.items.map((i) => <li key={i}>{i}</li>)}</ul>)}
      </section>
      <p className="controls">
        <button type="button" className="btn" onClick={() => go(-1)} disabled={n === 0} aria-label="Previous slide"><FiArrowLeft aria-hidden /></button>
        <span>{n + 1} / {slides.length}</span>
        <button type="button" className="btn" onClick={() => go(1)} disabled={n === slides.length - 1} aria-label="Next slide"><FiArrowRight aria-hidden /></button>
        <Link className="chip" href={back}><FiX aria-hidden />Back to the case study</Link>
      </p>
    </div>
  );
}
