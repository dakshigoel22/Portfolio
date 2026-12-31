import Link from "next/link";
import { FiFileText, FiPlay, FiTarget, FiTool, FiTrendingUp, FiUser, FiGithub, FiBookOpen, FiLayers } from "react-icons/fi";
import { Cover } from "@/components/critters/Cover";
import { CREATURES } from "@/components/critters/creatures";
import { Habitat } from "@/components/critters/Habitat";
import { CHAPTERS } from "@/lib/chapters";
import type { Project } from "@/lib/projects";

function Heading({ color, icon, children }: { color: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <h2 style={{ "--c": `var(--${color})` } as React.CSSProperties}>
      <span className="ic" aria-hidden>{icon}</span>{children}
    </h2>
  );
}

type Props = { project: Project; children?: React.ReactNode; chart?: React.ReactNode; example?: React.ReactNode };

export function CaseStudy({ project: p, children, chart, example }: Props) {
  const chapter = CHAPTERS.find((c) => c.id === p.chapter)!;
  const { repo, paper, demo, deck } = p.links;
  return (
    <main className="page" style={{ "--c": `var(--${p.chapter})` } as React.CSSProperties}>
      <p className="chip">{chapter.name}: {chapter.question}</p>
      <h1>{p.hook}</h1>
      <p className="mute">{p.title}</p>
      {CREATURES[p.slug] && (
        <figure className="art">
          <Cover slug={p.slug} chapter={p.chapter} />
          <figcaption><b>{CREATURES[p.slug].name}.</b> {CREATURES[p.slug].why}</figcaption>
        </figure>
      )}
      <Habitat slugs={[p.slug]} />
      <Heading color="check" icon={<FiTarget />}>Problem</Heading>
      <p>{p.problem}</p>
      {p.body && (<><Heading color="see" icon={<FiLayers />}>{p.rolePending && !p.role ? "What was built" : "What I built"}</Heading>{children}</>)}
      <Heading color="know" icon={<FiTrendingUp />}>Results</Heading>
      {p.results.length > 0 ? (
        <>
          <div className="stats reveal">
            {p.results.map((r) => (
              <div className="card" key={r.label}><b>{r.value}</b><span>{r.label}</span></div>
            ))}
          </div>
          {chart}
        </>
      ) : (
        <p className="mute">No measured results published yet.</p>
      )}
      {example}
      {demo && (<><Heading color="see" icon={<FiPlay />}>Demo</Heading><p><a className="btn" href={demo} target="_blank" rel="noreferrer">Open the demo</a></p></>)}
      {deck && (<><Heading color="rules" icon={<FiFileText />}>Deck</Heading><p><a className="btn" href={deck} target="_blank" rel="noreferrer">Open the presentation</a></p></>)}
      {!deck && !demo && (<><Heading color="rules" icon={<FiFileText />}>Slides</Heading><p><Link className="btn" href={`/work/${p.slug}/slides`}>View the slides</Link></p></>)}
      {(p.role || p.rolePending) && (
        <>
          <Heading color="act" icon={<FiUser />}>My role and team</Heading>
          {p.role ? <p>{p.role}</p> : <div className="todo">To be confirmed.</div>}
        </>
      )}
      {(p.stack.length > 0 || repo || paper) && (
        <>
          <Heading color="know" icon={<FiTool />}>Stack and links</Heading>
          <p className="chips">{p.stack.map((s) => <span className="chip" key={s}>{s}</span>)}</p>
          <p className="chips">
            {repo && <a className="btn" href={repo} target="_blank" rel="noreferrer"><FiGithub aria-hidden />Code on GitHub</a>}
            {paper && <a className="btn" href={paper} target="_blank" rel="noreferrer"><FiBookOpen aria-hidden />Paper</a>}
          </p>
        </>
      )}
    </main>
  );
}
