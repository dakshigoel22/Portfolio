"use client";
/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef } from "react";

const STOPS = [
  ["iit.png", "IIT Jammu", "see", "IIT Jammu, 2020 to 2024", "B.Tech in Electrical Engineering and Computer Science"],
  ["lti.png", "LTIMindtree", "know", "LTIMindtree, 2023", "Machine learning intern: a code generation model and its chat interface"],
  ["infineon.svg", "Infineon", "know", "Infineon, 2023", "AI innovation intern: question answering over semiconductor datasheets"],
  ["mozrest.png", "Mozrest", "act", "Mozrest, 2023 to 2024", "AI developer: an agentic booking chatbot and sales forecasting"],
  ["real.png", "The Real Brokerage", "act", "The Real Brokerage, 2024 to 2025", "AI product associate: increased retrieval accuracy by 11%"],
  ["umd.png", "University of Maryland", "rules", "University of Maryland, 2025 to 2027", "M.S. in Data Science, underwater 3D research, teaching assistant"],
];

// The timeline line fills as the page scrolls past it.
export function Path() {
  const ref = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const el = ref.current!;
    const fill = () => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--p", String(Math.max(0, Math.min(1, (innerHeight * 0.75 - r.top) / r.height))));
    };
    addEventListener("scroll", fill, { passive: true });
    fill();
    return () => removeEventListener("scroll", fill);
  }, []);
  return (
    <ol className="path" ref={ref}>
      {STOPS.map(([logo, alt, color, title, text]) => (
        <li className="reveal" key={title}>
          <img className="logo" src={`/images/logos/${logo}`} alt={alt} />
          <div className="card" style={{ "--c": `var(--${color})` } as React.CSSProperties}><h3>{title}</h3><p>{text}</p></div>
        </li>
      ))}
    </ol>
  );
}
