// Cover art for a project: a scene drawn from what the project does, with its creature in front.
import type { ChapterId } from "@/lib/chapters";
import { CREATURES } from "./creatures";

const faint = { fill: "none", stroke: "var(--c)", strokeOpacity: 0.45, strokeWidth: 2, strokeLinecap: "round" as const };
const range = (n: number) => Array.from({ length: n }, (_, i) => i);
const bars = (x: number, y: number, widths: number[], lit = -1) =>
  widths.map((w, i) => (
    <rect key={i} x={x} y={y + i * 18} width={w} height="7" rx="3.5" fill={i === lit ? "#fff" : "var(--c)"} fillOpacity={i === lit ? 0.9 : 0.3} />
  ));

const SCENES: Record<string, React.ReactNode> = {
  "underwater-3d-reconstruction": (<>
    {range(70).map((i) => {
      const x = 190 + (i % 10) * 20, y = 40 + Math.floor(i / 10) * 22 + Math.sin(i % 10) * 14;
      return <circle key={i} className={i % 3 ? undefined : "twinkle"} cx={x} cy={y} r={1.5 + (i % 4) / 2} fill="var(--c)" />;
    })}
    <path d="M176 172l110-44 96 44M286 128V46" {...faint} />
  </>),
  "underwater-image-enhancement": (<>
    <rect x="200" y="30" width="170" height="140" rx="10" fill="var(--c)" fillOpacity=".08" />
    <circle cx="245" cy="100" r="30" fill="#5b6068" /><circle cx="325" cy="100" r="30" fill="#ffc857" />
    <path d="M285 30v140" stroke="#fff" strokeWidth="2" strokeDasharray="6 6" />
    <path d="M200 52q21-12 42 0t43 0 42 0 43 0" {...faint} />
  </>),
  "age-gender-detection": (<>
    {range(36).map((i) => (
      <rect key={i} x={232 + (i % 6) * 17} y={50 + Math.floor(i / 6) * 17} width="16" height="16" fill="var(--c)" fillOpacity={0.08 + ((i * 7) % 9) / 24} />
    ))}
    <path d="M222 62V40h22m82 0h22v22m0 94v22h-22m-82 0h-22v-22" stroke="#fff" strokeWidth="3" fill="none" />
  </>),
  "audio-quality-assessment": (<>
    {range(22).map((i) => {
      const h = 14 + Math.abs(Math.sin(i * 1.7)) * 96;
      return <rect key={i} className="beat" style={{ animationDelay: `${-i * 0.13}s` }} x={180 + i * 9} y={100 - h / 2} width="5" height={h} rx="2.500" fill="var(--c)" fillOpacity=".55" />;
    })}
  </>),
  "alteration-zone-mapping": (<>
    {["#ff9a7e", "#ffc857", "#5fd4e8", "#8be39b"].map((c, i) => (
      <path key={c} d={`M170 ${92 + i * 24}q55-${26 - i * 4} 110 0t110 0v24q-55 ${26 - i * 4}-110 0t-110 0z`} fill={c} fillOpacity=".28" />
    ))}
    <g className="bob"><rect x="300" y="34" width="26" height="18" rx="3" fill="var(--c)" /><path d="M268 36h26v14h-26zm64 0h26v14h-26z" {...faint} /><path d="M313 54l-26 34m26-34 26 34" stroke="#fff" strokeOpacity=".3" strokeDasharray="3 6" fill="none" /></g>
  </>),
  "zero-bluff-rag": (<>
    {bars(200, 46, [160, 135, 168, 110, 150, 90], 2)}
    <path d="M192 80h184v-6M192 80v-6" {...faint} />
    <circle cx="352" cy="166" r="17" {...faint} /><path d="M344 166l6 6 11-13" stroke="#fff" strokeWidth="3" fill="none" />
  </>),
  "stockrisk-graphrag": (<>
    <path d="M285 100L215 50M285 100l75-55M285 100l80 55M285 100l-65 60M215 50l145-5M220 160l145-5" {...faint} />
    {[[285, 100, 15], [215, 50, 9], [360, 45, 9], [365, 155, 9], [220, 160, 9]].map(([x, y, r], i) => (
      <circle key={x + y} className={i ? "twinkle" : undefined} style={{ animationDelay: `${-i * 0.5}s` }} cx={x} cy={y} r={r} fill="var(--c)" />
    ))}
  </>),
  "flipkart-fashion-assistant": (<>
    <path d="M180 44h200" {...faint} />
    {[["#5fd4e8", 215], ["#ffc857", 285], ["#cbaaff", 355]].map(([c, x], i) => (
      <g key={c} className="sway" style={{ animationDelay: `${-i * 0.7}s` }}>
        <path d={`M${x} 44v18l-22 14m22-14 22 14`} {...faint} />
        <path d={`M${+x - 22} 76l12-6q10 10 20 0l12 6 8 22-10 4v52h-40v-52l-10-4z`} fill={c as string} fillOpacity=".5" />
      </g>
    ))}
  </>),
  "bagwati-travel-planner": (<>
    <path className="march" d="M180 160C230 60 260 180 300 100s60-60 80-60" stroke="var(--c)" strokeWidth="3" strokeDasharray="8 8" fill="none" />
    {[[180, 160], [240, 122], [300, 100], [380, 40]].map(([x, y]) => (
      <path key={x} d={`M${x} ${y}c-12-14-12-28 0-28s12 14 0 28z`} fill="#fff" fillOpacity=".85" />
    ))}
  </>),
  "claude-style-agent": (<>
    {["model", "tools", "memory", "verifier"].map((t, i) => (
      <g key={t} className="bob" style={{ animationDelay: `${-i * 0.4}s` }}>
        <rect x={220 + (i % 2) * 14} y={146 - i * 36} width="130" height="30" rx="8" fill="var(--c)" fillOpacity={0.12 + i * 0.07} stroke="var(--c)" />
        <text x={285 + (i % 2) * 14} y={166 - i * 36} fontSize="15" textAnchor="middle" fill="#fff">{t}</text>
      </g>
    ))}
  </>),
  "mock-interview-agent": (<>
    <path d="M196 40h120v54h-92l-18 16v-16h-10z" fill="var(--c)" fillOpacity=".2" stroke="var(--c)" />
    <path d="M372 112H256v50h88l18 16v-16h10z" fill="#fff" fillOpacity=".08" stroke="var(--c)" />
    {range(3).map((i) => <circle key={i} className="twinkle" style={{ animationDelay: `${-i * 0.3}s` }} cx={236 + i * 20} cy="67" r="6" fill="#fff" />)}
    {bars(276, 126, [72, 50])}
  </>),
  "voice-real-estate-search": (<>
    {[[195, 90], [260, 62], [325, 104]].map(([x, h], i) => (
      <g key={x}>
        <path d={`M${x} 172V${172 - h}l26-22 26 22v${h}z`} fill="var(--c)" fillOpacity={0.15 + i * 0.1} stroke="var(--c)" />
        <rect className="twinkle" style={{ animationDelay: `${-i * 0.6}s` }} x={x + 18} y={184 - h} width="16" height="14" fill="#fff" />
      </g>
    ))}
    <path d="M180 172h200" {...faint} />
  </>),
  "llm-fingerprinting": (<>
    {range(8).map((i) => (
      <path key={i} d={`M${285 - 12 - i * 11} 170v-70a${12 + i * 11} ${12 + i * 10} 0 0 1 ${24 + i * 22} 0v${70 - (i % 3) * 18}`} {...faint} strokeDasharray={i % 2 ? "26 7" : "44 9"} />
    ))}
    <path className="scan" d="M186 60h198" stroke="#fff" strokeWidth="2" />
  </>),
  "buildingbobs": (<>
    <path d="M190 172V60h80v112m-80-37h80m-80-38h80m-40-37v112M296 172V36h70m-70 0 26-18v18m30 0v40h-12v14h24V76H352" {...faint} />
    {[[196, 66], [236, 104]].map(([x, y], i) => (
      <rect key={x} className="twinkle" style={{ animationDelay: `${-i * 0.7}s` }} x={x} y={y} width="28" height="24" fill="none" stroke="#fff" strokeWidth="2" />
    ))}
  </>),
  "progresspulse": (<>
    {range(6).map((i) => (
      <rect key={i} x={186 + i * 32} y={150 - i * 22} width="24" height={22 + i * 22} rx="5" fill="var(--c)" fillOpacity={0.15 + i * 0.1} />
    ))}
    <path className="march" d="M198 130l32-20 32-8 32-30 32-10 32-28" stroke="#fff" strokeWidth="2.500" strokeDasharray="6 8" fill="none" />
  </>),
  "rl-tutorials": (<>
    <path d="M190 30h180v140H190zm0 46h90m46 0h44m-134 48h44v46m44-140v94h46" {...faint} />
    <circle className="twinkle" cx="348" cy="52" r="11" fill="#ffc857" />
    <path className="march" d="M208 152v-52h60v-48h34v96h44" stroke="#fff" strokeDasharray="5 7" strokeWidth="2" fill="none" />
  </>),
  "security-agents-benchmark": (<>
    {bars(196, 44, [120, 96, 140, 80, 132, 104], 3)}
    <circle cx="322" cy="100" r="40" fill="none" stroke="#fff" strokeWidth="4" /><path d="M350 130l28 32" stroke="#fff" strokeWidth="7" strokeLinecap="round" />
  </>),
  "fincomplaint-ai": (<>
    {range(3).map((i) => (
      <g key={i}>
        <path d={`M318 ${40 + i * 52}v30h56v-30`} {...faint} />
        <path className="march" d={`M196 100C250 100 260 ${58 + i * 52} 314 ${58 + i * 52}`} stroke="var(--c)" strokeDasharray="6 8" strokeWidth="2" fill="none" />
      </g>
    ))}
    <path d="M178 86h40v28h-40zm0 0 20 16 20-16" fill="#000" stroke="#fff" strokeWidth="2" />
  </>),
  "medbill-advocate": (<>
    <path d="M224 24h130v154l-13-9-13 9-13-9-13 9-13-9-13 9-13-9-13 9-13-9z" fill="var(--c)" fillOpacity=".07" stroke="var(--c)" />
    {bars(238, 42, [70, 92, 60, 92, 76, 50])}
    <ellipse className="twinkle" cx="286" cy="99" rx="58" ry="13" fill="none" stroke="#ff4d4d" strokeWidth="3" />
  </>),
};

export function Cover({ slug, chapter }: { slug: string; chapter: ChapterId }) {
  const creature = CREATURES[slug];
  return (
    <svg className="cover" viewBox="0 0 400 200" role="img" aria-label={creature?.alt} style={{ "--c": `var(--${chapter})` } as React.CSSProperties}>
      {SCENES[slug]}
      <g transform="translate(14 62) scale(2.4)"><g className="bob">{creature?.art}</g></g>
    </svg>
  );
}
