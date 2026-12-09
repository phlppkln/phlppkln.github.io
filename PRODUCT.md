# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Hiring managers, recruiters, and interviewing engineers or designers evaluating Philipp Klein for **Frontend Engineer and Design Engineer roles, weighted equally**, mostly in Vienna or remote. They arrive from an application, CV, LinkedIn, or GitHub link. They scan in seconds for role fit and stack, then open project cards to judge depth. Some print the page or save it as a PDF for an application file.

## Product Purpose

A one-page personal portfolio at https://phlppkln.github.io/ whose job is to get Philipp shortlisted. Success means a reader can tell from the first viewport who he is, which roles he fits, and how to contact him, and can check his depth in research, design, engineering, and information visualization in the project details without leaving the page.

## Positioning

"I design and build interfaces that are honest about what the data, or the machine, can and cannot tell you, to help you make informed decisions."

Confirmed 2026-12-09. It combines the 2026-11-22 positioning line with the site's earlier framing. **This line does not appear in the site copy yet.** The current about text still says "interactive systems that help people make informed decisions through data, learning, and self-reflection". Changing site copy to this line is a copy change and needs the user's explicit go-ahead.

The evidence behind it: HCI research methods (study design, user studies), shipped production frontends, and information visualization, all shown by OSA, the master's thesis, and MONICET.

## Operating Context

- Read on desktop during screening and on phones from shared links. Light and dark themes follow the system setting, and there is a manual toggle.
- Print → Save as PDF is a real use (application packets). On paper, all project and playground cards print open, all timeline tabs print in sequence, the nav is hidden, contact details print in the intro, and ink is always light-theme.
- Shared as a URL with an OpenGraph/Twitter preview (`public/og-image.png`), plus `sitemap.xml` and `robots.txt`.
- Deployed as a GitHub Pages user site at the root via `.github/workflows/deploy.yml`. The build pre-renders static HTML (`scripts/prerender.mjs`).

## Capabilities and Constraints

- One page with sections in this order: Intro (hero + about), Skills, Timeline (Career / Education / Personal tabs; the section and its nav link hide automatically when empty), Projects (expandable cards, collapsed by default, plus a Playground card for unfinished pet projects).
- **Binding:** stays one page, dense and scannable. No case-study subpages. Depth lives in the expandable cards.
- **Binding:** Print → Save as PDF must produce a complete application document. Any expand/collapse change must keep content in the DOM and printable.
- **Binding:** all copy lives in `src/data/` (`profile.ts`, `skills.ts`, `timeline.ts`, `projects.ts`, `playground.ts`), never inline in `.vue` files.
- Existing stack: Vue 3 + TypeScript + Vite, pnpm, SSR pre-render at build time. There is currently no UI/CSS framework or animation library. That is the current state, not a binding rule.
- Project card anatomy: `summary` (at most two sentences, what a recruiter reads before expanding), `context`, `contribution`, `outcome`, optional `reflection`, research/design/tech stacks, links, figures, `note`.
- Open: project `reflection` fields are unwritten. They must be written by Philipp in his own voice and never generated.
- Open: the site's role title is "Frontend Engineer". Whether the title or metadata should also signal Design Engineer is undecided.

## Brand Commitments

- Name: Philipp Klein. Location: Vienna, Austria. Domain: phlppkln.github.io.
- Voice: natural, professional first person, no em dashes (set in commit 3ce9f59). Copy semantics were deliberately restored in commit 53efbfa: do not rephrase factual claims without asking.
- Skills are ordered on purpose: judgement first (Research & evaluation, Design), syntax last (Interface engineering, Data & visualization).

## Evidence on Hand

- **condignum Security Management Platform** (2024–present): text only. It is a commercial product, so there are **no screenshots, customer details, or metrics, and none may be added or fabricated**.
- **Online Self Assessment, TU Wien** (2020–2024): 1,600+ participants in the first official release; 670 study places per year; 1,352 ranking-test registrations (sourced link in `projects.ts`); user study with n=28. Screenshot: `public/img/projects/osa/sortieren_mit_system.png`. The platform itself is not publicly accessible.
- **Reimagining Design** (master's thesis, 2021–2023): Different Brilliant award at IConCMT 2023; think-aloud study with n=8. Diagram: `public/img/projects/reimagining-design/miro_va_system_updated.jpg`. Links: TU Wien repository, GitHub `dig-deeper-v1`.
- **MONICET** (Playground): live at https://phlppkln.github.io/monicet/; 8,455 trips and 29,400 sightings around the Azores, 2009–2020. Its guiding principle, "The +1037% that wasn't", lives in the external ideation sketchbook (`monicet/CONTEXT.md`), not in this repo.
- Timeline entries in `src/data/timeline.ts` (career, education, personal: CoderDojo mentoring, cycling trips with distances and ascent, agriculture and viticulture certificates).
- Absent, and must not be fabricated: testimonials, client logos, a portrait photo, condignum metrics or visuals, a public OSA demo.

## Product Principles

1. **Scannable in seconds, verifiable in depth.** The first viewport answers who, which role, and how to contact. Detail sits one click down, on the same page.
2. **Practise the honesty the positioning claims.** Every figure is sourced, limits and uncertainty are stated, nothing is inflated. The page itself is evidence for the positioning.
3. **Judgement before syntax.** Research and design thinking lead. Stack keywords stay findable within seconds.
4. **Paper is a first-class output.** Whatever is on screen must survive print-to-PDF complete.
5. **Real artifacts over decoration.** Show actual work (screenshots, diagrams, live demos) where allowed, and state absences instead of filling them.

## Accessibility & Inclusion

WCAG 2.2 AA is required. Already present: skip link, `:focus-visible` styles, `prefers-reduced-motion` handling, purposeful alt text and captions (`ProjectImage` convention), and light/dark themes with light ink in print.
