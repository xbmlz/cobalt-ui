<script setup lang="ts">
import { Button, ScrollTop } from '@universe-ui/vue'

function scrollDown() {
  window.scrollBy({ top: 160, behavior: 'smooth' })
}
</script>

<template>
  <div class="scroll-top-a11y">
    <ScrollTop
      :visibility-height="80"
      :right="24"
      :bottom="24"
      label="返回页面顶部"
    />
    <div class="ud-demo-row">
      <Button
        size="sm"
        type="secondary"
        @click="scrollDown"
      >
        向下滚动，显示按钮
      </Button>
    </div>
    <p class="scroll-top-a11y__text">
      按钮渲染为 <code>type="button"</code> 并带有可读的 <code>aria-label</code>（此处为「返回页面顶部」）。出现后按 Tab 聚焦，再按 Enter 或 Space 触发返回顶部；聚焦时显示 focus-visible 焦点环。
    </p>
  </div>
</template>

<style scoped>
.scroll-top-a11y {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 24px;
  border-radius: var(--ud-radius-m);
  background: var(--ud-color-bg-1);
}

.scroll-top-a11y__text {
  margin: 0;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}

.scroll-top-a11y__text code {
  padding: 0 4px;
  color: var(--ud-color-text);
  font-size: var(--ud-font-size-caption);
  background: var(--ud-color-bg-surface);
  border: 1px solid var(--ud-color-border-card);
  border-radius: var(--ud-radius-s);
}
</style>
