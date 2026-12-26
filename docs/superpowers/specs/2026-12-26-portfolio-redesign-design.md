# Portfolio redesign: design summary

Source of truth: the private "Portfolio redesign plan" doc (https://claude.ai/artifact/FygsN5D7Kw8Cr5SsHhhXDb).
This repo is public, so work that is not yet cleared for publication is not described here.

## Intent
A fast, research-forward portfolio whose thread is "can people rely on what this AI system does?"
Audience: recruiters and researchers.

Home headline: "I teach AI when to act, and when not to."
Line under it: "I build AI systems people can rely on, from how they see to what they do."

## Chapters (this order everywhere)
| id | Name | Trust question |
|---|---|---|
| see | See | Can it perceive when the input is bad? |
| know | Know | Are its answers grounded in real evidence? |
| act | Act | Does it use tools and plan correctly? |
| check | Check | Can we test it, and catch what it misses? |
| rules | Answer to rules | Does it hold up where mistakes are costly? |

## Pages
Home (ending in a chatbot section), Work, Research, Experience, About, Resume (shown on the page,
with PDF download), Contact, one case-study page per project, a Before and after page, and a chat
panel on every page. No separate Chat page.

## Case study, in order
Hook, Problem, What you built (diagram, 3 to 5 decisions), Results (2 or 3 headline numbers, then
table or chart), Demo, Deck, Your role and team, Stack and links.

## Approaches
- **Next.js (App Router) + React Three Fiber (chosen in the plan doc):** a URL and share preview per
  project, mostly pre-rendered, 3D loaded only where used.
- **Keep Create React App and restyle:** less work, but no per-project pre-rendering.

## Rules
- Real numbers only. No made-up charts, point clouds or results.
- 3D: loads after text, about 1 MB budget, mobile Lighthouse 90+, still image for reduced motion or no WebGL.
- Nothing merges to the live site until the owner says so.

## Phase 0 output
`prototypes/`: A Deep water, B Threshold, C Five stages. The owner picks one (or a mix).

## Direction chosen (2026-12-26)
The lines of A (Deep water, its animation) with the text clarity of C (large chapter names, the trust
question, plain project cards, a chapter rail). Draft: `prototypes/a2-deep-water.html`. 3D ideas are
still being brainstormed.

## Principles and shapes (added 2026-12-26, draft in the A2 prototype)
| Chapter | Principle | Shape the particles form | Labels |
|---|---|---|---|
| See | Plato's cave (paraphrase) | A fish sharpening out of murk | murky input, restored |
| Know | Confucius, Analects 2.17 (Legge) | A book, one line tied to the answer | answer, evidence |
| Act | Aristotle, Nicomachean Ethics (paraphrase) | A path through plan and a turning gear | request, plan, use a tool, reply |
| Check | Feynman, 1974 | A magnifying glass over lines of code | bug found |
| Answer to rules | Hippocrates, Epidemics I (Jones) | A pair of scales | the answer, the rules |

## More than projects
About gets a "Beyond the work" section: traits and things the owner likes, in the owner's own words.

## Keeping the previous version
Both sites stay openable. The old one is served as a static copy at `/v1`. A "Before and after"
page compares the two and shows how the site changed, with recordings of both
(`docs/evolution/v1.gif` was recorded from the old code on 2026-12-26).

## Decisions of 2026-12-26
- Design A (the A2 draft), with no project name labels on the 3D project map.
- `vercel.json` may be replaced.
- The Real Brokerage: "increased retrieval accuracy by 11%" (not query latency).
- About, Resume and the chatbot are their own sections.
- Theme: black base with one colour per chapter.
- Pages carry more motion and detail: icons, company logos, animated cards, counters and diagrams.
- A 3D dot portrait of Dakshi appears on the About page only, not on other pages or the chat button.
