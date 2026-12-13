---
id: TALK-7
title: Add strict TypeScript and the profile-limit test to pnpm verify
status: Done
assignee: []
created_date: '2026-12-11 15:06'
updated_date: '2026-12-13 17:53'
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
  - README.md
modified_files:
  - README.md
  - package.json
  - pnpm-lock.yaml
  - tests/style-profiles.test.ts
  - tsconfig.base.json
  - tsconfig.json
  - vitest.config.ts
type: task
ordinal: 7000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Story: As maintainer I want pnpm verify to also typecheck and test the audience profile limits so that a profile can never loosen the base style rules without the check failing.

## Replaces TALK-5
This story replaces TALK-5 (Add root tooling and one verify command with a first profile test). On 2026-12-11 the maintainer chose to keep the slim TALK-6 and add this top-up instead of TALK-5. TALK-6 added Prettier, markdownlint and pnpm verify; this story adds strict TypeScript, Vitest and the profile-limit test.

## Problem
After TALK-6, pnpm verify runs only the Prettier check and markdownlint. Nothing checks that the audience profiles of TALK-4 keep their machine-readable limits, or that no profile loosens the base rules of docs/style/guide.md. A later slide style check will read those limits, so a broken or loosened profile would silently weaken every talk that names it.

## Why this
One cheap test over the profile frontmatter guards shared rules, which fits the standing rule that automated tests are added only where they are cheap and guard shared code. A strict TypeScript base is set once, here, so later packages (the theme, the components) extend it instead of each inventing their own. The CI workflow is left out: dipo's Ready gate (rule R31) lets only dipo or the maintainer write files under .github/, so the maintainer adds it by hand.

## How
1. Add typescript, vitest and a YAML parser (such as yaml) as root dev dependencies, pinned in the lockfile.
2. Add a strict tsconfig.base.json at the root for later packages to extend, and a root tsconfig.json that extends it and covers tests/.
3. Create a new tests/ folder at the repository root and write tests/style-profiles.test.ts in it. The test reads every docs/style/profiles/*.md, parses its YAML frontmatter and asserts:
   - each profile holds id, language, maxWords, maxBullets, maxCodeLines, liveCoding and codeCaption
   - no limit is looser than the base: 30 words, 6 bullets, 15 code lines
   Keep the base values as named constants with a comment pointing to docs/style/guide.md.
4. Extend TALK-6's pnpm verify so it runs the Prettier check, markdownlint, typecheck and tests in that order, stopping at the first failure. Keep TALK-6's exclusions of backlog/ and .dipo/.
5. Document the new steps in the root README.

## New paths
This story creates these paths, none of which exist on the base: the folder tests/ with tests/style-profiles.test.ts, and the root files tsconfig.base.json, tsconfig.json and vitest.config.ts.

Keep the root free of slide framework config. Write nothing under .github/.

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
- [x] #1 The root package.json has typescript, vitest and a YAML parser as dev dependencies, pinned in pnpm-lock.yaml
- [x] #2 A strict tsconfig.base.json exists at the root, and a root tsconfig.json extends it and covers tests/
- [x] #3 pnpm verify at the root runs the Prettier check, markdownlint, typecheck and tests in that order and exits non-zero at the first failure
- [x] #4 tests/style-profiles.test.ts fails, naming the file and the field, when a profile in docs/style/profiles lacks one of id, language, maxWords, maxBullets, maxCodeLines, liveCoding or codeCaption
- [x] #5 tests/style-profiles.test.ts fails when a profile sets maxWords above 30, maxBullets above 6 or maxCodeLines above 15, and holds these base values as named constants with a comment pointing to docs/style/guide.md
- [x] #6 pnpm verify passes on the repository after this story, and the root README.md documents the typecheck and test steps
<!-- AC:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Parked 2026-12-13 14:54 UTC: budget-exceeded
- Detail: no part handed; time cap reached: 94 of 90 minutes since the worker started
- Run: run_01M9QQ8BDKR4KZK9EQZRDD3KNF
- Criteria met: 0 of 6 (as the worker reported them)
- Loops: 0 of 5; CI attempts: 0 of 2
- Review rounds: 0, failed 0 of 3
- Budget used: 91,009 of 800,000 tokens; 4 of 200 turns; 94 of 90 minutes
- Last good commit: 12741f9a6a3a463a6532e3a96c2561197223fbb4

Resumed 2026-12-13 14:55 UTC; grants: budget +800,000 tokens, +200 turns, +90 minutes; note: Your time cap ran out mostly outside your work: the box install took 30 minutes (no package cache yet) and dipo's daemon was restarted at 14:24, which started you a new session at 14:26. Go on with t…
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Closed 2026-12-13 17:53 UTC
- Criteria met: 6 of 6 (as the worker reported them)
- Loops: 1; CI attempts: 0 (red heads, reviewed or closed out, before this close-out)
- Review rounds: 1, failed 0
- Budget used: 121,800 of 1,600,000 tokens
- Runs: 1; resumes: 2
- Parks: 2
  - 2026-12-13 10:58 UTC by-maintainer: Broken install scripts
  - 2026-12-13 14:54 UTC budget-exceeded: no part handed; time cap reached: 94 of 90 minutes since the worker started
- Grants: 1
  - 2026-12-13 14:55 UTC budget +800,000 tokens, +200 turns, +90 minutes
- Web calls: 0 searches, 0 fetches
- Proposals filed: 0
<!-- SECTION:FINAL_SUMMARY:END -->
