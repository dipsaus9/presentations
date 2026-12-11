---
id: TALK-4
title: Write the style guide and three audience profiles
status: Done
assignee: []
created_date: '2026-12-11 14:55'
updated_date: '2026-12-11 15:28'
labels:
  - 'tier:M'
  - 'role:developer'
milestone: m-0
dependencies:
  - TALK-1
references:
  - docs/style/guide.md
  - docs/style/profiles/technical-en.md
  - docs/style/profiles/manager-en.md
  - docs/style/profiles/manager-nl.md
  - docs/decisions/0003-style-guide-and-profiles.md
  - README.md
modified_files:
  - README.md
  - docs/decisions/0003-style-guide-and-profiles.md
  - docs/style/guide.md
  - docs/style/profiles/manager-en.md
  - docs/style/profiles/manager-nl.md
  - docs/style/profiles/technical-en.md
type: docs
ordinal: 4000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Story: As maintainer I want one strict style guide and reusable audience profiles with their own limits so that every talk meets the same quality bar and a talk for managers or in Dutch reuses rules already written down.

The maintainer chose in the planning session of 2026-12-11:
- Strict content rules: one idea per slide, at most 30 words of body text, at most 6 bullets, at most 15 visible code lines (longer code uses highlight steps or zoom), everything else in speaker notes.
- The theme has a dark and a light mode, and each talk picks one.
- A readability floor in both modes: WCAG AA contrast (4.5:1 normal text, 3:1 large text) and no text under 24px at 1920x1080.
- Reusable audience profiles, each with its own checkable limits. A later style check applies the limits of the profile a talk names.
- Three profiles to start with:
  - technical-en: English, technical audience; code and live coding allowed.
  - manager-en: English, managers; small code examples only, at most 8 lines, no live coding, every code block with a plain-language caption.
  - manager-nl: Dutch, managers; the same code limits as manager-en. Common English technical terms (such as API, deployment, cloud) stay English, from a fixed list in the profile; all other text is Dutch.

Write docs/style/guide.md with these sections: content, layout, typography, color (rules for both modes), code, media, motion, speaker notes. Media covers images, video and audio clips, each with source and license credit. Motion names the allowed slide transitions and a maximum duration, to keep slides smooth.

The guide sets rules, not concrete colors or fonts: the theme story picks those after the TALK-2 spike decides the framework. Keep the guide free of framework syntax.

Write one file per profile in docs/style/profiles/<id>.md. Each starts with a YAML frontmatter block holding: id, language, maxWords, maxBullets, maxCodeLines, liveCoding, codeCaption. A later style check reads this block. Below it, the body gives the tone, the vocabulary, and one do and one don't example slide. A profile may only tighten the base limits, never loosen them.

Record the choices in docs/decisions/0003-style-guide-and-profiles.md.

## Change
feature

## Problem
No style guide or audience profile exists, so nothing defines the quality bar or how a manager or Dutch talk differs.

## Cause
The repository has no docs/style/ yet; the rules exist only as answers in this planning session.

## Seen
Maintainer's planning session on 2026-12-11.

## Origin
The maintainer asked for strict style guides and chose strict limits, two modes, WCAG AA 24px and three profiles in this session.

## Fix
docs/style/guide.md with base rules, three profiles with machine-readable limits, and ADR 0003.

## How
Write the guide's eight sections with the base limits and the readability floor.
Write the three profiles, each with YAML limits and a body on tone, vocabulary and examples.
Add the allowed English terms list to manager-nl.
Record the choices in ADR 0003 and link the guide from the README.

## Effort
M: Markdown only, but five files of careful rules that every talk and the style check will depend on.

## Architecture
New docs/style/ with machine-readable profile limits that a later style check reads; ADR 0003.

## What it does not do
- Picks no concrete colors or fonts; the theme story does after the spike
- Builds no style check; that is its own story
- Writes no framework-specific layouts or syntax

## ADR lines that change
- docs/decisions/0003-style-guide-and-profiles.md, Decision: new line: One strict base style guide; each talk names an audience profile whose limits may only tighten the base; dark or light mode per talk; WCAG AA and 24px minimum in both.

## Risks and choices
- other: The guide's motion section picks a maximum transition duration that the maintainer has not set; review it at merge.

```dipo
branch: "TALK-4/write-style-guide-three-audience"
unknowns: []
test_plan:
  entries:
    - kind: "manual"
      check: "Read the content and color sections of docs/style/guide.md"
      expect: "They state 30 words, 6 bullets, 15 code lines, one idea per slide, WCAG AA 4.5:1 and 3:1 in both modes, and 24px minimum at 1920x1080"
    - kind: "manual"
      check: "List the headings of docs/style/guide.md and read its motion section"
      expect: "All eight sections exist; motion names allowed transitions and a maximum duration; the guide says profiles only tighten limits"
    - kind: "manual"
      check: "Parse the YAML frontmatter of the three profile files with any YAML parser"
      expect: "Each parses and holds id, language, maxWords, maxBullets, maxCodeLines, liveCoding and codeCaption; manager profiles have maxCodeLines at most 8, liveCoding false, codeCaption true; technical-en has liveCoding true"
    - kind: "manual"
      check: "Compare each profile's limits with the base limits in the guide"
      expect: "No profile value is looser than the base limit"
    - kind: "manual"
      check: "Read the bodies of the three profiles and docs/decisions/0003-style-guide-and-profiles.md"
      expect: "Each profile has tone, vocabulary, a do and a don't example; manager-nl lists the allowed English terms; the ADR is Accepted and names modes, floor and per-profile limits"
```
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 docs/style/guide.md states the base content rules: one idea per slide, at most 30 words of body text, at most 6 bullets and at most 15 visible code lines, with highlight steps or zoom for longer code and the rest in speaker notes
- [x] #2 docs/style/guide.md states WCAG AA contrast (4.5:1 normal, 3:1 large text) in both dark and light mode and no text under 24px at 1920x1080
- [x] #3 docs/style/guide.md has the sections content, layout, typography, color, code, media, motion and speaker notes, with motion naming the allowed transitions and a maximum duration
- [x] #4 docs/style/guide.md states that a profile may only tighten the base limits, never loosen them
- [x] #5 docs/style/profiles/technical-en.md, manager-en.md and manager-nl.md each start with YAML frontmatter holding id, language, maxWords, maxBullets, maxCodeLines, liveCoding and codeCaption
- [x] #6 manager-en and manager-nl set maxCodeLines to at most 8, liveCoding to false and codeCaption to true; technical-en sets liveCoding to true
- [x] #7 manager-nl lists the English technical terms that stay English and states that all other slide text is Dutch
- [x] #8 Each profile body describes its tone and vocabulary and gives one do and one don't example slide
- [x] #9 docs/decisions/0003-style-guide-and-profiles.md records the two modes, the readability floor and per-profile limits, with status Accepted
<!-- AC:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Closed 2026-12-11 15:28 UTC
- Criteria met: 9 of 9 (as the worker reported them)
- Loops: 0; CI attempts: 0 (red heads, reviewed or closed out, before this close-out)
- Review rounds: 1, failed 0
- Budget used: 23,678 of 800,000 tokens
- Runs: 1; resumes: 0
- Parks: none
- Grants: none
- Web calls: 0 searches, 0 fetches
- Proposals filed: 0
<!-- SECTION:FINAL_SUMMARY:END -->
