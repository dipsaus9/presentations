<script setup lang="ts">
// Text on the left, an image on the right behind a slanted edge.
// Frontmatter: image (path, required), imageAlt (text, required with image), logo (path, optional).
defineProps<{
  image?: string;
  imageAlt?: string;
  logo?: string;
}>();
</script>

<template>
  <div class="slidev-layout split">
    <div class="split-text">
      <slot />
    </div>
    <div v-if="image" class="split-media">
      <img :src="image" :alt="imageAlt ?? ''" />
    </div>
    <img v-if="logo" class="split-logo" :src="logo" alt="" />
  </div>
</template>

<style scoped>
.split {
  position: relative;
  overflow: hidden;
}
.split-text {
  position: relative;
  z-index: 1;
  width: 44%;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
}
.split-text :deep(h1) {
  margin-bottom: 40px;
}
/* The paragraph right under the title is its subtitle, styled as in the statement layout. */
.split-text :deep(h1 + p) {
  font-size: var(--size-subtitle);
  font-weight: 400;
  line-height: 1.25;
  color: var(--color-muted);
}
.split-text :deep(ul) {
  list-style: disc;
  padding-left: 40px;
}
.split-text :deep(li) {
  margin-bottom: 16px;
}
.split-text :deep(li::marker) {
  color: var(--color-accent);
}
/* The slanted edge: the image starts at 50% of the width at the top and 62% at the bottom. */
.split-media {
  position: absolute;
  inset: 0 0 0 50%;
  clip-path: polygon(0 0, 100% 0, 100% 100%, 24% 100%);
}
.split-media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
/* A translucent band along the edge, as a second, softer slant. */
.split-media::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 1;
  background: var(--color-bg);
  opacity: 0.35;
  clip-path: polygon(0 0, 12% 0, 36% 100%, 24% 100%);
}
.split-logo {
  position: absolute;
  z-index: 1;
  left: var(--space-margin);
  bottom: 64px;
  height: 64px;
}
</style>
