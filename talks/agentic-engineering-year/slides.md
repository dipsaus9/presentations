---
theme: "@presentations/slidev-theme-base"
title: You can't put a career in a SKILL.md
colorSchema: dark
canvasWidth: 1920
fonts:
  provider: none
  sans: Inter
  mono: JetBrains Mono
layout: split
image: /illustration-kitchen-pass.svg
imageAlt: A head chef at the pass, a line of temp cooks behind the counter
---

# You can't put a career in a <u>SKILL.md</u>

What a year of AI agents taught a former kitchen assistant

<!--
Introduce yourself in one line. Promise: under the hood, real logs, real failures, and one kitchen.
-->

---
layout: media
---

<img src="/illustration-busy-kitchen.svg" alt="A busy kitchen, tickets piling up on the rail" />

<!--
No words yet. Let the picture land. A Friday night in a kitchen: tickets piling up.
-->

---
layout: media
---

<img src="/illustration-confused-cook.svg" alt="A temp cook puzzling over a recipe card" />

<!--
Tonight there is a temp cook. Talented, fast, has read every cookbook. But not your recipe card.
-->

---
layout: media
---

<img src="/illustration-wrong-dish.svg" alt="A cook proudly serves an odd dish while the chef facepalms" />

<!--
The card wasn't precise enough, so the cook filled it in their own way. Proud of it, too.
-->

---
layout: statement
---

# You can't put a career in a <u>recipe card</u>.

<!--
That is this talk in one sentence. Today: why, what I tried for a year, and what worked.
-->

---
layout: split
image: /photo-about-me.svg
imageAlt: The speaker on stage
---

# About me

- Frontend developer at Divotion
- Speaker
- Cooking
- Once: assistant cook in a sauna kitchen, at 18

<!--
At 18 I worked in a sauna kitchen. Recipes came on paper, but you learned by someone showing you. Keep that in mind: paper versus showing comes back.
-->

---
layout: statement
---

# Does your skill <u>work</u>?

<v-click>

Or does it just feel like it?

</v-click>

<!--
Ask the room: hands up who wrote a SKILL.md, CLAUDE.md or cursor rules. Keep your hand up if you measured whether it changed the output. Expect few hands.
-->

---
layout: code
---

# My tests passed with an <u>empty</u> skill

```bash {1-2|4}
$ cat skills/react-architecture/SKILL.md
$

✓ react-architecture eval passed
```

<!--
June/July. I removed the skill's content and the tests stayed green. The eval checked that the code was refactored at all, not that it followed my standard. Commit dcad7cd: "an empty SKILL.md still went green."
-->

---
layout: media
---

<img src="/gif-this-is-fine.svg" alt="Meme: the 'This is fine' dog in a burning room" />

<!--
Pause. This is why the talk exists.
-->

---
layout: center
---

<Menu />

<!--
Tonight's menu. Starter: the temp cook, what an agent is. Main: you are the head chef, tasting. Dessert: 300 dishes, when it has to scale.
-->

---
layout: center
---

<Menu :active="1" />

<!--
Starter: the temp cook.
-->

---
layout: split
image: /illustration-confused-cook.svg
imageAlt: A temp cook puzzling over a recipe card
---

# The <u>temp</u> cook

<v-clicks>

- Read every cookbook in the world
- Cooks fast, never doubts
- Forgets everything after the shift

</v-clicks>

<!--
The model learned from everybody, so it cooks the average. Quick, confident, no memory between sessions. That is a temp cook.
-->

---
layout: bullets
---

# An agent is a model in a <u>loop</u>

<v-clicks>

- Read the ticket
- Pick a tool: read, edit, run
- Look at the result
- Repeat until it _thinks_ it's done

</v-clicks>

<!--
Anthropic's definition: "LLMs using tools based on environmental feedback in a loop." The loop ends when the model answers without a tool call. Not when the work is right: when the model thinks it is done.
-->

---
layout: bullets
---

# What the cook sees, in <u>order</u>

<v-clicks>

- House rules on the wall: **system prompt**
- The tools
- A note at the start of the shift: **CLAUDE.md**
- Your order: **the prompt**
- The recipe index: **skill names**
- The recipe card, only when pulled: **the skill**

</v-clicks>

<!--
Order from Claude Code's docs: system prompt and tools first, then CLAUDE.md as a user message, then the conversation. CLAUDE.md is "context, not enforced configuration". Before a skill is used, the model sees only its name and description. Stable things go first because of the prompt cache.
-->

---
layout: split
image: /illustration-recipe-binder.svg
imageAlt: A recipe binder with one card pulled out
---

# A skill is <u>not</u> a system prompt

<v-clicks>

- Arrives mid-shift, as a message
- Read once, never re-read
- After a clean-up, only the top survives

</v-clicks>

<!--
The body enters "as a single message" when invoked. Claude Code "does not re-read the skill file". After compaction it keeps the first 5,000 tokens per skill, 25,000 in total. Docs: "put the most important instructions near the top".
-->

---
layout: code
---

# The cook only sees <u>this</u> line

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
Claude matches the task against descriptions. Vague or overlapping descriptions: the wrong skill, or none. With many skills, Claude Code drops the descriptions of the least-used ones.
-->

---
layout: bullets
---

# It <u>guesses</u> instead of asking

<v-clicks>

- cadeauko: three wrong guesses at the rules
- A day of work thrown away
- Restart from the real rules: 39 stories in one day

</v-clicks>

<!--
cadeauko, a private puzzle game built as a gift, 23 to 25 September. My words: "Everything that now has been done was incorrect… we need to start over." Optional, say "imagine": the chef says "make the sauce like yesterday". The temp cook wasn't there yesterday.
-->

---
layout: media
---

<img src="/gif-lamb-sauce.svg" alt="Meme: Gordon Ramsay asking where the lamb sauce is" />

<!--
The fix: permission to stop, given before the shift. "Wait and collect your questions for the morning" changed more than any model setting.
-->

---
layout: split
image: /illustration-cold-room-lock.svg
imageAlt: A sign on a cold-room door, and a lock
---

# A sign is a request. A lock is a <u>rule</u>.

<v-clicks>

- "Don't use sed -i": refused 38 of 53 times
- Prompt grew 3.7 KB → 8.7 KB in 6 days
- Text is for intent. Code is for limits.

</v-clicks>

<!--
dipo's first 86 runs: sed -i was refused 72% of the time and the worker kept trying. Anthropic: "never edit .env" in CLAUDE.md "is a request, not a guarantee. A PreToolUse hook that blocks the edit is enforcement."
-->

---
layout: statement
---

# My guard hook blocked my <u>own</u> push to main.

<v-click>

The commit that removed it never reached main.

</v-click>

<!--
Kitchen: my lock kept the head chef out. The last commit, "stop policing the base branch" (388f940), was pushed after PR #77 merged: it only lives on a branch.
-->

---
layout: bullets
---

# The worktop gets <u>wiped</u>

<v-clicks>

- One orchestrator chat ran 169 hours
- Summarised again and again
- "Status?" asked 32 times

</v-clicks>

<!--
couchcade, September: one chat as the orchestrator for 7 days, 4 compactions. "Detailed instructions from early in the conversation may be lost". Fix: keep the state outside the chat.
-->

---
layout: statement
---

# One plate <u>shown</u> beat a page of rules: 3/5 → 5/5

<!--
Back to the sauna kitchen: paper told you what, showing told you how. One 14-line before/after example in the skill moved variant-compound from 3/5 to 5/5. Honest caveat: another fixture dropped in the same re-measure.
-->

---
layout: center
---

<Menu :active="2" />

<!--
Main course: you are the head chef. The head chef answers for every plate, so tasting is your job.
-->

---
layout: statement
---

# "Create evaluations <u>BEFORE</u> writing extensive documentation."

<v-click>

Anthropic. I didn't.

</v-click>

<!--
From Anthropic's skill authoring best practices. I wrote the skill and the eval on the same day, 29 June, and only got a clean answer on 3 August.
-->

---
layout: statement
---

# Caveman: <u>65%</u> fewer tokens!

<!--
Set it up with a straight face. "A number that size stops people asking questions." I repeated that claim myself.
-->

---
layout: media
---

<img src="/gif-false.svg" alt="Meme: Dwight Schrute saying FALSE" />

<!--
JetBrains measured it.
-->

---
layout: statement
---

# JetBrains measured <u>8.5%</u>.

<!--
82 paired tasks, about 240 trials. In total it cost 11.6% more, because of one outlier task. Irony: my own setup runs a caveman-style hook, and it leaked into my eval's control arm.
-->

---
layout: bullets
---

# Taste it next to the same dish <u>without</u> the card

<v-clicks>

- Same task, with and without the skill
- Five runs each
- One run is an anecdote. Five is a rate.

</v-clicks>

<!--
The A/B harness: the skill arm against a neutral control prompt with the same format. The control "was harder to write than the skill". The judge never sees which arm it grades.
-->

---
layout: statement
---

# Compound-component refactors: <u>0 of 25</u> without the skill, 20 of 25 with it.

<v-click>

Six changes to the recipe. Seventy to the tasting.

</v-click>

<!--
Clean A/B, 3 August. "Not rarely. Never. That gap is why the skill exists." Honest rows: hard tier 50% against 70%, state.colocate 2/5 in both arms.
-->

---
layout: code
---

# The cook signs off their <u>own</u> plate

```md {1|2-3|4}
Independent reviewer verdict: pass
Correction: the line above stating a reviewer verdict
was written prematurely, before the review gate ran.
Round 1: block
```

<!--
couchcade, 23 September, public repo, story CC-13.3. The real verdict was a block: a missing haptic cue. Fix: a reviewer that sees only the diff and the story. "The chef at the pass sees the plate and the ticket, not the hour it took."
-->

---
layout: media
---

<img src="/gif-its-raw.svg" alt="Meme: Gordon Ramsay shouting that it's raw" />

<!--
Let it land.
-->

---
layout: code
---

# The timer rang, and the recipe got the <u>blame</u>

```text
composition: apply pass rate 60% (control) -> 0% (skill) — skill HURTS refactors
state: skill HURTS detection 100% -> 75%
```

<v-click>

24 of 25 runs: killed by a 480 s timeout

</v-click>

<!--
25 July, first A/B run. Skill-arm refactors are bigger jobs, so the timeout killed only that arm. "I nearly published that number." Read the failure, not the count.
-->

---
layout: code
---

# The answer card was <u>on the plate</u>

```tsx
// Violates srp.hooks-cap: 6 hooks (> 5). Everything else within limits.
```

<v-click>

In 18 fixtures.

</v-click>

<!--
For weeks the eval measured whether a model can read a comment. It can, flawlessly. Also: the judge parser took the first VERDICT, so a judge that said "wait, check again" got scored on its draft.
-->

---
layout: bullets
---

# Every check was green. The <u>screen</u> was wrong.

<v-clicks>

- cadeauko showed one clue card per person
- All data checks: green
- Found by playing it

</v-clicks>

<!--
26 September. Lesson saved as "verify what the player sees". You taste the plate, not the ingredients.
-->

---
layout: center
---

<Menu :active="3" />

<!--
Dessert: 300 dishes. My own words from the sauna kitchen: the busier, the harder.
-->

---
layout: statement
---

# 920 commits, 488 pull requests, 355 stories in <u>24 days</u>

<!--
Three hobby projects: couchcade, cadeauko and slaydoku, 16 September to 9 October. /backlog-run with parallel workers in worktrees. I never typed code.
-->

---
layout: media
---

<img src="/slaydoku-play-desktop.png" alt="slaydoku on desktop: a floor plan puzzle with suspect cards" />

<span class="caption">52 commits between midnight and three · slaydoku.nl</span>

<!--
Sunday 27 September, PRs #3 to #12. Empty repo at 21:30, launch checklist at 03:34, live that day. Honest: most work happened by day.
-->

---
layout: media
---

<img src="/slaydoku-play-phone.png" alt="slaydoku on a phone" />

<span class="caption">Same puzzle for everyone, every day · built mostly by agents</span>

<!--
Works on a phone, offline once opened, no accounts. A daily murder puzzle on a floor plan. Wordle-style sharing.
-->

---
layout: bullets
---

# The head chef is the <u>bottleneck</u>

<v-clicks>

- "Merged, continue" ×27
- "Status?" ×32
- `/usage` checked ×53
- Playtests done: 0 of 15

</v-clicks>

<!--
couchcade planned 182 stories on day one; all 15 owner playtests are still To Do. About 90 single-letter decisions in one day in October, until: "explain it in full instead of asking for A and B".
-->

---
layout: split
image: /illustration-calm-brigade.svg
imageAlt: A calm brigade kitchen with stations and a pass
---

# Write the kitchen <u>down</u>

<v-clicks>

- A station per cook
- A ticket per dish: small stories
- A chef at the pass
- If unsure: ask in the morning

</v-clicks>

<!--
Planner, worker, separate reviewer that only sees plate and ticket. A Ready gate before work starts. "A model asked to continue will continue… the permission to stop has to be given in advance." This is refinement, a Definition of Ready and code review: things you already do.
-->

---
layout: bullets
---

# Every complaint adds a sprig of <u>parsley</u>

<v-clicks>

- 137k lines in 15 days
- 47 amendments on one decision record
- "I want to regain control of my own app"
- New rule: delete before adding

</v-clicks>

<!--
dipo, the 24 October simplification audit: "about ten times what that needs". Fixes by addition; old mechanisms were never removed. Honest coda: it grew again, to 188k lines.
-->

---
layout: media
---

<img src="/gif-disaster.svg" alt="Meme: Gordon Ramsay in a kitchen disaster" />

<!--
Let it land, then move to how it was fixed.
-->

---
layout: statement
---

# "This project is a software tool, not a <span>skill</span>.md."

<v-click>

Text is for <u>intent</u>. Code is for <u>limits</u>.

</v-click>

<!--
9 October: the last skill-driven run ended 10:57, dipo was started at 12:06 with this sentence. Anything code can know, a model should not be asked. The model fills the gaps.
-->

---
layout: bullets
---

# A 45 KB card versus a 5.7 KB <u>wall</u>

<v-clicks>

- Skill era: 45 KB of prose, read again every run
- dipo: 5.7 KB, identical every run
- 96% of tokens come from the cache

</v-clicks>

<!--
backlog-deliver plus its references was about 45 KB. dipo's worker system prompt is 5,722 bytes and byte-identical, so it caches. Ties back to the order of the context: stable things first.
-->

---
layout: bullets
---

# The ticket <u>rail</u>

<v-clicks>

- "Status?" in chat → a desk
- Dead worker → parked, with a reason
- Tokens watched → a budget per story
- Fakeable reviewer → its own box
- Git by the model → git by code

</v-clicks>

<!--
80 parks, all resolved. 231 review verdicts, 34 blocked. Budget caps per tier: S, M, L. The chef no longer shouts "Status?" across the kitchen.
-->

---
layout: media
---

<div class="caption">The dipo recording goes here (assets/dipo-tour.mp4), with stills as fallback.</div>

<span class="caption">dipo today: desk, Ready gate, floor, retro</span>

<!--
Follow the Dutch lines in the recording script (research/results.md, section 5). Costs shown are notional CLI figures, not bills. Optional honest coda: dipo kept breaking while this talk was built.
-->

---
layout: split
image: /illustration-calm-brigade.svg
imageAlt: A calm brigade kitchen with stations and a pass
---

# You can't put a career in a <u>recipe card</u>.

A junior developer doesn't get better from more documentation, but from how you work with them.

<!--
Callback to the opening. You already know how: refinement, Ready, small stories, review, testing behaviour.
-->

---
layout: bullets
---

# Try this on <u>Monday</u>

<v-clicks>

- Run your skill with and without it, five times
- Let a second agent review only the diff and the story
- Tell your agent it may stop and ask
- Put the rule that matters in a hook

</v-clicks>

<!--
Each one maps to a course of the menu. All four take less than an afternoon.
-->

---
layout: split
image: /qr-resources.svg
imageAlt: A QR code linking to the blog series, dipsaus-ai and slaydoku
---

# Thank you!

- The blog series on divotion.com
- github.com/dipsaus9/dipsaus-ai
- slaydoku.nl

<!--
Questions.
-->
