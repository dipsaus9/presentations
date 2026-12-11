# 0003 Style guide and audience profiles

## Status

Accepted

## Context

Every talk should meet the same quality bar. Audiences differ: technical or managers, English or Dutch. Reusable profiles let a talk reuse rules already written down.

## Decision

- One strict base guide in `docs/style/guide.md`: one idea per slide, at most 30 words of body text, at most 6 bullets, at most 15 visible code lines; the rest goes in speaker notes.
- Two modes, dark and light. The theme provides both; each talk picks one.
- A readability floor in both modes: WCAG AA contrast (4.5:1 normal text, 3:1 large text) and no text under 24px at 1920x1080.
- Audience profiles in `docs/style/profiles/`, each with YAML frontmatter holding `id`, `language`, `maxWords`, `maxBullets`, `maxCodeLines`, `liveCoding` and `codeCaption`. A later style check applies the limits of the profile a talk names.
- Per-profile limits: a profile may only tighten the base limits, never loosen them, and cannot change the floor.
  - technical-en: base limits, live coding allowed.
  - manager-en: at most 8 code lines, no live coding, every code block captioned.
  - manager-nl: the same as manager-en, in Dutch; a fixed list of English technical terms stays English.
- The guide sets rules, not colors or fonts; the theme picks those after the framework is chosen.

## Consequences

- A new talk names a profile and gets its limits without new rules.
- A new audience is a new profile file, not a change to the base guide.
- The limits are checkable, so a style check can enforce them later.
