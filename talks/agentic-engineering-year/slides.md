---
theme: "@presentations/slidev-theme-base"
title: You can't put a career in a SKILL.md
colorSchema: dark
favicon: /favicon.svg
canvasWidth: 1920
fonts:
  provider: none
  sans: Inter
  mono: JetBrains Mono
layout: split
image: /illustration-kitchen-pass.jpg
imageAlt: "The pass of a kitchen: tickets on the rail, a heat lamp, one finished plate waiting"
---

# You can't put a career in a <u>SKILL.md</u>

What a year of AI agents taught me

---
layout: statement
---

# What is a <u>skill</u>? Let's go to a kitchen.

<v-click>

At 16 I was an assistant cook.

</v-click>

---
layout: split
image: /illustration-confused-cook.jpg
imageAlt: Over the shoulder of a cook holding a recipe card above the worktop
---

# The <u>temp</u> cook

<v-clicks>

- Read every cookbook: **trained on everything**
- Never doubts: **always confident**
- Forgets the shift: **no memory between sessions**

</v-clicks>

---
layout: statement
---

# The temp cook is your <u>agent</u>.

<v-click>

A model that can use tools, in a loop.

</v-click>

---
layout: bullets
---

# The cook works in a <u>loop</u>

<AgentLoop />

---
layout: bullets
---

# What the cook sees, in <u>order</u>

<ContextTimeline />

---
layout: bullets
---

# Your recipe card comes <u>late</u>

<LateCard />

---
layout: code
---

# The cook only sees <u>this</u> line

```md {2-5|7-12}
---
name: bearnaise
description: >
  Makes béarnaise sauce. Use when a ticket asks
  for béarnaise or for a steak with sauce.
---

# Béarnaise
1. Reduce shallot, tarragon and vinegar to two spoons.
2. Whisk in the yolks over low heat. Never let it boil.
3. Add the warm butter slowly. Too fast and it splits.
4. Taste: salt, lemon. Show the chef before it goes out.
```

---
layout: statement
---

# Does your skill <u>work</u>?

<v-click>

Or does it just feel like it?

</v-click>

---
layout: code
---

# A skill everybody <u>copied</u>

```md {1-2|4-5|7-8|all}
Respond terse like smart caveman.
All technical substance stay. Only fluff die.

- Drop: articles, filler, pleasantries, hedging
- Fragments OK. Short synonyms. Code unchanged.

Not: "Sure! I'd be happy to help you with that."
Yes: "Bug in auth middleware. Fix:"
```

---
layout: statement
---

# Caveman: <u>65%</u> fewer tokens!

---
layout: media
---

<img src="/gif-false.gif" alt="Meme: Dwight Schrute saying FALSE" style="width: 1280px; max-width: none; max-height: none" />

---
layout: statement
---

# JetBrains measured <u>8.5%</u>.

<v-click>

And I couldn't tell either.

</v-click>

---
layout: bullets
---

# I should know what good React <u>looks</u> like

<v-clicks>

- Design systems and compound components: blogs, talks
- The same review comments, a hundred times
- So I can write that down. Right?

</v-clicks>

---
layout: bullets
---

# Step 1: Claude <u>interviewed</u> me

<v-clicks>

- An interview skill, one question at a time
- What do I flag in review, and why?
- I brought the patterns, Claude wrote them out
- I pushed back until each example read like my review

</v-clicks>

---
layout: code
---

# A review comment I keep <u>writing</u>

```tsx {2-4|9-12|all}
export function DashboardPanel({
  title, subtitle, bodyText, footerNote,
  showHeader, showFooter, collapsible, density,
  onToggleCollapse,
}: Props) {
  const [collapsed, setCollapsed] = useState(false);
  …
  return (
    <section className={`panel panel--${density}`}>
      {showHeader && <header>…</header>}
      {!collapsed && <p className="panel-body">{bodyText}</p>}
      {showFooter && !collapsed && <footer>…</footer>}
    </section>
  );
}
```

<v-click>

Flags decide what renders. Make it a compound component.

</v-click>

---
layout: code
---

# Nine props to show one <u>sentence</u>

<div class="two-col">
<div>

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

</div>
<div v-click="1">
  <p class="preview-label">What the user sees</p>
  <PanelPreview compact />
</div>
</div>

---
layout: code
---

# How I want it <u>written</u>

<div class="two-col wide-code">
<div>

```tsx {1-12|14-16|all}
<Panel onToggleCollapse={setStatus}>
  <Panel.Header>
    <Panel.Title>Open orders</Panel.Title>
    <Panel.Subtitle>Updated every minute</Panel.Subtitle>
    <Panel.CollapseButton />
  </Panel.Header>
  <Panel.Body>14 orders to pick.</Panel.Body>
  <Panel.Footer>
    Utrecht DC
    <Button onClick={pick}>Start picking</Button>
  </Panel.Footer>
</Panel>

<Panel>
  <Panel.Body>No picking errors today.</Panel.Body>
</Panel>
```

</div>
<div class="preview-stack">
  <PanelPreview />
  <div v-click="1"><PanelPreview compact /></div>
  <p v-click="2" class="side-note">No prop decides what renders. The caller composes it.<br />Need a button in the footer? Put one in the footer.</p>
</div>
</div>

---
layout: statement
---

# The cook has seen plenty of React.<br />Including <u>that panel</u>.

<v-click>

What they haven't seen is my review comments. Those go in the skill.

</v-click>

---
layout: code
---

# 20 rules, four <u>families</u>

```text {1|2|3|4|all}
srp.*       one job per component: ≤ 150 lines, 5 hooks, 6 props
boundary.*  features stay out of each other's internals
comp.*      regions as slots, no config soup, no variant switch
state.*     no fetching in effects, no derived state, colocate
```

<v-click>

156 lines. Every rule has an id.

</v-click>

---
layout: bullets
---

# Taste before you write the <u>recipe</u>.

<p class="side-note" style="margin-top: 8px">Anthropic: "Create evaluations BEFORE writing extensive documentation."</p>

<EvalFirst />

---
layout: code
---

# Step 2: an <u>exam</u> for the skill

<ExamDiagram />

<p v-click="4" class="side-note">25 of these. Every one is a review I have written for real.</p>

---
layout: bullets
---

# How I <u>measured</u>

<MeasureSetup />

<p v-click class="side-note" style="margin-top: 48px; font-size: 36px; font-weight: 700">Same fixtures, same checks. The only difference is what I wrote.</p>

---
layout: code
---

# Not every flag is <u>soup</u>

```tsx {all|5-7|all}
export function InlineAlert({ message, dismissible, onDismiss }: Props) {
  return (
    <div role="alert" className="inline-alert">
      <p>{message}</p>
      {dismissible && (
        <button aria-label="Dismiss" onClick={onDismiss}>×</button>
      )}
    </div>
  );
}
```

<v-click>

A flag, and still fine. Any finding here is a false positive.

</v-click>

<v-click>

It goes to the model alone, in its own call.

</v-click>

---
layout: media
class: tight
---

<img src="/gif-conspiracy-board.gif" alt="Meme: Charlie from It's Always Sunny in Philadelphia, frantic in front of a wall of papers connected with red string" style="width: 1100px; max-width: none; max-height: none" />

<span class="caption">Me, explaining how I measured one SKILL.md</span>

---
layout: bullets
---

# What the exam <u>said</u>

<ExamResults />

---
layout: code
---

# It got the parts. Not the <u>point</u>.

```text
This is show/hide flag logic just relocated behind
context instead of props — same soup, moved bowl.
```

<GateChecklist />

---
layout: bullets
---

# The skill works, for what you can <u>write down</u>

<SkillVerdict />

---
layout: bullets
---

# What doesn't fit in a <u>recipe</u>

<RecipeGaps />

<p v-click="4" class="side-note" style="margin-top: 28px; font-size: 36px; font-weight: 700">These are the calls I make in every review. None of them are in the file.</p>

---
layout: statement
---

# One skill wasn't <u>enough</u>.

<v-click>

I needed skills for the whole job: planning, building and reviewing.

</v-click>

---
layout: bullets
---

# Not a recipe. How to <u>read</u> one.

<ProcessFlow />

<p v-click="5" class="side-note" style="font-size: 40px; font-weight: 700">This is <u>orchestration</u>: one agent directing the others.</p>

---
layout: bullets
---

# Why write the process <u>down</u>

<v-clicks>

- Nobody plans, cooks and approves their own plate: **separate roles**
- Refinement before cooking: **an interview, one question at a time**
- Tickets a cook can follow without me: **small stories in the repo**
- Several cooks at once: **declared files, no collisions**
- The same process every run: **written once, as skills**

</v-clicks>

---
layout: code
---

# A ticket the cook can't <u>misread</u>

<div class="two-col">
<div>

```md {3|4-6|8|10-12|all}
---
id: DIP-11.1
title: 'Config schema: remove worktree.enabled'
references:
  - src/workflow/schema.ts
  - tests/unit/workflow-schema.test.ts
---
Branch: DIP-11.1/config-drop-worktree-enabled

## Acceptance Criteria
- [x] #1 The schema has no worktree.enabled
- [x] #2 A config that still has it fails
```

</div>
<ul class="ticket-notes">
  <li>What to cook: <strong>the title</strong></li>
  <li v-click="1">Which station: <strong>the files it may touch</strong></li>
  <li v-click="2">Where it lands: <strong>its own branch</strong></li>
  <li v-click="3">When it's done: <strong>criteria a test can check</strong></li>
</ul>
</div>

---
layout: statement
---

# So I put it to the <u>test</u>.

<v-click>

Slaydoku: a daily murder puzzle, planned with AI and cooked by agents.

</v-click>

---
layout: bullets
---

# One evening of planning, one night of <u>cooking</u>

<NightTimeline />

---
layout: bullets
---

# What the cooks did while I <u>slept</u>

<NightStats />

---
layout: bullets
---

# By day I decide. At night they <u>cook</u>.

<CommitsByHour />

---
layout: media
class: tight
---

<img class="shot" src="/slaydoku-start-desktop.png" alt="The slaydoku start screen: a new murder mystery every day, with a Play button and today's puzzle" />

<span class="caption">slaydoku.nl · a new murder mystery every day</span>

---
layout: media
class: tight
---

<img class="shot" src="/slaydoku-play-desktop.png" alt="slaydoku on desktop: a floor plan with rooms, and suspect cards with clues" />

<span class="caption">Place every suspect on the floor plan. Whoever was alone with the victim did it.</span>

---
layout: media
class: tight
---

<PhoneTrio />

---
layout: statement
---

# 920 commits, 488 pull requests, 355 stories in <u>24 days</u>

---
layout: bullets
---

# What <u>worked</u>

<v-clicks>

- Planning with AI: **one interview, a whole epic**
- Several cooks at once: **each in its own worktree**
- Every plate tasted: **a reviewer on every story**
- The kitchen kept going at night: **58 commits between midnight and five**

</v-clicks>

---
layout: bullets
---

# What didn't <u>work</u>

<v-clicks>

- One chat ran the pass: **a single session for days, kept alive by compaction**
- Chores done by the model: **git, ports and CI checks, again every run**
- Cooks in each other's way: **one checkout, one dev server port**
- Questions waited for the morning: **one refused git push stopped a whole night**

</v-clicks>

---
layout: bullets
---

# One cook runs the whole <u>pass</u>

<OrchestratorLoops />

<p v-click="3" class="side-note" style="margin-top: 32px; font-size: 36px; font-weight: 700">These are facts, not decisions. Code can look them up.<br />A model works them out again, every run.</p>

---
layout: statement
---

# I kept running out of <u>tokens</u>.

<v-click>

I checked /usage 53 times and rewrote which model does what four times.

</v-click>

---
layout: statement
---

# I woke up to a list of <u>questions</u>.

<v-click>

Things the night could not decide without me.

</v-click>

---
layout: statement
---

# "This project is a <u>software tool</u>, not a <span>skill</span>.md."

---
layout: bullets
---

# How it can work <u>better</u>

<OrchestratorPipeline />

<p v-click="3" class="side-note" style="margin-top: 24px; font-size: 36px; font-weight: 700">Code decides what happens next. The model only cooks and tastes.</p>

---
layout: statement
---

# Introducing <u>dipo</u>.

<v-click>

My orchestrator: code runs the pass, models cook and taste.

</v-click>

---
layout: media
class: tight
---

<img class="shot" src="/dipo-desk.png" alt="dipo's Desk: a list of what needs the maintainer, setup issues first, then proposals from the AI team, with a preview and Accept or Dismiss" />

<span class="caption">The desk · only what needs me</span>

---
layout: media
class: tight
---

<img class="shot" src="/dipo-floor.png" alt="dipo's Floor: the story that is running with its pipeline setup, build, review, test, merge, the story in review, and what runs next" />

<span class="caption">The floor · who is cooking, and how far they are</span>

---
layout: media
class: tight
---

<img class="shot" src="/dipo-plan.png" alt="dipo's Plan room: a planning session with the planner, the conversation in the middle and the decisions and stories of this plan on the right" />

<span class="caption">Refinement · a planning session, with its decisions on the side</span>

---
layout: media
class: tight
---

<img class="shot" src="/dipo-run.png" alt="dipo's Run view: one live story with its phase, criteria, review round, token usage and budget on the left and the agent's tool calls on the right" />

<span class="caption">One cook, live · every step and every token</span>

---
layout: statement
---

# More about dipo on <u>27 January</u>.

---
layout: bullets
---

# Try this <u>tomorrow</u>

<v-clicks>

- Give it a **ticket**, not a chat
- Lead with **one example**
- Let it **stop and ask**
- Let someone else **taste**
- If code can know it, use **code**

</v-clicks>

---
layout: split
image: /illustration-calm-brigade.jpg
imageAlt: A kitchen line seen from above, every station ready, one small recipe card left on the counter
---

# You can't put a whole career into a single <u>skill</u>.

---
layout: split
image: /illustration-thank-you.jpg
imageAlt: An experienced cook's hand guiding a young cook's hand on a pan, a recipe card forgotten on the counter
---

# Thank you!

- The blog series on divotion.com
- github.com/dipsaus9/dipsaus-ai
- slaydoku.nl

