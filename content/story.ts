import type { ChapterId } from "@/lib/chapters";

// Each chapter of the home page: a principle and the projects that answer its question.
// Principles marked "after" are paraphrases; check every source before launch.
export const STORY: { id: ChapterId; creed: [string, string]; cards: { title: string; hook: string; result: string; slug?: string }[] }[] = [
  {
    "id": "see",
    "creed": [
      "Don’t mistake the shadows for the things themselves.",
      "after Plato’s cave, Republic, Book VII"
    ],
    "cards": [
      {
        "title": "Underwater 3D reconstruction",
        "hook": "Teaching a 3D transformer to see through murky water",
        "result": "Trained across 4 GPUs"
      },
      {
        "title": "Underwater image enhancement",
        "hook": "Restoring colour and detail lost underwater",
        "result": "31.83 dB PSNR, Indian patent"
      }
    ]
  },
  {
    "id": "know",
    "creed": [
      "“When you know a thing, to hold that you know it; and when you do not know a thing, to allow that you do not know it; this is knowledge.”",
      "Confucius, Analects 2.17, translated by James Legge"
    ],
    "cards": [
      {
        "title": "Zero-Bluff RAG",
        "hook": "A 0.6B model that answers only when the evidence supports it",
        "result": "97.3% abstention on HotpotQA",
        "slug": "zero-bluff-rag"
      },
      {
        "title": "StockRisk GraphRAG",
        "hook": "News about one supplier, traced to the stocks it affects",
        "result": "Knowledge-graph traversal with live alerts"
      },
      {
        "title": "Flipkart Grid",
        "hook": "Text-to-SQL and recommendations for e-commerce",
        "result": "2nd of 9,000+ teams"
      }
    ]
  },
  {
    "id": "act",
    "creed": [
      "Do the right thing, at the right time, for the right reason.",
      "after Aristotle, Nicomachean Ethics"
    ],
    "cards": [
      {
        "title": "BagWati travel planner",
        "hook": "Four agents plan a trip and critique their own plan",
        "result": "MCP tools with an LLM-judge evaluation"
      },
      {
        "title": "Claude-style agent",
        "hook": "A frontier agent harness rebuilt on a 4B open model",
        "result": "Tools, memory and a verifier"
      },
      {
        "title": "Mock interview agent",
        "hook": "A voice interviewer that runs a staged interview",
        "result": "Real-time voice with written feedback"
      }
    ]
  },
  {
    "id": "check",
    "creed": [
      "“The first principle is that you must not fool yourself, and you are the easiest person to fool.”",
      "Richard Feynman, 1974"
    ],
    "cards": [
      {
        "title": "Security agents benchmark",
        "hook": "Which AI security tool actually finds the bug?",
        "result": "Semgrep, Snyk Code and CodeQL compared"
      },
      {
        "title": "LLM fingerprinting",
        "hook": "Telling 7 LLMs and humans apart by writing style",
        "result": "82% accuracy across 8 classes"
      }
    ]
  },
  {
    "id": "rules",
    "creed": [
      "“Make a habit of two things: to help, or at least to do no harm.”",
      "Hippocrates, Epidemics I, translated by W. H. S. Jones"
    ],
    "cards": [
      {
        "title": "FinComplaint AI",
        "hook": "Consumer complaints triaged in seconds",
        "result": "8 agents with a compliance audit loop"
      },
      {
        "title": "MedBill Advocate",
        "hook": "Finds billing errors and writes the dispute script",
        "result": "OCR, a rules engine and Llama 3.3"
      }
    ]
  }
];
