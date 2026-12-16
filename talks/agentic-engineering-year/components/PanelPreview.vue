<!--
  What the user sees: a mock of the dashboard panel from the dipsaus-ai fixture,
  either the full panel or the compact one. Drawn as a light UI card so it reads
  as a screenshot next to the code.
-->
<script setup lang="ts">
defineProps<{ compact?: boolean }>();
</script>

<template>
  <figure class="preview">
    <div class="panel">
      <header v-if="!compact" class="panel-header">
        <div>
          <h4>Open orders</h4>
          <p class="subtitle">Updated every minute</p>
        </div>
        <span class="collapse">Collapse</span>
      </header>
      <p class="body">
        {{ compact ? "No picking errors today." : "14 orders to pick." }}
      </p>
      <footer v-if="!compact" class="panel-footer">
        <small>Utrecht DC</small>
        <span class="button">Start picking</span>
      </footer>
    </div>
  </figure>
</template>

<style scoped>
.preview {
  margin: 0;
}
.panel {
  box-sizing: border-box;
  width: 100%;
  padding: 28px 32px;
  border-radius: 16px;
  background: #ffffff;
  color: #0f172a;
  font-family: var(--font-sans);
  box-shadow: 0 12px 32px rgb(0 0 0 / 0.35);
}
.panel-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 20px;
}
.panel-header h4 {
  margin: 0;
  font-size: 32px;
  font-weight: 700;
  color: #0f172a;
}
.subtitle {
  margin: 4px 0 0;
  font-size: 22px;
  color: #475569;
}
.collapse {
  padding: 6px 14px;
  border: 2px solid #cbd5e1;
  border-radius: 8px;
  font-size: 20px;
  color: #334155;
}
.body {
  margin: 0;
  font-size: 28px;
  color: #0f172a;
}
.panel-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 24px;
  padding-top: 16px;
  border-top: 2px solid #e2e8f0;
}
.panel-footer small {
  font-size: 20px;
  color: #475569;
}
.button {
  padding: 8px 18px;
  border-radius: 8px;
  background: #c2410c;
  color: #ffffff;
  font-size: 22px;
  font-weight: 600;
}
</style>
