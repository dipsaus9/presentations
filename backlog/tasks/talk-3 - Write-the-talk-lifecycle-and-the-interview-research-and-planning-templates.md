---
id: TALK-3
title: 'Write the talk lifecycle and the interview, research and planning templates'
status: Done
assignee: []
created_date: '2026-12-11 14:54'
updated_date: '2026-12-11 15:28'
labels:
  - 'tier:M'
  - 'role:developer'
milestone: m-0
dependencies:
  - TALK-1
references:
  - docs/process.md
  - docs/templates/interview.md
  - docs/templates/research-note.md
  - docs/templates/knowledge-topic.md
  - docs/templates/planning.md
  - talks/README.md
  - knowledge/README.md
  - README.md
modified_files:
  - README.md
  - docs/process.md
  - docs/templates/interview.md
  - docs/templates/knowledge-topic.md
  - docs/templates/planning.md
  - docs/templates/research-note.md
  - knowledge/README.md
  - talks/README.md
type: docs
ordinal: 3000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Story: As maintainer I want the steps from interview to slides written down with a template for each step's file so that every talk is gathered, researched and planned the same way.

The maintainer chose in the planning session of 2026-12-11:
- Each talk starts with an interview held in rounds of questions in a dipo chat.
- After the interview, the assistant files one story for the researcher role. That role writes talks/<slug>/research/*.md and knowledge/<topic>.md, with sources.
- After research comes a planning session that produces talks/<slug>/planning.md.
- After planning, the slides are built in stories, run locally, and optionally exported to PDF.
TALK-1 sets the folder layout this story writes into.

Write docs/process.md. It describes each step: who does it (the maintainer, the assistant in a chat, the researcher role or the developer role), what it takes in, what file it writes, and when the step is done.

Write four templates in docs/templates/:
- interview.md: the fixed rounds the assistant asks. They cover:
  - the goal and the one key message
  - the audience profile and the language
  - length and venue
  - the three to five main points
  - known sources and people
  - demos, live coding and code examples
  - images, video and audio clips
  - dark or light mode and any token overrides
  - deadline and PDF needs
  Each round lists its questions and the answer fields it fills.
- research-note.md: summary, sections, open questions for planning, and a sources list with link, title and day read.
- knowledge-topic.md: the same shape for a topic shared across talks, plus a list of the talks that link to it.
- planning.md: talk metadata (audience profile, language, mode, duration) followed by one block per slide. Each block has the title, the key message, the layout, the content, the code or media, the click steps and the speaker notes.

The slide framework is not chosen yet (TALK-2's spike decides). Keep the templates free of framework syntax.

## Change
feature

## Problem
There is no written process or template for the interview, research and planning steps every talk goes through.

## Cause
TALK-1 creates the folders but nothing defines what goes into research/, knowledge/ or planning.md.

## Seen
Maintainer's planning session on 2026-12-11.

## Origin
The maintainer chose interviews in rounds in dipo chat and a researcher role writing the notes, in this session.

## Fix
docs/process.md and four framework-free templates in docs/templates/.

## How
Write docs/process.md with the five steps and their roles.
Write interview.md with the rounds from the context.
Write research-note.md and knowledge-topic.md with sources.
Write planning.md with metadata and per-slide blocks.
Link them from talks/README.md and knowledge/README.md.

## Effort
S: Markdown only, five new files and two small README edits.

## Architecture
New docs/templates/ folder that the later new-talk command copies from.

## What it does not do
- Writes no style guide or audience profiles; that is its own story
- Adds no command that creates a talk from the templates
- Uses no slide framework syntax

## ADR lines that change
None.

## Risks and choices
- other: The audience profile names are fixed by the style guide story; the templates refer to them by name only.

```dipo
branch: "TALK-3/write-talk-lifecycle-interview-research"
unknowns: []
test_plan:
  entries:
    - kind: "manual"
      check: "Read docs/process.md"
      expect: "Each of the five steps names who runs it, its input, the file it writes and its done condition"
    - kind: "manual"
      check: "Read docs/templates/interview.md against the rounds listed in the story context"
      expect: "Every round is present with its questions and the answer fields it fills"
    - kind: "manual"
      check: "Read docs/templates/research-note.md and docs/templates/knowledge-topic.md"
      expect: "Both have summary, body, open questions and sources with link, title and day read; the knowledge template also lists linking talks"
    - kind: "manual"
      check: "Read docs/templates/planning.md"
      expect: "It has the metadata block and a per-slide block with all seven fields named in the criteria"
    - kind: "manual"
      check: "Read talks/README.md and knowledge/README.md, and search the templates for framework syntax such as slide separators or HTML section tags"
      expect: "Both READMEs link to docs/process.md and their template; no template holds framework syntax"
```
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 docs/process.md describes the steps interview, research, planning, slides and optional PDF export, each with who runs it, its input, the file it writes and when it is done
- [x] #2 docs/templates/interview.md lists the interview rounds named in the context, each with its questions and the answer fields it fills
- [x] #3 docs/templates/research-note.md has sections for summary, body, open questions for planning and sources, each source with link, title and day read
- [x] #4 docs/templates/knowledge-topic.md has the research-note shape plus a list of the talks that link to the topic
- [x] #5 docs/templates/planning.md has a metadata block for audience profile, language, mode and duration, and a per-slide block with title, key message, layout, content, code or media, click steps and speaker notes
- [x] #6 talks/README.md and knowledge/README.md link to docs/process.md and to the template each folder uses
- [x] #7 No template contains syntax of a specific slide framework
<!-- AC:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Closed 2026-12-11 15:28 UTC
- Criteria met: 7 of 7 (as the worker reported them)
- Loops: 0; CI attempts: 0 (red heads, reviewed or closed out, before this close-out)
- Review rounds: 1, failed 0
- Budget used: 22,758 of 800,000 tokens
- Runs: 1; resumes: 0
- Parks: none
- Grants: none
- Web calls: 0 searches, 0 fetches
- Proposals filed: 0
<!-- SECTION:FINAL_SUMMARY:END -->
