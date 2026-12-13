---
id: TALK-6
title: 'Add Prettier, markdownlint and one verify command'
status: Done
assignee: []
created_date: '2026-12-11 14:59'
updated_date: '2026-12-13 09:19'
labels:
  - 'tier:S'
  - 'role:developer'
milestone: m-0
dependencies:
  - TALK-1
  - TALK-3
  - TALK-4
references:
  - package.json
  - pnpm-lock.yaml
  - .prettierrc
  - .prettierignore
  - .markdownlint-cli2.jsonc
  - README.md
modified_files:
  - .markdownlint-cli2.jsonc
  - .prettierignore
  - .prettierrc
  - README.md
  - docs/decisions/0002-slide-framework.md
  - docs/templates/interview.md
  - docs/templates/knowledge-topic.md
  - docs/templates/research-note.md
  - package.json
  - pnpm-lock.yaml
  - spikes/revealjs/export-pdf.mjs
  - spikes/revealjs/index.html
  - spikes/revealjs/main.js
  - spikes/revealjs/styles.css
  - spikes/slidev/styles/index.css
  - spikes/tokens/package.json
type: chore
ordinal: 6000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Story: As maintainer I want one command that formats and lints the repository's own files so that research notes, templates and the style guide stay consistent without my checking them by hand.

## Problem
Nothing keeps the repository's Markdown and config files consistently formatted. Research notes, templates, the style guide and the profiles from TALK-1, TALK-3 and TALK-4 will drift apart in style.

## Why this
Prettier and markdownlint catch formatting drift with one command and no test suite. That fits the maintainer's rule (2026-12-11) that slides are tested by hand and automated testing comes second. The folders dipo manages, backlog/ and .dipo/, are left out: dipo writes them in its own format, so the check covers only files the maintainer and the roles write.

## How
1. Add prettier and markdownlint-cli2 as root dev dependencies, pinned in the lockfile.
2. Exclude backlog/, .dipo/, node_modules/ and pnpm-lock.yaml in .prettierignore and in the ignores of .markdownlint-cli2.jsonc.
3. Configure markdownlint so the remaining documents pass:
   - YAML frontmatter is allowed (the profiles use it).
   - Templates may hold placeholder headings and empty sections.
   - Line length is not enforced.
4. Add two root scripts. pnpm format writes Prettier formatting. pnpm verify runs the Prettier check, then markdownlint, and exits non-zero at the first failure.
5. Run pnpm format once so the repository starts clean, and document both scripts in the root README.

Add no test runner, no TypeScript config and no CI. Keep the root free of slide framework config: TALK-2's spike decides the framework.

## Change
feature

## Problem
Nothing keeps the repository's Markdown and config files consistently formatted.

## Cause
TALK-1 adds no lint by design, and no story has added formatting or Markdown lint since.

## Seen
Maintainer's planning session on 2026-12-11.

## Origin
TALK-1's 'What it does not do' leaves lint out; the maintainer asked for strict style, with manual testing as the main check.

## Fix
Prettier and markdownlint-cli2 at the root, with pnpm format and pnpm verify, skipping dipo's folders.

## How
Add the two dev dependencies.
Exclude backlog/, .dipo/, node_modules/ and the lockfile in both tools.
Configure markdownlint for frontmatter, templates and long prose lines.
Add pnpm format and pnpm verify, run format once, document both in the README.

## Effort
S: two dev dependencies, three config files and two scripts.

## Architecture
New root pnpm verify entry point for formatting and Markdown lint over the repository's own files.

## What it does not do
- Adds no test runner or automated tests; the maintainer tests slides by hand
- Adds no CI workflow
- Adds no TypeScript config; the framework stories add it if needed
- Lints nothing under backlog/ or .dipo/, which dipo manages
- Builds no style check of slide content; that waits for the framework decision

## ADR lines that change
None.

## Risks and choices
- other: Overlaps the filed full tooling story; confirm only if that story is dropped, otherwise decline this one.

```dipo
branch: "TALK-6/add-prettier-markdownlint-one-verify"
unknowns: []
test_plan:
  entries:
    - kind: "manual"
      check: "Read package.json and pnpm-lock.yaml"
      expect: "prettier and markdownlint-cli2 are dev dependencies with versions resolved in the lockfile"
    - kind: "manual"
      check: "Run pnpm verify at the repository root on a clean clone, with backlog/ task files and .dipo/ present"
      expect: "The Prettier check and markdownlint run, report no file under backlog/ or .dipo/, and the command exits 0"
    - kind: "manual"
      check: "Read .prettierignore and .markdownlint-cli2.jsonc"
      expect: "Both exclude backlog/, .dipo/, node_modules/ and pnpm-lock.yaml"
    - kind: "manual"
      check: "Add a heading without a blank line after it in a docs file and run pnpm verify"
      expect: "markdownlint reports the file and line and the command exits non-zero"
    - kind: "manual"
      check: "Break the indentation of a JSON file outside the excluded folders, run pnpm verify, then pnpm format and pnpm verify again"
      expect: "The first verify fails on the Prettier check; after pnpm format the second verify passes"
    - kind: "manual"
      check: "Read the root README.md"
      expect: "It documents pnpm format and pnpm verify and what each checks or changes"
```
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 The root package.json has prettier and markdownlint-cli2 as dev dependencies, pinned in pnpm-lock.yaml
- [x] #2 pnpm format at the root rewrites the files it covers to Prettier formatting
- [x] #3 pnpm verify at the root runs the Prettier check and then markdownlint, and exits non-zero on the first failure
- [x] #4 Both .prettierignore and the ignores of .markdownlint-cli2.jsonc exclude backlog/, .dipo/, node_modules/ and pnpm-lock.yaml
- [x] #5 pnpm verify passes on every file it covers after this story, profiles with frontmatter and templates with placeholders included
- [x] #6 The root README.md documents pnpm format and pnpm verify and what each does
<!-- AC:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Parked 2026-12-11 16:27 UTC: budget-exceeded
- Detail: time cap reached: 45 of 45 minutes since the worker started
- Run: run_01M9JWACWW5NGM2E395XCNX525
- Criteria met: 6 of 6 (as the worker reported them)
- Loops: 0 of 3; CI attempts: 0 of 2
- Review rounds: 0, failed 0 of 3
- Budget used: 19,997 of 500,000 tokens; 7 of 90 turns; 45 of 45 minutes
- Last good commit: 34c75ad11392b1add38d8a9e3cd941b7cbdecae3

Resumed 2026-12-12 11:28 UTC; grants: budget +250,000 tokens, +45 turns, +23 minutes; note: Continue
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Closed 2026-12-13 09:19 UTC
- Criteria met: 6 of 6 (as the worker reported them)
- Loops: 0; CI attempts: 0 (red heads, reviewed or closed out, before this close-out)
- Review rounds: 2, failed 1
- Budget used: 74,618 of 750,000 tokens
- Runs: 1; resumes: 1
- Parks: 1
  - 2026-12-11 16:27 UTC budget-exceeded: time cap reached: 45 of 45 minutes since the worker started
- Grants: 1
  - 2026-12-12 11:28 UTC budget +250,000 tokens, +45 turns, +23 minutes
- Web calls: 0 searches, 1 fetches
- Proposals filed: 0
<!-- SECTION:FINAL_SUMMARY:END -->
