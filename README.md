# phlppkln.github.io

Personal portfolio of Philipp Klein, Frontend & Design Engineer in Vienna.

**Live: [phlppkln.github.io](https://phlppkln.github.io/)**

A single page, built to be scanned in seconds and read in depth where it matters, by people
and by the AI tools they use. Project cards expand in place, light and dark themes follow
the system setting, and printing the page produces a complete document.

Built with Vue, TypeScript and Vite, deliberately without a UI framework, CSS framework or
animation library.

## Development

The Node and pnpm versions used for deployment are in
[deploy.yml](.github/workflows/deploy.yml).

```bash
pnpm install
pnpm dev           # dev server
pnpm build         # check types, docs and content, then build to dist/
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

| File                     | For                             |
| ------------------------ | ------------------------------- |
| `src/data/profile.ts`    | introduction, contact and CV    |
| `src/data/skills.ts`     | skills, in a deliberate order   |
| `src/data/timeline.ts`   | career, education and personal  |
| `src/data/projects.ts`   | project cards                   |
| `src/data/playground.ts` | unfinished side projects        |

The types in each file explain their fields.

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

`src/machine-readable.ts` generates the JSON-LD and the text version. Coding agents start at
[AGENTS.md](AGENTS.md).

Descriptions go stale, so the docs here stick to intent and constraints, and the build checks
the facts they do state: file names, commands, design tokens and text contrast.

## Design

Design tokens are in `src/styles.css`, component styles in each component. [DESIGN.md](DESIGN.md)
explains the visual and writing rules, [PRODUCT.md](PRODUCT.md) the purpose of the page.

When changing how cards or tabs open and close, check the print preview: collapsed content
stays in the DOM so that it can be printed.

## Deployment

A push to `main` deploys to GitHub Pages. Pull requests run the same build plus the design
check. Details are in [.github/workflows/](.github/workflows/).
