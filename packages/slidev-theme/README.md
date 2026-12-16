# @presentations/slidev-theme-base

The shared Slidev theme for every talk. It gives the layouts, the dark and light colors, the local fonts and the allowed transitions of [the style guide](../../docs/style/guide.md). Decisions: [0004](../../docs/decisions/0004-slidev-theme.md).

## Use

A talk is a workspace package in `talks/<slug>/` that depends on `@presentations/slidev-theme-base` and sets `theme: "@presentations/slidev-theme-base"` in its headmatter. Run the preview deck from the repository root with `pnpm theme:preview`; it shows every layout, and the dark and light toggle of Slidev switches the mode.

## Required headmatter

Every talk sets this headmatter. Without it the type scale below is not in real pixels and the fonts are not loaded from the local files.

```yaml
canvasWidth: 1920
fonts:
  provider: none
  sans: Inter
  mono: JetBrains Mono
```

A talk also sets `colorSchema: dark` or `colorSchema: light` (the guide says each talk picks one mode). The preview deck leaves it unset so both modes can be toggled.

## Fonts

Inter (text) and JetBrains Mono (code), weights 400 and 700, are imported from the installed `@fontsource/inter` and `@fontsource/jetbrains-mono` packages in `styles/index.css`. Nothing loads from the web.

## Colors

Colors are CSS custom properties in `styles/tokens.css`: light on `:root`, dark on `html.dark`. A talk changes the accent by overriding `--color-accent` alone, in its own `style.css`, and must keep the ratios below for its own value (accent on background and on code background, at least 4.5:1).

```css
:root {
  --color-accent: #0369a1;
}
html.dark {
  --color-accent: #38bdf8;
}
```

### Contrast ratios

Measured with the WCAG 2.x relative luminance formula. Every pair is at least 4.5:1, so each also holds for large text.

Dark mode:

| Text                | On                        | Ratio |
| ------------------- | ------------------------- | ----- |
| Text `#f1f5f9`      | Background `#0f172a`      | 16.30 |
| Muted `#cbd5e1`     | Background `#0f172a`      | 12.02 |
| Accent `#38bdf8`    | Background `#0f172a`      | 8.33  |
| Accent `#38bdf8`    | Code background `#1e293b` | 6.83  |
| Muted `#cbd5e1`     | Code background `#1e293b` | 9.85  |
| Code dim `#8b9ab0`  | Code background `#1e293b` | 5.12  |
| Code text `#e2e8f0` | Code background `#1e293b` | 11.87 |
| Keyword `#c4b5fd`   | Code background `#1e293b` | 7.92  |
| String `#86efac`    | Code background `#1e293b` | 10.42 |
| Number `#fdba74`    | Code background `#1e293b` | 8.67  |
| Function `#7dd3fc`  | Code background `#1e293b` | 8.77  |
| Type `#fde68a`      | Code background `#1e293b` | 11.75 |
| Comment `#a5b4c8`   | Code background `#1e293b` | 6.94  |

Light mode:

| Text                | On                        | Ratio |
| ------------------- | ------------------------- | ----- |
| Text `#0f172a`      | Background `#ffffff`      | 17.85 |
| Muted `#475569`     | Background `#ffffff`      | 7.58  |
| Accent `#0369a1`    | Background `#ffffff`      | 5.93  |
| Accent `#0369a1`    | Code background `#f1f5f9` | 5.42  |
| Muted `#475569`     | Code background `#f1f5f9` | 6.92  |
| Code dim `#5b6b80`  | Code background `#f1f5f9` | 4.97  |
| Code text `#0f172a` | Code background `#f1f5f9` | 16.30 |
| Keyword `#6d28d9`   | Code background `#f1f5f9` | 6.49  |
| String `#166534`    | Code background `#f1f5f9` | 6.51  |
| Number `#9a3412`    | Code background `#f1f5f9` | 6.67  |
| Function `#0369a1`  | Code background `#f1f5f9` | 5.42  |
| Type `#854d0e`      | Code background `#f1f5f9` | 6.25  |
| Comment `#475569`   | Code background `#f1f5f9` | 6.92  |

Syntax colors reach the code through `setup/shiki.ts`, which maps the token scopes to the `--color-syntax-*` properties, so one Shiki theme serves both modes.

## Type scale

In px on the 1920 wide canvas (`styles/tokens.css`): title 96, heading 72, body 40, code 28, captions and labels 24. 24px is the floor of the guide; no style of the theme is smaller. Captions and labels use `small`, `figcaption` or the `caption` and `label` classes.

## Layouts

Set with `layout:` in a slide's frontmatter.

- `title`: the talk title and a subtitle, centered vertically.
- `statement`: one big sentence. A paragraph under it is a subtitle: `--size-subtitle` (56px), regular, in the muted color. A second line that must land as hard as the first is an `##`.
- `bullets`: a heading and at most six bullets.
- `code`: a heading and a code block, with highlight steps.
- `media`: an image or video with a caption.
- `split`: a heading and short text on the left, an image on the right behind a slanted edge. Frontmatter: `image` (path) and `imageAlt` (required with an image), `logo` (optional path, shown bottom-left). The paragraph right under the heading is a subtitle, styled as in `statement`.

Wrap the key word of a title in `<u>` to underline it in the accent color.

Titles use the text color, never the accent, so a title never sits on a background of the same hue. The accent marks underlines, bullet markers and links. In a code block with highlight steps, the lines outside the current step turn a dim color, `--color-code-dim` (5.12:1 dark, 4.97:1 light), instead of Slidev's 30% opacity, which fell below 4.5:1. The lit lines keep their syntax colors and get a bar in the accent color at the left edge, only while other lines are dimmed.

## Transitions

Only these are documented, per the Motion section of the guide:

- `none`
- `fade` (the default, set in `package.json`)
- `slide` (`slide-left` or `slide-right`)

Each lasts 0.4 s (400 ms), set through `--slidev-transition-duration`. Do not use other Slidev transitions or change the duration.
