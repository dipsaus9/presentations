---
id: TALK-9
title: Pin Node 26 LTS instead of Node 24
status: Done
assignee: []
created_date: '2026-12-13 09:27'
updated_date: '2026-12-13 17:59'
labels:
  - 'tier:S'
  - 'role:developer'
milestone: m-0
dependencies:
  - TALK-6
references:
  - .nvmrc
  - package.json
  - pnpm-lock.yaml
modified_files:
  - .nvmrc
  - package.json
type: chore
ordinal: 9000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Story: As maintainer I want the repository pinned to Node 26, the current LTS line, so that talks and tooling run on the newest supported Node and stay supported until 2029.

## Problem
The repository pins Node 24: .nvmrc holds 24 and the root package.json sets engines.node to 24.x (line 6). Node 24 entered Maintenance on 2026-10-20; Node 26 became Active LTS on 2026-10-28 and is supported until 2029-04-30.

## Why this
ADR 0001 (Decision, line 17) pins "the Node LTS line in .nvmrc and engines.node". Node 26 is now that line, so moving the pin follows the ADR and changes no decision. The maintainer asked for Node 26 on 2026-12-13.

## How
1. Set .nvmrc to 26.
2. Set engines.node in the root package.json to 26.x.
3. Run pnpm install --frozen-lockfile and pnpm verify on Node 26. If the lockfile has to change, regenerate it with the pinned pnpm and commit it.
4. Search the repository for other Node 24 mentions outside backlog/ and node_modules/, and update any that pin a version.

## Change
improvement

## Problem
The repository pins Node 24, which left Active LTS on 2026-10-20.

## Cause
.nvmrc:1 holds 24 and package.json:6 sets engines.node to 24.x, pinned by TALK-1 when 24 was the LTS line.

## Seen
Maintainer on 2026-12-13, from PR #18 on the floor.

## Origin
ADR 0001 line 17 pins the Node LTS line; TALK-1 set it to 24 before Node 26 became LTS on 2026-10-28.

## Fix
Pin Node 26 in .nvmrc and engines.node.

## How
Set .nvmrc to 26.
Set engines.node to 26.x in the root package.json.
Run the frozen install and pnpm verify on Node 26; regenerate the lockfile only if needed.
Remove any other Node 24 pin outside backlog/ and .dipo/.

## Effort
S: two one-line changes and a check run; no new code.

## Architecture
none

## What it does not do
- Changes no ADR: ADR 0001 pins the LTS line, which is now 26
- Does not change the pinned pnpm version
- Does not fix the failing frozen install unless the Node pin is its cause
- Adds no CI; TALK-7 adds the workflow, which reads .nvmrc

## ADR lines that change
None.

## Risks and choices
- other: dipo runs the frozen install before every story; if it still fails on main, this story cannot start and the two lines must be changed on main by hand.
- other: Slidev and playwright-chromium from the spikes must install on Node 26; if one does not, the story records the error rather than pinning back.

```dipo
branch: "TALK-9/pin-node-26-lts-instead-node-24"
unknowns: []
test_plan:
  entries:
    - kind: "manual"
      check: "Read .nvmrc and the engines field of the root package.json"
      expect: ".nvmrc holds 26 and engines.node is 26.x"
    - kind: "manual"
      check: "In a clean clone, switch to Node 26 (nvm use), run pnpm install --frozen-lockfile, then pnpm verify"
      expect: "Both complete without error and node --version prints v26"
    - kind: "manual"
      check: "Search the repository outside backlog/, .dipo/ and node_modules/ for a Node 24 pin such as 24.x or a lone 24 in .nvmrc"
      expect: "No Node 24 pin remains"
```
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 The file .nvmrc at the repository root holds 26
- [x] #2 The root package.json sets engines.node to 26.x
- [ ] #3 On Node 26 with the pnpm version from the packageManager field, pnpm install --frozen-lockfile at the root of a clean clone completes without error
- [ ] #4 pnpm verify at the root passes on Node 26
- [x] #5 No file outside backlog/, .dipo/ and node_modules/ still pins Node 24
<!-- AC:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Closed 2026-12-13 17:59 UTC
- Criteria met: 3 of 5 (as the worker reported them)
- Loops: 0; CI attempts: 0 (red heads, reviewed or closed out, before this close-out)
- Review rounds: 1, failed 0
- Budget used: 20,195 of 500,000 tokens
- Runs: 1; resumes: 0
- Parks: none
- Grants: none
- Web calls: 0 searches, 0 fetches
- Proposals filed: 0
<!-- SECTION:FINAL_SUMMARY:END -->
