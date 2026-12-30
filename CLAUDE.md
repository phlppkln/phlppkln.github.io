# CLAUDE.md

## Commands

Standard pnpm scripts (see `package.json`). No test suite or lint script exists. `pnpm design:check` (after `pnpm build`) runs the Impeccable anti-pattern detector; `.github/workflows/ci.yml` runs it on every PR into `main`. `dist/` is a plain static folder deployable anywhere; this repo specifically deploys to GitHub Pages via `.github/workflows/deploy.yml` (build → `actions/upload-pages-artifact` → `actions/deploy-pages`), as a user site at the root (https://phlppkln.github.io/), so `vite.config.ts` sets `base: "/"`.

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

The Timeline section auto-hides (including its nav link) while `timeline` in `src/data/timeline.ts` is empty — this is intentional so the page stays shareable before entries are filled in. That file has the entry shape and commented-out examples ready to uncomment.

Styling: a single stylesheet with design tokens at `src/styles.css` (colors, radius, page width, fonts); component-specific styles live in each component's `<style scoped>` block. Colors intentionally match the main `portfolio` project (primary `#0a6b64`, accent `#c4443e`); fonts are Schibsted Grotesk + Atkinson Hyperlegible Next. A print stylesheet forces all project cards open and hides the nav so "Print → Save as PDF" produces a complete document for job applications — keep that behavior in mind when changing card expand/collapse logic.

## Working rules

- **One page.** No case-study subpages; depth lives in the expandable cards.
- **Print must stay complete.** Collapsed content stays in the DOM so it can be printed.
- **Site copy:** natural, professional first person, without em dashes. Don't rephrase factual claims without asking.
- **Never invent content:** no made-up figures, testimonials, logos or screenshots. Figures need a source.
- **Project `reflection` texts** are written by Philipp, never generated. Leave them empty until then.
- **Skill order is deliberate:** research and design first, tools and languages last.
- **Accessibility:** WCAG 2.2 AA, including keyboard focus, reduced motion, alt text and both themes.
- **This repo is public.** Keep strategy and private notes out of it, including this file and `PRODUCT.md`. Local-only instructions go in `CLAUDE.local.md`, which is ignored.
