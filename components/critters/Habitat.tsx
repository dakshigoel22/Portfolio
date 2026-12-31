// A strip where creatures wander from side to side. Decorative: the same projects are linked in the cards.
import Link from "next/link";
import { CREATURES } from "./creatures";

export function Habitat({ slugs, className = "" }: { slugs: string[]; className?: string }) {
  return (
    <div className={`habitat ${className}`} aria-hidden>
      {slugs.filter((s) => CREATURES[s]).map((slug, i) => {
        const c = CREATURES[slug];
        const style = {
          "--c": `var(--${c.chapter})`, "--t": `${26 + ((i * 7) % 19)}s`, "--d": `${-((i * 11.3) % 37)}s`,
          "--rest": `${((i + 0.5) / slugs.length) * 100}%`,
        } as React.CSSProperties;
        const art = <svg className="critter" viewBox="0 0 64 48"><g className="bob">{c.art}</g></svg>;
        return (
          <span key={slug} className={i % 2 ? "walker back" : "walker"} style={style}>
            {slug === "security-agents" ? art : <Link href={`/work/${slug}`} tabIndex={-1} title={c.name}>{art}</Link>}
          </span>
        );
      })}
    </div>
  );
}
