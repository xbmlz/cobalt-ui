<script setup lang="ts">
import { Progress } from '@universe-ui/vue'
</script>

<template>
  <div
    class="ud-demo-col"
    style="width: 100%"
  >
    <div class="progress-anatomy__item">
      <span class="progress-anatomy__label">指示器 + 轨道 + 进度值</span>
      <Progress :percent="64" />
    </div>
    <div class="progress-anatomy__item">
      <span class="progress-anatomy__label">隐藏进度值，仅保留指示器与轨道</span>
      <Progress
        :percent="64"
        :show-info="false"
      />
    </div>
    <div class="progress-anatomy__item">
      <span class="progress-anatomy__label">圆形进度条与进度值</span>
      <Progress
        variant="circle"
        :percent="40"
      />
    </div>
  </div>
</template>

<style scoped>
.progress-anatomy__item {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.progress-anatomy__label {
  color: var(--ud-color-text-secondary);
  font-size: var(--ud-font-size-body-sm);
  line-height: var(--ud-line-body-sm);
}
</style>
