<script setup lang="ts">
import { Progress } from '@universe-ui/vue'
</script>

<template>
  <div
    class="ud-demo-col"
    style="width: 100%"
  >
    <div class="progress-usage__item">
      <span class="progress-usage__label">文档同步中</span>
      <Progress
        :percent="72"
        label="文档同步进度"
      />
    </div>
    <div class="progress-usage__item">
      <span class="progress-usage__label">超出范围时自动截断到 100%</span>
      <Progress
        :percent="130"
        label="超出范围的进度示例"
      />
    </div>
  </div>
</template>

<style scoped>
.progress-usage__item {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.progress-usage__label {
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}
</style>
