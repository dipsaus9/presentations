<template>
  <div class="slidev-layout title">
    <slot />
  </div>
</template>

<style scoped>
.title {
  display: flex;
  flex-direction: column;
  justify-content: center;
  height: 100%;
}
.title :deep(h1) {
  font-size: calc(var(--size-title) * 1.5);
}
.title :deep(p) {
  color: var(--color-muted);
  font-size: var(--size-heading);
}
</style>
