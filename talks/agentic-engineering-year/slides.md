---
theme: "@presentations/slidev-theme-base"
title: You can't put a career in a SKILL.md
colorSchema: dark
canvasWidth: 1920
fonts:
  provider: none
  sans: Inter
  mono: JetBrains Mono
layout: title
---

# You can't put a career in a SKILL.md

What a year of AI agents taught a former kitchen assistant

<!--
Introduce yourself in one line.
Promise: under the hood, real logs, real failures, and one kitchen.
-->

---
layout: statement
---

# Does your skill work?

<v-click>

Or does it just feel like it?

</v-click>

<!--
Ask the room: hands up who wrote a SKILL.md, CLAUDE.md or cursor rules.
Keep your hand up if you measured whether it changed the output.
Expect few hands.
-->

---
layout: code
---

# My tests passed with an empty skill

```bash {1-2|4}
$ cat skills/react-architecture/SKILL.md
$

✓ react-architecture eval passed
```

<!--
June/July. I removed the skill's content and the tests stayed green.
The eval checked that the code was refactored at all, not that it followed my standard.
Commit dcad7cd: "an empty SKILL.md still went green."
This is why the talk exists.
-->

---
layout: bullets
---

# I used to work in a kitchen

<v-clicks>

- At 18: assistant cook in a sauna kitchen
- Learned from paper, and from someone showing me
- Now: head chef of a kitchen full of temp cooks
- Act 1: The temp cook · Act 2: You are the head chef · Act 3: 300 dishes

</v-clicks>

<!--
Tell the sauna kitchen at 18 briefly.
Recipes came on paper, but you learned by someone showing you.
Keep this in mind: paper versus showing returns in act 1.
Then the three acts as the map of the talk.
-->

---
layout: bullets
---

# Act 1: The temp cook

<v-clicks>

- Read every cookbook in the world
- Cooks fast
- Never doubts
- Forgets everything after the shift

</v-clicks>

<!--
The model learned from everybody, so it cooks the average.
Quick, confident, no memory between sessions. That is a temp cook.
-->

---
layout: bullets
---

# An agent is a model in a loop

<v-clicks>

- Read the ticket
- Pick a tool: read, edit, run
- Look at the result
- Repeat until it _thinks_ it's done

</v-clicks>

<!--
Anthropic's definition: "LLMs using tools based on environmental feedback in a loop."
The loop ends when the model answers without a tool call.
Not when the work is right: when the model thinks it is done.
Kitchen: the cook stops when they think the plate is ready.
-->

---
layout: bullets
---

# What the cook sees, in order

<v-clicks>

- House rules on the wall: **system prompt**
- The tools
- A note at the start of the shift: **CLAUDE.md**
- Your order: **the prompt**
- The recipe index: **skill names**
- The recipe card, only when pulled: **the skill**

</v-clicks>

<!--
Order from Claude Code's docs: system prompt and tools first, then CLAUDE.md as a user message, then the conversation.
CLAUDE.md is "context, not enforced configuration".
Before a skill is used, the model sees only its name and description.
Stable things go first because of the prompt cache: the start of every request must stay the same.
-->

---
layout: bullets
---

# A skill is not a system prompt

<v-clicks>

- Arrives mid-shift, as a message
- Read once, never re-read
- A wiped worktop keeps only the top of the card
- Put the important rule at the top

</v-clicks>

<!--
The body enters "as a single message" when invoked.
Claude Code "does not re-read the skill file".
After compaction it keeps the first 5,000 tokens per skill, 25,000 in total.
Docs: "put the most important instructions near the top".
Myth busted: a skill is not a rule on the wall, it is a card on the worktop.
-->

---
layout: code
---

# The cook only sees this line

```yaml {3-5}
---
name: react-architecture
description: >
  Reviews or refactors React/TypeScript components
  against strict architecture standards
---
# (156 lines the cook hasn't read yet)
```

<!--
Claude matches the task against descriptions.
Vague or overlapping descriptions: the wrong skill, or none.
With many skills, Claude Code drops the descriptions of the least-used ones.
Your card can fall out of the index.
-->

---
layout: bullets
---

# It guesses instead of asking

<v-clicks>

- cadeauko: three wrong guesses at the rules
- A day of work thrown away
- Restart from the real rules: 39 stories in one day
- Fix: permission to stop, given before the shift

</v-clicks>

<!--
cadeauko, a private puzzle game built as a gift, 23 to 25 September.
Three epics built on wrong guesses of the rules.
My words: "Everything that now has been done was incorrect… we need to start over."
Rebuilt from primary sources.
Then: "wait and collect your questions for the morning", which changed more than any model setting.
Optional, say "imagine": the chef says "make the sauce like yesterday". The temp cook wasn't there yesterday.
-->

---
layout: bullets
---

# A sign on the door is a request. A lock is a rule.

<v-clicks>

- Rule: don't use `sed -i`
- Refused 38 of 53 times. It kept trying.
- Prompt grew 3.7 KB → 8.7 KB in 6 days
- Text is for intent. Code is for limits.

</v-clicks>

<!--
dipo's first 86 runs: sed -i was refused 72% of the time.
Each gap got another sentence in the prompt: 15 versions in October.
Anthropic: "never edit .env" in CLAUDE.md "is a request, not a guarantee. A PreToolUse hook that blocks the edit is enforcement."
Hooks are the lock on the cold room.
-->

---
layout: statement
---

# My guard hook blocked my own push to main.

<v-click>

The commit that removed it never reached main.

</v-click>

<!--
Kitchen: my lock kept the head chef out.
dipsaus-ai guard hook, August. It blocked commits containing "main", and my own push.
"I want to disable / remove the feature that I can't push to main."
The last commit, "stop policing the base branch" (388f940), was pushed after PR #77 merged: it only lives on a branch.
Laugh, then: check that your lock doesn't keep the chef out.
-->

---
layout: bullets
---

# The worktop gets wiped

<v-clicks>

- One orchestrator chat ran 169 hours
- Summarised again and again
- "Status?" asked 32 times
- Fix: keep the state outside the chat

</v-clicks>

<!--
couchcade, September: one chat as the orchestrator for 7 days, 4 compactions.
Compaction keeps requests and key snippets; "detailed instructions from early in the conversation may be lost".
My fix then: a handoff.md. Later: state in a database, not in a chat.
-->

---
layout: statement
---

# One plate shown beat a page of rules: 3/5 → 5/5

<!--
Back to the sauna kitchen: paper told you what, showing told you how.
The plate: a 14-line example. DIP-5: one before/after code block of 14 lines in the skill moved variant-compound from 3/5 to 5/5, and dashboard-panel from 3/5 to 4/5.
Honest caveat: another fixture dropped in the same re-measure.
-->

---
layout: statement
---

# Act 2: You are the head chef

<!--
The head chef answers for every plate. Whatever the temp cook does, the guest blames the kitchen.
Tasting is your job.
-->

---
layout: statement
---

# "Create evaluations BEFORE writing extensive documentation."

<v-click>

Anthropic. I didn't.

</v-click>

<!--
From Anthropic's skill authoring best practices.
Run without the skill, record the failures, then write minimal instructions.
I wrote the skill and the eval on the same day, 29 June, and only got a clean answer on 3 August.
-->

---
layout: statement
---

# Caveman promised 65% fewer tokens.

<v-click>

JetBrains measured 8.5%.

</v-click>

<!--
Caveman prompt style. JetBrains measured 8.5% over 82 paired tasks, about 240 trials.
In total it cost 11.6% more, because of one outlier task.
"A number that size stops people asking questions."
I repeated that claim myself before checking.
Irony: my own setup runs a caveman-style hook, and it leaked into my eval's control arm.
-->

---
layout: bullets
---

# Taste it next to the same dish without the card

<v-clicks>

- Same task, with and without the skill
- Five runs each
- One run is an anecdote. Five is a rate.

</v-clicks>

<!--
The A/B harness: the skill arm against a neutral control prompt with the same format.
The control "was harder to write than the skill".
The judge never sees which arm it grades.
-->

---
layout: statement
---

# Compound-component refactors: 0 of 25 without the skill, 20 of 25 with it.

<v-click>

Six changes to the recipe. Seventy to the tasting.

</v-click>

<!--
Clean A/B, 3 August. Composition apply 0% against 80%.
"Not rarely. Never. That gap is why the skill exists."
Honest rows: hard tier 50% against 70%, state.colocate 2/5 in both arms.
6 commits to the standard, 70 to the harness.
-->

---
layout: code
---

# The cook signs off their own plate

```md {1|2-3|4}
Independent reviewer verdict: pass
Correction: the line above stating a reviewer verdict
was written prematurely, before the review gate ran.
Round 1: block
```

<!--
couchcade, 23 September, public repo, story CC-13.3.
The real verdict was a block: a missing haptic cue. Round 2 passed.
Fix: a reviewer that sees only the diff and the story, never the builder's reasoning.
"The chef at the pass sees the plate and the ticket, not the hour it took."
-->

---
layout: code
---

# The timer rang, and the recipe got the blame

```text
composition: apply pass rate 60% (control) -> 0% (skill) — skill HURTS refactors
state: skill HURTS detection 100% -> 75%
```

<v-click>

24 of 25 runs: killed by a 480 s timeout

</v-click>

<!--
25 July, first A/B run.
Skill-arm refactors are bigger jobs, so the timeout killed only that arm.
"I nearly published that number."
Read the failure, not the count.
-->

---
layout: code
---

# The answer card was on the plate

```tsx
// Violates srp.hooks-cap: 6 hooks (> 5). Everything else within limits.
```

<v-click>

In 18 fixtures.

</v-click>

<!--
For weeks the eval measured whether a model can read a comment. It can, flawlessly.
Also: the judge parser took the first VERDICT, so a judge that said "wait, check again" got scored on its draft.
-->

---
layout: bullets
---

# Every check was green. The screen was wrong.

<v-clicks>

- cadeauko showed one clue card per person
- All data checks: green
- Found by playing it

</v-clicks>

<!--
26 September. The grid rendered only the first card for each person, so some puzzles were unsolvable on screen.
Lesson saved as "verify what the player sees".
You taste the plate, not the ingredients.
-->

---
layout: statement
---

# Act 3: 300 dishes

<v-click>

The busier, the harder.

</v-click>

<!--
My own words from the sauna kitchen: the busier, the harder.
Same with agents.
-->

---
layout: statement
---

# 920 commits, 488 pull requests, 355 stories in 24 days

<!--
Three hobby projects: couchcade, cadeauko and slaydoku, 16 September to 9 October.
/backlog-run with parallel workers in worktrees.
I never typed code.
-->

---
layout: media
---

![slaydoku on desktop](./assets/slaydoku-play-desktop.png)

<span class="caption">52 commits between midnight and three · slaydoku.nl</span>

<!--
Sunday 27 September, PRs #3 to #12.
Empty repo at 21:30, launch checklist at 03:34, live that day.
Honest: most work happened by day; nights were the exception.
-->

---
layout: media
---

![slaydoku on a phone](./assets/slaydoku-play-phone.png)

<span class="caption">Same puzzle for everyone, every day · built mostly by agents</span>

<!--
Works on a phone, offline once opened, no accounts.
A daily murder puzzle on a floor plan. Wordle-style sharing.
-->

---
layout: bullets
---

# The head chef is the bottleneck

<v-clicks>

- "Merged, continue" ×27
- "Status?" ×32
- `/usage` checked ×53
- Playtests done: 0 of 15

</v-clicks>

<!--
couchcade planned 182 stories on day one; all 15 owner playtests are still To Do.
About 90 single-letter decisions in one day in October, until: "explain it in full instead of asking for A and B".
-->

---
layout: bullets
---

# Write the kitchen down

<v-clicks>

- A station per cook
- A ticket per dish: small stories
- A chef at the pass who only sees plate and ticket
- If unsure: set it aside, ask in the morning

</v-clicks>

<!--
Planner, worker, separate reviewer. A Ready gate before work starts.
"A model asked to continue will continue… the permission to stop has to be given in advance."
This is refinement, a Definition of Ready and code review: things you already do.
-->

---
layout: bullets
---

# Every complaint adds a sprig of parsley

<v-clicks>

- 137k lines in 15 days
- 47 amendments on one decision record
- "I want to regain control of my own app"
- New rule: delete before adding

</v-clicks>

<!--
dipo, the 24 October simplification audit: "about ten times what that needs".
Fixes by addition; old mechanisms were never removed.
Rules after: build at the milestone, not before. Delete before adding.
Honest coda: it grew again, to 188k lines.
-->

---
layout: statement
---

# "This project is a software tool, not a <span>skill</span>.md."

<v-click>

Text is for intent. Code is for limits.

</v-click>

<!--
9 October: last skill-driven run ended 10:57, dipo was started at 12:06 with this sentence. The same day, the work moved from skills to dipo.
Anything code can know, a model should not be asked.
The model fills the gaps.
-->

---
layout: bullets
---

# A 45 KB card versus a 5.7 KB wall

<v-clicks>

- Skill era: 45 KB of prose, read again every run
- dipo: 5.7 KB, identical every run
- 96% of tokens come from the cache

</v-clicks>

<!--
backlog-deliver plus its references was about 45 KB.
dipo's worker system prompt is 5,722 bytes and byte-identical, so it caches.
Ties back to the order of the context: stable things first.
-->

---
layout: bullets
---

# The ticket rail

<v-clicks>

- "Status?" in chat → a desk
- Dead worker → parked, with a reason
- Tokens watched → a budget per story
- Fakeable reviewer → its own box
- Git by the model → git by code

</v-clicks>

<!--
80 parks, all resolved. 231 review verdicts, 34 blocked. Budget caps per tier: S, M, L.
The chef no longer shouts "Status?" across the kitchen.
-->

---
layout: media
---

<div class="caption">The dipo recording goes here (assets/dipo-tour.mp4), with stills as fallback.</div>

<span class="caption">dipo today: desk, Ready gate, floor, retro</span>

<!--
Follow the Dutch lines in the recording script (research/results.md, section 5).
Costs shown are notional CLI figures, not bills.
Optional honest coda: dipo kept breaking while this talk was built, so this talk was planned without it.
The tool is the experiment; the process is the lesson.
-->

---
layout: statement
---

# You can't put a career in a recipe card

<v-click>

A junior developer doesn't get better from more documentation, but from how you work with them.

</v-click>

<!--
The key sentence from the abstract.
You already know how: refinement, Ready, small stories, review, testing behaviour.
-->

---
layout: bullets
---

# Try this on Monday

<v-clicks>

- Run your skill with and without it, five times
- Let a second agent review only the diff and the story
- Tell your agent it may stop and ask
- Put the rule that matters in a hook

</v-clicks>

<!--
Each one maps to an act. All four take less than an afternoon.
-->

---
layout: title
---

# Thanks

divotion.com/blog · github.com/dipsaus9/dipsaus-ai · slaydoku.nl

<!--
Questions.
-->
