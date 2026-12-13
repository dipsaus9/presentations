<template>
  <div class="slidev-layout media">
    <div class="media-body">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.media {
  display: flex;
  flex-direction: column;
}
.media-body {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 24px;
  min-height: 0;
}
.media :deep(img),
.media :deep(video) {
  max-height: 640px;
  max-width: 100%;
}
</style>
