<template>
  <div class="slidev-layout statement">
    <slot />
  </div>
</template>

<style scoped>
.statement {
  display: flex;
  flex-direction: column;
  justify-content: center;
  height: 100%;
}
.statement :deep(h1),
.statement :deep(h2) {
  font-size: var(--size-title);
  font-weight: 700;
  line-height: 1.2;
  color: var(--color-fg);
}
/* A paragraph under the statement is its subtitle: smaller, regular and muted, so it
   reads as a second voice. A line that must land as hard as the title is an h2. */
.statement :deep(p) {
  margin-top: 32px;
  font-size: var(--size-subtitle);
  font-weight: 400;
  line-height: 1.25;
  color: var(--color-muted);
}
</style>
