<!--
  Every mechanical gate of the apply run passed; only the judge failed it.
  Status is carried by icon and word, not by colour alone.
-->
<template>
  <ul
    class="gates"
    aria-label="tsc passed, behaviour test passed, size caps passed, banned patterns passed, judge failed"
  >
    <li v-click="1" class="pass">
      <span class="icon" aria-hidden="true">✓</span>tsc
    </li>
    <li v-click="1" class="pass">
      <span class="icon" aria-hidden="true">✓</span>behaviour test
    </li>
    <li v-click="1" class="pass">
      <span class="icon" aria-hidden="true">✓</span>size caps
    </li>
    <li v-click="1" class="pass">
      <span class="icon" aria-hidden="true">✓</span>banned patterns
    </li>
    <li v-click="2" class="fail">
      <span class="icon" aria-hidden="true">✗</span>judge: no
    </li>
  </ul>
</template>

<style scoped>
.gates {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  margin: 48px 0 0;
  padding: 0;
  list-style: none;
}
.gates li {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 18px 28px;
  border: 3px solid var(--color-muted);
  border-radius: 999px;
  background: var(--color-code-bg);
  font-size: 32px;
  font-weight: 600;
  color: var(--color-fg);
}
.icon {
  font-size: 32px;
  font-weight: 700;
}
.pass .icon {
  color: #4ade80;
}
.fail {
  border-color: var(--color-accent) !important;
}
.fail .icon {
  color: var(--color-accent);
}
</style>
