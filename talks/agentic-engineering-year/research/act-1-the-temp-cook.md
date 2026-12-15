# Act 1: the temp cook

Talk: agentic-engineering-year

## Summary

Act 1 explains what an agent is and what reaches it, through the kitchen the maintainer worked in at 18. The house rules on the wall (system prompt) come first and stay put. The shift note (CLAUDE.md) is handed over after them as a user message, and the recipe card (skill) shows up only in the index until someone picks it, mid-service. Four known issues follow from that order, and each one has a real story with dates and numbers: the agent guesses instead of asking (cadeauko's three wrong rule sets), it ignores rules written as prose (`sed -i` refused in 72% of calls in dipo's first runs), it forgets in long chats (one orchestrator chat ran 169 hours with four `/compact`s), and one 14-line worked example moved a fixture from 3/5 to 5/5 where an abstract rule had not. The mechanics come from the [knowledge note](../../../knowledge/how-claude-code-agents-work.md). This note links to it and does not repeat it.

## Body

### The kitchen this act runs on

- The maintainer worked as an assistant cook ("hulpkok") in a sauna kitchen at age 18 (source 1).
- Recipes were learned two ways: on paper, and by someone showing how it was done (source 1).
- The maintainer does not remember a real moment of filling in an unclear instruction. An invented example is allowed, but the plan must mark it as illustrative, not as a memory (source 1).
- The analogy in the maintainer's words: the cook does not know how you make the recipe, follows instructions, and when they are not precise enough, fills them in their own way to reach the same result. The head chef is responsible for the dish, so tasting matters, and with 300 dishes tasting gets a lot harder (source 1).
- The interview's three acts are temp cook, head chef and 300 dishes. Act 1 covers the agent, the context order, why a skill comes after the system prompt, and three issues: guessing, ignoring rules and forgetting, plus "paper and showing" (source 1).

### What an agent is

Mechanics: [knowledge note §1](../../../knowledge/how-claude-code-agents-work.md#1-what-is-an-agent).

- An agent is a model that calls tools in a loop, reads each result, and stops when it replies without a tool call (source 2, §1).
- Claude Code is "the layer around the model that provides the tools and manages the context the model sees", which the docs call the agentic harness (source 2, §1).
- Kitchen: the cook works a ticket with the tools on the station until they think it is done. Nobody tells them it is done. They decide that by stopping (source 2, §1; mapping from source 1).
- When a hook or permission check denies a tool call, the model gets a rejection as the tool result and usually tries another way (source 2, §1). This matters for issue (b).

### What goes into the context, and in what order

Mechanics: [knowledge note §2](../../../knowledge/how-claude-code-agents-work.md#2-what-is-in-the-context-and-in-what-order), [§3](../../../knowledge/how-claude-code-agents-work.md#3-how-skills-work), [§6](../../../knowledge/how-claude-code-agents-work.md#6-hooks).

| Kitchen                                             | Mechanism     | What the docs say                                                                                                                                                                                                                                                      | Note section |
| --------------------------------------------------- | ------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------ |
| The cook working a ticket                           | Agent         | Tools in a loop until a reply with no tool call                                                                                                                                                                                                                        | §1           |
| House rules on the wall                             | System prompt | First in every request, written by Claude Code, with the tool definitions. Still applies after compaction                                                                                                                                                              | §2           |
| A note handed to the cook at the start of the shift | CLAUDE.md     | Arrives "as a user message after the system prompt". It is "context, not enforced configuration". When two files conflict, "Claude may follow either one". Reloaded from disk after compaction                                                                         | §2, §3       |
| A recipe card, seen only in the index until picked  | Skill         | Only name and description load at the start. The body enters as one user message when invoked, "stays there across later turns", and is not re-read. After compaction only the most recent invocation comes back, cut to its first 5,000 tokens, 25,000 for all skills | §3           |
| The lock on the cold room                           | Hook          | Runs outside the context. A `command` hook is deterministic; a `PreToolUse` script that exits 2 blocks the call                                                                                                                                                        | §6           |
| The worktop                                         | Context       | Fresh every session. When full, Claude Code summarizes it; "detailed instructions from early in the conversation may be lost"                                                                                                                                          | §2           |
| A second cook in a separate kitchen                 | Subagent      | Fresh, isolated context. Does not see your conversation, the skills you invoked or the files already read. Sends back a summary                                                                                                                                        | §2           |

All rows: source 2, sections as listed; kitchen column from the interview mapping (source 1).

- The order is system prompt with tool definitions, then CLAUDE.md, auto memory and rules, then the conversation (source 2, §2).
- Before you type, the context already holds CLAUDE.md, the first 200 lines or 25KB of `MEMORY.md`, MCP tool names and skill descriptions (source 2, §2).
- Kitchen correction: the knowledge note asks whether CLAUDE.md should be shown on the wall. It should not. It is a note handed over after the house rules, in the same stream as the conversation (source 2, §2 and open questions).
- Where the skill index lives is not documented for Claude Code. The API docs say system prompt; Claude Code only says it "loads a listing of skill names and descriptions into context" (source 2, §3). Safe wording for the slide: "the index the cook can see".

### Why a skill comes later than the system prompt

Mechanics: [knowledge note §3](../../../knowledge/how-claude-code-agents-work.md#3-how-skills-work) and [§4](../../../knowledge/how-claude-code-agents-work.md#4-prompt-caching).

- Prompt caching needs the start of every request to stay identical, so Claude Code puts stable content first and adds new instructions at the end. "Skills and commands inject their instructions as user messages at the point of invocation. Nothing earlier in the conversation changes." (source 2, §3, §4)
- A change in the system prompt "invalidates everything" in the cache (source 2, §4). Kitchen: you do not repaint the wall mid-service; you hand over a card.
- Four consequences listed in the note: the card competes with everything already on the worktop, the cook may not pick it ("Skill not triggering" is a documented failure), its steps are one-time text in the history, and compaction may trim it (source 2, §3).
- The docs advise "standing instructions rather than one-time steps" and to "put the most important instructions near the top of `SKILL.md`" (source 2, §3).
- The maintainer's own recipe card was big. `backlog-deliver` SKILL.md was 321 lines / 21,335 bytes at its last commit (2026-08-21), or 791 lines / 45,265 bytes with its three reference files (source 9, row 22). Every story run re-read it (source 9, note 7).
- In dipo the maintainer moved the rules from the card to the wall. dipo's worker contract and role (L1+L2) go in through `--append-system-prompt-file`, "byte-identical across stories so they cache", and all story data goes in the first user message (source 11). That L1+L2 is 57 lines / 5,722 bytes (source 9, row 23).
- ADR 0014 states the reason: a worker "does not get a process manual to read and re-execute. Everything mechanical stays in code and never appears as an instruction." (source 11)

### Issue (a): it guesses instead of asking

**Mechanism.** The loop ends when the model replies without a tool call (source 2, §1). Asking is one tool among many (`AskUserQuestion`, source 2, §1); nothing in the loop makes the model use it. A skill is picked by matching the task against descriptions, and "If descriptions are vague or overlap, Claude may load the wrong skill or miss one" (source 2, §3). In a headless run nobody answers a prompt: "nobody answers in a run, so the call is denied" (source 10).

**Story 1: cadeauko, three rounds of wrong rules.**

- cadeauko is a private web puzzle game in the style of Murdoku, built as a gift (source 3, §3). It was set up with `/backlog-init` on 23 Sep at 11:46 and run with `/backlog-run` at 13:15 (source 3, §2).
- The first rules epic, CAD-1 (9 stories), merged between 13:54 and 15:41 that day and was deployed (source 3, §2).
- At 18:02 the maintainer typed: "Maar is totaal niet bruikbaar. Het voldoet totaal niet aan de verwachtingen." (source 3, §2)
- Two more rule epics followed the same evening: CAD-2 at 20:05 and CAD-3 at 22:43. At 22:00: "Volgens mij klopt het nog steds niet … Valideer het met een echte mordoku" (source 3, §2).
- 24 Sep, 09:45, the restart prompt: "Everything that now has been done was incorrect and the goal was not achieved, so we need to start over." and "Don't assume anything, this project is important to me" (source 3, §6).
- The memory file written that day names the cause: "Never rely on AI-summarized fetches for rules — that caused 3 failed attempts." (source 3, §6)
- The CAD-4 epic says the "old code was built on three wrong guesses of the rules and is discarded" (source 3, §6). PR #18 (`CAD-4.1/reset-old-game`, 25 Sep 07:49) deleted 42 files, −3,388 lines (source 3, §6).
- The rebuild started from primary-source research (`RESEARCH-FINAL.md`, dated 24 Sep). CAD-4 had 39 stories, all merged on 25 Sep between 07:49 and 18:26 (source 3, §1, §2).
- Unverified: whether Claude Code's `WebFetch` hands the model a summary rather than the page. The knowledge note does not cover this; check before saying it on stage.

**Story 2: the orchestrator decides alone at night.**

- 26 Sep, 23:03, the maintainer signed off on slaydoku: "Ja werk door tot de hele backlog af is. Ik ga slapen, voor vragen morgen ochtend." (source 3, §2)
- Between 00:00 and 02:59 on 27 Sep, 52 commits landed (PRs #3–#12) (source 3, §5).
- Meanwhile the orchestrator wrote in its memory: "My decision while owner slept: history audit allows only the owner segment … (owner may reverse; alternative = rewrite history)" (source 3, §6).
- In the same project the orchestrator read the owner's tier list "very-easy 5, easy 10, easy-medium 20, medium 40, hard 15, hard 10" as "hard 15 and expert 10". The owner's typo was resolved by a guess, and the owner later set expert 5 and hard 20 (source 20).

**What the maintainer did.**

- In blog part 3 (written about 2 Oct, unpublished): "If they were unsure, they should wait and collect their questions for the morning, instead of guessing. This changed more than any model setting." and "A model asked to continue will continue, confidently and in whatever direction seems likely, so the permission to stop has to be given in advance." (source 8, Part 3; source 9, row 4)
- For their own writing they set a rule for Claude: "Don't assume I did something, ask me about it. Never fill in blanks" (source 4, Aug timeline).
- dipo turned "stop and ask" into code. A worker that cannot go on parks with the reason `ambiguous-spec`, and its box and branch are kept (source 5, §3). From 2026-11-06 to 12-14, 35 of 80 parks were `ambiguous-spec` (source 5, §5).
- Example: DIPO-366's first run (29 Oct) parked after 3 minutes and asked whether 10 tests failing on a clean main were expected in the box. It was rerun that evening and merged by rule 36 minutes after the rerun started (source 6, §1).
- Asking has a cost too. After the October prune, 30% of runs parked, mostly `ambiguous-spec` on the cheapest tier (source 6, §4). DIPO-535 parked 11 times, 10 of them `ambiguous-spec`, because its box held a frozen copy of the backlog (source 5, §6).
- dipo's chat guessed as well. ADR 0014 records that "facts are pre-fetched, do not re-fetch" was replaced for the planning chat on 2026-12-04 by read tools, "because the chat guessed at facts its message did not carry" (source 11).

**What the audience may meet.** A ticket with a gap gets filled with something that looks right. Blog part 1 (published): "It agrees at any hour, with exactly the same confidence, whether it read your standard or ignored it completely." (source 15) In unattended runs (CI, overnight, `claude -p`) nobody answers, so an agent either guesses or stops; only the second is visible.

**Kitchen lines.**

- "A temp cook who doesn't know the dish won't tell you. They'll cook something that looks like it."
- "Give the cook permission to stop before the shift starts, not after."

### Issue (b): it ignores your rules

**Mechanism.** The docs split instructions in two. Non-deterministic: "your prompt, `CLAUDE.md`, or a skill", with "no _guarantee_". Deterministic: "a hook, a deny rule, or a managed setting", which Claude Code "applies every time" (source 2, §6). "An instruction like 'never edit `.env`' in CLAUDE.md or a skill is a request, not a guarantee." (source 2, §6) And: "`CLAUDE.md` is for guidelines, and Claude is allowed to decide a guideline doesn't apply." (source 2, quotable lines)

**Story 1: prose rules lose to habit (dipo, October).**

- dipo's research of 2026-10-20 covers its first 86 story runs, 10-16 to 10-20 (source 10; source 9, row 18).
- 100 tool calls were denied in 46 runs. `sed -i` was refused in 72% of calls (38 of 53), a leading `cd` in 60% (30 of 50) (source 10).
- Python heredocs were used as the file editor in 35 runs (303 calls): 26 of 30 Sonnet runs, all 4 Opus runs, 5 of 51 Haiku runs. Both runs that wrote outside their scope did it through such a script (source 10).
- The finding, verbatim: "Prose rules lose to model habit; code rules hold. `cd`, `sed -i`, scripted edits and temp-variable overrides all kept happening after the contract forbade them. The one rule enforced in code, the temp guard (DIPO-194), is the one that held." (source 10)
- The contract (system prompt) changed 8 times in those 5 days, and denials per run fell from 2.0 to 0.6, not to zero (source 10).
- Over all of October the contract changed 15 times. It grew from 3,679 bytes (10-17) to 8,744 bytes (10-23), +138% in six days. The prune cut it to 5,041 bytes (10-29), −42% (source 6, §3.2).
- Same pattern with builder agents: they still ran `python3 --version` with a rule against it in their brief (source 4, environment scars).

**Story 2: the lock that locked out the chef (dipsaus-ai, August).**

- DIP-7.10 (2026-08-09) added a `PreToolUse` guard hook "instead of trusting prose" (source 16; source 7, guard hook). Its notes: "the guard does not depend on the model remembering anything on a long run" and "an agent that gets an opaque denial will try a workaround. Naming the rule and the escape hatch is what makes it stop instead." (source 16)
- On kompanen's borrel-35 site (14–18 Aug) the guard blocked any commit command that contained the word `main` (source 3, §3).
- On 2026-08-17 a doc commit noted that the guard binds the agent only and that a human `!` command bypasses it (source 17).
- In chat, 17–21 Aug: "There is a bug in the plugin hook that does not allow me to push to main", then "I want to disable / remove the feature that I can't push to main" (source 4, Jun–Aug timeline and quote 15).
- 2026-08-21, 12:57: a fix, because the guard read the wrong directory for `cd .worktrees/<id> && git commit` and "wrongly blocked a commit landing on a story branch" (source 18).
- 2026-08-21, 14:14: "stop policing the base branch". Three command-shape rules remain: scoped staging, never `--no-verify`, no host CLI in link mode (source 19). The commit gives no reason (source 7, open question 1).
- Found while checking for this note: that commit sits on branch `DIP-11.7/docs-suite-v3`, pushed about an hour after PR #77 merged. It is not in `origin/main` as of the local ref on 2026-12-15 (`git merge-base --is-ancestor`), so the public main still has the base-branch rules.

**What the maintainer did.** First prose, then a hook, then a smaller hook (source 7, turning point 11). In dipo the line became "Text is for intent; code is for limits. Every limit only written down leaked, and every limit coded held." (source 10) For shell habits the maintainer chose not to refuse them in code but to put the worker in a box and let it `cd` and use the shell freely inside it (source 10; source 5, §6).

**What the audience may meet.** A "never do X" line in CLAUDE.md that holds most of the time. The docs warn against overdoing the fix: "If you ever find yourself at forty of them, most are probably preferences that Claude could have weighed on its own." (source 2, §6) A deny message that names the rule and the way out works better than a bare "no" (source 16).

**Kitchen lines.**

- "A sign on the cold-room door is a request. A lock is a rule."
- "Check that your lock doesn't keep the head chef out."

### Issue (c): it forgets

**Mechanism.** Every session starts with an empty worktop; only CLAUDE.md and auto memory carry over (source 2, §2). When the context fills, Claude Code summarizes it: "The summary keeps your requests and key code snippets, but detailed instructions from early in the conversation may be lost." (source 2, §2) After compaction, project-root CLAUDE.md and skill descriptions are reloaded from disk. Invoked skill bodies come back cut to the first 5,000 tokens each, 25,000 for all of them, oldest dropped first. "Claude Code does not re-read the skill file on later turns." (source 2, §2, §3) Kitchen: the worktop is wiped mid-shift; what is left is a sticky note, the shift note and the top of the most recent recipe cards.

**Story: one chat as the orchestrator.**

- In the skill era the orchestrator was one Claude Code chat. The couchcade session ran 169 hours (16 Sep 12:28 to 23 Sep 13:26), with 152 prompts, 4 `/compact` and 23 `/usage` (source 3, §3).
- The cadeauko session ran 144 hours (23 to 29 Sep), 193 prompts (source 3, §3).
- There was no orchestration state outside the chat. It lived in the chat context, memory files, `docs/handoff.md` and `CLAUDE.md` (source 3, §4).
- The maintainer asked "Status?" or "What is running?" 32 times in couchcade, cadeauko and slaydoku (source 3, §7).
- 29 Sep, 11:16: "make sure that the context, the model and all decisions are documentated so I can start a new session from scratch later", then at 11:19 "What will happen with your machine memory?" (source 3, §2, §7)
- Two minutes later `docs/handoff.md` was committed (source 21). slaydoku's CLAUDE.md opens with "Read docs/handoff.md first" (source 3, §3).
- On 27 Sep, two `backlog-run` workers briefly fought over the shared main checkout because they were dispatched "without an explicit 'use a worktree' instruction" (source 3, §4). The skill already said `backlog-run` always isolates (source 7, worktrees v3). Unverified: whether compaction caused this. Nothing proves the rule was lost; it was not followed.
- Whether the 5,000-token re-attach budget applied in September is unverified; the docs were read on 2026-12-15. The `backlog-deliver` card alone is 21,335 bytes (source 9, row 22), so its bottom part may not survive a trim. Not measured.
- The habit stayed. The maintainer's later dipo session ran six weeks in one chat (3 Nov to 14 Dec), with 1.14 billion cache-read tokens and 192 subagents launched (source 4, sessions on disk). The fact-check did not check the 1.14B figure (source 9, note 11).

**What the maintainer did.**

- Short term: memory files and a handoff file that each new session reads first (source 3, §4; source 20).
- Long term: dipo. Its vision says "A skill file cannot carry state, supervise processes, or give a live overview." (source 5, §6) State moved to a database and git; each worker run starts fresh in its own box with the rules on the wall (L1+L2) and the story in the first message (source 5, §3; source 11).
- dipo's chat forgot too. ADR 0014 records that a memory section with the maintainer's rules was added to the first message of each thread on 2026-12-10 "because nothing carried across threads" (source 11).

**What the audience may meet.** A long session where an instruction from the morning is gone after `/compact`. The docs give three fixes: put standing rules in CLAUDE.md (it reloads), put the key instructions at the top of a SKILL.md, and use a `SessionStart` hook with the `compact` matcher to re-inject context (source 2, §2, §3, §6). Or start a fresh session from a handoff file.

**Kitchen lines.**

- "The worktop gets wiped mid-shift. What survives is a sticky note and the top of the recipe card."
- "The temp cook doesn't remember yesterday. Write the handover note."

### Issue (d): paper versus showing

**Mechanism.** Not covered by the knowledge note. The interview names it: recipes were learned "on paper, and someone showed how it was done", and "one worked example beat every abstract rule" (source 1). Unverified: whether Anthropic's skill best practices (source 12 of the knowledge note) say the same about examples; check before quoting.

**Story: the 14-line example (dipsaus-ai, August).**

- The `react-architecture` skill already had the rule "Prefer **children/slots over render-config**; no boolean-flag soup" (source 12, context lines of the diff).
- After the DIP-4.4 baseline reset, two composition fixtures stayed below the bar. The discriminator or gate prop survived the refactor: verbatim (`variant`, variant-compound 3/5) or renamed (`density`, dashboard-panel 3/5) (source 7, turning point 7; source 13).
- DIP-5.1 (2026-08-04) added one before/after block: `<MetricCard variant="kpi" showSubtitle />` becomes caller-composed `<MetricCard.Kpi>` parts, plus one sentence on where the line is. 14 insertions, +533 bytes, rule ids and severities byte-identical (source 12; source 9, row 15).
- The re-measure the same day, five runs per fixture: variant-compound apply 3/5 → 5/5, dashboard-panel 3/5 → 4/5, checkout-review 4/5 → 5/5 (source 13).
- The epic's summary: it "moved exactly the rates it targeted" (source 7, turning point 7).
- Honest caveat from the same re-measure: slots-over-config fell from apply 5/5 to 3/5 and detection 3/5 to 2/5, with all 8 split judge votes on that rubric (source 13). Five runs is a small sample.
- Blog part 2 (published 2026-08-27): "One worked example beat every abstract rule I had written about the same thing." and "One run is an anecdote. Five is a rate." (source 14; source 9, row 3)
- Do not pair it with "one rubric sentence fixed slots-over-config". The fact-check says that jump was partly a change in scoring (`anyOf`), not only the sentence (source 9, row 15).

**What the maintainer did.** Kept the skill small and added one example instead of more rules. `react-architecture` is the only skill that got smaller on purpose: 169 lines (07-23) to 142 (07-31, −15.1%), then 156 with the example (source 7, prompt growth).

**What the audience may meet.** A CLAUDE.md or skill full of "prefer X over Y". One short before/after from their own codebase may do more than another rule. Measure it if you can, five runs at least.

**Kitchen lines.**

- "Paper tells the cook what to make. Showing tells them how."
- "One plate shown beat a page of rules."

### Privacy decisions in this note

- cadeauko is named, as allowed, and described only as "a private web puzzle game, built as a gift". The recipient, the levels drawn from a real house, and the private repo's contents are left out. Its facts are cited from the private digest only.
- kompanen/borrel-35 is named (public repo) for one fact about the guard hook. No member names.
- The 13 Oct employer demo is not used.
- Quoted prompts are the maintainer's own, short, and kept with their typos.

## Open questions for planning

- Does the invented "unclear instruction" kitchen moment go on a slide? If yes, it must be labelled illustrative (source 1).
- Is "AI-summarised fetches" safe to say as a mechanism? It is the maintainer's memory note, not a verified property of `WebFetch`.
- Act 1 uses the recipe card (45 KB) vs the wall (5.7 KB) comparison to explain context order. Act 3 may want the same pair for "write the process down". Which act owns it?
- The guard story: tell the `388f940` commit as "removed", or say it never reached main? The second is more accurate and a little funnier.
- The orchestrator race on 27 Sep is the best "forgetting" candidate, but its cause is not proven. Present it as "a rule the skill had, not followed in hour X of a long chat", or leave it out?
- Should Act 1 show the 1.14B-token six-week session, given the fact-check did not verify it?
- Paper vs showing has no mechanism in the knowledge note. Add an Anthropic source for "examples beat rules" to the knowledge note, or keep it as the maintainer's measured finding only?
- Four issues at about 2 minutes each plus the mapping: does Act 1 fit in about 10 of the 30 minutes?
- Which kitchen lines become slide titles, and do they stay English while the talk is spoken in Dutch?

## Sources

| #   | Link                                                                                                                                                         | Title                                                                           | Day read   |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------- | ---------- |
| 1   | [interview.md](interview.md)                                                                                                                                 | Interview: You can't put a career in a SKILL.md                                 | 2026-12-15 |
| 2   | [how-claude-code-agents-work.md](../../../knowledge/how-claude-code-agents-work.md)                                                                          | How Claude Code agents work (knowledge note)                                    | 2026-12-15 |
| 3   | `private/sources/hobby-projects.md`                                                                                                                          | Private source digest: hobby projects run by agents (Sep–Oct 2026)              | 2026-12-14 |
| 4   | `private/sources/chat-history.md`                                                                                                                            | Private source digest: chat history (Claude Code)                               | 2026-12-14 |
| 5   | `private/sources/dipsaus-orchestrator.md`                                                                                                                    | Private source digest: dipsaus-orchestrator (dipo)                              | 2026-12-14 |
| 6   | `private/sources/dipo-october-db.md`                                                                                                                         | Private source digest: dipo's October data (old DB and run folders)             | 2026-12-14 |
| 7   | `private/sources/dipsaus-ai.md`                                                                                                                              | Private source digest: dipsaus-ai (repo and Claude memory)                      | 2026-12-14 |
| 8   | `private/sources/blogs.md`                                                                                                                                   | Private source digest: blog repo, including unpublished part 3                  | 2026-12-14 |
| 9   | `private/sources/fact-check.md`                                                                                                                              | Private source digest: fact-check of contested claims                           | 2026-12-14 |
| 10  | <https://github.com/dipsaus9/dipsaus-orchestrator/blob/main/docs/research/2026-10-20-dipo-run-gaps.md>                                                       | What dipo's own runs teach us (research, 2026-10-20)                            | 2026-12-15 |
| 11  | <https://github.com/dipsaus9/dipsaus-orchestrator/blob/main/docs/decisions/0014-worker-prompt-assembly.md>                                                   | ADR 0014: worker prompt assembly                                                | 2026-12-15 |
| 12  | <https://github.com/dipsaus9/dipsaus-ai/commit/9c656000e29f8fc1fde867ae279db602453099c1>                                                                     | feat(skill): composition micro-example (DIP-5.1)                                | 2026-12-15 |
| 13  | <https://github.com/dipsaus9/dipsaus-ai/blob/main/backlog/tasks/dip-5.2%20-%20Filtered-re-measure-of-composition-and-hard-after-the-micro-example-billed.md> | DIP-5.2: filtered re-measure after the micro-example                            | 2026-12-15 |
| 14  | <https://www.divotion.com/blog/eight-weeks-in-the-passenger-seat-with-my-skill-md>                                                                           | Eight weeks in the passenger seat with my SKILL.md (blog part 2)                | 2026-12-14 |
| 15  | <https://www.divotion.com/blog/you-can-t-put-a-career-in-a-skill-md>                                                                                         | You can't put a career in a SKILL.md (blog part 1)                              | 2026-12-14 |
| 16  | <https://github.com/dipsaus9/dipsaus-ai/blob/main/backlog/tasks/dip-7.10%20-%20Guard-hooks-enforce-the-git-contract-instead-of-trusting-prose.md>            | DIP-7.10: guard hooks enforce the git contract instead of trusting prose        | 2026-12-15 |
| 17  | <https://github.com/dipsaus9/dipsaus-ai/commit/ee1c2132f428dc8609c79b82dae99904f3bc318d>                                                                     | docs(backlog): note the guard binds the agent, human keeps a ! bypass           | 2026-12-15 |
| 18  | <https://github.com/dipsaus9/dipsaus-ai/commit/2b0609e5bddff8cec038de41066ddd50009aecb9>                                                                     | fix(backlog-guard): resolve git cwd through leading cd for the worktree lane    | 2026-12-15 |
| 19  | <https://github.com/dipsaus9/dipsaus-ai/commit/388f9408804af2a5f06844ec3c69e2e261992f5a>                                                                     | feat(backlog-guard): stop policing the base branch                              | 2026-12-15 |
| 20  | <https://github.com/dipsaus9/slaydoku/blob/main/docs/handoff.md>                                                                                             | slaydoku handoff.md                                                             | 2026-12-15 |
| 21  | <https://github.com/dipsaus9/slaydoku/commit/f9867e86f1850239ee852d75b8fcac5f97f6d395>                                                                       | docs: add handoff.md, open decisions and session continuity for a fresh session | 2026-12-15 |
