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
- The deck has 66 slides.
- Later the same day the "What I want back" slide became two, in the maintainer's own compound-component style (from the Verona talk): "Corporate wants a third card" shows what a new shape costs with a `variant` prop, and "How I want it written" shows the card composed from parts, with a third card added as a new part instead of a new branch.
- A second compound example from the dipsaus-ai corpus, `composition/dashboard-panel`: "Nine props to show one sentence" (the real Demo.tsx caller), "The caller composes the panel", and "Only the state is shared" (context in the parent, as in the maintainer's Tabs). After the results, "It got the parts. Not the point." quotes the judge's "same soup, moved bowl" from the 3 August skill arm, run 5.
- Decisions by the maintainer, 2026-12-15: compound parts use dot notation (`Panel.Body`), as in the skill's `Component.Part`. The session-limit finding on the control arm stays out of the talk; the correction stays in the research notes only, and no slide claims a control-arm refactor rate.
- The MetricCard example was dropped for one fixture end to end: `composition/dashboard-panel` is now the review comment (Bad.tsx), the nine-prop caller, "Corporate wants a footer action", "How I want it written", the shared state, the `comp.config-soup` rule, the exam folder and the judge verdict.
- New order, at the maintainer's request: assumption, the interview (what I care about), the panel example, then the rules: "20 rules, four families" and the `comp.config-soup` rule, then the exam.
- The Caveman story moved from Act 2 to right after "Does your skill work?", with a new slide that shows the skill itself ("A skill everybody copied"), as in blog part 1. Act 2 now opens with the Anthropic quote and goes straight to the self-signed plate.
- Removed again on review: "Corporate wants a footer action" and "Only the state is shared"; the shared-state point lives in the notes of "How I want it written".
- "My review comment, as a rule" removed too; the `comp.config-soup` link and "a claim you can score" are in the notes of "20 rules, four families".
- The empty-skill trio ("My tests passed with an empty skill", the GIF, "So I stopped gating and started measuring") moved to Act 2, after the Anthropic quote. In the opening they are replaced by "How I measured" and "Not every flag is soup" (the `config-soup` Good.tsx and the separate precision call).
- The opening now ends on a conclusion before the menu: "One skill is not enough" and "One skill is a recipe card. The process is the kitchen."
- Subtitles: the second line of a statement and the line under the title slide are now smaller, regular and muted (theme change). The two punchlines that must stay big ("The process is the kitchen.", "Text is for intent. Code is for limits.") are `##`.
- Act 1 bridge between "The temp cook" (the model) and "An agent is a model in a loop": "A model talks. An agent cooks." / "Same cook, now with hands, a stove and a ticket."
- Act 1 consistency pass: the temp cook is the agent, and every slide says the kitchen phrase first with the tech term in bold behind it ("Read the ticket: **your prompt**"). "A model talks. An agent cooks." became "The temp cook is your agent." / "A model that can use tools, in a loop."; "An agent is a model in a loop" became "The cook works in a loop"; "A skill is not a system prompt" became "Your recipe card comes late" (the cook already knows a lot; instructions arrive late); "My guard hook blocked my own push to main." became "My lock kept the head chef out." with the hook as subtitle. The ticket is always the prompt.
- Act 1 builds toward cadeauko: "Not a recipe. How to read one." (the process skills /backlog-plan, /backlog-deliver, /backlog-run on Backlog.md) and "The plan skill, step 1" ("don't ask what you can read") come before "It guesses instead of asking", which now explains that the agent read an AI summary of the rules instead of asking.

## Revision 4: the menu carries the talk

On 2026-12-15 the maintainer agreed to restructure: explain the cook before the experiment, and move the experiment into the menu.

- Cold open (1–11): title, three illustrations, "recipe card", About me, "Does your skill work?", Caveman and JetBrains.
- Starter, the temp cook (12–22): what an agent is, what it sees and in which order, the late recipe card, the description line, the wiped worktop, sign versus lock, the guard hook.
- Main, you are the head chef (23–44): the React skill experiment, from "I know what good React looks like" to "One skill is a recipe card. The process is the kitchen.", including the empty skill, the exam, measuring, false positives, the timeout and the leaked answer card.
- Dessert, 300 dishes (45–63): the process skills, cadeauko's guesses, the hobby-project numbers and slaydoku, the self-signed plate, the wrong screen, the bottleneck, writing the kitchen down, dipo.
- Close (64–66).
- Cut on review, 66 → 57 slides: "My lock kept the head chef out", "So I stopped gating and started measuring", "Step 3: the prompts", "The answer card was on the plate", "One plate shown", the slaydoku phone screenshot, "Every complaint adds a sprig of parsley" with its GIF, and "A 45 KB card versus a 5.7 KB wall". Their facts moved into the speaker notes of the neighbouring slides. The `gif-disaster` placeholder is gone.

## Revision 5: no menu, the cook first

On 2026-12-15 the maintainer chose to open with the explanation of skills and drop the menu ("We don't need a menu").

- 1 title, 2–7 the temp cook (agent, loop, what the cook sees, the late recipe card, the description line), 8 "Does your skill work?", 9–12 Caveman and JetBrains, 13 About me.
- 14–30 the React skill experiment, ending on "One skill is a recipe card. The process is the kitchen."
- 31–46 the process at scale: process skills, cadeauko, the hobby-project numbers, the self-signed plate, the wrong screen, the wiped worktop, the bottleneck, writing the kitchen down, sign versus lock, dipo.
- 47–49 close.
- Removed: the four menu slides and the `Menu` component, the three opening illustrations and the opening "recipe card" statement (the close keeps it), the busy-kitchen and wrong-dish placeholders. The worktop slide lost its "Status?" bullet and the sign/lock slide its "Text is for intent" bullet, because the slides after them land those lines.
- The deck has 49 slides.
- New slide 2, "What is a skill? Let's go to a kitchen." with "At 18 I was an assistant cook. The recipes were on paper.": why the talk uses an analogy.
- Slides 5–7 are diagrams now (talk components `AgentLoop`, `ContextTimeline`, `LateCard`), revealed per click: the loop (ticket → look around → cook → taste → again, serve when it thinks it is done), what the cook sees over a shift (before the shift, the ticket, mid-shift), and how small and late the recipe card is. Wording checked against code.claude.com/docs/en/how-claude-code-works, /context-window, /skills and Anthropic's "Building effective agents" and "Equipping agents for the real world with Agent Skills". Correction from those sources: skill descriptions load before the prompt, with the system prompt and CLAUDE.md; after compaction the first 5,000 tokens of each skill come back (25,000 in total). The recipe-binder illustration is no longer needed.
- The deck has 50 slides.
- Slide 8, "The cook only sees this line", now shows a recipe as a SKILL.md (`bearnaise`): step 1 lights the name and description the cook sees in the index, step 2 the recipe steps, read only when the card is pulled. The steps carry the why ("Never let it boil", "Too fast and it splits") and a check with the chef.
- Slide 21 in kitchen words: "Taste before you write the recipe." with the Anthropic quote and "I wrote the recipe first." as subtitle.
- Removed "My tests passed with an empty skill" and its GIF; the empty-skill fact is in the notes of "Taste before you write the recipe." The deck has 48 slides.
- The timer story was removed on review; it lives as an optional story in the notes of "How I measured".
- Visuals for the experiment, per click: slide 18 and 19 show the rendered panel next to the code (`PanelPreview`); slide 22 is a diagram of one fixture feeding three checks (`ExamDiagram`); slide 25 shows the results as four stat tiles with bars, units and dots (`ExamResults`, palette checked with the dataviz validator: accent #ea7a2c, de-emphasis #7c8aa0 on #1e293b); slide 26 shows the gates as a checklist, all green except the judge (`GateChecklist`).
- Conclusion of the experiment after "It got the parts": "You can't put a career in a SKILL.md." (subtitle from the close: the junior line) and "What fits on the card" (text on the card, code and process around it, "Text is for intent. Code is for limits."), replacing "One skill is not enough". The deck has 48 slides.
- Duplicates removed (maintainer's choice): slide 42 ends on the dipo quote alone, and the close ("You can't put a career in a recipe card.") has no subtitle. Both lines live only in the conclusion of part one now.

## The two parts (maintainer, 2026-12-15)

1. How skills work and how to test them: the cook, the question, the React skill experiment, ending on "You can't put a career in a SKILL.md".
2. How to use skills for your process: the process skills, the hobby projects, and what broke at scale.

The close should land on the bottleneck: skills come too late in the context, and much of the work must be deterministic. That is why the maintainer wrote an orchestration tool (dipo). Screenshots of dipo follow later, for the 27 January version.

- Part one's conclusion rewritten as one line, evidence → why → conclusion, in kitchen words: "It got the parts. Not the point." → "What fits on the card" (on the card: rules, reasons, one example; not on the card: tasting, yesterday's plate, who orders what; "The card says what you want. The kitchen makes sure it happens.") → "You can't put a career in a SKILL.md." with "So I stopped polishing the card, and started building the kitchen." as the bridge to part two. "One skill is a recipe card. The process is the kitchen." and the junior line are gone. The deck has 47 slides.
- Part one now ends on why the skill works and where it stops, not on the talk title: "The skill works, for what you can write down" (teaches what the cook didn't know: compound components 20 of 25; adds nothing to what it knew: derived state 5 of 5 with and without; can't teach what isn't on the page: colocation 2 of 5 with and without), then "The next step wasn't a better skill." / "It was a better way of working with the cook." "What fits on the card" and the mid-talk "You can't put a career in a SKILL.md." are gone.
- Two slides explain /backlog-plan before the plan skill's step 1: "Why a plan first" (separate roles, an interview, challenge the goal, small stories in the repo; blog part 3 and the skill as sources) and "A ticket the cook can't misread" (the real DIP-11.1 story, shortened, with what to cook, which station, where it lands and when it's done, one per click). The deck has 49 slides.
- Part two opens with the process and then the showcase: "Not a recipe. How to read one." is a diagram (`ProcessFlow`: refinement, the ticket rail, the pass manager, three cooks, the pass, served), "Why write the process down" lists why it helps, the DIP-11.1 ticket follows, then "So I put it to the test." and slaydoku: the first night as a timeline (`NightTimeline`, merge times from git), the night in numbers (`NightStats`: 10 stories, 42 commits, 11,591 lines of TypeScript, 6 hours; the initial engine copy of 58,749 lines left out), commits per hour over the whole project (`CommitsByHour`: 58 of 239 commits between midnight and five), the screenshot, and "920 commits" for all three projects. Sources: slaydoku git history (main), GitHub (182 merged PRs), and the maintainer's 13 October demo deck (local branch, not used for its client name or the friends theme). The cadeauko slides follow unchanged. The deck has 53 slides.
- Slide 29 diagram, per the maintainer: three lanes (up to five run at once), each with its own agent, its own reviewer and its own pull request, and the click line "This is orchestration: one agent directing the others."
- Slaydoku shown bigger, on three showcase slides with less padding (class `tight`): the start screen and the game on desktop (up to 900px high), and three phones side by side (`PhoneTrio`: play, solved with the share card, back tomorrow). The phone and play screenshots show the 15 December puzzle and are committed only after it ends. The deck has 55 slides.

## Chapter 3: the conclusion of slaydoku (2026-12-15)

Replaces everything after "920 commits" up to the close, at the maintainer's request: the positive side, the negative side, and the next step as requirements, not yet the product (that comes for 27 January).

- "What worked": planning with AI, several cooks at once, a reviewer on every story, 58 commits between midnight and five.
- "One cook runs the whole pass": `OrchestratorLoops`, one Claude session for days with six loops around it that each cost a model call (git setup, a free port, polling whether the PR is green, "merged, continue" ×27, "Status?" ×32, re-reading the skill every run).
- "I woke up to a list of questions." The maintainer remembered about 40; the only list found (9 October) holds nine, so the slide gives no number.
- "What I needed from an orchestrator": the process in code, git understood, code decides the next step, a strict brief per agent, roles, a container per session.
- "This project is a software tool, not a skill.md." closes the chapter.
- Removed: the plan skill's step 1, cadeauko's guesses and the lamb-sauce GIF, the self-signed plate and its GIF, the wrong screen, the wiped worktop, the bottleneck, "Write the kitchen down", sign versus lock, the ticket rail and the dipo recording placeholder.
- The deck has 47 slides.
- After the dipo quote, four screens from the TUI v2 design (`dipo-ux-spec.html`, 6 November) show roughly what dipo looks like now: the Desk (only what needs me), the Floor (who is cooking, and how far), the Plan room (refinement with decisions on the side) and the Run view (one cook live, every step and every token). The notes say these are design screens. The deck has 51 slides.

## The ending, rebuilt (2026-12-15)

- "What I needed from an orchestrator" (bullets) is replaced by "The pass, run by code": `OrchestratorPipeline`, eight steps per story, each marked CODE or AI. Code: is the ticket ready, a git worktree and branch, a container, a strict brief with a role, lint/typecheck/tests, pull request and merge. AI: cook and taste. The dipo quote now comes before it, as the decision.
- After the four dipo design screens: "More about dipo on 27 January."
- "Try this on Monday" became "Try this tomorrow", five tips from the lessons rather than a repeat of the experiment: a ticket not a chat, lead with the rule that matters and one example, permission to stop, someone else tastes, if code can know it let code do it.
- The close reads "You can't put a whole career into a single skill.", then Thank you.

## Illustrations and the GIF (2026-12-16)

- The three illustrations are generated with Gemini in one style: a hand-drawn ink sketch in off-white on the deck's navy (#0f172a), one orange object, objects and hands instead of faces, a lot of empty space. The style line asked for no shading, gradients, glow, 3D or text, portrait 4:5, the subject in the right two thirds (the `split` layout cuts the left quarter). Title: the pass with tickets, a heat lamp and an orange plate. The temp cook: over the shoulder, an orange recipe card in their hands. The close: a kitchen line from above, every station ready, one orange recipe card on the counter.
- `gif-false.gif` is the Dwight "FALSE" clip from GIPHY, shown at 1280 px wide.

## Offline assets (2026-12-16)

Every asset the deck uses is local: images, GIF and favicon in `assets/`, fonts from `@fontsource` (`fonts.provider: none`). The favicon was the only file still loaded from the internet (jsdelivr); it is now `assets/favicon.svg`. A browser test with every non-local request blocked loaded all 52 slides, 41 images and both fonts.

- 2026-12-16: new slide 19 between "How I want it written" and "20 rules": "The cook has seen plenty of React. Including that panel." with "What they haven't seen is my review comments. Those go in the skill." (first version sounded too generated) It ties the skill back to the temp cook (trained on everything) before the rules. The deck has 53 slides.

- 2026-12-16: slide 21 "Taste before you write the recipe." now explains what Anthropic means with `EvalFirst`: their five steps from "Build evaluations first" in kitchen words (cook without a card, pick three dishes that fail, taste them as they are, write only what fixes them, cook again and compare), a bracket "Before you write a word" over steps 1 to 3, and "I started here" under step 4.

- 2026-12-16: new slide 23, the Anakin and Padmé "…right?" GIF between the exam and "How I measured", captioned "I'll write an exam for my skill." · "And it tests the right thing… right?" The next slide answers it: six commits in the skill, seventy in the exam. The deck has 54 slides.
- 2026-12-16: the Padmé GIF moved to after "Not every flag is soup", so it follows the whole exam setup.
- 2026-12-16: slide 23 "How I measured" is one idea now, the A/B: `MeasureSetup` shows "With my skill" against "Without my skill" (the neutral prompt, explained in the notes), every fixture five times, then "Same fixtures, same checks. The only difference is what I wrote." The checks themselves stay on the exam slide; grading details are in the notes. A first version with every check on one slide was too much at once.
- 2026-12-16: slide 25's meme is now Charlie Day at the conspiracy board (It's Always Sunny), captioned "Me, explaining how I measured one SKILL.md", after the A/B and the Good.tsx slides. The Padmé GIF is removed.
- 2026-12-16: slide 28 "The skill works, for what you can write down" swaps its three long bullets for `SkillVerdict`, three tiles with one big number each: New to the cook (compound components, 20/25 with the skill), Already known (derived state, 5/5 with and without), Not in the code (colocation, 2/5 with and without). The explanation is in the notes.
- 2026-12-16: new slide 29 "What doesn't fit in a recipe" between the three tiles and "The next step wasn't a better skill": who eats it (context the code doesn't show), why this dish (the intent behind the rule), when to ask the chef (a recipe can't answer questions). It gives the why before part two; each item maps to refinement, a reviewer and room to ask. The deck has 55 slides.
- 2026-12-16: slide 29 now shows why the three gaps matter with `RecipeGaps`: missing from the recipe, then what the cook does without it (guesses who else uses the code; follows the rule, not the reason; guesses and keeps cooking), with the evidence under each, and "These are the calls I make in every review. None of them are in the file."
- 2026-12-16: slide 30 is now "One skill wasn't enough." with "I needed skills for the whole job: planning, building and reviewing." The old "The next step wasn't a better skill" contradicted part two, which builds skills for the process.
- 2026-12-16: the evening column of `NightTimeline` read as if planning took three minutes (21:30 empty repo, 21:33 plan merged). Corrected from the research (hobby-projects §2): 19:44 the session starts with a clean copy of the puzzle engine (the 21:30 first commit was that copy, 58,749 lines, not an empty repo), then the interview; 21:33 plan merged (the plan skill writes stories only on approval at the end); 23:03 "I'm going to sleep". `NightStats` now says "6 h from plan to launch checklist". The notes say the game came from three days of cadeauko.
- 2026-12-16: new slide 43 "What didn't work" after "What worked", same format: one chat ran the pass (one session for days, kept alive by compaction), chores done by the model (git, ports and CI checks every run), cooks in each other's way (one checkout, one dev server port), questions waited for the morning (one refused git push stopped a whole night, cadeauko 24 Sep). Sources: hobby-projects §2, §4 and §7. The deck has 56 slides.
- 2026-12-16: the core lesson of chapter 3 made explicit: the chores are facts, not decisions, and code can look them up. "One cook runs the whole pass" now ends on "These are facts, not decisions. Code can look them up. A model works them out again, every run." New slide 45 "I kept running out of tokens." with "/usage 53 times" and four rewrites of the model split (hobby-projects §5 and §7); the notes say the share spent on chores cannot be measured because the session logs are gone. The dipo quote notes add the 9 October words on non-determinism and tokens. The deck has 57 slides.
- 2026-12-16: slide 48 retitled from "The pass, run by code" to "How it can work better"; the diagram and "Code decides what happens next. The model only cooks and tastes." stay.
- 2026-12-16: new slide 49 "Introducing dipo." with "My orchestrator: code runs the pass, models cook and taste." between "How it can work better" and the four design screens. The deck has 57 slides.
- 2026-12-16: "Try this tomorrow" bullets shortened to five short lines (ticket, one example, stop and ask, someone else tastes, code); the detail stays in the notes.
- 2026-12-16: the Thank you slide gets no Linktree QR this time. In its place an illustration that bookends the title: the same pass after service, empty rail, lamp off, every ticket done on the spike (orange). Placeholder `illustration-thank-you.svg`; the prompt is in media.md.
- 2026-12-16: the Thank you illustration is now "showing, not paper": an experienced cook's hand guiding a young cook's hand on a pan (orange), a recipe card forgotten on the counter. It closes the loop with the opening at 16. Prompt in media.md.
- 2026-12-16: `illustration-thank-you.jpg` is in (option 1, showing not paper). Recount: the deck has 57 slides.
- 2026-12-16: the slides now say the maintainer was an assistant cook at 16 (their own edit); earlier entries in this file that say 18 are history.
- 2026-12-16: all speaker notes removed at the maintainer's request; they will write their own. The old notes stay in the git history (PR #45, commit 40223c7).
