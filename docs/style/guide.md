# Style guide

The base rules for every talk. Each talk also names one audience profile from `docs/style/profiles/`. A profile may only tighten the base limits, never loosen them. The guide sets rules, not concrete colors or fonts; the theme picks those.

## Content

- One idea per slide.
- At most 30 words of body text per slide.
- At most 6 bullets per slide.
- Everything else goes in the speaker notes.
- A slide title states the idea; it is not counted as body text.

## Layout

- One focal point per slide; leave empty space around it.
- Align elements to a shared grid and keep margins equal on all slides.
- Keep text away from the slide edges so a projector does not crop it.
- Reuse the same few layouts (title, statement, bullets, code, media, split) across the talk.

## Typography

- No text under 24px at 1920x1080. This holds for body text, captions, code and labels.
- Use at most two typefaces: one for text, one monospace for code.
- Use a clear size step between title and body.
- Do not use all caps or italics for long text.

## Color

Each talk picks one mode: dark or light. The theme provides both. The same floor applies in both modes:

- WCAG AA contrast: at least 4.5:1 for normal text and at least 3:1 for large text.
- The ratio holds for text on images and for code syntax colors too.
- Color never carries meaning alone; pair it with a shape, label or position.
- Use few colors: one accent beside the neutral background and text colors.

## Code

- At most 15 visible code lines per slide.
- Longer code uses highlight steps (show it in stages) or zoom on the part that matters.
- Use a monospace font of at least 24px; do not shrink code to make it fit.
- Show only the lines that carry the idea. Put the full listing in the speaker notes or a linked file.

## Media

- Images, video and audio clips each carry a source and license credit.
- Record the credit next to the file in `assets/` and show it on the slide or in a final credits slide.
- Use only media whose license allows the use. Prefer your own or openly licensed material.
- Images must be sharp at 1920x1080. Give each a short alt description in the speaker notes.
- Video and audio clips stay short, play without autoplay surprises, and have a plan if playback fails.

## Motion

- Allowed slide transitions: none, fade and slide (horizontal move).
- The maximum duration of a transition is 400 ms.
- No other transitions, and no looping or decorative animation.
- Build steps (reveal of bullets or code highlights) appear at once or fade within the same 400 ms limit.

## Speaker notes

- Everything that does not fit the content limits goes here: detail, numbers, sources, the full code.
- Write what you will say, in the language of the talk.
- Include media credits' details and alt descriptions for images.
- Note timing per slide where it matters.

## Profiles

A profile fixes limits for an audience in its frontmatter: `maxWords`, `maxBullets`, `maxCodeLines`, `liveCoding` and `codeCaption`. A profile may only tighten the base limits (30 words, 6 bullets, 15 code lines), never loosen them. The readability floor (contrast and 24px) cannot be changed by a profile. A later style check applies the limits of the profile a talk names.
