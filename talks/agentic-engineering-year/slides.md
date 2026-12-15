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
layout: bullets
---

# I know what good React <u>looks</u> like

<v-clicks>

- Design systems and compound components: blogs, talks
- The same review comments, a hundred times
- So I can write that down. Right?

</v-clicks>

<!--
The assumption, June 2026. Blog part 2: "I should know what good React looks like, which is the only reason I can be the examiner at all." I wrote about compound components in 2024 ("Breaking up is hard to do"). If I can mark it by hand, I can hand it to a model. That was the bet.
-->

---
layout: code
---

# A review comment I keep <u>writing</u>

```tsx {1-2|5-8|all}
<MetricCard variant="kpi" label="Orders today" value={132} delta={-4} />
<MetricCard variant="trend" label="Weekly sales" value={4800} points={[3, 5, 8]} />

function MetricCard({ variant, label, value, delta, points }: Props) {
  if (variant === "kpi") {
    return <section className="metric-card--kpi">…</section>;
  }
  return <section className="metric-card--trend">…</section>;
}
```

<v-click>

One prop decides what renders. Make it a compound component.

</v-click>

<!--
This is a real test fixture from my eval, trimmed: composition/variant-compound/Bad.tsx. Every new shape adds another branch, and callers pass props half the shapes ignore: delta only matters for kpi, points only for trend. Everybody here has seen this card. I have written this exact review comment a hundred times.
-->

---
layout: code
---

# Corporate wants a <u>third</u> card

```tsx {1|2|3-5|all}
variant: "kpi" | "trend" | "target";   // one more shape
target?: number;                       // one more prop only it uses
if (variant === "target") {            // one more branch
  return <section className="metric-card--target">…</section>;
}
```

<v-click>

Every new card makes the old ones riskier.

</v-click>

<!--
The same twist as my compound components talk: "Corporate wants you to add a new feature." Each request grows the union, adds a prop the other shapes ignore, and adds a branch you have to retest for every card that already works.
-->

---
layout: code
---

# How I want it <u>written</u>

```tsx {1-5|7-11|all}
<MetricCard>
  <MetricCard.Label>Orders today</MetricCard.Label>
  <MetricCard.Value>132</MetricCard.Value>
  <MetricCard.Delta value={-4} />
</MetricCard>

<MetricCard>
  <MetricCard.Label>Monthly revenue</MetricCard.Label>
  <MetricCard.Value>€ 48k</MetricCard.Value>
  <MetricCard.Target value={60000} />
</MetricCard>
```

<v-click>

No prop decides what renders. The caller composes it.

</v-click>

<v-click>

The third card is a new part, not a new branch.

</v-click>

<!--
This is my opinion, not the model's output: the parent owns the shell, every region is a child, and a variation is a different composition of the same parts. Same idea as the Card in my compound components talk: CardHeader with Badge and Image, CardContent with title and children. Nothing existing changes when Target is added. With the skill the model got most of the way: on 3 August it split the card into MetricCard.Kpi and MetricCard.Trend, which the judge passed. That is the point of the next slides: how close does it get, and how do I know?
-->

---
layout: code
---

# Nine props to show one <u>sentence</u>

```tsx {all|4|2,3,5-10}
<DashboardPanel
  title="Picking errors"
  subtitle=""
  bodyText="No picking errors today."
  footerNote=""
  showHeader={false}
  showFooter={false}
  collapsible={false}
  density="compact"
  onToggleCollapse={() => {}}
/>
```

<!--
Second fixture: composition/dashboard-panel, the real Demo.tsx. The component takes title, subtitle, body, footer, three show/hide flags, a density and a callback, and keeps its own collapsed state. This is the compact caller: one sentence of content, eight props to switch the rest off. Every new region means a new flag on every caller.
-->

---
layout: code
---

# The caller <u>composes</u> the panel

```tsx {1-8|10-12|all}
<Panel onToggleCollapse={setStatus}>
  <Panel.Header>
    <Panel.Title>Open orders</Panel.Title>
    <Panel.Subtitle>Updated every minute</Panel.Subtitle>
    <Panel.CollapseButton />
  </Panel.Header>
  <Panel.Body>14 orders waiting for picking.</Panel.Body>
</Panel>

<Panel>
  <Panel.Body>No picking errors today.</Panel.Body>
</Panel>
```

<v-click>

No header? Don't write one. No flag needed.

</v-click>

<!--
My version. The full panel and the compact panel are the same parts, composed differently. showHeader, showFooter and density are gone: what is not written does not render. The footer is left out here for space; it is one more part. Only the collapse behaviour is shared, and that lives in the parent.
-->

---
layout: code
---

# Only the <u>state</u> is shared

```tsx {1-2|3-6|7-11|13-16}
function Panel({ children, onToggleCollapse }: PanelProps) {
  const [collapsed, setCollapsed] = useState(false);
  const toggle = () => {
    setCollapsed(!collapsed);
    onToggleCollapse?.(!collapsed);
  };
  return (
    <PanelContext value={{ collapsed, toggle }}>
      <section className="panel">{children}</section>
    </PanelContext>
  );
}

function PanelBody({ children }: PropsWithChildren) {
  const { collapsed } = usePanel();
  return collapsed ? null : <p className="panel-body">{children}</p>;
}
```

<!--
Same recipe as the Tabs in my compound components talk: the parent owns the state, puts it in context, and each part reads only what it needs through a hook that throws outside a Panel. CollapseButton calls toggle, Body hides itself when collapsed. That is state, not configuration: the caller never passes a flag for it.
-->

---
layout: bullets
---

# Step 1: Claude <u>interviewed</u> me

<v-clicks>

- An interview skill, one question at a time
- I brought the patterns, Claude wrote them out
- I pushed back until each example read like my review
- 156 lines, 20 rules

</v-clicks>

<!--
I did not sit down and write it. A grill-me style interview: Claude asks, I answer, Claude drafts, I correct. Several rounds. I cut a whole "low" severity tier: every rule in it was one I would never raise in a real review, and a standard with optional advice teaches the model that some instructions are optional.
-->

---
layout: code
---

# My review comment, as a <u>rule</u>

```md {3|4-6|7}
### 2. Compound components & composition

- **Variant switching**: report `comp.variant-compound` only when
  an enum-like discriminator prop (`variant="kpi" | "trend"`)
  selects between distinct shapes of a component reused in
  2+ shapes; the fix is one compound part-set per shape. **[med]**
```

<v-click>

"Does too much" is an opinion. `comp.variant-compound` on `Bad.tsx` is a claim you can score.

</v-click>

<!--
Straight from skills/react-architecture/SKILL.md, re-wrapped for the slide. Every rule has a stable id in four families: srp, boundary, comp, state. The ids are what made everything after this measurable. Hard caps too: 150 lines, 5 hooks, 6 props, 2 effects, JSX depth 5.
-->

---
layout: code
---

# Step 2: an <u>exam</u> for the skill

```text {1|2-4|5|6|all}
fixtures/composition/variant-compound/
├── Bad.tsx            the component I would flag
├── Demo.tsx           how it is used today
├── behavior.test.tsx  what it must keep doing
├── expected.json      my answer key
└── Good.tsx           clean code: must stay silent
```

<v-click>

25 of these. Every one is a review I have written for real.

</v-click>

<!--
Three checks per fixture. Review: find every violation in Bad.tsx. Precision: report nothing in Good.tsx, because a skill that shouts at clean code is its own failure. Apply: refactor Bad.tsx so the behaviour test still passes and the result looks like what I would write. The model never sees Good.tsx. Five runs per fixture: one run is an anecdote, five is a rate.
-->

---
layout: code
---

# Step 3: the <u>prompts</u>

```bash
claude -p --model claude-sonnet-5 \
  --append-system-prompt "$(cat skills/react-architecture/SKILL.md)"
```

<v-click>

```text
Refactor the files in the current working directory in place so they
satisfy the architecture standards from your instructions.
Preserve behavior — behavior.test.tsx must keep passing
and MUST NOT be modified.
```

</v-click>

<!--
Headless Claude, one call per fixture. Here the skill goes in as a system prompt on purpose, so every run gets the same bytes. In normal use it arrives much later, as a message: more on that in the starter. The apply run happens in a sandbox and is graded by tsc, the behaviour test, the hard caps, and a judge model for the composition rules. The runner restores the test file first, so the model cannot edit the test and grade itself green.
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
10 July. My first version checked "was the code refactored at all", not "did it follow my standard". I emptied the skill and it stayed green. Commit dcad7cd: "an empty SKILL.md still went green."
-->

---
layout: media
---

<img src="/gif-this-is-fine.svg" alt="Meme: the 'This is fine' dog in a burning room" />

<!--
Pause. This is why the talk exists.
-->

---
layout: bullets
---

# So I stopped gating and started <u>measuring</u>

<v-clicks>

- A judge scoring 0–100: anywhere from 5 to 97 on the same work
- Pass/fail: flips on every run near the bar
- Rates instead: five runs, held against a saved baseline
- Six commits to the skill. Seventy to the exam.

</v-clicks>

<!--
1 July: the 0-100 judge goes (8ed052b). 10 July: the whole first harness is deleted (968212f). Rebuilt by 31 July. A hard threshold on something random cannot be stable. A rate you compare against yesterday's rate can.
-->

---
layout: bullets
---

# What the exam <u>said</u>

<v-clicks>

- Spots the composition problem: 91% with the skill, 77% without
- Rewrites it into compound components: 20 of 25 runs
- Delete one rule from the skill: that check drops from 5/5 to 0/5
- Today: 177 of 185 findings, 121 of 125 refactors

</v-clicks>

<!--
Sources in dipsaus-ai: tests/eval/README.md "The A/B answer" (3 August), tests/eval/baseline (12 August), DIP-2.11 notes for the delete-a-rule check (24 July). The third line is the one I like most: it proves the skill is actually read. Honest rows: state detection dips with the skill (88% against 93%), and the hard multi-file fixtures pass less often with it (50% against 70%).
-->

---
layout: code
---

# It got the parts. Not the <u>point</u>.

```text
This is show/hide flag logic just relocated behind
context instead of props — same soup, moved bowl.
```

<v-click>

tsc green. Tests green. Caps green. Only the judge said no.

</v-click>

<!--
The dashboard panel, skill arm, 3 August, run 5. The model built Header, Subtitle, Body and Footer, then moved density into context and let Subtitle hide itself when density was compact. Every mechanical gate passed. The judge, a second model with my rubric, caught it in one sentence. Honest detail: that was one judge vote; the other two timed out. The other four runs passed. The judge also objected to Body hiding itself when collapsed; there I disagree, that is shared state, the same as a tab panel. Grading taste needs a taster, and the taster needs a rubric you agree with.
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
imageAlt: A QR code to the speaker's Linktree
---

# Thank you!

- The blog series on divotion.com
- github.com/dipsaus9/dipsaus-ai
- slaydoku.nl

<!--
Questions.
-->
