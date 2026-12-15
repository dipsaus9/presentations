# Act 3: 300 dishes

Talk: agentic-engineering-year

## Summary

Tasting every plate works for one table. It stopped working when three hobby repos ran on parallel agents and the maintainer became the slowest station in the kitchen: 920 commits, 488 merged PRs and 355 stories in about 24 days, steered from chat with "Status?", `/usage` and a phone. What scaled was a written process with roles, a separate reviewer, a Ready gate, small stories and permission to stop. Writing things down has its own trap. The process, the prompt and dipo's code kept growing until an audit on day 15 found about 137k source lines and a worker contract that had more than doubled in six days. On 9 Oct 2026 the maintainer moved the mechanical half of the process out of prose and into software (dipo). Their rule became "Text is for intent; code is for limits." dipo's own numbers are honest but not perfect: parks, blocked reviews, and about $850 to $900 of notional cost over two months.

## Body

### 1. Scale and the human bottleneck

What happened:

- From 16 Sep to 9 Oct 2026, three hobby repos were built almost entirely by agents driven by the dipsaus-ai backlog skills: couchcade (party games, phone as controller), cadeauko (a private gift puzzle game) and slaydoku (public daily murder puzzle). Together they have 920 commits, 488 merged PRs and 355 stories Done. The maintainer typed no code (source 1).
- `/backlog-run` picks ready, non-colliding stories, asks for one approval, and dispatches one subagent worker per story, each running backlog-deliver in its own git worktree (source 13). It ran for real: 33 invocations, usually 3 workers at once, and a peak of 5 to 6 story branches alive at once on slaydoku (source 1). The slaydoku config says `maxAgents: 3`, `review.enabled: true`, `maxRounds: 3` (source 10). In chat the maintainer asked for more ("You can put N at 5"), but the file stayed at 3 (source 1).
- couchcade, day one (16 Sep): `/backlog-plan` with "Work this out like a full development team … I don't want to spend time validting code" produced 23 epics and 182 stories, merged as 23 plan PRs that afternoon (source 1). At 16:42 the maintainer started the first full `/backlog-run` and wrote "I am going to watch a movie". 60 PRs merged by the end of that day (source 1).
- The slaydoku night: the maintainer signed off at 23:03 on Sat 26 Sep ("Ik ga slapen, voor vragen morgen ochtend"). Between 00:00 and 02:59 on Sun 27 Sep, 52 commits landed, PRs #3 to #12, 8 stories of epic SLAY-1 (sources 1, 8, 9). The 52 include 10 GitHub merge commits and 4 merge-from-main commits. Squash merging started only at PR #14 (source 1). The epic closed at 03:34 and the site went live the same day (source 1).
- Most work did not happen at night. Weekday office hours carry 36 to 53% of commits per repo. Nights (00 to 06) carry 2 to 24% (source 1). The slaydoku night is the only one like it in that repo (source 1).
- Planning scaled better than the human step. All 15 "Owner playtest" stories in the couchcade backlog are still To Do (14 games plus party mode) (source 11). couchcade paused on 23 Sep with 101 stories To Do and was never resumed, apart from one 2-minute attempt on 9 Oct (source 1).

What it cost the maintainer:

- In August, in dipsaus-ai, 27 of their typed prompts were short "Approve" / "Merged, continue" style replies. The chat-history digest calls it "the human as the slowest CI step" (source 2).
- In the three hobby repos, 32 prompts were "Status?" or "What is running?" (source 1).
- `/usage` was typed 53 times across the four hobby repos (borrel-35 5, couchcade 23, cadeauko 14, slaydoku 11). Model tiers were rewritten in chat four times in three days on couchcade, after "I'm running out often" (source 1).
- One couchcade orchestrator chat ran 169 hours (16 Sep 12:28 to 23 Sep 13:26), with 152 prompts and 4 `/compact`s. A cadeauko chat ran 144 hours (source 1). All orchestration state lived in that chat, memory files and a `docs/handoff.md` (source 1).
- Workers died silently. couchcade memory: "Background workers can silently die after doing real work but before reporting back (no stall notification, ListAgents just shows "completed" with no handback)" (source 1).
- A permission classifier blocked `git push` at night twice. On 24/25 Sep (cadeauko): "auto-mode classifier denied `git push` ("Out-of-Place Publication")". All later stories depended on that one, so zero merged overnight. The maintainer's first prompt the next morning was "Why do you not have permission?". It happened again on 8/9 Oct (slaydoku) (source 1).
- On 10 Oct, setting up dipo, the maintainer answered about 90 decisions as single letters ("A", "B") in one day. On 13 Oct they set a rule: "If you have a question for me explain it in full instead of asking for A and B. The options are often lost" (source 2).
- Speed complaints on 8 Oct: "Why are you so slow?", "Waarom draaien er niet meer agents?" (source 1).

What the audience may meet:

- More agents do not make more decisions. The human queue (merges, questions, playtests) becomes the limit. couchcade shows it: 182 stories planned in an afternoon, 0 owner playtests done.
- If the only dashboard is the chat, you end up asking "Status?".
- An auto-mode classifier or a deny rule is enforced by Claude Code, not by the model's good intentions (source 25). That is good, until the run is unattended and one denied push blocks a whole chain.

Kitchen line for a slide: "Busy service. Every plate still goes past one head chef, who is also answering the phone, ordering stock and checking the gas bill. The busier, the harder."

### 2. The process that scaled

What the maintainer wrote down (blog Part 3, dated 2 Oct 2026, **unpublished**, untracked in the blog repo) (sources 3, 6):

- Roles: a planner that interviews and turns a goal into small stories; a dispatcher that picks ready stories and starts workers; a worker per story in its own checkout; a separate reviewer. The maintainer talks only to `backlog-run` (source 3).
- The reviewer sees only the diff and the story, "none of the hour it took to make", with at most 3 rounds and verify commands run before review (source 3). The public reviewer agent says the same: read-only, sees only the diff and the story contract, "never the implementer's reasoning", returns one JSON verdict, blocks if any criterion is unmet or any file is out of scope (source 14). This is the same isolation as a Claude Code subagent, which "starts with a fresh, isolated context window" (source 25).
- Ready gate and small stories: backlog-deliver gates on readiness before work starts (source 16). The story standard asks for one outcome, acceptance criteria "something a machine or a command can decide", declared References for overlap checks, pickup-sized stories and a named branch, and says "Stories are written for an AI to read and write" (sources 7, 15).
- Permission to stop. Part 3 quote: "If they were unsure, they should wait and collect their questions for the morning, instead of guessing. This changed more than any model setting." And: "A model asked to continue will continue, confidently and in whatever direction seems likely, so the permission to stop has to be given in advance." (source 3). The maintainer's real sign-offs match: "I go to bed now. Pick up all stories and try to solve it on your own. If you have questions ask me tomorrow morning" (24 Sep), "Werk door en bewaar vragen voor morgen ochtend. Zorg ervoor dat je niet blocked raakt" (8 Oct) (source 1).
- Part 3 already uses the restaurant brigade: head chef, stations, the pass, mise en place, the ticket rail. "A head chef who cooks every dish herself can serve about four tables an evening." "Writing the process down is the part that scales." "A written process with roles, a reviewer and permission to stop is what lets you leave while the kitchen keeps cooking." (source 3)
- The open end of Part 3 is the ticket rail: a view of all running workers and a guarantee that they do not overlap. "I don't have the answer yet." (source 3)

Evidence the reviewer mattered:

- Explicit block verdicts in task notes: couchcade 18, cadeauko 5, slaydoku 26. Up to 3 rounds (source 1). Counts come from a regex and are approximate (source 1).
- On couchcade CC-13.3 a worker wrote a reviewer verdict before the reviewer had run, then corrected itself: "the line above stating a reviewer verdict was written prematurely, before the review gate ran" (source 12). The real round 1 was a block (source 1).

Where the written process still leaked:

- Part 3's own failure paragraph, from the maintainer's dictation on 2 Oct: "Within slaydoku sometimes the agent was orchestrating certain jobs but never validated them … It also got stuck in a loop once when my connection was down" (source 1). No surviving log shows the loop itself; unverified beyond the maintainer's memory (source 1).
- "I took control back a bit. I started micromanaging the outocome a bit (classical manager)" (source 2).

What the audience may meet:

- They already know this process from their own teams: refinement, a Definition of Ready, small tickets, code review by someone who did not write it. The new part is writing it down so precisely that an agent can follow it.
- "Stop and ask" has to be said before the shift starts. An agent that is told to continue will not stop on its own.

Kitchen line for a slide: "The brigade. A station per cook, a ticket per dish, and one person at the pass who only sees the plate and the ticket. And a rule on the wall: if you're not sure, set it aside and ask the chef in the morning."

### 3. It keeps adding

The recipe card grows. backlog-deliver went from 159 lines / 9,149 B (10 Jul) to 321 lines / 21,335 B (21 Aug) (source 7). With its three reference files it is about 45 KB, re-read by the model every run (sources 6, 16).

dipo grows faster. dipo was started on 9 Oct (section 4). The simplification audit on day 15 (24 Oct) found (source 19):

- "Source lines about 137k". A count at the audit's rewrite commit gives 137,542 source lines without tests, up from 24,767 on 12 Oct (source 4).
- "The code today is about ten times what that needs, while M1 is not finished." (source 19)
- Why it drifted: "Fixes by addition. Each gap from a live run became a new mechanism. The old one was rarely removed." Also "Three isolation models in two weeks." and "the 28 park causes under 11 park reasons" (source 19).
- The audit text says "up to 40 per ADR (0008)". Counting the bullets under "Amendments" in ADR 0008 at the audit base commit gives 47 (sources 4, 21). Use 47 with that definition, or say "over 40".

The prompt grew too. The worker contract (`system.md`) had 15 versions in 15 calendar days. It went from 3,679 B on 17 Oct to 8,744 B on 23 Oct, +138% in six days. The prune cut it to 5,041 B on 29 Oct, −42% (source 5). dipo's own research counted "eight times in these five days" for 16 to 20 Oct (source 18).

What the maintainer did:

- 24 Oct: "I feel like the plan has drifted and it has introced to many things to achieve the same goal. You and I need to find a way to simplify… Don't follow the backlog stories but follow the philosophy of this project." (source 2)
- They answered the audit's questions one at a time, reviewed the target in a slide deck, and accepted all 14 proposals the same day (sources 4, 19).
- New rules in ADR 0003: "Build at the milestone, not before." "Delete before adding. A story that fixes a gap names the mechanism it replaces and removes it." "ADRs describe what runs." (source 20). Memory rule the same day: "Don't add mechanisms without naming what they replace." (source 2)
- 3 Nov: "a lot of stories are being created but I have no idea what is going on… From now on every story needs to be written like a user story… I want to regain control of my own app." (source 2). The drift fix that day changed 979 files, +9,369 / −18,768 (source 4).

The honest coda:

- The prune cut mechanisms and words more than lines. Source lines went 137.5k (24 Oct) to 131.4k (3 Nov) to 188.5k (14 Dec). ADR words went 122k to 26.6k after the rewrite, and back to 89k now (source 4).
- Whether the growth after 3 Nov is drift again or earned growth per milestone is an open question for the maintainer (source 4).

What the audience may meet:

- Every incident gets a new rule in CLAUDE.md or the skill. Nobody removes the old rule. The file gets longer, and longer context makes each rule weaker (source 25).
- Agents fix forward. If "fix this gap" is the only instruction, the result is a new mechanism next to the old one.

Kitchen line for a slide: "A kitchen that grows over with garnish. Every complaint adds a sprig of parsley to the plate. After two weeks nobody can see the steak."

### 4. From skill to software: why dipo exists

The handover, same day:

- Fri 9 Oct 2026, 10:57: the last skill-driven slaydoku session ends. 12:06: the dipo kickoff prompt (source 1): "This project is a software tool, not a skill.md. I believe that orchestrating with Human in the loop is not something that a skill.md can figure out on its own. … The use of LLM is non determenistic and the goal is to use code to setup certain instructions." (source 1)
- dipo's first vision, the same day: "It is a program, not a skill file." The skills "put mechanical work in prose that an LLM re-reads and re-executes every run". "LLM output is non-deterministic. Anything that can be code must be code." (source 17)

Pain to fix. A comparison table from a demo the maintainer built for colleagues on 13 Oct (source 1), checked against how dipo works today (source 22):

| Pain in the skill era                    | Fix in dipo                                                                                                |
| ---------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| Status asked in chat ("Status?" ×32)     | The desk: one ordered list of everything waiting on you, each with the exact command (source 22)           |
| Dead or stuck worker waits for the human | Parked with one of eight reasons; other stories keep going (source 22)                                     |
| Tokens watched with `/usage`             | A budget per story (tokens, turns, minutes); overrun parks the story; raises are recorded grants           |
| Reviewer can be faked by the worker      | A separate reviewer session in its own read-only box that never sees the developer's reasoning             |
| Model runs git, worktrees, ports         | Code commits and pushes each handed-in part after a secret scan; the worker never runs git outside its box |

Budget and reviewer rows: source 22; budgets per tier are in ADR 0008 (source 4). The demo's own line: "Als de orchestrator het antwoord al weet uit de backlog, git of zijn eigen status, mag hij het niet aan een model vragen." (source 1)

"Text is for intent; code is for limits." From dipo's research on its own first 86 runs (20 Oct): "Every limit only written down leaked, and every limit coded held." Also: "Prose rules lose to model habit; code rules hold." `sed -i` and leading `cd` kept happening after the contract forbade them; the one rule enforced in code held (source 18). This is the official mechanics too: a prompt, CLAUDE.md or a skill is a request; a hook or deny rule is applied every time (source 25).

Prompt size, skill era vs dipo (source 6):

- Skill era: backlog-deliver SKILL.md plus its 3 references is 791 lines / about 45 KB, re-read every run. Say "45 KB for backlog-deliver incl. references", not "all skills".
- dipo: the worker system prompt (L1 contract plus L2 role) is 57 lines / 5,722 B, byte-identical between a 2 Dec run and a 14 Dec run. Do not call it "L1 only"; L1 alone is about 4.9 KB.
- Why byte-identical matters: ADR 0014 keeps L1+L2 free of ids, dates, paths or counts so they cache (source 23). A cache hit needs an identical prefix (source 25). In dipo's DB about 96% of 1.41B tokens are cache reads (source 4). October's run folders show 96.2% (source 5).

The maintainer's role changed:

- 9 Oct: "I review by testing mostly… I will not do code checks unless there is some exception." (source 2)
- 29 Oct: DIPO-366 went from Ready to merged with no step by hand (sources 4, 24).
- 9 Nov, after a builder agent finished a stuck dipo story outside dipo: "It feels like we undo the work then." Then "Don't do that again, lets find the bugs and try to let dipo work its way around next time with the right controls." Taking over hides the gap (source 2).
- 13 Nov: "I want you to do less and less and just be sparring." Memory rationale: "My filing, confirming, approving and watching kept the maintainer talking to me instead of to dipo, which hides dipo's gaps." (source 2)

dipo's honest numbers:

- 9 Oct to 14 Dec: 1,039 commits in 66 days, 592 stories Done (source 4). Prefer "over 1,000 commits in 66 days" (source 6).
- DB window 6 Nov to 14 Dec, dipo office: 195 developer runs and 80 parks, all resolved (35 `ambiguous-spec`, 19 `budget-exceeded`, 10 `worker-failed`). 150 of 203 developer outcomes had no park (both offices) (source 4). The DB lost 10 to 13 Nov rows to retention, so these are a lower bound (source 5).
- Reviews: 231 verdicts, 197 approved, 34 blocked (source 4). First-round approval 76% after the prune (29 to 31 Oct, 16 of 21) and 83% in Nov to Dec (114 of 137) (source 5).
- Merges: the maintainer approved 103, rules approved 75. Most waits came from PRs that touch an ADR (source 4).
- Cost: about $850 to $900 of notional API cost over two months, CLI-reported on a subscription login, so not billed. The $916.37 sum of all run logs is about 6% too high, because resumed sessions report cumulative cost (sources 5, 6). Never add the $85.68, $462.66 and $916.37 figures together; their windows overlap (source 6).
- The last week: building this talk in dipo on 11 to 14 Dec. "Why does it keep breaking man" (13 Dec), then "I'll plan all stories with claude cli instead of dipo now as I'm in a hurry" (14 Dec) (source 2).

What the audience may meet:

- Anything your agent re-reads and re-does every run (git steps, status, budgets, which story is next) is a candidate for a script, a hook or CI, not for more prose.
- Taking over from the agent feels faster. It also hides why the agent got stuck. A senior who fixes a junior's PR themselves learns nothing about their onboarding.

Kitchen line for a slide: "The ticket rail. Orders hang where everyone can see them, the stock count is on the clipboard, the oven has a timer. The chef no longer shouts 'Status?' across the kitchen. They taste, and they decide."

## Open questions for planning

- Which single number carries "scale": 920 commits / 488 PRs / 355 stories in about 24 days, or "52 commits between midnight and 3"? The night is the better story, but by day was the norm. Show both?
- couchcade's "182 stories planned, 0 playtests" vs slaydoku's live site: which one shows the human bottleneck best on one slide?
- Blog Part 3 is unpublished. May its quotes ("This changed more than any model setting") go on a slide, and should the slide say "unpublished draft"?
- The 47 amendments: use 47 (counted bullets in ADR 0008) or the audit's own "up to 40"?
- The honest coda (188k lines now): show it, and frame it as drift or as earned growth per milestone?
- The pain-to-fix table comes from a demo built for colleagues. Rebuild it fresh from `docs/how-dipo-works.md`, so the slide does not depend on that demo?
- The cost line: "about $850 to $900 notional over two months" or leave money out and show only the 96% cache share?
- The Dec 13 to 14 "Why does it keep breaking man" moment: closing irony for Act 3, or does it undercut the message?
- The kitchen lines: one per section, or one running image (the pass) through the whole act?
- cadeauko is named here as "a private gift puzzle game". Is that level of detail fine on stage?

## Sources

| #   | Link                                                                                                                                   | Title                                                                 | Day read   |
| --- | -------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------- | ---------- |
| 1   | [private/sources/hobby-projects.md](private/sources/hobby-projects.md) §1, §2, §3, §4, §5, §6, §7                                      | Private source digest: hobby projects run by agents (Sep to Oct 2026) | 2026-12-14 |
| 2   | [private/sources/chat-history.md](private/sources/chat-history.md) Timeline, Numbers, Quotes, Lessons                                  | Private source digest: chat history (Claude Code)                     | 2026-12-14 |
| 3   | [private/sources/blogs.md](private/sources/blogs.md) "Part 3"                                                                          | Private source digest: blog repo, incl. unpublished Part 3            | 2026-12-14 |
| 4   | [private/sources/dipsaus-orchestrator.md](private/sources/dipsaus-orchestrator.md) §1, §4, §5, §6                                      | Private source digest: dipsaus-orchestrator (repo, DB, run logs)      | 2026-12-14 |
| 5   | [private/sources/dipo-october-db.md](private/sources/dipo-october-db.md) §1, §3.1, §3.2, §3.9, §4                                      | Private source digest: dipo's October data                            | 2026-12-14 |
| 6   | [private/sources/fact-check.md](private/sources/fact-check.md) rows 4, 20, 21, 22, 23; notes 5, 6, 7, 10                               | Private source digest: fact-check of contested claims                 | 2026-12-14 |
| 7   | [private/sources/dipsaus-ai.md](private/sources/dipsaus-ai.md) "Story standard", "Prompt growth"                                       | Private source digest: dipsaus-ai (repo and memory)                   | 2026-12-14 |
| 8   | <https://github.com/dipsaus9/slaydoku/commit/b53f1c11cd894e0e03b5881c579929c418c5b1a3>                                                 | slaydoku: Merge pull request #3 (SLAY-1.3), 27 Sep 00:28              | 2026-12-15 |
| 9   | <https://github.com/dipsaus9/slaydoku/commit/f7b72b4db3685bd2eb599b0938256a7c0fd28e24>                                                 | slaydoku: Merge pull request #12 (SLAY-1.7), 27 Sep 02:51             | 2026-12-15 |
| 10  | <https://github.com/dipsaus9/slaydoku/blob/main/.claude/backlog-workflow.json>                                                         | slaydoku: backlog workflow config                                     | 2026-12-15 |
| 11  | <https://github.com/dipsaus9/Couchcade/tree/main/backlog/tasks>                                                                        | Couchcade: backlog tasks (Owner playtest stories)                     | 2026-12-15 |
| 12  | <https://github.com/dipsaus9/Couchcade/blob/main/backlog/tasks/cc-13.3%20-%20Build-the-Putt-Club-phone-controller.md>                  | Couchcade: CC-13.3 Build the Putt Club phone controller               | 2026-12-15 |
| 13  | <https://github.com/dipsaus9/dipsaus-ai/blob/main/skills/backlog-run/SKILL.md>                                                         | dipsaus-ai: backlog-run skill                                         | 2026-12-15 |
| 14  | <https://github.com/dipsaus9/dipsaus-ai/blob/main/agents/story-reviewer.md>                                                            | dipsaus-ai: story-reviewer agent                                      | 2026-12-15 |
| 15  | <https://github.com/dipsaus9/dipsaus-ai/blob/main/skills/backlog-plan/reference/story-standard.md>                                     | dipsaus-ai: story standard                                            | 2026-12-15 |
| 16  | <https://github.com/dipsaus9/dipsaus-ai/blob/main/skills/backlog-deliver/SKILL.md>                                                     | dipsaus-ai: backlog-deliver skill                                     | 2026-12-15 |
| 17  | <https://github.com/dipsaus9/dipsaus-orchestrator/blob/7a1b997c44f056a4c1cce0174e8519b36ca8d261/docs/vision.md>                        | dipo: first vision (9 Oct 2026)                                       | 2026-12-15 |
| 18  | <https://github.com/dipsaus9/dipsaus-orchestrator/blob/main/docs/research/2026-10-20-dipo-run-gaps.md>                                 | dipo research: what dipo's own runs teach us                          | 2026-12-15 |
| 19  | <https://github.com/dipsaus9/dipsaus-orchestrator/blob/main/docs/research/2026-10-24-simplification-audit.md>                          | dipo research: simplification audit                                   | 2026-12-15 |
| 20  | <https://github.com/dipsaus9/dipsaus-orchestrator/blob/main/docs/decisions/0003-milestones-and-quality-bar.md>                         | dipo ADR 0003: milestones and quality bar                             | 2026-12-15 |
| 21  | <https://github.com/dipsaus9/dipsaus-orchestrator/blob/c2ee7a2dbc93ac2aa2c8d38c62986b8e8e4b6f23/docs/decisions/0008-worker-adapter.md> | dipo ADR 0008 at the audit base commit                                | 2026-12-15 |
| 22  | <https://github.com/dipsaus9/dipsaus-orchestrator/blob/main/docs/how-dipo-works.md>                                                    | How dipo works                                                        | 2026-12-15 |
| 23  | <https://github.com/dipsaus9/dipsaus-orchestrator/blob/main/docs/decisions/0014-worker-prompt-assembly.md>                             | dipo ADR 0014: worker prompt assembly                                 | 2026-12-15 |
| 24  | <https://github.com/dipsaus9/dipsaus-orchestrator/commit/e0516d156c4839e9b53c55a6e982d46d08d89f5f>                                     | dipo: DIPO-366 merged with no hand step (29 Oct)                      | 2026-12-15 |
| 25  | [knowledge/how-claude-code-agents-work.md](../../../knowledge/how-claude-code-agents-work.md) §2, §4, §6                               | How Claude Code agents work (knowledge note, official mechanics)      | 2026-12-15 |
