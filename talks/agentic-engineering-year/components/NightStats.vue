<!--
  Slaydoku's first night as four stat tiles. From git, main branch, local time,
  26 September 21:31 to 27 September 06:00, without the initial copy of the
  engine (+58,749 lines at 21:30): 42 commits, +14,920 lines, of which +11,591 in
  .ts and .tsx files, ten stories SLAY-1.1 to SLAY-1.10.
-->
<template>
  <div class="stats">
    <section v-click="1" class="tile">
      <p class="value">10</p>
      <p class="label">stories done</p>
    </section>
    <section v-click="2" class="tile">
      <p class="value">42</p>
      <p class="label">commits</p>
    </section>
    <section v-click="3" class="tile hero">
      <p class="value">11,591</p>
      <p class="label">lines of TypeScript written</p>
    </section>
    <section v-click="4" class="tile">
      <p class="value">6 h</p>
      <p class="label">from plan to launch checklist</p>
    </section>
  </div>
</template>

<style scoped>
.stats {
  display: grid;
  grid-template-columns: 1fr 1fr 1.6fr 1fr;
  gap: 24px;
  width: 1664px;
  margin-top: 40px;
}
.tile {
  box-sizing: border-box;
  height: 300px;
  padding: 32px;
  border-radius: 16px;
  background: var(--color-code-bg);
  display: flex;
  flex-direction: column;
  justify-content: center;
}
.value {
  margin: 0;
  font-size: 96px;
  font-weight: 700;
  line-height: 1;
  color: var(--color-fg);
  font-variant-numeric: tabular-nums;
}
.label {
  margin: 16px 0 0;
  font-size: 28px;
  line-height: 1.3;
  color: var(--color-muted);
}
.hero {
  border: 3px solid var(--color-accent);
}
</style>
