---
theme: ./
title: Theme preview
canvasWidth: 1920
fonts:
  provider: none
  sans: Inter
  mono: JetBrains Mono
layout: title
---

# Theme preview

The five layouts of the shared theme

---
layout: statement
transition: slide-left
---

# One idea per slide

---
layout: default
---

# Slidev's default layout

A short slide: the background still fills it

---
layout: bullets
transition: none
---

# Bullets

- At most six bullets
- Body text is 40px Inter
- Everything else goes in the speaker notes

<small>A caption or label is 24px, the smallest text.</small>

---
layout: code
---

# Code

```ts {1-3|5-8}
type Item = { name: string; price: number }

const cart: Item[] = [{ name: "pen", price: 1.5 }]

function total(items: Item[]): number {
  // Sum the prices
  return items.reduce((sum, i) => sum + i.price, 0)
}
```

---
layout: media
---

<img src="/photo.svg" alt="A placeholder photo" />

<span class="caption">Caption with source and license credit</span>

---
layout: split
image: /photo.svg
imageAlt: A placeholder photo
---

# Text left, <u>image</u> right

- At most three short bullets
- The image sits behind a slanted edge
