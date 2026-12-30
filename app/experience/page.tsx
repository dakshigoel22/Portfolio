/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import { EXPERIENCE, period } from "@/content/experience";

export const metadata: Metadata = { title: "Experience" };

export default function Experience() {
  return (
    <main className="page">
      <h1>Experience</h1>
      {EXPERIENCE.map((r, i) => (
        <div className="job reveal" key={r.company} style={{ "--c": `var(--${["act", "act", "know", "see", "rules"][i % 5]})` } as React.CSSProperties}>
          <img className="logo" src={r.logo} alt="" />
          <details className="card" open={i < 2}>
            <summary>
              <div><h3>{r.role}</h3><span>{r.company}, {r.location}. {period(r)}</span></div>
            </summary>
            <ul>{r.points.map((p) => <li key={p}>{p}</li>)}</ul>
            <p className="chips">{r.stack.map((s) => <span className="chip" key={s}>{s}</span>)}</p>
          </details>
        </div>
      ))}
    </main>
  );
}
