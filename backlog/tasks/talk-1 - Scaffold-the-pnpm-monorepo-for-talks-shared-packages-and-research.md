---
id: TALK-1
title: 'Scaffold the pnpm monorepo for talks, shared packages and research'
status: Done
assignee: []
created_date: '2026-12-11 14:45'
updated_date: '2026-12-11 15:04'
labels:
  - 'tier:M'
  - 'role:developer'
milestone: m-0
dependencies: []
references:
  - package.json
  - pnpm-workspace.yaml
  - .nvmrc
  - .gitignore
  - README.md
  - packages/README.md
  - talks/README.md
  - knowledge/README.md
  - docs/decisions/0001-repository-layout.md
modified_files:
  - .gitignore
  - .nvmrc
  - README.md
  - docs/decisions/0001-repository-layout.md
  - knowledge/README.md
  - package.json
  - packages/README.md
  - pnpm-lock.yaml
  - pnpm-workspace.yaml
  - talks/README.md
type: task
ordinal: 1000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Story: As maintainer I want a pnpm workspace with fixed places for talks, shared packages and shared research so that every new presentation starts from the same setup.

The repository holds only a one-line README and the backlog. The maintainer chose in the planning session of 2026-12-11:

- A pnpm monorepo. Shared code lives in packages/ (later: the theme and the shared components). Each talk is its own workspace package in talks/<kebab-slug>/.
- Research per talk plus a shared library. Each talk keeps its own research in talks/<slug>/research/*.md. Facts that belong to a topic rather than one talk go in knowledge/<topic>.md, and talks link to them instead of copying them.
- Each talk folder will hold: research/ (interview notes and sources), planning.md (the slide plan from the planning session), the slides source, and assets/ (images, video, audio).
- The talk lifecycle: an interview session, then research written down, then a planning session, then slides, then running locally with an optional PDF export. Talks are never hosted.

The slide framework is not chosen yet: a spike will decide between Slidev and reveal.js. Install no framework here. Keep the root free of framework config.

Pin pnpm through the packageManager field, and pin the Node LTS line in .nvmrc with a matching engines field. Record the layout as the first decision record in docs/decisions/, in a short ADR format: Status, Context, Decision, Consequences.

## Change
feature

## Problem
The repo has no workspace, so there is no shared place for talks, shared packages or research notes.

## Cause
The repository holds only README.md:1 and the backlog; nothing has been built yet.

## Seen
Maintainer's planning session on 2026-12-11.

## Origin
The maintainer chose a pnpm monorepo with per-talk research plus a shared knowledge library in this session.

## Fix
A pnpm workspace skeleton with packages/, talks/ and knowledge/, folder READMEs and ADR 0001.

## How
Add pnpm-workspace.yaml with packages/* and talks/*.
Add root package.json (private, packageManager, engines) and .nvmrc.
Add a README to packages/, talks/ and knowledge/ with naming rules.
Write docs/decisions/0001-repository-layout.md and update the root README with the lifecycle.

## Effort
M: no framework code, but nine files across config, four READMEs and the first ADR that sets the conventions every later story follows.

## Architecture
New pnpm workspace: packages/* and talks/* packages, a knowledge/ folder and docs/decisions/.

## What it does not do
- Installs no slide framework; the spike decides Slidev or reveal.js
- Builds no theme, components or style guide
- Adds no command that creates a new talk
- Adds no lint or CI

## ADR lines that change
- docs/decisions/0001-repository-layout.md, Decision: new line: A pnpm monorepo: shared code in packages/, one workspace package per talk in talks/<slug>/ with its own research/, shared topic research in knowledge/<topic>.md, linked not copied.

## Risks and choices
- other: The Node line is pinned before the framework is chosen; the spike may need to raise it.

```dipo
branch: "TALK-1/scaffold-pnpm-monorepo-talks-shared"
unknowns: []
test_plan:
  entries:
    - kind: "manual"
      check: "Read pnpm-workspace.yaml at the repository root"
      expect: "Its packages list holds exactly the globs packages/* and talks/*"
    - kind: "manual"
      check: "Read the root package.json and .nvmrc side by side"
      expect: "package.json has private true, a packageManager field pinning a pnpm version, and engines.node naming the same Node LTS line as .nvmrc"
    - kind: "manual"
      check: "On a clean clone, run pnpm install at the repository root"
      expect: "It completes without error and pnpm-lock.yaml exists at the root"
    - kind: "manual"
      check: "Read packages/README.md, talks/README.md and knowledge/README.md"
      expect: "Each names what belongs in the folder and its naming rule; talks/README.md lists research/, planning.md, slides source and assets/"
    - kind: "manual"
      check: "Read the root README.md"
      expect: "It describes packages/, talks/ and knowledge/ and the lifecycle in order: interview, research, planning, slides, optional PDF export"
    - kind: "manual"
      check: "Read docs/decisions/0001-repository-layout.md"
      expect: "Status is Accepted and the Decision section names packages/, talks/<slug>/ with research/, and knowledge/<topic>.md linked not copied"
```
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 The root pnpm-workspace.yaml lists packages/* and talks/* as workspace globs
- [x] #2 The root package.json is private, pins pnpm through its packageManager field and sets engines.node to the Node LTS line written in .nvmrc
- [x] #3 packages/README.md, talks/README.md and knowledge/README.md each state what belongs in that folder and its naming rule (talks/<kebab-slug>/, knowledge/<topic>.md)
- [x] #4 talks/README.md describes the folder of one talk: research/, planning.md, the slides source and assets/
- [x] #5 docs/decisions/0001-repository-layout.md records the monorepo layout and the research placement with status Accepted
- [x] #6 The root README.md explains the layout and the talk lifecycle from interview to research, planning, slides and optional PDF export
- [x] #7 Running pnpm install at the root of a clean clone completes without error and writes pnpm-lock.yaml
<!-- AC:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Closed 2026-12-11 15:04 UTC
- Criteria met: 7 of 7 (as the worker reported them)
- Loops: 0; CI attempts: 0 (red heads, reviewed or closed out, before this close-out)
- Review rounds: 1, failed 0
- Budget used: 25,473 of 800,000 tokens
- Runs: 1; resumes: 0
- Parks: none
- Grants: none
- Web calls: 0 searches, 0 fetches
- Proposals filed: 0
<!-- SECTION:FINAL_SUMMARY:END -->
