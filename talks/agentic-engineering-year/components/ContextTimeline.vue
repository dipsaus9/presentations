<!--
  What reaches the cook, as a shift on a timeline: what is there before the shift,
  then the ticket, then what arrives mid-shift. Order from Claude Code's context-window docs.
-->
<template>
  <div
    class="timeline"
    role="img"
    aria-label="Before the shift: house rules, tools, recipe index and the chef's note. Then your ticket. Mid-shift: the recipe card, only when pulled, and the results on the worktop."
  >
    <section v-click="1" class="column" style="width: 640px">
      <h3>Before the shift</h3>
      <div class="card">
        <strong>House rules on the wall</strong><span>system prompt</span>
      </div>
      <div class="card"><strong>Knives and pans</strong><span>tools</span></div>
      <div class="card">
        <strong>The recipe index</strong><span>skill names</span>
      </div>
      <div class="card">
        <strong>A note from the chef</strong><span>CLAUDE.md</span>
      </div>
    </section>
    <section v-click="2" class="column" style="width: 420px">
      <h3>Then</h3>
      <div class="card">
        <strong>Your ticket</strong><span>your prompt</span>
      </div>
    </section>
    <section v-click="3" class="column" style="width: 520px">
      <h3>Mid-shift</h3>
      <div class="card late">
        <strong>The recipe card, only when pulled</strong><span>the skill</span>
      </div>
      <div class="card">
        <strong>Results on the worktop</strong><span>tool output</span>
      </div>
    </section>
    <svg class="time" viewBox="0 0 1664 40" aria-hidden="true">
      <defs>
        <marker
          id="time-arrow"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M0,0 L10,5 L0,10 z" fill="currentColor" />
        </marker>
      </defs>
      <line x1="0" y1="20" x2="1656" y2="20" marker-end="url(#time-arrow)" />
    </svg>
  </div>
</template>

<style scoped>
.timeline {
  position: relative;
  width: 1664px;
  height: 600px;
  display: flex;
  gap: 42px;
  align-items: flex-start;
}
.column h3 {
  margin: 0 0 16px;
  font-size: 26px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--color-muted);
}
.card {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-bottom: 16px;
  padding: 14px 24px;
  border-left: 8px solid var(--color-muted);
  border-radius: 8px;
  background: var(--color-code-bg);
}
.card strong {
  font-size: 30px;
  line-height: 1.2;
  color: var(--color-fg);
}
.card span {
  font-size: 24px;
  color: var(--color-muted);
}
.late {
  border-left-color: var(--color-accent);
}
.time {
  position: absolute;
  left: 0;
  bottom: 0;
  width: 100%;
  height: 40px;
  color: var(--color-muted);
}
.time line {
  stroke: currentColor;
  stroke-width: 4;
}
</style>
