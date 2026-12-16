<!--
  One fixture folder and the three checks it feeds: review Bad.tsx, apply a refactor
  to Bad.tsx, and stay silent on Good.tsx. One check per click.
-->
<template>
  <div
    class="exam"
    role="img"
    aria-label="A fixture folder holds Bad.tsx, Demo.tsx, behavior.test.tsx, expected.json and Good.tsx. Bad.tsx feeds two checks: review, find every violation, graded against expected.json; and apply, refactor it while the behaviour test stays green. Good.tsx feeds the third: stay silent, any finding is a false positive."
  >
    <svg class="wires" viewBox="0 0 1664 560" aria-hidden="true">
      <defs>
        <marker
          id="exam-arrow"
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
        <path
          d="M648,108 C760,108 790,95 892,95"
          marker-end="url(#exam-arrow)"
        />
      </g>
      <g v-click="2">
        <path
          d="M648,108 C780,108 780,280 892,280"
          marker-end="url(#exam-arrow)"
        />
      </g>
      <g v-click="3">
        <path
          d="M648,452 C760,452 790,465 892,465"
          marker-end="url(#exam-arrow)"
        />
      </g>
    </svg>

    <section class="folder">
      <h3>fixtures/composition/dashboard-panel/</h3>
      <div class="file bad">
        <code>Bad.tsx</code><span>the panel I would flag</span>
      </div>
      <div class="file">
        <code>Demo.tsx</code><span>how it is used today</span>
      </div>
      <div class="file">
        <code>behavior.test.tsx</code><span>what it must keep doing</span>
      </div>
      <div class="file">
        <code>expected.json</code><span>my answer key</span>
      </div>
      <div class="file good">
        <code>Good.tsx</code><span>clean code (20 of 25 fixtures)</span>
      </div>
    </section>

    <div v-click="1" class="check" style="top: 20px">
      <strong>Review</strong>
      <span
        >Find every violation in Bad.tsx, graded against the answer key</span
      >
    </div>
    <div v-click="2" class="check" style="top: 205px">
      <strong>Apply</strong>
      <span>Refactor Bad.tsx. The behaviour test must stay green.</span>
    </div>
    <div v-click="3" class="check silent" style="top: 390px">
      <strong>Stay silent</strong>
      <span>No findings on Good.tsx. Any finding is a false positive.</span>
    </div>
  </div>
</template>

<style scoped>
.exam {
  position: relative;
  width: 1664px;
  height: 560px;
}
.wires {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  color: var(--color-muted);
}
.wires path {
  stroke: currentColor;
  stroke-width: 4;
  fill: none;
}
.folder {
  position: absolute;
  left: 0;
  top: 0;
  width: 648px;
}
.folder h3 {
  margin: 0 0 14px;
  font-family: var(--font-mono);
  font-size: 24px;
  font-weight: 400;
  color: var(--color-muted);
}
.file {
  box-sizing: border-box;
  height: 76px;
  margin-bottom: 10px;
  padding: 0 20px;
  border-left: 8px solid var(--color-muted);
  border-radius: 8px;
  background: var(--color-code-bg);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}
.file code {
  font-family: var(--font-mono);
  font-size: 26px;
  color: var(--color-fg);
}
.file span {
  font-size: 22px;
  color: var(--color-muted);
  text-align: right;
}
.bad,
.good {
  border-left-color: var(--color-accent);
}
.check {
  position: absolute;
  left: 900px;
  width: 764px;
  height: 150px;
  box-sizing: border-box;
  padding: 20px 28px;
  border: 3px solid var(--color-muted);
  border-radius: 16px;
  background: var(--color-code-bg);
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 8px;
}
.check strong {
  font-size: 34px;
  color: var(--color-fg);
}
.check span {
  font-size: 26px;
  line-height: 1.3;
  color: var(--color-muted);
}
</style>
