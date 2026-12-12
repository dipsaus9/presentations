---
theme: default
title: Framework spike
transition: slide-left
colorSchema: dark
mdc: true
---

# Framework spike

Slidev demo deck, styled from shared tokens

---

# Code: three ranges, then zoom

<div class="zoom" :class="{ on: $clicks >= 4 }">

```ts {1-7|9-14|16-21}
type Item = { name: string; price: number; qty: number };

function total(items: Item[]): number {
  let sum = 0;
  for (const i of items) sum += i.price * i.qty;
  return sum;
}

function format(n: number): string {
  return new Intl.NumberFormat("en", {
    style: "currency",
    currency: "EUR",
  }).format(n);
}

const cart: Item[] = [
  { name: "pen", price: 1.5, qty: 4 },
  { name: "book", price: 12, qty: 1 },
];
console.log(format(total(cart)));
```

</div>

<span v-click="4" />

---

# Code transition

````md magic-move {lines:true}
```ts
function total(items: Item[]): number {
  let sum = 0;
  for (const i of items) sum += i.price * i.qty;
  return sum;
}
```

```ts
function total(items: Item[], tax = 0): number {
  let sum = 0;
  for (const i of items) sum += i.price * i.qty;
  return sum * (1 + tax);
}
```
````

---

# Live coding

```ts {monaco-run} {autorun:false, height:'200px'}
const items = [1, 2, 3];
console.log(items.map((x) => x * 2));
```

---

# Media

<div class="grid grid-cols-2 gap-8">
<div>

Audio

<audio id="aud" src="/clip.mp3" controls />
<button onclick="document.getElementById('aud').play()">▶ play audio</button>

</div>
<div>

Video

<video id="vid" src="/clip.webm" width="400" />
<button onclick="document.getElementById('vid').play()">▶ play video</button>

</div>
</div>

---

layout: image
image: /photo.svg
---

<div class="caption">A full-bleed image with its caption</div>

---

transition: fade
---

# Thank you

Closing slide with a different transition
