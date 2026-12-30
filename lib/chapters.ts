export type ChapterId = "see" | "know" | "act" | "check" | "rules";

export const CHAPTERS: readonly { id: ChapterId; name: string; question: string }[] = [
  { id: "see", name: "See", question: "Can it perceive when the input is bad?" },
  { id: "know", name: "Know", question: "Are its answers grounded in real evidence?" },
  { id: "act", name: "Act", question: "Does it use tools and plan correctly?" },
  { id: "check", name: "Check", question: "Can we test it, and catch what it misses?" },
  { id: "rules", name: "Answer to rules", question: "Does it hold up where mistakes are costly?" },
];

export const HEADLINE = "I teach AI when to act, and when not to.";
export const SUB = "I build AI systems people can rely on, from how they see to what they do.";
