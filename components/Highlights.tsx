import { FaMedal, FaTrophy } from "react-icons/fa";
import { FiTool } from "react-icons/fi";

const AWARDS = [
  "Gold medal, highest CGPA in Electrical Engineering",
  "1st at Inter-IIT Tech Meet",
  "2nd at Flipkart Grid",
  "Winner, Real Brokerage AI hackathon",
];
const c = (name: string) => ({ "--c": `var(--${name})` }) as React.CSSProperties;

export function Highlights() {
  return (
    <div className="highlights">
      <div className="card" style={c("act")}>
        <h3><FiTool aria-hidden />What I’m working on now</h3>
        <p>Adapting VGGT to underwater scenes at UMD’s Perception and Robotics Group, and assisting Introduction to Data Science.</p>
      </div>
      <div className="card" style={c("check")}>
        <h3><FaTrophy aria-hidden />Awards</h3>
        <ul className="awards">{AWARDS.map((a) => <li key={a}><FaMedal aria-hidden /> {a}</li>)}</ul>
      </div>
    </div>
  );
}
