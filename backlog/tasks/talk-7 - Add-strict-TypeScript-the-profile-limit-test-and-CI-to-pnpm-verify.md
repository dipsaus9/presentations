---
id: TALK-7
title: 'Add strict TypeScript, the profile-limit test and CI to pnpm verify'
status: Refined
assignee: []
created_date: '2026-12-11 15:06'
updated_date: '2026-12-13 09:24'
labels:
  - 'tier:M'
  - 'role:developer'
milestone: m-0
dependencies:
  - TALK-4
  - TALK-6
references:
  - package.json
  - pnpm-lock.yaml
  - tsconfig.base.json
  - tsconfig.json
  - vitest.config.ts
  - tests/style-profiles.test.ts
  - .github/workflows/verify.yml
  - README.md
type: task
ordinal: 7000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Story: As maintainer I want pnpm verify to also typecheck, test the audience profile limits and run on every pull request so that a profile can never loosen the base style rules without the check failing.

## Replaces TALK-5
This story replaces TALK-5 (Add root tooling and one verify command with a first profile test). On 2026-12-11 the maintainer chose to keep the slim TALK-6 and add this top-up instead of TALK-5. TALK-5's work is split this way:
- TALK-6 adds Prettier, markdownlint and pnpm verify.
- This story adds strict TypeScript, Vitest, the profile-limit test and the CI workflow.
TALK-5 is dropped by the maintainer's command and must not run next to this story.

## Problem
TALK-6 gives the repository pnpm verify with the Prettier check and markdownlint only. Nothing checks that the audience profiles of TALK-4 keep their machine-readable limits, or that no profile loosens the base rules of docs/style/guide.md. A later slide style check will read those limits, so a broken or loosened profile would silently weaken every talk that names it. Nothing runs pnpm verify on a pull request either.

## Why this
One cheap test over the profile frontmatter guards shared rules, which fits the standing rule that automated tests are added only where they are cheap and guard shared code. A strict TypeScript base is set once, here, so later packages (the theme, the components) extend it instead of each inventing their own.

## How
1. Add typescript, vitest and a YAML parser (such as yaml) as root dev dependencies, pinned in the lockfile.
2. Add a strict tsconfig.base.json at the root for later packages to extend, and a root tsconfig.json that extends it and covers tests/.
3. Write tests/style-profiles.test.ts. It reads every docs/style/profiles/*.md, parses its YAML frontmatter and asserts:
   - each profile holds id, language, maxWords, maxBullets, maxCodeLines, liveCoding and codeCaption
   - no limit is looser than the base: 30 words, 6 bullets, 15 code lines
   Keep the base values as named constants with a comment pointing to docs/style/guide.md.
4. Extend TALK-6's pnpm verify so it runs the Prettier check, markdownlint, typecheck and tests in that order, stopping at the first failure. Keep TALK-6's exclusions of backlog/ and .dipo/.
5. Add .github/workflows/verify.yml that runs pnpm verify on pull requests, with the Node line from .nvmrc and pnpm from the packageManager field. Document the new steps in the root README.

Keep the root free of slide framework config: TALK-2's spike decides the framework.

## Change
feature

## Problem
With TALK-6 alone, pnpm verify checks only formatting and Markdown; nothing guards the profile limits, typechecks or runs on pull requests.

## Cause
TALK-6 leaves out a test runner, CI and TypeScript by design (backlog/tasks/talk-6 lines 81 to 83); this story takes those parts over from TALK-5.

## Seen
Maintainer's planning session on 2026-12-11, when choosing to keep TALK-6 and add a top-up.

## Origin
The maintainer chose TALK-6 plus this top-up over the full tooling story TALK-5, which this story replaces.

## Fix
Strict TypeScript base, one profile-limit test, typecheck and test steps in pnpm verify, and a CI workflow.

## How
Add typescript, vitest and a YAML parser.
Add tsconfig.base.json and a root tsconfig.json covering tests/.
Write tests/style-profiles.test.ts against docs/style/profiles.
Extend pnpm verify with typecheck and tests; add .github/workflows/verify.yml.
Document the new steps in the README.

## Effort
M: several config files, one real test, a CI workflow and a change to TALK-6's verify script.

## Architecture
Root TypeScript base for later packages; pnpm verify gains typecheck and test steps; a CI workflow on pull requests. Replaces TALK-5.

## What it does not do
- Builds no style check of slide content; that waits for the framework decision
- Adds no framework-specific config or lint
- Changes no rule of the style guide or the profiles
- Tests nothing beyond the profile frontmatter
- Does not drop TALK-5 itself; the maintainer drops it with the command dipo drop TALK-5

## ADR lines that change
None.

## Risks and choices
- other: The base limits are repeated as constants in the test; a change to docs/style/guide.md must change them too.
- other: TALK-5 is still Ready until the maintainer runs dipo drop TALK-5; if it runs, it overlaps TALK-6 and this story.

```dipo
branch: "TALK-7/add-strict-typescript-profile-limit-test"
unknowns: []
test_plan:
  entries:
    - kind: "manual"
      check: "Run pnpm verify at the repository root on a clean clone"
      expect: "The Prettier check, markdownlint, typecheck and tests run in that order and the command exits 0"
    - kind: "manual"
      check: "Set maxWords to 40 in one profile under docs/style/profiles, run pnpm verify, then revert"
      expect: "The test step fails naming that profile and the command exits non-zero"
    - kind: "manual"
      check: "Remove the codeCaption line from one profile's frontmatter, run pnpm verify, then revert"
      expect: "The test step fails naming that profile and the missing field"
    - kind: "manual"
      check: "Open a pull request from this story's branch"
      expect: "The verify workflow runs pnpm verify on the pull request and passes"
    - kind: "automated"
      check: "tests/style-profiles.test.ts passes on the three profiles technical-en, manager-en and manager-nl"
```
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 The root package.json has typescript, vitest and a YAML parser as dev dependencies, pinned in pnpm-lock.yaml
- [ ] #2 A strict tsconfig.base.json exists at the root, and a root tsconfig.json extends it and covers tests/
- [ ] #3 pnpm verify at the root runs the Prettier check, markdownlint, typecheck and tests in that order and exits non-zero at the first failure
- [ ] #4 tests/style-profiles.test.ts fails, naming the file and the field, when a profile in docs/style/profiles lacks one of id, language, maxWords, maxBullets, maxCodeLines, liveCoding or codeCaption
- [ ] #5 tests/style-profiles.test.ts fails when a profile sets maxWords above 30, maxBullets above 6 or maxCodeLines above 15, and holds these base values as named constants with a comment pointing to docs/style/guide.md
- [ ] #6 The workflow .github/workflows/verify.yml runs pnpm verify on pull requests, using the Node line from .nvmrc and the pnpm version from the packageManager field
- [ ] #7 pnpm verify passes on the repository after this story, and the root README.md documents the typecheck and test steps
<!-- AC:END -->
