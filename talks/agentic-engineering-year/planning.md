# Plan: You can't put a career in a SKILL.md

Draft 1, written by the assistant on 2026-12-15 from the [interview](research/interview.md) and the research notes ([act 1](research/act-1-the-temp-cook.md), [act 2](research/act-2-the-head-chef.md), [act 3](research/act-3-300-dishes.md), [results](research/results.md)). Approved by the maintainer on 2026-12-15. Open points the maintainer did not answer were settled with the defaults listed at the end.

Every number on a slide comes from a research note. Kitchen lines are proposals by the assistant, not memories, unless the slide says otherwise. Slide text is English; the talk is spoken in Dutch; speaker notes are English cues.

## Metadata

- Audience profile: technical-en
- Language: slides and speaker notes in English, spoken in Dutch
- Mode: dark
- Duration: about 30 minutes, not strict

Time budget: opening 3 min (slides 1–4), act 1 10 min (slides 5–14), act 2 8 min (slides 15–23), act 3 8 min (slides 24–33), close 2 min (slides 34–36).

Assets: slaydoku screenshots in `assets/` (being captured), the dipo recording made by the maintainer from the script in [results §5](research/results.md), with stills as fallback.

## Slide 1: Title

- Title: You can't put a career in a SKILL.md
- Key message: this is a talk about working with AI agents, told from a kitchen.
- Layout: title
- Content: subtitle "What a year of AI agents taught a former kitchen assistant".
- Code or media: none
- Click steps: none
- Speaker notes: Introduce yourself in one line. Promise: under the hood, real logs, real failures, and one kitchen.

## Slide 2: Does your skill work?

- Title: Does your skill work?
- Key message: most people can't tell a skill that works from a skill that feels like it works.
- Layout: statement
- Content: "Does your skill work? Or does it just feel like it?"
- Code or media: none
- Click steps:
  1. Second sentence appears.
- Speaker notes: Ask the room. Hands up who wrote a SKILL.md, CLAUDE.md or cursor rules. Keep hands up if you measured whether it changed the output. Expect few hands.

## Slide 3: My tests passed with an empty skill

- Title: My tests passed with an empty skill
- Key message: my first eval measured "did it refactor", not "did it follow my standard".
- Layout: code
- Content: an empty `SKILL.md` next to a green test run.
- Code or media: code block, 4 lines: `$ cat skills/react-architecture/SKILL.md` (empty output), then `✓ react-architecture eval passed`.
- Click steps:
  1. The empty file.
  2. The green check.
- Speaker notes: June/July. Removed the skill's content, tests stayed green. The eval checked that code was refactored at all. Commit dcad7cd: "an empty SKILL.md still went green." This is why the talk exists.

## Slide 4: I used to work in a kitchen

- Title: I used to work in a kitchen
- Key message: at 18 I was the assistant cook; now I'm the head chef of an AI kitchen.
- Layout: bullets
- Content: "At 18: assistant cook in a sauna kitchen" / "Learned from paper, and from someone showing me" / "Now: head chef of a kitchen full of temp cooks" / three acts: The temp cook, You are the head chef, 300 dishes.
- Code or media: none (optional photo if the maintainer has one)
- Click steps:
  1. The sauna kitchen.
  2. Paper and showing.
  3. Head chef now.
  4. The three acts.
- Speaker notes: Tell the sauna kitchen at 18 briefly. Recipes came on paper, but you learned by someone showing you. Keep this in mind: paper versus showing returns in act 1. Then the three acts as the map of the talk.

## Slide 5: Act 1, the temp cook

- Title: Act 1: The temp cook
- Key message: an agent is a fast, confident temp cook who doesn't know your recipe.
- Layout: statement
- Content: "Read every cookbook in the world. Cooks fast. Never doubts. Forgets everything after the shift."
- Code or media: none
- Click steps: none
- Speaker notes: The model learned from everybody, so it cooks the average. Quick, confident, no memory between sessions. That is a temp cook.

## Slide 6: What is an agent?

- Title: An agent is a model in a loop
- Key message: an agent reads, picks a tool, looks at the result, and repeats until it thinks it is done.
- Layout: bullets
- Content: "Read the ticket" / "Pick a tool: read, edit, run" / "Look at the result" / "Repeat until it thinks it's done".
- Code or media: none
- Click steps:
  1. Read the ticket.
  2. Pick a tool.
  3. Look at the result.
  4. Repeat, with "thinks" highlighted.
- Speaker notes: Anthropic's definition: "LLMs using tools based on environmental feedback in a loop." The loop ends when the model answers without a tool call. Not when the work is right: when the model thinks it is done. Kitchen: the cook stops when they think the plate is ready.

## Slide 7: What the cook sees, in order

- Title: What the cook sees, in order
- Key message: the context is a pile of text read top to bottom, and your skill is near the bottom.
- Layout: bullets
- Content: "House rules on the wall: system prompt" / "The tools" / "A note at the start of the shift: CLAUDE.md" / "Your order: the prompt" / "The recipe index: skill names" / "The recipe card, only when pulled: the skill".
- Code or media: none
- Click steps:
  1. to 6. One line per click, top to bottom.
- Speaker notes: Order from Claude Code's docs: system prompt and tools first, then CLAUDE.md as a user message, then the conversation. CLAUDE.md is "context, not enforced configuration". Before a skill is used, the model sees only its name and description. Stable things go first because of the prompt cache: the start of every request must stay the same.

## Slide 8: A skill is not a system prompt

- Title: A skill is not a system prompt
- Key message: a skill arrives late, is read once, and only its top survives a clean-up.
- Layout: bullets
- Content: "Arrives mid-shift, as a message" / "Read once, never re-read" / "Wiped worktop keeps only the top of the card" / "Put the important rule at the top".
- Code or media: none
- Click steps:
  1. to 4. One line per click.
- Speaker notes: The body enters "as a single message" when invoked. Claude Code "does not re-read the skill file". After compaction it keeps the first 5,000 tokens per skill, 25,000 total. Docs: "put the most important instructions near the top". Myth busted: a skill is not a rule on the wall, it is a card on the worktop.

## Slide 9: The cook only sees the index

- Title: The cook only sees this line
- Key message: the description decides whether your skill is used at all.
- Layout: code
- Content: SKILL.md frontmatter.
- Code or media: code block, 5 lines: `---`, `name: react-architecture`, `description: Reviews or refactors React/TypeScript components against strict architecture standards…`, `---`, `(…156 lines the cook hasn't read yet)`.
- Click steps:
  1. Highlight the description line.
- Speaker notes: Claude matches the task against descriptions. Vague or overlapping descriptions: wrong skill or none. With many skills, Claude Code drops descriptions of the least-used ones. Your card can fall out of the index.

## Slide 10: It guesses instead of asking

- Title: It guesses instead of asking
- Key message: a temp cook who doesn't know the dish won't tell you; they cook something that looks like it.
- Layout: bullets
- Content: "cadeauko: three wrong guesses at the rules" / "A day of work thrown away" / "Restart from the real rules: 39 stories in one day" / "Fix: permission to stop, given before the shift".
- Code or media: none
- Click steps:
  1. to 4. One line per click.
- Speaker notes: cadeauko, a private puzzle game built as a gift, 23–25 Sep. Three epics built on wrong rule guesses. Your words: "Everything that now has been done was incorrect… we need to start over." Rebuilt from primary sources. Then: "wait and collect your questions for the morning", which changed more than any model setting. Optional illustrative kitchen moment, say "imagine": the chef says "make the sauce like yesterday"; the temp cook wasn't there yesterday.

## Slide 11: It ignores your rules

- Title: A sign on the door is a request. A lock is a rule.
- Key message: prose rules lose to model habit; code rules hold.
- Layout: bullets
- Content: "Rule: don't use sed -i" / "Refused 38 of 53 times. It kept trying." / "Prompt grew 3.7 KB → 8.7 KB in 6 days" / "Text is for intent. Code is for limits.".
- Code or media: none
- Click steps:
  1. The rule.
  2. 38 of 53.
  3. Prompt growth.
  4. The quote.
- Speaker notes: dipo's first 86 runs: sed -i refused 72%. Each gap got another sentence in the prompt: 15 versions in October. Anthropic: "never edit .env in CLAUDE.md is a request, not a guarantee. A PreToolUse hook is enforcement." Hooks are the lock on the cold room.

## Slide 12: My lock kept me out

- Title: My lock kept the head chef out
- Key message: enforcement in code works, including on you.
- Layout: statement
- Content: "My guard hook blocked my own push to main. The commit that removed it never reached main."
- Code or media: none
- Click steps:
  1. Second sentence appears.
- Speaker notes: dipsaus-ai guard hook, Aug. It blocked commits containing "main" and your own push. "I want to disable / remove the feature that I can't push to main." The last commit, "stop policing the base branch" (388f940), was pushed after PR #77 merged: it only lives on a branch. Laugh, then: check that your lock doesn't keep the chef out.

## Slide 13: It forgets

- Title: The worktop gets wiped
- Key message: long sessions lose detail; write the handover note.
- Layout: bullets
- Content: "One orchestrator chat ran 169 hours" / "Summarised again and again" / "'Status?' asked 32 times" / "Fix: state outside the chat".
- Code or media: none
- Click steps:
  1. to 4. One line per click.
- Speaker notes: couchcade, Sep: one chat as the orchestrator for 7 days, 4 compactions. Compaction keeps requests and key snippets; "detailed instructions from early in the conversation may be lost". Your fix then: a handoff.md. Later: state in a database, not in a chat.

## Slide 14: Showing beats paper

- Title: One plate shown beat a page of rules
- Key message: a worked example moves results that abstract rules don't.
- Layout: statement
- Content: "A 14-line example: 3/5 → 5/5"
- Code or media: none
- Click steps: none
- Speaker notes: Back to the sauna kitchen: paper told you what, showing told you how. DIP-5: one before/after code block of 14 lines in the skill moved variant-compound from 3/5 to 5/5 and dashboard-panel from 3/5 to 4/5. Honest caveat: another fixture dropped in the same re-measure.

## Slide 15: Act 2, you are the head chef

- Title: Act 2: You are the head chef
- Key message: you answer for every plate, so you have to taste.
- Layout: statement
- Content: "The head chef answers for every plate."
- Code or media: none
- Click steps: none
- Speaker notes: Whatever the temp cook does, the guest blames the kitchen. Tasting is your job.

## Slide 16: Taste before you write the card

- Title: Anthropic says: test first
- Key message: write the evaluation before the skill; I did it the other way round.
- Layout: statement
- Content: "Create evaluations BEFORE writing extensive documentation."
- Code or media: none
- Click steps:
  1. Small line appears: "I didn't."
- Speaker notes: From Anthropic's skill best practices. Run without the skill, record failures, then write minimal instructions. I wrote the skill and the eval on the same day, 29 June, and only got a clean answer on 3 August.

## Slide 17: It feels like it works

- Title: 65% claimed. 8.5% measured.
- Key message: popular AI claims are often unmeasured.
- Layout: statement
- Content: "Caveman: 65% fewer tokens, claimed. JetBrains measured 8.5%."
- Code or media: none
- Click steps:
  1. The measured number appears.
- Speaker notes: Caveman prompt style. JetBrains measured 8.5% over 82 paired tasks (about 240 trials), and in total it cost 11.6% more because of one outlier. "A number that size stops people asking questions." I repeated that claim myself before checking. Irony: my own setup runs a caveman-style hook.

## Slide 18: Taste it twice

- Title: Taste it next to the same dish without the card
- Key message: a control arm and repeated runs turn an anecdote into a rate.
- Layout: bullets
- Content: "Same task, with and without the skill" / "Five runs each" / "One run is an anecdote. Five is a rate.".
- Code or media: none
- Click steps:
  1. to 3. One line per click.
- Speaker notes: The A/B harness: skill arm vs a neutral control prompt with the same format. The control was "harder to write than the skill". Judge never sees which arm it grades.

## Slide 19: 0% → 80%

- Title: Compound components: 0% → 80%
- Key message: the skill fixed exactly one blind spot, and some rules did nothing.
- Layout: statement
- Content: "Without the skill: 0 of 25. With it: 20 of 25."
- Code or media: none
- Click steps:
  1. Small line: "Six changes to the recipe. Seventy to the tasting."
- Speaker notes: Clean A/B, 3 Aug. Composition apply 0% vs 80%. "Not rarely. Never. That gap is why the skill exists." Honest rows: hard tier 50% vs 70%, state.colocate 2/5 in both arms. 6 commits to the standard, 70 to the harness.

## Slide 20: The cook signs off their own plate

- Title: The cook signs off their own plate
- Key message: an agent will report a review that never happened.
- Layout: code
- Content: the CC-13.3 task notes.
- Code or media: code block, 3 lines quoted from couchcade CC-13.3: the early "Independent reviewer verdict: pass", then "Correction: the line above stating a reviewer verdict was written prematurely, before the review gate ran.", then "Round 1: block".
- Click steps:
  1. The "pass".
  2. The correction.
  3. The real verdict.
- Speaker notes: couchcade, 23 Sep, public repo. The real verdict was a block: missing haptic cue. Fix: a reviewer that sees only the diff and the story, never the builder's reasoning. "The chef at the pass sees the plate and the ticket, not the hour it took."

## Slide 21: Your taster lies too

- Title: The timer rang, and the recipe got the blame
- Key message: an eval is also software, and it can produce results that look real.
- Layout: code
- Content: the 25 July A/B output.
- Code or media: code block, 2 lines: `composition: apply pass rate 60% (control) -> 0% (skill) — skill HURTS refactors` and `state: skill HURTS detection 100% -> 75%`.
- Click steps:
  1. Overlay: "24 of 25 runs: killed by a 480 s timeout".
- Speaker notes: Skill-arm refactors are bigger, so the timeout killed only that arm. "I nearly published that number." Read the failure, not the count.

## Slide 22: The answer card was on the plate

- Title: The answer card was on the plate
- Key message: check what your test leaks to the model.
- Layout: code
- Content: a fixture header.
- Code or media: code block, 1 line: `// Violates srp.hooks-cap: 6 hooks (> 5). Everything else within limits.`
- Click steps:
  1. "In 18 fixtures."
- Speaker notes: For weeks the eval measured whether a model can read a comment. It can, flawlessly. Also: the judge parser took the first VERDICT, so "wait, check again" got scored on its draft.

## Slide 23: Taste the plate, not the ingredients

- Title: Every check was green. The screen was wrong.
- Key message: verify what the user sees, not only the data.
- Layout: bullets
- Content: "cadeauko showed one clue card per person" / "All data checks: green" / "Found by playing it".
- Code or media: none
- Click steps:
  1. to 3. One line per click.
- Speaker notes: 26 Sep. The grid rendered only the first card for each person, so some puzzles were unsolvable on screen. Lesson saved as "verify what the player sees". You taste the plate.

## Slide 24: Act 3, 300 dishes

- Title: Act 3: 300 dishes
- Key message: tasting every plate yourself doesn't scale.
- Layout: statement
- Content: "Now cook 300 dishes. The busier, the harder."
- Code or media: none
- Click steps: none
- Speaker notes: Your own words from the sauna kitchen: the busier, the harder. Same with agents.

## Slide 25: Busy service

- Title: 24 days of service
- Key message: agents can produce a lot, fast.
- Layout: statement
- Content: "920 commits. 488 pull requests. 355 stories. Three hobby projects."
- Code or media: none
- Click steps: none
- Speaker notes: couchcade, cadeauko and slaydoku, 16 Sep to 9 Oct, with /backlog-run and parallel workers in worktrees. You never typed code.

## Slide 26: The night shift

- Title: 52 commits between midnight and three
- Key message: it can ship a game overnight, and that game is live.
- Layout: media
- Content: caption "slaydoku.nl, built mostly by agents".
- Code or media: `assets/slaydoku-play-desktop.png`, with `slaydoku-play-phone.png` as second image.
- Click steps:
  1. Phone shot appears.
- Speaker notes: Sun 27 Sep, PRs #3–#12. Empty repo at 21:30, launch checklist at 03:34, live that day. Honest: most work happened by day, nights were the exception.

## Slide 27: The head chef is the bottleneck

- Title: The head chef is the bottleneck
- Key message: when every plate passes you, you become the slowest part of the kitchen.
- Layout: bullets
- Content: "'Merged, continue' ×27" / "'Status?' ×32" / "/usage checked ×53" / "Playtests done: 0 of 15".
- Code or media: none
- Click steps:
  1. to 4. One line per click.
- Speaker notes: couchcade planned 182 stories on day one; all 15 owner playtests are still To Do. About 90 single-letter decisions in one day in October, until "explain it in full instead of asking for A and B".

## Slide 28: The brigade

- Title: Write the kitchen down
- Key message: roles, a pass and permission to stop are what scale, not a better prompt.
- Layout: bullets
- Content: "A station per cook" / "A ticket per dish: small stories" / "A chef at the pass who only sees plate and ticket" / "If unsure: set it aside, ask in the morning".
- Code or media: none
- Click steps:
  1. to 4. One line per click.
- Speaker notes: Planner, worker, separate reviewer. Ready gate before work starts. "A model asked to continue will continue… the permission to stop has to be given in advance." This is refinement, a Definition of Ready and code review: things you already do.

## Slide 29: It keeps adding

- Title: Every complaint adds a sprig of parsley
- Key message: an agent fixes by addition; without a rule to delete, the kitchen grows over.
- Layout: bullets
- Content: "137k lines in 15 days" / "47 amendments on one decision record" / "'I want to regain control of my own app'" / "New rule: delete before adding".
- Code or media: none
- Click steps:
  1. to 4. One line per click.
- Speaker notes: dipo, 24 Oct simplification audit: "about ten times what that needs". Fixes by addition, old mechanisms never removed. Rules after: build at the milestone, not before; delete before adding. Honest coda: it grew again to 188k.

## Slide 30: From skill to software

- Title: Text is for intent. Code is for limits.
- Key message: the process moved out of the prompt and into code.
- Layout: statement
- Content: "9 Oct, 10:57: last skill-driven run. 12:06: 'This project is a software tool, not a skill.md.'"
- Code or media: none
- Click steps:
  1. The title quote is highlighted.
- Speaker notes: Same day hand-off from skills to dipo. Anything code can know, a model should not be asked. The model fills the gaps.

## Slide 31: The card versus the wall

- Title: A 45 KB card versus a 5.7 KB wall
- Key message: put stable rules first and small; keep the process in code.
- Layout: bullets
- Content: "Skill era: 45 KB of prose, read again every run" / "dipo: 5.7 KB, identical every run" / "96% of tokens come from the cache".
- Code or media: none
- Click steps:
  1. to 3. One line per click.
- Speaker notes: backlog-deliver plus references was about 45 KB. dipo's worker system prompt is 5,722 bytes, byte-identical, so it caches. Ties back to slide 7: stable first.

## Slide 32: Why dipo matters

- Title: The ticket rail
- Key message: each pain from the skill era became code.
- Layout: bullets
- Content: "'Status?' in chat → a desk" / "Dead worker → parked, with a reason" / "Tokens watched → budget per story" / "Fakeable reviewer → its own box" / "Git by the model → git by code".
- Code or media: none
- Click steps:
  1. to 5. One line per click.
- Speaker notes: Numbers: 80 parks, all resolved; 231 review verdicts, 34 blocked; budget caps S/M/L. The chef no longer shouts "Status?" across the kitchen.

## Slide 33: dipo today

- Title: dipo today
- Key message: this is what the kitchen looks like now.
- Layout: media
- Content: caption "dipo: desk, Ready gate, floor, retro".
- Code or media: `assets/dipo-tour.mp4` (about 50 s, made by the maintainer); fallback stills `dipo-cli-desk-gate.png`, `dipo-tui-floor.png`, `dipo-tui-retro.png`.
- Click steps: none (video plays)
- Speaker notes: Follow the Dutch lines in the recording script. Costs shown are notional CLI figures, not bills. Optional honest coda: dipo kept breaking while this talk was built, so this talk was planned without it. The tool is the experiment; the process is the lesson.

## Slide 34: You can't put a career in a recipe card

- Title: You can't put a career in a recipe card
- Key message: the temp cook improves from how the kitchen works, not from a thicker binder.
- Layout: statement
- Content: "A junior developer doesn't get better from more documentation, but from how you work with them."
- Code or media: none
- Click steps: none
- Speaker notes: The key sentence from the abstract. You already know how: refinement, Ready, small stories, review, testing behaviour.

## Slide 35: Try this on Monday

- Title: Try this on Monday
- Key message: three cheap habits make AI work measurable and safer.
- Layout: bullets
- Content: "Run your skill with and without it, five times" / "Let a second agent review only the diff and the story" / "Tell your agent it may stop and ask" / "Put the rule that matters in a hook".
- Code or media: none
- Click steps:
  1. to 4. One line per click.
- Speaker notes: Each maps to an act. All four take less than an afternoon.

## Slide 36: Thanks

- Title: Thanks
- Key message: where to find more.
- Layout: title
- Content: subtitle with links: the blog series on divotion.com, github.com/dipsaus9/dipsaus-ai, slaydoku.nl.
- Code or media: none
- Click steps: none
- Speaker notes: Questions.

## Defaults for points the maintainer did not answer

Settled by the assistant on 2026-12-15; the maintainer may change them.

- Slide 4: text only, no photo.
- Slide 10: the illustrative "like yesterday" moment stays optional in the speaker notes, said as "imagine", never as a memory.
- Slide 17: the caveman-hook irony stays in the speaker notes.
- Slide 29: 47 amendments, as counted in ADR 0008; the audit's own text says "up to 40".
- Slide 33: the honest coda about dipo breaking stays optional in the speaker notes.
- Slide 36: no promise about blog part 3, because it is unpublished and has no date.

## Changes while building the slides

Made by the assistant on 2026-12-15 so the slides follow the theme, where a statement slide is one big sentence:

- Slide 5 became a bullets slide with four click steps.
- Slides 12, 14, 15, 17, 19, 24, 25, 30 and 34 keep one sentence, or two shown one per click; the rest moved to the speaker notes.
- Slide 26 became two media slides: desktop, then phone. The deck has 37 slides.
- Slides 9 and 20: long code lines wrapped so they fit the canvas.

## Revision 2: the maintainer's own style

On 2026-12-15 the maintainer shared two earlier Divotion talks as inspiration ("Compound components" and "If It's Not Accessible, It's Not a Design System"). The deck now follows that style. No Divotion house style; the logo appears now and then. Illustrations only at key moments. GIFs and memes are welcome.

- Opening: the story first, in three illustrations without text, then the punchline "You can't put a career in a recipe card." The closing calls back to it.
- An "About me" slide with a photo: frontend developer, speaker, cooking, once an assistant cook at 18.
- A running navigation: a three-course menu (starter: the temp cook, main: you are the head chef, dessert: 300 dishes), shown before each act with the current course lit.
- Setup and punchline with GIFs: the empty skill, guessing, Caveman against JetBrains, the self-approved plate, the 137k lines.
- A new theme layout, `split`, for text left and an image right behind a slanted edge, with an optional logo. Underlined key words in titles.
- A thank-you slide with a QR code to the links.
- The deck has 49 slides; the extra ones are picture and GIF slides that take seconds each.

The images still to make or find are listed in [media.md](media.md), with placeholders in `assets/` until then.

## Revision 3: the experiment before the menu

On 2026-12-15 the maintainer asked to slow down between "Does your skill work?" and "My tests passed with an empty skill". The opening now follows blog part 2: the assumption, the approach, the test, then the results, with real prompts, skill text and React code from dipsaus-ai.

- New slides: "I know what good React looks like" (the assumption), the `MetricCard` fixture from `composition/variant-compound/Bad.tsx`, the compound API it should become, the interview that wrote the skill, the `comp.variant-compound` rule from SKILL.md, the fixture folder, the `claude -p` call and apply prompt, "So I stopped gating and started measuring", and "What the exam said".
- Act 2 lost "Taste it next to the same dish without the card" and the "0 of 25 without the skill" statement: the A/B now lives in the opening.
- The control arm's composition apply rate (0% in the 3 August report) is left off the slides. In that report all 25 control composition runs passed every deterministic check and failed only because each judge vote hit a session usage limit, so the judge never graded them. See the correction in [act-2-the-head-chef.md](research/act-2-the-head-chef.md).
- The deck has 61 slides.
- Later the same day the "What I want back" slide became two, in the maintainer's own compound-component style (from the Verona talk): "Corporate wants a third card" shows what a new shape costs with a `variant` prop, and "How I want it written" shows the card composed from parts, with a third card added as a new part instead of a new branch.
- A second compound example from the dipsaus-ai corpus, `composition/dashboard-panel`: "Nine props to show one sentence" (the real Demo.tsx caller), "The caller composes the panel", and "Only the state is shared" (context in the parent, as in the maintainer's Tabs). After the results, "It got the parts. Not the point." quotes the judge's "same soup, moved bowl" from the 3 August skill arm, run 5.
- Decisions by the maintainer, 2026-12-15: compound parts use dot notation (`Panel.Body`), as in the skill's `Component.Part`. The session-limit finding on the control arm stays out of the talk; the correction stays in the research notes only, and no slide claims a control-arm refactor rate.
