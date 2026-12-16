# 0004 Slidev theme

## Status

Accepted

## Context

[0002](0002-slide-framework.md) chose Slidev, where a theme is a package. The style guide sets rules (two modes, WCAG AA, a 24px floor, five layouts, three transitions up to 400 ms) but no colors or fonts. The spike tokens named Inter and JetBrains Mono, yet no deck loaded font files. On 2026-12-11 the maintainer chose Inter for text, JetBrains Mono for code, and a neutral palette with one accent per mode that a talk may override. Talks run locally, so nothing may load from the web.

## Decision

One Slidev theme package for every talk: local Inter and JetBrains Mono, a neutral dark and light palette with one overridable accent, a 1920 wide canvas, transitions none, fade and slide up to 400 ms.

- Package: `packages/slidev-theme`, named `@presentations/slidev-theme-base` (Slidev requires the `slidev-theme-` prefix). Its `package.json` sets `slidev.colorSchema` to `both` and `slidev.defaults.transition` to `fade`.
- Fonts: Inter (text) and JetBrains Mono (code) from the `@fontsource` packages, imported in the theme styles. Each deck sets `fonts` with provider `none`, sans `Inter` and mono `JetBrains Mono`.
- Palette rule: colors are CSS custom properties for dark and light. A talk overrides `--color-accent` alone. Every text and background pair, syntax colors included, is at least 4.5:1 (3:1 for large text) in both modes, and the theme README lists each measured ratio.
- Canvas: each deck sets `canvasWidth: 1920`, so theme sizes are real pixels at 1920x1080. No text style is below 24px.
- Layouts: title, statement, bullets, code, media and split.
- Transitions: only none, fade and slide, each at most 400 ms. Slidev's others cannot be removed, only left undocumented.

## Consequences

- `canvasWidth` and `fonts` live in each deck's headmatter, not the theme, because Slidev's theme guide does not confirm they work from `slidev.defaults`. A talk that drops them loses the 24px scale and the local fonts. The theme README lists them as required; a later new-talk command writes them.
- A talk that overrides `--color-accent` must keep the contrast ratios itself.
- `spikes/` is removed. Code zoom and media components come in later stories.

## Amendments

- 2026-12-15: a sixth layout, `split`, for the maintainer's own slide style: text on the left, an image on the right behind a slanted edge, and an optional logo bottom-left. Underlined words mark the key word of a title, in the accent color. Both came from the maintainer's earlier Divotion talks; the Divotion house style itself is not part of the theme.
- 2026-12-15: titles use the text color instead of the accent, after the maintainer found blue titles on the dark blue background hard to read ("blue on blue is not really accessible"), even at 8.33:1. Code lines outside a highlight step use the muted color instead of 30% opacity, which measured 2.38:1.
- 2026-12-15: the muted color made dimmed code lines almost as bright as the lit ones, so a highlight step read as "the colors went away" rather than as focus. Dimmed lines now use their own token, `--color-code-dim` (5.12:1 dark, 4.97:1 light), and the lit lines get an accent bar at the left edge while other lines are dimmed.
- 2026-12-15: a paragraph under a statement, and the paragraph right under a split title, is a subtitle (`--size-subtitle`, 56px, regular, muted) instead of a second title-sized line. The maintainer found the bold second line unclear; their earlier decks use a smaller regular subtitle.
