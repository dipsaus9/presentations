# 0002 Slide framework

## Status

Proposed

## Context

Every presentation needs one framework, so the shared theme, components and talk template are built once. The maintainer chose to decide by a spike (TALK-2): the same seven-slide demo deck was built in Slidev 53.2.1 (`spikes/slidev`) and reveal.js 6.0.2 (`spikes/revealjs`, with Vite). Both take colors and fonts from `spikes/tokens` and each overrides one token (`--color-accent`) in its own folder. Both start from the repository root (`pnpm spike:slidev`, `pnpm spike:revealjs`) and export with `pnpm spike:slidev:pdf` and `pnpm spike:revealjs:pdf`.

What was checked, in a headless Chromium: every slide rendered and screenshotted; the code steps and the zoom; a mid-transition frame of the code transition; live code edited and run; audio and video started by a click; the PDF page counts. Not checked: a real talk, a projector, Firefox or Safari, and the look of the PDF pages (the box has no PDF viewer, only page counts). The tokens name the fonts Inter and JetBrains Mono, but no deck loads font files; both fell back to system fonts. Font loading is open for both.

## Findings

Scores are 1 (poor) to 5 (very good).

| Criterion                   | Slidev                                                                                       | reveal.js                                                                                                               |
| --------------------------- | -------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| Code highlight and zoom     | 5: `{1-7\|9-14\|16-21}` steps on click; zoom is CSS driven by `$clicks`                      | 4: `data-line-numbers="1-7\|9-14\|16-21"` steps on click; zoom is a CSS class set by a fragment listener                |
| Code transitions            | 5: `magic-move` animates changed tokens, unchanged lines stay                                | 4: `data-auto-animate` with `data-id` on the `pre`; unchanged lines stay, changed lines fade. Needs two sections        |
| Live coding                 | 4: `{monaco-run}` gives a Monaco editor that runs the code and shows the output on the slide | 1: nothing maintained; a textarea plus `new Function` works but has no highlighting, no TypeScript and no error display |
| Audio and video             | 3: plain `<audio>` and `<video>` with a button; no built-in play-on-click                    | 3: the same; `data-autoplay` exists only for background media                                                           |
| Transition smoothness       | 4: slide transitions per slide (`transition:`); Vue transitions between clicks               | 4: per-slide `data-transition`, auto-animate; very mature                                                               |
| Theming across the monorepo | 4: `styles/index.css` imports the shared tokens; themes and Vue components are npm packages  | 3: CSS variables work; shared components mean hand-written JS or web components                                         |
| PDF export                  | 4: `slidev export --with-clicks`, one page per click state (12 pages)                        | 3: own Playwright script around `?print-pdf` (11 pages; code steps as separate pages)                                   |
| Authoring effort            | 5: one markdown file, no glue                                                                | 3: HTML plus `main.js`, `vite`, export script written by hand                                                           |
| Project health              | 4: 49.8k stars, release 2026-11-29, 224 open issues                                          | 5: 72.7k stars, mature; last push 2026-09-30, 945 open issues                                                           |
| Total                       | 38                                                                                           | 30                                                                                                                      |

## Gaps and workarounds

Slidev:

- No built-in zoom on code. Workaround: a wrapper with `:class="{ on: $clicks >= 4 }"` and a CSS transform; the extra click needs `<span v-click="4" />`. Cost: a few lines per use; a shared component can hide it.
- Media does not play on click by itself. Workaround: a button with `onclick` calling `play()`. A shared component can own this.
- PDF export needs `playwright-chromium` and its system libraries; pnpm needs the build script approved (`allowBuilds`).
- With a `{a|b|c}` range list, click 0 shows no range, so range 1 is click 1. Count clicks from that.
- `@slidev/cli` runs its own Vite and Vue stack; Slidev upgrades are the dependency to watch.

reveal.js:

- No live coding. Workaround: a textarea plus `new Function`, shown here. A fuller one (CodeMirror or Monaco, a TypeScript transpile step, an output panel) is a component of our own; roughly a day, and it must be kept up.
- No code zoom. Workaround: a fragment listener toggling a CSS class.
- A full-bleed caption needs a rule that resets the section position (`top: 0 !important`), as reveal centres sections.
- Highlight steps become several PDF pages; fine for reading, but one slide is four pages.
- Code transition needs two adjacent sections with the same `data-id`, so one slide is two sections in the source.
- No component model; the shared package would hold CSS, a Vite config and JS helpers.
- The export script and the Vite setup are ours to maintain.

## Decision

Proposed: build every presentation on Slidev, for the reasons and scores in this record.

Reasons:

- The two features this repository is about, code steps with smooth code transitions and live coding, are built in. In reveal.js live coding would be built by us and kept up.
- Authoring is one markdown file per talk, which suits the talk template and the research-then-plan flow.
- Shared theme and components fit the monorepo: a theme is a package, components are Vue files, and tokens come in through CSS.
- Export is one command with one page per click state.
- reveal.js is more mature and has a calmer project, and its transitions are as good. That does not outweigh the live-coding gap.

## Consequences

- If accepted, the shared theme, components and talk template are built on Slidev; ADR 0001's note that the framework is open is closed.
- A follow-up removes `spikes/`, then builds the real theme from the tokens idea.
- Zoom and media-on-click become shared components.
- Talks stay local; PDF export needs Playwright's Chromium on the machine.
