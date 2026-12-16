<!--
  How small and late the recipe card is: most of what the cook knows is training,
  then the worktop fills up, and the card arrives last.
-->
<template>
  <div
    class="late-card"
    role="img"
    aria-label="In the cook's head: every cookbook, even bookkeeping. On the worktop: the house rules, then the ticket and the work, and last your recipe card. It arrives last, is read once, and after a clean-up only its top comes back."
  >
    <div v-click="1" class="zone" style="left: 0; width: 600px">
      In the cook's head
    </div>
    <div v-click="2" class="zone worktop" style="left: 614px; width: 1050px">
      On the worktop
    </div>

    <div v-click="1" class="block head" style="left: 0; width: 600px">
      <strong>Every cookbook, even bookkeeping</strong>
      <span>training</span>
    </div>
    <div v-click="2" class="block" style="left: 614px; width: 380px">
      <strong>House rules</strong>
      <span>system prompt</span>
    </div>
    <div v-click="3" class="block" style="left: 1008px; width: 380px">
      <strong>Ticket and work</strong>
      <span>prompt, tool output</span>
    </div>
    <div v-click="4" class="block card" style="left: 1402px; width: 262px">
      <strong>Your card</strong>
      <span>the skill</span>
    </div>

    <p v-click="5" class="callout">
      Arrives last. Read once.<br />
      After a clean-up, only the top comes back.
    </p>
  </div>
</template>

<style scoped>
.late-card {
  position: relative;
  width: 1664px;
  height: 520px;
  margin-top: 90px;
}
.zone {
  position: absolute;
  top: 0;
  padding-bottom: 10px;
  border-bottom: 3px solid var(--color-muted);
  font-size: 26px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--color-muted);
}
.block {
  position: absolute;
  top: 70px;
  height: 220px;
  box-sizing: border-box;
  padding: 20px;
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
.block strong {
  font-size: 34px;
  line-height: 1.2;
  color: var(--color-fg);
}
.block span {
  font-size: 24px;
  color: var(--color-muted);
}
.head {
  border-style: dashed;
}
.card {
  border-color: var(--color-accent);
}
.callout {
  position: absolute;
  top: 320px;
  right: 0;
  width: 760px;
  margin: 0;
  text-align: right;
  font-size: 34px;
  line-height: 1.35;
  color: var(--color-fg);
}
</style>
