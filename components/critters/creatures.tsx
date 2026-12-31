// One small original creature per project. All face right on a 64x48 box and take their colour from --c.
// Moving parts use the classes leg, wag, flap and blink (see globals.css).
import type { ChapterId } from "@/lib/chapters";

const eye = (x: number, y: number, r = 3) => (
  <g className="blink"><circle cx={x} cy={y} r={r} fill="#fff" /><circle cx={x + r / 4} cy={y} r={r / 2} fill="#000" /></g>
);
const soft = "color-mix(in srgb, var(--c) 45%, #000)";
const line = { fill: "none", stroke: "var(--c)", strokeWidth: 3, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

export type Creature = { name: string; alt: string; why: string; chapter: ChapterId; art: React.ReactNode };

export const CREATURES: Record<string, Creature> = {
  "underwater-3d-reconstruction": {
    name: "Anglerfish", chapter: "see", alt: "An anglerfish lighting up points of depth",
    why: "It brings its own light to work out how far away things are.",
    art: (<>
      <path className="wag" d="M14 28 2 18v22z" fill={soft} />
      <ellipse cx="32" cy="29" rx="21" ry="15" fill="var(--c)" />
      <path d="M38 15q4-14 16-8" {...line} strokeWidth="2" />
      <circle className="flap" cx="55" cy="9" r="4" fill="#fff" />
      <path d="M52 33l-14 3 4-5 4 3 3-4z" fill="#000" />
      {eye(41, 24, 4)}
    </>),
  },
  "underwater-image-enhancement": {
    name: "Octopus", chapter: "see", alt: "An octopus bringing colour back",
    why: "It changes colour for a living, so it knows what the water took away.",
    art: (<>
      {[14, 24, 34, 44].map((x, i) => (
        <path key={x} className={i % 2 ? "leg" : "leg late"} d={`M${x + 4} 27q-6 9 0 17`} {...line} strokeWidth="5" />
      ))}
      <path d="M12 28a20 20 0 0 1 40 0z" fill="var(--c)" />
      {eye(34, 20, 4)}{eye(45, 21, 3.5)}
    </>),
  },
  "age-gender-detection": {
    name: "Owl", chapter: "see", alt: "An owl looking closely at a blurry face",
    why: "Good eyes in poor light, which is what security footage asks for.",
    art: (<>
      <path d="M17 12l4-9 7 7h8l7-7 4 9v18a15 15 0 0 1-30 0z" fill="var(--c)" />
      <circle cx="25" cy="19" r="7" fill={soft} /><circle cx="39" cy="19" r="7" fill={soft} />
      {eye(25, 19, 4.5)}{eye(39, 19, 4.5)}
      <path d="M29 26h6l-3 6z" fill="#000" />
      <path className="flap" d="M17 24q-9 8-4 18 7-4 8-12z" fill={soft} />
      <path d="M27 45v-3m10 3v-3" {...line} />
    </>),
  },
  "audio-quality-assessment": {
    name: "Bat", chapter: "see", alt: "A bat listening to sound waves",
    why: "It judges the world by how things sound.",
    art: (<>
      <path className="flap" d="M26 24Q14 8 2 16q6 2 7 8 6-3 8 4 5-3 9 0z" fill={soft} />
      <path className="flap" d="M38 24q12-16 24-8-6 2-7 8-6-3-8 4-5-3-9 0z" fill={soft} />
      <path d="M24 20l1-10 6 6h2l6-6 1 10v6a8 10 0 0 1-16 0z" fill="var(--c)" />
      {eye(29, 23)}{eye(36, 23)}
    </>),
  },
  "alteration-zone-mapping": {
    name: "Mole", chapter: "see", alt: "A mole digging through layers of mineral rock",
    why: "It reads what the ground is made of.",
    art: (<>
      <path d="M8 40q0-24 26-24 16 0 26 18-6 8-20 8z" fill="var(--c)" />
      <circle cx="59" cy="34" r="3.500" fill="#fff" />
      <path d="M44 16a9 9 0 0 1 9 11H38a9 9 0 0 1 6-11z" fill={soft} /><circle cx="48" cy="20" r="3" fill="#fff" />
      {eye(48, 30, 2.5)}
      <path className="leg" d="M36 40l8 6m-5-7 9 4" {...line} />
      <path className="leg late" d="M16 40l-4 7m8-7 0 7" {...line} />
    </>),
  },
  "zero-bluff-rag": {
    name: "Tortoise", chapter: "know", alt: "A careful tortoise holding a question mark",
    why: "When it is not sure, it does not stick its neck out.",
    art: (<>
      <path className="leg" d="M18 34v10" {...line} strokeWidth="6" /><path className="leg late" d="M38 34v10" {...line} strokeWidth="6" />
      <path d="M6 36a22 22 0 0 1 44 0z" fill="var(--c)" />
      <path d="M18 18l-4 18m18-21 6 21M10 27h36" stroke="#000" strokeOpacity=".35" strokeWidth="2" fill="none" />
      <rect x="46" y="23" width="17" height="14" rx="7" fill={soft} />
      {eye(56, 28)}
      <text x="52" y="17" fontSize="16" fontWeight="700" fill="#fff">?</text>
    </>),
  },
  "stockrisk-graphrag": {
    name: "Spider", chapter: "know", alt: "A spider watching the threads of its web",
    why: "A tug on one thread tells it what else is about to move.",
    art: (<>
      <path d="M32 0v16" stroke="#fff" strokeOpacity=".5" fill="none" />
      {[[20, 8, 6], [18, 24, 2], [19, 34, 12], [24, 40, 26]].map(([x1, x2, y], i) => (
        <g key={y} className={i % 2 ? "leg" : "leg late"}>
          <path d={`M26 27L${x1} ${y + 8}L${x2} ${y + 20}`} {...line} strokeWidth="2.500" />
          <path d={`M38 27L${64 - x1} ${y + 8}L${64 - x2} ${y + 20}`} {...line} strokeWidth="2.500" />
        </g>
      ))}
      <circle cx="32" cy="27" r="13" fill="var(--c)" />
      {eye(28, 25, 3.500)}{eye(37, 25, 3.500)}
    </>),
  },
  "flipkart-fashion-assistant": {
    name: "Chameleon", chapter: "know", alt: "A chameleon trying on colours",
    why: "Always dressed for the occasion.",
    art: (<>
      <path className="wag" d="M14 30Q0 30 4 40t10 4q-5-1-5-5t7-3z" fill="var(--c)" />
      <path d="M10 34q4-20 26-18l18 2q10 8-2 14l-20 6z" fill="var(--c)" />
      <circle cx="24" cy="26" r="3" fill="#ff9a7e" /><circle cx="33" cy="23" r="3" fill="#cbaaff" /><circle cx="33" cy="31" r="3" fill="#ffc857" />
      <path className="leg" d="M22 35l-3 10" {...line} strokeWidth="4" /><path className="leg late" d="M40 34l3 11" {...line} strokeWidth="4" />
      {eye(46, 21, 5)}
    </>),
  },
  "bagwati-travel-planner": {
    name: "Ducklings", chapter: "act", alt: "Four ducklings following one route",
    why: "Four of them, in order, each with one job: plan, research, budget, wrap up.",
    art: (<>
      {[[2, 0.55], [15, 0.65], [29, 0.75], [43, 1]].map(([x, s], i) => (
        <g key={x} transform={`translate(${x} ${44 - 22 * s}) scale(${s})`}>
          <g className={i % 2 ? "bob" : "bob late"}>
            <ellipse cx="9" cy="13" rx="9" ry="7" fill="var(--c)" />
            <circle cx="15" cy="5" r="5.500" fill="var(--c)" />
            <path d="M19 4l5 2-5 3z" fill="#ff9a7e" />
            <circle cx="16" cy="4" r="1.400" fill="#000" />
          </g>
        </g>
      ))}
    </>),
  },
  "claude-style-agent": {
    name: "Hermit crab", chapter: "act", alt: "A hermit crab carrying a toolbox for a shell",
    why: "A small body with a well-built shell around it: the harness around a small model.",
    art: (<>
      <path d="M8 34V18h28v16z" fill={soft} stroke="var(--c)" strokeWidth="2" />
      <path d="M16 18v-6h12v6M8 25h28" {...line} strokeWidth="2.500" />
      <path className="leg" d="M24 34l-6 11m14-11 0 11" {...line} /><path className="leg late" d="M38 34l5 11" {...line} />
      <ellipse cx="39" cy="32" rx="11" ry="8" fill="var(--c)" />
      <path d="M43 26v-9m6 10 3-9" {...line} strokeWidth="2" />{eye(43, 15)}{eye(52, 16)}
      <path className="flap" d="M47 34q10-6 14 2-4-2-6 1 3 1 4 4-8 3-12-7z" fill="var(--c)" />
    </>),
  },
  "mock-interview-agent": {
    name: "Parrot", chapter: "act", alt: "A parrot speaking into a microphone",
    why: "It listens, then asks the next question out loud.",
    art: (<>
      <path className="wag" d="M20 32L4 46h12l12-10z" fill={soft} />
      <path d="M18 30Q18 8 34 8q14 0 14 16 0 18-18 18-12 0-12-12z" fill="var(--c)" />
      <path d="M44 16q12 0 10 14-3-6-10-5z" fill="#fff" />
      {eye(38, 18, 3.500)}
      <path className="flap" d="M22 24q14 0 14 14-12 4-16-6z" fill={soft} />
      <circle cx="58" cy="34" r="4" fill="#fff" /><path d="M58 38v8" {...line} />
    </>),
  },
  "voice-real-estate-search": {
    name: "Snail", chapter: "act", alt: "A snail carrying a house on its back",
    why: "It already knows a thing or two about homes.",
    art: (<>
      <path d="M4 44q4-8 16-8h26V22q10-4 12 6v8q4 8-6 8z" fill={soft} />
      <path d="M10 38V22l14-12 14 12v16z" fill="var(--c)" />
      <path d="M20 38v-9h8v9" fill="#000" fillOpacity=".55" /><path d="M16 22h5v5h-5zm11 0h5v5h-5z" fill="#fff" />
      <path className="wag" d="M49 24l-2-12m8 13 4-11" {...line} strokeWidth="2" />{eye(47, 11)}{eye(59, 13)}
    </>),
  },
  "llm-fingerprinting": {
    name: "Bloodhound", chapter: "check", alt: "A hound following a trail of prints",
    why: "Every writer leaves a scent, human or model.",
    art: (<>
      <path className="wag" d="M14 28Q4 24 6 12" {...line} strokeWidth="4" />
      <path className="leg" d="M18 34v11m10-11v11" {...line} strokeWidth="5" /><path className="leg late" d="M36 34v11" {...line} strokeWidth="5" />
      <rect x="12" y="23" width="32" height="15" rx="7" fill="var(--c)" />
      <path d="M36 16q14-6 20 8l6 4q0 8-10 6H42z" fill="var(--c)" />
      <circle cx="61" cy="29" r="3" fill="#fff" />{eye(50, 22)}
      <path className="flap" d="M40 14q-8 10-2 22 8-4 8-20z" fill={soft} />
    </>),
  },
  "fincomplaint-ai": {
    name: "Bee", chapter: "rules", alt: "A bee carrying a letter to the right place",
    why: "It takes each letter where it belongs.",
    art: (<>
      <ellipse className="flap" cx="24" cy="12" rx="8" ry="11" fill="#fff" fillOpacity=".75" />
      <ellipse className="flap" cx="37" cy="13" rx="7" ry="10" fill="#fff" fillOpacity=".55" />
      <ellipse cx="31" cy="26" rx="18" ry="11" fill="var(--c)" />
      <path d="M24 16v20m9-21v22" stroke="#000" strokeWidth="4" fill="none" />
      <circle cx="48" cy="24" r="9" fill="var(--c)" />{eye(51, 22)}
      <path d="M22 36h18v11H22zm0 0 9 6 9-6" fill="#000" stroke="#fff" strokeWidth="1.500" />
    </>),
  },
  "medbill-advocate": {
    name: "Hedgehog", chapter: "rules", alt: "A hedgehog marking a line on a bill",
    why: "Prickly about charges that appear twice.",
    art: (<>
      <path d="M6 38l2-12 5 3 1-13 7 7 4-14 6 11 8-11 3 14 10-3-5 18z" fill={soft} />
      <path d="M10 40q0-18 22-18 14 0 30 16-6 6-18 4z" fill="var(--c)" />
      <circle cx="61" cy="37" r="3" fill="#fff" />{eye(46, 32)}
      <path className="leg" d="M20 40v6" {...line} strokeWidth="4" /><path className="leg late" d="M38 41v5" {...line} strokeWidth="4" />
      <path className="wag" d="M50 46l10-22" stroke="#ff4d4d" strokeWidth="3" strokeLinecap="round" fill="none" />
    </>),
  },
  "buildingbobs": {
    name: "Beaver", chapter: "see", alt: "A beaver in a hard hat on a building site",
    why: "A builder that keeps an eye on the work.",
    art: (<>
      <ellipse className="wag" cx="9" cy="38" rx="9" ry="5" fill={soft} />
      <path d="M14 42q-2-22 18-22t20 22z" fill="var(--c)" />
      <circle cx="45" cy="24" r="12" fill="var(--c)" />
      <path d="M32 17q2-12 15-12t13 12z" fill="#ffc857" /><path d="M29 17h34" stroke="#ffc857" strokeWidth="3" />
      {eye(48, 23)}<path d="M52 33h7v7h-7zm3.500 0v7" fill="#fff" stroke="#000" strokeWidth=".8" />
      <path className="leg" d="M24 42v4" {...line} strokeWidth="5" /><path className="leg late" d="M40 42v4" {...line} strokeWidth="5" />
    </>),
  },
  "progresspulse": {
    name: "Frog", chapter: "act", alt: "A frog hopping up one step at a time",
    why: "One hop a day.",
    art: (<>
      <path className="leg" d="M18 34L6 45h12" {...line} strokeWidth="4" /><path className="leg late" d="M44 38l6 7h8" {...line} strokeWidth="4" />
      <ellipse cx="32" cy="32" rx="20" ry="12" fill="var(--c)" />
      <circle cx="36" cy="18" r="7" fill="var(--c)" /><circle cx="49" cy="20" r="7" fill="var(--c)" />
      {eye(36, 17, 4)}{eye(49, 19, 4)}
      <path d="M34 34q10 6 18-2" fill="none" stroke="#000" strokeWidth="2" strokeLinecap="round" />
    </>),
  },
  "rl-tutorials": {
    name: "Mouse", chapter: "act", alt: "A mouse finding its way to a reward",
    why: "Tries, gets a reward or not, and tries better.",
    art: (<>
      <path className="wag" d="M14 36Q0 36 4 24t8-6" {...line} strokeWidth="2" />
      <path d="M10 42q0-22 24-22 16 0 28 18-4 4-12 4z" fill="var(--c)" />
      <circle cx="36" cy="19" r="9" fill="var(--c)" /><circle cx="36" cy="19" r="5" fill={soft} />
      {eye(48, 31)}<circle cx="61" cy="38" r="2.500" fill="#ff9a7e" />
      <path className="leg" d="M22 42v4" {...line} /><path className="leg late" d="M42 42v4" {...line} />
    </>),
  },
  "security-agents-benchmark": {
    name: "Beetle", chapter: "check", alt: "A beetle that the scanners are meant to catch",
    why: "The bug every scanner is trying to find.",
    art: (<>
      {[18, 30, 42].map((x, i) => (
        <path key={x} className={i % 2 ? "leg late" : "leg"} d={`M${x} 14l-5-9m5 29-5 9`} {...line} strokeWidth="2.500" />
      ))}
      <ellipse cx="30" cy="24" rx="20" ry="14" fill="var(--c)" />
      <path d="M10 24h40" stroke="#000" strokeWidth="2" fill="none" />
      <circle cx="52" cy="24" r="8" fill={soft} />{eye(55, 20, 2.500)}{eye(55, 28, 2.500)}
    </>),
  },
};
