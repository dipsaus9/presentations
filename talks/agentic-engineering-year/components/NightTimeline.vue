<!--
  Slaydoku's first night, 26 to 27 September 2026, from the git history: the plan in
  the evening, then every story merged during the night. Times are local merge times.
-->
<template>
  <div
    class="night"
    role="img"
    aria-label="19:44 start with a clean copy of the puzzle engine, then the interview. 21:33 plan for SLAY-1 merged, ten stories. 23:03 I go to sleep. Then merged during the night: 23:59 English text, 00:28 cast pool, 00:38 English UI, 01:05 public site, 01:07 daily schedule, 01:23 schedule top-up, 02:02 daily flow, 02:23 stats and streaks, 02:51 share card, 03:34 launch checklist."
  >
    <section v-click="1" class="col">
      <h3>The evening: I plan</h3>
      <div class="row">
        <span class="t">19:44</span
        ><span class="b">My puzzle engine, then the interview</span>
      </div>
      <div class="row">
        <span class="t">21:33</span
        ><span class="b">Plan merged: 10 stories</span>
      </div>
      <div class="row">
        <span class="t">23:03</span><span class="b">“I’m going to sleep”</span>
      </div>
      <p class="aside">
        Then one Claude session runs the backlog, up to three cooks at once.
      </p>
    </section>
    <section v-click="2" class="col">
      <h3>The night: they cook</h3>
      <div v-for="item in night" :key="item.t" class="row night-row">
        <span class="t">{{ item.t }}</span><span class="b">{{ item.b }}</span>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
const night = [
  { t: "23:59", b: "English text" },
  { t: "00:28", b: "Cast pool" },
  { t: "00:38", b: "English UI" },
  { t: "01:05", b: "Public site" },
  { t: "01:07", b: "Daily schedule" },
  { t: "01:23", b: "Schedule top-up" },
  { t: "02:02", b: "Daily flow" },
  { t: "02:23", b: "Stats and streaks" },
  { t: "02:51", b: "Share card" },
  { t: "03:34", b: "Launch checklist" },
];
</script>

<style scoped>
.night {
  display: grid;
  grid-template-columns: 620px 1fr;
  gap: 64px;
  width: 1664px;
}
.col h3 {
  margin: 0 0 18px;
  font-size: 26px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--color-muted);
}
.row {
  display: grid;
  grid-template-columns: 96px 1fr;
  gap: 16px;
  align-items: center;
  margin-bottom: 10px;
}
.t {
  font-family: var(--font-mono);
  font-size: 26px;
  text-align: right;
  color: var(--color-muted);
}
.b {
  padding: 8px 18px;
  border-left: 6px solid var(--color-muted);
  border-radius: 8px;
  background: var(--color-code-bg);
  font-size: 28px;
  color: var(--color-fg);
}
.night-row .b {
  border-left-color: var(--color-accent);
}
.night-row {
  margin-bottom: 8px;
}
.night-row .b {
  padding: 4px 18px;
  font-size: 26px;
}
.aside {
  margin: 32px 0 0;
  font-size: 30px;
  line-height: 1.35;
  color: var(--color-fg);
}
</style>
