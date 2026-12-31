import { CREATURES } from "./critters/creatures";
import { Habitat } from "./critters/Habitat";
import Link from "next/link";
import { FiGithub, FiLinkedin, FiMail, FiClock } from "react-icons/fi";

export function Footer() {
  return (
    <>
    <Habitat className="parade" slugs={Object.keys(CREATURES)} />
    <footer>
      <a className="chip" target="_blank" rel="noreferrer" href="https://github.com/dakshigoel22"><FiGithub aria-hidden />GitHub</a>
      <a className="chip" target="_blank" rel="noreferrer" href="https://www.linkedin.com/in/dakshi-iit/"><FiLinkedin aria-hidden />LinkedIn</a>
      <a className="chip" href="mailto:dakshi22@umd.edu"><FiMail aria-hidden />dakshi22@umd.edu</a>
      <Link className="chip" href="/before-and-after"><FiClock aria-hidden />Before and after</Link>
    </footer>
    </>
  );
}
