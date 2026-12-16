<!--
  The exam results as four stat tiles, one per click. Emphasis colouring: the skill
  in the accent mark colour, "without" in the de-emphasis grey. Palette validated with
  the dataviz validator on the code surface (#1e293b, dark): lightness band, CVD
  separation (ΔE 15.5) and contrast pass; the grey fails the chroma floor by design.
  Figures come from dipsaus-ai tests/eval (A/B report 3 August, baseline 12 August)
  and the DIP-2.11 notes.
-->
<template>
  <div class="tiles">
    <section
      v-click="1"
      class="tile"
      aria-label="Spots the composition problem: 91 percent with the skill, 77 percent without"
    >
      <h3>Spots the composition problem</h3>
      <div class="row">
        <span class="name">With the skill</span>
        <span class="track"
          ><span class="fill accent" style="width: 91%"
        /></span>
        <span class="value">91%</span>
      </div>
      <div class="row">
        <span class="name">Without</span>
        <span class="track"><span class="fill gray" style="width: 77%" /></span>
        <span class="value">77%</span>
      </div>
    </section>

    <section
      v-click="2"
      class="tile"
      aria-label="Rewrites it into compound components: 20 of 25 runs"
    >
      <h3>Rewrites it into compound components</h3>
      <div class="units-row">
        <div class="units" aria-hidden="true">
          <span
            v-for="n in 25"
            :key="n"
            class="unit"
            :class="{ on: n <= 20 }"
          />
        </div>
        <p class="hero">20 <small>of 25 runs</small></p>
      </div>
    </section>

    <section
      v-click="3"
      class="tile"
      aria-label="Delete one rule from the skill: that check drops from 5 of 5 to 0 of 5"
    >
      <h3>Delete one rule from the skill</h3>
      <div class="row">
        <span class="name">With the rule</span>
        <span class="dots" aria-hidden="true">
          <span v-for="n in 5" :key="n" class="dot on" />
        </span>
        <span class="value">5/5</span>
      </div>
      <div class="row">
        <span class="name">Rule deleted</span>
        <span class="dots" aria-hidden="true">
          <span v-for="n in 5" :key="n" class="dot" />
        </span>
        <span class="value">0/5</span>
      </div>
    </section>

    <section
      v-click="4"
      class="tile"
      aria-label="Today's baseline: 177 of 185 findings, 121 of 125 refactors"
    >
      <h3>Today's baseline</h3>
      <div class="row">
        <span class="name">Findings</span>
        <span class="track"
          ><span class="fill accent" style="width: 95.7%"
        /></span>
        <span class="value">177/185</span>
      </div>
      <div class="row">
        <span class="name">Refactors</span>
        <span class="track"
          ><span class="fill accent" style="width: 96.8%"
        /></span>
        <span class="value">121/125</span>
      </div>
    </section>
  </div>
</template>

<style scoped>
.tiles {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 28px;
  width: 1664px;
}
.tile {
  box-sizing: border-box;
  height: 300px;
  padding: 32px 36px;
  border-radius: 16px;
  background: var(--color-code-bg);
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 24px;
}
.tile h3 {
  margin: 0;
  font-size: 30px;
  font-weight: 700;
  color: var(--color-fg);
}
.row {
  display: grid;
  grid-template-columns: 200px 1fr 130px;
  align-items: center;
  gap: 20px;
}
.name {
  font-size: 26px;
  color: var(--color-muted);
}
.value {
  font-size: 30px;
  font-weight: 600;
  text-align: right;
  color: var(--color-fg);
  font-variant-numeric: tabular-nums;
}
.track {
  height: 24px;
}
.fill {
  display: block;
  height: 100%;
  border-radius: 0 4px 4px 0;
}
.accent {
  background: #ea7a2c;
}
.gray {
  background: #7c8aa0;
}
.units-row {
  display: flex;
  align-items: center;
  gap: 48px;
}
.units {
  display: grid;
  grid-template-columns: repeat(5, 28px);
  gap: 8px;
}
.unit {
  width: 28px;
  height: 28px;
  box-sizing: border-box;
  border-radius: 4px;
  border: 2px solid #7c8aa0;
}
.unit.on {
  border-color: #ea7a2c;
  background: #ea7a2c;
}
.hero {
  margin: 0;
  font-size: 96px;
  font-weight: 700;
  line-height: 1;
  color: var(--color-fg);
  font-variant-numeric: tabular-nums;
}
.hero small {
  font-size: 32px;
  font-weight: 400;
  color: var(--color-muted);
}
.dots {
  display: flex;
  gap: 14px;
}
.dot {
  width: 28px;
  height: 28px;
  box-sizing: border-box;
  border-radius: 50%;
  border: 3px solid #7c8aa0;
}
.dot.on {
  border-color: #ea7a2c;
  background: #ea7a2c;
}
</style>
