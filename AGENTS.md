# AGENTS.md

Instructions for coding agents. `CLAUDE.md` only imports this file.

Source of https://phlppkln.github.io/, the one-page portfolio of Philipp Klein. Its readers are people who scan the page and software that parses it.

This file covers intent, constraints and rejected options. For what exists right now, read the code: if a description and the code disagree, the code is right and the description needs fixing.

## Where to look

- `src/data/`: all page copy, with typed and commented fields
- `src/App.vue`: the page shell and section order
- `src/styles.css`: design tokens; component styles are scoped in each component
- `src/machine-readable.ts`: JSON-LD and `/llms.txt`, plus the content rules
- `package.json` and `.github/workflows/`: commands, CI and deployment
- `PRODUCT.md`: purpose and principles. `DESIGN.md`: visual and writing rules

## What checks your work

`pnpm build` is the main check; there is no test suite. It fails on:

- type errors, including a project, profile, timeline or playground field that `src/machine-readable.ts` does not handle
- broken content rules (`contentProblems` in `src/machine-readable.ts`)
- docs that name missing files or scripts, design tokens that differ from the CSS, or text contrast below AA (`scripts/check-docs.mjs`)

Then run `pnpm design:check`. Nothing checks print or layout, so look at those yourself.

## Constraints

- **One page.** Depth lives in the expandable cards.
- **Print must stay complete.** Philipp sends the page as a PDF with job applications. Collapsed content stays in the DOM.
- **The page is pre-rendered.** Use `window` and `document` only in `onMounted` or event handlers.
- **Project ids are public URLs.** `/#osa` opens that card, so don't rename ids.
- **Readable as plain text.** Separate adjacent values with block elements or list items, not CSS gaps alone: neighbouring spans run together when the text is extracted.
- **No UI framework, CSS framework or animation library.**
- **Accessibility:** WCAG 2.2 AA, including keyboard focus, reduced motion, alt text and both themes.
- **This repo is public.** Keep strategy and private notes out of it. Local-only instructions go in `CLAUDE.local.md`, which is ignored.

## Content

- **Site copy:** natural, professional first person, without em dashes. Don't rephrase factual claims without asking.
- **Never invent content:** no made-up figures, testimonials, logos or screenshots. Figures need a source.
- **Project `reflection` texts** are written by Philipp, never generated. Leave them empty until then.
- **Skill order is deliberate:** research and design first, tools and languages last.

## Rejected options

- **Case-study subpages:** depth lives in the expandable cards instead.
- **A hand-written version for AI tools:** it would drift from the page. Generate it from `src/data/`.
- **Naming Philipp as author of the projects in JSON-LD:** most were team efforts, so it would overstate the role.
- **Unmounting collapsed cards or tabs:** they would be missing from the printout.

## Writing docs and comments

Text that repeats the code goes stale, and the next agent will trust it.

- Write down why, what must stay true and what was rejected. Leave out what a reader can see in the code: lists of components, values, counts, current state.
- If a fact has to be stated, let a type, a generator or a check keep it true.
- When you change behavior, search the docs and comments for claims about it.
