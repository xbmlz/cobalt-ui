<script setup lang="ts">
import { Placeholder } from '@universe-ui/vue'
</script>

<template>
  <div class="placeholder-colors">
    <div class="placeholder-colors__item">
      <Placeholder :size="48" />
      <span class="placeholder-colors__label">默认 N400</span>
    </div>
    <div class="placeholder-colors__item">
      <Placeholder
        :size="48"
        style="color: var(--ud-color-brand)"
      />
      <span class="placeholder-colors__label">直接设置 color 为品牌色</span>
    </div>
    <div class="placeholder-colors__item">
      <Placeholder
        :size="48"
        style="color: var(--ud-color-text-secondary)"
      />
      <span class="placeholder-colors__label">设置 color 为正文次要色</span>
    </div>
    <div class="placeholder-colors__item placeholder-colors__item--brand">
      <Placeholder :size="48" />
      <span class="placeholder-colors__label">容器继承品牌浅色背景与文字色</span>
    </div>
  </div>
</template>

<style scoped>
.placeholder-colors {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.placeholder-colors__item {
  display: flex;
  width: 140px;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  box-sizing: border-box;
  padding: 16px 12px;
  color: var(--ud-color-brand);
  background: var(--ud-color-bg-2);
  border-radius: var(--ud-radius-m);
}

.placeholder-colors__item--brand {
  color: var(--ud-color-brand-text);
  background: var(--ud-color-brand-subtle);
}

.placeholder-colors__label {
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-caption);
  line-height: var(--ud-line-caption);
  text-align: center;
}
</style>
