# AGENTS.md

Instructions for coding agents. `CLAUDE.md` only imports this file.

This repo is the source of https://phlppkln.github.io/, the one-page portfolio of Philipp Klein. Its readers are people who scan the page and software that parses it.

**Where to look:** `PRODUCT.md` for purpose and principles, `DESIGN.md` for visual and writing rules, `src/data/` for all copy, `README.md` for setup.

## Commands

Standard pnpm scripts (see `package.json`). No test suite or lint script exists; `pnpm build` type-checks and fails when a content rule is broken (`contentProblems` in `src/machine-readable.ts`). `pnpm design:check` (after `pnpm build`) runs the Impeccable anti-pattern detector; `.github/workflows/ci.yml` runs it on every PR into `main`. `dist/` is a plain static folder deployable anywhere; this repo specifically deploys to GitHub Pages via `.github/workflows/deploy.yml` (build → `actions/upload-pages-artifact` → `actions/deploy-pages`), as a user site at the root (https://phlppkln.github.io/), so `vite.config.ts` sets `base: "/"`.

## Architecture

Minimal one-page portfolio: vanilla Vue 3 + TypeScript on Vite, no UI/CSS framework, no animation library. Single-page app (`src/App.vue`) composed of section components rendered in order: `IntroSection` (hero + about prose), `SkillsSection`, `TimelineSection`, `ProjectsSection`. Nav highlighting for the current section is driven by `src/composables/useActiveSection.ts`.

**Content is separated from components** — all copy lives in `src/data/`, not inline in `.vue` files:

| File | Contains |
|---|---|
| `src/data/profile.ts` | name, role, pitch, about paragraphs, contact links |
| `src/data/skills.ts` | skill groups, in a deliberate order |
| `src/data/timeline.ts` | timeline entries (one line each) |
| `src/data/projects.ts` | project cards: collapsed summary + expanded details |
| `src/data/playground.ts` | unfinished pet projects, listed in the collapsible "Playground" card under the project cards |

**Machine-readable output is generated.** `src/machine-readable.ts` turns `src/data/` into JSON-LD and `dist/llms.txt`; `scripts/prerender.mjs` writes both, plus the pre-rendered HTML. A new field in `src/data/` that shows on the page must also be added there. Because of the pre-rendering, components must not touch `window` or `document` outside `onMounted` or event handlers.

**Project ids are public URLs.** `/#osa` scrolls to that card and opens it (`ProjectsSection.vue`). Don't rename ids, and don't reuse a section id.

The Timeline section auto-hides (including its nav link) while `timeline` in `src/data/timeline.ts` is empty — this is intentional so the page stays shareable before entries are filled in.

Styling: a single stylesheet with design tokens at `src/styles.css` (colors, radius, page width, fonts); component-specific styles live in each component's `<style scoped>` block. Colors are documented in `DESIGN.md` (teal accent, coral only in the hero mark); fonts are Schibsted Grotesk + Atkinson Hyperlegible Next. A print stylesheet forces all project cards open and hides the nav so "Print → Save as PDF" produces a complete document for job applications — keep that behavior in mind when changing card expand/collapse logic.

## Working rules

- **One page.** No case-study subpages; depth lives in the expandable cards.
- **Print must stay complete.** Collapsed content stays in the DOM so it can be printed.
- **Site copy:** natural, professional first person, without em dashes. Don't rephrase factual claims without asking.
- **Never invent content:** no made-up figures, testimonials, logos or screenshots. Figures need a source.
- **Project `reflection` texts** are written by Philipp, never generated. Leave them empty until then.
- **Readable as plain text.** Separate adjacent values with block elements or list items, not CSS gaps alone: neighbouring spans run together when the text is extracted.
- **Skill order is deliberate:** research and design first, tools and languages last.
- **Accessibility:** WCAG 2.2 AA, including keyboard focus, reduced motion, alt text and both themes.
- **This repo is public.** Keep strategy and private notes out of it, including this file and `PRODUCT.md`. Local-only instructions go in `CLAUDE.local.md`, which is ignored.
