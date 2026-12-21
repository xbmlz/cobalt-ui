<script setup lang="ts">
import { Button, ScrollBar } from '@universe-ui/vue'
import { ref } from 'vue'

const items = Array.from({ length: 8 }, (_, index) => `可聚焦条目 ${index + 1}`)
const focused = ref<string | null>(null)
</script>

<template>
  <div class="scroll-a11y">
    <ScrollBar
      native
      class="scroll-a11y__box"
    >
      <div class="scroll-a11y__list">
        <Button
          v-for="item in items"
          :key="item"
          size="sm"
          type="secondary"
          class="scroll-a11y__item"
          @focus="focused = item"
          @blur="focused = null"
        >
          {{ item }}
        </Button>
      </div>
    </ScrollBar>
    <p class="scroll-a11y__hint">
      native 模式隐藏自定义轨道并保留平台原生滚动条。按 Tab 可在条目间移动焦点，浏览器会自动滚动到焦点位置；当前焦点：{{ focused ?? '无' }}。
    </p>
  </div>
</template>

<style scoped>
.scroll-a11y {
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 100%;
  max-width: 320px;
}

.scroll-a11y__box {
  height: 160px;
  background: var(--ud-color-bg-surface);
  border: 1px solid var(--ud-color-border-card);
  border-radius: var(--ud-radius-m);
}

.scroll-a11y__list {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 10px;
}

.scroll-a11y__item {
  justify-content: flex-start;
}

.scroll-a11y__hint {
  margin: 0;
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-caption);
  line-height: var(--ud-line-caption);
}
</style>
