<!--
  Slaydoku commits per hour of the day, all 239 commits on main, 26 September to
  16 October 2026, local time. Emphasis: midnight to five in the accent mark colour,
  the rest in the de-emphasis grey (pair validated with the dataviz validator on the
  dark surface). Values are printed only on the night bars.
-->
<script setup lang="ts">
const counts = [
  16, 23, 17, 1, 1, 0, 0, 0, 6, 6, 4, 10, 13, 20, 21, 21, 12, 10, 8, 9, 9, 14,
  9, 9,
];
const max = Math.max(...counts);
const bars = counts.map((n, h) => ({
  h,
  n,
  night: h < 5,
  height: `${(n / max) * 100}%`,
}));
</script>

<template>
  <figure
    class="chart"
    role="img"
    aria-label="Commits per hour of the day. Midnight 16, 1 AM 23, 2 AM 17, 3 AM 1, 4 AM 1. Daytime peaks at 1 to 3 PM with 20 to 21 commits per hour. 58 of 239 commits fell between midnight and five."
  >
    <div class="plot">
      <div v-for="bar in bars" :key="bar.h" class="col">
        <span v-if="bar.night && bar.n > 1" class="v">{{ bar.n }}</span>
        <span
          class="bar"
          :class="{ night: bar.night }"
          :style="{ height: bar.height }"
        />
      </div>
    </div>
    <div class="axis">
      <span v-for="bar in bars" :key="bar.h" class="h">{{
        bar.h % 3 === 0 ? `${String(bar.h).padStart(2, "0")}:00` : ""
      }}</span>
    </div>
    <figcaption>
      <span class="key night-key" /> midnight to five
      <span class="key day-key" /> the rest of the day
    </figcaption>
  </figure>
</template>

<style scoped>
.chart {
  width: 1664px;
  margin: 24px 0 0;
}
.plot {
  display: flex;
  align-items: flex-end;
  gap: 2px;
  height: 420px;
  border-bottom: 2px solid var(--color-muted);
}
.col {
  flex: 1;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  align-items: center;
}
.bar {
  display: block;
  width: 70%;
  min-height: 2px;
  border-radius: 4px 4px 0 0;
  background: #7c8aa0;
}
.bar.night {
  background: #ea7a2c;
}
.v {
  margin-bottom: 8px;
  font-size: 28px;
  font-weight: 600;
  color: var(--color-fg);
}
.axis {
  display: flex;
  gap: 2px;
  margin-top: 10px;
}
.h {
  flex: 1;
  font-family: var(--font-mono);
  font-size: 20px;
  color: var(--color-muted);
  white-space: nowrap;
}
figcaption {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 24px;
  font-size: 26px;
  color: var(--color-muted);
}
.key {
  display: inline-block;
  width: 24px;
  height: 24px;
  border-radius: 4px;
}
.night-key {
  background: #ea7a2c;
}
.day-key {
  margin-left: 28px;
  background: #7c8aa0;
}
</style>
