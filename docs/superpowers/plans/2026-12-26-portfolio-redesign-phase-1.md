# Portfolio Redesign: Roadmap and Phase 1 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A working Next.js site with Home, Experience, About, Resume, Contact, navigation and one sample case study.

**Architecture:** Replace the Create React App at the repo root with a statically rendered Next.js App Router app. Projects are MDX files validated at build time; pages read them through one loader.

**Tech Stack:** Next.js 16.5.3, React 19.3.1, TypeScript, Tailwind CSS 4.3.5, zod 4.6.7, gray-matter 4.0.3, next-mdx-remote 6.0.0, Vitest 5.1.2.

**Spec:** `docs/superpowers/specs/2026-12-26-portfolio-redesign-design.md`

## Roadmap

Each later phase gets its own plan when it starts.

| Phase | Builds | Gate (only the owner can pass) | Needs from the owner |
|---|---|---|---|
| 0. Decide | 3 mock-ups in `prototypes/` | Pick a direction | Open questions in the plan doc |
| 1. Foundation | This plan | Likes Home and the sample case study | OK to change `vercel.json` |
| 2. Projects | All case studies, archive list, Work filters, Research page, diagrams, charts, decks, videos | Every number and role checked | Publication clearances, roles on team projects |
| 3. 3D layer | Constellation hero, scroll camera, underwater scene, reward ribbons, agent graphs, point cloud | Lighthouse mobile 90+, likes the motion | One exported VGGT point cloud (else videos) |
| 4. Chatbot v2 | Claude API route, index rebuilt per deploy, site actions, recruiter mode, rate limit, spend cap, 30 test questions | Passes tests, tries it | API key in Vercel, monthly cap |
| 5. Decks and images | Story decks, cover images | Approves image style first | Higgsfield or free models |
| 6. Launch | Recording of the new site on the Before and after page, SEO, share previews, analytics, accessibility pass | Says "go live" | Domain choice |

Phases 3, 4 and 5 are independent once phase 2 is done.

## Global Constraints

- Branch: `claude/awesome-cannon-1ngchc`. `main` (the live site) is not touched.
- The repo is public: commit nothing about work that awaits publication clearance.
- Real numbers only, copied from the spec, the current site or the project's own repo.
- Leave `api/`, `docs/*.md` and `public/Resume_DakshiGoel.pdf` in place (chatbot sources, resume).
- Chapter ids, names, order and questions, and the headline copy, exactly as in the spec.
- Node 22. Next 16 passes `params` as a Promise. Check its docs before using any other request API.

## Review Focus

- A project file with missing or misspelled frontmatter: the build fails and names the file.
- An unknown `/work/<slug>`: a 404 page, not a crash.
- A project with no role, deck or demo: the section is absent, with no empty heading.
- Opening or refreshing a deep link such as `/v1/experience`: the old page loads, not a 404.
- A 360px-wide phone: navigation is reachable and nothing scrolls sideways.
- Old links `/project` and `/chat`: redirect to `/work` and `/#ask`; `/resume` still works.

## Before Task 1

- [x] Direction: A, as drafted in `prototypes/a2-deep-water.html`, `about.html`, `resume.html` and
      `case-study.html`. No project name labels on the 3D map (phase 3).
- [x] The owner agreed to replace `vercel.json` (2026-12-26).
- [x] Colour theme picked from `prototypes/themes.html`: black base, one colour per chapter. Page designs follow the prototypes (face on About only).

---

### Task 0: Preserve the old site (before anything is deleted)

**Files:**
- Create: `public/v1/` (static build of the old site), `docs/evolution/README.md`
- Already there: `docs/evolution/v1.gif`, `docs/evolution/v1-home.png`

- [ ] In a temporary copy of `main`, add `basename={process.env.PUBLIC_URL}` to the `Router` in `src/App.js`, and prefix root-relative links (`href="/project"`, `href="/resume"`) with it.
- [ ] Build with `PUBLIC_URL=/v1 GENERATE_SOURCEMAP=false CI=false npm run build`; copy `build/` to `public/v1/`.
- [ ] Remove the Chat route and nav link from the copy (its API changes in phase 4). Add a fixed "This is my previous site. See the new one" link to `/`.
- [ ] `docs/evolution/README.md`: the source commit (`git rev-parse origin/main`) and the build command, so the copy can be rebuilt. The full old code stays in git history.
- [ ] Serve the folder and check every old route under `/v1` renders. Commit: `feat: keep the previous site at /v1`

### Task 1: Next.js scaffold

**Files:**
- Delete: `src/`, `build/`, `public/index.html`, `public/manifest.json`, `api-server.js`
- Create: `app/layout.tsx`, `app/page.tsx`, `app/globals.css`, `next.config.ts`, `tsconfig.json`, `postcss.config.mjs`, `vitest.config.ts`
- Modify: `package.json`, `.gitignore` (add `.next`; CLAUDE.md protects it, so say so to the owner), `vercel.json`, `CLAUDE.md` (describe the new stack)

**Interfaces:**
- Produces: scripts `dev`, `build`, `test` (`vitest run`), `typecheck` (`tsc --noEmit`); import alias `@/*` to the root.

- [ ] Copy the images worth keeping from `src/Assets/` (company logos, `myImg.png`, `Projects/*`) to `public/images/`.
- [ ] Replace dependencies with the Tech Stack versions; `vercel.json` becomes `{"framework": "nextjs"}`.
- [ ] Add `redirects()` to `next.config.ts`: `/project` to `/work`, `/chat` to `/#ask`.
- [ ] Add a rewrite from `/v1/:path*` to `/v1/index.html` (existing files under `public/v1/` are served first).
- [ ] Run `npm install && npm run typecheck && npm run build`. Expected: all exit 0.
- [ ] Commit: `build: replace CRA with Next.js app`

### Task 2: Design tokens, header and footer

**Files:**
- Create: `lib/chapters.ts`, `components/Header.tsx`, `components/Footer.tsx`, `tests/chapters.test.ts`
- Modify: `app/globals.css`, `app/layout.tsx`

**Interfaces:**
- Produces: `type ChapterId = "see"|"know"|"act"|"check"|"rules"`; `CHAPTERS: readonly {id: ChapterId; name: string; question: string}[]`; CSS variables `--bg --fg --muted --accent --chapter-see … --chapter-rules`.

- [ ] Write the test:
```ts
expect(CHAPTERS.map(c => c.id)).toEqual(["see","know","act","check","rules"]);
expect(CHAPTERS[4].name).toBe("Answer to rules");
```
- [ ] Run `npm test`. Expected: FAIL, module not found.
- [ ] Implement `lib/chapters.ts`. Run `npm test`. Expected: PASS.
- [ ] Take colours and fonts from the chosen prototype's `<style>` into `@theme` in `globals.css`; load fonts with `next/font/google`.
- [ ] Header links: Work, Research, Experience, About, Resume, Contact. They wrap on narrow screens (no hamburger script).
- [ ] Research is a phase 2 page: `app/research/page.tsx` lists the IEEE TAI paper and MIGARS 2024 from the current `Projects.js`.
- [ ] Run `npm run build`. Expected: exit 0. Commit: `feat: design tokens and site chrome`

### Task 3: Project content model

**Files:**
- Create: `lib/projects.ts`, `content/projects/zero-bluff-rag.mdx`, `tests/projects.test.ts`, `tests/fixtures/bad/broken.mdx`

**Interfaces:**
- Consumes: `ChapterId`
- Produces:
```ts
type Project = { slug: string; title: string; chapter: ChapterId; hook: string; problem: string;
  results: { value: string; label: string }[]; stack: string[];
  links: { repo?: string; paper?: string; demo?: string; deck?: string };
  role?: string; featured: boolean; body: string };
getProjects(dir?: string): Project[]            // chapter order, then title
getProject(slug: string, dir?: string): Project | undefined
```

- [ ] Write the tests:
```ts
expect(getProject("zero-bluff-rag")?.chapter).toBe("know");
expect(getProject("nope")).toBeUndefined();
expect(() => getProjects("tests/fixtures/bad")).toThrow(/broken\.mdx/);
```
The fixture has `chapter: knwo`.
- [ ] Run `npm test`. Expected: FAIL.
- [ ] Implement with gray-matter and a strict zod schema; the slug is the file name.
- [ ] Write the sample file: hook "A 0.6B model that answers only when the evidence supports it"; results "42.8 → 58.9" (balanced accuracy) and "97.3%" (abstention on HotpotQA). Write problem and body from the ZERO-BLUFF-RAG repo only (add the repo to the session); `role` from the final deck's Contributions slide: reward design and novelty, hyperparameter setup, R1 GRPO experiment, validation and results. `prototypes/case-study.html` has the drafted text.
- [ ] Run `npm test`. Expected: PASS. Commit: `feat: project content model`

### Task 4: Case-study page

**Files:**
- Create: `app/work/[slug]/page.tsx`, `app/work/page.tsx`, `app/not-found.tsx`, `components/CaseStudy.tsx`, `tests/case-study.test.tsx`

**Interfaces:**
- Consumes: `getProjects`, `getProject`, `CHAPTERS`
- Produces: `<CaseStudy project={Project} />`

- [ ] Add `@testing-library/react` and `jsdom` as dev dependencies. Test that a project without `role` renders no "Your role and team" heading, and that the chapter question is shown.
- [ ] Run `npm test`. Expected: FAIL.
- [ ] Implement in the spec's section order; body via `next-mdx-remote/rsc`. The route uses `generateStaticParams`, sets `dynamicParams = false`, and calls `notFound()`.
- [ ] `/work` is a plain list grouped by chapter (the grid and filters are phase 2).
- [ ] Run `npm test && npm run build`. Expected: PASS; `/work/zero-bluff-rag` pre-rendered. Commit: `feat: case-study page`

### Task 5: Home, Experience, About, Contact

**Files:**
- Create: `content/experience.ts`, `app/experience/page.tsx`, `app/about/page.tsx`, `app/contact/page.tsx`, `tests/experience.test.ts`
- Modify: `app/page.tsx`

**Interfaces:**
- Produces: `EXPERIENCE: {role: string; company: string; start: string; end?: string; location: string; points: string[]; stack: string[]}[]`, newest first, dates as `YYYY-MM`.

- [ ] Test: `start` values are in descending order and the first entry is `Teaching Assistant`. Run; expected FAIL.
- [ ] Move the five roles from `git show main:src/components/Experience/Experience.js` with the same wording. One change: The Real Brokerage point reads "increased retrieval accuracy by 11%". The resume PDF still says latency; ask the owner for an updated PDF.
- [ ] Home: headline, sub-line, 3 results ("97.3%" abstention on HotpotQA, "31.83 dB" PSNR, "2nd of 9,000+" Flipkart Grid), featured projects, static hero (3D is phase 3).
- [ ] About: the plan doc's "About, opening" paragraph minus anything awaiting clearance; leave the personal "why" out until the owner writes it.
- [ ] About, "Beyond the work": 3 or 4 traits or interests in the owner's words. Ask for them; the section is absent until then.
- [ ] Resume (`app/resume/page.tsx`): page images of `public/Resume_DakshiGoel.pdf` in `public/images/`, plus a download link to the PDF.
- [ ] Home ends with a `#ask` section introducing Dakshi AI; the working chat and the panel on every page are phase 4, so say "coming soon" until then.
- [ ] Contact: a link to Resume, dakshi22@umd.edu, GitHub `dakshigoel22`, LinkedIn `/in/dakshi-iit/`.
- [ ] Run `npm test && npm run typecheck && npm run build`. Expected: all pass. Commit: `feat: core pages`

### Task 6: Before and after page

**Files:**
- Create: `app/before-and-after/page.tsx`, `content/evolution.ts`, `tests/evolution.test.ts`, `public/images/v1.gif`, `public/images/v1-home.png`
- Modify: `components/Footer.tsx` (link to the page)

**Interfaces:**
- Produces: `CHANGES: { aspect: string; before: string; after: string }[]`

- [ ] Test: `CHANGES.map(c => c.aspect)` equals `["Headline","Home page","Organisation","Projects","Technology"]`. Run; expected FAIL.
- [ ] Rows: headline ("AI Engineer / ML Researcher" to the new headline); home (split face hero to particle story); organisation (research and recent works to five chapters); projects (10 cards to a case study each, with the count that actually ships); technology (Create React App to Next.js).
- [ ] Show `v1-home.png` with a "Play" button that swaps in the GIF, and an "Open the old site" link to `/v1`. The new site's recording is added in phase 6.
- [ ] Run `npm test && npm run build`. Expected: pass. Commit: `feat: before and after page`

### Task 7: Verify the Review Focus and share the preview

- [ ] Run `npm run build && npx next start`. With Playwright at 360px and 1280px, visit every page: `scrollWidth <= innerWidth`, no console errors.
- [ ] Load `/v1` and `/v1/experience` directly: both show the old site.
- [ ] Check `/work/nope` returns 404 and the three old links redirect.
- [ ] Push the branch; give the owner the Vercel preview link and 2 or 3 things to look at.
