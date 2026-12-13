<template>
  <div class="slidev-layout bullets">
    <slot />
  </div>
</template>

<style scoped>
.bullets :deep(h1) {
  margin-bottom: 48px;
}
.bullets :deep(ul) {
  list-style: disc;
  padding-left: 48px;
}
.bullets :deep(li) {
  margin-bottom: 24px;
}
.bullets :deep(li::marker) {
  color: var(--color-accent);
}
</style>
