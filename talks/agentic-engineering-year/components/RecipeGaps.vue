<!--
  What a skill cannot carry, and what the cook does without it. Each row: the missing
  piece in kitchen words, then the behaviour it causes, with the evidence from the exam.
  One row per click.
-->
<script setup lang="ts">
const rows = [
  {
    missing: "Who eats it",
    term: "context the code doesn't show",
    does: "guesses who else uses the code",
    proof: "colocation: 2 of 5, with or without the skill",
  },
  {
    missing: "Why this dish",
    term: "the intent behind the rule",
    does: "follows the rule, not the reason",
    proof: "the panel: same soup, moved bowl",
  },
  {
    missing: "When to ask the chef",
    term: "a recipe can't answer questions",
    does: "guesses and keeps cooking",
    proof: "nobody stops to check with you",
  },
];
</script>

<template>
  <div class="gaps">
    <div class="head" aria-hidden="true">
      <span>Missing from the recipe</span>
      <span />
      <span>So the cook</span>
    </div>
    <div v-for="(r, i) in rows" :key="r.missing" v-click="i + 1" class="row">
      <div class="missing">
        <strong>{{ r.missing }}</strong>
        <span>{{ r.term }}</span>
      </div>
      <span class="arrow" aria-hidden="true">→</span>
      <div class="does">
        <strong>{{ r.does }}</strong>
        <span>{{ r.proof }}</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.gaps {
  width: 1664px;
  margin-top: 32px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.head,
.row {
  display: grid;
  grid-template-columns: 1fr 80px 1fr;
  align-items: center;
}
.head span {
  font-size: 24px;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--color-muted);
}
.missing,
.does {
  box-sizing: border-box;
  height: 140px;
  padding: 0 28px;
  border: 3px solid var(--color-muted);
  border-radius: 16px;
  background: var(--color-code-bg);
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 6px;
}
.does {
  border-color: var(--color-accent);
}
.row strong {
  font-size: 34px;
  color: var(--color-fg);
}
.row span {
  font-size: 24px;
  color: var(--color-muted);
}
.arrow {
  text-align: center;
  font-size: 44px !important;
  color: var(--color-muted);
}
</style>
