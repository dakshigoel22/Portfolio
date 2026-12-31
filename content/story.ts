import type { ChapterId } from "@/lib/chapters";

// The principle shown at the top of each home-page chapter. Project cards come from content/projects.
// Principles marked "after" are paraphrases; check every source before launch.
export const STORY: { id: ChapterId; creed: [string, string] }[] = [
  {
    "id": "see",
    "creed": [
      "Don’t mistake the shadows for the things themselves.",
      "after Plato’s cave, Republic, Book VII"
    ]
  },
  {
    "id": "know",
    "creed": [
      "“When you know a thing, to hold that you know it; and when you do not know a thing, to allow that you do not know it; this is knowledge.”",
      "Confucius, Analects 2.17, translated by James Legge"
    ]
  },
  {
    "id": "act",
    "creed": [
      "Do the right thing, at the right time, for the right reason.",
      "after Aristotle, Nicomachean Ethics"
    ]
  },
  {
    "id": "check",
    "creed": [
      "“The first principle is that you must not fool yourself, and you are the easiest person to fool.”",
      "Richard Feynman, 1974"
    ]
  },
  {
    "id": "rules",
    "creed": [
      "“Make a habit of two things: to help, or at least to do no harm.”",
      "Hippocrates, Epidemics I, translated by W. H. S. Jones"
    ]
  }
];
