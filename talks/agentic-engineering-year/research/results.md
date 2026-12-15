# Real results: slaydoku, dipo and why dipo matters

Talk: agentic-engineering-year

## Summary

Slaydoku is live at slaydoku.nl: a daily murder puzzle on a drawn floor plan, the same puzzle for everyone per UTC day, with Wordle-style sharing, built almost entirely by agents in about three weeks. Six screenshots from the live site and the repo show it best: start screen, board on desktop and on a phone, the solved day with the share card, and the share image; they must not be taken on the 1st of a month, when the Simpshouse theme shows real first names. dipo today is a CLI plus a full-screen TUI with four rooms (Desk, Floor, Queue, Retro); a 50-second read-only recording in the presentations office, from the script below, shows it without private data, with four stills as fallback. Why dipo matters fits one slide: five pains from the skill era (status in chat, dead workers, tokens watched by hand, a reviewer that can be faked, git done by the model), each replaced by code, each with a number from the run data. couchcade and cadeauko add no visual worth a slide.

## Body

### 1. Slaydoku: what the audience should see

What it is:

- "A new murder mystery puzzle every day." Read the suspects' statements, place everybody on the floor plan, and work out who was alone with the victim. Every puzzle has exactly one solution and can be solved by reasoning alone. It runs on phone, iPad and desktop, works offline once opened, and has no accounts, no per-player identifier and no cookie (source 2).
- Everybody gets the same puzzle per UTC day, with Wordle-like sharing, in English or Dutch (source 2). The live site answers at <https://www.slaydoku.nl/> (slaydoku.nl redirects there) and is open for search engines (`robots` is `index,follow`) (source 1). The README still links slaydoku.vercel.app (source 2); slides should say slaydoku.nl.
- License MIT, "Copyright (c) 2026 Slaydoku contributors" (source 3). Inspired by Murdoku by Manuel Garand; every puzzle, name and drawing is original (source 2).
- How it was built: 239 commits, 183 PRs (182 merged), 19 epics and 128 stories (126 Done), 26 Sep to 16 Oct, driven by the dipsaus-ai backlog skills. The first night produced 52 commits and PRs #3 to #12 between 00:00 and 02:59 on 27 Sep, and the site was live the same day. The maintainer never typed code (source 19).
- The owner reviewed visuals themselves: all 18 `needs-owner-review` stories are Done, on dev servers and preview branches (source 19).

Screens and URLs (source 4):

- `/`: start screen with the date label ("Puzzle of 15 December"), difficulty, grid size, **Play** or **Continue**, and a countdown to 00:00 UTC. A solved day shows its result (time, hints, the murderer) and the share card instead of Play.
- `/play`: the puzzle of the day with hints, zoom and legend. `/about`: About page. The puzzle lab (`/lab`) exists only in the dev build.
- Statistics: a Stats card with played, solved, streaks and times per difficulty. It stays on the device.
- Share card: a PNG made on the device in two shapes, Wide 1200x630 and Square 1080x1080, with time, hints and a coloured strip. It holds no suspect name, clue or solution: tests scan for them. The site line on the card is the host the build was made for.
- The date override `?date=` works only on localhost, not on the live site.

Themes and what to avoid:

- Scene themes: home, office, park, school, shop, Simpshouse, and seasonal fall, carnaval, Christmas, Halloween (source 6).
- **Simpshouse uses real first names of the owner's friends**, one of them drawn as a monkey, and runs on the 1st of every month (source 5). It is the "friends" theme: never on a slide.
- The schedule in the repo: December 2026 has 30 Christmas days and one Simpshouse day (12-01). 2026-12-15 is "Santa's village: The victim in the Gingerbread Kitchen", Medium, 9x9. 2026-12-16 (talk day) is "Santa's village: Foul play in the Hot Chocolate Bar", Medium, 8x8. 2027-01-01 is Simpshouse (source 6). The schedule ends 2027-01-01; PR #183 for 2027-01-02 to 2027-04-01, opened 2 Dec by the GitHub Action, is still open (source 19, checked with `gh pr list` on 2026-12-15).
- The neutral cast uses invented names (for example "Aaron", "Bob", "Chloe", "Fiona" in source 8).

Analytics:

- The site sends one anonymous `puzzle_start` and one `puzzle_solve` event (with the solve time) per device and day to PostHog, EU region, with `person_profiles: 'never'` and memory-only persistence (source 5). The repo holds no player numbers, so the note gives none.

Visual material already in the repo:

- `public/og-image.png`: 1200x630, the app icon (magnifying glass over a grid), "Slaydoku", "A new murder mystery puzzle every day" and a small grid with placements (source 7). It is generated from `src/brand/*.svg` (source 2). At 1200 px wide it is not sharp full-bleed at 1920x1080; show it at native size or smaller.
- `docs/design/looks-shots/slay-17.4/` holds before and after captures of a layout fix, for example `desktop-1280x720-12x12-before-fix.png` and `-after-fix.png`, and phone captures at 360 and 390 px wide (source 8). Several files in that folder are Simpshouse boards or legends (`board-simpshouse-…`, `contact-sheet-simpshouse-…`, `legend-nl-simpshouse-…`): do not use those. SLAY-17.4 is the story that "took four rounds" and made the owner ask "Waarom duurt het zo lang?" (source 19).

### 2. Slaydoku: the screenshot list

Capture on the live site, in Chrome DevTools device mode, in a fresh profile (no old stats in localStorage). Desktop: 1920x1080, device pixel ratio 1. Phone: 390x844, device pixel ratio 3 (a 1170x2532 file, sharp in a phone frame). Take all shots on one UTC day; the day changes at 01:00 Amsterdam time in December (source 4).

| #    | File                         | URL and viewport                                                                     | State                                                                                | What it proves in the talk                                                                                       |
| ---- | ---------------------------- | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------- |
| SL-1 | `slaydoku-start-desktop.png` | `https://www.slaydoku.nl/`, 1920x1080                                                | Unsolved day: date label, Medium, grid size, Play, countdown                         | A live product with a daily rhythm, not a demo                                                                   |
| SL-2 | `slaydoku-play-desktop.png`  | `/play`, 1920x1080                                                                   | Mid-game: three or four suspects placed, a few notes, one suspect card selected      | The depth of what agents built: drawn floor plan, furniture, suspect cards with clues, tools (Place, Note, Hint) |
| SL-3 | `slaydoku-play-phone.png`    | `/play`, 390x844                                                                     | Same board as SL-2                                                                   | It works where people play; ties to the lesson "verify what the player sees"                                     |
| SL-4 | `slaydoku-solved-phone.png`  | `/` after solving, 390x844                                                           | The solved day: time, hints, the murderer, and the share panel with the card preview | The whole loop is finished: play, solve, share                                                                   |
| SL-5 | `slaydoku-share-card.png`    | `/` after solving, desktop, Wide shape, saved with Download image or the share sheet | The 1200x630 PNG the app makes                                                       | Wordle-style sharing without spoilers                                                                            |
| SL-6 | `slaydoku-og-image.png`      | Repo file `public/og-image.png`                                                      | As committed                                                                         | Title card for the slaydoku part; even the brand image came from a story                                         |

Rules for the capture:

- Never on the 1st of a month (Simpshouse). The next one is 2027-01-01 (source 6).
- SL-4 names the murderer of that day. Capture a day that has ended by the talk, for example 2026-12-15, not the talk day itself.
- Solving a Medium 9x9 takes time. Hints are allowed; they show on the share card as hints, which is honest.
- Check that the share card and the share text name slaydoku.nl, not slaydoku.vercel.app (the host comes from the build, source 4).
- Optional SL-7: the SLAY-17.4 before/after pair from the repo (1280x720 each), side by side, for the "four rounds of visual fixes" story (sources 8, 19).

### 3. couchcade and cadeauko: optional extras

- couchcade is public. "Your phone is the controller. The TV is the arcade.": a browser party-game platform, one shared screen and phones that join by QR code (source 9). The repo has no live URL and no screenshots; its art and sounds are CC0 assets listed in `docs/CREDITS.md` (source 10). A screenshot needs a local run with a host screen and phones. Its story is in numbers, not pictures: 182 stories planned on day one, 0 of the 15 game playtests done, paused on 23 Sep (source 19). Advice: one number slide, no image.
- cadeauko is a private repo and a private gift: a Murdoku replica for an iPad, with levels drawn from the maintainer's own house and real people as suspects (source 19). It may be named. Advice: no visual at all; tell the restart story ("Everything that now has been done was incorrect", three wrong rule guesses, 39 stories rebuilt in one day) in words (source 19).

### 4. dipo: what it shows now

- dipo is a local daemon plus CLI and TUI (TypeScript on Bun, macOS on Apple silicon only) that runs Backlog.md stories with Claude Code workers, each in its own Apple `container` box (sources 11, 20). License MIT (source 11). The installed binary on 2026-12-15 is `dipo 0.0.0-dev (907d7a18ef98 2026-12-14)`, a commit on `main` (source 17).
- The lifecycle in short: you write a story; `dipo gate <id>` runs about thirty rules over the story's fields; "It uses no model and reads no files, so the same story always gets the same answer."; dipo claims it, starts a box, the worker hands back parts that dipo scans, commits and pushes; dipo verifies, a separate reviewer reads the change in a read-only box, CI runs, the merge gate decides, and the story is Done. A story that cannot go on is Parked with one of eight reasons, and everything else keeps going (source 12).
- The desk is "one ordered list of everything that waits on you", each item with the exact command to type, in `dipo desk` or key `1` in the TUI; the Mac posts a notification for a new item (source 12).
- The TUI has four rooms on keys `1` to `4`: Desk, Floor (what the team is doing: phase, health, criteria, budget share), Queue (what is next and why it waits; `.` shows Done stories, `⏎` opens a story), Retro (merged, spend, cost per tier, why stories parked; `←→` switches the period). `?` shows the keys, `q q` quits, `O` switches offices (source 14). The screen mocks are 112 columns by 30 rows (source 15). Rule for the build: "The TUI renders what the engine computes" (source 13).
- The chat copies Claude Code's layout: an answer can carry an action card ("Do you want to open its drop prompt?") asked the way the Claude Code CLI asks before a tool runs (source 16).
- Read-only commands run by the assistant on 2026-12-15, from this repository (the `presentations` office):
  - `dipo desk` printed "Nothing waits on you."
  - `dipo office profile` printed conformance "conforming", "nothing to start", install, test, typecheck and verify resolved to the pnpm scripts, and two deviations (no `lint` script; `format` runs `prettier --write`).
  - `dipo ideas` printed 10 ideas, all rejected by the audit, each with its reason (mostly "Fails rule 2": the finding is not on the base branch).
  - `dipo gate TALK-9` printed one line per failed rule (`R01a: status is Done; only Refined stories can be made Ready`, then `R09` per checked criterion) in about half a second. All eight TALK stories in `backlog/tasks/` are Done, so no Refined story exists to show a pass.
- The presentations office was opened in dipo on 2026-12-11; TALK-1 to TALK-9 had developer runs from 12-11 to 12-13, for example TALK-8 on Sonnet, 65 minutes, parked `worker-failed` once, $1.34. The office's retained usage is $15.16 (sources 20, 23). These are notional dollars: CLI-reported cost on a subscription login, not invoices (source 23). The TUI header and Retro show the same kind of dollars, so the narration should not present them as bills.

### 5. dipo: recording script (about 50 seconds)

Office: `presentations` (this public repository). It shows no private data: the stories are TALK-1 to TALK-9, and `research/private/` is gitignored, so a dipo box never saw it.

Before recording:

- Terminal full screen at 1920x1080, dark theme, font size so the TUI fills about 112x30. Plain prompt (`PS1='$ '`) and a terminal title without user or host name.
- Do Not Disturb on: dipo posts Mac notifications for desk items (source 12).
- Run `dipo desk` once to check that nothing private waits. Do not open the chat (`tab`), a run's prompt view, or `dipo ideas` on screen.
- Record with macOS screen recording (Cmd+Shift+5), no audio track; the narration is spoken live. Export H.264 MP4, 1920x1080.

| Shot | Time      | Command or key                    | What to show                                                            | Dutch line (spoken live)                                                                             |
| ---- | --------- | --------------------------------- | ----------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| 1    | 0:00–0:06 | `dipo desk`                       | "Nothing waits on you."                                                 | "Dit is mijn bureau: alles wat op mij wacht, met het commando erbij. Vandaag: niks."                 |
| 2    | 0:06–0:14 | `dipo gate TALK-9`                | The rule lines appear at once                                           | "De Ready-poort is code, geen model. Deze story is al af, dus hij weigert, en zegt precies waarom."  |
| 3    | 0:14–0:19 | `dipo tui`                        | Opens on the Desk                                                       | "Hetzelfde, maar dan als scherm."                                                                    |
| 4    | 0:19–0:26 | `2`                               | Floor: RUNNING, IN REVIEW, UP NEXT (empty unless a story runs)          | "De vloer: wat het team nu doet, met fase, gezondheid en budget per story."                          |
| 5    | 0:26–0:37 | `3`, then `.`, then `⏎` on TALK-8 | The Done TALK stories, then TALK-8 open: Story line and ticked criteria | "De basis van deze presentatie-repo: stories die dipo bouwde, liet reviewen en mergede."             |
| 6    | 0:37–0:47 | `esc`, `4`, `←→` to "all"         | Retro: merged, spent, why stories parked                                | "Retro: wat het kostte en waarom een story stopte. Daar verbeter ik het proces mee, niet de prompt." |
| 7    | 0:47–0:52 | `?`, then `q q`                   | The keys overlay, then back to the shell                                | "Code doet wat code kan weten. Het model vult de gaten."                                             |

Optional shot 6b (adds about 8 seconds, total under 60): `O`, pick the `dipsaus-orchestrator` office, `4`, `←→` to "all", for the scale of dipo building itself (hundreds of stories). That repository is public too. Check its Desk first.

The closing line paraphrases the README's "Code drives, AI fills the gaps" (source 11) and the vision's "if the orchestrator already knows the answer from the backlog, git or its own state, it must not ask a model" (source 18).

Stills as a fallback, if the video fails or is not made (file names for `assets/`):

1. `dipo-cli-desk-gate.png`: one terminal with shots 1 and 2 (`dipo desk` and `dipo gate TALK-9`).
2. `dipo-tui-floor.png`: shot 4.
3. `dipo-tui-story.png`: shot 5, TALK-8 open.
4. `dipo-tui-retro.png`: shot 6.
5. Optional `dipo-tui-desk-mock.png`: the design mock of a full day on the Desk (`docs/design/tui-v2/screens/01-desk.txt`, or `designs/dipo-ux-spec.html` in a browser), because the live Desk is empty. Caption it "design mock", not a live screen (sources 13, 15).

### 6. Why dipo matters: one slide

The skill era had no state outside the chat: the orchestrator was one Claude session kept alive for 169 hours (couchcade) and 144 hours (cadeauko) (source 19). On 9 Oct the dipo kickoff said: "This project is a software tool, not a skill.md." (source 19). dipo's own run research sums it up: "Text is for intent; code is for limits. Every limit only written down leaked, and every limit coded held." (source 21). An earlier demo of the maintainer mapped the same pains to dipo fixes (source 19).

| Pain (skill era, Sep–Oct)                                                                                                                   | Fix (dipo, in code)                                                                                                                                              | Number that backs it                                                                                                                                                                                                                         |
| ------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Status in chat.** The only way to know what ran was to ask (source 19).                                                                   | **Desk.** One ordered list of what waits on you, each with its command, and a notification (source 12).                                                          | 32 "Status?" or "What is running?" prompts in three hobby repos (source 19). Today `dipo desk`: "Nothing waits on you."                                                                                                                      |
| **Dead worker.** "Background workers can silently die after doing real work but before reporting back" (source 19).                         | **Park with a reason.** Eight reasons, branch and box kept, the rest keeps going (source 12).                                                                    | 80 parks from 11-06 to 12-14, all resolved, 70 by resume; 10 of them `worker-failed` (source 20).                                                                                                                                            |
| **Tokens watched.** Budget was checked by hand and model tiers were rewritten in chat (source 19).                                          | **Budget per story.** Tier S 500k, M 800k, L 2M tokens, plus turn and time caps; a wrap-up at 80%; raised only by a recorded `dipo resume --budget` (source 20). | `/usage` typed 53 times, tiers rewritten 4 times (source 19). In dipo: 19 `budget-exceeded` parks and 23 recorded budget grants (source 20).                                                                                                 |
| **Reviewer you can fake.** A worker wrote a reviewer verdict "before the review gate ran"; the real verdict was a block (source 19).        | **Separate reviewer in its own box.** Read-only, never sees the developer's reasoning; a finding blocks only when its evidence checks out (source 12).           | 231 review verdicts: 197 approved, 34 blocked, 0 overrides (source 20).                                                                                                                                                                      |
| **Git by the model.** Night runs stopped when a permission classifier refused `git push`; two workers fought over one checkout (source 19). | **Git in code.** The box cannot reach the remote; dipo scans each part for secrets and protected files, then commits and pushes (source 12).                     | Two night runs hit a refused `git push` (24/25 Sep, 8/9 Oct) (source 19). Since 10-29, 216 of 294 story commits on `main` were merged by dipo itself, by heuristic (source 20). First merge with no hand step: DIPO-366, 29 Oct (source 22). |

For the slide itself, keep one short line per row (the style guide allows 30 words of body text) and move the numbers to the speaker notes or reveal them one row at a time.

### 7. Media rules for these assets

- Every image and video carries a source and license credit, recorded next to the file in `assets/`, and shown on the slide or on a final credits slide. Use only media whose license allows it; prefer your own. Images must be sharp at 1920x1080 and get a short alt description in the speaker notes. Video stays short, plays without autoplay surprises, and has a fallback (source 24).
- Place: `talks/agentic-engineering-year/assets/`; that folder holds images, video and audio (source 26). It does not exist yet.
- Naming: kebab-case, `<project>-<screen>-<viewport>.<ext>`, as in the lists above (`slaydoku-play-phone.png`, `dipo-tui-retro.png`, `dipo-tui-tour.mp4`).
- Credits: slaydoku screenshots and the share and OG images are the maintainer's own project, MIT (sources 2, 3). The dipo recording and stills are the maintainer's own, dipo is MIT (source 11). Suggested credit line: "Screenshots: Slaydoku, slaydoku.nl, MIT. Recording: dipo, github.com/dipsaus9/dipsaus-orchestrator, MIT. Own work."
- The theme's `media` layout shows an image or video with a caption (source 25). The interview proposes dark mode because the talk shows terminal screens (source 27); the slaydoku screenshots are light (manila background), so they will stand out on a dark slide.

## Open questions for planning

- Who captures the slaydoku screenshots: the assistant on the live site (it must solve a Medium puzzle, hints allowed), or the maintainer?
- A 23-second vertical clip (1080x1920) of slaydoku exists in the maintainer's local slaydoku checkout (`brag.mp4`, untracked, made 2026-10-30). It is own work but not public. Use it as an extra in a phone frame?
- Recording: presentations office only, or also shot 6b in the dipo office for scale?
- Should the recording show a live run? That needs a real story started by the maintainer (not read-only); without it the Floor is empty.
- The gate shot uses a Done story, so it shows refusals. Is that fine, or should a Refined story exist on recording day?
- PostHog player numbers: the repo holds none. Read the dashboard and use one number on stage, or leave numbers out?
- Credits: one `assets/credits.md` table, or one credit file per asset?
- couchcade: one number slide, or leave it out?

## Sources

| #   | Link                                                                                                                                           | Title                                                        | Day read   |
| --- | ---------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ | ---------- |
| 1   | <https://slaydoku.nl>                                                                                                                          | Slaydoku (live site)                                         | 2026-12-15 |
| 2   | <https://github.com/dipsaus9/slaydoku/blob/27244e4cd514ca04d2a66c8c88c86d523628e9e5/README.md>                                                 | Slaydoku README                                              | 2026-12-15 |
| 3   | <https://github.com/dipsaus9/slaydoku/blob/27244e4cd514ca04d2a66c8c88c86d523628e9e5/LICENSE>                                                   | Slaydoku LICENSE                                             | 2026-12-15 |
| 4   | <https://github.com/dipsaus9/slaydoku/blob/27244e4cd514ca04d2a66c8c88c86d523628e9e5/docs/daily-flow.md>                                        | Slaydoku: the daily flow                                     | 2026-12-15 |
| 5   | <https://github.com/dipsaus9/slaydoku/blob/27244e4cd514ca04d2a66c8c88c86d523628e9e5/docs/launch.md>                                            | Slaydoku: launch                                             | 2026-12-15 |
| 6   | <https://github.com/dipsaus9/slaydoku/tree/27244e4cd514ca04d2a66c8c88c86d523628e9e5/src/content>                                               | Slaydoku: themes and schedule (`src/content`)                | 2026-12-15 |
| 7   | <https://github.com/dipsaus9/slaydoku/blob/27244e4cd514ca04d2a66c8c88c86d523628e9e5/public/og-image.png>                                       | Slaydoku share image                                         | 2026-12-15 |
| 8   | <https://github.com/dipsaus9/slaydoku/tree/27244e4cd514ca04d2a66c8c88c86d523628e9e5/docs/design/looks-shots/slay-17.4>                         | Slaydoku: SLAY-17.4 captures                                 | 2026-12-15 |
| 9   | <https://github.com/dipsaus9/Couchcade/blob/32d120e834983adb1b142039fc8db5b4bb0d8379/README.md>                                                | Couchcade README                                             | 2026-12-15 |
| 10  | <https://github.com/dipsaus9/Couchcade/blob/32d120e834983adb1b142039fc8db5b4bb0d8379/docs/CREDITS.md>                                          | Couchcade credits                                            | 2026-12-15 |
| 11  | <https://github.com/dipsaus9/dipsaus-orchestrator/blob/50dcab2fa639516e8f7aae2ddd9416ae187c3071/README.md>                                     | dipsaus-orchestrator README                                  | 2026-12-15 |
| 12  | <https://github.com/dipsaus9/dipsaus-orchestrator/blob/50dcab2fa639516e8f7aae2ddd9416ae187c3071/docs/how-dipo-works.md>                        | How dipo works                                               | 2026-12-15 |
| 13  | <https://github.com/dipsaus9/dipsaus-orchestrator/blob/50dcab2fa639516e8f7aae2ddd9416ae187c3071/docs/design/tui-v2/README.md>                  | dipo TUI v2: design handoff                                  | 2026-12-15 |
| 14  | <https://github.com/dipsaus9/dipsaus-orchestrator/blob/50dcab2fa639516e8f7aae2ddd9416ae187c3071/docs/design/tui-v2/keymap.json>                | dipo TUI v2 keymap                                           | 2026-12-15 |
| 15  | <https://github.com/dipsaus9/dipsaus-orchestrator/tree/50dcab2fa639516e8f7aae2ddd9416ae187c3071/docs/design/tui-v2/screens>                    | dipo TUI v2 screen mocks                                     | 2026-12-15 |
| 16  | <https://github.com/dipsaus9/dipsaus-orchestrator/blob/50dcab2fa639516e8f7aae2ddd9416ae187c3071/docs/design/chat-cli/screens/02-chat-card.txt> | dipo chat: an answer with an action card                     | 2026-12-15 |
| 17  | <https://github.com/dipsaus9/dipsaus-orchestrator/blob/907d7a18ef98/packages/cli/src/index.ts>                                                 | dipo CLI and its help text (`dipo --help`, `dipo --version`) | 2026-12-15 |
| 18  | <https://github.com/dipsaus9/dipsaus-orchestrator/blob/50dcab2fa639516e8f7aae2ddd9416ae187c3071/docs/vision.md>                                | dipo vision                                                  | 2026-12-15 |
| 19  | `private/sources/hobby-projects.md`                                                                                                            | Private source digest: hobby projects run by agents          | 2026-12-15 |
| 20  | `private/sources/dipsaus-orchestrator.md`                                                                                                      | Private source digest: dipsaus-orchestrator                  | 2026-12-15 |
| 21  | <https://github.com/dipsaus9/dipsaus-orchestrator/blob/50dcab2fa639516e8f7aae2ddd9416ae187c3071/docs/research/2026-10-20-dipo-run-gaps.md>     | What dipo's own runs teach us                                | 2026-12-15 |
| 22  | `private/sources/dipo-october-db.md`                                                                                                           | Private source digest: dipo's October data                   | 2026-12-15 |
| 23  | `private/sources/fact-check.md`                                                                                                                | Private source digest: fact-check                            | 2026-12-15 |
| 24  | [docs/style/guide.md](../../../docs/style/guide.md)                                                                                            | Style guide                                                  | 2026-12-15 |
| 25  | [packages/slidev-theme/README.md](../../../packages/slidev-theme/README.md)                                                                    | Shared Slidev theme                                          | 2026-12-15 |
| 26  | [talks/README.md](../../README.md)                                                                                                             | Talks folder                                                 | 2026-12-15 |
| 27  | [interview.md](interview.md)                                                                                                                   | Interview: You can't put a career in a SKILL.md              | 2026-12-15 |
