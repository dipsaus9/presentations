<!--
  How the exam measured the skill: an A/B. The same fixtures go to two arms, five times
  each: the skill, and a neutral prompt with the same format and rule ids but none of the
  criteria. Source: dipsaus-ai tests/eval/README.md.
-->
<template>
  <div class="measure">
    <div class="arm skill">
      <strong>With my skill</strong>
      <span class="runs">every fixture × 5</span>
    </div>
    <span class="vs">vs</span>
    <div class="arm">
      <strong>Without my skill</strong>
      <span class="runs">every fixture × 5</span>
    </div>
  </div>
</template>

<style scoped>
.measure {
  margin-top: 64px;
  display: flex;
  align-items: center;
  gap: 40px;
}
.arm {
  width: 620px;
  height: 260px;
  box-sizing: border-box;
  border: 3px solid var(--color-muted);
  border-radius: 20px;
  background: var(--color-code-bg);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 16px;
}
.arm strong {
  font-size: 48px;
  color: var(--color-fg);
}
.runs {
  font-family: var(--font-mono);
  font-size: 32px;
  color: var(--color-muted);
}
.skill {
  border-color: var(--color-accent);
}
.vs {
  font-size: 40px;
  font-weight: 700;
  color: var(--color-muted);
}
</style>
