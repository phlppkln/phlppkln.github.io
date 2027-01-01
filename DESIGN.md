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
---

# Design System: Philipp Klein Portfolio

This file holds what the code cannot say: intent, rules and what to avoid. Exact values are in the front matter above and in `src/styles.css`; `scripts/check-docs.mjs` fails the build when the two disagree. Don't write values into the prose.

## Overview

**Creative North Star: "Warm Nordic Daylight"**

The page is calm, exact and quietly playful. Hairlines, disciplined spacing and restrained type keep the interface out of the way of the work, and one figurative wink, the cyclist on the hero ridge, gives the page its human pulse.

**Key Characteristics:**
- One functional accent; a second, warm color exists only in the hero mark
- Geometry borrowed from charts: hairlines, axis labels, small geometric marks
- Flat at rest, lifted on interaction
- Paper is a real output: print is complete and always light

## Colors

Token names map to CSS variables in `scripts/check-docs.mjs`. The dark theme is a calm twilight version of the light one, not an inversion.

### Named Rules
**The Coral Quarantine Rule.** Warm Coral belongs only to the hero mark. If it also marked buttons or links, it would stop being the page's one focal point. Everything interactive uses Oceanic Teal.

**The Contrast Floor Rule.** Every text color must reach WCAG 2.2 AA on every ground, in both themes. The build measures the pairs.

## Typography

Schibsted Grotesk, drawn for a news publisher, gives names, headings and labels a firm, compact voice. Atkinson Hyperlegible Next, designed to keep similar letterforms distinct, carries the dense project prose.

### Named Rules
**The Calm Sentence-Case Rule.** Labels use sentence case. Uppercase is reserved for the axis labels under the pinned ridge, which quote a chart, and for the Playground kicker.

**The Reading Measure Rule.** Prose never spans the full column. Cap its line length in `ch`, so that it follows the font.

### Writing

People scan by size, color and spacing. Search engines, AI assistants and screen readers get the words, their order and the markup. Copy and structure have to work for both, from one source.

- **Lead with the point.** The first sentence of a summary says what the thing is and who it is for.
- **Card summary:** two sentences at most, true and useful without opening the card. The build enforces a word limit.
- **Paragraphs:** one idea each. When a paragraph lists steps or features, use a list.
- **Self-contained sentences.** Name the project or study instead of opening a paragraph with "it" or "this", because sentences get quoted alone.
- **Numbers carry their meaning:** unit, period and what was counted. Say when data is missing or not public.
- **Alt text** says what the figure shows; the **caption** says what it demonstrates.
- **Voice:** natural, professional first person, no em dashes. The build rejects em dashes in `src/data/`.

**The Unstyled Test.** Read the page as plain text. If the order, priority or meaning is lost, only the styling was carrying it. Fix the markup or the wording.

**The No Second Version Rule.** Text for machines is generated from `src/data/` and never says more than the page does.

## Layout

One centered reading column. Sections are separated by space and a hairline, not by boxes or background bands.

- **One live navigation.** When the hero ridge pins, the section links move from the topbar to the ridge. The hidden copy is inert, so keyboard and screen reader users never meet both.
- **Anchors clear the header.** Anything that changes the height of the topbar or ridge also has to keep linked sections visible below them.
- **Lists over runs.** Skills are lists in columns, because a line of separated words has to be read instead of scanned.
- **Print** drops navigation and interaction and shows everything that was collapsed. Projects move to the end on paper: expanded, they are long enough to bury skills and career in a PDF sent with an application.

## Elevation & Depth

### Named Rules
**The Flat-By-Default Rule.** Hairlines and small steps in tone separate surfaces at rest. A shadow means something: hovered, open, selected or pinned.

## Shapes

Rounded rectangles hold content, full pills hold labels and controls, and hairline ticks replace list bullets. A dashed border means unfinished and is used only for the Playground.

## Components

- **Project cards** open in place, and their content stays in the DOM so it can be printed. The whole header is clickable, but the button's accessible name is only the project title. An open card is marked by its full border, not a side stripe.
- **Playground** sits on a quieter surface, because these are unfinished projects and not case studies. It is always open: its entries are short, and a closed state hid what was inside.
- **Timeline tabs** show one category at a time. On paper all of them print, each with its own heading.
- **Icon buttons** have an accessible name, since they carry no visible text. The CV link is the one contact link with visible text.
- **Hero mark** is a scroll indicator, so every frame depends on scroll position. The exception is the rider falling off either end, which plays once it is triggered. The mark is decorative and hidden from assistive technology.
- **Motion** uses the shared curve and durations, answers an interaction or the scroll position, and is switched off by reduced motion.

## Do's and Don'ts

### Do:
- **Do** use the tokens instead of literal values.
- **Do** hide collapsed content with CSS and keep it in the DOM, so that printing stays complete.
- **Do** keep a visible focus indicator on every control, also where a parent draws it.
- **Do** separate neighbouring values in the markup, not only with a CSS gap.

### Don't:
- **Don't** use Warm Coral outside the hero mark.
- **Don't** add heavy borders, saturated fills or resting drop shadows.
- **Don't** add looping or timer-based decoration.
- **Don't** let the dark theme reach print.
