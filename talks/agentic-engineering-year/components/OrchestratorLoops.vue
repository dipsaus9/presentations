<!--
  Orchestration by skill: one Claude session runs the pass for days, and every
  mechanical chore around it is a loop that costs a model call. Facts from the
  hobby-project research (couchcade, cadeauko, slaydoku, September and October 2026).
-->
<script setup lang="ts">
const left = [
  { label: "Set up git", sub: "branch, worktree, rebase", y: 30 },
  { label: "Find a free port", sub: "two cooks, one dev server", y: 205 },
  { label: "Is the PR green yet?", sub: "poll, wait, poll again", y: 380 },
];
const right = [
  { label: "Merge, then continue", sub: "I typed it 27 times", y: 30 },
  { label: "Status?", sub: "I asked 32 times", y: 205 },
  { label: "Re-read the skill", sub: "every run, from text", y: 380 },
];
</script>

<template>
  <div
    class="hub"
    role="img"
    aria-label="One Claude session runs the pass for days. Around it, six loops that each cost a model call: setting up git, finding a free port, polling whether the pull request is green, merging and continuing, answering status questions, and re-reading the skill every run."
  >
    <svg class="wires" viewBox="0 0 1664 520" aria-hidden="true">
      <g v-click="1">
        <line
          v-for="n in left"
          :key="n.y"
          x1="652"
          y1="260"
          x2="420"
          :y2="n.y + 65"
        />
      </g>
      <g v-click="2">
        <line
          v-for="n in right"
          :key="n.y"
          x1="1012"
          y1="260"
          x2="1244"
          :y2="n.y + 65"
        />
      </g>
    </svg>

    <div class="center">
      <strong>One Claude session</strong>
      <span>the pass manager, for days</span>
    </div>

    <div
      v-for="n in left"
      :key="`l-${n.y}`"
      v-click="1"
      class="loop"
      :style="{ left: '0px', top: `${n.y}px` }"
    >
      <span class="icon" aria-hidden="true">↻</span>
      <div>
        <strong>{{ n.label }}</strong>
        <span>{{ n.sub }}</span>
      </div>
    </div>
    <div
      v-for="n in right"
      :key="`r-${n.y}`"
      v-click="2"
      class="loop"
      :style="{ left: '1244px', top: `${n.y}px` }"
    >
      <span class="icon" aria-hidden="true">↻</span>
      <div>
        <strong>{{ n.label }}</strong>
        <span>{{ n.sub }}</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.hub {
  position: relative;
  width: 1664px;
  height: 520px;
  margin-top: 24px;
}
.wires {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  color: var(--color-muted);
}
.wires line {
  stroke: currentColor;
  stroke-width: 3;
  stroke-dasharray: 10 8;
}
.center {
  position: absolute;
  left: 652px;
  top: 165px;
  width: 360px;
  height: 190px;
  box-sizing: border-box;
  border: 4px solid var(--color-accent);
  border-radius: 20px;
  background: var(--color-code-bg);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 8px;
  text-align: center;
}
.center strong {
  font-size: 32px;
  color: var(--color-fg);
}
.center span {
  font-size: 24px;
  color: var(--color-muted);
}
.loop {
  position: absolute;
  width: 420px;
  height: 130px;
  box-sizing: border-box;
  padding: 0 24px;
  border: 3px solid var(--color-muted);
  border-radius: 16px;
  background: var(--color-code-bg);
  display: flex;
  align-items: center;
  gap: 20px;
}
.loop strong {
  display: block;
  font-size: 27px;
  line-height: 1.2;
  color: var(--color-fg);
}
.loop span {
  font-size: 22px;
  color: var(--color-muted);
}
.icon {
  font-size: 48px !important;
  line-height: 1;
  color: var(--color-accent) !important;
}
</style>
