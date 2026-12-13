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
.statement :deep(h2),
.statement :deep(p) {
  font-size: var(--size-title);
  font-weight: 700;
  line-height: 1.2;
  color: var(--color-fg);
}
</style>
