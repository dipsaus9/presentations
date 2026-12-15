<script setup lang="ts">
// The talk's running navigation: a three-course menu, the current course lit.
defineProps<{ active?: 1 | 2 | 3 }>();
const courses = [
  { course: "Starter", dish: "The temp cook" },
  { course: "Main", dish: "You are the head chef" },
  { course: "Dessert", dish: "300 dishes" },
];
</script>

<template>
  <div class="menu">
    <p class="menu-title">Menu</p>
    <div
      v-for="(c, i) in courses"
      :key="c.course"
      class="menu-course"
      :class="{
        active: active === i + 1,
        dim: active !== undefined && active !== i + 1,
      }"
    >
      <span class="label">{{ c.course }}</span>
      <span class="dish">{{ c.dish }}</span>
    </div>
  </div>
</template>

<style scoped>
.menu {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 32px;
  text-align: center;
}
.menu-title {
  font-size: var(--size-heading);
  font-weight: 700;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--color-accent);
}
.menu-course {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.menu-course .dish {
  font-size: var(--size-heading);
  font-weight: 700;
  color: var(--color-fg);
}
.menu-course.active .dish {
  text-decoration: underline;
  text-decoration-color: var(--color-accent);
  text-decoration-thickness: 0.08em;
  text-underline-offset: 0.15em;
}
.menu-course.dim {
  opacity: 0.5;
}
</style>
