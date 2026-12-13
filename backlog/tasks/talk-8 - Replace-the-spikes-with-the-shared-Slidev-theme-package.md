---
id: TALK-8
title: Replace the spikes with the shared Slidev theme package
status: Done
assignee: []
created_date: '2026-12-12 11:34'
updated_date: '2026-12-13 19:24'
labels:
  - 'tier:M'
  - 'role:developer'
milestone: m-0
dependencies:
  - TALK-2
references:
  - pnpm-workspace.yaml
  - package.json
  - pnpm-lock.yaml
  - packages/README.md
  - packages/slidev-theme/package.json
  - packages/slidev-theme/styles/index.css
  - packages/slidev-theme/styles/tokens.css
  - packages/slidev-theme/layouts/title.vue
  - packages/slidev-theme/layouts/statement.vue
  - packages/slidev-theme/layouts/bullets.vue
  - packages/slidev-theme/layouts/code.vue
  - packages/slidev-theme/layouts/media.vue
  - packages/slidev-theme/slides.md
  - packages/slidev-theme/README.md
  - docs/decisions/0002-slide-framework.md
  - docs/decisions/0004-slidev-theme.md
  - README.md
modified_files:
  - .markdownlint-cli2.jsonc
  - .prettierignore
  - README.md
  - docs/decisions/0002-slide-framework.md
  - docs/decisions/0004-slidev-theme.md
  - package.json
  - packages/README.md
  - packages/slidev-theme/README.md
  - packages/slidev-theme/layouts/bullets.vue
  - packages/slidev-theme/layouts/code.vue
  - packages/slidev-theme/layouts/media.vue
  - packages/slidev-theme/layouts/statement.vue
  - packages/slidev-theme/layouts/title.vue
  - packages/slidev-theme/package.json
  - packages/slidev-theme/public/photo.svg
  - packages/slidev-theme/setup/shiki.ts
  - packages/slidev-theme/slides.md
  - packages/slidev-theme/styles/index.css
  - packages/slidev-theme/styles/tokens.css
  - pnpm-lock.yaml
  - pnpm-workspace.yaml
  - spikes/MEDIA.md
  - spikes/revealjs/export-pdf.mjs
  - spikes/revealjs/index.html
  - spikes/revealjs/main.js
  - spikes/revealjs/package.json
  - spikes/revealjs/public/clip.mp3
  - spikes/revealjs/public/clip.webm
  - spikes/revealjs/public/photo.svg
  - spikes/revealjs/styles.css
  - spikes/slidev/package.json
  - spikes/slidev/public/clip.mp3
  - spikes/slidev/public/clip.webm
  - spikes/slidev/public/photo.svg
  - spikes/slidev/slides.md
  - spikes/slidev/styles/index.css
  - spikes/tokens/package.json
  - spikes/tokens/tokens.css
type: feature
ordinal: 8000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Story: As maintainer I want one shared Slidev theme with dark and light modes, local fonts and only the allowed transitions so that every talk looks the same and meets the readability floor without styling it per talk.

## Problem
Decision record 0002 recommends Slidev and the maintainer merged it (TALK-2). The only theme code is the throwaway spike: spikes/tokens/tokens.css holds one dark palette and names Inter and JetBrains Mono, but no deck loads the font files, so both decks fell back to system fonts. Nothing gives a talk the layouts, the two modes, the 24px floor or the allowed transitions of docs/style/guide.md.

## Why this
The maintainer chose on 2026-12-11: Inter for text and JetBrains Mono for code, and a neutral palette with one accent per mode that a talk may override. In Slidev a theme is a package (ADR 0002, Reasons), so one theme in packages/ gives every talk the same look, following ADR 0001's layout. Talks run locally, so fonts ship as files, not from the web.

## How
1. Delete spikes/, remove spikes/* from pnpm-workspace.yaml and the spike:* scripts from the root package.json.
2. Add packages/slidev-theme as the workspace package @presentations/slidev-theme-base (Slidev requires the slidev-theme- prefix).
3. Colors: CSS custom properties for background, text, muted text, accent and code, for dark and light. A talk overrides only --color-accent in its own style.css. Every text and background pair, syntax colors included, meets WCAG AA (4.5:1 normal, 3:1 large) in both modes; the theme README lists each measured ratio.
4. Fonts: import @fontsource/inter and @fontsource/jetbrains-mono in the theme styles.
5. In the theme's package.json set slidev.colorSchema to both, directly under slidev, and slidev.defaults.transition to fade.
6. Deck headmatter: Slidev's theme guide does not confirm that canvasWidth or fonts work from slidev.defaults, so they go in the deck's headmatter: canvasWidth 1920 (theme sizes are real pixels at 1920x1080) and fonts with provider none, sans Inter and mono JetBrains Mono (nothing loads from the web). The preview deck sets them, and the theme README lists this headmatter as required for every talk; a later new-talk command writes it. A talk sets colorSchema dark or light in its headmatter; the preview deck leaves it unset so both modes can be toggled.
7. No text style, code and captions included, is below 24px on the 1920 wide canvas.
8. Layouts for the guide's five: title, statement, bullets, code and media. Transitions: only none, fade and slide (left or right), each at most 400 ms, per the guide's Motion section.
9. A preview deck, packages/slidev-theme/slides.md, shows every layout and starts with pnpm theme:preview from the root.
10. Write docs/decisions/0004-slidev-theme.md and set ADR 0002's status to Accepted.

## Change
feature

## Problem
No shared theme exists, so talks have no layouts, no dark and light mode, no loaded fonts and no enforced transitions.

## Cause
TALK-2 built only throwaway spike decks; its ADR 0002 notes no deck loads font files and leaves the theme to a follow-up (Consequences).

## Seen
Maintainer's planning session on 2026-12-11, after TALK-2 merged.

## Origin
ADR 0002 Consequences: a follow-up removes spikes/, then builds the real theme from the tokens idea.

## Fix
A Slidev theme package with local Inter and JetBrains Mono, an AA-checked dark and light palette, five layouts and the allowed transitions.

## How
Remove spikes/ and its workspace glob and scripts.
Add packages/slidev-theme with tokens for both modes, colorSchema both and default transition fade.
Ship the fonts from @fontsource; the deck headmatter sets canvasWidth 1920 and fonts provider none.
Build the five layouts and limit transitions to none, fade and slide, 400 ms.
Add a preview deck, the README's required headmatter and ADR 0004; set ADR 0002 to Accepted.

## Effort
M: one theme package of CSS, five small layouts and a preview deck; no new logic.

## Architecture
New workspace package @presentations/slidev-theme-base that every talk uses; spikes/ removed; ADR 0004.

## What it does not do
- Builds no code zoom or media components; a follow-up story does
- Adds no new-talk command and creates no talk; that command will write the required headmatter
- Builds no style check of slides
- Adds no live-coding setup beyond what Slidev ships

## ADR lines that change
- docs/decisions/0002-slide-framework.md, Status: "Proposed" becomes: Accepted
- docs/decisions/0004-slidev-theme.md, Decision: new line: One Slidev theme package for every talk: local Inter and JetBrains Mono, a neutral dark and light palette with one overridable accent, a 1920 wide canvas, transitions none, fade and slide up to 400 ms.

## Risks and choices
- tier: Eleven criteria with a palette that must pass AA in both modes may run closer to L than M.
- other: It sets ADR 0002 to Accepted on the reading that merging TALK-2 accepted Slidev; decline if that was not meant.
- other: canvasWidth and fonts live in each deck's headmatter, not the theme, so a talk that drops them loses the 24px scale and local fonts.
- other: Slidev's own transitions cannot be removed, only left undocumented; the later style check will reject other values.

```dipo
branch: "TALK-8/replace-spikes-shared-slidev-theme"
unknowns: []
test_plan:
  entries:
    - kind: "manual"
      check: "Run pnpm theme:preview and step through every slide in dark mode, then switch to light mode and step through again"
      expect: "All five layouts show in both modes, text is Inter, code is JetBrains Mono, and slides change only with fade or slide within 400 ms"
    - kind: "manual"
      check: "Turn the network off and restart pnpm theme:preview, then inspect the computed font of body text and code in the browser's dev tools"
      expect: "Body text uses Inter and code uses JetBrains Mono, loaded from local files"
    - kind: "manual"
      check: "Inspect the smallest text on the preview deck (captions, code, labels) in dev tools"
      expect: "No font size is below 24px on the 1920 wide canvas"
    - kind: "manual"
      check: "Check each color pair listed in the theme README with a WCAG contrast checker"
      expect: "Every pair meets 4.5:1, or 3:1 for large text, in both modes"
    - kind: "manual"
      check: "Override --color-accent in a scratch style.css next to the preview deck and reload"
      expect: "Only the accent color changes; backgrounds and text stay the same"
    - kind: "manual"
      check: "Compare the required headmatter in the theme README with the preview deck's headmatter"
      expect: "Both name canvasWidth 1920 and fonts with provider none, sans Inter and mono JetBrains Mono"
    - kind: "manual"
      check: "Read pnpm-workspace.yaml, the root package.json and ADR 0002 and 0004"
      expect: "No spikes glob or spike scripts remain; ADR 0002 and 0004 both read Accepted"
```
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 spikes/ no longer exists, pnpm-workspace.yaml lists no spikes/* glob and the root package.json has no spike:* script
- [x] #2 packages/slidev-theme is a workspace package named @presentations/slidev-theme-base whose package.json sets slidev.colorSchema to both and slidev.defaults.transition to fade
- [x] #3 The preview deck headmatter sets canvasWidth 1920 and fonts with provider none, sans Inter and mono JetBrains Mono, and the theme README lists this headmatter as required for every talk
- [x] #4 The theme loads Inter and JetBrains Mono from installed @fontsource packages, and the preview deck shows both fonts with the network off
- [x] #5 The theme defines dark and light colors as CSS custom properties, and a talk changes the accent by overriding --color-accent alone
- [x] #6 The theme README lists every text and background pair, syntax colors included, with its contrast ratio in both modes, each at least 4.5:1, or 3:1 for large text
- [x] #7 No text style of the theme, code, captions and labels included, renders below 24px on the 1920 wide canvas
- [x] #8 The theme offers the layouts title, statement, bullets, code and media
- [x] #9 The theme documents only the transitions none, fade and slide, and each lasts at most 400 ms
- [x] #10 pnpm theme:preview at the root starts the preview deck, which shows every layout in both dark and light mode
- [x] #11 docs/decisions/0004-slidev-theme.md, with status Accepted, records the fonts, the palette rule, the canvas width and the transitions, and ADR 0002's status reads Accepted
<!-- AC:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Parked 2026-12-13 18:53 UTC: worker-failed
- Detail: no valid report: no structured_output
- Run: run_01M9R88JYCENKZ3ZJE1CSV29R4
- Criteria met: 11 of 11 (as the worker reported them)
- Loops: 0 of 5; CI attempts: 0 of 2
- Review rounds: 0, failed 0 of 3
- Budget used: 58,252 of 800,000 tokens; 25 of 200 turns; 63 of 90 minutes
- Last good commit: 4bf7c22a0876f12ad83982fa5c01bdae9d32bb57

Resumed 2026-12-13 18:53 UTC; grants: none; note: Your session ended on two 'Request timed out' errors from the model (18:25 and 18:53 UTC), not on your work. Your parts are committed (836ffe1, c8c29e3, merged with main). Check pnpm verify once, fin…
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Closed 2026-12-13 19:24 UTC
- Criteria met: 11 of 11 (as the worker reported them)
- Loops: 0; CI attempts: 0 (red heads, reviewed or closed out, before this close-out)
- Review rounds: 2, failed 1
- Budget used: 112,299 of 800,000 tokens
- Runs: 1; resumes: 1
- Parks: 1
  - 2026-12-13 18:53 UTC worker-failed: no valid report: no structured_output
- Grants: none
- Web calls: 0 searches, 4 fetches
- Proposals filed: 0
<!-- SECTION:FINAL_SUMMARY:END -->
