<!--
  What an orchestrator has to do for every story, and who does each step: code for
  everything mechanical, a model only where judgment is needed (cooking and tasting).
  Two rows, read left to right like a kitchen ticket.
-->
<script setup lang="ts">
type Step = { title: string; sub: string; by: "code" | "ai"; x: number };
const xs = [0, 428, 856, 1284];
const row1: Step[] = [
  {
    title: "Is the ticket ready?",
    sub: "criteria, files, branch",
    by: "code",
    x: xs[0],
  },
  {
    title: "A clean station",
    sub: "git worktree and branch",
    by: "code",
    x: xs[1],
  },
  {
    title: "A locked kitchen",
    sub: "a container per session",
    by: "code",
    x: xs[2],
  },
  {
    title: "A strict brief",
    sub: "fixed instructions and a role",
    by: "code",
    x: xs[3],
  },
];
const row2: Step[] = [
  { title: "Cook", sub: "the agent builds the story", by: "ai", x: xs[0] },
  {
    title: "Check the basics",
    sub: "lint, typecheck, tests",
    by: "code",
    x: xs[1],
  },
  { title: "Taste", sub: "a reviewer judges the diff", by: "ai", x: xs[2] },
  { title: "Serve", sub: "pull request, merge, status", by: "code", x: xs[3] },
];
</script>

<template>
  <div
    class="pipe"
    role="img"
    aria-label="For every story the orchestrator runs eight steps. Code: check that the ticket is ready, set up a git worktree and branch, start a container, write a strict brief with a role. AI: the agent cooks the story. Code: lint, typecheck and tests. AI: a reviewer tastes the diff. Code: open the pull request, merge and report status."
  >
    <svg class="wires" viewBox="0 0 1664 500" aria-hidden="true">
      <defs>
        <marker
          id="pipe-arrow"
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
      <g v-click="1">
        <line
          v-for="x in [380, 808, 1236]"
          :key="`r1-${x}`"
          :x1="x + 2"
          y1="95"
          :x2="x + 44"
          y2="95"
          marker-end="url(#pipe-arrow)"
        />
      </g>
      <g v-click="2">
        <path d="M1474,182 V250 H190 V316" marker-end="url(#pipe-arrow)" />
        <line
          v-for="x in [380, 808, 1236]"
          :key="`r2-${x}`"
          :x1="x + 2"
          y1="405"
          :x2="x + 44"
          y2="405"
          marker-end="url(#pipe-arrow)"
        />
      </g>
    </svg>

    <div
      v-for="s in row1"
      :key="s.title"
      v-click="1"
      class="step"
      :class="s.by"
      :style="{ left: `${s.x}px`, top: '10px' }"
    >
      <span class="by">{{ s.by === "ai" ? "AI" : "code" }}</span>
      <strong>{{ s.title }}</strong>
      <span class="sub">{{ s.sub }}</span>
    </div>
    <div
      v-for="s in row2"
      :key="s.title"
      v-click="2"
      class="step"
      :class="s.by"
      :style="{ left: `${s.x}px`, top: '320px' }"
    >
      <span class="by">{{ s.by === "ai" ? "AI" : "code" }}</span>
      <strong>{{ s.title }}</strong>
      <span class="sub">{{ s.sub }}</span>
    </div>
  </div>
</template>

<style scoped>
.pipe {
  position: relative;
  width: 1664px;
  height: 500px;
  margin-top: 24px;
}
.wires {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  color: var(--color-muted);
}
.wires line,
.wires path {
  stroke: currentColor;
  stroke-width: 3;
  fill: none;
}
.step {
  position: absolute;
  width: 380px;
  height: 170px;
  box-sizing: border-box;
  padding: 18px 24px;
  border: 3px solid var(--color-muted);
  border-radius: 16px;
  background: var(--color-code-bg);
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 6px;
}
.step strong {
  font-size: 32px;
  line-height: 1.15;
  color: var(--color-fg);
}
.sub {
  font-size: 24px;
  color: var(--color-muted);
}
.by {
  align-self: flex-start;
  margin-bottom: 4px;
  padding: 2px 12px;
  border: 2px solid var(--color-muted);
  border-radius: 999px;
  font-family: var(--font-mono);
  font-size: 18px;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--color-muted);
}
.ai {
  border-color: var(--color-accent);
}
.ai .by {
  border-color: var(--color-accent);
  color: var(--color-accent);
}
</style>
