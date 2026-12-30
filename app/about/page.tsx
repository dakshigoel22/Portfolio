/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import { FiCompass, FiHeart, FiStar, FiUsers } from "react-icons/fi";
import { FaMedal, FaTrophy } from "react-icons/fa";
import { Portrait } from "@/components/Portrait";
import { Path } from "@/components/Path";

export const metadata: Metadata = { title: "About" };

const c = (name: string) => ({ "--c": `var(--${name})` }) as React.CSSProperties;

export default function About() {
  return (
    <main className="page">
      <div className="hero">
        <div>
          <h1>I care whether a model knows its limits.</h1>
          <p className="big">I’ve worked on AI at every stage of the pipeline: models that restore murky underwater images, retrieval that keeps answers grounded, agents that call tools and book tables, benchmarks that test security tools, and a complaint system built around financial regulators’ rules.</p>
          <p className="big">The common thread is reliability. I care less about what a model can do on a good day than about whether it knows its limits on a bad one.</p>
          <div className="todo" style={c("rules")}><FiHeart aria-hidden />Why this matters to me: coming soon.</div>
        </div>
        <div>
          <Portrait />
          <p style={{ textAlign: "center" }}><span className="say">Hi, I’m Dakshi. Move your cursor.</span></p>
        </div>
      </div>

      <div className="stats reveal">
        <div className="card" style={c("see")}><b><span data-n="31.83">31.83</span> dB</b><span>PSNR, underwater enhancement</span></div>
        <div className="card" style={c("know")}><b><span data-n="97.3">97.3</span>%</b><span>abstention, Zero-Bluff RAG</span></div>
        <div className="card" style={c("act")}><b>2nd</b><span>of 9,000+ teams, Flipkart Grid</span></div>
        <div className="card" style={c("rules")}><b><span data-n="4.0">4.0</span></b><span>GPA at University of Maryland</span></div>
      </div>

      <h2 style={c("know")}><span className="ic" aria-hidden><FiCompass /></span>How I got here</h2>
      <Path />

      <h2 style={c("act")}><span className="ic" aria-hidden><FaTrophy /></span>Recognition and leading</h2>
      <div className="grid">
        <div className="card reveal" style={c("act")}><h3><FaMedal aria-hidden />Gold medal</h3><p>Smt. Godavari Devi Award, highest CGPA in Electrical Engineering</p></div>
        <div className="card reveal" style={c("check")}><h3><FaTrophy aria-hidden />Competitions</h3><p>1st at Inter-IIT Tech Meet, 2nd at Flipkart Grid, winner of the Real Brokerage AI hackathon</p></div>
        <div className="card reveal" style={c("rules")}><h3><FiUsers aria-hidden />Leading</h3><p>Dance Club Coordinator and Student Head Representative for Career Development Services</p></div>
      </div>

      <h2 style={c("check")}><span className="ic" aria-hidden><FiHeart /></span>Beyond the work</h2>
      <div className="grid">
        <div className="todo reveal" style={c("check")}><FiStar aria-hidden />Coming soon</div>
        <div className="todo reveal" style={c("rules")}><FiHeart aria-hidden />Coming soon</div>
        <div className="todo reveal" style={c("see")}><FiCompass aria-hidden />Coming soon</div>
      </div>
    </main>
  );
}
