<!--
  The agent loop as a kitchen flow: ticket, look around, cook, taste, and back again
  until the cook thinks it is done. Each step appears on its own click.
-->
<template>
  <div
    class="loop"
    role="img"
    aria-label="The agent loop: read the ticket, look around, cook, taste, and go again until the cook thinks it is done, then serve."
  >
    <svg class="wires" viewBox="0 0 1664 520" aria-hidden="true">
      <defs>
        <marker
          id="loop-arrow"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M0,0 L10,5 L0,10 z" fill="currentColor" />
        </marker>
      </defs>
      <g v-click="2">
        <line
          x1="268"
          y1="150"
          x2="344"
          y2="150"
          marker-end="url(#loop-arrow)"
        />
      </g>
      <g v-click="3">
        <line
          x1="618"
          y1="150"
          x2="694"
          y2="150"
          marker-end="url(#loop-arrow)"
        />
      </g>
      <g v-click="4">
        <line
          x1="968"
          y1="150"
          x2="1044"
          y2="150"
          marker-end="url(#loop-arrow)"
        />
      </g>
      <g v-click="5" class="again">
        <path d="M1182,244 V380 H482 V250" marker-end="url(#loop-arrow)" />
        <text x="832" y="440">Not done yet? Go again.</text>
      </g>
      <g v-click="6">
        <line
          x1="1318"
          y1="150"
          x2="1394"
          y2="150"
          marker-end="url(#loop-arrow)"
        />
      </g>
    </svg>

    <div v-click="1" class="node" style="left: 0">
      <strong>Read the ticket</strong>
      <span>your prompt</span>
    </div>
    <div v-click="2" class="node" style="left: 350px">
      <strong>Look around</strong>
      <span>read files</span>
    </div>
    <div v-click="3" class="node" style="left: 700px">
      <strong>Cook</strong>
      <span>edit, run commands</span>
    </div>
    <div v-click="4" class="node" style="left: 1050px">
      <strong>Taste</strong>
      <span>check the result</span>
    </div>
    <div v-click="6" class="node serve" style="left: 1400px">
      <strong>Serve</strong>
      <span>when it thinks it's done</span>
    </div>
  </div>
</template>

<style scoped>
.loop {
  position: relative;
  width: 1664px;
  height: 520px;
  margin-top: 90px;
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
  stroke-width: 4;
  fill: none;
}
.wires text {
  fill: var(--color-muted);
  font-size: 28px;
  text-anchor: middle;
}
.node {
  position: absolute;
  top: 60px;
  width: 264px;
  height: 180px;
  box-sizing: border-box;
  padding: 16px;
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
  font-size: 36px;
  line-height: 1.15;
  color: var(--color-fg);
}
.node span {
  font-size: 26px;
  line-height: 1.25;
  color: var(--color-muted);
}
.serve {
  border-color: var(--color-accent);
}
</style>
