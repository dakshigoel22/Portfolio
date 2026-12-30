"use client";
import { useEffect, useState } from "react";
import { FiCompass, FiFileText, FiSearch } from "react-icons/fi";

export function Pipeline() {
  const steps = [
    ["HotpotQA", "Answerable and unanswerable questions"],
    ["Retrieval", "Dense top-5 passages"],
    ["Training", "Qwen3-0.6B + LoRA, with GRPO or DAPO"],
    ["Evaluation", "Metrics and an evidence audit"],
  ];
  return (
    <div className="flow">
      {steps.map(([title, text], i) => (
        <span key={title} className="step">
          {i > 0 && <i aria-hidden />}
          <span className="card"><b>{title}</b><span>{text}</span></span>
        </span>
      ))}
    </div>
  );
}

function Tabs({ names, value, onPick }: { names: string[]; value: string; onPick: (n: string) => void }) {
  return (
    <div className="tabs">
      {names.map((n) => <button type="button" key={n} aria-pressed={n === value} onClick={() => onPick(n)}>{n}</button>)}
    </div>
  );
}

const GATES: Record<string, number[]> = {
  "Quotes real evidence": [1, 1, 1], "Abstains on an unanswerable question": [1, 1, 1], "Invents a quote": [1, 0, 1],
  "Answers when it should abstain": [1, 1, 0], "Broken tags": [0, 1, 1],
};

export function RewardGates() {
  const names = Object.keys(GATES);
  const [pick, setPick] = useState(names[0]);
  const [step, setStep] = useState(0);
  const values = GATES[pick], fail = values.indexOf(0), last = fail < 0 ? 2 : fail;
  useEffect(() => {
    setStep(0);
    const timers = [1, 2, 3, 4].map((s) => setTimeout(() => setStep(s), 350 * s));
    return () => timers.forEach(clearTimeout);
  }, [pick]);
  const gates = [["Format is valid", FiFileText], ["Quote is in the passages", FiSearch], ["Right call: answer or abstain", FiCompass]] as const;
  return (
    <>
      <h2>Try the reward gates</h2>
      <p>The stricter reward gives a sampled answer nothing unless it passes every gate. Pick an answer and watch.</p>
      <Tabs names={names} value={pick} onPick={setPick} />
      <div className="gates">
        {gates.map(([label, Icon], i) => (
          <div key={label} className={`gate ${step > i && i <= last ? (values[i] ? "ok" : "no") : ""}`}><Icon aria-hidden /><b>{label}</b></div>
        ))}
      </div>
      <p className="verdict" aria-live="polite">
        {step > last + 1 || step === 4 ? (fail < 0 ? "All gates pass: the answer earns a reward." : "A gate failed: reward is zero.") : "\u00a0"}
      </p>
    </>
  );
}

const RUNS = ["No RL", "R0 + GRPO", "R1 + GRPO", "R2 + GRPO", "R1 + DAPO", "R2 + DAPO"];
const METRICS: Record<string, number[]> = {
  "Balanced accuracy": [42.78, 54.01, 58.85, 58.74, 57.89, 58.89],
  Abstention: [76.44, 89.78, 96.89, 97.78, 96.44, 97.33],
  "Answerable exact match": [9.12, 18.25, 20.8, 19.71, 19.34, 20.44],
};

export function RunChart() {
  const names = Object.keys(METRICS);
  const [pick, setPick] = useState(names[0]);
  const values = METRICS[pick], max = Math.max(...values);
  return (
    <>
      <h3>Every run</h3>
      <Tabs names={names} value={pick} onPick={setPick} />
      <div className="bars">
        {RUNS.map((run, i) => (
          <div key={run} className="row">
            <span>{run}</span>
            <div><div className={`bar ${values[i] === max ? "win" : ""}`} style={{ width: `${values[i]}%` }} /></div>
            <span>{values[i].toFixed(1)}%</span>
          </div>
        ))}
      </div>
    </>
  );
}

export function Decide() {
  const answers: Record<string, [string, string]> = {
    "Before RL": ["Wrong", "Names the band, “WINNER”, instead of the label that formed it."],
    "After RL (R2 + DAPO)": ["Correct, with a source", "Answers “YG Entertainment” and cites passage 1."],
  };
  const [pick, setPick] = useState("Before RL");
  return (
    <>
      <h2>See it decide</h2>
      <p>“‘2014 S/S’ is the debut album of a South Korean boy group that was formed by who?”</p>
      <Tabs names={Object.keys(answers)} value={pick} onPick={setPick} />
      <div className="card" aria-live="polite"><h3>{answers[pick][0]}</h3><p>{answers[pick][1]}</p></div>
      <p className="mute">Example taken from the final presentation.</p>
    </>
  );
}
