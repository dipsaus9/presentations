<!--
  Three kinds of rule, from the A/B (dipsaus-ai tests/eval/README.md, 3 August): the skill
  helps where the model did not know the rule, adds nothing where it already did, and
  cannot help where the deciding fact is not in the code. One tile per click.
-->
<script setup lang="ts">
const tiles = [
  {
    kind: "New to the cook",
    rule: "Compound components",
    value: "20/25",
    note: "with the skill",
    helps: true,
  },
  {
    kind: "Already known",
    rule: "Derived state",
    value: "5/5",
    note: "with and without",
    helps: false,
  },
  {
    kind: "Not in the code",
    rule: "Colocation",
    value: "2/5",
    note: "with and without",
    helps: false,
  },
];
</script>

<template>
  <div class="verdict">
    <section
      v-for="(t, i) in tiles"
      :key="t.rule"
      v-click="i + 1"
      class="tile"
      :class="{ helps: t.helps }"
      :aria-label="`${t.kind}: ${t.rule}, ${t.value} ${t.note}`"
    >
      <p class="kind">{{ t.kind }}</p>
      <p class="rule">{{ t.rule }}</p>
      <p class="value">{{ t.value }}</p>
      <p class="note">{{ t.note }}</p>
    </section>
  </div>
</template>

<style scoped>
.verdict {
  margin-top: 48px;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 40px;
  width: 1664px;
}
.tile {
  box-sizing: border-box;
  height: 440px;
  padding: 36px;
  border: 3px solid var(--color-muted);
  border-radius: 20px;
  background: var(--color-code-bg);
  display: flex;
  flex-direction: column;
}
.tile p {
  margin: 0;
}
.kind {
  font-size: 40px;
  font-weight: 700;
  color: var(--color-fg);
}
.rule {
  margin-top: 8px !important;
  font-size: 30px;
  color: var(--color-muted);
}
.value {
  margin-top: auto !important;
  font-size: 120px;
  font-weight: 700;
  line-height: 1;
  color: var(--color-fg);
}
.note {
  margin-top: 12px !important;
  font-size: 28px;
  color: var(--color-muted);
}
.helps {
  border-color: var(--color-accent);
}
.helps .value {
  color: var(--color-accent);
}
</style>
