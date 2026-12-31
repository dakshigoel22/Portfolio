# Portfolio — CLAUDE.md

## Project Overview
Personal portfolio website for Dakshi Goel — MS Data Science at UMD, AI/GenAI engineer background.
Built with **Next.js 16 (App Router)**, **React 19**, **TypeScript** and **Tailwind CSS 4**, deployed via **Vercel**.
The repository is public: commit nothing about work that awaits publication clearance.

## Project Structure
```
app/              # Routes: /, /work, /work/[slug], /research, /experience, /about, /resume, /contact, /before-and-after
components/       # Header, Footer, Story (home animation), Portrait (About), CaseStudy, ...
content/          # projects/*.mdx (validated at build), experience.ts, evolution.ts
lib/              # chapters.ts, projects.ts, cards.ts
components/critters/  # One creature and cover scene per project slug; add both with a new project
public/v1/        # Static copy of the previous site (see docs/evolution/README.md)
app/api/chat/     # Chatbot: answers from site content; uses Groq if GROQ_API_KEY is set
docs/             # Chatbot sources, design spec and plans
prototypes/       # Approved design mock-ups
```

## Conventions
- A project is one MDX file in `content/projects/`; the file name is its URL slug.
- Real numbers only. The Real Brokerage figure is "increased retrieval accuracy by 11%".
- Five chapters: see, know, act, check, rules. One colour each, black background.

## Commands
```bash
npm run dev
npm test
npm run typecheck
npm run build
```

## Do Not Change
- `vercel.json` — framework preset only
