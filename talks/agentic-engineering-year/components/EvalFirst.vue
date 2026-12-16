<!--
  Anthropic's evaluation-driven development for skills (Skill authoring best practices,
  "Build evaluations first"), in kitchen words. Three of the five steps happen before a
  word of the skill is written; the maintainer started at step four.
-->
<script setup lang="ts">
const steps = [
  { n: 1, title: "Cook without a card", term: "run without the skill" },
  { n: 2, title: "Pick three dishes that fail", term: "three test scenarios" },
  { n: 3, title: "Taste them as they are", term: "the baseline" },
  { n: 4, title: "Write only what fixes them", term: "minimal instructions" },
  { n: 5, title: "Cook again and compare", term: "iterate" },
];
</script>

<template>
  <div
    class="eval"
    role="img"
    aria-label="Anthropic's five steps: run the agent without the skill, write three test scenarios for what fails, measure a baseline, then write minimal instructions, then iterate against the baseline. The first three steps come before writing the skill. I started at step four."
  >
    <div v-click="2" class="before">
      <span>Before you write a word</span>
    </div>
    <div class="row">
      <div
        v-for="s in steps"
        :key="s.n"
        v-click="1"
        class="step"
        :class="{ start: s.n === 4 }"
      >
        <span class="n">{{ s.n }}</span>
        <strong>{{ s.title }}</strong>
        <span class="term">{{ s.term }}</span>
      </div>
    </div>
    <div v-click="3" class="me">
      <span class="arrow" aria-hidden="true">↑</span>
      I started here
    </div>
  </div>
</template>

<style scoped>
.eval {
  position: relative;
  width: 1664px;
  margin-top: 40px;
}
.before {
  width: calc(3 * 316px + 2 * 21px);
  height: 56px;
  margin-bottom: 16px;
  box-sizing: border-box;
  border: 3px solid var(--color-muted);
  border-bottom: none;
  border-radius: 14px 14px 0 0;
  display: flex;
  justify-content: center;
}
.before span {
  margin-top: -22px;
  height: fit-content;
  padding: 0 16px;
  background: var(--color-bg);
  font-size: 28px;
  font-weight: 700;
  color: var(--color-fg);
}
.row {
  display: grid;
  grid-template-columns: repeat(5, 316px);
  gap: 21px;
}
.step {
  height: 230px;
  box-sizing: border-box;
  padding: 22px 24px;
  border: 3px solid var(--color-muted);
  border-radius: 16px;
  background: var(--color-code-bg);
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.n {
  font-family: var(--font-mono);
  font-size: 28px;
  font-weight: 700;
  color: var(--color-muted);
}
.step strong {
  font-size: 32px;
  line-height: 1.2;
  color: var(--color-fg);
}
.term {
  margin-top: auto;
  font-size: 24px;
  color: var(--color-muted);
}
.eval:has(.me:not(.slidev-vclick-hidden)) .start {
  border-color: var(--color-accent);
}
.me {
  margin-top: 16px;
  margin-left: calc(3 * 316px + 3 * 21px);
  width: 316px;
  text-align: center;
  font-size: 30px;
  font-weight: 700;
  color: var(--color-accent);
}
.arrow {
  display: block;
  font-size: 40px;
  line-height: 1;
}
</style>
