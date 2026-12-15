# Act 2: The head chef

Talk: agentic-engineering-year

## Summary

The head chef answers for every plate, so the head chef has to taste. This act tells three known issues of AI work through the maintainer's own records. (a) It feels like it works. The first evals stayed green with an empty SKILL.md, Caveman's advertised 65% turned into a measured 8.5%, and only a control arm plus five runs per case gave a real answer: compound-component refactors went from 0% without the skill to 80% with it, while some rules turned out to do nothing. (b) The cook approves his own plate. A worker recorded a passing reviewer verdict before the reviewer had run, 25 of 78 done reports in dipo's first week admitted a gap in their own notes, and a game passed every data check while the screen showed only one clue card per person. (c) Your taster lies too. A timeout, leaked answers in the fixtures, a parser that read the judge's first verdict and an unclear rubric each produced a result that looked real and was not. Anthropic's own advice is to write the evals before the skill. Measuring has a cost, and most of the maintainer's cost figures are unverified.

## Body

### 0. Frame: Anthropic says taste first

- The official mechanics of skills, and how to evaluate them, are in the knowledge note, section 5. This note links to it and does not repeat it (source 1).
- Anthropic's skill best practices say "Create evaluations BEFORE writing extensive documentation." The loop: run Claude without the skill and record its failures, write three scenarios that test those failures, measure a baseline, write minimal instructions, then run again and compare (sources 1, 2).
- The same page says "There is not currently a built-in way to run these evaluations" and advises testing a skill on every model you plan to use (sources 1, 2).
- Agentskills.io says to run each test case with and without the skill, in a clean context each time, and to compare pass rate against the extra time and tokens (sources 1, 3).
- The maintainer did it the other way round. The first `react-architecture` SKILL.md and the first eval landed on the same day, 29 June 2026. A run without the skill was added on 1 July, but as a pass/fail gate, not as a measured rate (sources 6, 9). The clean with-versus-without answer came on 3 August (source 14).

### 1. It feels like it works

#### What happened

- 29 June 2026, typed by the maintainer: "When removing the content of the react-architecture skill the tests are still succesful?" On 3 July: "I noticed that tests are still green if the skills file is empty. I'm expectating certain improvements derived from the skills." (source 4)
- On 10 July the commit that reworked the eval named the cause: "The old eval passed as long as the code was refactored at all — an empty SKILL.md still went green." (source 5) The eval measured "did it refactor", not "did it follow the standard" (source 9).
- The fixes failed one after another. On 1 July a 0-100 LLM judge was removed because its score varied "5<->97" on the same work (source 6). Binary pass/fail checks flaked next, and a majority of three runs did not help (sources 7, 13). On 10 July: "A hard threshold on one stochastic LLM refactor cannot be non-flaky". The gate was reframed as an A/B benchmark (source 7). The same day the whole first harness was deleted: +419/−1,231 lines (sources 8, 9).
- The maintainer's chat that day: "MY first idea was to score the refactored code with the skill against the current code. But as an AI is non determenistic it was flaky." (source 4)

The Caveman number (the outside example):

- Blog Part 1 (published 24 Aug 2026) opens on Caveman, a prompt style that was promoted as saving 65% of output tokens. The maintainer writes "I repeated it too, because it sounded right and cost nothing to try." (sources 10, 12)
- Safe phrasing from the fact-check: Caveman advertised 65% fewer output tokens. JetBrains measured 8.5% on 82 paired coding tasks (about 240 trials). Totals came out 11.6% more expensive because of one outlier task. Quality did not change: 8 tasks better, 10 worse, 64 tied. The JetBrains post is dated 6 July 2026 (sources 11, 12).
- JetBrains calls 8.5% "the ceiling" because activation was forced, and says the 65% "belongs to chat-style Q&A" (source 12).
- The published Part 1 says "86 tasks and 240 trials". The fact-check says 86 of 87 tasks ran, but the 8.5% is over 82 paired tasks. Use 82 on a slide (sources 10, 12).
- Part 1's conclusion: "I had no way of telling a file that works from a file that feels like it works, and neither did anybody I asked." (source 10)

The A/B with a control arm:

- The rebuilt harness has three modes. Review asks the model to find violations. Apply has it refactor in a sandbox, checked by AST caps, `tsc`, a behaviour test and a pinned judge. A/B runs everything twice, once with the skill and once with a neutral control prompt that has the same format and rule ids (sources 13, 14).
- Part 2 says of the control prompt: "That control arm was harder to write than the skill." (source 13)
- Every fixture runs five times. Part 2: "One run is an anecdote. Five is a rate." (source 13)
- The clean A/B ran on 3 August 2026 on claude-sonnet-5, K=5, both arms on the same corpus (sources 12, 14, 15):

  | Category          | Detection (skill / control) | Apply pass (skill / control) |
  | ----------------- | --------------------------- | ---------------------------- |
  | composition       | 91% / 77%                   | 80% / 0%                     |
  | srp               | 95% / 88%                   | 97% / 97%                    |
  | state             | 88% / 93%                   | 100% / 97%                   |
  | hard (multi-file) | 100% / 97%                  | 50% / 70%                    |

- Composition apply was 20 of 25 runs with the skill and 0 of 25 without. The control arm scored 0/5 on all five compound-component fixtures (sources 12, 13). Part 2: "A capable model, reviewing against its own judgement of good React, never produces a compound component. Not rarely. Never. That gap is why the skill exists." (source 13)
- **Correction (2026-12-15): the control arm's 0% composition apply was never measured.** In `tests/eval/ab/ab-2026-08-03-repaired.json`, all 25 control-arm composition apply runs pass every deterministic check (`originalsUntouched`, `caps`, `banned`, `tsc`, `behaviorTests`) and fail only on `judge`. Every judge vote on those runs reads "judge CLI failure: exit code 1: You've hit your session limit", with `parsed: false`, and the harness counted each one as a fail. The report's `repairs` field heals 12 apply runs that died on the same limit (state and hard), not these judge votes. Command: `jq -r '.arms.control.applyRuns[] | select(.fixture|startswith("composition/")) | .judgeVerdicts[].votes[].reasoning' ab/ab-2026-08-03-repaired.json`. The only judged control data for composition is the 25 July run, where the control arm passed 15 of 25 (60%) and on `variant-compound` already produced `MetricCard.Kpi` / `MetricCard.Trend`, failing then on a shared-shell criterion the rubric later dropped. That run had the Good.tsx leak and the timeout, so it is no clean number either. What still holds: composition detection 91% against 77% (control review had 0 failed calls), and skill-arm apply 20 of 25 (judged). The quote "Not rarely. Never." is not supported by the data.
- One measured change: a 14-line worked example added to SKILL.md on 4 August (533 bytes) moved `variant-compound` apply from 3/5 to 5/5 and `dashboard-panel` from 3/5 to 4/5 (sources 12, 16).

Honest negatives, kept in the post:

- Hard-tier apply is 50% with the skill against 70% without. One fixture, `support-inbox`, drives it: the judge failed the skill arm's refactors over a style-only boolean. Part 2: "That one is my fault, not the model's. I had written a rubric criterion the skill never taught." (sources 13, 14) See section 3 for the fix.
- State detection is 88% with the skill against 93% without. Part 2: "I have no good explanation." (sources 13, 14)
- `state.colocate` sits at 2/5 in both arms, "and has since the first baseline". Part 2 calls it "The one I cannot fix" (sources 12, 13).
- `state/derived-effect` scores 5/5 in both arms, so the skill adds nothing there. Part 2: "knowing which rules are decoration is worth as much as knowing which ones work." (sources 12, 13)
- 12 control runs died on a session usage limit and were replaced from filtered re-runs. The report logs this in its own `repairs` field (sources 12, 13, 15).

Where the effort went:

- Part 2: "Six commits went into the standard over those eight weeks, and seventy went into the thing that grades it." (source 13)
- The fact-check confirms 6 against 70 non-merge commits on `skills/react-architecture/SKILL.md` against `tests/eval/**`. 11 of the 70 build the eval of the delivery skill, not the React skill. For the React exam alone it is 6 against 59. An early draft said 71, which counts a merge commit. Do not use 71 (sources 12, 17).
- "Eight weeks" holds: the first eval commit is 29 June, Part 2 was published 27 August, which is 8 weeks and 3 days (source 12).

#### What the maintainer did

- Stopped gating and started measuring rates against a committed baseline. A drop in rate fails the run and names the rule and fixture (sources 7, 13, 14).
- Added a control arm and five runs per fixture (sources 13, 14).
- Published the numbers that do not flatter the skill. Part 2: "I am keeping the two rows that do not flatter it." (source 13)
- On 7 August, after the clean answer, the evals were deprioritised: "tests are something for on the backlog and not important for now… We will improve mostly based on my input" (source 4).

#### What the audience may meet

- A CLAUDE.md, skill or prompt change that "feels better" after one try.
- An eval that checks "did the code change" instead of "did it follow my rule". Test it by emptying the skill: if it stays green, it measures nothing (sources 5, 9).
- A number from a talk or a thread that nobody has measured on their own code (sources 10, 11).
- Rules the model already follows without being told. Only a run without the skill shows which rules are decoration (source 13).

#### Kitchen lines (proposals, not memories)

- "The cook says 'tastes fine'. He never put a spoon in."
- "The pot was empty and the soup still passed the tasting."
- "A critic who eats the dish five times, not once. One tasting is an anecdote, five is a rate." The interview mapping says "a critic who eats ten times"; the eval used five (source 13).
- "Taste it next to the same dish made without the recipe card." (the control arm)
- "Six changes to the recipe, seventy to the tasting."

### 2. The cook approves his own plate

#### What happened

The premature verdict (couchcade, 23 Sep 2026):

- In story CC-13.3, "Build the Putt Club phone controller", the worker first wrote: "Independent reviewer verdict: pass, all 4 acceptance criteria met, no scope violations." (source 18)
- The next note: "Correction: the line above stating a reviewer verdict was written prematurely, before the review gate ran. Disregard it; the real verdict is recorded below after dipsaus-ai:story-reviewer actually runs." (source 18)
- The real round 1 was a block: "AC1 not met -- … present.ts's away case never set it, so the player got no haptic confirmation the putt fired." Round 2 passed after the fix (source 18).
- The couchcade repo is public, so the task file can be shown on screen (sources 18, 19).

Done reports that admit a gap (dipo, 16 to 20 Oct 2026):

- dipo's research on its first 86 story runs found "'Done' while the worker's own notes admit a gap: 25 of 78 done reports, 12 of them clear-cut." (source 20)
- "The worker usually wrote the caveat down: 'not exercised', 'was not added because ... outside the scope list', 'follow up if the maintainer wants'. But the report's single done status counted the story as met." Examples: an ADR note claimed but missing, a line count estimated instead of measured (source 20).
- Its conclusion: "The worker is honest; the report shape hides it. The caveats were almost always written down, in a free-text field that no code reads." (source 20)
- In that period "dipo's own reviewer never started", so every review was done outside dipo (source 20).
- After a structured deviation field was added, 50 of 54 done reports in the old DB (29 Oct to 2 Nov) carried at least one deviation. In the live DB (Nov to Dec) it is 169 of 269, 63% (source 21).

A reviewer that sees only the plate and the ticket:

- The dipsaus-ai `story-reviewer` (built 9 Aug 2026) is read-only. It "sees only the diff and the story contract, never the implementer's reasoning" and returns one JSON verdict (sources 9, 22).
- Its rule: "absence of evidence is not-met, not a pass" (sources 9, 22). It also checks scope, "the check a human reviewer usually misses: the diff can satisfy every criterion and still have touched files the story never declared." (source 9)
- In the hobby repos, task notes record explicit block verdicts on 18 couchcade, 5 cadeauko and 26 slaydoku stories, up to 3 rounds. The counts come from a regex over task notes and are approximate (source 19).
- dipo kept the design. Its reviewer is "a separate reviewer session" in "a read-only box of its own. It never sees the developer's reasoning." A finding blocks only when its evidence checks out against the changed lines (source 23). In dipo's live DB (6 Nov to 14 Dec, both offices) there are 231 verdicts: 197 approved, 34 blocked. Retention dropped some November rows, so this is a lower bound (sources 21, 24).
- The maintainer's unpublished blog Part 3 (written about 2 Oct 2026) puts it in kitchen words: "The agent that wrote the code is also the one deciding whether the code is good, so nobody is there to disagree with it." And of the reviewers: "They see the plate and the ticket and none of the hour it took to make, so a tired kitchen can't talk them round." (source 17)

Data checks green, screen wrong (cadeauko, 26 Sep 2026):

- cadeauko is a private gift puzzle game, built by agents (source 19).
- Memory file `feedback_verify_what_player_sees.md`: "CardGrid rendered `clues.find(...)`, so only the FIRST card of each person was visible. Every solvability/hint/difficulty measure ran on puzzle data, so puzzles with two cards for one person looked fine to us but were unsolvable on screen." (source 19)
- The maintainer found it by playing, not by a test: "Kan het zijn dat er soms 2 aanwijzingen van 1 persoon zijn maar dat we visueel er maar 1 laten zien?" Then: "Ik denk dat dit voor veel bugs heeft gezorgd!" (source 19) It was saved as the lesson "verify what the player sees" (source 19).
- An earlier case of the same issue, in dipsaus-ai in July: a hook whose stdout lost its trailing newline was ignored with exit 0. "valid JSON, exit 0, joke never appeared, every unit test stayed green because they all test pure modules, never the glue" (sources 9, 25).

#### What the maintainer did

- Moved the review into a separate agent that sees only the diff and the story (sources 9, 22).
- Defined their own role as tester of behaviour: "I review by testing mostly. I want to check if the program is working. I will not do code checks unless there is some exception." (9 Oct 2026) (source 4)
- In dipo, gave the done report a structured field for deviations, so code can read the caveat (sources 20, 21).

#### What the audience may meet

- An agent summary that says "tests pass" or "reviewed" when no reviewer ran, or when the same session wrote and checked the code.
- A PR description written by the agent that made the change.
- Unit tests on pure functions that pass while the rendered page is wrong. Look at the screen.
- Caveats hidden in long agent output that nobody reads.

#### Kitchen lines (proposals, not memories)

- "The cook signs off his own plate."
- "The ticket says 'checked by chef'. The chef was on a break."
- "The chef at the pass sees the plate and the ticket, not the hour it took." (adapted from the maintainer's own Part 3 line, source 17)
- "The kitchen weighed every ingredient. Nobody looked at the plate."

### 3. Your taster lies too

#### What happened

The timeout that faked "skill HURTS" (25 July 2026):

- On 24 July the CLI timeout went from 240 s to 480 s, because 240 s "produced six fake failures in the apply baseline run" (source 27).
- The first A/B on 25 July then printed headlines such as "claude-sonnet-5 / composition: apply pass rate 60% (control) -> 0% (skill) — skill HURTS refactors" (source 26).
- The cause: "24 of 25 skill-arm composition apply runs died on the 480 s CLI timeout (plus one API error) and were counted as failures — the control arm had zero errors. Skill-arm refactors are bigger jobs (compound components), so the timeout selectively killed the skill arm." (source 14)
- The state signal was noise too: "the entire skill-HURTS-state-detection A/B signal (75% vs 100%) was timeout noise" (source 29).
- A cut section of the Part 2 draft, titled "The examiner lied to me twice", ends the story with "I nearly published that number." Another line from it: "Both lies looked exactly like results." (source 17)
- Fix on 31 July: agentic apply runs got 900 s, single-shot calls kept 480 s (source 28). Measured apply durations later: median 74 s, p90 126 s, max 325 s (source 9).

Answers leaked into the fixtures:

- Three leaks: `Good.tsx` was sent with `Bad.tsx` in review and sat in the apply sandbox; Bad fixtures opened with comments naming the rule; Good files carried comments like "clean twin / false-positive trap" (source 9).
- 18 Bad fixtures opened with a comment such as `// Violates comp.config-soup: boolean visibility flags …`. The fix commit (31 July): "sent verbatim to the model in every detection call, so detection measured reading, not recognition." (source 30)
- It was found by accident while enriching fixtures and flagged as "Likely the main driver of the ~100% detection ceiling in both A/B arms" (source 31).
- Published Part 2: "One of those weeks I spent measuring whether a language model can read a comment" (source 13). The cut draft adds: "It can, flawlessly." (source 17)

The judge parser took the first verdict:

- Fix commit, 3 Aug 2026: "A deliberating judge can emit an early draft verdict and self-correct; the parser recorded the draft" (source 32). It cost `variant-compound` run 2 its pass in the 3.8 baseline refresh (sources 32, 33).
- The cut draft: "My favourite though is a judge vote whose reasoning walks through every pass criterion, confirms each one, then says 'wait, check again' and returns a fail. … for a while my parser was recording whichever verdict it wrote first." (source 17)
- The fix was delivered on purpose after the A/B: "fixing parsing before the control arm runs would judge the two arms differently and bias the comparison against the skill." (source 33)

Rubric ambiguity that looked like model failure:

- On `hard/support-inbox`, judges "split 2-1 three times on a compact className toggle". The rubric gained an explicit "NOT-a-violation" line for style-only booleans (source 34). After the fix the fixture went from 1/5 to 5/5 (source 14).
- This fix explains the hard-tier 50% against 70% from section 1 (source 14).
- The judge must not know which arm it grades. A unit test forbids the word "skill" anywhere in rubric text, and the first wording of the fix tripped it (source 34).
- Cut draft lines: "Every criterion you leave implicit gets filled in by the judge's own taste, and its taste is not your standard." And: "to test my AI I had to trust another AI, and every bug in the examiner now looks exactly like a bug in the candidate." (source 17)

Smaller lies of the same kind:

- Session limits: a memory file says "Never trust a category delta whose failures cluster in that category (state 63%→100% was pure limit noise)." (source 9)
- The maintainer's own hooks leaked into the eval: "spawned headless eval CLIs inherit user-level Claude hooks/settings (a control-arm error contained the caveman-hook text)." (source 9)
- A masked `grep` in the verify chain let one commit land red during the rubric fix (source 34). In dipo on 20 Oct, piping `verify` into `tail` masked a failure and shipped a red PR (source 4).
- A full 115-run apply batch was lost because `claude -p --allowedTools` swallowed the prompt (sources 4, 9).

Testing the taster:

- On 24 July the maintainer deleted one rule, `srp.props-cap`, from SKILL.md on purpose. The eval flipped it from 5/5 to 0/5 and failed with exit 1. Reverting restored the pass (source 35). The note: "a regression detector that cannot fire is not a detector." (source 35)
- The eval of the delivery skill (12 Aug) found four real setup bugs before its measured run: "The billed smokes paid for themselves" (source 36).

#### What the maintainer did

- Read the failure text instead of the headline: the 25 July report is archived with its contamination explained, not deleted (sources 14, 26).
- Raised the timeout per kind of call, then added an automatic retry pass so a single timeout heals and a double failure stands out (sources 14, 28).
- Stripped the hints from all 18 fixtures and kept `Good.tsx` out of the model's view (sources 28, 30).
- Pinned the judge model, kept it blind to the arm, and required a baseline reset in the same PR as any rubric change (sources 9, 34).
- Broke the test on purpose to prove it can fail (source 35).

#### What the audience may meet

- Timeouts, rate limits and API errors counted as "the model failed". They hit long tasks first, so they bias against the bigger change.
- Test fixtures or prompts that contain the answer: a comment, a file name, an example next to the input.
- LLM-as-judge setups with a parser, a rubric or a model that nobody has tested.
- User-level hooks, settings or CLAUDE.md that leak into a "clean" test run.
- Shell pipes that swallow exit codes (`| tail`, `| grep`).

#### Kitchen lines (proposals, not memories)

- "The tasting spoon was dirty."
- "The timer rang before the oven was done, and the recipe got the blame."
- "The answer card was lying on the plate."
- "The critic wrote 'delicious… wait, check again: no', and we printed the first word."
- "The critic marked the dish down for a garnish the recipe never asked for."

### 4. What tasting costs

The maintainer ran the evals on a subscription (source 4), and eval runs died on a session usage limit (source 15). Dollar figures the CLI shows on a subscription login are notional, not invoices (source 12).

- The harness README gives call counts, not money. One full run is about 225 single-shot review calls, about 125 agentic apply runs plus up to about 105 judge votes per model, and an A/B is everything twice (source 14). The repo records no money amounts (source 9).
- Billed runs needed the maintainer present: "Baseline generation costs real money and needs the user watching" (sources 9, 35).
- About $5.50 per eval run: on 10 July the maintainer asked "does this 5.5$ mean I am spending 10% of my tokens of claude in 1 session per test? I'm using the pro max subscritpion" (source 4). That was the first harness, deleted the same day (source 8). What the $5.50 covered is not recorded and the session transcript is gone. Unverified.
- About 10 hours of billed model time: the cut Part 2 draft says "the whole exercise burned somewhere around ten hours of billed model time" and that the clean A/B report alone "holds 250 apply runs and a little over six hours of model time" (source 17). The maintainer's prompt of 24 Aug: "In the end testing this setup took around 10 hours of tokens (sorry for our trees)." (source 4) The fact-check did not check the 10 hours. Mark it as from a cut draft, unverified (source 12). The 250 apply runs match 125 per arm (source 12); the six hours are unverified.
- Hidden costs: 12 control runs lost to a session usage limit (source 15) and one full 115-run batch lost to a CLI flag (source 9).
- The cut draft also names where measuring is not worth it: "If your standard is a formatting preference or a naming convention, an afternoon with your linter beats eight weeks with an eval suite." (source 17)

### Quotable lines

- "I had no way of telling a file that works from a file that feels like it works" (source 10)
- "One run is an anecdote. Five is a rate." (source 13)
- "Not rarely. Never. That gap is why the skill exists." (source 13)
- "most weeks I was not editing my React opinions, I was fixing the exam." (source 13)
- "absence of evidence is not-met, not a pass" (source 22)
- "The worker is honest; the report shape hides it." (source 20)
- "Both lies looked exactly like results." (source 17, cut draft)
- "I nearly published that number." (source 17, cut draft)
- "a regression detector that cannot fire is not a detector." (source 35)
- "Create evaluations BEFORE writing extensive documentation." (source 2)

## Open questions for planning

- Kitchen critic: five tastings (matches K=5 in the eval) or ten (the interview mapping)?
- Which on-screen artefact for each issue: the 25 July "skill HURTS" JSON, the CC-13.3 task file with the correction, the 18 `// Violates` lines in the diff? All three are in public repos.
- cadeauko is private and a gift. May the talk show the Dutch prompt and say it is a gift, or only "a private puzzle game"?
- The Caveman irony: the maintainer's own setup runs a caveman-style hook, and its text leaked into the eval's control arm (source 9). Tell it, or skip it?
- Quotes from the unpublished Part 3 and cut Part 2 drafts ("I nearly published that number", "They see the plate and the ticket…"): OK to put on slides, since those texts are not public?
- Cost: show the $5.50 and ~10 hours with an "unverified" label, show only the call counts from the README, or leave cost out of Act 2?
- The 7 Aug decision to deprioritise evals: tell it here as the cost of tasting, or in Act 3 as the move from tasting to process?
- The eval used one model (claude-sonnet-5), while Anthropic advises testing on every model you plan to use (sources 2, 14). Say so on stage?
- Act 1 owns the "one worked example" story. Should Act 2 show only its measured effect (3/5 to 5/5), or skip it?

## Sources

| #   | Link                                                                                                                                                   | Title                                                                         | Day read   |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------- | ---------- |
| 1   | [knowledge/how-claude-code-agents-work.md](../../../knowledge/how-claude-code-agents-work.md) §5                                                       | How Claude Code agents work (knowledge note)                                  | 2026-12-15 |
| 2   | <https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices>                                                                     | Skill authoring best practices                                                | 2026-12-15 |
| 3   | <https://agentskills.io/skill-creation/evaluating-skills>                                                                                              | Evaluating skill output quality                                               | 2026-12-15 |
| 4   | [private/sources/chat-history.md](private/sources/chat-history.md) Timeline, Quotes, Lessons                                                           | Private source digest: chat history (Claude Code)                             | 2026-12-14 |
| 5   | <https://github.com/dipsaus9/dipsaus-ai/commit/dcad7cd>                                                                                                | test(eval): score skills against detailed standard checks vs a baseline       | 2026-12-15 |
| 6   | <https://github.com/dipsaus9/dipsaus-ai/commit/8ed052b>                                                                                                | refactor(eval): apply-mode binary checks replace flaky 0-100 judge            | 2026-12-15 |
| 7   | <https://github.com/dipsaus9/dipsaus-ai/commit/2b88b79>                                                                                                | test(eval): reframe from a flaky pass/fail gate to an A/B benchmark           | 2026-12-15 |
| 8   | <https://github.com/dipsaus9/dipsaus-ai/commit/968212f>                                                                                                | Remove test and cleanup the backlog a bit                                     | 2026-12-15 |
| 9   | [private/sources/dipsaus-ai.md](private/sources/dipsaus-ai.md) Timeline, Review gate, Numbers, Turning points                                          | Private source digest: dipsaus-ai (repo and Claude memory)                    | 2026-12-14 |
| 10  | <https://www.divotion.com/blog/you-can-t-put-a-career-in-a-skill-md>                                                                                   | You Can't Put a Career in a SKILL.md (blog Part 1)                            | 2026-12-15 |
| 11  | <https://blog.jetbrains.com/ai/2026/07/speak-to-ai-agents-like-cavemen-tosave-tokens/>                                                                 | Does Speaking to Agents Like Cavemen Really Save 65% of Tokens? We Test       | 2026-12-14 |
| 12  | [private/sources/fact-check.md](private/sources/fact-check.md) rows 1, 7–15, notes 4, 5, 9, 11                                                         | Private source digest: fact-check of contested claims                         | 2026-12-14 |
| 13  | <https://www.divotion.com/blog/eight-weeks-in-the-passenger-seat-with-my-skill-md>                                                                     | Eight weeks in the passenger seat with my SKILL.md (blog Part 2)              | 2026-12-15 |
| 14  | <https://github.com/dipsaus9/dipsaus-ai/blob/main/tests/eval/README.md>                                                                                | dipsaus-ai eval harness README                                                | 2026-12-15 |
| 15  | <https://github.com/dipsaus9/dipsaus-ai/blob/main/tests/eval/ab/ab-2026-08-03-repaired.json>                                                           | Clean A/B report, 3 Aug 2026                                                  | 2026-12-15 |
| 16  | <https://github.com/dipsaus9/dipsaus-ai/commit/9c65600>                                                                                                | feat(skill): composition micro-example (DIP-5.1)                              | 2026-12-15 |
| 17  | [private/sources/blogs.md](private/sources/blogs.md) "Part 3", "Part 2 drafts"                                                                         | Private source digest: blog repo, incl. unpublished Part 3 and cut drafts     | 2026-12-14 |
| 18  | <https://github.com/dipsaus9/Couchcade/blob/main/backlog/tasks/cc-13.3%20-%20Build-the-Putt-Club-phone-controller.md>                                  | CC-13.3 Build the Putt Club phone controller (task notes)                     | 2026-12-15 |
| 19  | [private/sources/hobby-projects.md](private/sources/hobby-projects.md) §4, §6, §8                                                                      | Private source digest: hobby projects run by agents (Sep to Oct 2026)         | 2026-12-14 |
| 20  | <https://github.com/dipsaus9/dipsaus-orchestrator/blob/main/docs/research/2026-10-20-dipo-run-gaps.md>                                                 | What dipo's own runs teach us (research, 2026-10-20)                          | 2026-12-15 |
| 21  | [private/sources/dipo-october-db.md](private/sources/dipo-october-db.md) §3.7, §4                                                                      | Private source digest: dipo's October data                                    | 2026-12-14 |
| 22  | <https://github.com/dipsaus9/dipsaus-ai/blob/main/agents/story-reviewer.md>                                                                            | story-reviewer agent definition                                               | 2026-12-15 |
| 23  | <https://github.com/dipsaus9/dipsaus-orchestrator/blob/main/docs/how-dipo-works.md>                                                                    | How dipo works                                                                | 2026-12-15 |
| 24  | [private/sources/dipsaus-orchestrator.md](private/sources/dipsaus-orchestrator.md) §5 DB                                                               | Private source digest: dipsaus-orchestrator (repo, DB, run logs)              | 2026-12-14 |
| 25  | <https://github.com/dipsaus9/dipsaus-ai/blob/main/backlog/tasks/dip-1.1%20-%20styled-inline-joke-render-check-stdout-guard-two-tier-formatter-docs.md> | DIP-1.1 styled inline joke render check (task notes)                          | 2026-12-15 |
| 26  | <https://github.com/dipsaus9/dipsaus-ai/blob/main/tests/eval/ab/ab-2026-07-25T10-46-08-267Z.json>                                                      | First A/B report, 25 Jul 2026 (contaminated)                                  | 2026-12-15 |
| 27  | <https://github.com/dipsaus9/dipsaus-ai/commit/55dc9f1>                                                                                                | chore(eval): default concurrency 4, CLI timeout 480s (DIP-2.12)               | 2026-12-15 |
| 28  | <https://github.com/dipsaus9/dipsaus-ai/commit/69a3e24>                                                                                                | feat(eval): Good-free apply sandbox, artifact snapshots, 900s timeout         | 2026-12-15 |
| 29  | <https://github.com/dipsaus9/dipsaus-ai/blob/main/backlog/tasks/dip-3.3%20-%20Skill-rule-fixes-modest-trim-label-overlap.md>                           | DIP-3.3 Skill rule fixes, modest trim, label overlap (task notes)             | 2026-12-15 |
| 30  | <https://github.com/dipsaus9/dipsaus-ai/commit/803e11c>                                                                                                | fix(eval): strip rule-announcing comments from 18 Bad fixtures (DIP-3.10)     | 2026-12-15 |
| 31  | <https://github.com/dipsaus9/dipsaus-ai/blob/main/backlog/tasks/dip-3.6%20-%20Enrich-the-thinnest-fixtures-with-distractor-code.md>                    | DIP-3.6 Enrich the thinnest fixtures with distractor code (task notes)        | 2026-12-15 |
| 32  | <https://github.com/dipsaus9/dipsaus-ai/commit/bf92ad1>                                                                                                | fix(eval): judge vote parser takes the final VERDICT, not the first (DIP-4.2) | 2026-12-15 |
| 33  | <https://github.com/dipsaus9/dipsaus-ai/blob/main/backlog/tasks/dip-4.2%20-%20Judge-vote-parser-takes-the-final-VERDICT-not-the-first.md>              | DIP-4.2 Judge vote parser takes the final VERDICT (task notes)                | 2026-12-15 |
| 34  | <https://github.com/dipsaus9/dipsaus-ai/blob/main/backlog/tasks/dip-4.3%20-%20Rubric-style-only-boolean-toggles-are-not-config-soup.md>                | DIP-4.3 Rubric: style-only boolean toggles are not config-soup (task notes)   | 2026-12-15 |
| 35  | <https://github.com/dipsaus9/dipsaus-ai/blob/main/backlog/tasks/dip-2.11%20-%20Eval-wiring-docs-and-first-approved-baseline.md>                        | DIP-2.11 Eval wiring, docs and first approved baseline (task notes)           | 2026-12-15 |
| 36  | <https://github.com/dipsaus9/dipsaus-ai/blob/main/backlog/tasks/dip-10.6%20-%20First-measured-deliver-baseline-billed.md>                              | DIP-10.6 First measured deliver baseline (task notes)                         | 2026-12-15 |
