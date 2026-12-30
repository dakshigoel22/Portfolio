import type { Metadata } from "next";
import Link from "next/link";
import { FiFileText, FiGithub, FiLinkedin, FiMail } from "react-icons/fi";

export const metadata: Metadata = { title: "Contact" };

export default function Contact() {
  return (
    <main className="page">
      <h1>Contact</h1>
      <p>I’m open to AI and ML engineering, generative AI research and data science roles.</p>
      <div className="grid">
        <a className="card" href="mailto:dakshi22@umd.edu"><h3><FiMail aria-hidden />Email</h3><p>dakshi22@umd.edu</p></a>
        <a className="card" href="https://github.com/dakshigoel22" target="_blank" rel="noreferrer"><h3><FiGithub aria-hidden />GitHub</h3><p>dakshigoel22</p></a>
        <a className="card" href="https://www.linkedin.com/in/dakshi-iit/" target="_blank" rel="noreferrer"><h3><FiLinkedin aria-hidden />LinkedIn</h3><p>in/dakshi-iit</p></a>
        <Link className="card" href="/resume"><h3><FiFileText aria-hidden />Resume</h3><p>Read it on this site</p></Link>
      </div>
    </main>
  );
}
