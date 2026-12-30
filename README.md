# phlppkln.github.io

Personal portfolio of Philipp Klein, Frontend & Design Engineer in Vienna.

**Live: [phlppkln.github.io](https://phlppkln.github.io/)**

A single page, built to be scanned in seconds and read in depth where it matters, by people
and by the AI tools they use. Project cards expand in place, light and dark themes follow
the system setting, and printing the page produces a complete document.

Built with Vue 3, TypeScript and Vite. Vue is the only runtime dependency: no UI framework,
CSS framework or animation library.

## Development

CI builds with Node 22 and pnpm 10.

```bash
pnpm install
pnpm dev           # dev server
pnpm build         # type-check, build and pre-render to dist/
pnpm preview       # serve the production build
pnpm typecheck     # vue-tsc only
pnpm design:check  # Impeccable design check, run after pnpm build
```

`pnpm build` also renders the app to HTML and writes it into `dist/index.html`
(`scripts/prerender.mjs`), so the content is there before JavaScript loads. Components
therefore have to render without browser APIs: keep `window` and `document` inside
`onMounted` or event handlers.

## Editing content

Page copy lives in `src/data/`, separate from the components:

| File            | Contains                                                              |
| --------------- | --------------------------------------------------------------------- |
| `profile.ts`    | name, role, location, positioning, about text, contact links, CV link |
| `skills.ts`     | skill groups, in a deliberate order                                   |
| `timeline.ts`   | career, education and personal milestones, shown as tabs              |
| `projects.ts`   | project cards: summary when collapsed, details when expanded          |
| `playground.ts` | unfinished side projects in the Playground card                       |

- **CV:** replace `public/data/Philipp_Klein_CV.pdf` and keep the file name.
- **Project images:** put them in `public/img/projects/<project>/` and reference them in
  `projects.ts` with alt text and pixel dimensions.
- **Empty sections:** the timeline and its nav link are hidden while `timeline` is empty. A
  project's reflection is hidden until it is written.
- **Page title and link previews:** these are in `index.html`. The build fails if the name,
  role or positioning there no longer matches `profile.ts`.
- **Links to a project:** `/#<project id>`, for example
  [/#osa](https://phlppkln.github.io/#osa), opens that card.

## One source, several readers

All of these are built from `src/data/`, so they say the same thing:

| Reader                       | Gets                                                       |
| ---------------------------- | ---------------------------------------------------------- |
| People                       | the page, its two themes and a complete printout           |
| Assistive technology         | landmarks, headings, labelled controls and alt text        |
| Search engines and AI tools  | pre-rendered HTML, JSON-LD and a text version, `/llms.txt` |

`src/machine-readable.ts` generates the last row. Coding agents start at
[AGENTS.md](AGENTS.md).

## Design

Design tokens (colors, fonts, radius, page width, motion) are in `src/styles.css`. Component styles are
in each component's `<style scoped>` block. [DESIGN.md](DESIGN.md) describes the visual
system and writing rules, and [PRODUCT.md](PRODUCT.md) the purpose and principles of the page.

When changing how cards or tabs open and close, check the print preview: collapsed content
stays in the DOM so that it can be printed.

## Deployment

Every push to `main` builds the site and deploys it to GitHub Pages. Pull requests into
`main` run the build and the design check. Dependabot opens dependency updates monthly.
