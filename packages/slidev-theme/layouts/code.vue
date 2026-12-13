<template>
  <div class="slidev-layout code">
    <slot />
  </div>
</template>

<style scoped>
.code :deep(h1) {
  font-size: var(--size-heading);
  margin-bottom: 32px;
}
.code :deep(pre) {
  margin: 0;
}
</style>
