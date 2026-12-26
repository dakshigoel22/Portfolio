// Shared mock-up content. Only public facts; items awaiting clearance are left out on purpose.
window.CHAPTERS = [
  { id: "see", name: "See", q: "Can it perceive when the input is bad?", projects: [
    { t: "Underwater 3D reconstruction", h: "Teaching a 3D transformer to see through murky water", r: "Trained across 4 GPUs" },
    { t: "Underwater image enhancement", h: "Restoring colour and detail lost underwater", r: "31.83 dB PSNR, Indian patent" } ] },
  { id: "know", name: "Know", q: "Are its answers grounded in real evidence?", projects: [
    { t: "Zero-Bluff RAG", h: "A 0.6B model that answers only when the evidence supports it", r: "97.3% abstention on HotpotQA" },
    { t: "StockRisk GraphRAG", h: "News about one supplier, traced to the stocks it affects", r: "Knowledge-graph traversal with live alerts" },
    { t: "Flipkart Grid", h: "Text-to-SQL and recommendations for e-commerce", r: "2nd of 9,000+ teams" } ] },
  { id: "act", name: "Act", q: "Does it use tools and plan correctly?", projects: [
    { t: "BagWati travel planner", h: "Four agents plan a trip and critique their own plan", r: "MCP tools with an LLM-judge evaluation" },
    { t: "Claude-style agent", h: "A frontier agent harness rebuilt on a 4B open model", r: "Tools, memory and a verifier" },
    { t: "Mock interview agent", h: "A voice interviewer that runs a staged interview", r: "Real-time voice with written feedback" } ] },
  { id: "check", name: "Check", q: "Can we test it, and catch what it misses?", projects: [
    { t: "Security agents benchmark", h: "Which AI security tool actually finds the bug?", r: "Semgrep, Snyk Code and CodeQL compared" },
    { t: "LLM fingerprinting", h: "Telling 7 LLMs and humans apart by writing style", r: "82% accuracy across 8 classes" } ] },
  { id: "rules", name: "Answer to rules", q: "Does it hold up where mistakes are costly?", projects: [
    { t: "FinComplaint AI", h: "Consumer complaints triaged in seconds", r: "8 agents with a compliance audit loop" },
    { t: "MedBill Advocate", h: "Finds billing errors and writes the dispute script", r: "OCR, a rules engine and Llama 3.3" } ] }
];
window.HEADLINE = "I teach AI when to act, and when not to.";
window.SUB = "I build AI systems people can rely on, from how they see to what they do.";
