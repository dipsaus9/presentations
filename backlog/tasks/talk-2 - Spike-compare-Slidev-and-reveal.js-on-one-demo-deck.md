---
id: TALK-2
title: 'Spike: compare Slidev and reveal.js on one demo deck'
status: Done
assignee: []
created_date: '2026-12-11 14:50'
updated_date: '2026-12-11 15:42'
labels:
  - 'tier:M'
  - 'role:developer'
milestone: m-0
dependencies:
  - TALK-1
references:
  - pnpm-workspace.yaml
  - package.json
  - spikes/tokens/package.json
  - spikes/slidev/package.json
  - spikes/slidev/slides.md
  - spikes/revealjs/package.json
  - spikes/revealjs/index.html
  - docs/decisions/0002-slide-framework.md
modified_files:
  - .gitignore
  - docs/decisions/0002-slide-framework.md
  - package.json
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
type: spike
ordinal: 2000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Story: We need to decide whether Slidev or reveal.js is the framework every presentation is built on so that the shared theme, components and talk template are built once, on the base that best fits smooth, code-heavy talks run locally.

The maintainer chose in the planning session of 2026-12-11 to decide the framework by a spike between Slidev and reveal.js. TALK-1 sets up the pnpm workspace; this spike builds inside it.

What every presentation must support:
- high quality under a strict style guide
- smooth slide and element transitions
- code examples with highlight steps and zoom
- live coding
- images, video, and audio clips placed on a slide that play on click
- one shared theme with per-talk token overrides
- run locally only, never hosted
- optional PDF export

Build the same demo deck twice, as throwaway workspace packages in spikes/slidev and spikes/revealjs. Add spikes/* to pnpm-workspace.yaml. The deck has seven slides:
1. Title slide styled from the shared tokens.
2. Code slide: a TypeScript snippet of about 20 lines. It steps through three highlighted line ranges on click, then zooms into one region.
3. Code transition: two versions of the same function. Changed lines animate and unchanged lines stay in place.
4. Live coding: an editor on the slide where code is edited during the talk and its output shows on the slide.
5. Media: an audio clip and a short video, each playing on click.
6. A full-bleed image with a caption.
7. A closing slide that uses a different slide transition.

Put colors and fonts in one small shared package, spikes/tokens. Both decks consume it, and each deck overrides one token, to test the per-talk override idea. Use small placeholder media files with a free license.

For reveal.js, use maintained plugins where they exist. Where a feature is missing (live coding is likely), record the workaround and its cost rather than building it fully.

The result is docs/decisions/0002-slide-framework.md, with status Proposed. It holds a scoring table, the gaps and workarounds found, and one recommendation. The maintainer accepts or rejects it at review. The follow-up stories remove the spikes/ folders.

## Change
feature

## Problem
No slide framework is chosen, so the theme, components and talk template cannot be built yet.

## Cause
The maintainer chose on 2026-12-11 to decide between Slidev and reveal.js by a spike rather than up front.

## Seen
Maintainer's planning session on 2026-12-11.

## Origin
Planning goal: smooth slides, code highlight and zoom, live coding, media, local run, optional PDF; TALK-1 left the framework open.

## Fix
Two equal demo decks, one per framework, and a proposed ADR 0002 that scores them and recommends one.

## How
Add spikes/* to the workspace and a shared spikes/tokens package.
Build the seven-slide deck in spikes/slidev and in spikes/revealjs.
Try each required feature; record gaps and workarounds rather than forcing them.
Export each deck to PDF.
Write docs/decisions/0002-slide-framework.md with the scoring table and recommendation.

## Effort
M: two small decks of seven slides plus one ADR; no production code.

## Architecture
Temporary spikes/* workspace packages; ADR 0002 will fix the framework for every later package.

## What it does not do
- Builds no production theme, components or talk template
- Does not accept the decision: the ADR stays Proposed until the maintainer accepts it
- Does not remove the spikes/ folders; a follow-up story does
- Compares no third framework such as Spectacle

## ADR lines that change
- docs/decisions/0002-slide-framework.md, Decision: new line: Proposed: build every presentation on <the recommended framework>, for the reasons and scores in this record.

## Risks and choices
- spend: Live coding in reveal.js has no built-in support; the criteria allow recording a workaround so the spike does not overrun.
- tier: Two decks with media, transitions and PDF export may run closer to L than M.

```dipo
branch: "TALK-2/spike-compare-slidev-reveal-js-one-demo"
unknowns: []
```
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 spikes/slidev and spikes/revealjs each hold the seven-slide demo deck described in the context, and each starts with one pnpm script run from the repository root
- [x] #2 In each deck, the code slide steps through three highlighted line ranges on click and then zooms into one region of the code
- [x] #3 In each deck, the code transition slide animates between two versions of the same function with unchanged lines staying in place, or the ADR states it could not be done
- [x] #4 In each deck, the live-coding slide runs code edited during the talk and shows its output on the slide, or the ADR states it could not be done and the workaround it would need
- [x] #5 In each deck, an audio clip and a video each play on click and a full-bleed image shows with its caption
- [x] #6 Both decks take colors and fonts from the shared spikes/tokens package, and each deck overrides one token in its own folder
- [x] #7 Each deck exports to a PDF with one pnpm command, and the PDF holds every slide with its code readable
- [x] #8 docs/decisions/0002-slide-framework.md, with status Proposed, scores both frameworks on code highlight and zoom, code transitions, live coding, audio and video, transition smoothness, theming across the monorepo, PDF export, authoring effort and project health
- [x] #9 The ADR lists each gap and workaround found per framework and ends with one recommended framework and its reasons
<!-- AC:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Closed 2026-12-11 15:42 UTC
- Criteria met: 9 of 9 (as the worker reported them)
- Loops: 0; CI attempts: 0 (red heads, reviewed or closed out, before this close-out)
- Review rounds: 1, failed 0
- Budget used: 94,770 of 800,000 tokens
- Runs: 1; resumes: 0
- Parks: none
- Grants: none
- Web calls: 0 searches, 0 fetches
- Proposals filed: 0
<!-- SECTION:FINAL_SUMMARY:END -->
