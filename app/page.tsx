import { Habitat } from "@/components/critters/Habitat";
import { storyCards } from "@/lib/cards";
import { getProjects } from "@/lib/projects";
import Link from "next/link";
import { FiFileText, FiMessageCircle, FiUser, FiLayers } from "react-icons/fi";
import { Story } from "@/components/Story";
import { HEADLINE, SUB } from "@/lib/chapters";

const RESULTS = [
  ["97.3%", "abstention on HotpotQA"],
  ["31.83 dB", "PSNR, underwater enhancement"],
  ["2nd of 9,000+", "teams, Flipkart Grid"],
];
const TOOLS = ["Python", "PyTorch", "FastAPI", "Docker", "AWS", "PostgreSQL", "OpenAI", "MLflow", "LangGraph", "FAISS"];

export default function Home() {
  return (
    <Story
      cards={storyCards(getProjects())}
      hero={
        <>
          <Habitat slugs={["underwater-image-enhancement", "zero-bluff-rag", "bagwati-travel-planner", "llm-fingerprinting", "fincomplaint-ai"]} />
          <p><span className="say">Hi, I’m Dakshi.</span></p>
          <h1>{HEADLINE}</h1>
          <p className="lead">{SUB}</p>
          <p className="chips">
            <Link className="btn" href="/about"><FiUser aria-hidden />About me</Link>
            <Link className="btn" href="/resume"><FiFileText aria-hidden />Resume</Link>
            <Link className="btn" href="/work"><FiLayers aria-hidden />Work</Link>
          </p>
          <p className="chips">{RESULTS.map(([v, l]) => <span className="chip" key={v}><b>{v}</b>{l}</span>)}</p>
          <div className="marquee" aria-label="Tools">
            <div>{[...TOOLS, ...TOOLS].map((t, i) => <span className="chip" key={i} aria-hidden={i >= TOOLS.length}>{t}</span>)}</div>
          </div>
        </>
      }
      ask={
        <>
          <h2>Ask about my work</h2>
          <div className="chat">
            <div className="who"><span className="bot"><FiMessageCircle aria-hidden /></span>Dakshi AI</div>
            <p>A chatbot that answers from my projects and links to them. It is coming soon.</p>
          </div>
        </>
      }
    />
  );
}
