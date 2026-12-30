---
name: Philipp Klein Portfolio
description: Warm Nordic Daylight — calm, exact, quietly playful one-page portfolio with light and twilight themes.
colors:
  oceanic-teal: "#0c726c"
  oceanic-teal-deep: "#085752"
  oceanic-teal-soft: "rgb(12 114 108 / 0.08)"
  warm-coral: "#c95438"
  alabaster-paper: "#fafaf8"
  crisp-surface: "#ffffff"
  sunken-mist: "#eff2f5"
  deep-slate-ink: "#18222c"
  slate-muted: "#4a5868"
  slate-faint: "#5a6878"
  hairline-mist: "#e5e9ee"
  hairline-slate: "#cfd6df"
  seafoam-teal: "#4ec4b8"
  seafoam-teal-hover: "#7ad6cc"
  seafoam-teal-soft: "rgb(78 196 184 / 0.12)"
  warm-coral-twilight: "#e8846b"
  twilight-paper: "#11161d"
  twilight-surface: "#171e27"
  twilight-sunken: "#202935"
  twilight-ink: "#edf2f7"
  twilight-muted: "#9fb0c2"
  twilight-faint: "#8fa1b5"
  twilight-line: "#273240"
  twilight-line-strong: "#364456"
typography:
  display:
    fontFamily: "Schibsted Grotesk, Atkinson Hyperlegible Next, system-ui, -apple-system, sans-serif"
    fontSize: "clamp(1.9rem, 1.4rem + 2vw, 2.7rem)"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.015em"
  headline:
    fontFamily: "Schibsted Grotesk, Atkinson Hyperlegible Next, system-ui, -apple-system, sans-serif"
    fontSize: "clamp(1.55rem, 1.25rem + 1.2vw, 1.95rem)"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.022em"
  title:
    fontFamily: "Schibsted Grotesk, Atkinson Hyperlegible Next, system-ui, -apple-system, sans-serif"
    fontSize: "1.22rem"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "-0.018em"
  body:
    fontFamily: "Atkinson Hyperlegible Next, system-ui, -apple-system, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.75
    letterSpacing: "-0.004em"
  label:
    fontFamily: "Schibsted Grotesk, Atkinson Hyperlegible Next, system-ui, -apple-system, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0.005em"
rounded:
  sm: "0.45rem"
  lg: "0.85rem"
  pill: "999px"
spacing:
  card-gap: "0.75rem"
  card-pad: "1.5rem"
  page-padding: "1.75rem"
  group-gap: "2rem"
  section-y: "3.75rem"
components:
  icon-button:
    textColor: "{colors.slate-muted}"
    rounded: "{rounded.pill}"
    width: "2.25rem"
    height: "2.25rem"
  icon-button-hover:
    backgroundColor: "{colors.oceanic-teal-soft}"
    textColor: "{colors.oceanic-teal}"
  chip-tag:
    backgroundColor: "{colors.sunken-mist}"
    textColor: "{colors.slate-muted}"
    rounded: "{rounded.pill}"
    padding: "0.2rem 0.65rem"
  chip-focus:
    backgroundColor: "{colors.sunken-mist}"
    textColor: "{colors.slate-muted}"
    rounded: "{rounded.pill}"
    padding: "0.28rem 0.72rem"
  tab-pill:
    textColor: "{colors.slate-muted}"
    rounded: "{rounded.pill}"
    padding: "0.4rem 0.95rem"
  tab-pill-active:
    backgroundColor: "{colors.crisp-surface}"
    textColor: "{colors.deep-slate-ink}"
    rounded: "{rounded.pill}"
    padding: "0.4rem 0.95rem"
  project-card:
    backgroundColor: "{colors.crisp-surface}"
    textColor: "{colors.deep-slate-ink}"
    rounded: "{rounded.lg}"
    padding: "1.5rem"
  nav-topbar:
    backgroundColor: "{colors.alabaster-paper}"
    textColor: "{colors.slate-muted}"
    padding: "0.6rem 1.75rem"
---

# Design System: Philipp Klein Portfolio

## Overview

**Creative North Star: "Warm Nordic Daylight"**

Warm Nordic Daylight pairs a clean alabaster ground with crisp white surfaces, deep slate ink, and a single oceanic teal accent. The tone is calm, exact, and quietly playful: chart-like hairlines, disciplined spacing, and typographic restraint carry the work, while a single figurative wink — the cyclist riding the scroll-driven hero ridge — gives the page its human pulse. In dark mode, the palette shifts to a calm twilight slate without losing contrast or warmth, and print always resolves back to pure white paper with light-theme ink.

Everything on the surface is refined and restrained. Quiet surfaces, hairline ticks, soft pills, and interaction-driven motion keep the interface out of the way of the evidence. Heavy borders, loud saturated fills, and noisy visual chrome are explicitly rejected; Warm Coral is never allowed to spill out of the hero mark into general UI controls.

**Key Characteristics:**
- Clean warm-alabaster paper (`#fafaf8`) paired with crisp white cards (`#ffffff`) and sunken mist tracks (`#eff2f5`)
- Single functional accent in Oceanic Teal (`#0c726c`), with Warm Coral (`#c95438`) strictly reserved for the hero mark disc and cyclist
- Chart-inspired hairline geometry: 1px structural rules, 18×18 section marks, and a pure-function scroll-driven SVG stage profile
- Flat at rest, lifted on state: hairline borders separate surfaces while whisper-soft shadows respond only to hover, activation, or pinning
- Print-first discipline: all ink pairs meet WCAG 2.2 AA (≥5.4:1 light, ≥6.3:1 dark) and print resolves to light ink with every disclosure open

## Colors

An airy neutral foundation of warm alabaster and deep slate anchors a single oceanic teal accent, paired with a twilight dark theme that follows the OS preference unless toggled manually.

### Primary
- **Oceanic Teal** (`#0c726c`, dark **Seafoam Teal** `#4ec4b8`): Interactive links, active navigation underlines, role title, expanded card border, section-mark accent strokes, focus rings, and the travelled portion of the hero ridge.
- **Oceanic Teal Deep** (`#085752`, dark **Seafoam Teal Hover** `#7ad6cc`): Hover state for text links and project card expansion hints.
- **Oceanic Teal Soft** (`rgb(12 114 108 / 0.08)`, dark `rgb(78 196 184 / 0.12)`): Hover wash behind circular icon buttons (contact links and theme toggle).

### Secondary
- **Warm Coral** (`#c95438`, dark **Warm Coral Twilight** `#e8846b`): Reserved exclusively for the hero mark's focal disc, finish ring, and cyclist figure. Never used on buttons, badges, links, or cards.

### Neutral
- **Alabaster Paper** (`#fafaf8`, dark **Twilight Paper** `#11161d`): Primary page ground, sticky topbar, and pinned hero ridge backing so header and ridge read as one opaque band.
- **Crisp Surface** (`#ffffff`, dark **Twilight Surface** `#171e27`): Project card ground, active segmented tab pill, and skip link background.
- **Sunken Mist** (`#eff2f5`, dark **Twilight Sunken** `#202935`): Recessed ground for focus pills, project tags, segmented tab tracks, timeline row hover wash, and image figure frames.
- **Deep Slate Ink** (`#18222c`, dark **Twilight Ink** `#edf2f7`): Primary body copy, headings, active tab labels, and the hero cyclist's bicycle frame.
- **Slate Muted** (`#4a5868`, dark **Twilight Muted** `#9fb0c2`): Subtitles, navigation links at rest, skill items, pill text, icon buttons at rest, and unvisited hero reeds.
- **Slate Faint** (`#5a6878`, dark **Twilight Faint** `#8fa1b5`): Dates, metadata, figure captions, footer credits, card notes, and section mark base strokes.
- **Hairline Mist** (`#e5e9ee`, dark **Twilight Line** `#273240`): Section dividers, card borders at rest, focus-pill borders, and inner card rule lines.
- **Hairline Slate** (`#cfd6df`, dark **Twilight Line Strong** `#364456`): Emphasized card borders on hover/open, dashed playground border, list-item hairline ticks, and the hero baseline.

### Named Rules
**The Coral Quarantine Rule.** Warm Coral (`#c95438` / `#e8846b`) belongs solely to the hero mark's disc and cyclist. Every other accent touch on the page uses Oceanic Teal (`#0c726c` / `#4ec4b8`).

**The Contrast Floor Rule.** Every ink-on-surface pair must maintain WCAG 2.2 AA contrast (currently ≥5.4:1 in light mode and ≥6.3:1 in dark mode), and print media always forces light ink on `#ffffff` paper regardless of the active screen theme.

## Typography

**Display Font:** Schibsted Grotesk (with Atkinson Hyperlegible Next, system-ui, -apple-system, sans-serif fallback)
**Body Font:** Atkinson Hyperlegible Next (with system-ui, -apple-system, sans-serif fallback)

**Character:** Editorial clarity with a legibility focus. Schibsted Grotesk, drawn for a news publisher, gives names, headings, dates, and chart labels a firm, compact voice with tight negative tracking, while Atkinson Hyperlegible Next, designed to keep similar letterforms distinct, carries dense case-study prose with generous line height.

### Hierarchy
- **Display** (`600`, `clamp(1.9rem, 1.4rem + 2vw, 2.7rem)`, line-height `1.2`, letter-spacing `-0.015em`): Page name (`h1`) in the intro, kept a clear step above section headings.
- **Headline** (`600`, `clamp(1.55rem, 1.25rem + 1.2vw, 1.95rem)`, line-height `1.2`, letter-spacing `-0.022em`): Major section headings (`h2`), paired inline with an `0.78em` geometric `SectionMark`.
- **Title** (`600`, `1.22rem` for project cards / `1.075rem` for skill groups, line-height `1.3`, letter-spacing `-0.018em` / `-0.015em`): Project card titles and subsection headings (`h3`). Role subtitle uses `clamp(1.15rem, 1rem + 0.6vw, 1.4rem)` at weight `500` in Oceanic Teal.
- **Body** (`400`, `1rem` base / `1.0125rem` intro prose / `0.925rem`–`0.95rem` card copy, line-height `1.75`–`1.8`, letter-spacing `-0.004em`): Narrative copy, constrained to `64ch` in the intro and `66ch`–`70ch` inside project cards.
- **Label** (`500`–`600`, `0.76rem`–`0.85rem`, sentence-case for card subheadings and pills; `0.75rem` uppercase with `0.08em` tracking for pinned ridge axis labels): Metadata, dates, pills, tabs, and navigation links.

### Named Rules
**The Calm Sentence-Case Rule.** Card subheadings, tabs, pills, and metadata use sentence case rather than shouting all-caps. Uppercase tracking (`0.08em` to `0.11em`) is reserved for chart-axis labels under the pinned hero ridge and the quiet playground kicker.

**The Reading Measure Rule.** Prose never spans the full column unchecked: intro paragraphs cap at `64ch`, card summaries at `66ch`, and expanded project body copy and captions at `70ch`.

## Writing

The page has two kinds of readers. People scan by size, color and spacing; search engines, AI assistants and screen readers get the words, their order and the markup. Copy and structure have to work for both, from one source.

- **Lead with the point.** The first sentence of a summary says what the thing is and who it is for.
- **Card summary:** two sentences and 60 words at most, true and useful without opening the card. The build enforces the word limit.
- **Paragraphs:** one idea each. When a paragraph lists steps or features, use a list.
- **Self-contained sentences.** Name the project or study instead of opening a paragraph with "it" or "this", because sentences get quoted alone.
- **Numbers carry their meaning:** unit, period and what was counted. Say when data is missing or not public.
- **Alt text** says what the figure shows; the **caption** says what it demonstrates.
- **Voice:** natural, professional first person, no em dashes. The build rejects em dashes in `src/data/`.

### Named Rules
**The Unstyled Test.** Read the page as plain text. If the order, priority or meaning is lost, only the styling was carrying it. Fix the markup or the wording.

**The No Second Version Rule.** Text for machines is generated from `src/data/` and never says more than the page does.

## Layout

The page is a single centered reading column capped at `48rem` (`--page-width`) with `1.75rem` horizontal gutters (`--page-padding`). Sections stack vertically with `3.75rem` top and bottom padding separated by a single `1px` `Hairline Mist` bottom rule (removed on the final section).

- **Sticky Header & Ridge Handoff:** A sticky topbar (`--topbar-h: 3.5rem`) sits above the hero mark. Once scrolled past `220px`, the hero mark collapses into a shallow pinned ridge (`9.53%` of content width) with a `2.25rem` axis-label nav row underneath, and the topbar's nav links fade out and become `inert`. `scroll-padding-top` accounts for the combined height of topbar + ridge + ridge-nav + `1.5rem`.
- **Internal Grids:** Skill items flow in an `auto-fill` CSS grid (`minmax(12rem, 1fr)`, `0.15rem` row / `1.75rem` column gap) so readers scan top-to-bottom rather than scrubbing a wall of comma-separated words. Timeline rows use a two-column grid (`9rem 1fr`, `1.25rem` gap). Project cards stack vertically with a `0.75rem` gap.
- **Responsive Breakpoints:**
  - `max-width: 40rem` (`640px`): Intro top padding tightens to `1.25rem`; skill group spacing tightens to `1.6rem`; card padding tightens to `1.25rem`; timeline rows collapse to a single column (`1fr`, `0.2rem` gap); pinned ridge axis labels scale down to `0.72rem`.
  - `max-width: 34rem` (`544px`): Topbar wraps its nav links onto a second full-width row (`0.8rem`, `1.05rem` gap) to prevent horizontal overflow, and hides that row completely once the ridge pins so no dead height remains.
- **Print Layout:** `--page-width` expands to `100%`, body drops to `10.5pt` (`line-height: 1.5`), section padding compresses to `1.25rem 0`, and `break-inside: avoid` protects sections, cards, timeline panels, and figures.

## Elevation & Depth

Surfaces are flat at rest and lifted on state. Hairline `1px` borders (`#e5e9ee`) and subtle tonal stepping (`#fafaf8` paper → `#ffffff` card → `#eff2f5` sunken track) establish hierarchy without visual clutter. Whisper-soft shadows tinted with `--shadow-rgb` (`24 34 44` in light mode, `0 0 0` in dark mode) appear only when an element hovers, activates, or pins over scrolling content.

### Shadow Vocabulary
- **Card Rest** (`box-shadow: 0 1px 3px rgb(var(--shadow-rgb) / 0.03)`): Barely perceptible grounding under white project cards on alabaster paper.
- **Card Hover** (`box-shadow: 0 2px 6px rgb(var(--shadow-rgb) / 0.045), 0 10px 24px rgb(var(--shadow-rgb) / 0.05)`): Paired with `translateY(-2px)` to signal expandability on hover.
- **Card Open** (`box-shadow: 0 2px 8px rgb(var(--shadow-rgb) / 0.045)`): Calmer settled lift once a card is expanded, paired with a `1px` Oceanic Teal border.
- **Active Tab Pill** (`box-shadow: 0 1px 2px rgb(var(--shadow-rgb) / 0.08)`): Lifts the selected timeline tab off its sunken pill track.
- **Pinned Ridge** (`box-shadow: 0 1px 0 rgb(var(--shadow-rgb) / calc(0.05 * var(--compact, 0))), 0 10px 24px -12px rgb(var(--shadow-rgb) / calc(0.22 * var(--compact, 0)))`): Scroll-proportional shadow that fades in as the hero mark collapses into the sticky bar.

### Named Rules
**The Flat-By-Default Rule.** Surfaces rely on `1px` hairlines and tonal stepping at rest. Shadows remain near-invisible until interaction, activation, or scroll pinning gives them a job to do.

## Shapes

The form language combines softly rounded rectangles with full pills and crisp `1px` hairline strokes:

- **Small Radius (`0.45rem`)**: Skip links, hovered timeline rows, and embedded project figure frames.
- **Large Radius (`0.85rem`)**: Project cards and the dashed playground card.
- **Full Pill (`999px` / `50%`)**: Focus pills, project tags, timeline kind badges, segmented tab tracks and tabs, and circular icon buttons.
- **Hairline Strokes & Ticks**: `1px` solid rules divide sections and cards; `1px` dashed `Hairline Slate` (`#cfd6df`) distinguishes unfinished playground work; short horizontal hairline ticks (`0.3rem`–`0.4rem` wide, `1px` tall) replace standard list bullets in Skills and Project contributions.
- **Motion Grammar:** One easing curve (`cubic-bezier(0.22, 0.61, 0.24, 1)`) and three durations (`160ms` fast for color/hover, `260ms` base for layout/disclosures/tabs, `520ms` slow for scroll reveals and theme-icon morphing). All scroll reveals (`v-reveal`) and transitions collapse to instant under `prefers-reduced-motion: reduce`.

## Components

Refined and restrained across every control: quiet surfaces, hairline ticks, soft pills, and motion that responds to interaction rather than performing unasked.

### Buttons (Icon Actions)
Minimal circular ghost buttons used for contact links (`2.25rem × 2.25rem`) and the theme toggle (`2.15rem × 2.15rem`).
- **Shape:** Full circle (`50%` / `999px`).
- **Default:** Transparent background, `Slate Muted` (`#4a5868`) `1.15rem` SVG icon, no border.
- **Hover / Focus:** Switches icon to `Oceanic Teal` (`#0c726c`) over `Oceanic Teal Soft` (`rgb(12 114 108 / 0.08)`); contact links lift `translateY(-1px)` and press back to `0` on `:active`. Focus shows a `2px` `Oceanic Teal` outline with `3px` offset.
- **CV Download:** Sits after the contact icons and is the only one with visible text (`0.85rem`, weight `500`). Same colors and motion, with a full-pill hover wash instead of a circle.
- **Theme Toggle Morph:** Single SVG transitions between sun and crescent moon over `520ms` via scale, rotation, and a sliding SVG mask.

### Chips (Focus Pills, Project Tags & Kind Badges)
Quiet informational pills that aid scanning without competing with headings or links.
- **Focus Pills (Intro):** `Sunken Mist` (`#eff2f5`) background, `1px` `Hairline Mist` (`#e5e9ee`) border, `999px` radius, `0.28rem 0.72rem` padding, `0.825rem` medium `Slate Muted` text.
- **Project Tags:** `Sunken Mist` background, borderless, `999px` radius, `0.2rem 0.65rem` padding, `0.76rem` medium `Slate Muted` text.
- **Timeline Kind Badges:** Inline `Sunken Mist` pill (`0.1rem 0.55rem` padding, `0.75rem` `Schibsted Grotesk` weight `500`).

### Segmented Pill Tabs (Timeline)
A soft sunken track holding a lifted active pill, keeping category switching tactile without extra chrome.
- **Track:** Inline-flex container with `Sunken Mist` (`#eff2f5`) fill, `1px` `Hairline Mist` border, `999px` radius, `0.25rem` padding and gap.
- **Inactive Tab:** Transparent background, `Slate Muted` text (`0.85rem` `Schibsted Grotesk` weight `500`), `0.4rem 0.95rem` padding, `999px` radius; darkens to `Deep Slate Ink` on hover.
- **Active Tab:** `Crisp Surface` (`#ffffff`) fill, `Deep Slate Ink` (`#18222c`) text at weight `600`, `Active Tab Pill` shadow (`0 1px 2px rgb(var(--shadow-rgb) / 0.08)`).
- **Print:** Track hides; all tab panels print in sequence with `print-only` headings.

### Cards (Expandable Project Cards & Playground)
Scannable summary containers that reveal full case studies in place via a smooth CSS `grid-template-rows: 0fr → 1fr` disclosure, keeping content in the DOM for print.
- **Corner Style:** Softly rounded (`0.85rem`).
- **Background & Border:** `Crisp Surface` (`#ffffff`) with `1px` `Hairline Mist` (`#e5e9ee`) border, shifting to `Hairline Slate` (`#cfd6df`) on hover.
- **Shadow Strategy:** `Card Rest` shadow at rest; `Card Hover` + `translateY(-2px)` on hover; `Card Open` when expanded.
- **Open Anchor:** The full `1px` border turns `Oceanic Teal` while the card is expanded. No side stripe.
- **Focus Ring:** Uses `:has(.title:focus-visible)` to ring the entire card with a `2px` `Oceanic Teal` outline (`3px` offset), falling back to the inner button where `:has()` is unsupported.
- **Internal Padding:** `1.5rem` header (`1.25rem` below `40rem`); `0.25rem 1.5rem 1.65rem` expanded body separated by a `1px` `Hairline Mist` top rule.
- **Playground Variant:** Quieter unboxed feel — transparent ground, `1px dashed` `Hairline Slate` border, no elevation shadow, uppercase `0.75rem` kicker.

### Navigation (Topbar & Pinned Ridge Axis)
Dual-stage navigation that hands off seamlessly from the sticky topbar to the pinned hero ridge.
- **Topbar:** Sticky `Alabaster Paper` (`#fafaf8`), transparent bottom border that earns a `1px` `Hairline Mist` rule once scrolled (`>12px`) while unpinned. Brand in `0.925rem` `Schibsted Grotesk` weight `600`; nav links in `0.85rem` `Slate Muted` with a `1px` left-origin `scaleX` underline on hover and active (`Oceanic Teal`).
- **Ridge Axis Nav:** Once the hero mark pins, topbar links fade out (`inert`) and uppercase `0.75rem` (`0.08em` tracking) chart-axis labels rise into a `2.25rem` row beneath the ridge, with an `Oceanic Teal` `2px` SVG sector bar under the active stretch.

### Signature Component: Hero Mark & Section Marks
Pure-function geometric SVG vocabulary that ties the page to information visualization and cycling.
- **Hero Mark:** `640 × 212` SVG at rest collapsing to `640 × 61` when pinned over `220px` of scroll. Built from 72 sine-modulated hairline reeds, two concentric rings and an open arc (fading out on collapse), one `Warm Coral` focal disc, and a single cyclist whose wheel spin, tilt, direction, and edge-drop are pure functions of scroll progress.
- **Section Marks:** `18 × 18` stroke glyphs (`0.78em`, `1.2` stroke-width) in `Slate Faint` with a single `Oceanic Teal` accent stroke or dot (`ring`, `reeds`, `track`, `stack`) preceding each `h2`.

## Do's and Don'ts

### Do:
- **Do** use `Alabaster Paper` (`#fafaf8`) for the page ground and `Crisp Surface` (`#ffffff`) for cards so tonal separation stays airy and calm.
- **Do** keep all interactive accents in `Oceanic Teal` (`#0c726c` light / `#4ec4b8` dark) and verify WCAG 2.2 AA contrast on every new text or icon pair.
- **Do** constrain prose line lengths (`64ch`–`70ch`) and use `1px` hairline ticks or rules instead of heavy bullets or boxed grids.
- **Do** drive disclosures via `grid-template-rows: 0fr → 1fr` (or equivalent DOM-preserving patterns) so Print → Save as PDF always prints expanded content.
- **Do** use the shared motion tokens (`cubic-bezier(0.22, 0.61, 0.24, 1)` at `160ms`, `260ms`, or `520ms`) and honor `prefers-reduced-motion: reduce`.

### Don't:
- **Don't** use `Warm Coral` (`#c95438` / `#e8846b`) outside the hero mark's disc and cyclist; it is never a general UI accent.
- **Don't** add heavy borders, loud saturated fills, or noisy visual chrome to cards, pills, or section dividers.
- **Don't** lift cards with heavy drop shadows at rest; keep surfaces flat at rest and reserve shadow lift for hover, active, or pinned states.
- **Don't** introduce dark backgrounds into `@media print`; print always resolves to light-theme ink on `#ffffff` paper.
- **Don't** add decorative or timer-based looping animations; motion must respond to scroll position or user interaction.
