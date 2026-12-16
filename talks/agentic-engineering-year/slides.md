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

<!--
Introduce yourself in one line. Promise: under the hood, real logs, real failures, and one kitchen.
-->

---
layout: statement
---

# What is a <u>skill</u>? Let's go to a kitchen.

<v-click>

At 16 I was an assistant cook.

</v-click>

<!--
Why an analogy: skills, prompts and agents are abstract, and everybody understands a kitchen. I worked in one: an assistant cook in a sauna kitchen at 16. Recipes came on paper, but you really learned when someone showed you. Keep that in mind: paper versus showing comes back tonight. I'll use the kitchen all evening, and every time I'll say the real term next to it.
-->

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

<!--
The model learned from everybody, so it cooks the average. Quick, confident, no memory between sessions. That is a temp cook. From here on, the temp cook is the agent: Claude Code, Cursor, Copilot's agent mode.
-->

---
layout: statement
---

# The temp cook is your <u>agent</u>.

<v-click>

A model that can use tools, in a loop.

</v-click>

<!--
A plain model is text in, text out: you phone the cook and ask how to make the sauce, and you get a story about sauce. An agent is the same model with tools: it can open the fridge, read the ticket, turn on the stove, taste. Anthropic's definition: "LLMs using tools based on environmental feedback in a loop."
-->

---
layout: bullets
---

# The cook works in a <u>loop</u>

<AgentLoop />

<!--
Claude Code's docs call it the agentic loop: "gather context, take action, and verify results", repeated until the task is complete. Look around, cook, taste. "Each tool use gives Claude new information that informs the next step." Anthropic's definition of an agent: "LLMs using tools based on environmental feedback in a loop." The loop ends when the model answers without a tool call. Not when the work is right: when the cook thinks it is done. You can interrupt at any point. Sources: code.claude.com/docs/en/how-claude-code-works and anthropic.com/engineering/building-effective-agents.
-->

---
layout: bullets
---

# What the cook sees, in <u>order</u>

<ContextTimeline />

<!--
From Claude Code's context-window docs: before you type, the system prompt, tool names, skill descriptions and CLAUDE.md are already loaded. "CLAUDE.md, auto memory, MCP tool names, and skill descriptions all load into context." Then your prompt. A skill's full content "only loads when invoked": until then the cook sees only the index card, the name and description. Anthropic calls this progressive disclosure. CLAUDE.md is "context, not enforced configuration". Stable things go first because of the prompt cache. Sources: code.claude.com/docs/en/context-window and anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills.
-->

---
layout: bullets
---

# Your recipe card comes <u>late</u>

<LateCard />

<!--
The cook already carries a huge amount of general knowledge. They could do the restaurant's bookkeeping if you asked, but tonight nobody needs that. Then the house rules on the wall. Only then, mid-shift, your recipe card. By the time we give instructions, we are already late, and the card has to compete with everything the cook already knows. In Claude Code terms: the skill body enters "as a single message" when invoked, and Claude Code "does not re-read the skill file" on later turns. After a clean-up, compaction, it re-attaches the first 5,000 tokens of each skill, 25,000 in total for all skills. "Truncation keeps the start of the file." The docs: "put the most important instructions near the top". So: the top of your card matters most.
-->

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

<!--
A skill is a SKILL.md file: a short header with a name and a description, then the recipe. Until the card is pulled, the cook only sees the header: the name and the description in the recipe index. The ticket says "steak with béarnaise", the description matches, and only then does the cook read the steps. So the description decides whether your skill is used at all. Vague or overlapping descriptions: the wrong skill, or none. With many skills, Claude Code drops the descriptions of the least-used ones. And notice the steps: not only what to do, but why ("never let it boil", "too fast and it splits") and when to check with the chef. Keep that in mind for later.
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

# A skill everybody <u>copied</u>

```md {1-2|4-5|7-8|all}
Respond terse like smart caveman.
All technical substance stay. Only fluff die.

- Drop: articles, filler, pleasantries, hedging
- Fragments OK. Short synonyms. Code unchanged.

Not: "Sure! I'd be happy to help you with that."
Yes: "Bug in auth middleware. Fix:"
```

<!--
Caveman: a skill that makes the agent talk like a caveman. Fewer words out means fewer output tokens, so it should be cheaper. This is the version in my own AGENTS.md, slightly shortened. I copied it too. It went round talks, threads and newsletters for a couple of months, with one number attached.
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

<img src="/gif-false.gif" alt="Meme: Dwight Schrute saying FALSE" style="width: 1280px; max-width: none; max-height: none" />

<!--
JetBrains measured it.
-->

---
layout: statement
---

# JetBrains measured <u>8.5%</u>.

<v-click>

And I couldn't tell either.

</v-click>

<!--
JetBrains, 6 July: 82 paired coding tasks, about 240 trials. 8.5% fewer output tokens, not 65%. In total it came out 11.6% more expensive, because of one outlier task. Quality did not move: 8 tasks better, 10 worse, 64 tied. Plenty of skills do work. My problem: I had no way to tell a skill that works from one that feels like it works, and neither could anyone I asked. So I went and measured my own. Irony for later: my caveman hook leaked into my own eval's control arm.
-->


---
layout: bullets
---

# I should know what good React <u>looks</u> like

<v-clicks>

- Design systems and compound components: blogs, talks
- The same review comments, a hundred times
- So I can write that down. Right?

</v-clicks>

<!--
The assumption, June 2026. Blog part 2: "I should know what good React looks like, which is the only reason I can be the examiner at all." I wrote about compound components in 2024 ("Breaking up is hard to do"). If I can mark it by hand, I can hand it to a model. That was the bet.
-->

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

<!--
I did not sit down and write it. A grill-me style interview: Claude asks, I answer, Claude drafts, I correct. Several rounds. The questions were about what I actually care about in a pull request. I cut a whole "low" severity tier: every rule in it was one I would never raise in a real review, and a standard with optional advice teaches the model that some instructions are optional. Here is one of the things I care about.
-->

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

<!--
A real test fixture from my eval, trimmed: composition/dashboard-panel/Bad.tsx. Content comes in as strings, three flags and a density switch regions on and off, and the panel keeps its own collapsed state. Inside the header, density also decides whether the subtitle shows. Everybody here has built this panel. I have written this exact review comment a hundred times.
-->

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

<!--
How the fixture's Demo.tsx calls it. This is the compact caller: one sentence of content, eight props to switch the rest off. Every new region means a new flag on every caller.
-->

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

<!--
This is my opinion, not the model's output: the parent owns the shell, every region is a child, and a variation is a different composition of the same parts. Same idea as the Card in my compound components talk: CardHeader with Badge and Image, CardContent with title and children. showHeader, showFooter and density are gone: what is not written does not render. Only the collapsed state is shared: Panel keeps it in context, and Body and CollapseButton read it through a hook, the same recipe as the Tabs in that talk.
-->

---
layout: statement
---

# The cook has seen plenty of React.<br />Including <u>that panel</u>.

<v-click>

What they haven't seen is my review comments. Those go in the skill.

</v-click>

<!--
Remember the temp cook: they read every cookbook. The model has seen more React than any of us, and that includes every panel with nine props and a density switch, because that pattern is everywhere. So left alone, it cooks the average of everything it read. I don't need to teach it React. I need to teach it how we cook here: which patterns I flag, which I let through, and what I want instead. That is what the skill is for, and that is what the interview produced.
-->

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

<!--
What came out of the interview: skills/react-architecture/SKILL.md. srp holds the hard caps (150 lines, 5 hooks, 6 props, 2 effects, JSX depth 5) and mixed concerns. boundary: no deep imports, no foreign domain logic, no reading another feature's state, no hardwired child features. comp: regions as slots, config soup, variant switching, slots over render-config. state: server state through a query or loader, no derived state in useEffect, colocate, no prop drilling, global stores only for app-wide concerns. Severity is high or med, nothing lower. The panel we just saw is comp.config-soup: flags like showHeader, more than 6 props, state shared between parts, fixed with a compound API sharing state via context. "Does too much" is an opinion. comp.config-soup on Bad.tsx is a claim you can score.
-->

---
layout: bullets
---

# Taste before you write the <u>recipe</u>.

<p class="side-note" style="margin-top: 8px">Anthropic: "Create evaluations BEFORE writing extensive documentation."</p>

<EvalFirst />

<!--
From Anthropic's skill authoring best practices, the section "Build evaluations first". An evaluation is tasting: a test that tells you whether the skill changes what comes out. Their order, in kitchen words. One: let the cook work without a card and write down what actually goes wrong. Two: turn that into three dishes that fail, three test scenarios. Three: taste them as they are, so you have a baseline. Only then four: write just enough card to fix those dishes, nothing more. And five: cook again and compare against the baseline. The point: three of the five steps happen before you write a word, so you only write instructions for problems you have seen, and you can prove the card made a difference.
I started at step four. I wrote the skill and a first eval on the same day, 29 June, but the recipe came first and the tasting was an afterthought. It did not measure what I cared about: it checked "was the code refactored at all", so an empty SKILL.md still went green (commit dcad7cd, 10 July). A clean answer only came on 3 August.
-->

---
layout: code
---

# Step 2: an <u>exam</u> for the skill

<ExamDiagram />

<p v-click="4" class="side-note">25 of these. Every one is a review I have written for real.</p>

<!--
Three checks per fixture. Review: find every violation in Bad.tsx; for the panel the answer key expects three rules. Precision: 20 of the 25 fixtures also carry a Good.tsx, clean code that must stay silent, because a skill that shouts at clean code is its own failure. Apply: refactor Bad.tsx so the behaviour test still passes and the result looks like what I would write. The model never sees Good.tsx. Five runs per fixture: one run is an anecdote, five is a rate.
-->

---
layout: bullets
---

# How I <u>measured</u>

<MeasureSetup />

<p v-click class="side-note" style="margin-top: 48px; font-size: 36px; font-weight: 700">Same fixtures, same checks. The only difference is what I wrote.</p>

<!--
What I measured: does my skill make the cook better at my kind of review? So every fixture goes to two cooks. One gets my skill. The other runs without my skill. To be precise, it gets a neutral prompt with the same format and the same rule names but none of my criteria, so the only difference is what I wrote. Each gets every fixture five times, because one run is an anecdote and five is a rate. The score is how often it passes, out of five.
The checks are the ones from the exam slide. Review: did it spot the mistake? It passes when it names the right rule in the right file. Code checks that against the answer key, expected.json; I grade rule and file, not the line, because models find the right rule and then point at whatever line they like.
Apply: did it fix it properly? Four checks, and it only passes if all four are green. It compiles, tsc. The behaviour test still passes, and I restore the test file before grading, so the cook cannot edit the test to make itself green. It stays within the size limits from the skill. And a judge, a second model with a rubric per rule, three votes, says it reads like code I would write. The judge never sees which cook made it.
The score is a pass rate out of five, per fixture, with the skill against without, and every run is held against a saved baseline: if a rate drops, the run fails and names the rule and the fixture.
How it got here: the first version scored refactors 0 to 100 with a judge, and identical work scored anywhere from 5 to 97 (1 July). Pass/fail flipped near the bar on every run, so on 10 July I deleted the whole harness. Six commits went into the skill, seventy into the exam. The call itself: headless claude -p, one call per fixture, with the skill passed as --append-system-prompt so every run gets the same bytes. The apply prompt says behavior.test.tsx "must keep passing and MUST NOT be modified".
Optional story, read the failure and not the count: my first A/B on 25 July said the skill made refactors worse, 60% good without it and 0% with it. 24 of the 25 skill runs had been killed by a 480-second time limit, because the skill asked for the bigger job. With 900 seconds, the skill arm passed 20 of 25. A second lie that summer: eighteen Bad.tsx files opened with a comment naming the rule they broke, so the eval measured whether a model can read a comment. And the judge parser took the first VERDICT instead of the last.
-->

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

<!--
The Good.tsx of composition/config-soup, trimmed. Not the fixed panel: a different component, the edge of the rule. One behavioural boolean on a one-off component is honest API design: the flag changes what it does, not which parts render. The answer key says "Good.tsx": expected: nothing. 20 of the 25 fixtures carry one of these. At first Good.tsx went in the same call as Bad.tsx, and the model compared them instead of judging: that leaked the answer, so now it is a separate call. Result: the Good files stayed clean in every run. The real false-positive problem showed up elsewhere: extra findings piled onto the Bad files, 71 with the skill against 60 without for the srp fixtures.
-->

---
layout: media
class: tight
---

<img src="/gif-conspiracy-board.gif" alt="Meme: Charlie from It's Always Sunny in Philadelphia, frantic in front of a wall of papers connected with red string" style="width: 1100px; max-width: none; max-height: none" />

<span class="caption">Me, explaining how I measured one SKILL.md</span>

<!--
Pause on this one. Writing an exam sounds like the easy part: you know what good code looks like, so you write it down and grade against it. It wasn't. Six commits went into the skill, seventy into the exam. And then the results came in.
-->

---
layout: bullets
---

# What the exam <u>said</u>

<ExamResults />

<!--
Sources in dipsaus-ai: tests/eval/README.md "The A/B answer" (3 August), tests/eval/baseline (12 August), DIP-2.11 notes for the delete-a-rule check (24 July). The third line is the one I like most: it proves the skill is actually read. Honest rows: state detection dips with the skill (88% against 93%), and the hard multi-file fixtures pass less often with it (50% against 70%).
Back to the sauna kitchen: paper told you what, showing told you how. One 14-line before/after example in the skill moved variant-compound from 3/5 to 5/5, more than any abstract rule. Honest caveat: another fixture dropped in the same re-measure.
-->

---
layout: code
---

# It got the parts. Not the <u>point</u>.

```text
This is show/hide flag logic just relocated behind
context instead of props — same soup, moved bowl.
```

<GateChecklist />

<!--
The dashboard panel, skill arm, 3 August, run 5. The model built Header, Subtitle, Body and Footer, then moved density into context and let Subtitle hide itself when density was compact. Every mechanical gate passed. The judge, a second model with my rubric, caught it in one sentence. Honest detail: that was one judge vote; the other two timed out. The other four runs passed. The judge also objected to Body hiding itself when collapsed; there I disagree, that is shared state, the same as a tab panel. Grading taste needs a taster, and the taster needs a rubric you agree with.
-->

---
layout: bullets
---

# The skill works, for what you can <u>write down</u>

<SkillVerdict />

<!--
So did the skill fail? No. The results are real, and they show three kinds of rule. First tile, new to the cook: rules the model does not follow on its own, like compound components. There the skill makes the difference: 20 of 25 refactors. Second tile, already known: rules the model follows anyway. state.derived-effect scores 5 out of 5 with the skill and without it. Every model knows you don't mirror a computed value into useState; that rule is decoration. Third tile, not in the code: rules that depend on context the file does not show. state.colocate scores 2 out of 5 in both arms: lifted state only looks wrong if you know nobody else will ever read it, and that fact is not in the code. No skill can fix that. The panel that "got the parts, not the point" is the same thing on a small scale: one of five runs, and the judgment was about intent, not syntax. Blog part 2: "Measuring a standard makes it trustworthy, not bigger."
-->

---
layout: bullets
---

# What doesn't fit in a <u>recipe</u>

<RecipeGaps />

<p v-click="4" class="side-note" style="margin-top: 28px; font-size: 36px; font-weight: 700">These are the calls I make in every review. None of them are in the file.</p>

<!--
So why doesn't the skill do the rest? Because a skill is a recipe, and three things never fit in a recipe.
Who eats it. Colocation scored 2 out of 5 with and without the skill: whether state should be lifted depends on who else reads it, and that is not in the file. In a team you know it from the ticket and the conversation around it.
Why this dish. The panel got every part and missed the point: it followed the rule's letter and not its intent. Intent lives in the person who asked, not in the code.
When to ask. A cook with only a recipe guesses when something is unclear; the recipe arrives late, is read once, and cannot answer back. A colleague would ask.
Why these three matter: they are the calls a senior makes in every review. Who else touches this, what was this meant to do, and should I ask before I change it. That is most of what experience is, and none of it is in the file. So none of these are a better rule. They come from how you work: refinement for the context, a reviewer for the intent, and room to ask.
-->

---
layout: statement
---

# One skill wasn't <u>enough</u>.

<v-click>

I needed skills for the whole job: planning, building and reviewing.

</v-click>

<!--
Bridge to part two. My twenty rules are the part of my experience that fits in a file, and now I can prove which of them land. The three gaps on the last slide don't fit in a rule, but they do fit in a way of working. So I kept writing skills, but no longer about what good code looks like: about how the work gets done. A planning skill that interviews me, so the context and the questions come before any code. A building skill that works one ticket at a time. And a reviewing skill that checks the result against what the ticket meant. That is part two: using skills for the process itself.
-->

---
layout: bullets
---

# Not a recipe. How to <u>read</u> one.

<ProcessFlow />

<p v-click="5" class="side-note" style="font-size: 40px; font-weight: 700">This is <u>orchestration</u>: one agent directing the others.</p>

<!--
After the React skill I wrote skills that describe a process instead of a standard. Still in dipsaus-ai, July and August. backlog-plan grills me one question at a time and turns the answers into stories with acceptance criteria, declared files and a fixed branch name; Backlog.md keeps every ticket as a markdown file in the repo, so the cooks can read them. Then backlog-run, the pass manager: it picks ready tickets that don't touch the same files and runs them at the same time, up to five; the slide shows three. Each agent runs backlog-deliver in its own worktree: readiness check, restate the contract, implement, verify, commit. Each agent gets its own reviewer that sees only the diff and the ticket, never the agent's reasoning. And each lane opens its own pull request. I only talk to the pass manager. That is orchestration: one agent directing the others, the way a head chef runs stations instead of cooking every dish.
-->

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

<!--
Why I built backlog-plan. Blog part 3: "On a real team you would never ask one person to plan, build, test and approve their own work." One agent in one long session plans, builds and judges its own result, and the context fills up. So the first station is a planner. It interviews me one question at a time, always with its recommended answer, and it must challenge the goal before it writes a single story. The skill says: "a backlog built on an unexamined goal is expensively wrong." It works: one epic went from five stories to one after the interview, because the real problem was smaller than I thought. And the result lands in Backlog.md: every story is a markdown file in the repo, so the next cook can read it without me. This is refinement and a Definition of Ready: things your team already does.
-->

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

<!--
A real story from dipsaus-ai, shortened: DIP-11.1, planned and delivered on 14 August. Every story meets the same standard. One outcome. Acceptance criteria that work as the definition of done: "something a machine or a command can decide". The files it will touch, declared up front, so two cooks working in parallel find out they would collide before either writes a line. And a fixed branch name, so a re-run can't improvise a different one. The story standard says it plainly: "Stories are written for an AI to read and write."
-->

---
layout: statement
---

# So I put it to the <u>test</u>.

<v-click>

Slaydoku: a daily murder puzzle, planned with AI and cooked by agents.

</v-click>

<!--
A public daily puzzle game in the style of Murdoku: the same murder case for everyone, every day. A clean rebuild of my earlier private puzzle project. I planned it with the plan skill and let the backlog run.
-->

---
layout: bullets
---

# One evening of planning, one night of <u>cooking</u>

<NightTimeline />

<!--
Saturday 26 September. At 19:44 I start: first a clean copy of the puzzle engine from my earlier project, cadeauko, then the interview. The game itself came from three days of work on cadeauko; the interview turned that into stories, and that took the evening. At 21:33 the plan for epic SLAY-1 is merged: ten stories. The plan skill only writes the stories when I approve them at the end, so that commit time is the end of planning, not the start. Then I start one Claude session with /backlog-run. It picks the ready stories that don't touch the same files and runs up to three cooks at once, each in its own worktree, each through the review. I go to bed. These are the merge times of the stories from the git history. At 03:34 the launch checklist is merged. Before I left I told it: if you're unsure, wait and collect your questions for the morning.
-->

---
layout: bullets
---

# What the cooks did while I <u>slept</u>

<NightStats />

<!--
From git, 26 September 21:31 to 27 September 06:00, main branch. I left out the very first commit: that one copied the engine from my earlier puzzle project, 58,749 lines, not night work. What is left: ten stories, 42 commits, 14,920 lines added, of which 11,591 lines of TypeScript. Six hours from the merged plan to the launch checklist. Not everything was perfect: in the morning the visuals needed work, because I had not written them down.
-->

---
layout: bullets
---

# By day I decide. At night they <u>cook</u>.

<CommitsByHour />

<!--
All 239 commits on main, 26 September to 16 October, per hour of the day. The honest picture: most work happened by day, when I was making decisions. 58 commits, a quarter, fell between midnight and five. That is the point of the process: I decide by day, and the decisions are written down well enough that the cooks can keep going when I stop.
-->

---
layout: media
class: tight
---

<img class="shot" src="/slaydoku-start-desktop.png" alt="The slaydoku start screen: a new murder mystery every day, with a Play button and today's puzzle" />

<span class="caption">slaydoku.nl · a new murder mystery every day</span>

<!--
This is what the agents built. slaydoku.nl: the same murder case for everyone, every day, like Wordle. No accounts, works offline once opened, in English and Dutch.
-->

---
layout: media
class: tight
---

<img class="shot" src="/slaydoku-play-desktop.png" alt="slaydoku on desktop: a floor plan with rooms, and suspect cards with clues" />

<span class="caption">Place every suspect on the floor plan. Whoever was alone with the victim did it.</span>

<!--
The game: a floor plan, a handful of suspects, one clue card each. Every row and every column holds exactly one person. Puzzles are generated, checked for solvability by a human-style solver, and scheduled months ahead. All of it written by agents from tickets I approved.
-->

---
layout: media
class: tight
---

<PhoneTrio />

<!--
And on a phone, where most people play it. Play, solve, share your time with a Wordle-style card, and come back tomorrow for the next case. The share card is a story too: SLAY-14.3, one square image plus emoji text, verified on phone and iPad sizes.
-->

---
layout: statement
---

# 920 commits, 488 pull requests, 355 stories in <u>24 days</u>

<!--
Three hobby projects: couchcade, cadeauko and slaydoku, 16 September to 9 October. /backlog-run with parallel workers in worktrees. I never typed code.
-->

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

<!--
The conclusion of slaydoku, the good part first. This works much better than one agent in one long chat. I planned with the interview, the backlog ran several stories at once, every story went past a reviewer that only saw the diff and the ticket, and work kept going while I slept. 182 merged pull requests in three weeks, and I never typed the code myself.
-->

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

<!--
And the other side. One: the pass manager was a chat. One Claude session ran the whole backlog, for days; on one project it ran 169 hours, kept alive with compaction, and all of its state lived in that one chat. Two: every mechanical step went through the model, every run again: setting up branches and worktrees, finding a free port, polling whether CI was green. That costs tokens and it differs per run. Three: the cooks got in each other's way. Two workers once worked in the same main checkout at the same time, and one cook's browser test silently ran against another cook's dev server, because they had picked the same port. Four: questions waited until I woke up. On cadeauko, the night of 24 September, the permission checker refused one git push; every other story depended on that one, so the whole night produced zero merges. The next two slides zoom in on the first two and the last one.
-->

---
layout: bullets
---

# One cook runs the whole <u>pass</u>

<OrchestratorLoops />

<p v-click="3" class="side-note" style="margin-top: 32px; font-size: 36px; font-weight: 700">These are facts, not decisions. Code can look them up.<br />A model works them out again, every run.</p>

<!--
The downside of this kind of orchestration: one Claude session is the pass manager, and it has to watch everything. In a real kitchen, running the pass is a job of its own. My orchestrator chats ran for days: 169 hours for one project, kept alive with compaction. And everything mechanical went through the model, every time: setting up the git history, branches and worktrees; finding a free port when two cooks wanted the same dev server; polling whether a pull request was green yet; merging and continuing, I typed "merged, continue" 27 times; answering "Status?", I asked that 32 times; and re-reading the skill from text on every run. Every one of those is a loop, and every loop costs tokens. And here is the real problem: none of these are decisions. Which branch, which port, is the pull request green, what is running: those are facts. Git knows them, CI knows them, the backlog knows them. Code can look them up in milliseconds and get the same answer every time. A model works them out again on every run, reads the skill again, and does it a little differently each time. It did not always run smoothly either: leftover shells, workers that quietly died, two workers in one checkout.
-->

---
layout: statement
---

# I kept running out of <u>tokens</u>.

<v-click>

I checked /usage 53 times and rewrote which model does what four times.

</v-click>

<!--
And that is where my tokens went. 17 September, my own words: "I also noticed this AI is using a lot of tokens and I'm running out often." So I started managing it by hand. Reviews moved to cheaper models, tiny pull requests got no reviewer, workers defaulted to Sonnet, no CI polling at night. On 20 September I told it to keep working until 95% of my weekly budget. Over those weeks I typed /usage 53 times and rewrote the model split four times. And in October I turned it around again: "use better models so we get a better and faster answer". I was tuning a budget by hand, while the model spent it on chores that never needed a model. I cannot measure how much: the session logs are gone.
-->

---
layout: statement
---

# I woke up to a list of <u>questions</u>.

<v-click>

Things the night could not decide without me.

</v-click>

<!--
I told the agents: if you are unsure, collect your questions for the morning instead of guessing. That worked, but the list was waiting for me. The morning of 9 October: nine open questions. A git push the permission checker had refused, so a whole chain of stories waited. A colour choice only I could make. A size table to approve. On 24 September a refused push stopped the entire night: zero merges. The orchestrator could not tell a question that needs me from a chore that code could have done.
-->

---
layout: statement
---

# "This project is a <u>software tool</u>, not a <span>skill</span>.md."

<!--
9 October: the last skill-driven session ended at 10:57. At 12:06 I started a new project with this sentence, and: "I believe that orchestrating with human in the loop is not something that a skill.md can figure out on its own." And: "The use of LLM is non deterministic and the goal is to use code to setup certain instructions." The tool should "reduce the amount of tokens needed for certain jobs." Later that day: "Orchestration is a code driven project that uses AI to fill in these gaps." Text is for intent, code is for limits.
-->

---
layout: bullets
---

# How it can work <u>better</u>

<OrchestratorPipeline />

<p v-click="3" class="side-note" style="margin-top: 24px; font-size: 36px; font-weight: 700">Code decides what happens next. The model only cooks and tastes.</p>

<!--
How it can work better. What an orchestrator has to do for every single story, and who does each step. Is the ticket ready: does it have criteria a test can check, the files it may touch, a branch name? That is a rule, so code checks it, and a ticket that isn't clear never reaches a cook. A clean station: a git worktree and a branch, set up by code, the same way every time. A locked kitchen: every session in its own container, so a cook can only touch its own station. A strict brief: fixed instructions plus a role, planner, builder or reviewer, the same bytes every run. Then the model cooks. Code runs lint, typecheck and tests. The model tastes: a reviewer judges the diff against the ticket. And code serves: the pull request, the merge, the status on screen. Six steps are code, two are AI. In the skill era all eight were the model, every time. If the answer is already in the backlog, in git or in the orchestrator's own state, it must not ask a model.
-->

---
layout: statement
---

# Introducing <u>dipo</u>.

<v-click>

My orchestrator: code runs the pass, models cook and taste.

</v-click>

<!--
So I built it. dipo, short for dipsaus orchestrator, started on 9 October with the sentence you just saw. It is a terminal app that runs my backlog: code checks whether a story is ready, sets up the worktree and the container, writes the brief, runs the checks and opens the pull request. A model only plans with me, cooks and tastes. Here is roughly what it looks like now. These are design screens; not every detail is built exactly like this yet.
-->

---
layout: media
class: tight
---

<img class="shot" src="/dipo-desk.png" alt="dipo's Desk: a list of what needs the maintainer, setup issues first, then proposals from the AI team, with a preview and Accept or Dismiss" />

<span class="caption">The desk · only what needs me</span>

<!--
This is roughly what dipo looks like now: a terminal app, from the design of the second version of its interface. The Desk is where I start the day. Not a chat full of status updates: only the things that need me. Setup problems first, then proposals the AI team raised, each with why, what it blocks and what it costs, and two buttons. Everything else, code handles.
-->

---
layout: media
class: tight
---

<img class="shot" src="/dipo-floor.png" alt="dipo's Floor: the story that is running with its pipeline setup, build, review, test, merge, the story in review, and what runs next" />

<span class="caption">The floor · who is cooking, and how far they are</span>

<!--
The Floor answers the "Status?" I used to type 32 times. Which story is running, in which phase: setup, build, review, test, merge. How much of its budget it has used. What is in review. And what starts next, as a sentence: when 447 merges, 448 and 449 start in parallel. No model call needed to show any of this: it is all state the code already knows.
-->

---
layout: media
class: tight
---

<img class="shot" src="/dipo-plan.png" alt="dipo's Plan room: a planning session with the planner, the conversation in the middle and the decisions and stories of this plan on the right" />

<span class="caption">Refinement · a planning session, with its decisions on the side</span>

<!--
Refinement still happens with a model, because that is where judgment is needed. The planner and I talk, proposed stories appear as objects I confirm or edit, and the decisions are kept on the side, so they survive a fresh session. The interview from part two, now with a memory.
-->

---
layout: media
class: tight
---

<img class="shot" src="/dipo-run.png" alt="dipo's Run view: one live story with its phase, criteria, review round, token usage and budget on the left and the agent's tool calls on the right" />

<span class="caption">One cook, live · every step and every token</span>

<!--
And when I want to, I can watch one cook live: every file it reads, every command it runs, what the reviewer says, the token use and the budget. And I can steer it without stopping it. Each cook works in its own container. That is the kitchen I needed: code runs the pass, the model cooks.
-->

---
layout: statement
---

# More about dipo on <u>27 January</u>.

<!--
This is where I stop for tonight. What dipo became, how it runs its own backlog, and what it costs: that is the next talk, on 27 January.
-->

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

<!--
You don't have to build an exam for your skill or your own orchestrator. Take the lessons. One: the context that isn't in a file has to be in the ticket, so give your agent a ticket with an outcome, criteria a test can check, and the files it may touch. Two: your instructions arrive late and only the top survives a clean-up, so lead with the rule that matters, and one example shown beats a page of rules. Three: an agent asked to continue will continue, so give it permission to stop and collect questions before you leave. Four: the one who cooked should not approve the plate; a reviewer that sees only the diff and the ticket catches what the cook talks itself out of. Five: a rule in text is a request; if code can check it, put it in a hook, a script or CI.
-->

---
layout: split
image: /illustration-calm-brigade.jpg
imageAlt: A kitchen line seen from above, every station ready, one small recipe card left on the counter
---

# You can't put a whole career into a single <u>skill</u>.

<!--
The title of the talk, now as the conclusion. A skill carries the part of your experience that fits in a file, and it arrives late. The rest is the kitchen around it: refinement, small tickets, someone who tastes, and code for everything code can know. You already know how to do that with people.
-->

---
layout: split
image: /illustration-thank-you.jpg
imageAlt: An experienced cook's hand guiding a young cook's hand on a pan, a recipe card forgotten on the counter
---

# Thank you!

- The blog series on divotion.com
- github.com/dipsaus9/dipsaus-ai
- slaydoku.nl

<!--
Questions.
-->
