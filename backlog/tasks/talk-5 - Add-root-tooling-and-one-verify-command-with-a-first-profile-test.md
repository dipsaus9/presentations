---
id: TALK-5
title: Add root tooling and one verify command with a first profile test
status: Ready
assignee: []
created_date: '2026-12-11 14:59'
updated_date: '2026-12-11 14:59'
labels:
  - 'tier:M'
  - 'role:developer'
milestone: m-0
dependencies:
  - TALK-1
  - TALK-4
references:
  - package.json
  - pnpm-lock.yaml
  - tsconfig.base.json
  - vitest.config.ts
  - .prettierrc
  - .prettierignore
  - .markdownlint-cli2.jsonc
  - tests/style-profiles.test.ts
  - .github/workflows/verify.yml
  - README.md
type: task
ordinal: 5000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Story: As maintainer I want one command that checks formatting, Markdown, types and tests across the whole repository so that every story, talk and research note is held to the same quality bar automatically.

After TALK-1, TALK-3 and TALK-4, the repository holds a pnpm workspace and Markdown documents. Nothing checks them yet: every test plan so far is a manual reading. The maintainer asked for a high quality standard and strict style guides (planning session of 2026-12-11).

Add these root dev dependencies, pinned in the lockfile:
- TypeScript, with a strict tsconfig.base.json at the root that later packages extend
- Vitest
- Prettier
- markdownlint-cli2

Add a root script, pnpm verify. It runs, in order, the format check, Markdown lint, typecheck and tests, and stops with a non-zero exit at the first failure.

Configure markdownlint so the existing docs and templates pass. It must accept YAML frontmatter, and templates may hold placeholder headings.

Add the first real test, tests/style-profiles.test.ts. It reads every docs/style/profiles/*.md and parses its YAML frontmatter. It asserts that each profile holds id, language, maxWords, maxBullets, maxCodeLines, liveCoding and codeCaption, and that no limit is looser than the base rules of docs/style/guide.md: 30 words, 6 bullets, 15 code lines. Keep the base values as named constants in the test, with a comment pointing to the guide.

Add .github/workflows/verify.yml. It runs pnpm verify on pull requests, using the Node line from .nvmrc and the pinned pnpm.

Keep the root free of slide framework config: TALK-2's spike decides the framework.

## Change
feature

## Problem
Nothing checks the repository automatically; formatting, Markdown and the profile limits are only read by hand.

## Cause
TALK-1 adds no lint or CI by design, and no story has added tooling since.

## Seen
Maintainer's planning session on 2026-12-11, while planning after TALK-4.

## Origin
TALK-1's 'What it does not do' leaves lint and CI out; the maintainer asked for a high, strict quality standard.

## Fix
Root TypeScript, Vitest, Prettier and markdownlint, one pnpm verify script, a profile-limit test and a CI workflow.

## How
Add the dev dependencies and a strict tsconfig.base.json.
Configure Prettier and markdownlint so the existing docs pass.
Write tests/style-profiles.test.ts against docs/style/profiles.
Add the pnpm verify script and .github/workflows/verify.yml.
Document pnpm verify in the README.

## Effort
M: several config files, one real test and a CI workflow, no product code.

## Architecture
New root toolchain and pnpm verify entry point; a CI workflow on pull requests.

## What it does not do
- Builds no style check of slides; that waits for the framework decision
- Adds no framework-specific lint or config
- Changes no rule of the style guide or the profiles

## ADR lines that change
None.

## Risks and choices
- other: Adds a GitHub Actions workflow the maintainer did not ask for; decline or edit it out if CI is not wanted.
- other: The base limits are repeated as constants in the test; a change to the guide must change them too.

```dipo
branch: "TALK-5/add-root-tooling-one-verify-command"
unknowns: []
test_plan:
  entries:
    - kind: "automated"
      check: "tests/style-profiles.test.ts passes on the three profiles of docs/style/profiles"
    - kind: "automated"
      check: "tests/style-profiles.test.ts holds cases with an in-memory profile that lacks a field and one that sets maxCodeLines to 16, and both are reported as failures"
    - kind: "manual"
      check: "Run pnpm verify at the repository root on a clean clone"
      expect: "Format check, Markdown lint, typecheck and tests run in that order and the command exits 0"
    - kind: "manual"
      check: "Change maxWords in one profile to 40 and run pnpm verify"
      expect: "The test step fails naming that profile and the command exits non-zero"
    - kind: "manual"
      check: "Open a pull request with this story's branch"
      expect: "The verify workflow runs pnpm verify and passes"
```
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 The root package.json has typescript, vitest, prettier and markdownlint-cli2 as dev dependencies, pinned in pnpm-lock.yaml
- [ ] #2 A strict tsconfig.base.json exists at the root for later packages to extend
- [ ] #3 pnpm verify at the root runs the format check, Markdown lint, typecheck and tests in that order and exits non-zero on the first failure
- [ ] #4 tests/style-profiles.test.ts fails when a profile in docs/style/profiles lacks one of id, language, maxWords, maxBullets, maxCodeLines, liveCoding or codeCaption
- [ ] #5 tests/style-profiles.test.ts fails when a profile sets maxWords above 30, maxBullets above 6 or maxCodeLines above 15
- [ ] #6 pnpm verify passes on the repository as it stands after this story, docs and templates included
- [ ] #7 The workflow .github/workflows/verify.yml runs pnpm verify on pull requests with the Node line from .nvmrc
- [ ] #8 The root README.md documents pnpm verify and what it checks
<!-- AC:END -->
