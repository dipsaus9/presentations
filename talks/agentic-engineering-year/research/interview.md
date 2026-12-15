# Interview: You can't put a career in a SKILL.md

Held by the assistant with the maintainer, one round at a time, from 2026-12-14. Built from [the interview template](../../../docs/templates/interview.md). Before the interview, raw sources were gathered into `research/private/sources/`. That folder is gitignored because it holds chat history, unpublished drafts and run data; this file only cites it.

The talk is given for the first time on Wednesday 2026-12-16 and will be given again later.

## Round 1: Goal and key message

Questions:

- What should the audience know, feel or do after the talk?
- If they remember one sentence, which is it?

Answers:

- Title: "You can't put a career in a SKILL.md" (confirmed 2026-12-14; first chosen 2026-12-02).
- Goal: the audience leaves with insight into how AI work can be improved.
- Key message: open. Candidate from the abstract: "Een junior developer wordt niet beter van meer documentatie, maar van de manier waarop je met hem werkt."
- Abstract (Dutch, as approved by the maintainer on 2026-12-14):

  > Weet jij of jouw skill werkt? Of voelt het alleen zo? En weet je zeker dat Claude doet wat je vraagt, en niet stiekem iets anders? AI leerde code schrijven van iedereen, dus wat eruit komt is het gemiddelde. Het schrijft snel en twijfelt nooit, maar eigenlijk is het een junior developer. Ik wilde weten of ik die junior mijn standaard kon meegeven, en of dat aantoonbaar iets deed. Wat begon als één skill, groeide uit tot een eigen orchestrator.
  >
  > In deze sessie kijken we onder de motorkap: wat gaat er naar een Claude-sessie, wat staat er in de logs, en waar ging het mis? En hoe kom je weg van eindeloos prompts bijschaven? Spoiler: een junior developer wordt niet beter van meer documentatie, maar van de manier waarop je met hem werkt. Die ervaring heb jij al.

- Research approach (decided 2026-12-14): the assistant writes research notes from the private sources on the maintainer's machine, keeping only what may be public. The researcher story in dipo covers public research only, because a dipo box sees only committed files.

## Round 2: Audience and language

Questions:

- Who is in the room, and what do they already know?
- In which language is the talk given, and the slides written?

Answers:

- Audience profile: `technical-en`. First audience: Divotion developers (frontend, React), with mixed experience of Claude Code and AI agents. The mix was proposed by the assistant and not yet confirmed; later audiences are open.
- Language: slides in English, talk spoken in Dutch for now. The deck must be easy to give in English later (decided 2026-12-14).

## Round 3: Length and venue

Questions:

- How many minutes, including questions?
- Which event, room and screen setup?

Answers:

- Duration: about 30 minutes, not strict for now (2026-12-14).
- Venue: open. First delivery is at Divotion; room, screen and setup are not yet known. Planning assumes 16:9 at 1920x1080.
- Speaker notes language (follows from Round 2): open. The assistant recommends English notes, so an English talk costs nothing extra.

## Round 4: Main points

Questions:

- Which three to five points carry the talk, in order?

Answers:

- Structure (decided 2026-12-14): not chronological. The talk is built from known issues of AI work. For each issue: how the maintainer discovered it, how the maintainer avoided it or tried to, the lesson, and what the audience may run into themselves. It should be fun to listen to. A chronological five-point proposal was rejected as "a literal process".
- Practical explainers (2026-12-15): besides the stories, the talk explains how AI works with agents: what an agent is, how a skill works, why a skill always comes later in the process than the system prompt, and why it matters to validate, test and document the process. Fun and entertaining, but practical.
- Analogy (2026-12-15): a restaurant kitchen with a temp cook ("invalkok"), running through the whole talk. In the maintainer's words: the cook does not know how you make the recipe. He can follow instructions, but maybe the instructions are not specified precisely enough, and then the cook fills them in his own way to reach the same result. You, as head chef, are responsible for the dish, so tasting is very important. But when you have to make 300 dishes, that suddenly gets a lot harder.
- Personal hook (2026-12-15): the maintainer used to work in a kitchen as an assistant cook ("hulpkok"). The analogy is introduced through that experience, not as an invented picture. Details (2026-12-15):
  - Where: a kitchen at a sauna, at age 18.
  - How recipes were learned: on paper, and someone showed how it was done.
  - A real moment of filling in an unclear instruction: not remembered. The maintainer allows an invented example here; the plan must mark it as illustrative, not as a memory.
  - Tasting: not important as a detail; the principle counts.
  - Busy evenings: the busier, the harder.
- Defaults taken by the assistant while these were not answered, open to change: three acts (temp cook → head chef → 300 dishes); adjusted mapping (CLAUDE.md = note handed over at the start of the shift, skill = recipe card, hook = lock on the cold room); slaydoku as screenshots with live as an extra; dipo as a recording made by the maintainer from a script by the assistant.
- Mapping proposed by the assistant: agent = the cook working a ticket with tools until he thinks it is done; system prompt = the chain's house rules on the wall; CLAUDE.md = your kitchen rules; skill = a recipe card the cook sees only in the index and pulls when an order asks for it; context window = the worktop, wiped after every shift; reviewer = the chef at the pass; validating = a critic who eats ten times; process = mise en place, the brigade, the ticket rail.
- Entertainment and information in equal parts (2026-12-15).
- Show real results (2026-12-15): what slaydoku finally looks like, what dipo looks like now, and why dipo matters. So dipo is part of the talk's content, even though dipo is not used to build the talk.
- Way of working (2026-12-15): dipo is not used to build this talk. Research, planning and slides are built in the Claude CLI session with the maintainer.
- Point 1, hook: "Weet jij of jouw skill werkt?" The evals stayed green with an empty SKILL.md. The maintainer was once a kitchen assistant at 18.
- Point 2, act 1, the temp cook: what an agent is, what goes into the context and in what order, why a skill comes later than the system prompt. Issues: guessing instead of asking, ignoring rules, forgetting. Paper and showing: one worked example beat every abstract rule.
- Point 3, act 2, you are the head chef: validate and test. Issues: it feels like it works, the cook approves his own plate, your taster lies too.
- Point 4, act 3, 300 dishes: tasting every plate does not scale, so write the process down (roles, a reviewer at the pass, permission to stop). Issue: it keeps adding. Results: slaydoku and dipo, and why dipo matters.
- Point 5, close: you can't put a career in a recipe card. Key message candidate from the abstract.
- Status: proposed by the assistant on 2026-12-15 from the maintainer's direction; the maintainer has not yet confirmed the three acts.

## Round 5: Known sources and people

Questions:

- Which articles, books, talks or repositories should we use?
- Which people should we mention or consult?

Answers:

- Sources: the maintainer's own repos (dipsaus-ai, the hobby repos, dipsaus-orchestrator), the blog series, Anthropic's docs ([knowledge note](../../../knowledge/how-claude-code-agents-work.md)) and the JetBrains Caveman measurement. Proposed by the assistant; the maintainer named no others.
- People: none to name for now (2026-12-15).

## Round 6: Demos, live coding and code examples

Questions:

- Is there a demo or live coding? What can go wrong, and what is the fallback?
- Which code examples must be shown?

Answers:

- Demos: show real results (see Round 4): slaydoku as it looks now (screenshots, live only as an extra) and dipo as it looks now (a short recording made by the maintainer from the assistant's script). Defaults, open to change.
- Live coding: none planned.
- Code examples: open. Candidates from research: a SKILL.md frontmatter, the eval answer key, a hook that blocks a tool call.

## Round 7: Images, video and audio

Questions:

- Which images, video or audio clips exist, and which must be made?
- Who owns them, and may we use them?

Answers:

- Images: slaydoku screenshots (the assistant can capture them from the public site); dipo design screens exist as text in the dipo repo.
- Video: the dipo recording (to be made by the maintainer).
- Audio: none.

## Round 8: Mode and token overrides

Questions:

- Dark or light mode?
- Should any theme token (color, font, spacing) differ from the shared theme?

Answers:

- Mode: open. The assistant proposes dark, because the talk shows terminal screens (dipo TUI) and code.
- Token overrides: none for now.

## Round 9: Deadline and PDF

Questions:

- When is the talk, and when must the slides be ready?
- Is a PDF export needed?

Answers:

- Deadline: first delivery Wednesday 2026-12-16; the talk will be given again later.
- PDF needed: no, only the presentation for now (2026-12-15).
