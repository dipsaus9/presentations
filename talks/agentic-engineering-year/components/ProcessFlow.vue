<!--
  The written-down process as a kitchen: refinement and the ticket rail, then the
  pass manager runs several lanes at once. Each lane has its own agent, its own reviewer
  who checks the plate against the ticket, and its own pull request.
-->
<script setup lang="ts">
const lanes = [1, 2, 3].map((n, i) => ({ n, y: 25 + i * 170 }));
</script>

<template>
  <div
    class="flow"
    role="img"
    aria-label="Refinement with backlog-plan writes tickets to the ticket rail in Backlog.md. The pass manager, backlog-run, picks tickets that do not overlap and runs three lanes at once. In each lane an agent builds the ticket in its own worktree, a reviewer checks the diff against the ticket, and the lane opens its own pull request."
  >
    <svg class="wires" viewBox="0 0 1664 520" aria-hidden="true">
      <defs>
        <marker
          id="flow-arrow"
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
          x1="222"
          y1="260"
          x2="256"
          y2="260"
          marker-end="url(#flow-arrow)"
        />
      </g>
      <g v-click="2">
        <line
          x1="482"
          y1="260"
          x2="516"
          y2="260"
          marker-end="url(#flow-arrow)"
        />
        <path
          v-for="lane in lanes"
          :key="`out-${lane.n}`"
          :d="`M742,260 C770,260 770,${lane.y + 65} 796,${lane.y + 65}`"
          marker-end="url(#flow-arrow)"
        />
      </g>
      <g v-click="3">
        <line
          v-for="lane in lanes"
          :key="`check-${lane.n}`"
          x1="1062"
          :y1="lane.y + 65"
          x2="1096"
          :y2="lane.y + 65"
          marker-end="url(#flow-arrow)"
        />
      </g>
      <g v-click="4">
        <line
          v-for="lane in lanes"
          :key="`pr-${lane.n}`"
          x1="1362"
          :y1="lane.y + 65"
          x2="1396"
          :y2="lane.y + 65"
          marker-end="url(#flow-arrow)"
        />
      </g>
    </svg>

    <div class="node" style="left: 0; top: 175px">
      <strong>Refinement</strong>
      <span>/backlog-plan interviews me, writes tickets</span>
    </div>
    <div v-click="1" class="node" style="left: 260px; top: 175px">
      <strong>The ticket rail</strong>
      <span>Backlog.md, files in the repo</span>
    </div>
    <div v-click="2" class="node lead" style="left: 520px; top: 175px">
      <strong>The pass manager</strong>
      <span>/backlog-run picks tickets that don't overlap</span>
    </div>

    <template v-for="lane in lanes" :key="lane.n">
      <div
        v-click="2"
        class="lane"
        :style="{ left: '800px', top: `${lane.y}px` }"
      >
        <strong>Agent {{ lane.n }}</strong>
        <span v-if="lane.n === 1">builds in its own worktree</span>
      </div>
      <div
        v-click="3"
        class="lane"
        :style="{ left: '1100px', top: `${lane.y}px` }"
      >
        <strong>Reviewer</strong>
        <span v-if="lane.n === 1">checks the diff against the ticket</span>
      </div>
      <div
        v-click="4"
        class="lane served"
        :style="{ left: '1400px', top: `${lane.y}px` }"
      >
        <strong>Pull request</strong>
        <span v-if="lane.n === 1">one per ticket</span>
      </div>
    </template>
  </div>
</template>

<style scoped>
.flow {
  position: relative;
  width: 1664px;
  height: 520px;
  margin-top: 40px;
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
.node {
  position: absolute;
  width: 222px;
  height: 170px;
  box-sizing: border-box;
  padding: 14px;
  border: 3px solid var(--color-muted);
  border-radius: 16px;
  background: var(--color-code-bg);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 8px;
  text-align: center;
}
.node strong {
  font-size: 28px;
  line-height: 1.15;
  color: var(--color-fg);
}
.node span {
  font-size: 21px;
  line-height: 1.25;
  color: var(--color-muted);
}
.lead {
  border-color: var(--color-accent);
}
.lane {
  position: absolute;
  width: 262px;
  height: 130px;
  box-sizing: border-box;
  padding: 8px 12px;
  border: 3px solid var(--color-muted);
  border-radius: 12px;
  background: var(--color-code-bg);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 2px;
  text-align: center;
}
.lane strong {
  font-size: 30px;
  line-height: 1.15;
  color: var(--color-fg);
}
.lane span {
  font-size: 22px;
  line-height: 1.2;
  color: var(--color-muted);
}
.served {
  border-color: var(--color-accent);
}
</style>
