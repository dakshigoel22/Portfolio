/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import { FiBookOpen, FiBriefcase, FiCpu, FiDatabase, FiDownload, FiEye, FiFileText } from "react-icons/fi";
import { FaGraduationCap } from "react-icons/fa";
import { EXPERIENCE, period } from "@/content/experience";

export const metadata: Metadata = { title: "Resume" };

// Set to the file's path under public/ once the updated PDF arrives, e.g. "/Resume_DakshiGoel.pdf".
const RESUME_PDF: string | null = null;

const SKILLS = ["Python", "C++", "SQL", "PyTorch", "TensorFlow", "Transformers", "LangChain", "LangGraph", "LangFuse", "FAISS", "OpenAI", "FastAPI", "Docker", "AWS", "MLflow", "PostgreSQL"];
const c = (name: string) => ({ "--c": `var(--${name})` }) as React.CSSProperties;

export default function Resume() {
  return (
    <main className="page">
      <h1>Resume</h1>
      <p>The short version is on this page. Open a role to read it.</p>

      <h2 style={c("act")}><span className="ic" aria-hidden><FiBriefcase /></span>Experience</h2>
      {EXPERIENCE.map((r, i) => (
        <div className="job reveal" key={r.company} style={c("act")}>
          <img className="logo" src={r.logo} alt="" />
          <details className="card" open={i < 2}>
            <summary><div><h3>{r.role}</h3><span>{r.company}. {period(r)}</span></div></summary>
            <ul>{r.points.map((p) => <li key={p}>{p}</li>)}</ul>
          </details>
        </div>
      ))}
      <p><Link href="/experience">Full experience with tools</Link></p>

      <h2 style={c("see")}><span className="ic" aria-hidden><FaGraduationCap /></span>Education</h2>
      <div className="grid">
        <div className="card reveal" style={c("see")}><h3><FaGraduationCap aria-hidden />University of Maryland</h3><p>M.S. in Data Science, 2025 to 2027. GPA 4.0 / 4.0</p></div>
        <div className="card reveal" style={c("know")}><h3><FaGraduationCap aria-hidden />IIT Jammu</h3><p>B.Tech in Electrical Engineering and Computer Science, 2020 to 2024. GPA 3.48 / 4.0</p></div>
      </div>

      <h2 style={c("know")}><span className="ic" aria-hidden><FiBookOpen /></span>Publications</h2>
      <div className="grid">
        <div className="card reveal" style={c("see")}><h3><FiEye aria-hidden />Underwater image enhancement</h3><p>IEEE Transactions on Artificial Intelligence. Indian patent 202411053490.</p></div>
        <div className="card reveal" style={c("know")}><h3><FiDatabase aria-hidden />Alteration zone mapping</h3><p>MIGARS conference: CNNs on remote sensing data.</p></div>
      </div>

      <h2 style={c("rules")}><span className="ic" aria-hidden><FiCpu /></span>Skills</h2>
      <div className="chips reveal">{SKILLS.map((s) => <span className="chip" key={s}>{s}</span>)}</div>

      <h2 style={c("check")}><span className="ic" aria-hidden><FiFileText /></span>The one-page PDF</h2>
      {RESUME_PDF ? (
        <p><a className="btn" href={RESUME_PDF} download><FiDownload aria-hidden />Download PDF</a></p>
      ) : (
        <div className="todo"><FiDownload aria-hidden />An updated PDF is coming soon.</div>
      )}
    </main>
  );
}
